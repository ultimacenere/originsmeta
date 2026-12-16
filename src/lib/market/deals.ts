// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica deals.test.ts)
import { gradeRank } from "./market.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica deals.test.ts)
import { priceSlack, type Offer } from "./offers.ts";

/**
 * Gli annunci sotto la media (16/12/2026, idea del coach: "il sito dovrebbe segnalare appena entra un item se ha un prezzo
 * più basso della media"). Funzioni pure per /market/listings (bordo col gradiente e «−23% sulla media») e per gli avvisi
 * «sotto la media» del cron /api/cron/market-alerts.
 *
 * La media è quella del prezzo più basso letto ogni giorno nei 7 giorni prima di oggi. Su una carta il prezzo lo fa il
 * grado (lo stesso giorno un 7.5 a 0,42 $ e un 10 a 3,22 $), quindi un annuncio con il grado si confronta con la media del
 * suo grado; un grado raro messo in vendita a un prezzo fuori scala non gonfia la media, perché non può valere più di un
 * grado migliore (il grado 1 fa storia a sé: lo cercano i collezionisti e costa più del 10).
 *
 * Il mercato scende in fretta e da solo «sotto la media» accendeva un annuncio su cinque: si segnala solo chi non ha, per lo
 * stesso pezzo, un annuncio più economico di grado uguale o migliore. Prezzi in centesimi di dollaro.
 */

export const AVERAGE_DAYS = 7;
/** Giorni con un prezzo che servono per avere una media. */
export const AVERAGE_MIN_DAYS = 2;
export const DEAL_MIN_PCT = 5;
/** Sotto i 3 centesimi di differenza è il cambio, non un affare. */
export const DEAL_MIN_CENTS = 3;

export type Averages = Map<string, { item: number | null; grades: Map<string, number> }>;
export type Deal = { average: number; pct: number };

const DAY = 86_400_000;
export const averageFrom = (now: number): string => new Date(now - AVERAGE_DAYS * DAY).toISOString().slice(0, 10);

/**
 * Le medie dalle righe di market_prices_daily ({ hash_name, day, close }) e market_grades_daily ({ hash_name, day, grades }).
 * Oggi (`now`, giorno UTC) resta fuori: altrimenti l'affare appena entrato abbasserebbe la sua stessa media.
 */
export function averagesOf(daily: readonly unknown[], gradesDaily: readonly unknown[], now: number): Averages {
  const today = new Date(now).toISOString().slice(0, 10);
  const from = averageFrom(now);
  const items = new Map<string, number[]>();
  const grades = new Map<string, Map<string, number[]>>();
  const push = <K>(m: Map<K, number[]>, k: K, v: number) => (m.has(k) ? m.get(k)!.push(v) : m.set(k, [v]));
  const row = (r: unknown): { hash: string; r: Record<string, unknown> } | null => {
    const x = (r ?? {}) as Record<string, unknown>;
    const day = String(x.day ?? "").slice(0, 10);
    return typeof x.hash_name === "string" && day >= from && day < today ? { hash: x.hash_name, r: x } : null;
  };
  for (const raw of daily) {
    const x = row(raw);
    const close = Number(x?.r.close ?? NaN);
    if (x && Number.isFinite(close) && close > 0) push(items, x.hash, close);
  }
  for (const raw of gradesDaily) {
    const x = row(raw);
    if (!x || !Array.isArray(x.r.grades)) continue;
    const mine = grades.get(x.hash) ?? new Map<string, number[]>();
    grades.set(x.hash, mine);
    for (const g of x.r.grades as unknown[]) if (Array.isArray(g) && Number(g[1]) > 0) push(mine, String(g[0]), Number(g[1]));
  }
  const mean = (v: number[]) => (v.length >= AVERAGE_MIN_DAYS ? v.reduce((a, b) => a + b, 0) / v.length : null);
  const out: Averages = new Map();
  for (const hash of new Set([...items.keys(), ...grades.keys()])) {
    const own = [...(grades.get(hash) ?? [])].flatMap(([g, v]) => {
      const m = mean(v);
      return m === null ? [] : [[g, m] as const];
    });
    out.set(hash, { item: mean(items.get(hash) ?? []), grades: new Map(own) });
  }
  return out;
}

/** `b` vale almeno quanto `a` per chi compra: stesso grado o migliore. Il grado 1 si confronta solo con sé stesso. */
const asGood = (a: string, b: string) => a === b || (a !== "1" && gradeRank(b) > gradeRank(a));

/** La media con cui si confronta un annuncio; null se non c'è ancora abbastanza storico. */
export function averageFor(offer: Pick<Offer, "hash" | "grade">, averages: Averages): number | null {
  const a = averages.get(offer.hash);
  if (!a) return null;
  // senza grado (emote, dorsi) o grado non ancora letto: la media del prezzo più basso del pezzo
  if (offer.grade === null) return a.item;
  if (!a.grades.has(offer.grade)) return null;
  return Math.min(...[...a.grades].filter(([g]) => asGood(offer.grade!, g)).map(([, m]) => m));
}

/** Gli annunci da segnalare, con la media e di quanto stanno sotto (percento, positivo). */
export function dealsOf(offers: readonly Offer[], averages: Averages): Map<Offer, Deal> {
  const byHash = new Map<string, Offer[]>();
  for (const o of offers) byHash.set(o.hash, [...(byHash.get(o.hash) ?? []), o]);
  const out = new Map<Offer, Deal>();
  for (const o of offers) {
    const average = averageFor(o, averages);
    if (average === null || average - o.cents < DEAL_MIN_CENTS) continue;
    const pct = (1 - o.cents / average) * 100;
    if (pct < DEAL_MIN_PCT) continue;
    const cheaper = byHash.get(o.hash)!.some((x) => x.cents < o.cents && (o.grade === null || (x.grade !== null && asGood(o.grade, x.grade))));
    if (!cheaper) out.set(o, { average, pct });
  }
  return out;
}

/** "−23%": il segno è quello del meno tipografico della lingua, senza decimali. */
export const dealPct = (pct: number, locale: string): string => new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 }).format(-Math.round(pct) / 100);

/* ---------- avvisi «sotto la media» ---------- */

/** Quanto a lungo lo stesso prezzo già notificato non si notifica di nuovo. */
const SAME_PRICE_MS = DAY;

/**
 * L'annuncio per cui far scattare un avviso «sotto la media»: comparso dopo `since` (creazione o ultimo scatto), sotto la
 * media di almeno la soglia; fra più d'uno quello più sotto. `notified` è il prezzo dell'ultimo avviso, in centesimi di
 * dollaro: un'offerta di cui leggiamo il grado dopo averla già segnalata non si segnala due volte.
 */
export function dealToNotify(offers: readonly Offer[], deals: ReadonlyMap<Offer, Deal>, alert: { hashes: ReadonlySet<string>; threshold: number; since: number; notified: number | null; lastFired: number | null }, now: number): { offer: Offer; deal: Deal } | null {
  let best: { offer: Offer; deal: Deal } | null = null;
  for (const offer of offers) {
    if (!alert.hashes.has(offer.hash) || offer.seen === null || offer.seen <= alert.since) continue;
    const deal = deals.get(offer);
    if (!deal || deal.pct + 1e-9 < alert.threshold) continue;
    const again = alert.notified !== null && alert.lastFired !== null && now - alert.lastFired < SAME_PRICE_MS && Math.abs(offer.cents - alert.notified) <= priceSlack(alert.notified);
    if (!again && (!best || deal.pct > best.deal.pct)) best = { offer, deal };
  }
  return best;
}
