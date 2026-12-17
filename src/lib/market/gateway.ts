/**
 * La porta unica verso Steam (17/12/2026, consulenza sul lettore del Mercato). Steam conta le richieste per indirizzo: dallo
 * stesso PC partivano il giro dei prezzi (ogni 10 minuti, con vendite e gradi) e il lettore veloce (ogni minuto), ognuno con le
 * sue pause e senza sapere dell'altro. Insieme superavano il limite, Steam rispondeva 429 e si fermava tutto, prezzi compresi
 * (17/12 alle 08:14, 08:19, 08:31). Qui passano tutte le richieste a steamcommunity.com di un processo:
 *
 * - un secchiello di gettoni: al massimo `ratePerMin` richieste al minuto, mai più di `burst` di fila;
 * - priorità: lo sguardo del lettore veloce prima di tutto, poi le copie delle carte cambiate, poi i prezzi, poi vendite e gradi;
 * - al primo 429 si ferma tutto per 5 minuti (poi 10, 20, 40, al massimo 60) e il ritmo scende; con molte risposte buone di fila
 *   risale piano, fino a `maxRatePerMin`. Durante la pausa chi chiede riceve subito un 429 finto, come se l'avesse detto Steam:
 *   il codice di prima si ferma da solo, senza toccare Steam;
 * - "occupato" (eResult 10) non è un blocco: provato il 17/12 da indirizzi nuovi, la ricerca fra le copie risponde occupato anche
 *   alla prima richiesta. Si conta e basta.
 *
 * Funzioni pure tranne `fetch`, `now` e `sleep`, che si passano (i test usano un orologio finto).
 */

export type SteamLane = "look" | "read" | "prices" | "depth";
/** Dalla più urgente. */
export const STEAM_LANES: readonly SteamLane[] = ["look", "read", "prices", "depth"];
/** Chi chiede: il lettore veloce ("watch") o il giro dei prezzi con vendite e gradi ("bulk"). */
export type SteamCaller = "watch" | "bulk";

/** La corsia di una richiesta; null se non va a Steam (Supabase, BCE, …: passano senza attese). */
export function laneOf(url: string, caller: SteamCaller): SteamLane | null {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  if (u.hostname !== "steamcommunity.com") return null;
  const search = u.pathname === "/market/actions" && u.searchParams.get("q") === "Search";
  if (caller === "watch") return search ? "look" : "read";
  return search ? "prices" : "depth";
}

/** Pause dopo un 429, in minuti, una per ogni blocco di fila. */
export const STEAM_COOLDOWNS_MIN: readonly number[] = [5, 10, 20, 40, 60];
/** Dopo tanto tempo senza 429 la scala delle pause riparte da capo. */
export const STEAM_STRIKES_FORGET_MS = 2 * 3600_000;
/** Risposte buone di fila per alzare il ritmo di mezzo gettone al minuto. */
export const STEAM_RAISE_AFTER = 40;
/** Il tempo che ha una richiesta per arrivare, contato da quando parte davvero (non da quando è in coda). */
export const STEAM_TIMEOUT_MS = 20_000;

export type GatewayState = { rate: number; strikes: number; blockedUntil: number; lastBlockAt: number };
export type LaneStats = { sent: number; ok: number; busy: number; blocked: number; refused: number; failed: number; waitedMs: number };
export type GatewayOptions = {
  fetch: (url: string, init?: RequestInit) => Promise<Response>;
  now: () => number;
  sleep: (ms: number) => Promise<void>;
  /** Richieste al minuto all'inizio, e i limiti entro cui si muove il ritmo. */
  ratePerMin?: number;
  minRatePerMin?: number;
  maxRatePerMin?: number;
  burst?: number;
  /** Lo stato salvato dal giro di prima (pausa in corso, ritmo imparato). */
  state?: Partial<GatewayState> | null;
  /** A ogni cambio di stato: per salvarlo in un file e ritrovarlo al riavvio. */
  onState?: (state: GatewayState) => void;
  log?: (line: string) => void;
};
export type SteamGateway = {
  /** Un fetch da dare al lettore veloce o al giro dei prezzi: le richieste a Steam passano dalla porta, le altre no. */
  fetcher: (caller: SteamCaller) => (url: string | URL | Request, init?: RequestInit) => Promise<Response>;
  state: () => GatewayState;
  stats: () => Record<SteamLane, LaneStats>;
  /** In pausa per un 429 adesso? */
  paused: () => boolean;
};

const emptyStats = (): LaneStats => ({ sent: 0, ok: 0, busy: 0, blocked: 0, refused: 0, failed: 0, waitedMs: 0 });

/** "occupato" nella risposta di una query action, senza leggere tutto il JSON. */
export function isBusyBody(text: string): boolean {
  return /"eResult"\s*:\s*10\b/.test(text.slice(0, 200));
}

export function createGateway(opts: GatewayOptions): SteamGateway {
  const { fetch, now, sleep, log = () => {} } = opts;
  const minRate = opts.minRatePerMin ?? 2;
  const maxRate = Math.max(minRate, opts.maxRatePerMin ?? 10);
  const burst = Math.max(1, opts.burst ?? 2);
  const st: GatewayState = {
    rate: clamp(opts.state?.rate ?? opts.ratePerMin ?? 6, minRate, maxRate),
    strikes: Math.max(0, Math.floor(opts.state?.strikes ?? 0)),
    blockedUntil: opts.state?.blockedUntil ?? 0,
    lastBlockAt: opts.state?.lastBlockAt ?? 0,
  };
  const stats = Object.fromEntries(STEAM_LANES.map((l) => [l, emptyStats()])) as Record<SteamLane, LaneStats>;
  const queues = Object.fromEntries(STEAM_LANES.map((l) => [l, [] as (() => void)[]])) as Record<SteamLane, (() => void)[]>;
  let tokens = burst;
  let refilledAt = now();
  let pumping = false;
  let goodRun = 0;

  const save = () => opts.onState?.({ ...st });
  const paused = () => now() < st.blockedUntil;

  function refill() {
    const t = now();
    tokens = Math.min(burst, tokens + ((t - refilledAt) * st.rate) / 60_000);
    refilledAt = t;
  }

  /** Una richiesta alla volta esce dalla coda più urgente, quando c'è un gettone. */
  async function pump() {
    if (pumping) return;
    pumping = true;
    try {
      for (;;) {
        const lane = STEAM_LANES.find((l) => queues[l].length);
        if (!lane) return;
        if (paused()) {
          // in pausa nessuno aspetta: tutti ricevono subito il 429 finto
          for (const l of STEAM_LANES) for (const go of queues[l].splice(0)) go();
          return;
        }
        refill();
        if (tokens < 1) {
          await sleep(Math.ceil(((1 - tokens) * 60_000) / st.rate));
          continue;
        }
        tokens -= 1;
        // la più urgente al momento del gettone: intanto può essere arrivato lo sguardo
        const pick = STEAM_LANES.find((l) => queues[l].length)!;
        queues[pick].shift()!();
      }
    } finally {
      pumping = false;
    }
  }

  function blocked() {
    const t = now();
    if (st.lastBlockAt && t - st.lastBlockAt > STEAM_STRIKES_FORGET_MS) st.strikes = 0;
    const minutes = STEAM_COOLDOWNS_MIN[Math.min(st.strikes, STEAM_COOLDOWNS_MIN.length - 1)];
    st.strikes += 1;
    st.lastBlockAt = t;
    st.blockedUntil = t + minutes * 60_000;
    st.rate = clamp(Math.round(st.rate * 0.6 * 10) / 10, minRate, maxRate);
    goodRun = 0;
    log(`Steam 429: pausa di ${minutes} minuti, poi ${st.rate} richieste al minuto`);
    save();
  }

  function good() {
    goodRun += 1;
    if (goodRun >= STEAM_RAISE_AFTER && st.rate < maxRate) {
      goodRun = 0;
      st.rate = clamp(st.rate + 0.5, minRate, maxRate);
      save();
    }
  }

  const fetcher = (caller: SteamCaller) => async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    const lane = laneOf(url, caller);
    if (!lane) return fetch(url, init);
    const s = stats[lane];
    const asked = now();
    await new Promise<void>((go) => {
      queues[lane].push(go);
      void pump();
    });
    s.waitedMs += now() - asked;
    if (paused()) {
      s.refused += 1;
      return new Response("", { status: 429, statusText: "paused" });
    }
    s.sent += 1;
    let res: Response;
    try {
      // il tempo del chiamante correva già in coda: qui ne parte uno nuovo
      res = await fetch(url, { ...init, signal: AbortSignal.timeout(STEAM_TIMEOUT_MS) });
    } catch (error) {
      s.failed += 1;
      throw error;
    }
    if (res.status === 429) {
      s.blocked += 1;
      blocked();
      return res;
    }
    if (!res.ok) {
      s.failed += 1;
      return res;
    }
    s.ok += 1;
    good();
    if (url.includes("/market/actions")) {
      const text = await res.clone().text().catch(() => "");
      if (isBusyBody(text)) s.busy += 1;
    }
    return res;
  };

  return { fetcher, state: () => ({ ...st }), stats: () => structuredClone(stats), paused };
}

function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, Number.isFinite(n) ? n : lo));
}

/** Una riga per il log: per corsia inviate, buone, occupate, bloccate, rifiutate in pausa e attesa media in coda. */
export function gatewaySummary(g: Pick<SteamGateway, "stats" | "state">, now = Date.now()): string {
  const st = g.state();
  const parts = STEAM_LANES.map((l) => {
    const s = g.stats()[l];
    if (!s.sent && !s.refused) return null;
    const wait = s.sent ? Math.round(s.waitedMs / s.sent / 1000) : 0;
    return `${l} ${s.sent}${s.busy ? ` (${s.busy} occ.)` : ""}${s.blocked ? ` ${s.blocked}×429` : ""}${s.refused ? ` ${s.refused} in pausa` : ""}${s.failed ? ` ${s.failed} err.` : ""} ~${wait}s`;
  }).filter(Boolean);
  return `Steam: ${parts.join(", ") || "nessuna richiesta"}; ritmo ${st.rate}/min${st.blockedUntil > now ? `, in pausa fino alle ${new Date(st.blockedUntil).toISOString().slice(11, 16)} UTC` : ""}`;
}
