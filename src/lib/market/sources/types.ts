import type { MarketCurrency, MarketSourceId } from "../market";
import type { PriceSourceChoice } from "../filters";

/**
 * Fonti dei prezzi del Mercato (09/12/2026, fase 1): Steam (il Mercato della Comunità, già raccolto dal cron) e lo Shop
 * di OmniMeta (fase 2). Ogni fonte è un adattatore con la stessa forma; il tabellone e l'API scelgono le fonti con il
 * selettore "Steam / OmniMeta Shop / Entrambi" (`PriceSourceChoice`, parametro `source`). Solo tipi e funzioni pure:
 * i test li caricano con Node.
 */

export type PriceSourceId = "steam" | "shop";
export const PRICE_SOURCE_IDS: readonly PriceSourceId[] = ["steam", "shop"];

/**
 * Un prezzo dello Shop di OmniMeta per un pezzo (fase 2). Il collegamento con il pezzo di Steam passa da `hashName`
 * (stesso nome di Steam) o, se manca, da `card` (slug della carta del nostro database) più `variant`.
 */
export type ShopQuote = {
  hashName: string | null;
  card: string | null;
  variant: string | null;
  name: string;
  /** prezzo in centesimi della valuta `currency` */
  priceCents: number;
  currency: MarketCurrency;
  inStock: boolean;
  /** pagina del prodotto sullo Shop */
  url: string;
  /** quando lo Shop ha dato questo prezzo (ISO) */
  at: string;
};

/** L'adattatore dello Shop: lo Shop di OmniMeta implementa questo in fase 2 (sources/shop.ts). */
export type ShopSourceAdapter = {
  id: "shop";
  /** false finché lo Shop non dà prezzi: le pagine lo dicono e mostrano Steam */
  enabled: boolean;
  loadQuotes(game: MarketSourceId): Promise<ShopQuote[]>;
};

/** Quali fonti si usano davvero per una scelta: senza prezzi dello Shop, Steam (e lo si dice con `fallback`). */
export function resolveSources(choice: PriceSourceChoice, shopQuotes: number): { used: PriceSourceId[]; fallback: boolean } {
  if (choice === "steam") return { used: ["steam"], fallback: false };
  if (shopQuotes <= 0) return { used: ["steam"], fallback: true };
  return choice === "shop" ? { used: ["shop"], fallback: false } : { used: ["steam", "shop"], fallback: false };
}

/** Il prezzo dello Shop di un pezzo, se c'è (prima per nome di Steam, poi per carta e variante). */
export function shopQuoteFor(quotes: readonly ShopQuote[], entry: { hash: string; card: string | null; variant: string | null }): ShopQuote | null {
  return quotes.find((q) => q.hashName !== null && q.hashName === entry.hash) ?? quotes.find((q) => q.hashName === null && q.card !== null && q.card === entry.card && q.variant === entry.variant) ?? null;
}
