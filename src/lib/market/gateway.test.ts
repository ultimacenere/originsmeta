/**
 * La porta unica verso Steam (17/12/2026), con uno Steam e un orologio finti. `node --test src/lib/market/gateway.test.ts`.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { createGateway, EXIT_DOWN_MS, gatewaySummary, isBusyBody, laneOf, STEAM_RAISE_AFTER } from "./gateway.ts";

const LOOK = "https://steamcommunity.com/market/actions?q=Search&qp=%5B%7B%22strQuery%22%3A%22unique%22%7D%5D";
const COPIES = "https://steamcommunity.com/market/actions?q=SearchDescriptions&qp=%5B%5D";
const BOOK = "https://steamcommunity.com/market/orderbook?q=Load&qp=%5B%5D";

/** Il tempo passa solo con le pause; `answer` decide la risposta di Steam alla n-esima richiesta. */
function world(answer: (n: number, url: string) => number | string = () => 200, opts: Record<string, unknown> = {}) {
  let clock = 1_000_000;
  const sent: { url: string; at: number }[] = [];
  const saved: unknown[] = [];
  const g = createGateway({
    fetch: async (url: string) => {
      const a = answer(sent.length, url);
      sent.push({ url, at: clock });
      if (typeof a === "string") return new Response(a, { status: 200 });
      return new Response(a === 200 ? '{"data":{"eResult":1}}' : "", { status: a });
    },
    now: () => clock,
    sleep: async (ms: number) => void (clock += ms),
    onState: (s: unknown) => saved.push(s),
    ...opts,
  });
  return { g, sent, saved, clock: () => clock, tick: (ms: number) => void (clock += ms) };
}

describe("porta unica verso Steam", () => {
  test("le corsie: lo sguardo del lettore veloce, le copie, i prezzi, il resto; fuori da Steam niente porta", () => {
    assert.equal(laneOf(LOOK, "watch"), "look");
    assert.equal(laneOf(COPIES, "watch"), "copies");
    assert.equal(laneOf(COPIES, "bulk"), "copies");
    assert.equal(laneOf(LOOK, "bulk"), "prices");
    assert.equal(laneOf(BOOK, "bulk"), "depth");
    assert.equal(laneOf("https://obpnprlzxrlbvncpqlpq.supabase.co/rest/v1/rpc/x", "bulk"), null);
    assert.equal(laneOf("non è un indirizzo", "watch"), null);
  });

  test("mai più del ritmo: 6 al minuto, al massimo 2 di fila", async () => {
    const w = world(() => 200, { ratePerMin: 6, burst: 2 });
    const f = w.g.fetcher("bulk");
    for (let i = 0; i < 8; i++) await f(BOOK);
    const gaps = w.sent.slice(1).map((s, i) => s.at - w.sent[i].at);
    // le prime due insieme, poi una ogni 10 secondi
    assert.deepEqual(gaps, [0, 10_000, 10_000, 10_000, 10_000, 10_000, 10_000]);
  });

  test("le richieste fuori da Steam non aspettano e non consumano gettoni", async () => {
    const w = world(() => 200, { ratePerMin: 2, burst: 1 });
    const f = w.g.fetcher("bulk");
    const t0 = w.clock();
    for (let i = 0; i < 5; i++) await f("https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml");
    assert.equal(w.clock(), t0);
  });

  test("lo sguardo passa davanti ai prezzi e alle vendite in coda", async () => {
    const w = world(() => 200, { ratePerMin: 6, burst: 1 });
    const bulk = w.g.fetcher("bulk");
    const watch = w.g.fetcher("watch");
    const all = [bulk(BOOK), bulk(BOOK), bulk(LOOK), watch(COPIES), watch(LOOK)];
    await Promise.all(all);
    // la prima parte subito; poi, a ogni gettone, la coda più urgente: sguardo, copie, prezzi, vendite
    assert.deepEqual(w.sent.map((s) => s.url), [BOOK, LOOK, COPIES, LOOK, BOOK]);
    assert.deepEqual([w.g.stats().look.sent, w.g.stats().copies.sent, w.g.stats().prices.sent, w.g.stats().depth.sent], [1, 1, 1, 2]);
  });

  test("un 429 ferma tutto per 5 minuti: chi chiede intanto riceve un 429 finto senza toccare Steam", async () => {
    const w = world((n) => (n === 1 ? 429 : 200), { ratePerMin: 6, burst: 2 });
    const f = w.g.fetcher("bulk");
    assert.equal((await f(BOOK)).status, 200);
    assert.equal((await f(BOOK)).status, 429);
    assert.equal(w.g.paused(), true);
    const before = w.sent.length;
    const r = await f(BOOK);
    assert.equal(r.status, 429);
    assert.equal(w.sent.length, before, "in pausa nessuna richiesta a Steam");
    assert.equal(w.g.stats().depth.refused, 1);
    w.tick(5 * 60_000);
    assert.equal(w.g.paused(), false);
    assert.equal((await f(BOOK)).status, 200);
    assert.ok(w.saved.length > 0, "lo stato si salva per il riavvio");
  });

  test("pause sempre più lunghe e ritmo più basso a ogni blocco; dopo due ore senza blocchi si riparte da 5 minuti", async () => {
    const w = world(() => 429, { ratePerMin: 10, minRatePerMin: 2, maxRatePerMin: 10 });
    const f = w.g.fetcher("watch");
    const pauses: number[] = [];
    for (let i = 0; i < 6; i++) {
      await f(LOOK);
      pauses.push((w.g.state().exits.pc.blockedUntil - w.clock()) / 60_000);
      w.tick(w.g.state().exits.pc.blockedUntil - w.clock());
    }
    assert.deepEqual(pauses, [5, 10, 20, 40, 60, 60]);
    assert.equal(w.g.state().exits.pc.rate, 2);
    w.tick(3 * 3600_000);
    await f(LOOK);
    assert.equal((w.g.state().exits.pc.blockedUntil - w.clock()) / 60_000, 5);
  });

  test("il ritmo risale piano con molte risposte buone di fila, mai oltre il massimo", async () => {
    const w = world(() => 200, { ratePerMin: 6, maxRatePerMin: 7, burst: 1 });
    const f = w.g.fetcher("bulk");
    for (let i = 0; i < STEAM_RAISE_AFTER * 3; i++) await f(BOOK);
    assert.equal(w.g.state().exits.pc.rate, 7);
  });

  test("una pausa salvata vale anche dopo un riavvio", async () => {
    const w = world(() => 200, { state: { blockedUntil: 1_000_000 + 60_000, strikes: 1, rate: 4 } });
    assert.equal(w.g.paused(), true);
    assert.equal((await w.g.fetcher("watch")(LOOK)).status, 429);
    assert.equal(w.sent.length, 0);
  });

  test("lettore veloce e giro dei prezzi insieme: mai sopra il ritmo, e lo sguardo non aspetta il giro", async () => {
    // il 17/12 alle 08:14 il lettore (una lettura ogni 0,7 s) e il giro (vendite ogni 11,5 s) insieme hanno superato il limite
    const w = world((_, url) => (url.includes("q=Search") ? '{"data":{"eResult":1,"total_count":0,"results":[]}}' : 200), { ratePerMin: 6, burst: 2 });
    const t0 = w.clock();
    const bulk = w.g.fetcher("bulk");
    const watch = w.g.fetcher("watch");
    // il giro: 30 richieste di fila, come vendite e gradi; il lettore: uno sguardo ogni 30 secondi per 5 minuti
    const giro = (async () => {
      for (let i = 0; i < 30; i++) await bulk(BOOK);
    })();
    const asked: number[] = [];
    for (let i = 0; i < 10; i++) {
      const at = t0 + i * 30_000;
      if (w.clock() < at) w.tick(at - w.clock());
      asked.push(w.clock());
      await watch(LOOK);
    }
    await giro;
    // l'attesa vera: da quando lo sguardo è chiesto a quando parte verso Steam (l'orologio finto lo muovono anche le altre pause)
    const looks = w.sent.filter((s) => s.url === LOOK).map((s) => s.at);
    const waits = looks.map((t, i) => t - asked[i]);
    const times = w.sent.map((s) => s.at);
    for (const t of times) assert.ok(times.filter((u) => u >= t && u < t + 60_000).length <= 6 + 2, "in nessun minuto più del ritmo più la raffica");
    assert.ok(Math.max(...waits) <= 10_000, `lo sguardo aspetta al massimo un gettone (${waits})`);
    assert.equal(w.g.stats().look.sent, 10);
  });

  test("occupato si conta ma non è un blocco", async () => {
    assert.equal(isBusyBody('{"data":{"eResult":10,"listings":[]}}'), true);
    assert.equal(isBusyBody('{"data":{"eResult":1,"total_count":10}}'), false);
    const w = world(() => '{"data":{"eResult":10,"listings":[]}}');
    const r = await w.g.fetcher("watch")(COPIES);
    assert.equal(r.status, 200);
    assert.equal((await r.json()).data.eResult, 10, "la risposta arriva intera a chi l'ha chiesta");
    assert.deepEqual([w.g.stats().copies.busy, w.g.paused()], [1, false]);
    assert.match(gatewaySummary(w.g, w.clock()), /copies 1 \(1 occ\.\)/);
  });
});

describe("più uscite verso Steam (impalcatura del 17/12)", () => {
  /** Uscite finte: `answer(id, n)` decide la risposta dell'uscita `id` alla sua n-esima richiesta. */
  function many(ids: string[], answer: (id: string, n: number) => number | "throw" = () => 200, opts: Record<string, unknown> = {}, lanes: Record<string, string[]> = {}) {
    let clock = 1_000_000;
    const sent: { id: string; url: string; at: number }[] = [];
    const logs: string[] = [];
    const g = createGateway({
      exits: ids.map((id) => ({
        id,
        lanes: lanes[id] as never,
        fetch: async (url: string) => {
          const a = answer(id, sent.filter((s) => s.id === id).length);
          sent.push({ id, url, at: clock });
          if (a === "throw") throw new Error("relay giù");
          return new Response(a === 200 ? '{"data":{"eResult":1}}' : "", { status: a });
        },
      })),
      fetch: async () => new Response("fuori"),
      now: () => clock,
      sleep: async (ms: number) => void (clock += ms),
      log: (l: string) => logs.push(l),
      ...opts,
    });
    return { g, sent, logs, clock: () => clock, tick: (ms: number) => void (clock += ms) };
  }

  test("due uscite a 6 al minuto fanno 12 al minuto, divise fra le due", async () => {
    const w = many(["pc", "eu-west-1"], () => 200, { ratePerMin: 6, burst: 1 });
    const f = w.g.fetcher("bulk");
    for (let i = 0; i < 24; i++) await f(BOOK);
    assert.equal(w.clock() - 1_000_000, 110_000, "24 richieste in meno di due minuti");
    assert.deepEqual([w.sent.filter((s) => s.id === "pc").length, w.sent.filter((s) => s.id === "eu-west-1").length], [12, 12]);
  });

  test("un 429 ferma solo la sua uscita: la richiesta riprova su un'altra e le altre continuano", async () => {
    const w = many(["pc", "us-east-1"], (id, n) => (id === "pc" && n === 0 ? 429 : 200), { ratePerMin: 6, burst: 1 });
    const f = w.g.fetcher("watch");
    assert.equal((await f(LOOK)).status, 200, "il lettore non vede il 429 del PC");
    assert.deepEqual(w.sent.map((x) => x.id).slice(0, 2), ["pc", "us-east-1"]);
    assert.equal(w.g.paused(), false, "resta us-east-1");
    for (let i = 0; i < 5; i++) assert.equal((await f(LOOK)).status, 200);
    assert.ok(w.sent.slice(1).every((s) => s.id === "us-east-1"), "in pausa il PC non chiede più");
    assert.equal(w.g.stats().look.blocked, 1);
    assert.ok(w.g.state().exits.pc.blockedUntil > w.clock());
    assert.equal(w.g.state().exits["us-east-1"].blockedUntil, 0);
    assert.match(w.logs[0], /429 su pc/);
  });

  test("le uscite fuori da euro e dollaro fanno solo le ricerche; senza un'uscita per la corsia, 429 finto", async () => {
    const w = many(["pc", "eu-west-2"], (id, n) => (id === "pc" && n === 0 ? 429 : 200), { ratePerMin: 6, burst: 1 }, { "eu-west-2": ["look", "prices"] });
    const bulk = w.g.fetcher("bulk");
    assert.equal((await bulk(BOOK)).status, 429, "il PC si ferma");
    assert.equal(w.g.paused("depth"), true);
    assert.equal(w.g.paused("prices"), false);
    const before = w.sent.length;
    assert.equal((await bulk(BOOK)).status, 429, "Londra non legge l'order book (sterline)");
    assert.equal(w.sent.length, before);
    assert.equal((await bulk(LOOK)).status, 200);
    assert.equal(w.sent.at(-1)?.id, "eu-west-2");
    assert.equal(w.g.exitsFor("depth"), 1);
    assert.equal(w.g.exitsFor("look"), 2);
  });

  test("tre errori di fila mettono a riposo l'uscita per 5 minuti, senza toccare il suo ritmo", async () => {
    const w = many(["pc", "sa-east-1"], (id) => (id === "sa-east-1" ? "throw" : 200), { ratePerMin: 6, burst: 1 }, { "sa-east-1": ["look", "prices"] });
    const f = w.g.fetcher("watch");
    let errors = 0;
    for (let i = 0; i < 12; i++) await f(LOOK).catch(() => (errors += 1));
    assert.equal(errors, 0, "ogni errore di sa-east-1 riprova sul PC");
    assert.equal(w.sent.filter((s) => s.id === "sa-east-1").length, 3);
    assert.match(w.logs.join("\n"), /sa-east-1 a riposo per 5 minuti/);
    assert.equal(w.g.state().exits["sa-east-1"].rate, 6);
    const t = w.clock();
    w.tick(EXIT_DOWN_MS);
    await f(LOOK).catch(() => {});
    await f(LOOK).catch(() => {});
    assert.ok(w.sent.filter((s) => s.id === "sa-east-1" && s.at >= t).length >= 1, "dopo il riposo ci riprova");
  });

  test("lo stato salvato prima, a un'uscita sola, è del PC; quello nuovo vale per ogni uscita", () => {
    const old = many(["pc", "eu-west-1"], () => 200, { state: { rate: 3.6, strikes: 1, blockedUntil: 1_060_000, lastBlockAt: 1 } });
    assert.equal(old.g.state().exits.pc.rate, 3.6);
    assert.equal(old.g.state().exits["eu-west-1"].rate, 6);
    assert.equal(old.g.paused(), false, "il PC in pausa, l'Irlanda no");
    const again = many(["pc", "eu-west-1"], () => 200, { state: old.g.state() });
    assert.deepEqual(again.g.state(), old.g.state());
    assert.match(gatewaySummary(again.g, 1_000_000), /pc 0@3\.6\/min pausa→/);
  });
});

describe("riprova su un'altra uscita", () => {
  test("con una sola uscita il 429 arriva al chiamante, e senza nessuna uscita viva anche l'errore", async () => {
    let clock = 0;
    const g = createGateway({ exits: [{ id: "a", fetch: async () => { throw new Error("giù"); } }], now: () => clock, sleep: async (ms: number) => void (clock += ms), ratePerMin: 60 });
    await assert.rejects(g.fetcher("watch")(LOOK), /giù/);
  });
});
