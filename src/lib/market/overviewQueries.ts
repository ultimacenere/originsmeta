import { readFileSync } from "node:fs";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import { supabasePublic } from "@/lib/supabase/public";
import { marketTrend, trendHours, type HistoryRow, type TrendPoint } from "./overview";

/**
 * L'andamento del Mercato per /market/overview (14/12/2026): una lettura ogni dieci minuti per tutte le lingue (la voce
 * della cache è una sola e tiene solo i punti del grafico, non le migliaia di righe lette). Sette giorni a un punto ogni
 * quattro ore più il prezzo di adesso, trenta giorni a un punto al giorno. Gli errori lanciano: l'ISR tiene la pagina di
 * prima. In `next dev` con MARKET_FIXTURE lo storico viene dal file.
 */
export type MarketTrends = { week: TrendPoint[]; month: TrendPoint[] };

const PAGE = 1000;
const DAY = 86_400_000;
type Raw = { hash_name: string; close: number | null; listings: number; at: string };

const rowsOf = (raw: readonly Raw[]): HistoryRow[] => raw.flatMap((r) => (r.close !== null && r.listings > 0 ? [{ hash: r.hash_name, t: Date.parse(r.at), close: r.close, listings: r.listings }] : []));
const trends = (week: readonly Raw[], month: readonly Raw[]): MarketTrends => ({ week: marketTrend(rowsOf(week)), month: marketTrend(rowsOf(month)) });

async function readTrends(): Promise<MarketTrends> {
  const db = supabasePublic();
  if (!db) return { week: [], month: [] };
  const now = Date.now();
  const all = async (page: (from: number) => PromiseLike<{ data: unknown; error: { message: string } | null }>): Promise<Raw[]> => {
    const out: Raw[] = [];
    for (let from = 0; ; from += PAGE) {
      const { data, error } = await page(from);
      if (error) throw new Error(`[market overview] ${error.message}`);
      const rows = (data ?? []) as Raw[];
      out.push(...rows);
      if (rows.length < PAGE) return out;
    }
  };
  const hours = trendHours(now).map((t) => new Date(t).toISOString());
  const since = new Date(now - 30 * DAY).toISOString().slice(0, 10);
  const [week, month, live] = await Promise.all([
    all((from) => db.from("market_prices_hourly").select("hash_name, close, listings, at:hour").eq("source", "origins").in("hour", hours).order("hour").order("hash_name").range(from, from + PAGE - 1)),
    all((from) => db.from("market_prices_daily").select("hash_name, close, listings, at:day").eq("source", "origins").gte("day", since).order("day").order("hash_name").range(from, from + PAGE - 1)),
    all((from) => db.from("market_items").select("hash_name, close:price, listings").eq("source", "origins").order("hash_name").range(from, from + PAGE - 1)),
  ]);
  const at = new Date(now).toISOString();
  return trends([...week, ...live.map((r) => ({ ...r, at }))], month);
}

const cached = unstable_cache(readTrends, ["market-overview-trends-v1"], { revalidate: 600, tags: ["market-overview"] });

export const loadMarketTrends = cache(async (): Promise<MarketTrends> => {
  const path = process.env.MARKET_FIXTURE;
  if (process.env.NODE_ENV !== "development" || !path) return cached();
  type H = { hour?: string; day?: string; close: number; listings: number };
  const history = (JSON.parse(readFileSync(path, "utf8")) as { origins?: { history?: Record<string, { hourly?: H[]; daily?: H[] }> } }).origins?.history ?? {};
  const flat = (k: "hourly" | "daily", keep: (at: string) => boolean): Raw[] =>
    Object.entries(history).flatMap(([hash_name, h]) => (h[k] ?? []).map((r) => ({ hash_name, close: r.close, listings: r.listings, at: (r.hour ?? r.day)! })).filter((r) => keep(r.at)));
  return trends(flat("hourly", (at) => new Date(at).getUTCHours() % 4 === 0), flat("daily", () => true));
});
