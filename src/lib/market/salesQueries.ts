import { readFileSync } from "node:fs";
import { cache } from "react";
import { supabasePublic } from "@/lib/supabase/public";
import { averageFrom, averagesOf, type Averages } from "./deals";
import { gradeRows, type ItemGrades } from "./grades";
import { bookOffers, gradedOffers, type ItemOffers } from "./offers";
import { bookSide, depthRows, parseOverview, pointsFromRows, type BookSide, type DepthSummary, type SaleLine, type SalesOverview, type SalesPoint } from "./sales";

/**
 * Letture di vendite e ordini del mercato di Origins (13/12/2026, blocco VENDITE E ORDINI DEL MERCATO di schema.sql).
 * null = non ancora attive (migrazione da fare o community spenta): le pagine fanno come prima. Gli altri errori lanciano,
 * così l'ISR tiene la pagina di prima. Solo in `next dev`, MARKET_SALES_FIXTURE=<file.json> dà dati da un file.
 */

export type ItemSales = {
  lines: SaleLine[];
  hours: SalesPoint[];
  days: SalesPoint[];
  buys: BookSide;
  sells: BookSide;
  salesAt: string | null;
  bookAt: string | null;
};

const SOURCE = "origins";
const PAGE = 1000;
const MISSING = new Set(["42P01", "42883", "PGRST202", "PGRST205"]);

type Fixture = { daily?: unknown[]; gradesDaily?: unknown[]; grades?: unknown[]; books?: unknown[]; board: unknown[]; overview: unknown; items: Record<string, { sales: unknown[]; depth: Record<string, unknown> }> };
function fixture(): Fixture | null {
  const path = process.env.MARKET_SALES_FIXTURE;
  return process.env.NODE_ENV === "development" && path ? (JSON.parse(readFileSync(path, "utf8")) as Fixture) : null;
}

type Res<T> = { data: T; error: { code?: string; message: string } | null };
/** Tabella o funzione non ancora nel database: vendite non attive. */
const missing = (res: Res<unknown>) => Boolean(res.error && MISSING.has(res.error.code ?? ""));
function rowsOf<T>(res: Res<T>): T {
  if (res.error) throw new Error(`[market sales] ${res.error.message}`);
  return res.data;
}

export const loadDepthBoard = cache(async (): Promise<DepthSummary[] | null> => {
  const fx = fixture();
  if (fx) return depthRows(fx.board);
  const db = supabasePublic();
  if (!db) return null;
  const out: unknown[] = [];
  for (let from = 0; ; from += PAGE) {
    const res = await db.rpc("market_depth_board", { p_source: SOURCE }).range(from, from + PAGE - 1);
    if (missing(res)) return null;
    const rows = rowsOf(res) ?? [];
    out.push(...rows);
    if (rows.length < PAGE) return depthRows(out);
  }
});

export const loadSalesOverview = cache(async (): Promise<SalesOverview | null> => {
  const fx = fixture();
  if (fx) return parseOverview(fx.overview);
  const db = supabasePublic();
  if (!db) return null;
  const res = await db.rpc("market_sales_overview", { p_source: SOURCE });
  return missing(res) ? null : parseOverview(rowsOf(res));
});

/** Prezzi per grado di tutte le carte da collezione (blocco PREZZI PER GRADO DEL MERCATO); [] se non ancora attivi. */
export const loadGrades = cache(async (): Promise<ItemGrades[]> => {
  const fx = fixture();
  if (fx) return gradeRows(fx.grades ?? []);
  const db = supabasePublic();
  if (!db) return [];
  const out: unknown[] = [];
  for (let from = 0; ; from += PAGE) {
    const res = await db.from("market_grades").select("hash_name, grades, total, read, read_at").eq("source", SOURCE).not("read_at", "is", null).order("hash_name").range(from, from + PAGE - 1);
    if (missing(res)) return [];
    const rows = rowsOf(res) ?? [];
    out.push(...rows);
    if (rows.length < PAGE) return gradeRows(out);
  }
});

/** Gli annunci letti, per la pagina /market/listings: quelli delle carte uno per uno (blocco ANNUNCI DEL MERCATO), gli altri dal libro degli ordini. */
export const loadOfferReads = cache(async (): Promise<{ graded: Map<string, ItemOffers>; book: Map<string, ItemOffers> }> => {
  const fx = fixture();
  if (fx) return { graded: gradedOffers(fx.grades ?? []), book: bookOffers(fx.books ?? []) };
  const db = supabasePublic();
  if (!db) return { graded: new Map(), book: new Map() };
  const [graded, book] = await Promise.all([
    db.from("market_grades").select("hash_name, offers, read_at").eq("source", SOURCE).not("offers", "is", null).order("hash_name").limit(PAGE),
    db.from("market_depth").select("hash_name, sells, book_at").eq("source", SOURCE).not("book_at", "is", null).order("hash_name").limit(PAGE),
  ]);
  // 42703: la colonna degli annunci non c'è ancora (migrazione da fare): anche le carte dal libro degli ordini, senza grado
  const noColumn = graded.error?.code === "42703";
  return { graded: gradedOffers(noColumn || missing(graded) ? [] : rowsOf(graded)), book: bookOffers(missing(book) ? [] : rowsOf(book)) };
});

/**
 * Le medie per segnalare gli annunci sotto la media (16/12/2026, deals.ts), dallo storico che c'è già: il prezzo più basso di
 * ogni giorno per pezzo e, per le carte, per grado. `readAt` = ultima lettura del mercato. Nessuna migrazione: senza
 * storico la mappa è vuota e nessun annuncio è segnalato.
 */
export const loadAverages = cache(async (readAt: string | null): Promise<Averages> => {
  const now = readAt ? Date.parse(readAt) : Date.now();
  const fx = fixture();
  if (fx) return averagesOf(fx.daily ?? [], fx.gradesDaily ?? [], now);
  const db = supabasePublic();
  if (!db) return new Map();
  const from = averageFrom(now);
  const pages = async (read: (from: number) => PromiseLike<Res<unknown[] | null>>): Promise<unknown[]> => {
    const out: unknown[] = [];
    for (let at = 0; ; at += PAGE) {
      const res = await read(at);
      if (missing(res)) return [];
      const rows = rowsOf(res) ?? [];
      out.push(...rows);
      if (rows.length < PAGE) return out;
    }
  };
  const [daily, grades] = await Promise.all([
    pages((at) => db.from("market_prices_daily").select("hash_name, day, close").eq("source", SOURCE).gte("day", from).order("hash_name").order("day").range(at, at + PAGE - 1)),
    pages((at) => db.from("market_grades_daily").select("hash_name, day, grades").eq("source", SOURCE).gte("day", from).order("hash_name").order("day").range(at, at + PAGE - 1)),
  ]);
  return averagesOf(daily, grades, now);
});

/** Vendite e libro di un pezzo; null se non attive o se il pezzo non è ancora stato letto. */
export const loadItemSales = cache(async (hash: string): Promise<ItemSales | null> => {
  const build = (rows: unknown[], d: Record<string, unknown>): ItemSales => ({
    ...pointsFromRows(rows),
    buys: bookSide(d.buys, Number(d.buy_orders) || 0, 8),
    sells: bookSide(d.sells, Number(d.sell_orders) || 0, 8),
    salesAt: (d.sales_at as string | null) ?? null,
    bookAt: (d.book_at as string | null) ?? null,
  });
  const fx = fixture();
  if (fx) return fx.items[hash] ? build(fx.items[hash].sales, fx.items[hash].depth) : null;
  const db = supabasePublic();
  if (!db) return null;
  const res = await db.from("market_depth").select("buy_orders, sell_orders, buys, sells, book_at, sales_at").eq("source", SOURCE).eq("hash_name", hash).maybeSingle();
  if (missing(res)) return null;
  const depth = rowsOf(res);
  if (!depth) return null;
  const rows: unknown[] = [];
  for (let from = 0; ; from += PAGE) {
    const page = rowsOf(await db.from("market_sales").select("hour, price, sold").eq("source", SOURCE).eq("hash_name", hash).order("hour").range(from, from + PAGE - 1)) ?? [];
    rows.push(...page);
    if (page.length < PAGE) break;
  }
  return build(rows, depth);
});
