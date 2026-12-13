// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica offers.test.ts)
import { GRADE_RE, type Tick } from "./market.ts";

/**
 * Tutti gli annunci del Mercato insieme (13/12/2026, richiesta di MagicOfHands: "vedi tutto insieme e si aggiorna
 * velocemente", per chi cerca l'offerta più bassa), funzioni pure per la pagina /market/listings. Due fonti già lette dal
 * raccoglitore: le offerte una per una delle carte da collezione, con il grado (market_grades.offers), e il libro degli
 * ordini di tutto il resto, prezzo per prezzo (market_depth.sells). Il giro dei prezzi, ogni 10 minuti, dice il prezzo più
 * basso di ogni pezzo: `liveOffers` lo usa per togliere gli annunci spariti e aggiungere quello nuovo più basso, anche
 * prima di rileggerli. Prezzi in centesimi di dollaro.
 */

/** Un annuncio (o più, allo stesso prezzo). `grade` null: non ne ha o non lo sappiamo; `seen`: quando l'abbiamo visto per la prima volta (ms), null se c'era già. */
/**
 * `seen` in millisecondi: positivo = trovato in quel momento; negativo = in quel momento c'era già (alla prima lettura di un
 * pezzo non si sa da quanto); null = non lo sappiamo.
 */
export type Offer = { hash: string; grade: string | null; cents: number; n: number; seen: number | null };
/** Le offerte lette di un pezzo; `at` = quando (ms). */
export type ItemOffers = { offers: Omit<Offer, "hash">[]; at: number };

const time = (v: unknown): number | null => (typeof v === "string" && !Number.isNaN(Date.parse(v)) ? Date.parse(v) : null);

/** Righe di market_grades con `offers` = [[id, grado, centesimi, secondi|null], …]; chi non ce le ha resta fuori. */
export function gradedOffers(rows: unknown): Map<string, ItemOffers> {
  const out = new Map<string, ItemOffers>();
  if (!Array.isArray(rows)) return out;
  for (const r of rows as (Record<string, unknown> | null)[]) {
    const at = time(r?.read_at);
    if (!r || typeof r.hash_name !== "string" || at === null || !Array.isArray(r.offers)) continue;
    const offers = (r.offers as unknown[]).flatMap((o) => {
      if (!Array.isArray(o)) return [];
      const [grade, cents, seen] = [String(o[1]), Number(o[2]), o[3] === null || o[3] === undefined ? null : Number(o[3]) * 1000];
      return Number.isInteger(cents) && cents > 0 ? [{ grade: GRADE_RE.test(grade) && grade !== "-" ? grade : null, cents, n: 1, seen: seen !== null && Number.isFinite(seen) ? seen : null }] : [];
    });
    out.set(r.hash_name, { offers, at });
  }
  return out;
}

/** Righe di market_depth con `sells` = [[centesimi, pezzi, secondi], …]; i secondi mancano finché il database non li mette. */
export function bookOffers(rows: unknown): Map<string, ItemOffers> {
  const out = new Map<string, ItemOffers>();
  if (!Array.isArray(rows)) return out;
  for (const r of rows as (Record<string, unknown> | null)[]) {
    const at = time(r?.book_at);
    if (!r || typeof r.hash_name !== "string" || at === null || !Array.isArray(r.sells)) continue;
    const by = new Map<number, { n: number; seen: number | null }>();
    for (const s of r.sells as unknown[]) {
      const [cents, n, sec] = Array.isArray(s) ? [Number(s[0]), Number(s[1]), Number(s[2] ?? NaN)] : [0, 0, NaN];
      if (Number.isInteger(cents) && cents > 0 && Number.isInteger(n) && n > 0) {
        const p = by.get(cents);
        const seen = Number.isFinite(sec) ? sec * 1000 : null;
        by.set(cents, { n: (p?.n ?? 0) + n, seen: p && seenRank(p.seen) > seenRank(seen) ? p.seen : seen });
      }
    }
    out.set(r.hash_name, { offers: [...by].map(([cents, x]) => ({ grade: null, cents, ...x })), at });
  }
  return out;
}

/** Dal più recente: prima quelli trovati in un momento preciso, poi quelli che c'erano già, in fondo quelli senza ora. */
const seenRank = (seen: number | null) => (seen === null ? -Infinity : seen > 0 ? seen : -1e15 - seen);

/** Le fasce di tempo del filtro e dei titoletti: ore dalla volta che l'annuncio è stato trovato. */
export const OFFER_BANDS = [1, 6, 24] as const;
/** 0 = ultima ora, 1 = fino a 6 ore, 2 = fino a 24, 3 = di più, 4 = c'era già o non si sa. `now` è l'ora dell'ultima lettura. */
export function offerBand(seen: number | null, now: number): number {
  if (seen === null || seen <= 0) return OFFER_BANDS.length + 1;
  const i = OFFER_BANDS.findIndex((h) => now - seen < h * 3_600_000);
  return i < 0 ? OFFER_BANDS.length : i;
}

/** Margine fra due letture dello stesso prezzo: Steam converte col suo cambio, noi con quello della BCE. */
export const priceSlack = (cents: number) => Math.max(2, Math.round(cents * 0.03));

/**
 * Gli annunci di adesso. `items` sono i pezzi col prezzo più basso e il numero di offerte dell'ultimo giro (`priceAt`): un
 * pezzo senza offerte non ha annunci, quelli più bassi del prezzo di adesso sono stati venduti o tolti, e se nessuno arriva a
 * quel prezzo ce n'è uno nuovo che non abbiamo ancora letto, comparso quando il prezzo è cambiato (`price_at`: con l'ora del
 * giro ripartiva da capo ogni 10 minuti). Se la lettura degli annunci è più recente del giro, vale lei.
 */
export function liveOffers(items: readonly { hash_name: string; price: number | null; listings: number; price_at?: string | null }[], graded: ReadonlyMap<string, ItemOffers>, book: ReadonlyMap<string, ItemOffers>, priceAt: number | null): Offer[] {
  return items.flatMap((it): Offer[] => {
    const { hash_name: hash, price } = it;
    if (price === null || it.listings <= 0) return [];
    const read = graded.get(hash) ?? book.get(hash);
    // senza l'ora del cambio sappiamo solo che all'ultimo giro c'era
    const moved = time(it.price_at) ?? (priceAt === null ? null : -priceAt);
    if (!read) return [{ hash, grade: null, cents: price, n: 1, seen: moved }];
    const all = read.offers.map((o) => ({ hash, ...o }));
    if (priceAt !== null && read.at >= priceAt && all.length) return all;
    const slack = priceSlack(price);
    const kept = all.filter((o) => o.cents >= price - slack);
    const fresh = !kept.some((o) => o.cents <= price + slack);
    return fresh ? [{ hash, grade: null, cents: price, n: 1, seen: moved }, ...kept] : kept;
  });
}

/** Il grado sta nella singola copia e ce l'hanno solo le carte ("…_unique"): "?" se l'offerta non l'abbiamo ancora letta, null per gli altri oggetti. */
export const shownGrade = (o: Pick<Offer, "hash" | "grade">): string | null => o.grade ?? (o.hash.endsWith("_unique") ? "?" : null);

/** Per ogni carta il grado dell'offerta più bassa, quella del prezzo sul Tabellone; a pari prezzo vince un grado che sappiamo. */
export function lowGrades(offers: readonly Offer[]): Map<string, string> {
  const low = new Map<string, Offer>();
  for (const o of offers) {
    const was = low.get(o.hash);
    if (!was || o.cents < was.cents || (o.cents === was.cents && !was.grade)) low.set(o.hash, o);
  }
  return new Map([...low].flatMap(([hash, o]) => { const g = shownGrade(o); return g ? [[hash, g] as const] : []; }));
}

/**
 * Il segno di un'offerta: il prezzo di un annuncio su Steam non cambia mai, si muove il più basso del pezzo. Quindi la freccia
 * sta sull'offerta più bassa e le altre sono uguali a prima.
 */
export const offerTick = (cents: number, low: number, tick: Tick | null): Tick | null => (tick === null || cents <= low ? tick : "same");

export const OFFER_SORTS = ["new", "low", "high", "name"] as const;
export type OfferSort = (typeof OFFER_SORTS)[number];

const newest = (a: number | null, b: number | null) => (seenRank(a) === seenRank(b) ? 0 : seenRank(b) - seenRank(a));

/** Ordine dell'elenco; a parità (e per gli annunci di cui non sappiamo quando sono comparsi) dal meno caro. */
export function sortOffers<T extends { cents: number; seen: number | null; title: string }>(rows: readonly T[], sort: OfferSort, locale: string): T[] {
  const low = (a: T, b: T) => a.cents - b.cents || a.title.localeCompare(b.title, locale);
  return [...rows].sort((a, b) => (sort === "new" ? newest(a.seen, b.seen) || low(a, b) : sort === "high" ? low(b, a) : sort === "name" ? a.title.localeCompare(b.title, locale) || low(a, b) : low(a, b)));
}

/** Quanti pezzi, il prezzo più basso e quello di mezzo (metà costa meno, metà di più). */
export function offerStats(rows: readonly { cents: number; n: number }[]): { n: number; low: number | null; median: number | null } {
  const sorted = [...rows].sort((a, b) => a.cents - b.cents);
  const n = sorted.reduce((s, r) => s + r.n, 0);
  let seen = 0;
  for (const r of sorted) {
    seen += r.n;
    if (seen * 2 >= n) return { n, low: sorted[0].cents, median: r.cents };
  }
  return { n, low: null, median: null };
}
