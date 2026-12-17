/**
 * Test dell'API pubblica del Mercato e del selettore delle fonti (09/12/2026, fase 1): `node --test src/lib/market/api.test.ts`.
 * - Forma delle risposte di /api/market/board e /api/market/item/<slug> (chiavi fisse, versione, prezzi in centesimi
 *   interi della valuta, variazioni con un decimale, pagine).
 * - Fonti dei prezzi: senza prezzi dello Shop si usa Steam e lo si dice (`fallback`); collegamento di un prezzo dello Shop.
 * - Fase 2 (09/12/2026): risposta dell'endpoint dello Shop (`parseShopPrices`, con risposte di esempio), cambio in
 *   dollari, selettore delle fonti e ordinamento con due prezzi nell'API.
 * - Testi della barra e dei filtri (marketAppLabels.ts) in tutte le lingue: stesse chiavi, stessi segnaposto, spazio
 *   insecabile del francese. Rotte e script dei test al loro posto.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  API_LIMIT_MAX,
  MARKET_API_VERSION,
  apiMoney,
  apiPoints,
  boardResponse,
  intParam,
  itemResponse,
  type ApiContext,
  // @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
} from "./api.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { parseFilters, type MarketEntry } from "./filters.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { attachShopQuotes, parseShopPrices, resolveSources, shopGrade, shopPriceCount, shopQuoteFor, shopUsdCents, type ShopQuote } from "./sources/types.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { marketAppLabels } from "../marketAppLabels.ts";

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
  icon: "B3KZEgcCLTGQoM394qcZ",
  art: null,
  fallback: "/cards/dracula.webp",
  price: 82_275,
  listings: 2,
  lastPrice: 82_275,
  lastPriceAt: "2026-12-09T10:00:00Z",
  price24h: 80_000,
  price7d: null,
  price30d: 90_000,
  firstSeen: "2026-11-01T00:00:00Z",
  lastSeen: "2026-12-09T10:00:00Z",
  haystack: "dracula crimson cup top 32",
  ...over,
});

const ctx = (over: Partial<ApiContext> = {}): ApiContext => ({
  game: "origins",
  currency: "USD",
  usdPerEur: 1.25,
  updatedAt: "2026-12-09T10:05:00Z",
  pageBase: "https://originsmeta.com/en/market",
  shopEnabled: false,
  shopPrices: 0,
  choice: "all",
  ...over,
});

const ENTRY_KEYS = ["best", "card", "group", "image", "kind", "hashName", "name", "rarity", "set", "shop", "slug", "steam", "tags", "tier", "title", "url", "variant"].sort();
const STEAM_KEYS = ["change", "firstSeen", "lastPrice", "lastPriceAt", "lastSeen", "listingUrl", "grade", "grades", "listings", "price"].sort();

describe("GET /api/market/board", () => {
  // il grado della copia più bassa di Dracula è letto (10): si confronta con una 10 dello Shop
  const entries = [entry({ lowGrade: "10" }), entry({ slug: "mulan", hash: "Mulan Alpha Prestige | Prestige III_unique", title: "Mulan", card: "mulan", cardName: "Mulan", legendary: false, price: 1_000, price24h: null, lastSeen: "2026-12-08T00:00:00Z", haystack: "mulan" })];

  test("forma fissa e versione", () => {
    const body = boardResponse(entries, parseFilters(new URLSearchParams("")), ctx(), { offset: 0, limit: 200 }, "en");
    assert.deepEqual(Object.keys(body).sort(), ["count", "currency", "game", "items", "limit", "offset", "query", "source", "total", "updatedAt", "usdPerEur", "version"].sort());
    assert.equal(body.version, MARKET_API_VERSION);
    assert.equal(body.total, 2);
    assert.equal(body.count, 2);
    const it = body.items[0];
    assert.deepEqual(Object.keys(it).sort(), ENTRY_KEYS);
    assert.deepEqual(Object.keys(it.steam).sort(), STEAM_KEYS);
    assert.deepEqual(Object.keys(it.steam.change).sort(), ["24h", "30d", "7d"]);
    assert.deepEqual(it.card, { slug: "dracula", name: "Dracula", type: "unit", legendary: true, saga: "gothic", rarity: "legendary" });
    assert.equal(it.url, "https://originsmeta.com/en/market/dracula-crimson-cup-tournament-card-top-32-unique");
    assert.equal(it.image, "https://community.fastly.steamstatic.com/economy/image/B3KZEgcCLTGQoM394qcZ/256fx256f");
    assert.match(it.steam.listingUrl, /^https:\/\/steamcommunity\.com\/market\/listings\/4429430\//);
    assert.equal(it.shop, null);
    // il JSON va e torna uguale (niente undefined, niente NaN)
    assert.deepEqual(JSON.parse(JSON.stringify(body)), body);
  });

  test("prezzi in centesimi interi della valuta, variazioni con un decimale", () => {
    const usd = boardResponse(entries, parseFilters(new URLSearchParams("")), ctx(), { offset: 0, limit: 10 }, "en").items[0];
    assert.equal(usd.steam.price, 82_275);
    assert.deepEqual(usd.steam.change, { "24h": 2.8, "7d": null, "30d": -8.6 });
    const eur = boardResponse(entries, parseFilters(new URLSearchParams("")), ctx({ currency: "EUR" }), { offset: 0, limit: 10 }, "en").items[0];
    assert.equal(eur.steam.price, 65_820);
    assert.equal(apiMoney(100, "EUR", null), null);
    assert.equal(apiMoney(null, "USD", 1.1), null);
  });

  test("filtri e pagine come il tabellone", () => {
    const filtered = boardResponse(entries, parseFilters(new URLSearchParams("legendary=1&source=steam")), ctx({ choice: "steam" }), { offset: 0, limit: 10 }, "en");
    assert.equal(filtered.total, 1);
    assert.equal(filtered.query, "legendary=1&source=steam");
    const page = boardResponse(entries, parseFilters(new URLSearchParams("sort=name")), ctx(), { offset: 1, limit: 1 }, "en");
    assert.deepEqual([page.total, page.count, page.offset, page.limit, page.items[0].title], [2, 1, 1, 1, "Mulan"]);
    assert.equal(boardResponse(entries, parseFilters(new URLSearchParams("")), ctx(), { offset: 0, limit: 99_999 }, "en").limit, API_LIMIT_MAX);
    assert.equal(intParam("25", 200), 25);
    assert.equal(intParam("-1", 200), 200);
    assert.equal(intParam("abc", 200), 200);
  });

  test("fonte: senza prezzi dello Shop si usa Steam e lo si dice", () => {
    for (const choice of ["all", "shop"] as const) {
      const body = boardResponse(entries, parseFilters(new URLSearchParams(`source=${choice}`)), ctx({ choice }), { offset: 0, limit: 10 }, "en");
      assert.deepEqual(body.source, { requested: choice, used: ["steam"], fallback: true, shopEnabled: false });
    }
    const steam = boardResponse(entries, parseFilters(new URLSearchParams("source=steam")), ctx({ choice: "steam" }), { offset: 0, limit: 10 }, "en");
    assert.deepEqual(steam.source, { requested: "steam", used: ["steam"], fallback: false, shopEnabled: false });
  });

  test("con un prezzo dello Shop (fase 2) il pezzo lo porta, convertito nella valuta", () => {
    const quote: ShopQuote = { hashName: "Dracula Crimson Cup Tournament Card | Top 32_unique", card: "dracula", variant: null, name: "Dracula", priceCents: 6_000, currency: "EUR", listings: 2, inStock: true, url: "https://shop.example/dracula", at: "2026-12-09T10:00:00Z", offers: [{ grade: "10", priceCents: 6_000, listings: 2, url: "https://shop.example/dracula?grade=10" }] };
    const withShop = attachShopQuotes(entries, [quote], 1.25);
    assert.equal(shopPriceCount(withShop), 1);
    const body = boardResponse(withShop, parseFilters(new URLSearchParams("")), ctx({ shopEnabled: true, shopPrices: 1 }), { offset: 0, limit: 10 }, "en");
    assert.deepEqual(body.source.used, ["steam", "shop"]);
    assert.deepEqual(body.items[0].shop, {
      price: 7_500,
      grade: "10",
      sameGrade: true,
      listings: 2,
      inStock: true,
      url: "https://shop.example/dracula",
      at: "2026-12-09T10:00:00Z",
      offers: [{ grade: "10", price: 7_500, listings: 2, url: "https://shop.example/dracula?grade=10", steamPrice: 82_275 }],
    });
    assert.equal(body.items[0].steam.grade, "10");
    // 75 $ sullo Shop contro 822,75 $ su Steam
    assert.equal(body.items[0].best, "shop");
    assert.equal(body.items[1].shop, null);
    assert.equal(body.items[1].best, "steam");
    // in euro il prezzo dello Shop resta quello esatto
    const eur = boardResponse(withShop, parseFilters(new URLSearchParams("")), ctx({ currency: "EUR", shopEnabled: true, shopPrices: 1 }), { offset: 0, limit: 10 }, "en");
    assert.equal(eur.items[0].shop?.price, 6_000);
    // con source=steam lo Shop non c'è
    const steam = boardResponse(withShop, parseFilters(new URLSearchParams("source=steam")), ctx({ choice: "steam", shopEnabled: true, shopPrices: 1 }), { offset: 0, limit: 10 }, "en");
    assert.equal(steam.items[0].shop, null);
    assert.equal(steam.items[0].best, "steam");
    // un grado diverso: i prezzi ci sono tutti e due, il migliore no
    const other = boardResponse(attachShopQuotes([entry({ lowGrade: "8.5" })], [quote], 1.25), parseFilters(new URLSearchParams("")), ctx({ shopEnabled: true, shopPrices: 1 }), { offset: 0, limit: 10 }, "en").items[0];
    assert.equal(other.best, null);
    assert.equal(other.shop?.sameGrade, false);
    assert.equal(other.shop?.grade, "10");
    assert.equal(other.shop?.offers[0].steamPrice, null);
    assert.equal(other.steam.grade, "8.5");
  });

  test("selettore delle fonti e ordinamento con due prezzi", () => {
    // Mulan solo su Steam (10 $), Dracula su Steam (822,75 $) e sullo Shop (60 € = 75 $)
    const quote: ShopQuote = { hashName: entries[0].hash, card: null, variant: null, name: "x", priceCents: 6_000, currency: "EUR", listings: 1, inStock: true, url: "https://omnimeta.shop/card/x", at: "2026-12-09T10:00:00Z", offers: [{ grade: "10", priceCents: 6_000, listings: 1, url: "https://omnimeta.shop/card/x?grade=10" }] };
    const withShop = attachShopQuotes(entries, [quote], 1.25);
    const run = (q: string) => boardResponse(withShop, parseFilters(new URLSearchParams(q)), ctx({ choice: parseFilters(new URLSearchParams(q)).source, shopEnabled: true, shopPrices: 1 }), { offset: 0, limit: 10 }, "en");
    const shopOnly = run("source=shop");
    assert.deepEqual(shopOnly.source, { requested: "shop", used: ["shop"], fallback: false, shopEnabled: true });
    assert.deepEqual(shopOnly.items.map((i) => i.title), ["Dracula"]);
    // il migliore si sceglie fra tutti e due i prezzi anche con la sola fonte Shop: qui vince lo Shop, sotto Steam
    assert.equal(shopOnly.items[0].best, "shop");
    const dear = boardResponse(attachShopQuotes(entries, [{ ...quote, priceCents: 900_000, offers: [{ ...quote.offers[0], priceCents: 900_000 }] }], 1.25), parseFilters(new URLSearchParams("source=shop")), ctx({ choice: "shop", shopEnabled: true, shopPrices: 1 }), { offset: 0, limit: 10 }, "en");
    assert.equal(dear.items[0].best, "steam");
    assert.deepEqual(run("sort=price").items.map((i) => i.title), ["Dracula", "Mulan"]);
    assert.deepEqual(run("sort=price&source=steam").items.map((i) => i.title), ["Dracula", "Mulan"]);
    assert.deepEqual(run("sort=price&order=asc").items.map((i) => i.title), ["Mulan", "Dracula"]);
    assert.deepEqual(run("max=50").items.map((i) => i.title), ["Mulan"]);
    assert.deepEqual(run("max=80").items.map((i) => i.title), ["Dracula", "Mulan"]);
    assert.deepEqual(run("max=80&source=steam").items.map((i) => i.title), ["Mulan"]);
  });
});

describe("GET /api/market/item/<slug>", () => {
  test("forma fissa, storico nella valuta con il cambio del giorno, gemelli", () => {
    const points = [
      { t: "2026-12-07T12:00:00Z", low: 1000, high: 1200, close: 1100, listings: 3 },
      { t: "2026-12-08T12:00:00Z", low: 1250, high: 1250, close: 1250, listings: 1 },
    ];
    const fx = new Map([["2026-12-07", 1.1]]);
    const body = itemResponse(entry(), { range: "all", points, byDay: true }, fx, [entry({ slug: "dracula-gdc", title: "Dracula", tags: ["GDC 2026 · Top 8"], price: null })], ctx({ currency: "EUR" }));
    assert.deepEqual(Object.keys(body).sort(), ["byDay", "currency", "game", "history", "item", "range", "siblings", "source", "updatedAt", "usdPerEur", "version"].sort());
    assert.deepEqual(Object.keys(body.item).sort(), ENTRY_KEYS);
    // il 07/12 con il suo cambio (1,10), l'08/12 con il giorno noto prima (1,10)
    assert.deepEqual(body.history[0], { t: "2026-12-07T12:00:00Z", low: 909, high: 1091, close: 1000, listings: 3 });
    assert.equal(body.history[1].close, 1136);
    assert.deepEqual(body.siblings, [{ slug: "dracula-gdc", title: "Dracula", tags: ["GDC 2026 · Top 8"], price: null, url: "https://originsmeta.com/en/market/dracula-gdc" }]);
    // senza cambi per giorno vale l'ultimo
    assert.equal(apiPoints(points, "EUR", new Map(), 1.25)[1].close, 1000);
    assert.deepEqual(JSON.parse(JSON.stringify(body)), body);
  });
});

describe("fonti dei prezzi", () => {
  test("resolveSources", () => {
    assert.deepEqual(resolveSources("steam", 5), { used: ["steam"], fallback: false });
    assert.deepEqual(resolveSources("shop", 0), { used: ["steam"], fallback: true });
    assert.deepEqual(resolveSources("shop", 3), { used: ["shop"], fallback: false });
    assert.deepEqual(resolveSources("all", 3), { used: ["steam", "shop"], fallback: false });
  });
  test("shopQuoteFor: prima il nome di Steam, poi carta e variante", () => {
    const base = { name: "x", priceCents: 1, currency: "USD" as const, listings: 1, inStock: true, url: "u", at: "a", offers: [] };
    const byHash = { ...base, hashName: "H", card: "dracula", variant: null };
    const byCard = { ...base, hashName: null, card: "mulan", variant: "Prestige III" };
    assert.equal(shopQuoteFor([byCard, byHash], { hash: "H", card: "dracula", variant: null }), byHash);
    assert.equal(shopQuoteFor([byHash, byCard], { hash: "Z", card: "mulan", variant: "Prestige III" }), byCard);
    assert.equal(shopQuoteFor([byHash, byCard], { hash: "Z", card: "mulan", variant: null }), null);
  });
  test("l'adattatore dello Shop legge l'endpoint pubblico dello Shop, spegnibile con SHOP_PRICES_URL=off", () => {
    const shop = fs.readFileSync(new URL("./sources/shop.ts", import.meta.url), "utf8");
    assert.match(shop, /"https:\/\/omnimeta\.shop\/api\/public\/prices"/);
    assert.match(shop, /SHOP_PRICES_URL/);
    assert.match(shop, /MARKET_SOURCES\.origins\.appid/);
  });
  test("parseShopPrices: la risposta dello Shop (versione 1), voci sporche scartate", () => {
    const fixture = {
      version: 1,
      app: "4429430",
      generatedAt: "2026-12-09T10:00:00.000Z",
      count: 6,
      items: [
        { hashName: "Dracula Crimson Cup Tournament Card | Top 32_unique", price: 75_000, currency: "EUR", listings: 2, url: "https://omnimeta.shop/card/Dracula%20Crimson%20Cup", updatedAt: "2026-12-09T09:30:00.000Z" },
        { hashName: "Mulan/Fa Mulan", price: 1_200, currency: "eur", listings: 1, url: "https://omnimeta.shop/card/Mulan/Fa%20Mulan" },
        { hashName: "Dracula Crimson Cup Tournament Card | Top 32_unique", price: 1, currency: "EUR", listings: 1, url: "https://omnimeta.shop/x", updatedAt: "2026-12-09T09:00:00Z" },
        { hashName: "Cattivo", price: 12.5, currency: "EUR", listings: 1, url: "https://omnimeta.shop/x" },
        { hashName: "Link", price: 500, currency: "EUR", listings: 1, url: "javascript:alert(1)" },
        { hashName: "Sterline", price: 500, currency: "GBP", listings: 1, url: "https://omnimeta.shop/x" },
        "spazzatura",
      ],
    };
    const quotes = parseShopPrices(fixture)!;
    assert.deepEqual(quotes, [
      { hashName: "Dracula Crimson Cup Tournament Card | Top 32_unique", card: null, variant: null, name: "Dracula Crimson Cup Tournament Card | Top 32_unique", priceCents: 75_000, currency: "EUR", listings: 2, inStock: true, url: "https://omnimeta.shop/card/Dracula%20Crimson%20Cup", at: "2026-12-09T09:30:00.000Z", offers: [{ grade: "?", priceCents: 75_000, listings: 2, url: "https://omnimeta.shop/card/Dracula%20Crimson%20Cup" }] },
      { hashName: "Mulan/Fa Mulan", card: null, variant: null, name: "Mulan/Fa Mulan", priceCents: 1_200, currency: "EUR", listings: 1, inStock: true, url: "https://omnimeta.shop/card/Mulan/Fa%20Mulan", at: "2026-12-09T10:00:00.000Z", offers: [{ grade: null, priceCents: 1_200, listings: 1, url: "https://omnimeta.shop/card/Mulan/Fa%20Mulan" }] },
    ]);
    assert.deepEqual(parseShopPrices({ version: 1, items: [] }), []);
    assert.equal(parseShopPrices({ version: 2, items: [] }), null);
    assert.equal(parseShopPrices({ error: "unavailable" }), null);
    assert.equal(parseShopPrices("<html>"), null);
    assert.equal(parseShopPrices(null), null);
  });
  test("parseShopPrices: annunci per grado nella notazione del sito, dal più conveniente", () => {
    const url = "https://omnimeta.shop/card/Frog";
    const hashName = "Frog Prince | Myths & Legends | #080 | Prestige I_unique";
    const offers = [
      { grade: "10 Enhanced", price: 4_000, listings: 1, url: `${url}?grade=10+Enhanced` },
      { grade: "9.5", price: 300, listings: 2, url: `${url}?grade=9.5` },
      { grade: null, price: 500, listings: 1, url },
      { grade: "9", price: 12.5, listings: 1, url },
      { grade: "8", price: 100, listings: 1, url: "javascript:alert(1)" },
      null,
    ];
    const [q] = parseShopPrices({ version: 1, generatedAt: "2026-12-17T10:00:00Z", items: [{ hashName, price: 300, currency: "EUR", listings: 4, url, offers }] })!;
    assert.deepEqual(q.offers.map((o) => [o.grade, o.priceCents, o.listings]), [["9.5", 300, 2], ["?", 500, 1], ["10E", 4_000, 1]]);
    assert.equal(q.offers[2].url, `${url}?grade=10+Enhanced`);
    assert.equal(q.priceCents, 300);
    assert.deepEqual(["10 Enhanced", "10", "none", null, "boh", "-"].map((g) => shopGrade(g, hashName)), ["10E", "10", "-", "?", "?", "?"]);
    assert.equal(shopGrade("none", "Summer 2026 Demo | Avatar"), null);
    // la stessa carta con un altro livello è un altro pezzo: il prezzo non passa dall'una all'altra
    const [one, two] = attachShopQuotes([entry({ hash: hashName }), entry({ hash: hashName.replace("Prestige I_", "Prestige II_") })], [q], 1.25);
    assert.equal(one.shop?.offers.length, 3);
    assert.equal(two.shop, null);
  });
  test("cambio e collegamento ai pezzi per nome di Steam", () => {
    assert.equal(shopUsdCents({ priceCents: 1_000, currency: "EUR" }, 1.1), 1_100);
    assert.equal(shopUsdCents({ priceCents: 1_000, currency: "EUR" }, null), null);
    assert.equal(shopUsdCents({ priceCents: 1_000, currency: "USD" }, null), 1_000);
    const quotes = parseShopPrices({ version: 1, generatedAt: "2026-12-09T10:00:00Z", items: [{ hashName: "Dracula Crimson Cup Tournament Card | Top 32_unique", price: 60_000, currency: "EUR", listings: 3, url: "https://omnimeta.shop/card/d" }, { hashName: "Mai visto su Steam", price: 900, currency: "EUR", listings: 1, url: "https://omnimeta.shop/card/m" }] })!;
    const [d, m] = attachShopQuotes([entry(), entry({ slug: "mulan", hash: "Mulan", title: "Mulan" })], quotes, 1.25);
    assert.deepEqual(d.shop, { price: 60_000, currency: "EUR", usd: 75_000, listings: 3, url: "https://omnimeta.shop/card/d", at: "2026-12-09T10:00:00.000Z", offers: [{ grade: "?", price: 60_000, usd: 75_000, listings: 3, url: "https://omnimeta.shop/card/d" }] });
    assert.equal(m.shop, null);
    assert.equal(attachShopQuotes([entry()], [], 1.25)[0].shop, null);
  });
});

describe("testi della barra e dei filtri (marketAppLabels.ts)", () => {
  const shape = (o: unknown, path = ""): string[] =>
    o && typeof o === "object" ? Object.entries(o as Record<string, unknown>).flatMap(([k, v]) => shape(v, `${path}.${k}`)) : [`${path}=${String(o).match(/\{\w+\}/g)?.join("") ?? ""}`];
  const en = shape(marketAppLabels.en);
  test("tutte e otto le lingue, stesse chiavi e stessi segnaposto, nessun testo vuoto", () => {
    assert.deepEqual(Object.keys(marketAppLabels).sort(), ["de", "en", "es", "fr", "it", "pt", "ru", "zh-cn"]);
    for (const [lang, labels] of Object.entries(marketAppLabels)) {
      assert.deepEqual(shape(labels), en, lang);
      const strings = shape(labels).length;
      assert.ok(strings > 50, lang);
      const walk = (o: unknown): void => {
        if (typeof o === "string") assert.ok(o.trim().length > 0, `${lang}: testo vuoto`);
        else if (o && typeof o === "object") Object.values(o).forEach(walk);
      };
      walk(labels);
    }
  });
  test("francese: spazio insecabile prima di : ; ? !", () => {
    const walk = (o: unknown): void => {
      if (typeof o === "string") assert.doesNotMatch(o, /[^  ][:;?!](\s|$)/, o);
      else if (o && typeof o === "object") Object.values(o).forEach(walk);
    };
    walk(marketAppLabels.fr);
  });
});

describe("rotte e test al loro posto", () => {
  test("le due rotte dell'API esistono e il package le testa", () => {
    for (const p of ["../../app/api/market/board/route.ts", "../../app/api/market/item/[slug]/route.ts"]) assert.ok(fs.existsSync(new URL(p, import.meta.url)), p);
    const pkg = JSON.parse(fs.readFileSync(new URL("../../../package.json", import.meta.url), "utf8"));
    for (const t of ["src/lib/market/filters.test.ts", "src/lib/market/api.test.ts"]) assert.ok(pkg.scripts.test.includes(t), t);
  });
  test("documentazione dell'API", () => {
    const doc = fs.readFileSync(new URL("../../../docs/market-api.md", import.meta.url), "utf8");
    for (const s of ["/api/market/board", "/api/market/item/", "version", "source", "fallback"]) assert.ok(doc.includes(s), s);
  });
});
