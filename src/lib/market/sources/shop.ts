import { MARKET_SOURCES, type MarketSourceId } from "../market";
import { parseShopPrices, type ShopQuote, type ShopSourceAdapter } from "./types";

/**
 * Adattatore dei prezzi dello Shop di OmniMeta (09/12/2026, fase 2). Legge l'endpoint pubblico dello Shop
 * `GET <SHOP_PRICES_URL>?app=4429430` (partenza https://omnimeta.shop/api/public/prices; repo omnimeta-shop,
 * src/lib/publicPrices.ts): per ogni carta in vendita sullo Shop prezzo più basso, valuta, annunci attivi, pagina della
 * carta e ora dell'ultimo cambio. I prezzi si collegano ai pezzi di Steam per `hashName` (attachShopQuotes in types.ts).
 *
 * Se lo Shop non risponde, risponde male o non ha annunci, `loadQuotes` lancia un errore o dà una lista vuota e il
 * Mercato mostra Steam con la nota di sempre. `SHOP_PRICES_URL=off` spegne lo Shop. La risposta si tiene 5 minuti nella
 * cache dei dati di Next (come la CDN dello Shop); le pagine del Mercato sono ISR.
 */
export const SHOP_PRICES_DEFAULT_URL = "https://omnimeta.shop/api/public/prices";
const SHOP_TIMEOUT_MS = 6_000;

/** L'indirizzo dei prezzi dello Shop con l'appid di Origins, null se spento (SHOP_PRICES_URL=off) o scritto male. */
export function shopPricesUrl(env: string | undefined = process.env.SHOP_PRICES_URL): string | null {
  const raw = env?.trim() ?? "";
  if (raw.toLowerCase() === "off") return null;
  try {
    const url = new URL(raw || SHOP_PRICES_DEFAULT_URL);
    // https, o http solo in locale (prove con lo Shop sul PC)
    if (url.protocol !== "https:" && !(url.protocol === "http:" && (url.hostname === "localhost" || url.hostname === "127.0.0.1"))) return null;
    url.searchParams.set("app", String(MARKET_SOURCES.origins.appid));
    return url.toString();
  } catch {
    return null;
  }
}

export const omnimetaShopSource: ShopSourceAdapter = {
  id: "shop",
  enabled: shopPricesUrl() !== null,
  async loadQuotes(game: MarketSourceId): Promise<ShopQuote[]> {
    // lo Shop vende solo pezzi di Origins TCG, mai quelli della controfigura
    const url = shopPricesUrl();
    if (game !== "origins" || !url) return [];
    const res = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(SHOP_TIMEOUT_MS), next: { revalidate: 300 } });
    if (!res.ok) throw new Error(`shop prices HTTP ${res.status}`);
    const quotes = parseShopPrices(await res.json());
    if (!quotes) throw new Error("shop prices: unexpected response shape");
    return quotes;
  },
};
