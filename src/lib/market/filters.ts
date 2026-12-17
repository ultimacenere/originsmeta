// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica filters.test.ts)
import { priceSlack } from "./offers.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica filters.test.ts)
import { CARD_GROUPS, PIECE_GROUPS, changePct, searchText, type MarketCurrency, type MarketKind, type PieceGroup } from "./market.ts";

/**
 * Filtri del tabellone del Mercato (09/12/2026, fase 1 del Mercato come app a sé, decisioni di Pierluigi: accesso libero,
 * filtri combinabili e scritti nell'indirizzo, così un tabellone filtrato si condivide con un link). Funzioni pure, senza
 * React né database: le usano la vetrina nel browser (Showcase.tsx), l'API pubblica /api/market/board (per la futura app
 * Android) e i test (`node --test src/lib/market/filters.test.ts`).
 *
 * Un pezzo del tabellone (`MarketEntry`) è la riga di market_board unita in codice ai dati della carta del nostro
 * database (tipo, Leggendaria, saga, rarità: src/lib/market/entries.ts) e alle parti del nome di Steam (collezione e
 * livello, `piecePartsOf`). Nessun cambio allo schema del database in questa fase.
 *
 * Parametri dell'indirizzo (gli stessi dell'API): q, card, legendary=1, rarity, type, saga, set, tier, group, kind, sale=1,
 * min, max, cur, period, move, sort, order, source. I valori di partenza non si scrivono (`filtersToQuery`).
 */

/** La collezione base ce l'hanno quasi tutte le carte: negli elenchi si toglie e resta il livello ("Prestige I"). */
export const BASE_SET = /^Myths & Legends · /;

export type CardRarity = "common" | "rare" | "epic" | "legendary";
export const CARD_RARITIES: readonly CardRarity[] = ["common", "rare", "epic", "legendary"];
/** Tipo della carta nel filtro (le carte create, i token, non vanno sul mercato). */
export type CardTypeFilter = "unit" | "spell";
export const CARD_TYPES: readonly CardTypeFilter[] = ["unit", "spell"];
export const MARKET_KINDS: readonly MarketKind[] = ["card", "pack", "other"];
export type ChangePeriod = "24h" | "7d" | "30d";
export const CHANGE_PERIODS: readonly ChangePeriod[] = ["24h", "7d", "30d"];
export type ChangeMove = "up" | "down";
/** Ordinamenti: "in vendita prima" (partenza), prezzo, variazione nel periodo, nome, offerte, visti di recente. */
export type BoardSort = "sale" | "price" | "change" | "name" | "listings" | "recent" | "sold";
export const BOARD_SORTS: readonly BoardSort[] = ["sale", "price", "change", "name", "listings", "recent", "sold"];
export type SortOrder = "asc" | "desc";
/**
 * Da dove vengono i prezzi (selettore "Steam / OmniMeta Shop / Entrambi"). Dal 09/12/2026 (fase 2) lo Shop dà i suoi
 * prezzi (src/lib/market/sources/shop.ts): "steam" = solo Steam, "shop" = solo i pezzi in vendita sullo Shop, "all" =
 * tutti, con il più basso dei due a parità di grado. Se lo Shop non risponde o non ha prezzi si vede Steam, con una nota.
 */
export type PriceSourceChoice = "all" | "steam" | "shop";
/** Le fonti usate davvero per una scelta (`resolveSources` in sources/types.ts): senza prezzi dello Shop, solo Steam. */
export type PriceSourceId = "steam" | "shop";
export const PRICE_SOURCE_CHOICES: readonly PriceSourceChoice[] = ["all", "steam", "shop"];

export type BoardFilters = {
  q: string;
  card: string | null;
  legendary: boolean;
  rarity: CardRarity | null;
  type: CardTypeFilter | null;
  saga: string | null;
  set: string | null;
  tier: string | null;
  /** gruppo della vetrina (`pieceGroupOf`), solo per Origins */
  group: PieceGroup | null;
  kind: MarketKind | null;
  sale: boolean;
  /** prezzo minimo e massimo in unità della valuta `cur` (12.5 = 12,50 €); null = nessun limite */
  min: number | null;
  max: number | null;
  /** valuta di min e max; null = quella di chi guarda */
  cur: MarketCurrency | null;
  period: ChangePeriod;
  move: ChangeMove | null;
  sort: BoardSort;
  /** null = il verso di partenza dell'ordinamento (`defaultOrder`) */
  order: SortOrder | null;
  source: PriceSourceChoice;
};

export const DEFAULT_FILTERS: Readonly<BoardFilters> = Object.freeze({
  q: "",
  card: null,
  legendary: false,
  rarity: null,
  type: null,
  saga: null,
  set: null,
  tier: null,
  group: null,
  kind: null,
  sale: false,
  min: null,
  max: null,
  cur: null,
  period: "24h",
  move: null,
  sort: "sale",
  order: null,
  source: "all",
});

/**
 * Gli annunci dello Shop di OmniMeta di un pezzo (09/12/2026, fase 2), con lo stesso nome di Steam: `price` è il più basso,
 * nella valuta dello Shop (euro), `usd` lo stesso in centesimi di dollaro con l'ultimo cambio BCE (null senza cambio).
 *
 * `offers` (17/12/2026, Pierluigi: la Frog Prince 8.5 di Steam a 3 € con accanto la nostra 10 Enhanced a 40 €): gli stessi
 * annunci divisi per grado, dal più conveniente, almeno uno. Il grado è scritto come su Steam ("10E", "9.5"…): null = oggetto
 * che un grado non ce l'ha, "?" = non lo sappiamo. Un prezzo dello Shop si mostra sempre con il suo grado e si confronta con
 * Steam solo a parità di grado (`sameGrade`).
 */
export type ShopOffer = { grade: string | null; price: number; usd: number | null; listings: number; url: string };
export type EntryShop = { price: number; currency: MarketCurrency; usd: number | null; listings: number; url: string; at: string; offers: ShopOffer[] };

/** Un pezzo del tabellone con tutto quello che serve a vetrina, filtri e API. Prezzi in centesimi di dollaro. */
export type MarketEntry = {
  slug: string;
  /** nome di Steam (market_hash_name) */
  hash: string;
  /** nome mostrato da Steam */
  name: string;
  /** titolo sulle pagine: la carta per Origins, la skin per la controfigura */
  title: string;
  tags: string[];
  variant: string | null;
  kind: MarketKind;
  /** famiglia per le pile della vetrina (`familyOf`) */
  family: string;
  /** gruppo della vetrina (13/12/2026); null per la controfigura */
  group: PieceGroup | null;
  card: string | null;
  cardName: string | null;
  cardType: "unit" | "spell" | "token" | null;
  legendary: boolean;
  saga: string | null;
  cardRarity: CardRarity | null;
  /** collezione e livello dal nome di Steam (Origins) o variante (controfigura) */
  set: string | null;
  tier: string | null;
  /** rarità scritta da Steam nel nome del pezzo (Unique…) */
  rarity: string | null;
  icon: string | null;
  /** il ritaglio nitido in public/media/market (scripts/market-art.mjs); null finché non c'è: allora vale `icon` */
  art: string | null;
  fallback: string | null;
  price: number | null;
  listings: number;
  lastPrice: number | null;
  lastPriceAt: string | null;
  price24h: number | null;
  price7d: number | null;
  price30d: number | null;
  /** prezzo più basso al controllo di prima (`tickOf`) */
  pricePrev?: number | null;
  firstSeen: string;
  lastSeen: string;
  haystack: string;
  /** prezzo dello Shop di OmniMeta, se il pezzo ce l'ha (`attachShopQuotes` in sources/types.ts) */
  shop?: EntryShop | null;
  /** pezzi venduti su Steam negli ultimi 7 giorni (`attachSales` in sales.ts); null o assente se non li abbiamo ancora letti */
  sold7d?: number | null;
  /** prezzo più basso di ogni grado, dal più alto (`attachGrades` in grades.ts); null o assente se non ne ha o non li abbiamo letti */
  grades?: { grade: string; price: number; listings: number }[] | null;
  /** grado dell'offerta più bassa di Steam (`lowGrades` in offers.ts), "?" se non l'abbiamo ancora letta */
  lowGrade?: string | null;
};

type Params = URLSearchParams | Record<string, string | string[] | undefined>;

function read(params: Params, key: string): string | null {
  if (typeof (params as URLSearchParams).get === "function") return (params as URLSearchParams).get(key);
  const v = (params as Record<string, string | string[] | undefined>)[key];
  return Array.isArray(v) ? (v[0] ?? null) : (v ?? null);
}

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const oneOf = <T extends string>(list: readonly T[], v: string | null): T | null => (v !== null && (list as readonly string[]).includes(v) ? (v as T) : null);
const flag = (v: string | null) => v === "1" || v === "true";
/** Testo libero (collezione, livello, saga): spazi semplici, al massimo 80 caratteri. */
const label = (v: string | null): string | null => {
  const t = (v ?? "").replace(/\s+/g, " ").trim().slice(0, 80);
  return t || null;
};
const amount = (v: string | null): number | null => {
  if (v === null || v.trim() === "") return null;
  const n = Number(v.replace(",", "."));
  return Number.isFinite(n) && n >= 0 && n <= 1_000_000 ? Math.round(n * 100) / 100 : null;
};

/** I filtri da un indirizzo (o dai parametri dell'API): valori sconosciuti o sporchi = valore di partenza. */
export function parseFilters(params: Params): BoardFilters {
  const card = read(params, "card");
  let min = amount(read(params, "min"));
  let max = amount(read(params, "max"));
  if (min !== null && max !== null && min > max) [min, max] = [max, min];
  const cur = read(params, "cur")?.toUpperCase() ?? null;
  return {
    q: (read(params, "q") ?? "").slice(0, 80),
    card: card && SLUG_RE.test(card) && card.length <= 80 ? card : null,
    legendary: flag(read(params, "legendary")),
    rarity: oneOf(CARD_RARITIES, read(params, "rarity")),
    type: oneOf(CARD_TYPES, read(params, "type")),
    saga: label(read(params, "saga")),
    set: label(read(params, "set")),
    tier: label(read(params, "tier")),
    group: oneOf(PIECE_GROUPS, read(params, "group")),
    kind: oneOf(MARKET_KINDS, read(params, "kind")),
    sale: flag(read(params, "sale")),
    min,
    max,
    cur: cur === "EUR" || cur === "USD" ? cur : null,
    period: oneOf(CHANGE_PERIODS, read(params, "period")) ?? DEFAULT_FILTERS.period,
    move: oneOf<ChangeMove>(["up", "down"], read(params, "move")),
    sort: oneOf(BOARD_SORTS, read(params, "sort")) ?? DEFAULT_FILTERS.sort,
    order: oneOf<SortOrder>(["asc", "desc"], read(params, "order")),
    source: oneOf(PRICE_SOURCE_CHOICES, read(params, "source")) ?? DEFAULT_FILTERS.source,
  };
}

/** Ordine fisso dei parametri nell'indirizzo: lo stesso tabellone dà sempre lo stesso link. */
const QUERY_KEYS = ["q", "card", "legendary", "rarity", "type", "saga", "set", "tier", "group", "kind", "sale", "min", "max", "cur", "period", "move", "sort", "order", "source"] as const;

/** I filtri come query string (senza "?"), solo quelli diversi dalla partenza; "" se non ce n'è nessuno. */
export function filtersToQuery(f: BoardFilters): string {
  const out = new URLSearchParams();
  for (const key of QUERY_KEYS) {
    const v = f[key];
    const d = DEFAULT_FILTERS[key];
    if (v === d || v === null || v === "" || v === false) continue;
    // la valuta conta solo con un limite di prezzo
    if (key === "cur" && f.min === null && f.max === null) continue;
    out.set(key, v === true ? "1" : String(v));
  }
  return out.toString();
}

/** Quanti filtri restringono il tabellone (non contano ordinamento, periodo e fonte dei prezzi). */
export function activeFilterCount(f: BoardFilters): number {
  return [
    searchText(f.q) !== "",
    f.card !== null,
    f.legendary,
    f.rarity !== null,
    f.type !== null,
    f.saga !== null,
    f.set !== null,
    f.tier !== null,
    f.group !== null,
    f.kind !== null,
    f.sale,
    f.min !== null || f.max !== null,
    f.move !== null,
  ].filter(Boolean).length;
}

/** Il verso di partenza: il nome dalla A alla Z, i numeri dal più alto; chi scende, dal calo più forte. */
export function defaultOrder(f: Pick<BoardFilters, "sort" | "move">): SortOrder {
  if (f.sort === "name") return "asc";
  if (f.sort === "change" && f.move === "down") return "asc";
  return "desc";
}

/** Con "salgono" o "scendono" e l'ordine di partenza, il tabellone si ordina per variazione. */
export function effectiveSort(f: Pick<BoardFilters, "sort" | "move">): BoardSort {
  return f.move && f.sort === "sale" ? "change" : f.sort;
}

/** Variazione percentuale del prezzo nel periodo (null senza prezzo di adesso o di allora). */
export function entryChange(e: Pick<MarketEntry, "price" | "price24h" | "price7d" | "price30d">, period: ChangePeriod): number | null {
  return changePct(e.price, period === "24h" ? e.price24h : period === "7d" ? e.price7d : e.price30d);
}

/** Centesimi di dollaro → unità della valuta (null per gli euro senza cambio). */
export function usdCentsTo(cents: number, currency: MarketCurrency, usdPerEur: number | null): number | null {
  if (currency === "USD") return cents / 100;
  return usdPerEur && usdPerEur > 0 ? cents / usdPerEur / 100 : null;
}

const STEAM_ONLY: readonly PriceSourceId[] = ["steam"];

/** Le carte da collezione hanno un grado copia per copia, e il loro nome di Steam finisce così; dorsi, emote e avatar no. */
export const isGraded = (hash: string): boolean => hash.endsWith("_unique");
/** Due copie si confrontano solo se hanno lo stesso grado, e se lo sappiamo. */
export const sameGrade = (a: string | null, b: string | null): boolean => a === b && a !== "?";

type Priced = Pick<MarketEntry, "hash" | "price" | "shop" | "lowGrade">;

/** Il grado della copia più economica di Steam: "?" se non l'abbiamo letto, null per gli oggetti senza grado. */
export const steamGrade = (e: Pick<MarketEntry, "hash" | "lowGrade">): string | null => e.lowGrade ?? (isGraded(e.hash) ? "?" : null);

/**
 * L'annuncio dello Shop da mostrare: accanto a una copia di Steam quello dello stesso grado, se c'è; se no il più economico,
 * che va sempre scritto con il suo grado.
 */
export function shopOffer(e: Priced, sources: readonly PriceSourceId[]): ShopOffer | null {
  if (!sources.includes("shop") || !e.shop) return null;
  const twin = sources.includes("steam") && e.price !== null ? e.shop.offers.find((o) => sameGrade(o.grade, steamGrade(e))) : undefined;
  return twin ?? e.shop.offers[0] ?? null;
}

/** Il pezzo è in vendita su Steam e sullo Shop con lo stesso grado: solo allora uno dei due è «il più basso». */
export function comparable(e: Priced, sources: readonly PriceSourceId[]): boolean {
  const offer = shopOffer(e, sources);
  return sources.includes("steam") && e.price !== null && offer !== null && offer.usd !== null && sameGrade(offer.grade, steamGrade(e));
}

/** Il prezzo più basso di Steam per un grado preciso; null se non ne abbiamo lette. Un prezzo sotto il più basso di adesso è già venduto. */
export function steamAtGrade(e: Pick<MarketEntry, "hash" | "price" | "lowGrade" | "grades">, grade: string | null): number | null {
  if (e.price === null) return null;
  if (sameGrade(grade, steamGrade(e))) return e.price;
  const read = e.grades?.find((g) => sameGrade(g.grade, grade));
  return read && read.price >= e.price - priceSlack(e.price) ? read.price : null;
}

/**
 * Da dove viene il prezzo del pezzo per le fonti scelte: Steam quando ha offerte, lo Shop se costa meno a parità di grado o se
 * su Steam non ce n'è. null = nessuna offerta.
 */
export function priceSource(e: Priced, sources: readonly PriceSourceId[] = STEAM_ONLY): PriceSourceId | null {
  const shop = shopOffer(e, sources)?.usd ?? null;
  if (!sources.includes("steam") || e.price === null) return shop === null ? null : "shop";
  return shop !== null && comparable(e, sources) && shop < e.price ? "shop" : "steam";
}

/**
 * Il prezzo del pezzo per le fonti scelte, in centesimi di dollaro (`priceSource`): quello di "in vendita", dei limiti di
 * prezzo e dell'ordinamento per prezzo; null = nessuna offerta nelle fonti.
 */
export function entryPrice(e: Priced, sources: readonly PriceSourceId[] = STEAM_ONLY): number | null {
  const from = priceSource(e, sources);
  return from === null ? null : from === "steam" ? e.price : shopOffer(e, sources)!.usd;
}

/** La fonte più conveniente (a pari prezzo Steam): null senza offerte, e anche quando le due copie hanno un grado diverso. */
export function bestSource(e: Priced, sources: readonly PriceSourceId[] = STEAM_ONLY): PriceSourceId | null {
  const both = sources.includes("steam") && e.price !== null && (shopOffer(e, sources)?.usd ?? null) !== null;
  return both && !comparable(e, sources) ? null : priceSource(e, sources);
}

/** Le offerte del pezzo nelle fonti scelte (Steam più Shop con "Entrambi"). */
export function entryListings(e: Pick<MarketEntry, "listings" | "shop">, sources: readonly PriceSourceId[] = STEAM_ONLY): number {
  return (sources.includes("steam") ? e.listings : 0) + (sources.includes("shop") ? (e.shop?.listings ?? 0) : 0);
}

export type FilterContext = {
  /** dollari per un euro (cambio BCE più recente), per i limiti di prezzo in euro */
  usdPerEur: number | null;
  /** valuta di chi guarda: vale per min e max quando l'indirizzo non dice `cur` */
  currency: MarketCurrency;
  locale: string;
  /** fonti dei prezzi usate (partenza: solo Steam); con solo lo Shop restano i pezzi che lo Shop ha in vendita */
  sources?: readonly PriceSourceId[];
};

/** Il pezzo passa i filtri? (ordinamento a parte) */
export function matchesFilters(e: MarketEntry, f: BoardFilters, ctx: FilterContext): boolean {
  const q = searchText(f.q);
  if (q && !e.haystack.includes(q)) return false;
  if (f.card && e.card !== f.card) return false;
  if (f.legendary && !e.legendary) return false;
  if (f.rarity && e.cardRarity !== f.rarity) return false;
  if (f.type && e.cardType !== f.type) return false;
  if (f.saga && e.saga !== f.saga) return false;
  if (f.set && e.set !== f.set) return false;
  if (f.tier && e.tier !== f.tier) return false;
  if (f.group && e.group !== f.group) return false;
  if (f.kind && e.kind !== f.kind) return false;
  const sources = ctx.sources ?? STEAM_ONLY;
  // "OmniMeta Shop": solo i pezzi che lo Shop ha in vendita
  if (!sources.includes("steam") && !e.shop) return false;
  const price = entryPrice(e, sources);
  if (f.sale && price === null) return false;
  if (f.min !== null || f.max !== null) {
    // il limite di prezzo vale sul prezzo in vendita adesso (`entryPrice`): senza offerte il pezzo non c'è
    if (price === null) return false;
    const v = usdCentsTo(price, f.cur ?? ctx.currency, ctx.usdPerEur);
    if (v === null) return false;
    // confronto sui centesimi arrotondati, come il prezzo che si vede
    const shown = Math.round(v * 100) / 100;
    if (f.min !== null && shown < f.min) return false;
    if (f.max !== null && shown > f.max) return false;
  }
  if (f.move) {
    const c = entryChange(e, f.period);
    if (c === null || (f.move === "up" ? c <= 0 : c >= 0)) return false;
  }
  return true;
}

/**
 * Ordina i pezzi. Senza valore (prezzo, variazione) sempre in fondo; a pari valore il titolo e poi il nome di Steam.
 * "sale": prima quelli in vendita, poi i visti più di recente. Non cambia `entries`. Con due fonti (09/12/2026, fase 2)
 * prezzo e "in vendita" sono quelli di `entryPrice` (il più basso a parità di grado), le offerte la somma; la variazione
 * resta quella di Steam (lo Shop non ha storico).
 */
export function sortEntries(
  entries: readonly MarketEntry[],
  f: Pick<BoardFilters, "sort" | "order" | "move" | "period">,
  locale: string,
  sources: readonly PriceSourceId[] = STEAM_ONLY,
): MarketEntry[] {
  const sort = effectiveSort(f);
  const order = f.order ?? defaultOrder({ sort, move: f.move });
  const sign = order === "asc" ? 1 : -1;
  const byName = (a: MarketEntry, b: MarketEntry) => a.title.localeCompare(b.title, locale) || a.hash.localeCompare(b.hash);
  const value = (e: MarketEntry): number | null =>
    sort === "price"
      ? (entryPrice(e, sources) ?? (sources.includes("steam") ? e.lastPrice : null))
      : sort === "change"
        ? entryChange(e, f.period)
        : sort === "listings"
          ? entryListings(e, sources)
          : sort === "recent"
            ? Date.parse(e.lastSeen) || null
            : sort === "sold"
              ? (e.sold7d ?? null)
              : null;
  return [...entries].sort((a, b) => {
    if (sort === "name") return sign * byName(a, b);
    if (sort === "sale") {
      const s = Number(entryPrice(b, sources) !== null) - Number(entryPrice(a, sources) !== null);
      if (s) return s;
      return sign * a.lastSeen.localeCompare(b.lastSeen) || byName(a, b);
    }
    const va = value(a);
    const vb = value(b);
    if (va === null || vb === null) return va === vb ? byName(a, b) : va === null ? 1 : -1;
    return sign * (va - vb) || byName(a, b);
  });
}

/** Filtri e ordinamento insieme: quello che mostra il tabellone (e restituisce l'API). */
export function applyFilters(entries: readonly MarketEntry[], f: BoardFilters, ctx: FilterContext): MarketEntry[] {
  return sortEntries(
    entries.filter((e) => matchesFilters(e, f, ctx)),
    f,
    ctx.locale,
    ctx.sources,
  );
}

/**
 * I pezzi già ordinati divisi nei gruppi della vetrina, nell'ordine di PIECE_GROUPS (13/12/2026). null quando i titoletti
 * non servono: un gruppo solo, la controfigura, o un ordinamento scelto da chi guarda (il prezzo più alto deve stare in
 * cima a tutto, non in cima al suo gruppo).
 */
export function groupEntries(shown: readonly MarketEntry[], f: Pick<BoardFilters, "sort" | "move">): { id: PieceGroup; items: MarketEntry[] }[] | null {
  if (effectiveSort(f) !== "sale" || shown.some((e) => e.group === null)) return null;
  const out = PIECE_GROUPS.map((id) => ({ id, items: shown.filter((e) => e.group === id) })).filter((g) => g.items.length);
  return out.length > 1 ? out : null;
}

/** Gli stessi gruppi in un elenco solo, per le righe: prima i pezzi in vendita, gruppo per gruppo, dal più caro. */
export function flatGroups(groups: readonly { items: readonly MarketEntry[] }[], sources: readonly PriceSourceId[]): MarketEntry[] {
  const all = groups.flatMap((g) => [...g.items].sort((a, b) => (entryPrice(b, sources) ?? -1) - (entryPrice(a, sources) ?? -1)));
  return [...all.filter((e) => entryPrice(e, sources) !== null), ...all.filter((e) => entryPrice(e, sources) === null)];
}

export type FacetOption = { value: string; label: string; n: number };
/** Le scelte dei menu dei filtri, dai pezzi che ci sono davvero (un menu con una scelta sola non serve). */
export type BoardFacets = {
  cards: FacetOption[];
  sagas: FacetOption[];
  sets: FacetOption[];
  tiers: FacetOption[];
  rarities: FacetOption[];
  types: FacetOption[];
  groups: FacetOption[];
  kinds: FacetOption[];
  legendary: number;
};

function count(entries: readonly MarketEntry[], pick: (e: MarketEntry) => string | null, labelOf: (v: string, e: MarketEntry) => string = (v) => v): Map<string, FacetOption> {
  const out = new Map<string, FacetOption>();
  for (const e of entries) {
    const v = pick(e);
    if (!v) continue;
    const o = out.get(v);
    if (o) o.n++;
    else out.set(v, { value: v, label: labelOf(v, e), n: 1 });
  }
  return out;
}

export function boardFacets(entries: readonly MarketEntry[], locale: string): BoardFacets {
  const byLabel = (m: Map<string, FacetOption>) => [...m.values()].sort((a, b) => a.label.localeCompare(b.label, locale));
  const inOrder = (m: Map<string, FacetOption>, order: readonly string[]) => order.filter((v) => m.has(v)).map((v) => m.get(v)!);
  return {
    cards: byLabel(count(entries, (e) => e.card, (_, e) => e.cardName ?? e.title)),
    sagas: byLabel(count(entries, (e) => e.saga)),
    sets: byLabel(count(entries, (e) => e.set)),
    // il "livello" di dorsi ed emote è il loro tipo: quello si sceglie nel menu dei gruppi
    tiers: byLabel(count(entries, (e) => (e.group && !CARD_GROUPS.includes(e.group) ? null : e.tier))),
    rarities: inOrder(count(entries, (e) => e.cardRarity), CARD_RARITIES),
    types: inOrder(count(entries, (e) => (e.cardType === "unit" || e.cardType === "spell" ? e.cardType : null)), CARD_TYPES),
    groups: inOrder(count(entries, (e) => e.group), PIECE_GROUPS),
    kinds: inOrder(count(entries, (e) => e.kind), MARKET_KINDS),
    legendary: entries.filter((e) => e.legendary).length,
  };
}
