import type { MarketCurrency, MarketSourceId } from "../market";
import type { EntryShop, MarketEntry, PriceSourceChoice, PriceSourceId } from "../filters";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica api.test.ts)
import { isGraded } from "../filters.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica api.test.ts)
import { GRADE_RE } from "../market.ts";

/**
 * Fonti dei prezzi del Mercato (09/12/2026): Steam (il Mercato della Comunità, già raccolto dal cron) e lo Shop di
 * OmniMeta (fase 2: `GET https://omnimeta.shop/api/public/prices?app=4429430`, letto da shop.ts). Ogni fonte è un
 * adattatore con la stessa forma; il tabellone e l'API scelgono le fonti con il selettore "Steam / OmniMeta Shop /
 * Entrambi" (`PriceSourceChoice`, parametro `source`). Solo tipi e funzioni pure: i test li caricano con Node.
 */

export type { PriceSourceId };
export const PRICE_SOURCE_IDS: readonly PriceSourceId[] = ["steam", "shop"];

/**
 * Un prezzo dello Shop di OmniMeta per un pezzo. Il collegamento con il pezzo di Steam passa da `hashName` (lo Shop
 * vende oggetti dell'inventario Steam, quindi ha lo stesso market_hash_name) o, se manca, da `card` (slug della carta
 * del nostro database) più `variant`. L'endpoint dello Shop di oggi dà sempre `hashName`.
 */
export type ShopQuote = {
  hashName: string | null;
  card: string | null;
  variant: string | null;
  name: string;
  /** prezzo più basso in centesimi della valuta `currency` */
  priceCents: number;
  currency: MarketCurrency;
  /** annunci attivi sullo Shop */
  listings: number;
  inStock: boolean;
  /** pagina della carta sullo Shop, con tutte le offerte */
  url: string;
  /** l'ultimo cambio tra gli annunci dello Shop (ISO) */
  at: string;
  /** gli annunci per grado, dal più conveniente (17/12/2026); il grado nella notazione di `ShopOffer` */
  offers: { grade: string | null; priceCents: number; listings: number; url: string }[];
};

/** L'adattatore dello Shop (sources/shop.ts). `loadQuotes` lancia un errore se lo Shop non risponde. */
export type ShopSourceAdapter = {
  id: "shop";
  /** false = lo Shop è spento da configurazione (SHOP_PRICES_URL=off): si vede solo Steam */
  enabled: boolean;
  loadQuotes(game: MarketSourceId): Promise<ShopQuote[]>;
};

/**
 * Quali fonti si usano davvero per una scelta. `shopPrices` = quanti pezzi hanno un prezzo dello Shop: con zero (Shop
 * spento, che non risponde o senza annunci dei pezzi del tabellone) si usa Steam e lo si dice con `fallback`.
 */
export function resolveSources(choice: PriceSourceChoice, shopPrices: number): { used: PriceSourceId[]; fallback: boolean } {
  if (choice === "steam") return { used: ["steam"], fallback: false };
  if (shopPrices <= 0) return { used: ["steam"], fallback: true };
  return choice === "shop" ? { used: ["shop"], fallback: false } : { used: ["steam", "shop"], fallback: false };
}

/** Il prezzo dello Shop di un pezzo, se c'è (prima per nome di Steam, poi per carta e variante). */
export function shopQuoteFor(quotes: readonly ShopQuote[], entry: { hash: string; card: string | null; variant: string | null }): ShopQuote | null {
  return quotes.find((q) => q.hashName !== null && q.hashName === entry.hash) ?? quotes.find((q) => q.hashName === null && q.card !== null && q.card === entry.card && q.variant === entry.variant) ?? null;
}

/** Il prezzo dello Shop in centesimi di dollaro, con l'ultimo cambio BCE (dollari per un euro); null senza cambio. */
export function shopUsdCents(q: Pick<ShopQuote, "priceCents" | "currency">, usdPerEur: number | null): number | null {
  if (q.currency === "USD") return q.priceCents;
  return usdPerEur && usdPerEur > 0 ? Math.round(q.priceCents * usdPerEur) : null;
}

/**
 * I pezzi con il loro prezzo dello Shop (`shop`), dove c'è. Non cambia `entries`. Un prezzo dello Shop senza pezzo di
 * Steam (una carta che il tracker non ha mai visto sul Mercato di Steam) resta fuori: il tabellone è quello di Steam.
 */
export function attachShopQuotes<T extends MarketEntry>(entries: readonly T[], quotes: readonly ShopQuote[], usdPerEur: number | null): T[] {
  if (!quotes.length) return entries.map((e) => ({ ...e, shop: null }));
  const byHash = new Map(quotes.filter((q) => q.hashName !== null).map((q) => [q.hashName as string, q]));
  return entries.map((e) => {
    const q = byHash.get(e.hash) ?? shopQuoteFor(quotes, e);
    if (!q) return { ...e, shop: null };
    const usd = (priceCents: number) => shopUsdCents({ priceCents, currency: q.currency }, usdPerEur);
    const offers = q.offers.map((o) => ({ grade: o.grade, price: o.priceCents, usd: usd(o.priceCents), listings: o.listings, url: o.url }));
    const shop: EntryShop = { price: q.priceCents, currency: q.currency, usd: usd(q.priceCents), listings: q.listings, url: q.url, at: q.at, offers };
    return { ...e, shop };
  });
}

/** Quanti pezzi hanno un prezzo dello Shop. */
export const shopPriceCount = (entries: readonly Pick<MarketEntry, "shop">[]) => entries.filter((e) => e.shop).length;

/**
 * Il grado come lo scrive lo Shop ("10 Enhanced", "9.5", "none", null) nella notazione del sito: "10E", "9.5", "-" per una
 * copia senza grado, "?" se non lo sappiamo, null per gli oggetti che un grado non ce l'hanno (dorsi, emote, avatar).
 */
export function shopGrade(raw: unknown, hashName: string): string | null {
  if (!isGraded(hashName)) return null;
  if (raw === "none") return "-";
  const g = typeof raw === "string" ? raw.trim().replace(/ Enhanced$/i, "E") : "";
  return g !== "-" && GRADE_RE.test(g) ? g : "?";
}

const validPrice = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v > 0 && v <= 100_000_000;
const validUrl = (v: unknown): v is string => typeof v === "string" && /^https:\/\/[^\s"<>]+$/.test(v);
const count = (v: unknown) => (typeof v === "number" && Number.isInteger(v) && v > 0 ? v : 1);

/**
 * La risposta di `GET /api/public/prices` dello Shop (versione 1) come `ShopQuote`. Scarta le voci sporche: senza nome,
 * prezzo non intero o non positivo, valuta diversa da EUR/USD, indirizzo non https. null se la forma non è quella
 * attesa (lo Shop ha cambiato versione o ha risposto altro): il chiamante lo tratta come uno Shop che non risponde.
 * Se lo Shop desse due voci per lo stesso nome (due valute) resta la prima. `offers` (17/12/2026) divide gli annunci per
 * grado: senza, il grado di una carta è sconosciuto e il suo prezzo non si confronta con Steam.
 */
export function parseShopPrices(json: unknown): ShopQuote[] | null {
  if (!json || typeof json !== "object") return null;
  const body = json as { version?: unknown; items?: unknown; generatedAt?: unknown };
  if (body.version !== 1 || !Array.isArray(body.items)) return null;
  const generated = typeof body.generatedAt === "string" && Number.isFinite(Date.parse(body.generatedAt)) ? new Date(body.generatedAt).toISOString() : null;
  const out: ShopQuote[] = [];
  const seen = new Set<string>();
  for (const raw of body.items) {
    if (!raw || typeof raw !== "object") continue;
    const r = raw as Record<string, unknown>;
    const hashName = typeof r.hashName === "string" ? r.hashName.trim() : "";
    const price = r.price;
    const currency = typeof r.currency === "string" ? r.currency.toUpperCase() : "";
    const listings = count(r.listings);
    const url = r.url;
    if (!hashName || seen.has(hashName)) continue;
    if (!validPrice(price)) continue;
    if (currency !== "EUR" && currency !== "USD") continue;
    if (!validUrl(url)) continue;
    const at = typeof r.updatedAt === "string" && Number.isFinite(Date.parse(r.updatedAt)) ? new Date(r.updatedAt).toISOString() : generated;
    if (!at) continue;
    const offers = (Array.isArray(r.offers) ? (r.offers as (Record<string, unknown> | null)[]) : [])
      .flatMap((o) => (o && validPrice(o.price) && validUrl(o.url) ? [{ grade: shopGrade(o.grade, hashName), priceCents: o.price, listings: count(o.listings), url: o.url }] : []))
      .sort((a, b) => a.priceCents - b.priceCents);
    if (!offers.length) offers.push({ grade: shopGrade(null, hashName), priceCents: price, listings, url });
    seen.add(hashName);
    out.push({ hashName, card: null, variant: null, name: hashName, priceCents: offers[0].priceCents, currency, listings, inStock: true, url, at, offers });
  }
  return out;
}
