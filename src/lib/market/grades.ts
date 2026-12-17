// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica grades.test.ts)
import { GRADE_RE, gradeRank } from "./market.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica grades.test.ts)
import { priceSlack } from "./offers.ts";
import type { MarketEntry } from "./filters";

/**
 * Prezzi per grado delle carte da collezione (13/12/2026), funzioni pure per le pagine e per l'API: righe di market_grades
 * ricontrollate, gradi sul cartellino della vetrina. Prezzi in centesimi di dollaro. La raccolta sta in market.ts
 * (`parseListings`, `gradeSummary`) e in scripts/market-collect.mjs.
 */

export type GradePrice = { grade: string; price: number; listings: number };
export type ItemGrades = { hash: string; grades: GradePrice[]; total: number; read: number; readAt: string };

/** Le righe di market_grades già lette almeno una volta, gradi dal più alto. */
export function gradeRows(rows: unknown): ItemGrades[] {
  if (!Array.isArray(rows)) return [];
  return rows.flatMap((r: Record<string, unknown> | null) => {
    if (!r || typeof r.hash_name !== "string" || typeof r.read_at !== "string" || Number.isNaN(Date.parse(r.read_at)) || !Array.isArray(r.grades)) return [];
    const grades = (r.grades as unknown[]).flatMap((g): GradePrice[] => {
      if (!Array.isArray(g)) return [];
      const [grade, price, listings] = [String(g[0]), Number(g[1]), Number(g[2])];
      return GRADE_RE.test(grade) && Number.isFinite(price) && price > 0 && Number.isInteger(listings) && listings > 0 ? [{ grade, price, listings }] : [];
    });
    grades.sort((a, b) => gradeRank(b.grade) - gradeRank(a.grade));
    return [{ hash: r.hash_name, grades, total: Number(r.total) || 0, read: Number(r.read) || 0, readAt: new Date(r.read_at).toISOString() }];
  });
}

/** C'è qualcosa da mostrare: almeno una copia con un grado (solo copie senza grado = il prezzo già in testa). */
export const hasGrades = (g: readonly GradePrice[] | null | undefined): boolean => Boolean(g?.some((x) => x.grade !== "-"));

/**
 * Il grado della copia che costa `price`, il più basso di adesso, dai prezzi per grado: le copie che costavano meno sono già
 * vendute, e se nessuna arriva a quel prezzo l'offerta è nuova e il suo grado non lo sappiamo (null). A pari prezzo il più alto.
 */
export function lowGradeOf(grades: readonly GradePrice[] | null | undefined, price: number | null): string | null {
  if (price === null || !grades) return null;
  const slack = priceSlack(price);
  let low: GradePrice | null = null;
  for (const g of grades) if (g.price >= price - slack && g.price <= price + slack && (!low || g.price < low.price)) low = g;
  return low?.grade ?? null;
}

/** I pezzi con i prezzi per grado e il grado della copia più economica; chi non è in vendita adesso non ne ha (i prezzi letti prima non valgono più). */
export function attachGrades<T extends MarketEntry>(entries: readonly T[], rows: readonly ItemGrades[]): T[] {
  const byHash = new Map(rows.map((r) => [r.hash, r.grades]));
  return entries.map((e) => {
    const grades = e.price === null ? undefined : byHash.get(e.hash);
    return { ...e, grades: hasGrades(grades) ? grades : null, lowGrade: lowGradeOf(grades, e.price) };
  });
}

/** Sul cartellino solo i gradi che i collezionisti cercano: Enhanced 10, 10 e 1. */
const TICKET = ["10E", "10", "1"];
export function ticketGrades(entry: MarketEntry): GradePrice[] {
  return TICKET.flatMap((g) => entry.grades?.find((x) => x.grade === g) ?? []);
}

/** Il nome di un grado nella lingua della pagina. */
export type GradeLabels = { grade: string; none: string; unread: string };
export function gradeName(grade: string, labels: GradeLabels): string {
  return grade === "?" ? labels.unread : grade === "-" ? labels.none : grade === "10E" ? "Enhanced 10" : labels.grade.replace("{g}", grade);
}
