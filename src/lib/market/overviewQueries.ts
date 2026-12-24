import { readFileSync } from "node:fs";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import { supabasePublic } from "@/lib/supabase/public";
import { TOP_SALES, pulseDays, pulseInstants, pulseStock, salesChange, salesMoves, topSales, type HistoryRow, type MarketPulse } from "./overview";
import type { SaleLine } from "./sales";

/**
 * Le sei misure del riquadro in cima a /market/overview (14/12/2026): una lettura ogni dieci minuti per tutte le lingue
 * (la voce della cache è una sola e tiene solo punti e pezzi scelti, non le migliaia di righe lette). Un punto all'ora per
 * 24 ore, ogni quattro per 7 giorni, ogni dodici per 30, un giorno per "tutto"; in fondo sempre il prezzo di adesso. Gli
 * errori lanciano: l'ISR tiene la pagina di prima. In `next dev` con MARKET_FIXTURE lo storico viene dal file.
 */
const PAGE = 1000;
const HOUR = 3_600_000;
const DAY = 24 * HOUR;
/** Istanti per richiesta: l'indirizzo con tutti insieme sarebbe troppo lungo. */
const CHUNK = 30;
type Raw = { hash_name: string; close: number | null; listings: number; at: string };
type Sale = { hash_name: string; hour: string; price: number; sold: number };

const rowsOf = (raw: readonly Raw[]): HistoryRow[] => raw.flatMap((r) => (r.close !== null && r.listings > 0 ? [{ hash: r.hash_name, t: Date.parse(r.at), close: r.close, listings: r.listings }] : []));

function build(hourly: readonly HistoryRow[], daily: readonly HistoryRow[], live: readonly HistoryRow[], lines: readonly SaleLine[], best: readonly SaleLine[], now: number): MarketPulse {
  const of = (range: "24h" | "7d" | "30d") => {
    const keep = new Set(pulseInstants(range, now));
    return pulseStock([...hourly.filter((r) => keep.has(r.t)), ...live]);
  };
  const today = Math.floor(now / DAY) * DAY;
  // gli stessi inizi delle barre (salesBars): gli elenchi contano le vendite che si vedono
  const since = { "24h": Math.floor(now / HOUR) * HOUR - 23 * HOUR, "7d": today - 6 * DAY, "30d": today - 29 * DAY };
  return {
    stock: { "24h": of("24h"), "7d": of("7d"), "30d": of("30d"), all: pulseStock([...daily, ...live]) },
    sales: {
      "24h": { moves: salesMoves(lines, since["24h"]), change: salesChange(lines, 24, now) },
      "7d": { moves: salesMoves(lines, since["7d"]), change: salesChange(lines, 7 * 24, now) },
      "30d": { moves: salesMoves(lines, since["30d"]), change: null },
    },
    top: { "24h": topSales(lines, since["24h"]), "7d": topSales(lines, since["7d"]), "30d": topSales(lines, since["30d"]), all: topSales(best) },
  };
}

async function readPulse(): Promise<MarketPulse> {
  const db = supabasePublic();
  const now = Date.now();
  if (!db) return build([], [], [], [], [], now);
  const all = async <T,>(page: (from: number) => PromiseLike<{ data: unknown; error: { message: string } | null }>): Promise<T[]> => {
    const out: T[] = [];
    for (let from = 0; ; from += PAGE) {
      const { data, error } = await page(from);
      if (error) throw new Error(`[market overview] ${error.message}`);
      const rows = (data ?? []) as T[];
      out.push(...rows);
      if (rows.length < PAGE) return out;
    }
  };
  const instants = [...new Set((["24h", "7d", "30d"] as const).flatMap((r) => pulseInstants(r, now)))].sort((a, b) => a - b).map((t) => new Date(t).toISOString());
  const chunks = Array.from({ length: Math.ceil(instants.length / CHUNK) }, (_, i) => instants.slice(i * CHUNK, (i + 1) * CHUNK));
  const days = pulseDays(now);
  const [hourly, daily, live, sales, best] = await Promise.all([
    Promise.all(chunks.map((c) => all<Raw>((from) => db.from("market_prices_hourly").select("hash_name, close, listings, at:hour").eq("source", "origins").in("hour", c).order("hour").order("hash_name").range(from, from + PAGE - 1)))),
    all<Raw>((from) => db.from("market_prices_daily").select("hash_name, close, listings, at:day").eq("source", "origins").in("day", days).order("day").order("hash_name").range(from, from + PAGE - 1)),
    all<Raw>((from) => db.from("market_items").select("hash_name, close:price, listings").eq("source", "origins").order("hash_name").range(from, from + PAGE - 1)),
    all<Sale>((from) => db.from("market_sales").select("hash_name, hour, price, sold").eq("source", "origins").gte("hour", new Date(now - 30 * DAY).toISOString()).order("hour").order("hash_name").range(from, from + PAGE - 1)),
    // di sempre: solo le prime, non tutto lo storico
    db.from("market_sales").select("hash_name, hour, price, sold").eq("source", "origins").order("price", { ascending: false }).order("hour", { ascending: false }).limit(TOP_SALES),
  ]);
  if (best.error) throw new Error(`[market overview] ${best.error.message}`);
  const at = new Date(now).toISOString();
  const linesOf = (rows: readonly Sale[]): SaleLine[] => rows.map((s) => ({ hash: s.hash_name, t: Date.parse(s.hour), price: s.price, n: s.sold }));
  return build(rowsOf(hourly.flat()), rowsOf(daily), rowsOf(live.map((r) => ({ ...r, at }))), linesOf(sales), linesOf((best.data ?? []) as Sale[]), now);
}

const cached = unstable_cache(readPulse, ["market-overview-pulse-v2"], { revalidate: 600, tags: ["market-overview"] });

export const loadMarketPulse = cache(async (): Promise<MarketPulse> => {
  const path = process.env.MARKET_FIXTURE;
  if (process.env.NODE_ENV !== "development" || !path) return cached();
  type H = { hour?: string; day?: string; close: number; listings: number };
  const history = (JSON.parse(readFileSync(path, "utf8")) as { origins?: { history?: Record<string, { hourly?: H[]; daily?: H[] }> } }).origins?.history ?? {};
  const flat = (k: "hourly" | "daily"): HistoryRow[] => rowsOf(Object.entries(history).flatMap(([hash_name, h]) => (h[k] ?? []).map((r) => ({ hash_name, close: r.close, listings: r.listings, at: (r.hour ?? r.day)! }))));
  return build(flat("hourly"), flat("daily"), [], [], [], Date.now());
});
