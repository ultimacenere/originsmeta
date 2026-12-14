import type { MarketCurrency } from "./market";
import type { MarketEntry } from "./filters";

/**
 * I prezzi per le schede carta, in un file solo per tutte (14/12/2026, /api/market/cards): per ogni pezzo in vendita il
 * prezzo più basso su Steam (centesimi di dollaro) e l'offerta di OmniMeta Shop quando conviene (`shopDeal`).
 * Uguale per tutti, quindi sta nella CDN. Funzioni pure, provate in cardPrices.test.ts.
 */
export type CardPrice = { steam: number | null; shop?: { price: number; currency: MarketCurrency; url: string } };
export type CardPrices = { version: 1; updatedAt: string | null; usdPerEur: number | null; prices: Record<string, CardPrice> };

/** Sotto i 20 euro l'offerta dello shop non si mostra: con i costi di pagamento non interessa né a chi compra né a chi vende. */
export const SHOP_MIN_CENTS = 2_000;

/**
 * L'offerta dello shop si mostra solo se vale almeno `SHOP_MIN_CENTS` e non costa più della copia più economica su
 * Steam (o se su Steam non ce n'è nessuna). Il 14/12/2026 le tre offerte controllate a mano chiedevano da 9 a 130 volte
 * il prezzo di Steam dello stesso grado (Dorothy 9.5: 100 € contro 11,17 €; Black Knight 10: 250 € contro 1,89 €):
 * messe qui, accanto al prezzo di Steam, avrebbero fatto scappare chi compra. Lo shop non dà il grado nei suoi prezzi pubblici, quindi il confronto è con il
 * prezzo più basso in assoluto; quando lo darà si potrà confrontare grado con grado.
 */
export function shopDeal(steam: number | null, shop: MarketEntry["shop"]): boolean {
  if (!shop || shop.currency !== "EUR" || shop.price < SHOP_MIN_CENTS) return false;
  return steam === null || (shop.usd !== null && shop.usd <= steam);
}

export function cardPrices(entries: readonly Pick<MarketEntry, "slug" | "card" | "price" | "shop">[]): CardPrices["prices"] {
  const out: CardPrices["prices"] = {};
  for (const e of entries) {
    if (!e.card) continue;
    const shop = e.shop && shopDeal(e.price, e.shop) ? { price: e.shop.price, currency: e.shop.currency, url: e.shop.url } : undefined;
    if (e.price === null && !shop) continue;
    out[e.slug] = shop ? { steam: e.price, shop } : { steam: e.price };
  }
  return out;
}

/** La migliore offerta dello shop fra i pezzi di una carta: la più bassa. */
export function cheapestShop(prices: CardPrices["prices"], slugs: readonly string[]): { slug: string; shop: NonNullable<CardPrice["shop"]> } | null {
  let best: { slug: string; shop: NonNullable<CardPrice["shop"]> } | null = null;
  for (const slug of slugs) {
    const shop = prices[slug]?.shop;
    if (shop && (!best || shop.price < best.shop.price)) best = { slug, shop };
  }
  return best;
}
