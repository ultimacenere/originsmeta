/**
 * Il lettore veloce degli annunci (17/12/2026), con uno Steam e un database finti. `node --test src/lib/market/watch.test.ts`.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { MARKET_SOURCES } from "./market.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { WATCH_EVERY_MS, WATCH_MAX_READS, WATCH_WARM_READS, watchMarket, watchRows, watchRunRequest, watchUrl } from "./watch.ts";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const source = MARKET_SOURCES.origins;

/** Un minuto finto: il tempo passa solo con le pause. */
function world(opts: { status: (n: number) => number }) {
  let clock = 0;
  let calls = 0;
  const rpcs: string[] = [];
  let delivered = 0;
  return {
    stats: () => ({ calls, rpcs, delivered }),
    run: () =>
      watchMarket({
        source,
        fetch: async () => {
          const status = opts.status(calls++);
          return new Response(status === 200 ? "{}" : "", { status });
        },
        rpc: async (name: string) => {
          rpcs.push(name);
          return [];
        },
        deliver: async () => void delivered++,
        sleep: async (ms: number) => void (clock += ms),
        now: () => clock,
        log: () => {},
      }),
  };
}

describe("lettore veloce degli annunci", () => {
  test("una richiesta sola per tutte le carte", () => {
    const search = JSON.parse(new URL(watchUrl(source)).searchParams.get("qp")!)[0];
    assert.deepEqual([search.appid, search.count, search.strQuery], [4429430, 100, "unique"]);
  });

  test("una risposta vuota o rotta non vale come sguardo", () => {
    assert.equal(watchRows(null), null);
    assert.equal(watchRows({}), null);
  });

  test("al primo 429 si ferma e lo scrive nel database", async () => {
    const w = world({ status: () => 429 });
    const r = await w.run();
    assert.equal(r.blocked, true);
    assert.deepEqual([w.stats().calls, w.stats().rpcs], [1, ["market_watch_blocked"]]);
  });

  test("con Steam fuori uso fa due sguardi e basta, senza toccare il database", async () => {
    const w = world({ status: () => 503 });
    const r = await w.run();
    assert.deepEqual([r.looks, r.reads, w.stats().calls, w.stats().rpcs.length], [2, 0, 2, 0]);
    // gli annunci del giro normale partono lo stesso
    assert.equal(w.stats().delivered, 1);
  });

  test("una carta cresciuta: si leggono tutte le pagine, l'annuncio parte subito e la lettura intera si salva", async () => {
    const HASH = "Aladdin | Prestige I_unique";
    const offers = Array.from({ length: 25 }, (_, i) => ({ listingid: String(1000 + i), eCurrency: 1, unPrice: 100 + i, unFee: 15, description: { descriptions: [{ value: `<span title="grade">grade: Grade ${i === 22 ? "1" : "9"}</span>` }] } }));
    let clock = 0;
    let busy = true;
    const rpcs: { name: string; args: Record<string, unknown> }[] = [];
    const deliveredAt: number[] = [];
    let looks = 0;
    const r = await watchMarket({
      source,
      fetch: async (url: string) => {
        const u = new URL(url);
        if (u.searchParams.get("q") === "Search") return Response.json({ data: { total_count: 1, results: [{ strHash: HASH, cSellOrders: 25, strMinSellSubtotal: "$1.15", asset_description: { market_name: "Aladdin" } }] } });
        busy = !busy; // una risposta su due è "occupato"
        if (!busy) return Response.json({ data: { eResult: 10 } });
        const start = JSON.parse(u.searchParams.get("qp")!)[0].start;
        return Response.json({ data: { eResult: 1, total_count: 25, more: start + 20 < 25, listings: offers.slice(start, start + 20) } });
      },
      rpc: async (name: string, args: Record<string, unknown>) => {
        rpcs.push({ name, args });
        if (name === "market_watch_diff") return looks++ ? [] : [{ hash_name: HASH, warm: false }];
        if (name === "market_watch_page") return (args.p_offers as [string, string, number][]).filter((o) => o[1] === "1").length;
        return name === "market_watch_done" ? true : 1;
      },
      deliver: async () => void deliveredAt.push(rpcs.length),
      sleep: async (ms: number) => void (clock += ms),
      now: () => clock,
      log: () => {},
    });
    assert.deepEqual([r.looks, r.grown, r.reads, r.found, r.blocked], [2, 1, 4, 1, false]);
    const item = (rpcs.find((x) => x.name === "market_ingest_offers")!.args.p_items as { complete: boolean; total: number; offers: unknown[] }[])[0];
    assert.deepEqual([item.complete, item.total, item.offers.length], [true, 25, 25]);
    // diff, pagina 1, pagina 2 → messaggio, e solo dopo il salvataggio
    assert.deepEqual(rpcs.map((x) => x.name).slice(0, 5), ["market_watch_diff", "market_watch_page", "market_watch_page", "market_ingest_offers", "market_watch_done"]);
    assert.deepEqual(deliveredAt, [0, 3]);
  });

  test("le richieste stanno sotto quelle di una pagina guardata a mano", () => {
    assert.ok(3_600_000 / WATCH_EVERY_MS <= 120);
    assert.ok(WATCH_MAX_READS <= 24 && WATCH_WARM_READS < WATCH_MAX_READS);
  });

  test("il cron parte ogni minuto e la funzione non ha segreti", () => {
    const crons = JSON.parse(read("../../../vercel.json")).crons as { path: string; schedule: string }[];
    assert.equal(crons.find((c) => c.path === "/api/cron/market-watch")?.schedule, "* * * * *");
    const fn = read("../../../supabase/functions/market-watch/index.ts");
    const env = read("../supabase/env.ts");
    assert.ok(fn.includes(env.match(/https:\/\/[a-z0-9]+\.supabase\.co/)![0]));
    assert.ok(fn.includes(env.match(/sb_publishable_[A-Za-z0-9_-]+/)![0]));
    assert.ok(!/sb_secret_|service_role|CRON_SECRET\s*=/.test(fn));
    const { url, init } = watchRunRequest("https://x.supabase.co", "sb_publishable_x", "s".repeat(40));
    assert.ok(!url.includes("sss") && !init.headers.authorization.includes("sss") && init.headers["x-cron-key"] === "s".repeat(40));
  });
});
