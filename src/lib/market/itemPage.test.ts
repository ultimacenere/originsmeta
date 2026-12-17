/**
 * La pagina di un oggetto di Steam e il giro che la usa (17/12/2026): `node --test src/lib/market/itemPage.test.ts`. Niente rete:
 * Steam e il database rispondono da qui, le pause non si aspettano.
 */
import { afterEach, describe, mock, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { MARKET_SOURCES, itemPageUrl, parseItemPage } from "./market.ts";
import { collectMarket } from "../../../scripts/market-collect.mjs";

const listing = (id: string, cents: number) => ({ listingid: id, unPrice: cents, unFee: 0, eCurrency: 3, description: { descriptions: [{ value: '<div title="grade">grade: Grade 8 </div>' }] } });
const offers = (ids: string[], total: number, more: boolean) => ({ eResult: 1, more, total_count: total, listings: ids.map((id, i) => listing(id, 10 + i)) });
const html = (hash: string, listings: unknown) => {
  const queries = [
    { queryKey: ["market", "pricehistory", 4429430, hash], state: { data: { ecurrency: 3, prices: [{ time: 1796781600, price_median: 1.5, purchases: 2 }] } } },
    { queryKey: ["market", "orderbook", 4429430, hash], state: { data: { eCurrency: 3, cBuyOrders: 4, cSellOrders: 3, rgCompactBuyOrders: [23, 4], rgCompactSellOrders: [26, 3] } } },
    ...(listings ? [{ queryKey: ["market_item_search", { appid: 4429430, strItemName: hash }], state: { data: { pages: [listings] } } }] : []),
  ];
  return `<html><script type="application/json" id="valve-ssr-data" nonce="x">${JSON.stringify({ renderContext: { queryData: JSON.stringify({ queries }) } })}</script><p>resto</p></html>`;
};

describe("pagina di un oggetto", () => {
  test("indirizzo con il nome di Steam", () => assert.equal(itemPageUrl(MARKET_SOURCES.origins, "A & B | #1_unique"), "https://steamcommunity.com/market/listings/4429430/A%20%26%20B%20%7C%20%231_unique"));
  test("vendite, ordini e prime offerte insieme", () => {
    const p = parseItemPage(html("A_unique", offers(["1", "2"], 63, true)), "A_unique");
    assert.deepEqual(p.sales, { currency: "EUR", sales: [[1796781600, 150, 2]] });
    assert.deepEqual([p.book?.sells, p.book?.sell_orders], [[[26, 3]], 3]);
    assert.deepEqual([p.listings?.total, p.listings?.more, p.listings?.rows.map((r: { id: string; grade: string | null }) => [r.id, r.grade])], [63, true, [["1", "8"], ["2", "8"]]]);
  });
  test("Steam occupato: mancano solo le offerte; un'altra pagina: niente", () => {
    const p = parseItemPage(html("A_unique", null), "A_unique");
    assert.ok(p.sales && p.book && p.listings === null);
    for (const bad of [null, "", "<html>Errore</html>", html("B_unique", offers(["1"], 1, false)), '<script id="valve-ssr-data">{rotto</script>']) assert.deepEqual(parseItemPage(bad, "A_unique"), { sales: null, book: null, listings: null });
  });
});

type Saved = { hash: string; offers: string[] | null; complete: boolean; total: number };
/** Un giro delle sole offerte: `steam` risponde a ogni indirizzo, torna cosa è stato chiesto e salvato. */
async function grades(queue: { hash_name: string; listings: number; quick: boolean }[], steam: (hash: string, start: number | null) => unknown, gradeRequests = 16) {
  const asked: string[] = [];
  const offersSaved: Saved[] = [];
  const depthSaved: string[] = [];
  mock.method(globalThis, "setTimeout", (f: () => void) => (queueMicrotask(f), 0));
  mock.method(console, "log", () => {});
  mock.method(console, "warn", () => {});
  mock.method(globalThis, "fetch", async (input: string, init?: { body?: string }) => {
    const url = new URL(input);
    if (url.host === "db.test") {
      const body = JSON.parse(init?.body ?? "{}");
      if (url.pathname.endsWith("market_offers_queue")) return Response.json(queue);
      const item = body.p_items[0];
      if (url.pathname.endsWith("market_ingest_depth")) depthSaved.push(item.hash_name);
      else offersSaved.push({ hash: item.hash_name, offers: item.offers?.map((o: string[]) => o[0]) ?? null, complete: item.complete, total: item.total });
      return Response.json(1);
    }
    if (url.host !== "steamcommunity.com") return new Response("", { status: 500 });
    const page = url.pathname.startsWith("/market/listings/");
    const qp = page ? null : JSON.parse(url.searchParams.get("qp")!)[0];
    const hash = page ? decodeURIComponent(url.pathname.split("/").at(-1)!) : qp.strItemName;
    asked.push(`${hash}${page ? "" : `@${qp.start}`}`);
    const answer = steam(hash, page ? null : qp.start);
    if (answer === 429) return new Response("", { status: 429 });
    return page ? new Response(typeof answer === "string" ? answer : html(hash, answer)) : Response.json({ data: answer ?? { eResult: 10 } });
  });
  await collectMarket({ secret: "s".repeat(40), supabaseUrl: "https://db.test", supabaseKey: "k", cardRefs: [], budgetMs: 60_000, parts: ["grades"], gradeRequests });
  return { asked, offersSaved, depthSaved };
}

describe("giro delle offerte", () => {
  afterEach(() => mock.restoreAll());
  const card = (hash_name: string, listings = 2, quick = false) => ({ hash_name, listings, quick });

  test("una richiesta per le carte corte, le altre pagine solo dove servono", async () => {
    const r = await grades([card("A_unique"), card("B_unique", 23), card("C_unique", 50, true)], (hash, start) =>
      hash === "A_unique" ? offers(["1", "2"], 2, false) : start === null ? offers(["3", "4"], 23, true) : offers(["5"], 23, false));
    assert.deepEqual(r.asked, ["A_unique", "B_unique", "B_unique@2", "C_unique"]);
    assert.deepEqual(r.offersSaved.map((s) => [s.hash, s.offers, s.complete]), [["A_unique", ["1", "2"], true], ["B_unique", ["3", "5", "4"], true], ["C_unique", ["3", "4"], false]]);
    assert.deepEqual(r.depthSaved, ["A_unique", "B_unique", "C_unique"]);
  });
  test("carta occupata: si passa alla prossima e ci si torna a fine giro", async () => {
    let first = true;
    const r = await grades([card("A_unique"), card("B_unique")], (hash) => (hash === "A_unique" && first ? ((first = false), null) : offers(["1"], 1, false)));
    assert.deepEqual(r.asked, ["A_unique", "B_unique", "A_unique@0"]);
    assert.deepEqual(r.offersSaved.map((s) => s.hash), ["B_unique", "A_unique"]);
  });
  test("sempre occupata: al massimo quattro richieste, segnata come provata", async () => {
    const r = await grades([card("A_unique")], () => null);
    assert.deepEqual(r.asked, ["A_unique", "A_unique@0", "A_unique@0", "A_unique@0"]);
    assert.deepEqual(r.offersSaved, [{ hash: "A_unique", offers: null, complete: false, total: 0 }]);
  });
  test("mai più richieste del tetto, e 429 ferma tutto", async () => {
    assert.equal((await grades(Array.from({ length: 9 }, (_, i) => card(`C${i}_unique`)), () => null, 5)).asked.length, 5);
    mock.restoreAll();
    const r = await grades([card("A_unique"), card("B_unique")], () => 429);
    assert.deepEqual([r.asked, r.offersSaved], [["A_unique"], []]);
  });
  test("se Steam cambia la pagina si torna alle richieste separate", async () => {
    const r = await grades([card("A_unique"), card("B_unique")], (hash, start) => (start === null ? "<html>nuova</html>" : offers(["1"], 1, false)));
    assert.deepEqual(r.asked, ["A_unique", "B_unique@0", "A_unique@0"]);
    assert.deepEqual(r.offersSaved.map((s) => s.hash), ["B_unique", "A_unique"]);
  });
});

test("il database abbina gli annunci uno a uno anche quando si muove il cambio di Steam", () => {
  const sql = readFileSync(new URL("../../../supabase/schema.sql", import.meta.url), "utf8");
  const block = sql.indexOf("-- ===== 17/12/2026: CAMBIO DI STEAM =====");
  // l'ultima definizione è quella che vale
  assert.ok(block > 0 && sql.lastIndexOf("create or replace function public.market_depth_seen()") > block);
  assert.ok(sql.slice(block).includes("America/New_York"));
});
