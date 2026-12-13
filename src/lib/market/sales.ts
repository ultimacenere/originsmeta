// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica sales.test.ts)
import { convertCents, fxFor, type MarketCurrency, type MarketRange } from "./market.ts";
import type { MarketEntry } from "./filters";

/**
 * Vendite e ordini di acquisto del Mercato (13/12/2026), funzioni pure per le pagine: righe del database ricontrollate,
 * riepilogo in testa, barre del grafico. Prezzi in centesimi di dollaro come nel resto del tracker; gli euro con il cambio
 * del giorno della vendita. Le letture stanno in salesQueries.ts, la raccolta in scripts/market-collect.mjs.
 */

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const num = (v: unknown): number | null => {
  const n = typeof v === "number" ? v : typeof v === "string" && v.trim() ? Number(v) : NaN;
  return Number.isFinite(n) ? n : null;
};
const iso = (v: unknown): string | null => (typeof v === "string" && !Number.isNaN(Date.parse(v)) ? new Date(v).toISOString() : null);

/** Vendite e ordini di un pezzo, riassunti (market_depth_board). */
export type DepthSummary = {
  hash: string;
  buyPrice: number | null;
  buyOrders: number;
  sellValue: number;
  buyValue: number;
  sold24: number;
  value24: number;
  sold7: number;
  value7: number;
  /** null: le vendite di questo pezzo non le abbiamo ancora lette */
  salesAt: string | null;
  bookAt: string | null;
};

export function depthRows(rows: unknown): DepthSummary[] {
  if (!Array.isArray(rows)) return [];
  return rows.flatMap((r: Record<string, unknown>) =>
    r && typeof r.hash_name === "string"
      ? [
          {
            hash: r.hash_name,
            buyPrice: num(r.buy_price),
            buyOrders: num(r.buy_orders) ?? 0,
            sellValue: num(r.sell_value) ?? 0,
            buyValue: num(r.buy_value) ?? 0,
            sold24: num(r.sold_24h) ?? 0,
            value24: num(r.value_24h) ?? 0,
            sold7: num(r.sold_7d) ?? 0,
            value7: num(r.value_7d) ?? 0,
            salesAt: iso(r.sales_at),
            bookAt: iso(r.book_at),
          },
        ]
      : [],
  );
}

/** Vendite di un'ora o di un giorno: istante d'inizio (ms), pezzi, incasso in centesimi di dollaro. */
export type SalesPoint = { t: number; n: number; v: number };
/** Una vendita (o più, nella stessa ora) di un pezzo. */
export type SaleLine = { hash: string; t: number; price: number; n: number };
export type SalesOverview = { hours: SalesPoint[]; days: SalesPoint[]; latest: SaleLine[] };

/** La risposta di market_sales_overview; null se la forma non è quella attesa. */
export function parseOverview(json: unknown): SalesOverview | null {
  const j = json as { hours?: unknown; days?: unknown; latest?: unknown } | null;
  if (!j || !Array.isArray(j.hours) || !Array.isArray(j.days) || !Array.isArray(j.latest)) return null;
  const point = (t: number, n: unknown, v: unknown): SalesPoint[] => {
    const [pn, pv] = [num(n), num(v)];
    return Number.isFinite(t) && pn !== null && pn > 0 && pv !== null ? [{ t, n: pn, v: pv }] : [];
  };
  return {
    hours: j.hours.flatMap((x: unknown[]) => point(Number(x?.[0]) * 1000, x?.[1], x?.[2])),
    days: j.days.flatMap((x: unknown[]) => point(Date.parse(`${x?.[0]}T00:00:00Z`), x?.[1], x?.[2])),
    latest: j.latest.flatMap((x: unknown[]) => {
      const [t, price, n] = [num(x?.[1]), num(x?.[2]), num(x?.[3])];
      return typeof x?.[0] === "string" && t !== null && price !== null && n !== null ? [{ hash: x[0], t: t * 1000, price, n }] : [];
    }),
  };
}

/** Righe di market_sales di un pezzo come ore e giorni (UTC). */
export function pointsFromRows(rows: unknown): { hours: SalesPoint[]; days: SalesPoint[]; lines: SaleLine[] } {
  const lines: SaleLine[] = [];
  if (Array.isArray(rows))
    for (const r of rows as Record<string, unknown>[]) {
      const [at, price, n] = [iso(r?.hour), num(r?.price), num(r?.sold)];
      if (at && price !== null && n !== null && n > 0) lines.push({ hash: "", t: Date.parse(at), price, n });
    }
  lines.sort((a, b) => a.t - b.t);
  const days = new Map<number, SalesPoint>();
  for (const l of lines) {
    const t = Math.floor(l.t / DAY) * DAY;
    const d = days.get(t) ?? { t, n: 0, v: 0 };
    days.set(t, { t, n: d.n + l.n, v: d.v + l.n * l.price });
  }
  return { hours: lines.map((l) => ({ t: l.t, n: l.n, v: l.n * l.price })), days: [...days.values()], lines };
}

/** Pezzi venduti e prezzo mediano (pesato sui pezzi) nelle vendite dopo `since`. */
export function soldSince(lines: readonly SaleLine[], since: number): { n: number; median: number | null } {
  const recent = lines.filter((l) => l.t > since).sort((a, b) => a.price - b.price);
  const n = recent.reduce((s, l) => s + l.n, 0);
  let seen = 0;
  for (const l of recent) {
    seen += l.n;
    if (seen * 2 >= n) return { n, median: l.price };
  }
  return { n, median: null };
}

/**
 * Le barre del grafico: ore nelle ultime 24 ore, giorni (UTC) negli altri intervalli, settimane quando i giorni sono più di
 * 120. Gli intervalli senza vendite restano a zero: il grafico non salta i giorni vuoti.
 */
export function salesBars(range: MarketRange, hours: readonly SalesPoint[], days: readonly SalesPoint[], now: number): { bars: SalesPoint[]; step: "hour" | "day" | "week" } {
  const fill = (points: readonly SalesPoint[], from: number, to: number, size: number): SalesPoint[] => {
    const out: SalesPoint[] = [];
    for (let t = from; t <= to; t += size) out.push({ t, n: 0, v: 0 });
    for (const p of points) {
      const b = p.t >= from ? out[Math.floor((p.t - from) / size)] : undefined;
      if (b) {
        b.n += p.n;
        b.v += p.v;
      }
    }
    return out;
  };
  if (range === "24h") {
    const last = Math.floor(now / HOUR) * HOUR;
    return { bars: fill(hours, last - 23 * HOUR, last, HOUR), step: "hour" };
  }
  const today = Math.floor(now / DAY) * DAY;
  const first = days.length ? Math.min(...days.map((d) => d.t)) : today;
  const from = range === "7d" ? today - 6 * DAY : range === "30d" ? today - 29 * DAY : Math.min(first, today - 6 * DAY);
  if ((today - from) / DAY <= 120) return { bars: fill(days, from, today, DAY), step: "day" };
  const weeks = Math.ceil((today - from + DAY) / (7 * DAY));
  return { bars: fill(days, today + DAY - weeks * 7 * DAY, today, 7 * DAY), step: "week" };
}

/** Un incasso nella valuta scelta, con il cambio del giorno della vendita. */
export function valueIn(p: { t: number; v: number }, currency: MarketCurrency, fx: ReadonlyMap<string, number>, latest: number | null): number {
  return convertCents(p.v, currency, fxFor(new Date(p.t).toISOString().slice(0, 10), fx, latest)) ?? p.v;
}

/** Il riepilogo in testa: solo quando quasi tutti i pezzi in vendita sono stati letti, se no i totali sarebbero parziali. */
export type MarketSummary = { sold24: number; value24: number; listings: number; sellValue: number; wanted: number; buyValue: number };
export const SUMMARY_MIN_COVERAGE = 0.95;

export function marketSummary(rows: readonly DepthSummary[], items: readonly { hash_name: string; listings: number }[]): MarketSummary | null {
  const byHash = new Map(rows.filter((r) => r.salesAt && r.bookAt).map((r) => [r.hash, r]));
  const onSale = items.filter((i) => i.listings > 0);
  if (!onSale.length || onSale.filter((i) => byHash.has(i.hash_name)).length < onSale.length * SUMMARY_MIN_COVERAGE) return null;
  const out: MarketSummary = { sold24: 0, value24: 0, listings: onSale.reduce((s, i) => s + i.listings, 0), sellValue: 0, wanted: 0, buyValue: 0 };
  for (const r of byHash.values()) {
    out.sold24 += r.sold24;
    out.value24 += r.value24;
    out.sellValue += r.sellValue;
    out.wanted += r.buyOrders;
    out.buyValue += r.buyValue;
  }
  return out;
}

/** I pezzi con quanti se ne sono venduti in 7 giorni (null se non letti). */
export function attachSales<T extends MarketEntry>(entries: readonly T[], rows: readonly DepthSummary[]): T[] {
  const byHash = new Map(rows.filter((r) => r.salesAt).map((r) => [r.hash, r.sold7]));
  return entries.map((e) => ({ ...e, sold7d: byHash.get(e.hash) ?? null }));
}

/** Il libro di un pezzo: le righe migliori da mostrare e quanti pezzi restano fuori. */
export type BookSide = { rows: [number, number][]; more: number };
export function bookSide(raw: unknown, total: number, max = 6): BookSide {
  const all = Array.isArray(raw) ? raw.flatMap((x): [number, number][] => (Array.isArray(x) && num(x[0]) !== null && num(x[1]) !== null ? [[Number(x[0]), Number(x[1])]] : [])) : [];
  // due prezzi vicini in euro possono cadere sullo stesso centesimo di dollaro: una riga sola
  const merged: [number, number][] = [];
  for (const [p, n] of all) {
    const last = merged[merged.length - 1];
    if (last && last[0] === p) last[1] += n;
    else merged.push([p, n]);
  }
  const rows = merged.slice(0, max);
  return { rows, more: Math.max(0, total - rows.reduce((s, r) => s + r[1], 0)) };
}
