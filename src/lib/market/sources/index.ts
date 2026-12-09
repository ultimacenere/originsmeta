import { loadMarketBoard, type MarketBoard } from "../queries";
import type { MarketSourceId } from "../market";
import { omnimetaShopSource } from "./shop";
import type { ShopQuote } from "./types";

export {
  attachShopQuotes,
  parseShopPrices,
  resolveSources,
  shopPriceCount,
  shopQuoteFor,
  shopUsdCents,
  PRICE_SOURCE_IDS,
  type PriceSourceId,
  type ShopQuote,
  type ShopSourceAdapter,
} from "./types";

/**
 * Le fonti dei prezzi del Mercato insieme (09/12/2026). Steam è il tabellone di sempre (market_board, letture di
 * queries.ts); lo Shop di OmniMeta è un adattatore che legge l'endpoint pubblico dello Shop (shop.ts, fase 2). Le pagine
 * caricano sempre tutte e due e la scelta "Steam / OmniMeta Shop / Entrambi" si applica nel browser (pagine ISR); l'API
 * la applica nel server con `resolveSources`.
 *
 * `shop.enabled` = lo Shop ha risposto (anche senza annunci); con uno Shop spento, lento o guasto `enabled` è false, le
 * quote sono vuote e si vede Steam con la nota.
 */
export type ShopPrices = { enabled: boolean; quotes: ShopQuote[] };
export type MarketSources = {
  steam: MarketBoard | null;
  shop: ShopPrices;
};

export async function loadShopPrices(game: MarketSourceId): Promise<ShopPrices> {
  if (!omnimetaShopSource.enabled || game !== "origins") return { enabled: false, quotes: [] };
  try {
    return { enabled: true, quotes: await omnimetaShopSource.loadQuotes(game) };
  } catch (error) {
    // un guasto dello Shop non rompe il Mercato: restano i prezzi di Steam
    console.error("[market] shop", error instanceof Error ? error.message : error);
    return { enabled: false, quotes: [] };
  }
}

export async function loadMarketSources(game: MarketSourceId): Promise<MarketSources> {
  const [steam, shop] = await Promise.all([loadMarketBoard(game), loadShopPrices(game)]);
  return { steam, shop };
}
