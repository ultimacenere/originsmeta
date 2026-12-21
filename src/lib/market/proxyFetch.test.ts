/**
 * L'uscita verso Steam attraverso un proxy residenziale (17/12/2026). `node --test src/lib/market/proxyFetch.test.ts`.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { readFileSync } from "node:fs";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { parseProxyUrl, proxyFetch, proxyLabel } from "./proxyFetch.ts";
// @ts-expect-error TS5097: come sopra
import { createGateway, ROTATING_PAUSE_MS } from "./gateway.ts";

const LOOK = "https://steamcommunity.com/market/actions?q=Search&qp=%5B%5D";

describe("proxy residenziale", () => {
  test("indirizzo del proxy: utente e password nell'intestazione, mai nel nome per i log", () => {
    const p = parseProxyUrl("http://cliente%40x:p%3Ass@gw.example.com:823");
    assert.deepEqual(p, { host: "gw.example.com", port: 823, auth: `Basic ${Buffer.from("cliente@x:p:ss").toString("base64")}` });
    assert.equal(proxyLabel(p!), "gw.example.com:823");
    assert.equal(parseProxyUrl(undefined), null);
    assert.equal(parseProxyUrl("socks5://a:b@h:1"), null);
    assert.equal(parseProxyUrl("non un indirizzo"), null);
  });

  test("un proxy che rifiuta (407: password sbagliata o credito finito) è un errore, non una risposta di Steam", async () => {
    const server = http.createServer();
    let auth = "";
    server.on("connect", (req, socket) => {
      auth = String(req.headers["proxy-authorization"] ?? "");
      socket.end("HTTP/1.1 407 Proxy Authentication Required\r\n\r\n");
    });
    await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
    const port = (server.address() as { port: number }).port;
    try {
      const f = proxyFetch(parseProxyUrl(`http://u:p@127.0.0.1:${port}`)!);
      await assert.rejects(f(LOOK), /proxy CONNECT 407/);
      assert.equal(auth, `Basic ${Buffer.from("u:p").toString("base64")}`);
      await assert.rejects(f("http://steamcommunity.com/market/"), /solo https/);
    } finally {
      server.close();
    }
  });

  test("un 429 su un'uscita a rotazione: riprova subito, un minuto di respiro solo dopo tre di fila", async () => {
    let clock = 0;
    let n = 0;
    // il primo 429 è di un indirizzo solo: la stessa richiesta riprova e passa
    const one = createGateway({
      exits: [{ id: "proxy", rotating: true, ratePerMin: 60, fetch: async () => new Response("", { status: n++ === 0 ? 429 : 200 }) }],
      now: () => clock,
      sleep: async (ms: number) => void (clock += ms),
    });
    assert.equal((await one.fetcher("watch")(LOOK)).status, 200);
    assert.equal(one.state().exits.proxy.blockedUntil, 0);
    const g = createGateway({
      exits: [{ id: "proxy", rotating: true, ratePerMin: 8, fetch: async () => new Response("", { status: 429 }) }],
      now: () => clock,
      sleep: async (ms: number) => void (clock += ms),
    });
    for (let i = 0; i < 3; i++) {
      assert.equal((await g.fetcher("watch")(LOOK)).status, 429);
      assert.equal(g.state().exits.proxy.blockedUntil - clock, ROTATING_PAUSE_MS);
      clock += ROTATING_PAUSE_MS;
    }
    assert.deepEqual([g.state().exits.proxy.rate, g.state().exits.proxy.strikes], [8, 0]);
  });

  test("un'uscita a rotazione tiene il suo ritmo anche sopra il tetto delle altre", () => {
    const g = createGateway({ exits: [{ id: "proxy", rotating: true, ratePerMin: 30, fetch: async () => new Response("") }], now: () => 0, sleep: async () => {} });
    assert.equal(g.state().exits.proxy.rate, 30);
  });

  test("il lanciatore del PC scarica il client del proxy, e la chiave non è nel repository", () => {
    const run = readFileSync(new URL("../../../scripts/market-engine-run.mjs", import.meta.url), "utf8");
    assert.ok(run.includes('"src/lib/market/proxyFetch.ts"'));
    const engine = readFileSync(new URL("../../../scripts/market-engine.mjs", import.meta.url), "utf8");
    assert.ok(engine.includes("process.env.STEAM_PROXY_URL"));
    assert.doesNotMatch(engine + run, /https?:\/\/[^\s"'`@]+:[^\s"'`@]+@/);
  });
});
