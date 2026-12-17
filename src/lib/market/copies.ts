// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo caricano i test e la funzione di Supabase)
import { gradeOf, type MarketSource } from "./market.ts";

/**
 * Tutte le copie in vendita di una carta in una richiesta (17/12/2026). `QueryListingsForItem` ne dà 20 alla volta e metà delle
 * volte risponde "occupato": le carte con più di 60 offerte non si finivano mai di leggere. La ricerca di Steam fra le singole copie
 * (`SearchDescriptions`, la spunta "cerca nelle descrizioni" del mercato) con il nome intero della carta ne dà fino a 100 insieme.
 * Nessuna delle due dice quando un annuncio è stato messo. Qui però i prezzi restano nella valuta di chi vende: il cambio di Steam si
 * ricava dalle copie di cui conosciamo già il prezzo in dollari (`learnRates`), una valuta alla volta.
 */
export const COPIES_PAGE = 100;

export function copiesUrl(source: Pick<MarketSource, "appid">, hashName: string, start = 0): string {
  return `https://steamcommunity.com/market/actions?q=SearchDescriptions&qp=${encodeURIComponent(JSON.stringify([{ appid: source.appid, start, count: COPIES_PAGE, strQuery: hashName, bSearchDescriptions: true }]))}`;
}

/** `amount`: centesimi nella valuta `currency` di Steam (1 dollari, 3 euro, …), commissioni comprese. */
export type Copy = { id: string; grade: string | null; amount: number; currency: number };
export type CopiesPage = { total: number; more: boolean; seen: number; others: number; rows: Copy[] };

/** null se la risposta non è quella attesa, anche "occupato" (eResult 10). `others`: copie di altre carte, da non contare. */
export function parseCopies(json: unknown, hashName: string): CopiesPage | null {
  const d = (json as { data?: Record<string, unknown> } | null)?.data;
  if (!d || d.eResult !== 1 || !Array.isArray(d.listings) || typeof d.total_count !== "number") return null;
  const rows: Copy[] = [];
  let others = 0;
  for (const l of d.listings as Record<string, unknown>[]) {
    const desc = l?.description as { market_hash_name?: unknown; descriptions?: unknown } | undefined;
    if (desc?.market_hash_name !== hashName) {
      others += 1;
      continue;
    }
    const amount = Number(l.unPrice) + Number(l.unFee);
    const currency = Number(l.eCurrency);
    if (typeof l.listingid !== "string" || !Number.isSafeInteger(amount) || amount <= 0 || !Number.isInteger(currency)) continue;
    rows.push({ id: l.listingid, grade: gradeOf(desc.descriptions), amount, currency });
  }
  return { total: d.total_count, more: d.more === true, seen: d.listings.length, others, rows };
}

/** Dollari per unità di ogni valuta; `top` = il prezzo più alto, in centesimi di dollaro, da cui viene: più è alto, più è preciso. */
export type Rates = Map<number, { rate: number; top: number }>;
/** Da qui in su l'arrotondamento al centesimo non conta più. */
const SOLID_CENTS = 100;

/** Impara il cambio dalle copie già conosciute (`usd`: id → centesimi di dollaro). Il dollaro non ne ha bisogno. */
export function learnRates(rates: Rates, rows: Copy[], usd: ReadonlyMap<string, number>): void {
  const pairs = new Map<number, { rate: number; cents: number }[]>();
  for (const r of rows) {
    const cents = usd.get(r.id);
    if (r.currency === 1 || !cents) continue;
    pairs.set(r.currency, [...(pairs.get(r.currency) ?? []), { rate: cents / r.amount, cents }]);
  }
  for (const [currency, all] of pairs) {
    const solid = all.filter((p) => p.cents >= SOLID_CENTS);
    const top = Math.max(...all.map((p) => p.cents));
    // quella di mezzo: un'offerta letta con il cambio di ieri non la sposta
    const use = (solid.length ? solid : all.filter((p) => p.cents === top)).map((p) => p.rate).sort((a, b) => a - b);
    if (top >= Math.min(SOLID_CENTS, rates.get(currency)?.top ?? 0)) rates.set(currency, { rate: use[Math.floor((use.length - 1) / 2)], top });
  }
}

/** Centesimi di dollaro; null se il cambio non si sa, o viene da un prezzo troppo basso per essere preciso qui. */
export function copyCents(copy: Copy, rates: Rates, usd: ReadonlyMap<string, number>): number | null {
  if (copy.currency === 1) return copy.amount;
  const known = usd.get(copy.id);
  const r = rates.get(copy.currency);
  if (!r) return known ?? null;
  const cents = Math.max(1, Math.round(copy.amount * r.rate));
  // già letta in dollari da Steam: vale quella, a meno che il prezzo sia cambiato davvero
  if (known && Math.abs(known - cents) <= Math.max(2, known * 0.03)) return known;
  return r.top >= SOLID_CENTS || cents <= r.top * 2 ? cents : null;
}
