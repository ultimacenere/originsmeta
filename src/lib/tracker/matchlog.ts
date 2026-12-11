/**
 * Il registro della partita di Origins TCG (Tracker V2.0, 17/11/2026): il file `MatchLog\<inizio>_<id8>.jsonl` che il
 * gioco scrive dalla v0.9 quando CompanionFiles.ini lo accende (guida di Koin "Match Log — Guide for Tracker and Tool
 * Builders", schema 1; esempi della build 400 del 16/11/2026). Prende il posto di OCR e scanner dello schermo: esito,
 * coda, mazzo, giocate, carte dell'avversario e cimiteri vengono dal gioco.
 *
 * Funzioni pure, con i test in matchlog.test.ts:
 * - `splitLines`: le righe intere di un pezzo di file (l'ultima può essere a metà mentre il gioco scrive);
 * - `applyEvent` / `readMatchLog`: lo stato della partita riga per riga, lo stesso per la partita finita e per il Deck
 *   tracker dal vivo;
 * - `trackedFromLog`: la `TrackedMatch` di sempre (match.ts), o null se la partita non va registrata.
 *
 * Regole della guida: eventi e chiavi sconosciuti si ignorano, un null al posto di un valore non fa fallire niente,
 * valori nuovi di `queue`, `phase`, `reason`, `outcome`, `from` valgono "altro". Regole del tracker (docs/tracker.md):
 * il nome dell'avversario (un codice di 16 caratteri) non si legge nemmeno; mai dire se l'avversario è un bot: le partite
 * contro i bot non si registrano, e la coda decide quali (`MATCHLOG_QUEUES`).
 */
import { encodeGameCode } from "../deckcode";
import { matchFingerprint, TRACKED_MATCH_VERSION, type TrackedMatch } from "./match";
import { cardBaseKey, isLegendaryKey } from "./replay";
import type { TrackQueue } from "./queue";

/** Una carta del gioco (non torri, eroi o altro): C00239_MB. */
const CARD_RE = /^C\d{5}_[A-Z]{2}$/;
export const isCardKey = (k: unknown): k is string => typeof k === "string" && CARD_RE.test(cardBaseKey(k));

/**
 * Le code del registro e che cosa diventano per il sito: "ranked", "normal", oppure null = la partita non si registra.
 * **Unico punto da cambiare** per le scelte di Pierluigi (decise il 02/12/2026: amichevoli fuori, Casual come le partite
 * normali): classificate e normali sì, allenamento, boss e tutorial no (sono contro i bot), amichevoli (`Room`) no.
 * Una coda che la guida non elenca non si registra finché non la si aggiunge qui.
 */
export const MATCHLOG_QUEUES: Record<string, TrackQueue | null> = {
  Ranked: "ranked",
  Casual: "normal",
  Practice: null,
  Boss: null,
  Tutorial: null,
  Room: null,
  None: null,
};
export function matchLogQueue(queue: unknown): TrackQueue | null {
  return typeof queue === "string" && Object.prototype.hasOwnProperty.call(MATCHLOG_QUEUES, queue) ? MATCHLOG_QUEUES[queue] : null;
}

/**
 * Il testo delle location del registro (17/11/2026: Koin ha aggiunto `name` e `description` all'evento `location`, su
 * nostra proposta) è rich text di Unity: <b>, <color=…>, <sprite name=power>. Qui diventa testo come quello delle
 * carte: le icone di forza e salute come ⚔️ e ❤️ (le disegna src/game-card con le icone di Koin), il resto dei tag via.
 * Mai mostrato grezzo.
 */
export const LOCATION_TEXT_MAX = 300;
export function unityRichText(raw: unknown): string {
  if (typeof raw !== "string") return "";
  const sprites: Record<string, string> = { power: "⚔️", health: "❤️", attack: "⚔️", hp: "❤️" };
  return raw
    .slice(0, 2000)
    .replace(/<sprite\s+name\s*=\s*"?([\w-]+)"?\s*\/?>/gi, (_m, n: string) => sprites[n.toLowerCase()] ?? "")
    .replace(/<[^>]{0,80}>/g, "")
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "")
    .replace(/[ \t]+/g, " ")
    .trim()
    .slice(0, LOCATION_TEXT_MAX);
}

export type LogLocation = { key: string; name: string | null; text: string };

export type LogEvent = { t: string; utc: string | null } & Record<string, unknown>;

/** Le righe intere di `chunk` (dopo `carry`, il pezzo rimasto dalla lettura prima) e il nuovo pezzo a metà. */
export function splitLines(carry: string, chunk: string): { events: LogEvent[]; carry: string } {
  const text = carry + chunk;
  const cut = text.lastIndexOf("\n");
  const whole = cut < 0 ? "" : text.slice(0, cut);
  const events: LogEvent[] = [];
  for (const line of whole.split("\n")) {
    const s = line.replace(/^\uFEFF/, "").trim();
    if (!s) continue;
    try {
      const o = JSON.parse(s) as unknown;
      if (o && typeof o === "object" && !Array.isArray(o) && typeof (o as { t?: unknown }).t === "string") {
        const e = o as LogEvent;
        events.push({ ...e, utc: typeof e.utc === "string" ? e.utc : null });
      }
    } catch {
      // riga rotta: si salta
    }
  }
  return { events, carry: cut < 0 ? text : text.slice(cut + 1) };
}

type Seat = 0 | 1;
const seatOf = (v: unknown): Seat | null => (v === 0 || v === 1 ? v : null);
const intOr = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);
const strOr = (v: unknown): string | null => (typeof v === "string" && v ? v : null);
const pair = <T>(v: unknown, f: (x: unknown) => T): [T, T] | null => (Array.isArray(v) && v.length === 2 ? [f(v[0]), f(v[1])] : null);
const before = (v: unknown, k: "before" | "after") => (v && typeof v === "object" ? (v as Record<string, unknown>)[k] : null);

type CardInfo = { id: number; base: string };
const cardOf = (v: unknown): CardInfo | null => {
  if (!v || typeof v !== "object") return null;
  const o = v as Record<string, unknown>;
  const id = intOr(o.id);
  const key = strOr(o.key) ?? strOr(o.base);
  return id === null || !key ? null : { id, base: cardBaseKey(key) };
};

export type LogPlay = { turn: number; me: boolean; card: string; lane: number | null };

/** La partita in numeri per le sezioni «La partita» e «Luoghi» di Analytics (details.ts, 11/12/2026). */
export type LogExtras = {
  /** Le mie carte della mano iniziale (prima del mulligan) e quelle rimandate nel mazzo. */
  opening: string[];
  sentBack: string[];
  /** Vita delle barriere all'inizio di ogni round, per posto. */
  scores: { round: number; towers: [number[], number[]] }[];
  /** Le barriere cadute: in che round, di chi, in quale corsia. Quella che chiude la partita non si vede. */
  breaks: { round: number; seat: Seat; lane: number }[];
  /** Barriere cadute di cui si aspetta la corsia, dalla riga `phase` successiva. */
  pendingBreaks: Seat[];
  /** Chi ha aperto il round 1 (l'apertura si alterna a ogni round). */
  opener: Seat | null;
  revealOrder: { round: number; seat: Seat }[];
  /** Le mie carte morte, quelle create dalle mie, e i danni delle mie alle barriere avversarie. */
  deaths: string[];
  made: string[];
  hits: Record<string, number>;
  durationS: number | null;
};

export type MatchLogState = {
  extras: LogExtras;
  logId: string | null;
  startedAt: string | null;
  version: string | null;
  build: number | null;
  queue: string | null;
  localSeat: Seat;
  /** Il mio mazzo dal registro: le carte (chiavi base, niente torre) e il nome dato nel gioco. */
  deck: { name: string | null; cards: string[] } | null;
  /** Il mio rank all'inizio, come lo mostra la schermata VS; null fuori dalla classificata. */
  rank: string | null;
  round: number;
  phase: string | null;
  /** Per posto, in ordine di posto (0, 1): carte in mano e nel mazzo come le mostra il gioco. */
  hand: [number | null, number | null] | null;
  deckLeft: [number | null, number | null] | null;
  mana: [number | null, number | null] | null;
  maxMana: [number | null, number | null] | null;
  /** Vita delle tre torri per posto. */
  towers: [number[], number[]] | null;
  /** Le mie carte pescate (id), in ordine. */
  drawn: CardInfo[];
  /** Carte rivelate (giocate) per round, dei due lati. */
  plays: LogPlay[];
  /** Ogni carta vista nella partita: id → carta, posto, se è creata da un effetto. */
  seen: Record<number, { base: string; seat: Seat; created: boolean }>;
  /** Cimitero per posto (chiavi base, dalla più vecchia): personaggi usciti dal gioco (anche creati), meno quelli tornati. */
  graveyard: [string[], string[]];
  graveIds: [number[], number[]];
  oppLegendary: string | null;
  /** I tre luoghi quando rivelati: chiave (LN0041) e, dal 17/11/2026, nome e testo come li scrive il gioco. */
  locations: (LogLocation | null)[];
  end: { utc: string | null; outcome: string | null; reason: string | null; round: number | null } | null;
  result: {
    vp: { before: number | null; after: number | null } | null;
    rank: { before: string | null; after: string | null } | null;
    tier: { before: string | null; after: string | null } | null;
  } | null;
};

export function emptyLogState(): MatchLogState {
  return {
    extras: { opening: [], sentBack: [], scores: [], breaks: [], pendingBreaks: [], opener: null, revealOrder: [], deaths: [], made: [], hits: {}, durationS: null },
    logId: null,
    startedAt: null,
    version: null,
    build: null,
    queue: null,
    localSeat: 0,
    deck: null,
    rank: null,
    round: 0,
    phase: null,
    hand: null,
    deckLeft: null,
    mana: null,
    maxMana: null,
    towers: null,
    drawn: [],
    plays: [],
    seen: {},
    graveyard: [[], []],
    graveIds: [[], []],
    oppLegendary: null,
    locations: [null, null, null],
    end: null,
    result: null,
  };
}

const beforeAfter = <T>(v: unknown, f: (x: unknown) => T) => (v && typeof v === "object" ? { before: f(before(v, "before")), after: f(before(v, "after")) } : null);

/** Vita di una barriera intera. Caduta, torna con più vita (40 nella 0.9, meno con certi luoghi). */
const BARRIER_HEALTH = 20;

/** Gli `extras` dopo una riga del registro; `s` è lo stato dopo la stessa riga, `prev` quello di prima. */
function applyExtras(prev: MatchLogState, s: MatchLogState, e: LogEvent): LogExtras {
  const x = prev.extras;
  const seat = seatOf(e.seat);
  const mine = seat !== null && seat === s.localSeat;
  switch (e.t) {
    case "draw": {
      const c = cardOf(e.card);
      return c && mine && s.round === 0 && s.phase === "opening_hand" ? { ...x, opening: [...x.opening, c.base] } : x;
    }
    case "mulligan": {
      if (!mine || !Array.isArray(e.cards)) return x;
      return { ...x, sentBack: [...x.sentBack, ...(e.cards as unknown[]).flatMap((c) => cardOf(c)?.base ?? [])] };
    }
    case "tower":
      return seat === null ? x : { ...x, pendingBreaks: [...x.pendingBreaks, seat] };
    case "phase": {
      const now = s.towers;
      if (!now || now.some((t) => t.length !== 3) || !pair(e.towers, (v) => v)) return x;
      let out = x;
      // la corsia di una barriera caduta: quella, non ancora caduta, la cui vita è salita di più (è tornata intera)
      for (const b of x.pendingBreaks) {
        const was = prev.towers?.[b] ?? [];
        const free = [0, 1, 2].filter((l) => !out.breaks.some((k) => k.seat === b && k.lane === l) && now[b][l] > (was[l] ?? BARRIER_HEALTH));
        const lane = free.sort((p, q) => now[b][q] - (was[q] ?? 0) - (now[b][p] - (was[p] ?? 0)))[0];
        // la riga dopo il combattimento è già quella del round seguente: la barriera è caduta nel round prima
        if (lane !== undefined) out = { ...out, breaks: [...out.breaks, { round: prev.round, seat: b, lane }] };
      }
      if (out.pendingBreaks.length) out = { ...out, pendingBreaks: [] };
      if (e.phase === "round_begin" && s.round > 0 && !out.scores.some((k) => k.round === s.round)) out = { ...out, scores: [...out.scores, { round: s.round, towers: now }] };
      return out;
    }
    case "reveal": {
      if (seat === null || s.round <= 0 || x.opener !== null) return x;
      const revealOrder = [...x.revealOrder, { round: s.round, seat }];
      // un round in cui hanno rivelato tutti e due dice chi ha aperto quel round, e quindi il primo
      const here = revealOrder.filter((r) => r.round === s.round);
      const first = here[0].seat;
      const both = here.some((r) => r.seat !== first);
      return { ...x, revealOrder, opener: both ? (s.round % 2 === 1 ? first : first === 0 ? 1 : 0) : null };
    }
    case "kill": {
      const id = intOr(e.card);
      const c = id !== null ? s.seen[id] : undefined;
      return c && mine && isCardKey(c.base) && /_M[BC]$/.test(c.base) ? { ...x, deaths: [...x.deaths, c.base] } : x;
    }
    case "summon": {
      const c = cardOf(e.card);
      return c && mine && e.from === "created" && isCardKey(c.base) ? { ...x, made: [...x.made, c.base] } : x;
    }
    case "damage": {
      // un bersaglio che non è una carta vista in gioco è una barriera
      const from = intOr(e.source);
      const to = intOr(e.target);
      const n = intOr(e.amount) ?? 0;
      const c = from !== null ? s.seen[from] : undefined;
      if (!c || to === null || n <= 0 || s.seen[to] || c.seat !== s.localSeat || !isCardKey(c.base)) return x;
      return { ...x, hits: { ...x.hits, [c.base]: (x.hits[c.base] ?? 0) + n } };
    }
    case "end":
      return { ...x, durationS: intOr(e.durationS) };
    default:
      return x;
  }
}

/** Lo stato dopo una riga del registro (lo stato in ingresso non si tocca). */
export function applyEvent(prev: MatchLogState, e: LogEvent): MatchLogState {
  const s = applyLine(prev, e);
  const extras = applyExtras(prev, s, e);
  return extras === s.extras ? s : { ...s, extras };
}

function applyLine(prev: MatchLogState, e: LogEvent): MatchLogState {
  const s: MatchLogState = { ...prev };
  const me = (seat: Seat | null) => seat !== null && seat === s.localSeat;
  const note = (c: CardInfo, seat: Seat, created: boolean) => {
    const old = s.seen[c.id];
    s.seen = { ...s.seen, [c.id]: { base: c.base, seat, created: old ? old.created && created : created } };
    if (!me(seat) && isLegendaryKey(c.base) && !s.oppLegendary) s.oppLegendary = c.base;
  };
  switch (e.t) {
    case "match": {
      const players = Array.isArray(e.players) ? (e.players as Record<string, unknown>[]) : [];
      s.localSeat = seatOf(e.localSeat) ?? 0;
      s.logId = strOr(e.logId);
      s.startedAt = e.utc;
      s.version = strOr(e.version);
      s.build = intOr(e.build);
      s.queue = strOr(e.queue);
      const mine = players.find((p) => p && p.seat === s.localSeat) ?? null;
      const deck = mine && mine.deck && typeof mine.deck === "object" ? (mine.deck as Record<string, unknown>) : null;
      const cards = deck && Array.isArray(deck.cards) ? (deck.cards as Record<string, unknown>[]).map((c) => strOr(c?.base) ?? strOr(c?.key)).filter(isCardKey).map(cardBaseKey) : [];
      s.deck = deck ? { name: strOr(deck.name), cards } : null;
      s.rank = mine ? strOr(mine.rank) : null;
      break;
    }
    case "phase": {
      s.round = intOr(e.round) ?? s.round;
      s.phase = strOr(e.phase);
      s.hand = pair(e.hand, intOr) ?? s.hand;
      s.deckLeft = pair(e.deck, intOr) ?? s.deckLeft;
      // il mana c'è solo nella fase di piazzamento (build 400): fuori resta quello di prima
      const mana = pair(e.mana, intOr);
      if (mana && (mana[0] !== null || mana[1] !== null)) s.mana = mana;
      const maxMana = pair(e.maxMana, intOr);
      if (maxMana && (maxMana[0] !== null || maxMana[1] !== null)) s.maxMana = maxMana;
      const towers = pair(e.towers, (v) => (Array.isArray(v) ? v.map((x) => intOr(x) ?? 0) : []));
      if (towers) s.towers = towers;
      break;
    }
    case "draw": {
      const c = cardOf(e.card);
      const seat = seatOf(e.seat);
      if (c && me(seat)) {
        s.drawn = [...s.drawn, c];
        note(c, seat as Seat, false);
      }
      break;
    }
    case "mulligan": {
      // le carte rimandate nel mazzo al mulligan (guida di Koin: "The cards you sent back", solo il mio posto, scritto
      // quando comincia la fase dopo): escono dalle pescate, così il Deck tracker le conta di nuovo nel mazzo (19/11/2026)
      const seat = seatOf(e.seat);
      if (!me(seat) || !Array.isArray(e.cards)) break;
      const back = new Set((e.cards as unknown[]).map((c) => cardOf(c)?.id).filter((id): id is number => typeof id === "number"));
      if (back.size) s.drawn = s.drawn.filter((c) => !back.has(c.id));
      break;
    }
    case "place": {
      const c = cardOf(e.card);
      const seat = seatOf(e.seat);
      if (c && seat !== null) note(c, seat, false);
      break;
    }
    case "reveal": {
      const c = cardOf(e.card);
      const seat = seatOf(e.seat);
      if (!c || seat === null) break;
      note(c, seat, false);
      if (isCardKey(c.base) && s.round > 0) {
        const pos = e.pos && typeof e.pos === "object" ? (e.pos as Record<string, unknown>) : null;
        s.plays = [...s.plays, { turn: s.round, me: me(seat), card: c.base, lane: pos ? intOr(pos.location) : null }];
      }
      break;
    }
    case "summon":
    case "transform": {
      const c = cardOf(e.card);
      const seat = seatOf(e.seat);
      if (!c || seat === null) break;
      note(c, seat, e.t === "summon" && e.from === "created");
      // tornata dal cimitero (Dr. Frank, It's Alive, Rinascita): esce dal cimitero
      if (e.t === "summon" && e.from === "graveyard") {
        const at = s.graveIds[seat].lastIndexOf(c.id);
        const idx = at >= 0 ? at : s.graveyard[seat].lastIndexOf(c.base);
        if (idx >= 0) {
          const g: [string[], string[]] = [[...s.graveyard[0]], [...s.graveyard[1]]];
          const gi: [number[], number[]] = [[...s.graveIds[0]], [...s.graveIds[1]]];
          g[seat].splice(idx, 1);
          gi[seat].splice(idx, 1);
          s.graveyard = g;
          s.graveIds = gi;
        }
      }
      break;
    }
    case "kill": {
      const seat = seatOf(e.seat);
      const id = intOr(e.card);
      const c = id !== null ? s.seen[id] : undefined;
      // nel cimitero i personaggi, anche quelli creati da un effetto (come lo scanner, 05/11/2026); le torri no
      if (seat !== null && id !== null && c && isCardKey(c.base) && /_M[BC]$/.test(c.base)) {
        const g: [string[], string[]] = [[...s.graveyard[0]], [...s.graveyard[1]]];
        const gi: [number[], number[]] = [[...s.graveIds[0]], [...s.graveIds[1]]];
        g[seat].push(c.base);
        gi[seat].push(id);
        s.graveyard = g;
        s.graveIds = gi;
      }
      break;
    }
    case "location": {
      const i = intOr(e.index);
      if (i !== null && i >= 0 && i < 3) {
        const key = strOr(e.key);
        const l = [...s.locations];
        l[i] = key ? { key, name: strOr(e.name)?.slice(0, 60) ?? null, text: unityRichText(e.description) } : null;
        s.locations = l;
      }
      break;
    }
    case "end":
      s.end = { utc: e.utc, outcome: strOr(e.outcome), reason: strOr(e.reason), round: intOr(e.round) };
      break;
    case "result":
      s.result = {
        vp: beforeAfter(e.vp, intOr),
        rank: beforeAfter(e.rank, strOr),
        tier: beforeAfter(e.tier, strOr),
      };
      break;
    default:
      break;
  }
  return s;
}

export function readMatchLog(events: LogEvent[], from: MatchLogState = emptyLogState()): MatchLogState {
  return events.reduce(applyEvent, from);
}

/** La partita è finita (riga `end`)? Il `result` può arrivare subito dopo o mancare. */
export const logEnded = (s: MatchLogState) => s.end !== null;

/**
 * La partita registrata dal registro: la `TrackedMatch` di sempre (v2), con l'impronta dell'id del file e dell'account.
 * Null se non va registrata: partita non finita, interrotta (`Abort`), coda che non si registra (`MATCHLOG_QUEUES`).
 * Il nome del mazzo del registro c'è; il rank è quello di inizio partita (come il replay); l'avversario è solo
 * Leggendaria e carte rivelate.
 */
export async function trackedFromLog(s: MatchLogState, accountId: string | null): Promise<TrackedMatch | null> {
  if (!s.end || s.end.reason === "Abort") return null;
  const queue = matchLogQueue(s.queue);
  if (!queue) return null;
  const cards = s.deck?.cards ?? [];
  const oppCards = [...new Set(s.plays.filter((p) => !p.me).map((p) => p.card))];
  return {
    v: TRACKED_MATCH_VERSION,
    id: await matchFingerprint(accountId, s.logId ? `log:${s.logId}` : null, s.end.utc),
    endedAt: s.end.utc,
    result: s.end.outcome === "Win" ? "W" : s.end.outcome === "Loss" ? "L" : null,
    queue,
    deck: { name: s.deck?.name ?? null, legendary: cards.find(isLegendaryKey) ?? null, cards, code: cards.length ? await encodeGameCode(cards) : null },
    rank: s.rank,
    opponent: s.oppLegendary || oppCards.length ? { legendary: s.oppLegendary, cards: oppCards } : null,
    arena: null,
    locationPool: null,
    turns: s.end.round,
    plays: s.plays.map((p) => ({ turn: p.turn, me: p.me, card: p.card, lane: p.lane })),
    missed: "",
  };
}
