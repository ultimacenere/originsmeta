// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica api.test.ts)
import { MARKET_SOURCES, fxFor, iconUrl, listingUrl, type MarketCurrency, type MarketKind, type MarketRange, type MarketSourceId, type PieceGroup, type PricePoint } from "./market.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica api.test.ts)
import { CHANGE_PERIODS, applyFilters, bestSource, comparable, entryChange, filtersToQuery, steamAtGrade, steamGrade, type BoardFilters, type CardRarity, type ChangePeriod, type EntryShop, type MarketEntry, type PriceSourceChoice, type PriceSourceId } from "./filters.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica api.test.ts)
import { PRICE_SOURCE_IDS, resolveSources } from "./sources/types.ts";

/**
 * Le risposte JSON dell'API pubblica del Mercato (09/12/2026, fase 1, per la futura app Android in Kotlin): forme
 * fisse e versionate (`version`), costruite da funzioni pure (api.test.ts ne controlla la forma). Le rotte sono
 * src/app/api/market/board/route.ts e src/app/api/market/item/[slug]/route.ts; documentazione in docs/market-api.md.
 *
 * Prezzi: interi in centesimi della valuta della risposta (`currency`, EUR o USD; gli euro con il cambio BCE: l'ultimo
 * per i prezzi di adesso, quello del giorno per lo storico). Variazioni in percento con un decimale. Date ISO 8601 UTC.
 */

export const MARKET_API_VERSION = 1;
export const API_LIMIT_DEFAULT = 200;
export const API_LIMIT_MAX = 500;

export type MarketApiCard = { slug: string; name: string; type: "unit" | "spell" | "token" | null; legendary: boolean; saga: string | null; rarity: CardRarity | null };

export type MarketApiEntry = {
  slug: string;
  hashName: string;
  name: string;
  title: string;
  tags: string[];
  kind: MarketKind;
  /** gruppo della vetrina ("prize", "prestige-1", "card-back"…); null per la controfigura */
  group: PieceGroup | null;
  variant: string | null;
  card: MarketApiCard | null;
  set: string | null;
  tier: string | null;
  /** rarità scritta da Steam nel nome del pezzo (es. "Unique") */
  rarity: string | null;
  image: string | null;
  /** pagina del pezzo su OriginsMeta */
  url: string;
  steam: {
    price: number | null;
    listings: number;
    lastPrice: number | null;
    lastPriceAt: string | null;
    firstSeen: string;
    lastSeen: string;
    change: Record<ChangePeriod, number | null>;
    listingUrl: string;
    /** grado della copia che costa `price` (17/12/2026), stessa notazione di `grades`; "?" = non ancora letto, null = niente grado o niente offerte */
    grade: string | null;
    /** prezzo più basso di ogni grado (carte da collezione), dal più alto: "S", "10E" (Enhanced 10), "10", "9.5" … "1", "-" senza grado; null se non ne ha o non ancora letti */
    grades: { grade: string; price: number | null; listings: number }[] | null;
  };
  /**
   * Prezzo dello Shop di OmniMeta (fase 2): il più basso tra gli annunci attivi dello Shop, nella valuta della risposta,
   * con il numero di annunci e la pagina della carta sullo Shop. null se il pezzo non è in vendita sullo Shop o se la
   * fonte "shop" non è in uso (`source=steam`, o Shop che non risponde).
   *
   * Dal 17/12/2026 `grade` è il grado di quella copia e `offers` gli annunci per grado, dal più conveniente, ognuno con il
   * prezzo più basso di Steam dello stesso grado (`steamPrice`, null se non ne abbiamo viste). `sameGrade`: lo Shop ha una
   * copia dello stesso grado della più economica di Steam; se è false i due prezzi non vanno confrontati.
   */
  shop: {
    price: number | null;
    grade: string | null;
    sameGrade: boolean;
    listings: number;
    inStock: boolean;
    url: string;
    at: string;
    offers: { grade: string | null; price: number | null; listings: number; url: string; steamPrice: number | null }[];
  } | null;
  /**
   * la fonte più conveniente, Steam compreso anche con `source=shop` (a pari prezzo Steam); null senza offerte e, dal
   * 17/12/2026, quando le copie di Steam e dello Shop hanno un grado diverso
   */
  best: PriceSourceId | null;
};

export type MarketApiSource = { requested: PriceSourceChoice; used: PriceSourceId[]; fallback: boolean; shopEnabled: boolean };

export type MarketApiBoard = {
  version: number;
  game: MarketSourceId;
  currency: MarketCurrency;
  usdPerEur: number | null;
  updatedAt: string | null;
  source: MarketApiSource;
  /** i filtri applicati, come query string (gli stessi parametri dell'indirizzo del tabellone) */
  query: string;
  total: number;
  count: number;
  offset: number;
  limit: number;
  items: MarketApiEntry[];
};

export type MarketApiPoint = { t: string; low: number | null; high: number | null; close: number | null; listings: number };

export type MarketApiItem = {
  version: number;
  game: MarketSourceId;
  currency: MarketCurrency;
  usdPerEur: number | null;
  updatedAt: string | null;
  source: MarketApiSource;
  item: MarketApiEntry;
  range: MarketRange;
  /** true = un punto per giorno, false = un punto per ora */
  byDay: boolean;
  history: MarketApiPoint[];
  siblings: { slug: string; title: string; tags: string[]; price: number | null; url: string }[];
};

export type ApiContext = {
  game: MarketSourceId;
  currency: MarketCurrency;
  /** l'ultimo cambio (dollari per euro) */
  usdPerEur: number | null;
  updatedAt: string | null;
  /** base delle pagine del pezzo, es. https://originsmeta.com/en/market */
  pageBase: string;
  /** lo Shop ha risposto */
  shopEnabled: boolean;
  /** quanti pezzi hanno un prezzo dello Shop (tabellone) o quanti prezzi dà lo Shop (scheda): 0 = si usa Steam */
  shopPrices: number;
  choice: PriceSourceChoice;
};

/** Centesimi di dollaro → centesimi interi della valuta (null per gli euro senza cambio). */
export function apiMoney(usdCents: number | null, currency: MarketCurrency, usdPerEur: number | null): number | null {
  if (usdCents === null || !Number.isFinite(usdCents)) return null;
  if (currency === "USD") return Math.round(usdCents);
  return usdPerEur && usdPerEur > 0 ? Math.round(usdCents / usdPerEur) : null;
}

const pct = (v: number | null) => (v === null ? null : Math.round(v * 10) / 10);

/** Il prezzo dello Shop (nella sua valuta) nella valuta della risposta. */
export function shopMoney(q: Pick<EntryShop, "price" | "currency">, currency: MarketCurrency, usdPerEur: number | null): number | null {
  if (q.currency === currency) return Math.round(q.price);
  if (!usdPerEur || usdPerEur <= 0) return null;
  // EUR → USD moltiplica, USD → EUR divide
  return Math.round(q.currency === "EUR" ? q.price * usdPerEur : q.price / usdPerEur);
}

export function apiSource(ctx: Pick<ApiContext, "choice" | "shopPrices" | "shopEnabled">): MarketApiSource {
  const { used, fallback } = resolveSources(ctx.choice, ctx.shopPrices);
  return { requested: ctx.choice, used, fallback, shopEnabled: ctx.shopEnabled };
}

export function apiEntry(e: MarketEntry, ctx: ApiContext): MarketApiEntry {
  const money = (c: number | null) => apiMoney(c, ctx.currency, ctx.usdPerEur);
  const source = MARKET_SOURCES[ctx.game];
  const used = apiSource(ctx).used;
  const q = used.includes("shop") ? (e.shop ?? null) : null;
  const compared = used.includes("shop") ? PRICE_SOURCE_IDS : used;
  const change = Object.fromEntries(CHANGE_PERIODS.map((p: ChangePeriod) => [p, pct(entryChange(e, p))])) as Record<ChangePeriod, number | null>;
  return {
    slug: e.slug,
    hashName: e.hash,
    name: e.name,
    title: e.title,
    tags: e.tags,
    kind: e.kind,
    group: e.group,
    variant: e.variant,
    card: e.card ? { slug: e.card, name: e.cardName ?? e.title, type: e.cardType, legendary: e.legendary, saga: e.saga, rarity: e.cardRarity } : null,
    set: e.set,
    tier: e.tier,
    rarity: e.rarity,
    image: e.icon ? iconUrl(e.icon, 256) : null,
    url: `${ctx.pageBase}/${e.slug}`,
    steam: {
      price: money(e.price),
      listings: e.listings,
      lastPrice: money(e.lastPrice),
      lastPriceAt: e.lastPriceAt,
      firstSeen: e.firstSeen,
      lastSeen: e.lastSeen,
      change,
      listingUrl: listingUrl(source, e.hash),
      grade: e.price === null ? null : steamGrade(e),
      grades: e.grades ? e.grades.map((g) => ({ grade: g.grade, price: money(g.price), listings: g.listings })) : null,
    },
    shop: q
      ? {
          price: shopMoney(q, ctx.currency, ctx.usdPerEur),
          grade: q.offers[0].grade,
          sameGrade: comparable(e, compared),
          listings: q.listings,
          inStock: true,
          url: q.url,
          at: q.at,
          offers: q.offers.map((o) => ({ grade: o.grade, price: shopMoney({ price: o.price, currency: q.currency }, ctx.currency, ctx.usdPerEur), listings: o.listings, url: o.url, steamPrice: money(steamAtGrade(e, o.grade)) })),
        }
      : null,
    // con `source=shop` la risposta porta anche il prezzo di Steam: il confronto è fra tutti e due (16/12/2026)
    best: bestSource(e, compared),
  };
}

/** Il tabellone filtrato, ordinato e a pagine. */
export function boardResponse(entries: readonly MarketEntry[], filters: BoardFilters, ctx: ApiContext, page: { offset: number; limit: number }, locale: string): MarketApiBoard {
  const shown = applyFilters(entries, filters, { usdPerEur: ctx.usdPerEur, currency: ctx.currency, locale, sources: apiSource(ctx).used });
  const offset = Math.max(0, Math.floor(page.offset));
  const limit = Math.min(API_LIMIT_MAX, Math.max(1, Math.floor(page.limit)));
  const items = shown.slice(offset, offset + limit).map((e) => apiEntry(e, ctx));
  return {
    version: MARKET_API_VERSION,
    game: ctx.game,
    currency: ctx.currency,
    usdPerEur: ctx.usdPerEur,
    updatedAt: ctx.updatedAt,
    source: apiSource(ctx),
    query: filtersToQuery(filters),
    total: shown.length,
    count: items.length,
    offset,
    limit,
    items,
  };
}

/** Un punto dello storico nella valuta, con il cambio del suo giorno. */
export function apiPoints(points: readonly PricePoint[], currency: MarketCurrency, fx: ReadonlyMap<string, number>, usdPerEur: number | null): MarketApiPoint[] {
  return points.map((p) => {
    const rate = currency === "EUR" ? fxFor(p.t.slice(0, 10), fx, usdPerEur) : null;
    const m = (c: number) => apiMoney(c, currency, rate);
    return { t: p.t, low: m(p.low), high: m(p.high), close: m(p.close), listings: p.listings };
  });
}

export function itemResponse(
  entry: MarketEntry,
  history: { range: MarketRange; points: readonly PricePoint[]; byDay: boolean },
  fx: ReadonlyMap<string, number>,
  siblings: readonly MarketEntry[],
  ctx: ApiContext,
): MarketApiItem {
  return {
    version: MARKET_API_VERSION,
    game: ctx.game,
    currency: ctx.currency,
    usdPerEur: ctx.usdPerEur,
    updatedAt: ctx.updatedAt,
    source: apiSource(ctx),
    item: apiEntry(entry, ctx),
    range: history.range,
    byDay: history.byDay,
    history: apiPoints(history.points, ctx.currency, fx, ctx.usdPerEur),
    siblings: siblings.map((s) => ({ slug: s.slug, title: s.title, tags: s.tags, price: apiMoney(s.price, ctx.currency, ctx.usdPerEur), url: `${ctx.pageBase}/${s.slug}` })),
  };
}

/** Numero intero da un parametro (offset, limit), con un valore di partenza. */
export function intParam(v: string | null, fallback: number): number {
  if (v === null || !/^\d{1,6}$/.test(v)) return fallback;
  return Number(v);
}
