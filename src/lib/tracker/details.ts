/**
 * I dettagli di una partita dal registro della 0.9 (11/12/2026, Pierluigi: "Riempile di dati"): quello che serve alle
 * sezioni «La partita» e «Luoghi» di Analytics e che la partita di sempre (`TrackerUpload` di upload.ts) non porta:
 * durata, resa, chi ha aperto, luoghi, vita delle barriere round per round, mulligan, carte morte e create, danni.
 *
 * Viaggiano a parte (campo `details` di /api/tracker/sync, funzione tracker_submit_details, tabella
 * tracked_match_details): così la partita resta com'è, le app vecchie continuano a mandarla, e l'app può mandare anche i
 * dettagli delle partite già sul sito, rileggendo i registri che il gioco tiene sul PC.
 *
 * Regole del tracker (docs/tracker.md): dell'avversario niente di nuovo. Le carte qui dentro sono tutte di chi registra;
 * dell'avversario ci sono solo la vita delle sue barriere e quando cadono. Mai nomi, id di giocatori, code o rank.
 * Funzioni pure, test in details.test.ts; `detailsOk` ha gli stessi limiti di `tracker_detail_ok` (supabase/schema.sql).
 */
import { cardBaseKey } from "./replay";
import { isCardKey, type MatchLogState } from "./matchlog";

export const DETAIL_LIMITS = { seconds: 7200, rounds: 60, score: 200, breaks: 6, hand: 12, played: 80, deaths: 120, made: 120, hits: 60, hit: 2000, bytes: 8000 } as const;
export const LOCATION_KEY_RE = /^LN[0-9]{4}$/;
const KEY_RE = /^C[0-9]{5}_[A-Z]{2}$/;
const ID_RE = /^[0-9a-f]{32}$/;

/** 0 = chi registra, 1 = l'avversario. */
type Side = 0 | 1;

export type MatchDetails = {
  /** La stessa impronta della partita. */
  id: string;
  seconds: number | null;
  /** Finita con una resa (di chi ha perso). */
  conceded: boolean;
  /** Chi registra ha aperto il round 1. */
  opener: boolean | null;
  /** I tre luoghi per corsia (chiave del gioco), null se non si sono visti. */
  locations: (string | null)[];
  /** [round, vita persa dalle mie barriere, vita persa dalle sue] all'inizio del round. */
  score: [number, number, number][];
  /** [round, di chi, corsia] delle barriere cadute. */
  breaks: [number, Side, number][];
  /** Mano iniziale: carte tenute e rimandate. */
  kept: string[];
  back: string[];
  /** [carta, corsia] di ogni mia carta giocata; corsia null per le magie. */
  played: [string, number | null][];
  deaths: string[];
  made: string[];
  /** [carta, danni alle barriere avversarie]. */
  hits: [string, number][];
};

export const DETAIL_KEYS = ["id", "seconds", "conceded", "opener", "locations", "score", "breaks", "kept", "back", "played", "deaths", "made", "hits"] as const;

const FULL = 20;
const REBUILT = 40;

/** La vita persa da tre barriere: una caduta vale 20, più quello che ha perso dopo essere tornata. */
export function lostHealth(towers: readonly number[], broken: readonly number[]): number {
  return towers.reduce((sum, h, lane) => sum + (broken.includes(lane) ? FULL + Math.max(0, REBUILT - h) : Math.max(0, FULL - h)), 0);
}

const clamp = (n: number, hi: number) => Math.max(0, Math.min(hi, Math.round(n)));

/** I dettagli della partita finita `s` con l'impronta `id`; null se non è finita o è stata interrotta. */
export function detailsFromLog(s: MatchLogState, id: string): MatchDetails | null {
  if (!s.end || s.end.reason === "Abort" || !ID_RE.test(id)) return null;
  const x = s.extras;
  const me = s.localSeat;
  const opp = me === 0 ? 1 : 0;
  const keys = (list: readonly string[], max: number) => list.map(cardBaseKey).filter((k) => KEY_RE.test(k)).slice(0, max);
  const rest = [...x.sentBack];
  const kept = x.opening.filter((c) => {
    const at = rest.indexOf(c);
    if (at >= 0) rest.splice(at, 1);
    return at < 0;
  });
  return {
    id,
    seconds: x.durationS === null ? null : clamp(x.durationS, DETAIL_LIMITS.seconds),
    conceded: s.end.reason === "Concede",
    opener: x.opener === null ? null : x.opener === me,
    locations: [0, 1, 2].map((i) => {
      const k = s.locations[i]?.key ?? null;
      return k && LOCATION_KEY_RE.test(k) ? k : null;
    }),
    score: x.scores.slice(0, DETAIL_LIMITS.rounds).map((r) => {
      const broken = (seat: 0 | 1) => x.breaks.filter((b) => b.seat === seat && b.round < r.round).map((b) => b.lane);
      return [r.round, clamp(lostHealth(r.towers[me], broken(me)), DETAIL_LIMITS.score), clamp(lostHealth(r.towers[opp], broken(opp)), DETAIL_LIMITS.score)];
    }),
    breaks: x.breaks.slice(0, DETAIL_LIMITS.breaks).map((b) => [b.round, b.seat === me ? 0 : 1, b.lane]),
    kept: keys(kept, DETAIL_LIMITS.hand),
    back: keys(x.sentBack, DETAIL_LIMITS.hand),
    played: s.plays
      .filter((p) => p.me && isCardKey(p.card))
      .slice(0, DETAIL_LIMITS.played)
      .map((p) => [p.card, p.lane === 0 || p.lane === 1 || p.lane === 2 ? p.lane : null]),
    deaths: keys(x.deaths, DETAIL_LIMITS.deaths),
    made: keys(x.made, DETAIL_LIMITS.made),
    hits: Object.entries(x.hits)
      .filter(([k]) => KEY_RE.test(k))
      .slice(0, DETAIL_LIMITS.hits)
      .map(([k, n]) => [k, clamp(n, DETAIL_LIMITS.hit)]),
  };
}

/* ---------- controllo (rotta del sito, storico dell'app, test) ---------- */

const isInt = (v: unknown, lo: number, hi: number): v is number => typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi;
const isKey = (v: unknown) => typeof v === "string" && KEY_RE.test(v);
const list = (v: unknown, max: number, ok: (x: unknown) => boolean): boolean => Array.isArray(v) && v.length <= max && v.every(ok);
const tuple = (v: unknown, n: number): v is unknown[] => Array.isArray(v) && v.length === n;

export function detailsOk(v: unknown): v is MatchDetails {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const o = v as Record<string, unknown>;
  const own = Object.keys(o);
  if (own.length !== DETAIL_KEYS.length || !DETAIL_KEYS.every((k) => Object.prototype.hasOwnProperty.call(o, k))) return false;
  const L = DETAIL_LIMITS;
  return (
    typeof o.id === "string" &&
    ID_RE.test(o.id) &&
    (o.seconds === null || isInt(o.seconds, 0, L.seconds)) &&
    typeof o.conceded === "boolean" &&
    (o.opener === null || typeof o.opener === "boolean") &&
    Array.isArray(o.locations) &&
    o.locations.length === 3 &&
    o.locations.every((k) => k === null || (typeof k === "string" && LOCATION_KEY_RE.test(k))) &&
    list(o.score, L.rounds, (r) => tuple(r, 3) && isInt(r[0], 1, L.rounds) && isInt(r[1], 0, L.score) && isInt(r[2], 0, L.score)) &&
    list(o.breaks, L.breaks, (b) => tuple(b, 3) && isInt(b[0], 0, L.rounds) && isInt(b[1], 0, 1) && isInt(b[2], 0, 2)) &&
    list(o.kept, L.hand, isKey) &&
    list(o.back, L.hand, isKey) &&
    list(o.played, L.played, (p) => tuple(p, 2) && isKey(p[0]) && (p[1] === null || isInt(p[1], 0, 2))) &&
    list(o.deaths, L.deaths, isKey) &&
    list(o.made, L.made, isKey) &&
    list(o.hits, L.hits, (h) => tuple(h, 2) && isKey(h[0]) && isInt(h[1], 0, L.hit)) &&
    JSON.stringify(o).length <= L.bytes
  );
}
