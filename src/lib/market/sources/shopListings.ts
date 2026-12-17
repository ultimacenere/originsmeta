/**
 * Gli annunci di OmniMeta Shop uno per uno (17/12/2026, Pierluigi: gli annunci messi sullo Shop devono arrivare nel feed del
 * Mercato, su Discord e Telegram, e nella pagina «In vendita», come quelli di Steam). Li dà l'endpoint pubblico dello Shop
 * `GET https://omnimeta.shop/api/public/listings?app=4429430` (repo omnimeta-shop, src/lib/publicListings.ts): per ogni annuncio
 * in vendita id, nome di Steam, grado, prezzo, valuta, indirizzo dell'offerta, quando è stato messo e quando ne è stato letto
 * il grado. I prezzi per carta (`/api/public/prices`, shop.ts) restano per il Tabellone.
 *
 * Funzioni pure (shopListings.test.ts): niente import, i test le caricano con Node. Il caricamento sta in shop.ts.
 */

/** Il grado come lo scrive il sito: "10E", "9.5", "1"…; null = senza grado. */
export type ShopListing = {
  id: string;
  hash: string;
  grade: string | null;
  /** false = carta gradata il cui grado lo Shop non ha ancora letto da Steam */
  gradeRead: boolean;
  /** centesimi della valuta `currency` */
  cents: number;
  currency: "EUR" | "USD";
  /** l'offerta sulla scheda della carta dello Shop */
  url: string;
  /** quando è stato messo in vendita (ms) */
  listedAt: number;
  /** quando ne è stato letto il grado (ms); null se non è ancora letto */
  gradedAt: number | null;
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const HTTPS = /^https:\/\/[a-z0-9.-]+(:\d+)?\/[^\s"<>]*$/i;
const LOCAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/[^\s"<>]*$/i;

/** Il grado dello Shop ("10 Enhanced", "9.5", "none", null) in quello del sito; undefined = non si capisce. */
export function shopGrade(raw: unknown): { grade: string | null; read: boolean } | undefined {
  if (raw === null) return { grade: null, read: false };
  if (raw === "none") return { grade: null, read: true };
  if (typeof raw !== "string") return undefined;
  const m = /^(\d{1,2}(?:\.5)?)( Enhanced)?$/.exec(raw.trim());
  if (!m) return undefined;
  const n = Number(m[1]);
  if (m[2]) return n === 10 ? { grade: "10E", read: true } : undefined;
  return n >= 1 && n <= 10 ? { grade: m[1], read: true } : undefined;
}

const ms = (v: unknown): number | null => (typeof v === "string" && Number.isFinite(Date.parse(v)) ? Date.parse(v) : null);

/**
 * La risposta di `GET /api/public/listings` (versione 1). Scarta le voci sporche: id che non è un uuid, nome vuoto, prezzo
 * non intero, valuta diversa da EUR/USD, indirizzo non https, grado che non si capisce. null se la forma non è quella attesa.
 */
export function parseShopListings(json: unknown): ShopListing[] | null {
  if (!json || typeof json !== "object") return null;
  const body = json as { version?: unknown; items?: unknown };
  if (body.version !== 1 || !Array.isArray(body.items)) return null;
  const out: ShopListing[] = [];
  const seen = new Set<string>();
  for (const raw of body.items.slice(0, 2000)) {
    if (!raw || typeof raw !== "object") continue;
    const r = raw as Record<string, unknown>;
    const id = typeof r.id === "string" ? r.id.toLowerCase() : "";
    const hash = typeof r.hashName === "string" ? r.hashName.trim() : "";
    const currency = typeof r.currency === "string" ? r.currency.toUpperCase() : "";
    const url = typeof r.url === "string" ? r.url : "";
    const listedAt = ms(r.listedAt);
    const grade = shopGrade(r.grade);
    if (!UUID.test(id) || seen.has(id) || !hash || hash.length > 300 || listedAt === null || !grade) continue;
    if (typeof r.price !== "number" || !Number.isInteger(r.price) || r.price <= 0 || r.price > 100_000_000) continue;
    if ((currency !== "EUR" && currency !== "USD") || url.length > 600 || !(HTTPS.test(url) || LOCAL.test(url))) continue;
    seen.add(id);
    out.push({ id, hash, grade: grade.grade, gradeRead: grade.read, cents: r.price, currency, url, listedAt, gradedAt: grade.read ? (ms(r.gradedAt) ?? listedAt) : null });
  }
  return out;
}

/** Il prezzo in centesimi di dollaro, con l'ultimo cambio BCE (dollari per un euro); null senza cambio. */
export function shopListingUsd(l: Pick<ShopListing, "cents" | "currency">, usdPerEur: number | null): number | null {
  if (l.currency === "USD") return l.cents;
  return usdPerEur && usdPerEur > 0 ? Math.round(l.cents * usdPerEur) : null;
}

/**
 * Quando un annuncio diventa una notizia per il feed: quando è stato messo, o quando ne è stato letto il grado se è dopo (una
 * carta gradata si annuncia solo col grado, perché i canali scelgono i gradi).
 */
export const shopNewsAt = (l: Pick<ShopListing, "listedAt" | "gradedAt">): number => Math.max(l.listedAt, l.gradedAt ?? 0);

/** Oltre i 7 giorni il database li cancella: non si rimandano, quindi non si salvano nemmeno. */
export const SHOP_FEED_DAYS = 7;

/**
 * Le righe per `market_shop_ingest`: [id, nome, grado ("-" senza grado), centesimi, valuta, indirizzo, secondi della notizia].
 * Restano fuori le carte col grado da leggere (arrivano quando lo Shop lo legge) e quelle più vecchie di 7 giorni.
 */
export function shopFeedRows(listings: readonly ShopListing[], now: number): [string, string, string, number, string, string, number][] {
  return listings.flatMap((l) => {
    const at = shopNewsAt(l);
    if (!l.gradeRead || at < now - SHOP_FEED_DAYS * 86_400_000) return [];
    return [[l.id, l.hash, l.grade ?? "-", l.cents, l.currency, l.url, Math.floor(Math.min(at, now) / 1000)]];
  });
}
