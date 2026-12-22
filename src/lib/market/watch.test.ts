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
        known: async () => null,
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

  /** Una carta con 25 offerte da 1,15 $ in su; la 23ª è di grado 1 e in euro. `known`: quante ne conosciamo già, in dollari. */
  const HASH = "Aladdin | Prestige I_unique";
  const copy = (i: number, currency: number, amount: number) => ({ listingid: String(1000 + i), eCurrency: currency, unPrice: amount - 15, unFee: 15, description: { market_hash_name: HASH, descriptions: [{ value: `<span title="grade">grade: Grade ${i === 22 ? "1" : "9"}</span>` }] } });
  async function grown({ known, listings = 25, warm = false }: { known: [string, string, number][]; listings?: number; warm?: boolean }) {
    const copies = Array.from({ length: 25 }, (_, i) => (i === 22 || i === 3 ? copy(i, 3, 100 + i * 10) : copy(i, 1, 115 + i)));
    const dollars = copies.map((c, i) => (c.eCurrency === 3 ? copy(i, 1, Math.round((c.unPrice + c.unFee) * 1.5)) : c));
    let clock = 0;
    // una carta da conoscere, se è occupata, aspetta lo sguardo dopo: qui risponde subito
    let busy = !warm;
    let looks = 0;
    const asked: string[] = [];
    const rpcs: { name: string; args: Record<string, unknown> }[] = [];
    const deliveredAt: number[] = [];
    const r = await watchMarket({
      source,
      fetch: async (url: string) => {
        const u = new URL(url);
        const q = u.searchParams.get("q")!;
        if (q === "Search") return Response.json({ data: { total_count: 1, results: [{ strHash: HASH, cSellOrders: listings, strMinSellSubtotal: "$1.15", asset_description: { market_name: "Aladdin" } }] } });
        asked.push(q);
        busy = !busy; // una risposta su due è "occupato"
        if (!busy) return Response.json({ data: { eResult: 10 } });
        const { start, strQuery } = JSON.parse(u.searchParams.get("qp")!)[0];
        if (q === "SearchDescriptions") {
          assert.equal(strQuery, HASH);
          return Response.json({ data: { eResult: 1, total_count: 26, more: false, listings: [...copies, { ...copy(99, 1, 500), description: { market_hash_name: "Altra_unique" } }] } });
        }
        return Response.json({ data: { eResult: 1, total_count: 25, more: start + 20 < 25, listings: dollars.slice(start, start + 20) } });
      },
      rpc: async (name: string, args: Record<string, unknown>) => {
        rpcs.push({ name, args });
        if (name === "market_watch_diff") return looks++ ? [] : [{ hash_name: HASH, warm }];
        if (name === "market_watch_page") return (args.p_offers as [string, string, number][]).filter((o) => o[1] === "1").length;
        return name === "market_watch_done" ? true : 1;
      },
      known: async () => known,
      deliver: async () => void deliveredAt.push(rpcs.length),
      sleep: async (ms: number) => void (clock += ms),
      now: () => clock,
      log: () => {},
    });
    return { r, asked, rpcs, deliveredAt, item: (rpcs.find((x) => x.name === "market_ingest_offers")?.args.p_items as { currency: string; complete: boolean; total: number; offers: [string, string, number][] }[])?.[0] };
  }

  test("senza il cambio di una valuta: le pagine da 20 già in dollari, e l'annuncio parte prima del salvataggio", async () => {
    const { r, asked, rpcs, deliveredAt, item } = await grown({ known: [] });
    assert.deepEqual(asked, ["SearchDescriptions", "SearchDescriptions", "QueryListingsForItem", "QueryListingsForItem", "QueryListingsForItem", "QueryListingsForItem"]);
    assert.deepEqual([r.looks, r.grown, r.found, r.blocked], [2, 1, 1, false]);
    assert.deepEqual([item.complete, item.total, item.offers.length], [true, 25, 25]);
    assert.deepEqual(rpcs.map((x) => x.name).slice(0, 5), ["market_watch_diff", "market_watch_page", "market_watch_page", "market_ingest_offers", "market_watch_done"]);
    assert.deepEqual(deliveredAt, [0, 3]);
  });

  test("una carta cresciuta: tutte le copie in una richiesta, si annuncia solo quella nuova, in dollari", async () => {
    // tutte conosciute tranne la 23ª; l'euro si impara dalla quarta (130 centesimi = 1,95 $)
    const known = Array.from({ length: 25 }, (_, i): [string, string, number] => [String(1000 + i), "9", i === 3 ? 195 : 115 + i]).filter((o) => o[0] !== "1022");
    const { r, asked, rpcs, deliveredAt, item } = await grown({ known });
    assert.deepEqual(asked, ["SearchDescriptions", "SearchDescriptions"], "occupato, poi tutte");
    assert.deepEqual([r.reads, r.found], [2, 1]);
    assert.deepEqual(rpcs.find((x) => x.name === "market_watch_page")!.args.p_offers, [["1022", "1", 480]]);
    assert.deepEqual([item.currency, item.complete, item.total, item.offers.length], ["USD", true, 25, 25], "l'altra carta non conta");
    assert.deepEqual(rpcs.map((x) => x.name).slice(0, 4), ["market_watch_diff", "market_watch_page", "market_ingest_offers", "market_watch_done"]);
    assert.deepEqual(deliveredAt, [0, 2]);
  });

  test("copie sempre occupate: dopo due tentativi la carta si legge a pagine (21/12)", async () => {
    let clock = 0;
    let looks = 0;
    const asked: string[] = [];
    const rows = Array.from({ length: 3 }, (_, i) => copy(i, 1, 115 + i));
    const r = await watchMarket({
      source,
      fetch: async (url: string) => {
        const q = new URL(url).searchParams.get("q")!;
        if (q === "Search") return Response.json({ data: { total_count: 1, results: [{ strHash: HASH, cSellOrders: 3, strMinSellSubtotal: "$1.15", asset_description: { market_name: "Aladdin" } }] } });
        asked.push(q);
        if (q === "SearchDescriptions") return Response.json({ data: { eResult: 10 } });
        return Response.json({ data: { eResult: 1, total_count: 3, more: false, listings: rows } });
      },
      rpc: async (name: string) => (name === "market_watch_diff" ? (looks++ ? [] : [{ hash_name: HASH, warm: false }]) : name === "market_watch_page" ? 1 : true),
      known: async () => [],
      deliver: async () => {},
      sleep: async (ms: number) => void (clock += ms),
      now: () => clock,
      log: () => {},
    });
    assert.deepEqual(asked, ["SearchDescriptions", "SearchDescriptions", "QueryListingsForItem"]);
    assert.deepEqual([r.busy, r.found], [2, 1]);
  });

  test("una carta da tre pagine si finisce anche con uno sguardo ogni 10 secondi e risposte lente (21/12)", async () => {
    let clock = 0;
    const rpcs: string[] = [];
    // in reais: un cambio che nessun test ha insegnato, quindi si passa alle pagine
    const euro = Array.from({ length: 45 }, (_, i) => copy(i, 7, 200 + i));
    const usd = Array.from({ length: 45 }, (_, i) => copy(i, 1, 300 + i));
    const r = await watchMarket({
      source,
      fetch: async (url: string) => {
        const u = new URL(url);
        const q = u.searchParams.get("q")!;
        if (q === "Search") return Response.json({ data: { total_count: 1, results: [{ strHash: HASH, cSellOrders: 45, strMinSellSubtotal: "$3.00", asset_description: { market_name: "Aladdin" } }] } });
        clock += 6_000; // ogni lettura ci mette 6 secondi
        const { start } = JSON.parse(u.searchParams.get("qp")!)[0];
        if (q === "SearchDescriptions") return Response.json({ data: { eResult: 1, total_count: 45, more: false, listings: euro } });
        return Response.json({ data: { eResult: 1, total_count: 45, more: start + 20 < 45, listings: usd.slice(start, start + 20) } });
      },
      rpc: async (name: string) => {
        rpcs.push(name);
        return name === "market_watch_diff" ? [{ hash_name: HASH, warm: false }] : name === "market_watch_page" ? 0 : true;
      },
      known: async () => [],
      deliver: async () => {},
      sleep: async (ms: number) => void (clock += ms),
      now: () => clock,
      log: () => {},
      everyMs: 10_000,
    });
    assert.ok(rpcs.includes("market_watch_done"), "la carta arriva in fondo");
    assert.ok(r.paged >= 1, "letta a pagine");
  });

  test("lo sguardo ne conta una in più: la carta resta da leggere", async () => {
    assert.ok(!(await grown({ known: [], listings: 26 })).rpcs.some((x) => x.name === "market_watch_done"));
  });

  test("una carta da conoscere non annuncia niente, e conosciuta quella si chiede la prossima", async () => {
    const { r, rpcs } = await grown({ known: [], warm: true });
    assert.deepEqual([r.learned, r.found], [1, 0]);
    assert.deepEqual(rpcs.map((x) => x.name).slice(0, 4), ["market_watch_diff", "market_ingest_offers", "market_watch_done", "market_watch_diff"]);
  });

  test("le richieste stanno sotto quelle di una pagina guardata a mano", () => {
    assert.ok(3_600_000 / WATCH_EVERY_MS <= 120);
    assert.ok(WATCH_MAX_READS <= 24 && WATCH_WARM_READS < WATCH_MAX_READS);
  });

  test("lo avvia il PC ogni minuto e la funzione non ha segreti", () => {
    const crons = JSON.parse(read("../../../vercel.json")).crons as { path: string; schedule: string }[];
    // dal 17/12 lo avvia il PC di casa ogni minuto (scripts/market-watch-pc.mjs): Steam blocca le richieste da Supabase
    assert.equal(crons.find((c) => c.path === "/api/cron/market-watch"), undefined);
    assert.ok(read("../../../scripts/market-watch-pc.mjs").includes("watchMarket("));
    const fn = read("../../../supabase/functions/market-watch/index.ts");
    const env = read("../supabase/env.ts");
    assert.ok(fn.includes(env.match(/https:\/\/[a-z0-9]+\.supabase\.co/)![0]));
    assert.ok(fn.includes(env.match(/sb_publishable_[A-Za-z0-9_-]+/)![0]));
    assert.ok(!/sb_secret_|service_role|CRON_SECRET\s*=/.test(fn));
    const { url, init } = watchRunRequest("https://x.supabase.co", "sb_publishable_x", "s".repeat(40));
    assert.ok(!url.includes("sss") && !init.headers.authorization.includes("sss") && init.headers["x-cron-key"] === "s".repeat(40));
  });
});
