/**
 * La porta unica verso Steam (17/12/2026, consulenza sul lettore del Mercato). Steam conta le richieste per indirizzo: dallo
 * stesso PC partivano il giro dei prezzi (ogni 10 minuti, con vendite e gradi) e il lettore veloce (ogni minuto), ognuno con le
 * sue pause e senza sapere dell'altro. Insieme superavano il limite, Steam rispondeva 429 e si fermava tutto, prezzi compresi
 * (17/12 alle 08:14, 08:19, 08:31). Qui passano tutte le richieste a steamcommunity.com di un processo:
 *
 * - più uscite (dal 17/12 pomeriggio, "impalcatura in stile CS2"): il PC e le regioni di Supabase della funzione steam-relay
 *   (relay.ts), ognuna un indirizzo diverso per Steam, con il suo secchiello di gettoni (al massimo `ratePerMin` richieste al
 *   minuto, mai più di `burst` di fila), la sua pausa e il suo ritmo imparato. Un'uscita può fare solo alcune corsie (le
 *   regioni fuori da euro e dollaro fanno solo le ricerche);
 * - priorità: lo sguardo del lettore veloce prima di tutto, poi le copie delle carte cambiate, poi i prezzi, poi vendite e gradi.
 *   La richiesta va all'uscita libera con più gettoni;
 * - al primo 429 di un'uscita si ferma quell'uscita per 5 minuti (poi 10, 20, 40, al massimo 60) e il suo ritmo scende; con
 *   molte risposte buone di fila risale piano, fino a `maxRatePerMin`. Se per una corsia non resta nessuna uscita, chi chiede
 *   riceve subito un 429 finto, come se l'avesse detto Steam: il codice di prima si ferma da solo, senza toccare Steam;
 * - tre errori di fila di un'uscita (la funzione che non risponde, un tempo scaduto) la mettono a riposo per 5 minuti;
 * - "occupato" (eResult 10) non è un blocco: provato il 17/12 da indirizzi nuovi, la ricerca fra le copie risponde occupato anche
 *   alla prima richiesta. Si conta e basta.
 *
 * Funzioni pure tranne `fetch`, `now` e `sleep`, che si passano (i test usano un orologio finto).
 */

/**
 * `copies` (21/12/2026): la ricerca fra le copie (`SearchDescriptions`) di chiunque la chieda. Dà i prezzi nella valuta di chi
 * vende, non in quella dell'indirizzo (provato il 21/12: valute diverse nella stessa pagina), quindi va bene da ogni uscita,
 * proxy compreso. Prima stava in `read`, che faceva solo il PC: con il PC in pausa le carte cambiate restavano in coda e il
 * 21/12 dalle 16:54 non è uscito un annuncio.
 */
export type SteamLane = "look" | "copies" | "read" | "prices" | "depth";
/** Dalla più urgente. */
export const STEAM_LANES: readonly SteamLane[] = ["look", "copies", "read", "prices", "depth"];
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
  const action = u.pathname === "/market/actions" ? u.searchParams.get("q") : null;
  if (action === "SearchDescriptions") return "copies";
  const search = action === "Search";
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
/** Errori di fila (non 429) che mettono a riposo un'uscita, e per quanto. */
export const EXIT_FAILS_DOWN = 3;
export const EXIT_DOWN_MS = 5 * 60_000;
/** Uscite provate per una richiesta prima di dare al chiamante il 429 (o l'errore). */
export const EXIT_RETRIES = 3;

type Fetch = (url: string, init?: RequestInit) => Promise<Response>;
export type ExitState = { rate: number; strikes: number; blockedUntil: number; lastBlockAt: number };
export type GatewayState = { exits: Record<string, ExitState> };
export type LaneStats = { sent: number; ok: number; busy: number; blocked: number; refused: number; failed: number; waitedMs: number };
export type ExitStats = { sent: number; blocked: number; failed: number };
/** Un indirizzo verso Steam. `lanes`: le sole corsie che può fare (tutte se manca). */
export type SteamExit = { id: string; fetch: Fetch; ratePerMin?: number; lanes?: readonly SteamLane[]; rotating?: boolean };
/**
 * Un'uscita a rotazione (proxy residenziale: un indirizzo nuovo a ogni richiesta) dopo un 429 riprova subito: il 429 era di un
 * indirizzo che non userà più. Solo dopo `ROTATING_STRIKES` 429 di fila si ferma `ROTATING_PAUSE_MS` (21/12: con un minuto di
 * pausa a ogni 429, circa uno su dieci, il proxy restava fermo metà del tempo).
 */
export const ROTATING_STRIKES = 3;
export const ROTATING_PAUSE_MS = 60_000;
export type GatewayOptions = {
  /** Le uscite; senza, una sola ("pc") con `fetch`. */
  exits?: readonly SteamExit[];
  fetch?: Fetch;
  now: () => number;
  sleep: (ms: number) => Promise<void>;
  /** Richieste al minuto all'inizio per uscita, e i limiti entro cui si muove il ritmo. */
  ratePerMin?: number;
  minRatePerMin?: number;
  maxRatePerMin?: number;
  burst?: number;
  /** Lo stato salvato dal giro di prima (pause in corso, ritmi imparati). Va bene anche quello di prima, a un'uscita sola. */
  state?: Partial<GatewayState> | Partial<ExitState> | null;
  /** A ogni cambio di stato: per salvarlo in un file e ritrovarlo al riavvio. */
  onState?: (state: GatewayState) => void;
  log?: (line: string) => void;
};
export type SteamGateway = {
  /** Un fetch da dare al lettore veloce o al giro dei prezzi: le richieste a Steam passano dalla porta, le altre no. */
  fetcher: (caller: SteamCaller) => (url: string | URL | Request, init?: RequestInit) => Promise<Response>;
  state: () => GatewayState;
  stats: () => Record<SteamLane, LaneStats>;
  exitStats: () => Record<string, ExitStats>;
  /** Nessuna uscita libera per la corsia (di partenza lo sguardo) adesso? */
  paused: (lane?: SteamLane) => boolean;
  /** Le uscite che possono fare la corsia, anche se in pausa. */
  exitsFor: (lane: SteamLane) => number;
};

const emptyStats = (): LaneStats => ({ sent: 0, ok: 0, busy: 0, blocked: 0, refused: 0, failed: 0, waitedMs: 0 });

/** "occupato" nella risposta di una query action, senza leggere tutto il JSON. */
export function isBusyBody(text: string): boolean {
  return /"eResult"\s*:\s*10\b/.test(text.slice(0, 200));
}

type Exit = { spec: SteamExit; st: ExitState; tokens: number; refilledAt: number; goodRun: number; fails: number; run429: number; downUntil: number; stats: ExitStats };
type Waiter = { lane: SteamLane; go: (exit: Exit | null) => void };

function savedExits(state: GatewayOptions["state"], firstId: string): Record<string, Partial<ExitState>> {
  if (!state || typeof state !== "object") return {};
  if ("exits" in state && state.exits && typeof state.exits === "object") return state.exits as Record<string, Partial<ExitState>>;
  // lo stato di prima, a un'uscita sola: è del PC
  if ("rate" in state || "blockedUntil" in state) return { [firstId]: state as Partial<ExitState> };
  return {};
}

export function createGateway(opts: GatewayOptions): SteamGateway {
  const { now, sleep, log = () => {} } = opts;
  const minRate = opts.minRatePerMin ?? 2;
  const maxRate = Math.max(minRate, opts.maxRatePerMin ?? 10);
  const burst = Math.max(1, opts.burst ?? 2);
  // preso adesso: il motore poi mette la porta al posto del fetch globale
  const pass: Fetch = opts.fetch ?? globalThis.fetch.bind(globalThis);
  const specs: readonly SteamExit[] = opts.exits?.length ? opts.exits : [{ id: "pc", fetch: pass }];
  const saved = savedExits(opts.state, specs[0].id);
  // un'uscita a rotazione non ha il tetto delle altre: ogni richiesta esce da un indirizzo diverso, il suo ritmo è quello che si
  // paga (21/12: a 10 al minuto il proxy faceva gli sguardi e quattro letture di copie, con 294 carte in coda)
  const capOf = (spec: SteamExit) => (spec.rotating ? Math.max(maxRate, spec.ratePerMin ?? 0) : maxRate);
  const exits: Exit[] = specs.map((spec) => {
    const s = saved[spec.id];
    return {
      spec,
      st: {
        rate: spec.rotating && spec.ratePerMin ? spec.ratePerMin : clamp(s?.rate ?? spec.ratePerMin ?? opts.ratePerMin ?? 6, minRate, capOf(spec)),
        strikes: Math.max(0, Math.floor(s?.strikes ?? 0)),
        blockedUntil: s?.blockedUntil ?? 0,
        lastBlockAt: s?.lastBlockAt ?? 0,
      },
      tokens: burst,
      refilledAt: now(),
      goodRun: 0,
      fails: 0,
      run429: 0,
      downUntil: 0,
      stats: { sent: 0, blocked: 0, failed: 0 },
    };
  });
  const stats = Object.fromEntries(STEAM_LANES.map((l) => [l, emptyStats()])) as Record<SteamLane, LaneStats>;
  const queue: Waiter[] = [];
  let pumping = false;

  const state = (): GatewayState => ({ exits: Object.fromEntries(exits.map((e) => [e.spec.id, { ...e.st }])) });
  const save = () => opts.onState?.(state());
  const can = (e: Exit, lane: SteamLane) => !e.spec.lanes || e.spec.lanes.includes(lane);
  const live = (e: Exit, t: number) => t >= e.st.blockedUntil && t >= e.downUntil;
  const paused = (lane: SteamLane = "look") => {
    const t = now();
    return !exits.some((e) => can(e, lane) && live(e, t));
  };

  function refill(e: Exit, t: number) {
    e.tokens = Math.min(burst, e.tokens + ((t - e.refilledAt) * e.st.rate) / 60_000);
    e.refilledAt = t;
  }

  /** Una richiesta alla volta esce, la più urgente che ha un'uscita con un gettone. */
  async function pump() {
    if (pumping) return;
    pumping = true;
    try {
      for (;;) {
        if (!queue.length) return;
        const t = now();
        for (const e of exits) refill(e, t);
        // chi non ha nessuna uscita viva per la sua corsia non aspetta: riceve subito il 429 finto
        for (let i = queue.length - 1; i >= 0; i--) {
          const w = queue[i];
          if (!exits.some((e) => can(e, w.lane) && live(e, t))) {
            queue.splice(i, 1);
            w.go(null);
          }
        }
        if (!queue.length) return;
        let pick: { i: number; e: Exit } | null = null;
        for (const lane of STEAM_LANES) {
          const i = queue.findIndex((w) => w.lane === lane);
          if (i < 0) continue;
          const ready = exits.filter((e) => can(e, lane) && live(e, t) && e.tokens >= 1);
          if (!ready.length) continue;
          pick = { i, e: ready.reduce((a, b) => (b.tokens > a.tokens ? b : a)) };
          break;
        }
        if (!pick) {
          // il primo gettone che serve a qualcuno in coda
          let wait = Infinity;
          for (const w of queue) {
            for (const e of exits) if (can(e, w.lane) && live(e, t)) wait = Math.min(wait, Math.ceil(((1 - e.tokens) * 60_000) / e.st.rate));
          }
          await sleep(Math.max(1, wait));
          continue;
        }
        pick.e.tokens -= 1;
        queue.splice(pick.i, 1)[0].go(pick.e);
      }
    } finally {
      pumping = false;
    }
  }

  function blocked(e: Exit, what: string) {
    const t = now();
    if (e.spec.rotating) {
      // il 429 era di un indirizzo che non useremo più: niente scala delle pause né ritmo più basso; un minuto di respiro solo
      // se arrivano di fila
      e.run429 += 1;
      if (e.run429 < ROTATING_STRIKES) return;
      e.run429 = 0;
      e.st.blockedUntil = t + ROTATING_PAUSE_MS;
      log(`Steam 429 su ${e.spec.id} (${what}), ${ROTATING_STRIKES} di fila: pausa di un minuto`);
      save();
      return;
    }
    if (e.st.lastBlockAt && t - e.st.lastBlockAt > STEAM_STRIKES_FORGET_MS) e.st.strikes = 0;
    const minutes = STEAM_COOLDOWNS_MIN[Math.min(e.st.strikes, STEAM_COOLDOWNS_MIN.length - 1)];
    e.st.strikes += 1;
    e.st.lastBlockAt = t;
    e.st.blockedUntil = t + minutes * 60_000;
    e.st.rate = clamp(Math.round(e.st.rate * 0.6 * 10) / 10, minRate, maxRate);
    e.goodRun = 0;
    log(`Steam 429 su ${e.spec.id} (${what}): pausa di ${minutes} minuti, poi ${e.st.rate} richieste al minuto`);
    save();
  }

  function good(e: Exit) {
    e.fails = 0;
    e.run429 = 0;
    e.goodRun += 1;
    if (e.goodRun >= STEAM_RAISE_AFTER && e.st.rate < capOf(e.spec)) {
      e.goodRun = 0;
      e.st.rate = clamp(e.st.rate + 0.5, minRate, capOf(e.spec));
      save();
    }
  }

  function failed(e: Exit, why: string) {
    e.fails += 1;
    if (e.fails < EXIT_FAILS_DOWN) return;
    e.fails = 0;
    e.downUntil = now() + EXIT_DOWN_MS;
    log(`${e.spec.id} a riposo per ${EXIT_DOWN_MS / 60_000} minuti: ${why.slice(0, 120)}`);
  }

  /** Una richiesta su un'uscita: la risposta, o "again" se l'uscita si è fermata (429, guasto) e conviene provarne un'altra. */
  async function attempt(e: Exit, s: LaneStats, url: string, init?: RequestInit): Promise<Response | { again: unknown }> {
    s.sent += 1;
    e.stats.sent += 1;
    let res: Response;
    try {
      // il tempo del chiamante correva già in coda: qui ne parte uno nuovo
      res = await e.spec.fetch(url, { ...init, signal: AbortSignal.timeout(STEAM_TIMEOUT_MS) });
    } catch (error) {
      s.failed += 1;
      e.stats.failed += 1;
      failed(e, error instanceof Error ? error.message : String(error));
      return { again: error };
    }
    if (res.status === 429) {
      s.blocked += 1;
      e.stats.blocked += 1;
      blocked(e, steamAction(url));
      return { again: res };
    }
    if (!res.ok) {
      s.failed += 1;
      e.stats.failed += 1;
      // un 5xx di Steam è un guasto dell'uscita; un 4xx (pagina che non c'è) no
      if (res.status >= 500) failed(e, `${res.status}`);
      return res;
    }
    s.ok += 1;
    good(e);
    if (url.includes("/market/actions")) {
      const text = await res.clone().text().catch(() => "");
      if (isBusyBody(text)) s.busy += 1;
    }
    return res;
  }

  const fetcher = (caller: SteamCaller) => async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    const lane = laneOf(url, caller);
    if (!lane) return pass(url, init);
    const s = stats[lane];
    let last: unknown = null;
    // un 429 o un guasto ferma solo quell'uscita: la stessa richiesta riprova su un'altra (17/12, primo giro con le regioni:
    // un 429 di us-west-1 arrivava al lettore veloce, che si fermava tutto). Al chiamante il 429 arriva solo senza uscite libere.
    for (let tries = 0; tries < EXIT_RETRIES; tries++) {
      const asked = now();
      const exit = await new Promise<Exit | null>((go) => {
        queue.push({ lane, go });
        void pump();
      });
      s.waitedMs += now() - asked;
      if (!exit) break;
      const out = await attempt(exit, s, url, init);
      if (out instanceof Response) return out;
      last = out.again;
    }
    if (last instanceof Response) return last;
    if (last) throw last;
    s.refused += 1;
    return new Response("", { status: 429, statusText: "paused" });
  };

  return {
    fetcher,
    state,
    stats: () => structuredClone(stats),
    exitStats: () => Object.fromEntries(exits.map((e) => [e.spec.id, { ...e.stats }])),
    paused,
    exitsFor: (lane) => exits.filter((e) => can(e, lane)).length,
  };
}

/** Il nome corto di una richiesta a Steam per il log: l'azione (Search, SearchDescriptions…) o la pagina. */
export function steamAction(url: string): string {
  try {
    const u = new URL(url);
    return u.searchParams.get("q") ?? u.pathname.split("/")[2] ?? u.pathname;
  } catch {
    return "?";
  }
}

function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, Number.isFinite(n) ? n : lo));
}

/** Una riga per il log: per corsia inviate, occupate, bloccate, rifiutate e attesa media; poi le uscite con ritmo e pause. */
export function gatewaySummary(g: Pick<SteamGateway, "stats" | "state" | "exitStats">, now = Date.now()): string {
  const lanes = STEAM_LANES.map((l) => {
    const s = g.stats()[l];
    if (!s.sent && !s.refused) return null;
    const wait = s.sent ? Math.round(s.waitedMs / s.sent / 1000) : 0;
    return `${l} ${s.sent}${s.busy ? ` (${s.busy} occ.)` : ""}${s.blocked ? ` ${s.blocked}×429` : ""}${s.refused ? ` ${s.refused} in pausa` : ""}${s.failed ? ` ${s.failed} err.` : ""} ~${wait}s`;
  }).filter(Boolean);
  const es = g.exitStats();
  const exits = Object.entries(g.state().exits).map(([id, st]) => {
    const x = es[id];
    const extra = `${x?.blocked ? ` ${x.blocked}×429` : ""}${x?.failed ? ` ${x.failed} err.` : ""}${st.blockedUntil > now ? ` pausa→${new Date(st.blockedUntil).toISOString().slice(11, 16)}` : ""}`;
    return `${id} ${x?.sent ?? 0}@${st.rate}/min${extra}`;
  });
  return `Steam: ${lanes.join(", ") || "nessuna richiesta"}; uscite ${exits.join(", ")}`;
}
