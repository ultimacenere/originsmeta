import type { MarketSourceId } from "../market";
import type { ShopQuote, ShopSourceAdapter } from "./types";

/**
 * Adattatore dei prezzi dello Shop di OmniMeta (09/12/2026, fase 1: vuoto). In fase 2 qui si leggono i prezzi dello Shop
 * (catalogo, prezzo, disponibilità, pagina del prodotto) e si restituiscono come `ShopQuote`, collegati ai pezzi di
 * Steam per `hashName` o per carta e variante (vedi `shopQuoteFor` in types.ts). Finché `enabled` è false il tabellone e
 * l'API mostrano i prezzi di Steam anche con "OmniMeta Shop" o "Entrambi", con una nota.
 */
export const omnimetaShopSource: ShopSourceAdapter = {
  id: "shop",
  enabled: false,
  async loadQuotes(game: MarketSourceId): Promise<ShopQuote[]> {
    // lo Shop vende solo pezzi di Origins TCG, mai quelli della controfigura
    void game;
    return [];
  },
};
