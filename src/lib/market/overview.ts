// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica overview.test.ts)
import { PIECE_GROUPS, changePct, convertCents, type MarketCurrency, type MarketRange, type PieceGroup } from "./market.ts";
import type { MarketEntry } from "./filters";
import type { Offer } from "./offers";
import type { DepthSummary, SaleLine, SalesPoint } from "./sales";

/**
 * Panoramica del Mercato (14/12/2026, Pierluigi: "riusciamo a creare un overview dashboard del market? con tutti i dati
 * possibili e anche i trend principali?"), funzioni pure: andamento del pezzo tipico, pezzi saliti e scesi, tipi, fasce di
 * prezzo, gradi, mappa della spesa. Prezzi in centesimi di dollaro. Le letture stanno in overviewQueries.ts.
 */

const HOUR = 3_600_000;
const DAY = 24 * HOUR;

/** Il valore di mezzo; null senza valori. */
export function median(values: readonly number[]): number | null {
  if (!values.length) return null;
  const s = [...values].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

// ---------- andamento ----------

export type HistoryRow = { hash: string; t: number; close: number; listings: number };
/** `pct`: di quanto è cambiato il pezzo tipico dal primo punto; `listings`: offerte in tutto; `value`: la copia più economica di ogni pezzo in vendita, sommate (centesimi di dollaro). */
export type TrendPoint = { t: number; pct: number; listings: number; value: number };
/**
 * Sotto questi pezzi la curva non parla del mercato: fino all'8/12/2026 in vendita ce n'erano meno di trenta, e nelle prime
 * ore del 9 i prezzi chiesti erano a caso (partendo da 50 pezzi il calo sembrava del 76% invece del 53%).
 */
export const TREND_MIN_PIECES = 100;

/**
 * Il pezzo tipico nel tempo: a ogni istante la mediana delle variazioni dei singoli pezzi dal primo istante con abbastanza
 * pezzi, solo su quelli che c'erano in tutti e due. Così un pezzo nuovo e caro non fa "salire" il mercato e un prezzo
 * assurdo non lo sposta. Saltati gli istanti letti a metà (meno dell'80% dei pezzi del punto prima).
 */
export function marketTrend(rows: readonly HistoryRow[], minPieces = TREND_MIN_PIECES): TrendPoint[] {
  const byT = new Map<number, Map<string, HistoryRow>>();
  for (const r of rows) {
    if (r.close <= 0) continue;
    const m = byT.get(r.t) ?? new Map<string, HistoryRow>();
    m.set(r.hash, r);
    byT.set(r.t, m);
  }
  const times = [...byT.keys()].sort((a, b) => a - b);
  const first = times.findIndex((t) => byT.get(t)!.size >= minPieces);
  if (first < 0) return [];
  const base = byT.get(times[first])!;
  const out: TrendPoint[] = [];
  let size = 0;
  for (const t of times.slice(first)) {
    const now = byT.get(t)!;
    if (now.size < size * 0.8) continue;
    const moves: number[] = [];
    let [listings, value] = [0, 0];
    for (const [hash, r] of now) {
      listings += r.listings;
      value += r.close;
      const b = base.get(hash);
      if (b) moves.push((r.close / b.close - 1) * 100);
    }
    if (moves.length < minPieces / 2) continue;
    size = now.size;
    out.push({ t, pct: median(moves)!, listings, value });
  }
  return out;
}

// ---------- il riquadro in cima: sei misure nel tempo ----------

/**
 * Riquadro in cima alla panoramica (14/12/2026, Pierluigi: "a seconda di cosa selezioni ti fa vedere un grafico nel tempo",
 * "anche più di tre, cerchiamo di renderlo migliore"): sei misure, quattro periodi e, di fianco al grafico, i pezzi che
 * hanno mosso quella misura.
 */
export const PULSE_METRICS = ["value", "typical", "listings", "spent", "sold", "avg"] as const;
export type PulseMetric = (typeof PULSE_METRICS)[number];
/** `v`: centesimi di dollaro, percentuale o pezzi, secondo la misura. */
export type PulseMove = { hash: string; v: number };
export const PULSE_MOVES = 5;

/** Ogni quante ore si legge un punto: i giorni di "tutto" vengono dalla tabella giornaliera. */
const STEPS = { "24h": [24, 1], "7d": [7 * 24, 4], "30d": [30 * 24, 12] } as const;
export function pulseInstants(range: keyof typeof STEPS, now: number): number[] {
  const [span, every] = STEPS[range];
  const last = Math.floor(now / (every * HOUR)) * every * HOUR;
  return Array.from({ length: span / every + 1 }, (_, i) => last - i * every * HOUR).reverse();
}
/** Il primo giorno con abbastanza pezzi in vendita (vedi TREND_MIN_PIECES). */
export const PULSE_SINCE = Date.UTC(2026, 11, 9);
/** I giorni di "tutto", fino a ieri: al massimo 60, diradati alla stessa distanza. */
export function pulseDays(now: number, max = 60): string[] {
  const yesterday = Math.floor(now / DAY) * DAY - DAY;
  const n = Math.floor((yesterday - PULSE_SINCE) / DAY) + 1;
  const every = Math.max(1, Math.ceil(n / max));
  const out: string[] = [];
  for (let t = yesterday; t >= PULSE_SINCE; t -= every * DAY) out.push(new Date(t).toISOString().slice(0, 10));
  return out.reverse();
}

const top = (rows: PulseMove[]): PulseMove[] => rows.filter((r) => r.v !== 0).sort((a, b) => Math.abs(b.v) - Math.abs(a.v)).slice(0, PULSE_MOVES);
/** Sotto un dollaro il raddoppio di un prezzo non è una notizia: da 0,12 a 0,26 fa +117%. */
const MOVE_MIN_CENTS = 100;
/** I pezzi che si sono mossi di più fra due istanti. Un pezzo arrivato conta per intero, uno finito anche (in meno). */
export function stockMoves(rows: readonly HistoryRow[], t0: number, t1: number): Record<"value" | "typical" | "listings", PulseMove[]> {
  const at = (t: number) => new Map(rows.filter((r) => r.t === t && r.close > 0).map((r) => [r.hash, r]));
  const [a, b] = [at(t0), at(t1)];
  const all = [...new Set([...a.keys(), ...b.keys()])];
  return {
    value: top(all.map((hash) => ({ hash, v: (b.get(hash)?.close ?? 0) - (a.get(hash)?.close ?? 0) }))),
    typical: top(
      all.flatMap((hash) => {
        const [x, y] = [a.get(hash), b.get(hash)];
        return x && y && Math.max(x.close, y.close) >= MOVE_MIN_CENTS ? [{ hash, v: (y.close / x.close - 1) * 100 }] : [];
      }),
    ),
    listings: top(all.map((hash) => ({ hash, v: (b.get(hash)?.listings ?? 0) - (a.get(hash)?.listings ?? 0) }))),
  };
}

type SalesKey = "spent" | "sold" | "avg";
/** I pezzi che pesano di più nelle vendite da `since`; `avg`: venduti al prezzo più alto. */
export function salesMoves(lines: readonly SaleLine[], since: number): Record<SalesKey, PulseMove[]> {
  const by = new Map<string, { n: number; v: number; max: number }>();
  for (const l of lines) {
    if (l.t < since) continue;
    const x = by.get(l.hash) ?? { n: 0, v: 0, max: 0 };
    by.set(l.hash, { n: x.n + l.n, v: x.v + l.n * l.price, max: Math.max(x.max, l.price) });
  }
  const pick = (f: (x: { n: number; v: number; max: number }) => number) => top([...by].map(([hash, x]) => ({ hash, v: f(x) })));
  return { spent: pick((x) => x.v), sold: pick((x) => x.n), avg: pick((x) => x.max) };
}

/** Dodici righe riempiono una, due, tre o quattro colonne. */
export const TOP_SALES = 12;
/** Le vendite al prezzo più alto da `since`; a pari prezzo prima la più recente. */
export function topSales(lines: readonly SaleLine[], since = -Infinity, max = TOP_SALES): SaleLine[] {
  return lines.filter((l) => l.t >= since).sort((a, b) => b.price - a.price || b.t - a.t).slice(0, max);
}

/** Sotto queste vendite nel periodo prima il confronto non dice niente. */
const CHANGE_MIN_SOLD = 100;
/**
 * Le vendite contro lo stesso tempo subito prima, in percentuale. Le ultime ore le vediamo in ritardo: i due periodi
 * finiscono tutti e due quattro ore fa, così si confrontano ore già complete.
 */
export function salesChange(lines: readonly SaleLine[], hours: number, now: number): Record<SalesKey, number> | null {
  const end = Math.floor(now / HOUR) * HOUR - SALES_DAY_LAG_HOURS * HOUR;
  const sum = (from: number, to: number) => lines.reduce((s, l) => (l.t >= from && l.t < to ? { n: s.n + l.n, v: s.v + l.n * l.price } : s), { n: 0, v: 0 });
  const [a, b] = [sum(end - 2 * hours * HOUR, end - hours * HOUR), sum(end - hours * HOUR, end)];
  if (a.n < CHANGE_MIN_SOLD || !b.n) return null;
  const pct = (x: number, y: number) => (y / x - 1) * 100;
  return { spent: pct(a.v, b.v), sold: pct(a.n, b.n), avg: pct(a.v / a.n, b.v / b.n) };
}

export type PulseStock = { points: TrendPoint[]; moves: ReturnType<typeof stockMoves> };
export type PulseSales = { moves: ReturnType<typeof salesMoves>; change: ReturnType<typeof salesChange> };
export type MarketPulse = { stock: Record<MarketRange, PulseStock>; sales: Record<"24h" | "7d" | "30d", PulseSales>; top: Record<MarketRange, SaleLine[]> };

/** Punti e pezzi di un periodo: le righe degli istanti scelti più il prezzo di adesso. */
export function pulseStock(rows: readonly HistoryRow[], minPieces = TREND_MIN_PIECES): PulseStock {
  const points = marketTrend(rows, minPieces);
  return { points, moves: points.length > 1 ? stockMoves(rows, points[0].t, points[points.length - 1].t) : { value: [], typical: [], listings: [] } };
}

// ---------- 24 ore ----------

type Priced = Pick<MarketEntry, "price" | "price24h" | "listings">;

/** Pezzi in vendita saliti, scesi e fermi in 24 ore, e la variazione tipica. Null senza confronti. */
export function breadth(entries: readonly Priced[]): { up: number; down: number; flat: number; typical: number } | null {
  const moves = entries.flatMap((e) => (e.listings > 0 ? [changePct(e.price, e.price24h)] : [])).filter((p) => p !== null);
  if (!moves.length) return null;
  const up = moves.filter((p) => p >= 0.05).length;
  const down = moves.filter((p) => p <= -0.05).length;
  return { up, down, flat: moves.length - up - down, typical: median(moves)! };
}

/** Ore dopo la mezzanotte UTC prima di dare per completo il giorno prima: Steam scrive le vendite in ritardo e il giro dura due o tre ore. */
export const SALES_DAY_LAG_HOURS = 4;
/** L'ultimo giorno intero di vendite e quello prima; null se mancano. */
export function lastSalesDays(days: readonly SalesPoint[], now: number): { day: SalesPoint; before: SalesPoint } | null {
  const last = Math.floor((now - SALES_DAY_LAG_HOURS * HOUR) / DAY) * DAY - DAY;
  const day = days.find((d) => d.t === last);
  const before = days.find((d) => d.t === last - DAY);
  return day && before ? { day, before } : null;
}

// ---------- spesa, acquisti, scorte ----------

/** Quanta parte della spesa degli ultimi 7 giorni va ai pezzi che incassano di più, in percentuale. */
export function spendShare(depth: readonly Pick<DepthSummary, "value7">[], top = 10): number | null {
  const v = depth.map((d) => d.value7).sort((a, b) => b - a);
  const all = v.reduce((s, x) => s + x, 0);
  return all > 0 && v.length > top ? (v.slice(0, top).reduce((s, x) => s + x, 0) / all) * 100 : null;
}

/** Quanto offre chi compra rispetto al prezzo chiesto: la mediana dell'ordine più alto sul prezzo più basso, in percentuale. */
export function bidShare(entries: readonly Pick<MarketEntry, "hash" | "price" | "listings">[], depth: readonly Pick<DepthSummary, "hash" | "buyPrice">[]): number | null {
  const bids = new Map(depth.map((d) => [d.hash, d.buyPrice]));
  const shares = entries.flatMap((e) => {
    const bid = bids.get(e.hash);
    return e.listings > 0 && e.price && bid ? [Math.min(100, (bid / e.price) * 100)] : [];
  });
  return median(shares);
}

/** Giorni per vendere tutte le offerte di adesso al ritmo degli ultimi 7 giorni. */
export function daysOfStock(listings: number, sold7: number): number | null {
  return sold7 > 0 && listings > 0 ? listings / (sold7 / 7) : null;
}

// ---------- per tipo ----------

export type GroupRow = { group: PieceGroup; pieces: number; listings: number; sellValue: number; sold7: number; value7: number; change: number | null };
/** Una riga per tipo, dalla spesa più alta. `pieces` e `listings` contano solo quello che è in vendita. */
export function groupRows(entries: readonly (Priced & Pick<MarketEntry, "hash" | "group">)[], depth: readonly DepthSummary[]): GroupRow[] {
  const byHash = new Map(depth.map((d) => [d.hash, d]));
  return PIECE_GROUPS.flatMap((group: PieceGroup): GroupRow[] => {
    const mine = entries.filter((e) => (e.group ?? "other") === group);
    const on = mine.filter((e) => e.listings > 0);
    const sum = (k: "sellValue" | "sold7" | "value7") => mine.reduce((s, e) => s + (byHash.get(e.hash)?.[k] ?? 0), 0);
    const row = { group, pieces: on.length, listings: on.reduce((s, e) => s + e.listings, 0), sellValue: sum("sellValue"), sold7: sum("sold7"), value7: sum("value7"), change: breadth(mine)?.typical ?? null };
    return row.pieces || row.sold7 ? [row] : [];
  }).sort((a: GroupRow, b: GroupRow) => b.value7 - a.value7);
}

// ---------- offerte per prezzo e per grado ----------

/** Dove finisce ogni fascia, in unità della valuta; l'ultima è aperta. */
export const PRICE_BANDS = [1, 5, 10, 25, 50, 100] as const;
/** Quante offerte in ogni fascia, nella valuta scelta. */
export function priceBands(offers: readonly Pick<Offer, "cents" | "n">[], currency: MarketCurrency, usdPerEur: number | null): number[] {
  const out = Array.from({ length: PRICE_BANDS.length + 1 }, () => 0);
  for (const o of offers) {
    const v = (convertCents(o.cents, currency, usdPerEur) ?? o.cents) / 100;
    const i = PRICE_BANDS.findIndex((b) => v < b);
    out[i < 0 ? PRICE_BANDS.length : i] += o.n;
  }
  return out;
}

/** I gradi in otto fasce: i tre più alti da soli, i mezzi voti con il loro intero, i bassi insieme (da soli sono poche copie). */
export const GRADE_BANDS = ["S", "10E", "10", "9–9.5", "8–8.5", "7–7.5", "5–6.5", "1–4.5"] as const;
export function gradeBand(grade: string): string {
  const n = Number(grade);
  if (!Number.isFinite(n) || n >= 10) return grade;
  return n >= 7 ? `${Math.floor(n)}–${Math.floor(n)}.5` : n >= 5 ? "5–6.5" : "1–4.5";
}

export type GradeRow = { grade: string; n: number; times: number | null };
/** Sotto queste carte il "quanto costa in più" di un grado dipende da una carta sola. */
export const GRADE_MIN_CARDS = 5;
/**
 * Le offerte delle carte per fascia di grado, dalla migliore. `times`: quante volte costa la copia più economica di quel grado rispetto
 * alla copia più economica della stessa carta (mediana sulle carte): un confronto fra copie della stessa carta, non fra carte.
 */
export function gradeSpread(offers: readonly Offer[]): GradeRow[] {
  const cards = new Map<string, Map<string, number>>();
  const count = new Map<string, number>();
  for (const o of offers) {
    if (!o.grade || o.grade === "-" || o.cents <= 0) continue;
    const band = gradeBand(o.grade);
    count.set(band, (count.get(band) ?? 0) + o.n);
    const m = cards.get(o.hash) ?? new Map<string, number>();
    m.set(band, Math.min(m.get(band) ?? Infinity, o.cents));
    cards.set(o.hash, m);
  }
  return [...count]
    .map(([grade, n]) => {
      const ratios = [...cards.values()].flatMap((m) => (m.size > 1 && m.has(grade) ? [m.get(grade)! / Math.min(...m.values())] : []));
      return { grade, n, times: ratios.length >= GRADE_MIN_CARDS ? median(ratios) : null };
    })
    .sort((a, b) => GRADE_BANDS.findIndex((g) => g === a.grade) - GRADE_BANDS.findIndex((g) => g === b.grade));
}

// ---------- mappa della spesa ----------

export type Rect = { x: number; y: number; w: number; h: number };
/** Riquadri con l'area proporzionale ai valori (già dal più grande), il più possibile quadrati, dentro `w` × `h`. */
export function squarify(values: readonly number[], w: number, h: number): Rect[] {
  const total = values.reduce((s, v) => s + v, 0);
  if (!(total > 0) || !(w > 0) || !(h > 0)) return [];
  const areas = values.map((v) => (v / total) * w * h);
  const out: Rect[] = [];
  let [x, y, rw, rh] = [0, 0, w, h];
  let i = 0;
  const worst = (row: readonly number[], side: number) => {
    const s = row.reduce((a, b) => a + b, 0);
    return Math.max(...row.map((a) => Math.max((side * side * a) / (s * s), (s * s) / (side * side * a))));
  };
  while (i < areas.length) {
    const side = Math.min(rw, rh);
    let row = [areas[i]];
    while (i + row.length < areas.length && worst([...row, areas[i + row.length]], side) <= worst(row, side)) row = [...row, areas[i + row.length]];
    const sum = row.reduce((a, b) => a + b, 0);
    const thick = sum / side;
    let at = 0;
    for (const a of row) {
      const len = a / thick;
      out.push(rw >= rh ? { x, y: y + at, w: thick, h: len } : { x: x + at, y, w: len, h: thick });
      at += len;
    }
    if (rw >= rh) [x, rw] = [x + thick, rw - thick];
    else [y, rh] = [y + thick, rh - thick];
    i += row.length;
  }
  return out;
}

/** Il colore di una variazione in 24 ore: due passi per verso e il grigio dei pezzi fermi. */
export type Heat = "down2" | "down1" | "flat" | "up1" | "up2";
export function heatOf(pct: number | null): Heat {
  if (pct === null || Math.abs(pct) < 2) return "flat";
  return pct < 0 ? (pct <= -15 ? "down2" : "down1") : pct >= 15 ? "up2" : "up1";
}
