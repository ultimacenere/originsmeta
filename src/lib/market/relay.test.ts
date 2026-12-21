/**
 * Il ponte verso Steam dalle regioni di Supabase (17/12/2026). `node --test src/lib/market/relay.test.ts`.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { distinctExits, RELAY_HEADER, RELAY_PASS_HEADERS, RELAY_REGIONS, relayFetch, RelayError, relayLanes, relayProbe, relayUrlOk } from "./relay.ts";

const FN = readFileSync(new URL("../../../supabase/functions/steam-relay/index.ts", import.meta.url), "utf8");
const cfg = (fetch: (url: string, init?: RequestInit) => Promise<Response>) => ({ supabaseUrl: "https://x.supabase.co", publishableKey: "pk", secret: "s".repeat(40), fetch });

describe("ponte verso Steam", () => {
  test("solo pagine e azioni del mercato di Steam, in https", () => {
    for (const ok of ["https://steamcommunity.com/market/actions?q=Search&qp=%5B%5D", "https://steamcommunity.com/market/orderbook?q=Load", "https://steamcommunity.com/market/listings/4429430/Merlin%20%28Holo%29"]) assert.equal(relayUrlOk(ok), true, ok);
    for (const bad of ["http://steamcommunity.com/market/actions", "https://steamcommunity.com/login/home", "https://steamcommunity.com.evil.io/market/", "https://evil.io/market/", "https://u:p@steamcommunity.com/market/", "https://steamcommunity.com:8443/market/", "https://steamcommunity.com/market/../login", null, 3]) assert.equal(relayUrlOk(bad), false, String(bad));
  });

  test("la funzione ha le stesse regole, nessun import e nessun segreto", () => {
    const re = /\/\^\\\/market\\\/\[A-Za-z0-9\/\._%-\]\*\$\//;
    assert.match(FN, re);
    assert.match(relayUrlOk.toString(), re);
    assert.ok(FN.includes(`const PASS_HEADERS = ${JSON.stringify(RELAY_PASS_HEADERS).replace(/,/g, ", ")};`));
    assert.ok(FN.includes(`const RELAY_HEADER = "${RELAY_HEADER}";`));
    assert.doesNotMatch(FN, /^import /m);
    assert.doesNotMatch(FN, /service_role|sb_secret_|CRON_SECRET\s*=/);
  });

  test("le regioni fuori da euro e dollaro fanno solo le ricerche; eu-central-1 resta a market-collect", () => {
    assert.equal(relayLanes("eu-west-1"), undefined);
    assert.equal(relayLanes("us-west-2"), undefined);
    assert.deepEqual(relayLanes("eu-west-2"), ["look", "copies", "prices"]);
    assert.deepEqual(relayLanes("regione-nuova"), ["look", "copies", "prices"]);
    assert.equal(RELAY_REGIONS.some((r) => r.region === "eu-central-1"), false);
    assert.equal(new Set(RELAY_REGIONS.map((r) => r.region)).size, RELAY_REGIONS.length);
  });

  test("relayFetch chiede alla funzione nella regione e rende la risposta di Steam, 429 compreso", async () => {
    const calls: { url: string; init?: RequestInit }[] = [];
    const f = relayFetch(
      cfg(async (url, init) => {
        calls.push({ url, init });
        return new Response('{"data":{"eResult":1}}', { status: 429, headers: { [RELAY_HEADER]: "us-east-1", "content-type": "application/json" } });
      }),
      "us-east-1",
    );
    const res = await f("https://steamcommunity.com/market/actions?q=Search", { headers: { "x-valve-request-type": "queryAction", cookie: "no" } });
    assert.equal(res.status, 429);
    assert.equal(await res.text(), '{"data":{"eResult":1}}');
    const h = calls[0].init?.headers as Record<string, string>;
    assert.equal(calls[0].url, "https://x.supabase.co/functions/v1/steam-relay");
    assert.equal(h["x-region"], "us-east-1");
    assert.deepEqual(JSON.parse(String(calls[0].init?.body)).headers, { "x-valve-request-type": "queryAction" }, "i cookie non passano");
  });

  test("una risposta senza l'intestazione del ponte è un errore della funzione, non di Steam", async () => {
    const f = relayFetch(cfg(async () => new Response('{"error":"unauthorized"}', { status: 401 })), "eu-west-1");
    await assert.rejects(f("https://steamcommunity.com/market/orderbook?q=Load"), RelayError);
    const g = relayFetch(cfg(async () => new Response(null, { status: 304, headers: { [RELAY_HEADER]: "eu-west-1" } })), "eu-west-1");
    assert.equal((await g("https://steamcommunity.com/market/orderbook?q=Load")).status, 304);
  });

  test("le regioni con lo stesso indirizzo (o quello del PC) contano una volta", async () => {
    const probe = await relayProbe(cfg(async () => Response.json({ ok: true, region: "eu-west-1", ip: "1.1.1.1" })), "eu-west-1");
    assert.deepEqual(probe, { region: "eu-west-1", ip: "1.1.1.1", at: "eu-west-1" });
    assert.equal(await relayProbe(cfg(async () => new Response("no", { status: 500 })), "x"), null);
    const exits = distinctExits([{ region: "a", ip: "1" }, null, { region: "b", ip: "1" }, { region: "c", ip: "2" }, { region: "d", ip: "9" }], "9");
    assert.deepEqual(exits.map((e) => e.region), ["a", "c"]);
    // eu-north-1 risposto da eu-central-2: è la stessa regione
    const twin = distinctExits([{ region: "eu-central-2", ip: "3", at: "eu-central-2" }, { region: "eu-north-1", ip: "4", at: "eu-central-2" }], null);
    assert.deepEqual(twin.map((e) => e.region), ["eu-central-2"]);
  });
});
