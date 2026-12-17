/**
 * Test dei filtri del tabellone del Mercato (09/12/2026, fase 1): `node --test src/lib/market/filters.test.ts`.
 * Lettura e scrittura dell'indirizzo (stessi parametri dell'API), ogni filtro da solo e combinato, limiti di prezzo in
 * euro e dollari, salgono/scendono nei tre periodi, ordinamenti con i valori mancanti in fondo, menu dei filtri.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_FILTERS,
  activeFilterCount,
  applyFilters,
  bestSource,
  comparable,
  boardFacets,
  defaultOrder,
  effectiveSort,
  entryChange,
  entryListings,
  entryPrice,
  filtersToQuery,
  matchesFilters,
  parseFilters,
  sortEntries,
  usdCentsTo,
  type BoardFilters,
  priceSource,
  shopOffer,
  steamAtGrade,
  steamGrade,
  type EntryShop,
  type MarketEntry,
  type PriceSourceId,
  // @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
} from "./filters.ts";

const entry = (over: Partial<MarketEntry> = {}): MarketEntry => ({
  slug: "dracula-crimson-cup-tournament-card-top-32-unique",
  hash: "Dracula Crimson Cup Tournament Card | Top 32_unique",
  name: "Unique Dracula Crimson Cup Tournament Card | Top 32",
  title: "Dracula",
  tags: ["Crimson Cup · Top 32"],
  variant: null,
  kind: "card",
  family: "card:dracula",
  group: "prize",
  card: "dracula",
  cardName: "Dracula",
  cardType: "unit",
  legendary: true,
  saga: "gothic",
  cardRarity: "legendary",
  set: "Crimson Cup",
  tier: "Top 32",
  rarity: "Unique",
  icon: null,
  art: null,
  fallback: null,
  price: 10_000,
  listings: 2,
  lastPrice: 10_000,
  lastPriceAt: "2026-12-09T10:00:00Z",
  price24h: 8_000,
  price7d: 12_000,
  price30d: null,
  firstSeen: "2026-11-01T00:00:00Z",
  lastSeen: "2026-12-09T10:00:00Z",
  haystack: "dracula unique dracula crimson cup tournament card top 32 crimson cup top 32 card unique gotico",
  ...over,
});

const dracula = entry();
const mulan = entry({
  slug: "mulan-alpha-prestige-prestige-iii-unique",
  hash: "Mulan Alpha Prestige | Prestige III_unique",
  name: "Unique Mulan Alpha Prestige | Prestige III",
  title: "Mulan",
  tags: ["Alpha Prestige · Prestige III"],
  family: "card:mulan",
  card: "mulan",
  cardName: "Mulan",
  legendary: false,
  saga: "ballad-of-mulan",
  cardRarity: "epic",
  set: "Alpha Prestige",
  tier: "Prestige III",
  price: 2_500,
  listings: 5,
  price24h: 3_000,
  price7d: 2_000,
  price30d: 1_000,
  lastSeen: "2026-12-08T10:00:00Z",
  haystack: "mulan alpha prestige prestige iii",
});
const strike = entry({
  slug: "lightning-strike-gdc-2026-tournament-card-top-8-unique",
  hash: "Lightning Strike GDC 2026 Tournament Card | Top 8_unique",
  name: "Unique Lightning Strike GDC 2026 Tournament Card | Top 8",
  title: "Lightning Strike",
  family: "card:lightning-strike",
  card: "lightning-strike",
  cardName: "Lightning Strike",
  cardType: "spell",
  legendary: false,
  saga: "myth-folklore",
  cardRarity: "rare",
  set: "GDC 2026",
  tier: "Top 8",
  price: null,
  listings: 0,
  lastPrice: 500,
  price24h: null,
  price7d: null,
  price30d: null,
  lastSeen: "2026-12-01T10:00:00Z",
  haystack: "lightning strike gdc 2026 top 8",
});
const pack = entry({
  slug: "alpha-booster-pack",
  hash: "Alpha Booster Pack",
  name: "Alpha Booster Pack",
  title: "Alpha Booster Pack",
  tags: [],
  kind: "pack",
  family: "pack:Alpha Booster Pack",
  card: null,
  cardName: null,
  cardType: null,
  legendary: false,
  saga: null,
  cardRarity: null,
  set: null,
  tier: null,
  rarity: null,
  price: 400,
  listings: 40,
  price24h: 400,
  price7d: 500,
  price30d: 300,
  lastSeen: "2026-12-09T09:00:00Z",
  haystack: "alpha booster pack",
});
const all = [dracula, mulan, strike, pack];
const ctx = { usdPerEur: 1.25, currency: "USD" as const, locale: "en" };
const f = (q: string): BoardFilters => parseFilters(new URLSearchParams(q));
const slugs = (list: MarketEntry[]) => list.map((e) => e.title);

describe("indirizzo ↔ filtri", () => {
  test("indirizzo vuoto = filtri di partenza, e i filtri di partenza non scrivono niente", () => {
    assert.deepEqual(f(""), DEFAULT_FILTERS);
    assert.equal(filtersToQuery({ ...DEFAULT_FILTERS }), "");
    assert.equal(activeFilterCount(f("")), 0);
  });
  test("andata e ritorno con tutti i filtri, in ordine fisso", () => {
    const q = "q=drac&card=dracula&legendary=1&rarity=legendary&type=unit&saga=gothic&set=Crimson+Cup&tier=Top+32&kind=card&sale=1&min=1.5&max=200&cur=EUR&period=7d&move=up&sort=change&order=asc&source=steam";
    const parsed = f(q);
    assert.equal(filtersToQuery(parsed), q);
    assert.equal(activeFilterCount(parsed), 12);
    // l'ordine dei parametri nell'indirizzo non conta
    assert.equal(filtersToQuery(f("source=steam&q=drac&sort=change&order=asc&period=7d&move=up&cur=EUR&max=200&min=1.5&sale=1&kind=card&tier=Top+32&set=Crimson+Cup&saga=gothic&type=unit&rarity=legendary&legendary=1&card=dracula")), q);
  });
  test("valori sporchi = partenza; min e max scambiati; virgola decimale; valuta senza prezzo non si scrive", () => {
    const x = f("rarity=mythic&type=token&kind=box&period=1y&move=sideways&sort=hype&order=up&source=ebay&card=Dra%20cula&min=abc&legendary=yes");
    assert.deepEqual(x, DEFAULT_FILTERS);
    const p = f("min=50&max=5,5");
    assert.equal(p.min, 5.5);
    assert.equal(p.max, 50);
    assert.equal(filtersToQuery(f("cur=eur")), "");
    assert.equal(f("cur=eur&min=1").cur, "EUR");
    assert.equal(f("min=-3").min, null);
  });
  test("anche da un oggetto di parametri (searchParams di Next)", () => {
    assert.equal(parseFilters({ card: ["mulan", "x"], sale: "true" }).card, "mulan");
    assert.equal(parseFilters({ sale: "true" }).sale, true);
  });
});

describe("filtri", () => {
  test("ricerca senza accenti né maiuscole", () => {
    assert.deepEqual(slugs(applyFilters(all, f("q=MULÁN"), ctx)), ["Mulan"]);
  });
  test("carta, Leggendarie, rarità, tipo, saga, collezione, versione, oggetto, in vendita", () => {
    assert.deepEqual(slugs(applyFilters(all, f("card=mulan"), ctx)), ["Mulan"]);
    assert.deepEqual(slugs(applyFilters(all, f("legendary=1"), ctx)), ["Dracula"]);
    assert.deepEqual(slugs(applyFilters(all, f("rarity=rare"), ctx)), ["Lightning Strike"]);
    assert.deepEqual(slugs(applyFilters(all, f("type=spell"), ctx)), ["Lightning Strike"]);
    assert.deepEqual(slugs(applyFilters(all, f("saga=ballad-of-mulan"), ctx)), ["Mulan"]);
    assert.deepEqual(slugs(applyFilters(all, f("set=GDC+2026"), ctx)), ["Lightning Strike"]);
    assert.deepEqual(slugs(applyFilters(all, f("tier=Top+32"), ctx)), ["Dracula"]);
    assert.deepEqual(slugs(applyFilters(all, f("kind=pack"), ctx)), ["Alpha Booster Pack"]);
    assert.equal(applyFilters(all, f("sale=1"), ctx).length, 3);
  });
  test("prezzo in dollari e in euro (con il cambio), solo sui pezzi in vendita", () => {
    // 100 $ = 80 €; 25 $ = 20 €; 4 $ = 3,20 €
    assert.deepEqual(slugs(applyFilters(all, f("min=10&max=100"), ctx)), ["Dracula", "Mulan"]);
    assert.deepEqual(slugs(applyFilters(all, f("max=20&cur=EUR"), ctx)), ["Alpha Booster Pack", "Mulan"]);
    // senza `cur` vale la valuta di chi guarda
    assert.deepEqual(slugs(applyFilters(all, f("min=80&max=80"), { ...ctx, currency: "EUR" })), ["Dracula"]);
    // euro senza cambio: nessun pezzo passa un limite in euro
    assert.equal(applyFilters(all, f("min=1&cur=EUR"), { ...ctx, usdPerEur: null }).length, 0);
    assert.equal(usdCentsTo(10_000, "EUR", 1.25), 80);
  });
  test("salgono e scendono nel periodo scelto (senza prezzo di allora il pezzo non c'è)", () => {
    // 24 ore: Dracula +25%, Mulan -16,7%, busta ferma
    assert.deepEqual(slugs(applyFilters(all, f("move=up"), ctx)), ["Dracula"]);
    assert.deepEqual(slugs(applyFilters(all, f("move=down"), ctx)), ["Mulan"]);
    // 7 giorni: Dracula -16,7%, Mulan +25%, busta -20%
    assert.deepEqual(slugs(applyFilters(all, f("move=up&period=7d"), ctx)), ["Mulan"]);
    assert.deepEqual(slugs(applyFilters(all, f("move=down&period=7d"), ctx)), ["Alpha Booster Pack", "Dracula"]);
    // 30 giorni: solo chi ha un prezzo di 30 giorni fa
    assert.deepEqual(slugs(applyFilters(all, f("move=up&period=30d"), ctx)), ["Mulan", "Alpha Booster Pack"]);
    assert.equal(entryChange(dracula, "30d"), null);
  });
  test("filtri combinati", () => {
    assert.deepEqual(slugs(applyFilters(all, f("kind=card&sale=1&max=50"), ctx)), ["Mulan"]);
    assert.deepEqual(slugs(applyFilters(all, f("legendary=1&move=down"), ctx)), []);
    assert.deepEqual(slugs(applyFilters(all, f("q=prestige&rarity=epic&period=30d&move=up"), ctx)), ["Mulan"]);
    assert.equal(matchesFilters(pack, f("card=dracula"), ctx), false);
  });
});

describe("ordinamenti", () => {
  test("partenza: prima in vendita, poi i visti più di recente", () => {
    assert.deepEqual(slugs(applyFilters(all, f(""), ctx)), ["Dracula", "Alpha Booster Pack", "Mulan", "Lightning Strike"]);
  });
  test("prezzo (quello in vendita, se no l'ultimo visto), nome, offerte, nei due versi", () => {
    assert.deepEqual(slugs(applyFilters(all, f("sort=price"), ctx)), ["Dracula", "Mulan", "Lightning Strike", "Alpha Booster Pack"]);
    assert.deepEqual(slugs(applyFilters(all, f("sort=price&order=asc"), ctx)), ["Alpha Booster Pack", "Lightning Strike", "Mulan", "Dracula"]);
    assert.deepEqual(slugs(applyFilters(all, f("sort=name"), ctx)), ["Alpha Booster Pack", "Dracula", "Lightning Strike", "Mulan"]);
    assert.deepEqual(slugs(applyFilters(all, f("sort=listings"), ctx)), ["Alpha Booster Pack", "Mulan", "Dracula", "Lightning Strike"]);
  });
  test("variazione: senza valore in fondo in tutti e due i versi", () => {
    assert.deepEqual(slugs(applyFilters(all, f("sort=change"), ctx)), ["Dracula", "Alpha Booster Pack", "Mulan", "Lightning Strike"]);
    assert.deepEqual(slugs(applyFilters(all, f("sort=change&order=asc"), ctx)), ["Mulan", "Alpha Booster Pack", "Dracula", "Lightning Strike"]);
  });
  test("con salgono/scendono e l'ordine di partenza si ordina per variazione, chi scende dal calo più forte", () => {
    assert.equal(effectiveSort({ sort: "sale", move: "up" }), "change");
    assert.equal(effectiveSort({ sort: "price", move: "up" }), "price");
    assert.equal(defaultOrder({ sort: "change", move: "down" }), "asc");
    assert.equal(defaultOrder({ sort: "name", move: null }), "asc");
    assert.deepEqual(slugs(applyFilters(all, f("move=down&period=7d"), ctx)), ["Alpha Booster Pack", "Dracula"]);
  });
  test("non cambia la lista di partenza", () => {
    const copy = [...all];
    sortEntries(all, f("sort=name"), "en");
    assert.deepEqual(all, copy);
  });
});

describe("due fonti dei prezzi: Steam e OmniMeta Shop (fase 2)", () => {
  const url = "https://omnimeta.shop/card/x";
  const offer = (grade: string | null, usd: number | null, listings = 1) => ({ grade, price: Math.round((usd ?? 1_000) / 1.25), usd, listings, url: `${url}?grade=${grade}` });
  const shopOf = (...offers: ReturnType<typeof offer>[]): EntryShop => ({ price: offers[0].price, currency: "EUR", usd: offers[0].usd, listings: offers.reduce((n, o) => n + o.listings, 0), url, at: "2026-12-09T10:00:00Z", offers });
  const shop = (usd: number, listings = 1) => shopOf(offer("10", usd, listings));
  // copie dello stesso grado: Dracula costa meno sullo Shop (80 $ contro 100 $), Lightning Strike è in vendita solo sullo Shop
  const both: PriceSourceId[] = ["steam", "shop"];
  const shopOnly: PriceSourceId[] = ["shop"];
  const dracula10 = { ...dracula, lowGrade: "10" };
  const list = [{ ...dracula10, shop: shop(8_000) }, mulan, { ...strike, shop: shop(1_500) }, pack];
  test("prezzo = il più basso delle fonti scelte, fonte più conveniente, offerte sommate", () => {
    assert.equal(entryPrice(list[0], ["steam"]), 10_000);
    assert.equal(entryPrice(list[0], both), 8_000);
    assert.equal(entryPrice(list[0], shopOnly), 8_000);
    assert.equal(entryPrice(list[2], ["steam"]), null);
    assert.equal(entryPrice(list[2], both), 1_500);
    assert.equal(entryPrice(dracula), 10_000);
    assert.equal(bestSource(list[0], both), "shop");
    assert.equal(bestSource(list[0], ["steam"]), "steam");
    assert.equal(bestSource({ ...dracula10, shop: shop(12_000) }, both), "steam");
    // a pari prezzo Steam; senza cambio il prezzo dello Shop non si confronta
    assert.equal(bestSource({ ...dracula10, shop: shop(10_000) }, both), "steam");
    assert.equal(bestSource({ ...dracula10, shop: shopOf(offer("10", null)) }, both), "steam");
    assert.equal(bestSource(strike, both), null);
    assert.equal(entryListings(list[0], both), 3);
    assert.equal(entryListings(list[0], shopOnly), 1);
  });
  // 17/12/2026: la copia più bassa di Steam è una 8.5 a 0,32 $, sullo Shop c'è solo una 10 Enhanced a 40 €
  const frog = entry({
    slug: "frog",
    hash: "Frog Prince | Myths & Legends | #080 | Prestige I_unique",
    title: "Frog Prince",
    price: 32,
    listings: 55,
    lowGrade: "8.5",
    grades: [{ grade: "10", price: 180, listings: 12 }, { grade: "8.5", price: 32, listings: 10 }],
    shop: shopOf(offer("10E", 5_000)),
  });
  test("gradi diversi non si confrontano mai: Frog Prince, 8.5 su Steam e 10E sullo Shop", () => {
    assert.equal(comparable(frog, both), false);
    assert.equal(bestSource(frog, both), null);
    assert.equal(priceSource(frog, both), "steam");
    assert.equal(entryPrice(frog, both), 32);
    assert.equal(shopOffer(frog, both)?.grade, "10E");
    assert.equal(steamAtGrade(frog, "10E"), null);
    // nemmeno quando lo Shop costa meno: una 5 a 0,20 $ non è «più conveniente» della 8.5
    const cheap = { ...frog, shop: shopOf(offer("5", 20)) };
    assert.equal(bestSource(cheap, both), null);
    assert.equal(entryPrice(cheap, both), 32);
    assert.deepEqual(slugs(applyFilters([cheap], f("max=0.25"), { ...ctx, sources: both })), []);
    // con la sola fonte Shop il prezzo è quello dello Shop
    assert.equal(entryPrice(frog, shopOnly), 5_000);
  });
  test("grado sconosciuto da una parte o dall'altra: niente confronto", () => {
    assert.equal(steamGrade({ hash: frog.hash, lowGrade: null }), "?");
    for (const e of [{ ...frog, lowGrade: "?", shop: shopOf(offer("?", 20)) }, { ...frog, lowGrade: null, shop: shopOf(offer("8.5", 20)) }, { ...frog, shop: shopOf(offer("?", 20)) }]) {
      assert.equal(comparable(e, both), false);
      assert.equal(priceSource(e, both), "steam");
    }
  });
  test("accanto a Steam va l'annuncio dello stesso grado, se lo Shop ce l'ha; se no il più economico", () => {
    const two = { ...frog, shop: shopOf(offer("5", 20), offer("8.5", 25), offer("10E", 5_000)) };
    assert.equal(shopOffer(two, both)?.grade, "8.5");
    assert.equal(bestSource(two, both), "shop");
    assert.equal(entryPrice(two, both), 25);
    assert.equal(shopOffer(two, shopOnly)?.grade, "5");
    assert.equal(shopOffer({ ...two, price: null }, both)?.grade, "5");
    assert.equal(shopOffer(two, ["steam"]), null);
  });
  test("prezzo di Steam per grado: quello di adesso, quello letto, mai uno già venduto", () => {
    assert.equal(steamAtGrade(frog, "8.5"), 32);
    assert.equal(steamAtGrade(frog, "10"), 180);
    assert.equal(steamAtGrade(frog, "?"), null);
    assert.equal(steamAtGrade({ ...frog, price: 300, lowGrade: "9" }, "10"), null);
    assert.equal(steamAtGrade({ ...frog, price: null }, "10"), null);
  });
  test("gli oggetti senza grado (avatar, dorsi) si confrontano sempre", () => {
    const avatar = { ...pack, hash: "Summer 2026 Demo | Avatar", price: 900, shop: shopOf(offer(null, 500)) };
    assert.equal(steamGrade(avatar), null);
    assert.equal(bestSource(avatar, both), "shop");
    assert.equal(steamAtGrade(avatar, null), 900);
  });
  test("selettore: solo Steam, solo Shop (solo i pezzi in vendita sullo Shop), entrambi", () => {
    assert.equal(applyFilters(list, f("sale=1"), ctx).length, 3);
    assert.equal(applyFilters(list, f("sale=1"), { ...ctx, sources: both }).length, 4);
    assert.deepEqual(slugs(applyFilters(list, f("source=shop"), { ...ctx, sources: shopOnly })), ["Dracula", "Lightning Strike"]);
    assert.deepEqual(slugs(applyFilters(list, f(""), { ...ctx, sources: both })), ["Dracula", "Alpha Booster Pack", "Mulan", "Lightning Strike"]);
  });
  test("ordinamento e limiti di prezzo sul più basso delle fonti", () => {
    assert.deepEqual(slugs(applyFilters(list, f("sort=price&order=asc"), { ...ctx, sources: both })), ["Alpha Booster Pack", "Lightning Strike", "Mulan", "Dracula"]);
    assert.deepEqual(slugs(applyFilters(list, f("sort=price&order=asc"), { ...ctx, sources: shopOnly })), ["Lightning Strike", "Dracula"]);
    assert.deepEqual(slugs(applyFilters(list, f("min=10&max=90"), { ...ctx, sources: both })), ["Dracula", "Mulan", "Lightning Strike"]);
    assert.deepEqual(slugs(applyFilters(list, f("min=10&max=90"), ctx)), ["Mulan"]);
    assert.deepEqual(slugs(applyFilters(list, f("sort=listings"), { ...ctx, sources: both })), ["Alpha Booster Pack", "Mulan", "Dracula", "Lightning Strike"]);
  });
});

describe("menu dei filtri", () => {
  test("solo le scelte che ci sono, con quanti pezzi; rarità e tipi nell'ordine del gioco", () => {
    const facets = boardFacets(all, "en");
    assert.deepEqual(
      facets.cards.map((o) => [o.value, o.label, o.n]),
      [
        ["dracula", "Dracula", 1],
        ["lightning-strike", "Lightning Strike", 1],
        ["mulan", "Mulan", 1],
      ],
    );
    assert.deepEqual(
      facets.rarities.map((o) => o.value),
      ["rare", "epic", "legendary"],
    );
    assert.deepEqual(
      facets.types.map((o) => o.value),
      ["unit", "spell"],
    );
    assert.deepEqual(
      facets.kinds.map((o) => [o.value, o.n]),
      [
        ["card", 3],
        ["pack", 1],
      ],
    );
    assert.deepEqual(
      facets.sets.map((o) => o.value),
      ["Alpha Prestige", "Crimson Cup", "GDC 2026"],
    );
    assert.equal(facets.legendary, 1);
  });
});
