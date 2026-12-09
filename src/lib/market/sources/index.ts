import { loadMarketBoard, type MarketBoard } from "../queries";
import type { MarketSourceId } from "../market";
import { omnimetaShopSource } from "./shop";
import type { ShopQuote } from "./types";

export { resolveSources, shopQuoteFor, PRICE_SOURCE_IDS, type PriceSourceId, type ShopQuote, type ShopSourceAdapter } from "./types";

/**
 * Le fonti dei prezzi del Mercato insieme (09/12/2026, fase 1). Steam è il tabellone di sempre (market_board, letture
 * di queries.ts); lo Shop di OmniMeta è un adattatore che in fase 1 non dà prezzi (shop.ts). Le pagine caricano sempre
 * tutte e due e la scelta "Steam / OmniMeta Shop / Entrambi" si applica nel browser (pagine ISR); l'API la applica nel
 * server con `resolveSources`.
 */
export type MarketSources = {
  steam: MarketBoard | null;
  shop: { enabled: boolean; quotes: ShopQuote[] };
};

export async function loadMarketSources(game: MarketSourceId): Promise<MarketSources> {
  const [steam, quotes] = await Promise.all([
    loadMarketBoard(game),
    omnimetaShopSource.enabled
      ? omnimetaShopSource.loadQuotes(game).catch((error: unknown) => {
          // un guasto dello Shop non rompe il tabellone: restano i prezzi di Steam
          console.error("[market] shop", error instanceof Error ? error.message : error);
          return [] as ShopQuote[];
        })
      : Promise.resolve([] as ShopQuote[]),
  ]);
  return { steam, shop: { enabled: omnimetaShopSource.enabled, quotes } };
}
