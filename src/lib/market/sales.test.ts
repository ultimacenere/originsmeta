/**
 * Vendite e ordini di acquisto del Mercato (13/12/2026): `node --test src/lib/market/sales.test.ts` (in `npm test`).
 * Risposte di Steam nella forma vera letta il 13/12/2026, righe del database, riepilogo, barre del grafico, testi nelle otto
 * lingue e tetti dell'SQL uguali al codice.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, test } from "node:test";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { DEPTH_GAP_MS, DEPTH_REQUESTS_PER_RUN, DEPTH_SALES_MAX, MARKET_SOURCES, PRICE_MAX, bookUrl, parseBook, parseSales, salesUrl } from "./market.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { bookSide, depthRows, marketSummary, parseOverview, pointsFromRows, salesBars, soldSince, valueIn } from "./sales.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { marketSalesLabels } from "../marketSalesLabels.ts";

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const NOW = Date.parse("2026-12-13T15:20:00Z");

describe("risposte di Steam", () => {
  test("indirizzi: appid e nome dell'oggetto in qp", () => {
    const qp = (u: string) => JSON.parse(new URL(u).searchParams.get("qp")!);
    assert.deepEqual(qp(salesUrl(MARKET_SOURCES.origins, 'Death "Not Today" | Emote')), [4429430, 'Death "Not Today" | Emote']);
    assert.deepEqual(qp(bookUrl(MARKET_SOURCES.origins, "A & B")), [4429430, "A & B"]);
  });
  test("vendite: prezzi in unità intere diventano centesimi, righe sporche fuori, valuta sconosciuta = null", () => {
    const prices = [
      { time: 1797159600, price_median: 4.7686, purchases: 1 },
      { time: 1796500800, price_median: 12, purchases: 3 },
      { time: 1796500800, price_median: "x", purchases: 3 },
      { time: 1796500800, price_median: 1, purchases: 0 },
    ];
    assert.deepEqual(parseSales({ data: { ecurrency: 3, prices } }), { currency: "EUR", sales: [[1796500800, 1200, 3], [1797159600, 476.86, 1]] });
    assert.deepEqual(parseSales({ data: { ecurrency: 1, prices: [] } }), { currency: "USD", sales: [] });
    for (const bad of [null, {}, { data: {} }, { data: { ecurrency: 2, prices: [] } }, { eResult: 10 }]) assert.equal(parseSales(bad), null);
  });
  test("libro: coppie prezzo-pezzi in centesimi, dal prezzo migliore", () => {
    const json = { data: { success: true, data: { amtMaxBuyOrder: 31, eCurrency: 3, cBuyOrders: 10, cSellOrders: 5, rgCompactBuyOrders: [3, 6, 31, 1, 10, 3], rgCompactSellOrders: [318, 1, 315, 2, 464, 1, 9] } } };
    assert.deepEqual(parseBook(json), { currency: "EUR", buys: [[31, 1], [10, 3], [3, 6]], sells: [[315, 2], [318, 1], [464, 1]], buy_orders: 10, sell_orders: 5 });
    for (const bad of [null, {}, { data: { success: false } }, { data: { data: { eCurrency: 3 } } }, { data: { data: { eCurrency: 18, rgCompactBuyOrders: [], rgCompactSellOrders: [] } } }]) assert.equal(parseBook(bad), null);
  });
  test("ritmo: il giro sta nei 240 secondi del PC e ogni pezzo si rilegge entro tre ore", () => {
    assert.ok(DEPTH_REQUESTS_PER_RUN * DEPTH_GAP_MS < 215_000);
    assert.ok((150 / DEPTH_REQUESTS_PER_RUN) * 10 <= 100);
  });
});

describe("numeri delle pagine", () => {
  const row = (hash: string, x = {}) => ({ hash_name: hash, buy_price: 10, buy_orders: 2, sell_value: 500, buy_value: 20, sold_24h: 3, value_24h: 900, sold_7d: 9, value_7d: 2700, last_sale_price: 300, last_sale_at: "2026-12-13T11:00:00Z", book_at: "2026-12-13T12:00:00Z", sales_at: "2026-12-13T12:00:00Z", ...x });
  test("riepilogo: totali solo a giro quasi completo", () => {
    const items = [{ hash_name: "a", listings: 4 }, { hash_name: "b", listings: 1 }, { hash_name: "c", listings: 0 }];
    assert.deepEqual(marketSummary(depthRows([row("a"), row("b")]), items), { sold24: 6, value24: 1800, listings: 5, sellValue: 1000, wanted: 4, buyValue: 40 });
    assert.equal(marketSummary(depthRows([row("a")]), items), null);
    assert.equal(marketSummary(depthRows([row("a"), row("b", { sales_at: null })]), items), null);
    assert.equal(marketSummary([], []), null);
  });
  test("righe del database: numeri come testo, righe sporche fuori", () => {
    assert.equal(depthRows([row("a", { sold_24h: "7" }), null, { hash_name: 3 }])[0].sold24, 7);
    assert.equal(depthRows("x").length, 0);
  });
  test("panoramica: forma fissa, se no null", () => {
    const o = parseOverview({ hours: [[1797159600, 2, "800"]], days: [["2026-12-13", 2, 800]], latest: [["a", 1797159600, 400, 2]] });
    assert.deepEqual(o, { hours: [{ t: 1797159600000, n: 2, v: 800 }], days: [{ t: Date.parse("2026-12-13"), n: 2, v: 800 }], latest: [{ hash: "a", t: 1797159600000, price: 400, n: 2 }] });
    assert.equal(parseOverview({ hours: [] }), null);
    assert.equal(parseOverview(null), null);
  });
  test("vendite di un pezzo: giorni UTC e mediana pesata sui pezzi", () => {
    const p = pointsFromRows([
      { hour: "2026-12-13T01:00:00+00:00", price: 300, sold: 1 },
      { hour: "2026-12-12T23:00:00+00:00", price: 100, sold: 5 },
      { hour: "2026-12-12T01:00:00+00:00", price: 900, sold: 1 },
      { hour: "boh", price: 1, sold: 1 },
    ]);
    assert.deepEqual(p.days, [{ t: Date.parse("2026-12-12"), n: 6, v: 1400 }, { t: Date.parse("2026-12-13"), n: 1, v: 300 }]);
    assert.deepEqual(soldSince(p.lines, NOW - 7 * DAY), { n: 7, median: 100 });
    assert.deepEqual(soldSince(p.lines, NOW), { n: 0, median: null });
  });
  test("barre: 24 ore, 7 e 30 giorni sempre piene; settimane oltre 120 giorni; nessuna vendita persa", () => {
    const hours = [{ t: Date.parse("2026-12-13T15:00:00Z"), n: 1, v: 10 }, { t: Date.parse("2026-12-12T15:00:00Z"), n: 9, v: 90 }];
    const h = salesBars("24h", hours, [], NOW);
    assert.equal(h.bars.length, 24);
    assert.equal(h.bars.reduce((s, b) => s + b.n, 0), 1);
    const days = Array.from({ length: 200 }, (_, i) => ({ t: Date.parse("2026-12-13") - i * DAY, n: 1, v: 5 }));
    assert.equal(salesBars("7d", [], days, NOW).bars.length, 7);
    assert.equal(salesBars("30d", [], days, NOW).bars.length, 30);
    const all = salesBars("all", [], days, NOW);
    assert.equal(all.step, "week");
    assert.equal(all.bars.reduce((s, b) => s + b.n, 0), 200);
    assert.equal(salesBars("all", [], days.slice(0, 13), NOW).bars.length, 13);
  });
  test("incasso in euro con il cambio del giorno della vendita", () => {
    const fx = new Map([["2026-12-01", 1.25], ["2026-12-10", 1]]);
    assert.equal(valueIn({ t: Date.parse("2026-12-05"), v: 125 }, "EUR", fx, 1), 100);
    assert.equal(valueIn({ t: Date.parse("2026-12-05"), v: 125 }, "USD", fx, 1), 125);
  });
  test("libro: righe migliori, prezzi uguali uniti, il resto contato", () => {
    assert.deepEqual(bookSide([[10, 1], [10, 2], [9, 1], [8, 4]], 12, 2), { rows: [[10, 3], [9, 1]], more: 8 });
    assert.deepEqual(bookSide(null, 0), { rows: [], more: 0 });
  });
});

describe("testi nelle otto lingue", () => {
  const keys = (o: unknown, p = ""): string[] => (o && typeof o === "object" ? Object.entries(o).flatMap(([k, v]) => (typeof v === "string" ? [`${p}${k}`] : keys(v, `${p}${k}.`))) : []);
  const get = (o: unknown, path: string) => path.split(".").reduce<unknown>((x, k) => (x as Record<string, unknown>)[k], o) as string;
  const ph = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
  test("ci sono tutte", () => assert.deepEqual(Object.keys(marketSalesLabels).sort(), ["de", "en", "es", "fr", "it", "pt", "ru", "zh-cn"]));
  for (const [locale, l] of Object.entries(marketSalesLabels)) {
    test(`${locale}: chiavi, segnaposto, misure per Google`, () => {
      assert.deepEqual(keys(l), keys(marketSalesLabels.en));
      for (const k of keys(l)) assert.equal(ph(get(l, k)), ph(get(marketSalesLabels.en, k)), k);
      assert.ok(l.meta.title.includes("Origins TCG") && l.meta.title.length <= 60, `${l.meta.title.length}`);
      assert.ok(l.meta.description.length >= 120 && l.meta.description.length <= 158, `${l.meta.description.length}: ${l.meta.description}`);
    });
  }
  test("francese: spazio insecabile prima di : ; ? !", () => {
    const all = JSON.stringify(Object.fromEntries(keys(marketSalesLabels.fr).map((k) => [k, 0]))) && keys(marketSalesLabels.fr).map((k) => get(marketSalesLabels.fr, k)).join("\n");
    assert.doesNotMatch(all, / [:;?!]/);
    assert.doesNotMatch(all, /[A-Za-zÀ-ÿ)][:;?!]/);
  });
});

describe("blocco VENDITE E ORDINI di schema.sql", () => {
  const sql = fs.readFileSync(new URL("../../../supabase/schema.sql", import.meta.url), "utf8");
  const title = "-- ===== 13/12/2026: VENDITE E ORDINI DEL MERCATO =====";
  const start = sql.indexOf(title);
  const next = sql.indexOf("-- ===== ", start + 10);
  const block = sql.slice(start, next > 0 ? next : undefined);
  test("una volta sola, dopo MERCATO, con i tetti del codice", () => {
    assert.equal(sql.split(title).length, 2);
    assert.ok(start > sql.indexOf("-- ===== 17/10/2026: MERCATO ====="));
    assert.match(block, new RegExp(`price between 0 and ${PRICE_MAX}`));
    assert.match(block, new RegExp(`jsonb_array_length\\(v_it -> 'sales'\\) <= ${DEPTH_SALES_MAX}`));
  });
  test("scrive solo market_ingest_depth con il segreto; tutti leggono, nessuno scrive", () => {
    assert.match(block, /if not public\.notify_key_ok\(p_key\) then raise exception 'forbidden'/);
    assert.match(block, /revoke all on public\.market_sales, public\.market_depth, public\.market_orders_daily from anon, authenticated;/);
    assert.doesNotMatch(block, /grant (insert|update|delete|all)/i);
    assert.equal(block.split("security definer").length, 2);
    for (const t of ["market_sales", "market_depth", "market_orders_daily"]) assert.match(block, new RegExp(`alter table public\\.${t} enable row level security`));
  });
});
