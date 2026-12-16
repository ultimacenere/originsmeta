/**
 * Le risposte sbagliate di Steam non tolgono prezzi (16/12/2026): regole pure e giro intero del raccoglitore con Steam e
 * database finti. `node --test src/lib/market/sweep.test.ts`.
 */
import { describe, test, mock, afterEach } from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { shrunkAnswer, sweepTrusted } from "./market.ts";
import { collectMarket } from "../../../scripts/market-collect.mjs";

const NOW = Date.parse("2026-12-16T00:18:00Z");
const state = { total: 139, sweep_started_at: "2026-12-16T00:08:00Z", last_sweep_at: "2026-12-16T00:08:30Z" };

describe("quando una risposta è credibile", () => {
  test("mercato dimezzato in una volta", () => {
    assert.equal(shrunkAnswer({ total: 60 }, state, NOW), true);
    assert.equal(shrunkAnswer({ total: 135 }, state, NOW), false, "qualche pezzo venduto è normale");
    assert.equal(shrunkAnswer({ total: 60 }, { ...state, last_sweep_at: "2026-12-15T12:00:00Z" }, NOW), false, "dopo ore lo si accetta");
    assert.equal(shrunkAnswer({ total: 12 }, null, NOW), false, "prima lettura");
  });
  test("fine giro: pochi pezzi mancanti sì, uno su tre no", () => {
    const item = (n: number, seen: string) => ({ hash_name: `p${n}`, last_seen: seen });
    const priced = (missing: number) => Array.from({ length: 100 }, (_, i) => item(i, i < missing ? "2026-12-16T00:05:00Z" : "2026-12-16T00:08:10Z"));
    assert.equal(sweepTrusted(priced(5), [], 90, state, NOW), true);
    assert.equal(sweepTrusted(priced(35), [], 90, state, NOW), false);
    assert.equal(sweepTrusted(priced(35), Array.from({ length: 30 }, (_, i) => `p${i}`), 90, state, NOW), true, "quelli dell'ultima pagina non mancano");
    assert.equal(sweepTrusted(priced(0), ["p1"], 0, state, NOW), false, "un giro di una pagina sola conta solo quella");
  });
});

/** Steam con 40 pezzi e un database che fa quello che fa market_ingest; `broken(start, n)` cambia la risposta numero n a quella pagina. */
function world(broken: (start: number, n: number) => { total: number; names: string[] } | null) {
  const names = Array.from({ length: 40 }, (_, i) => `Piece ${String(i).padStart(2, "0")}`);
  const t0 = Date.now() - 600_000;
  const items = new Map(names.map((n) => [n, { price: 100, seen: t0 }]));
  const src = { cursor_start: 0, total: 40, sweep_started_at: null as string | null, last_sweep_at: new Date(t0).toISOString() as string | null };
  const asked = new Map<number, number>();
  let clock = Date.now();
  const json = (v: unknown) => new Response(JSON.stringify(v), { status: 200 });
  const fetchFake = async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    if (url.includes("ecb.europa.eu")) return new Response("", { status: 503 });
    if (url.includes("market_sources")) return json(url.includes("standin") ? [] : [{ ...src }]);
    if (url.includes("market_items")) return json([...items].filter(([, v]) => v.price !== null).map(([hash_name, v]) => ({ hash_name, last_seen: new Date(v.seen).toISOString() })));
    if (url.includes("rpc/market_ingest")) {
      const b = JSON.parse(String(init?.body));
      if (b.p_source !== "origins") return json(0);
      clock += 1000;
      if (src.cursor_start === 0 || !src.sweep_started_at) src.sweep_started_at = new Date(clock).toISOString();
      for (const r of b.p_items) items.set(r.hash_name, { price: r.price, seen: clock });
      src.total = b.p_total;
      if (b.p_done) {
        for (const v of items.values()) if (v.seen < Date.parse(src.sweep_started_at)) (v as { price: number | null }).price = null;
        Object.assign(src, { cursor_start: 0, sweep_started_at: null, last_sweep_at: new Date(clock).toISOString() });
      } else src.cursor_start = b.p_next;
      return json(b.p_items.length);
    }
    // Steam: la controfigura limita subito, così il giro è solo di Origins
    if (!decodeURIComponent(url).includes("4429430")) return new Response("", { status: 429 });
    const start = JSON.parse(new URL(url).searchParams.get("qp")!)[0].start as number;
    const n = (asked.get(start) ?? 0) + 1;
    asked.set(start, n);
    const page = broken(start, n) ?? { total: 40, names: names.slice(start, start + 10) };
    return json({ data: { total_count: page.total, results: page.names.map((h) => ({ strHash: h, cSellOrders: 3, strMinSellSubtotal: "$1.50", eCurrency: 1, asset_description: { market_hash_name: h, name: h } })) } });
  };
  mock.method(globalThis, "fetch", fetchFake);
  // le pause del raccoglitore, senza aspettarle
  mock.method(globalThis, "setTimeout", (fn: () => void) => void queueMicrotask(fn));
  for (const m of ["log", "warn", "error"] as const) mock.method(console, m, () => {});
  const prices = () => [...items.values()].filter((v) => v.price !== null).length;
  const run = () => collectMarket({ secret: "s".repeat(40), supabaseUrl: "https://db.test", supabaseKey: "k", cardRefs: [], budgetMs: 300_000, parts: ["prices"] });
  return { run, prices, src, asked };
}

describe("il raccoglitore con Steam che sbaglia", () => {
  afterEach(() => mock.restoreAll());

  test("giro normale: tutte le pagine, tutti i prezzi", async () => {
    const w = world(() => null);
    await w.run();
    assert.deepEqual([...w.asked.keys()], [0, 10, 20, 30]);
    assert.equal(w.prices(), 40);
    assert.equal(w.src.cursor_start, 0);
  });
  test("«0 pezzi» una volta sola: la richiede e finisce il giro", async () => {
    const w = world((start, n) => (start === 20 && n === 1 ? { total: 0, names: [] } : null));
    await w.run();
    assert.equal(w.asked.get(20), 2);
    assert.equal(w.prices(), 40);
    assert.equal(w.src.cursor_start, 0);
  });
  test("«0 pezzi» che non passa: nessun prezzo tolto, il giro dopo riprende da lì", async () => {
    let down = true;
    const w = world((start) => (down && start === 20 ? { total: 0, names: [] } : null));
    await w.run();
    assert.equal(w.prices(), 40);
    assert.equal(w.src.cursor_start, 20);
    assert.equal(w.src.total, 40);
    down = false;
    await w.run();
    assert.equal(w.prices(), 40);
    assert.equal(w.src.cursor_start, 0);
  });
  test("giro con molti meno pezzi: i prezzi degli altri restano", async () => {
    const w = world((start) => (start === 0 ? { total: 40, names: ["Piece 00"] } : { total: 40, names: [] }));
    await w.run();
    assert.equal(w.prices(), 40);
  });
  test("pochi pezzi venduti davvero: quelli perdono il prezzo", async () => {
    const w = world((start) => (start === 30 ? { total: 38, names: ["Piece 30", "Piece 31", "Piece 32", "Piece 33", "Piece 34", "Piece 35", "Piece 36", "Piece 37"] } : null));
    await w.run();
    assert.equal(w.prices(), 38);
    assert.equal(w.src.cursor_start, 0);
  });
});
