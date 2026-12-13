/**
 * Schede o tabella nelle pagine del Mercato (13/12/2026, deciso con Pierluigi dopo la richiesta di MagicOfHands), funzioni
 * pure. La scelta sta nel browser e nell'indirizzo (`?vista=tabella`), così un link condiviso si apre come lo vede chi lo
 * manda; l'indirizzo vince. Il server disegna sempre la vista di partenza della pagina e il canonical resta l'indirizzo pulito.
 */
export type MarketView = "cards" | "table";
export const VIEW_PARAM = "vista";
const WORDS: Record<MarketView, string> = { cards: "schede", table: "tabella" };

/** La vista scritta nell'indirizzo o nel browser; null se manca o non è una delle due. */
export function parseView(v: string | null): MarketView | null {
  return v === WORDS.cards ? "cards" : v === WORDS.table ? "table" : null;
}
export const viewWord = (view: MarketView) => WORDS[view];

/** La vista di una query string ("?a=1&vista=schede"); null se non c'è. */
export const viewOf = (search: string) => parseView(new URLSearchParams(search).get(VIEW_PARAM));

/** La stessa query string con la vista in fondo (null: senza), senza "?". */
export function withView(search: string, view: MarketView | null): string {
  const p = new URLSearchParams(search);
  p.delete(VIEW_PARAM);
  if (view) p.set(VIEW_PARAM, WORDS[view]);
  return p.toString();
}

/** Chi vince: l'indirizzo, poi la scelta salvata, poi la vista di partenza della pagina. */
export const pickView = (search: string, stored: string | null, start: MarketView): MarketView => viewOf(search) ?? parseView(stored) ?? start;
