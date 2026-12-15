/**
 * Ricerca delle carte per nome, saga e testo (24/09/2026, primo feedback arrivato dal pop-up del sito: "nel deck
 * builder sarebbe utile poter cercare nel testo della carta… vorrei avere visibili le carte con abilità On Reveal
 * inserendo 'Reveal'"). La usano il deck builder (anche quello dei tornei) e il database /cards.
 *
 * Regole: maiuscole, accenti e apostrofi tipografici non contano ("abilita" trova "abilità"); con più parole le
 * carte devono contenerle tutte, in qualunque ordine e anche in campi diversi ("mulan reveal"). Si cerca nel testo
 * verificato nel gioco (`card.ability`, più l'inglese sulle pagine non inglesi); /cards aggiunge le parole chiave di
 * World of Origins, che portano anche categorie assenti dal testo ("Buff", "Vanilla").
 * Funzioni pure, con test in `cardSearch.test.ts`.
 */

/** Minuscole, senza accenti, apostrofi dritti e spazi compattati. */
export function normalizeSearch(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[‘’ʼ`´]/g, "'")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** Parole della ricerca, già normalizzate: vuoto se la ricerca è vuota. */
export function searchTerms(query: string): string[] {
  const n = normalizeSearch(query);
  return n ? n.split(" ") : [];
}

/** Testo in cui si cerca una carta. I campi sono uniti da uno spazio, quindi una parola non può stare a cavallo di due campi. */
export function searchHaystack(fields: readonly (string | undefined)[]): string {
  return normalizeSearch(fields.filter(Boolean).join(" "));
}

/** Vero se ogni parola della ricerca compare nel testo della carta; senza parole passano tutte le carte. */
export function matchesSearch(haystack: string, terms: readonly string[]): boolean {
  return terms.every((t) => haystack.includes(t));
}

/**
 * Filtri a pulsanti del pool del deck builder (08/10/2026, feedback di Nicolò in call con Pierluigi: le tendine di tipo
 * e costo erano poco chiare). Tipo: una scelta sola, con le Leggendarie a parte (le "Unità" sono allora le unità base);
 * costo: più valori insieme ("1" e "2"), `POOL_COST_MAX` vale "da 10 in su" (dal 15/12/2026, prima da 8). Nessun valore scelto = nessun filtro.
 */
export type PoolType = "all" | "legendary" | "unit" | "spell";
export const POOL_COST_MAX = 10;

/** Il valore del pulsante di costo di una carta: il costo, fermato a `POOL_COST_MAX`; null senza costo. */
export function poolCost(mana: number | null | undefined): number | null {
  return typeof mana === "number" ? Math.min(mana, POOL_COST_MAX) : null;
}

/** Filtro per allineamento del pool (suggerimento di Trunk, 10/10/2026): una scelta sola, "all" = nessun filtro. */
export type PoolAlignment = "all" | "good" | "neutral" | "evil";

/** Vero se la carta passa il filtro del tipo, quello dei costi scelti e quello dell'allineamento. */
export function matchesPoolFilters(
  card: { type: string; legendary: boolean; mana?: number | null; alignment?: string },
  type: PoolType,
  costs: readonly number[],
  alignment: PoolAlignment = "all",
): boolean {
  if (alignment !== "all" && card.alignment !== alignment) return false;
  if (type === "legendary" && !card.legendary) return false;
  if ((type === "unit" || type === "spell") && (card.legendary || card.type !== type)) return false;
  if (costs.length) {
    const c = poolCost(card.mana);
    if (c === null || !costs.includes(c)) return false;
  }
  return true;
}
