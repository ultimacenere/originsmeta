/**
 * Test dei codici del gioco (`deckcode.ts`): `node --test src/lib/deckcode.test.ts`.
 * I codici sono quelli della sezione "Test codes" della guida ufficiale di Koin sulla versione 2 (09/12/2026), più un
 * codice vero copiato dal gioco 0.9 da Pierluigi lo stesso giorno.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { GAME_CODE_RE, decodeGameCode, encodeGameCode, encodeGameCodeV1, hasGameCode } from "./deckcode.ts";

const EXAMPLE = ["C00004_MB", "C00006_MB", "C00009_MB", "C00017_MB", "C00021_MB", "C00023_MB", "C00031_MB", "C00034_MB", "C00035_MB", "C00046_MC", "C00055_MB", "C00164_MB", "C00165_MB"];
const EXAMPLE_CODE = "OTCG24XBVPARA5H0C510B4H6M67A90";
const EXAMPLE_V1 =
  "KGBLDCdjF8QzAwMDA0X01CfEMwMDAwNl9NQnxDMDAwMDlfTUJ8QzAwMDE3X01CfEMwMDAyMV9NQnxDMDAwMjNfTUJ8QzAwMDMxX01CfEMwMDAzNF9NQnxDMDAwMzVfTUJ8QzAwMDQ2X01DfEMwMDA1NV9NQnxDMDAxNjRfTUJ8QzAwMTY1X01C:ee0baee5";
const FIVE = ["C00000_SB", "C00001_MB", "C00001_MB", "C00002_SC", "C90310_MB"];
const FIVE_CODE = "OTCG2PX8J07H8M2E005GCPG";
/** Codice vero dal gioco 0.9 (Pierluigi, 09/12/2026): Wicked Stepmother e dodici carte. */
const PIER_CODE = "OTCG2PCD5Q3PE7HE2B3H50J152X2592HQ0";
const PIER = ["C00003_MB", "C00009_MB", "C00016_MB", "C00031_MB", "C00060_SB", "C00109_MB", "C00121_MB", "C00131_MB", "C00160_MB", "C00175_MC", "C00236_SB", "C00263_MB", "C00310_MB"];

const v0 = (keys: string[]) => keys.map((k) => `${k}_V00000`);

async function keysOf(text: string): Promise<string[]> {
  const res = await decodeGameCode(text);
  assert.ok("keys" in res, `${text}: ${JSON.stringify(res)}`);
  return res.keys;
}

describe("lettura", () => {
  test("i codici buoni della guida danno le stesse 13 carte", async () => {
    for (const text of [EXAMPLE_CODE, EXAMPLE_V1, "otcg24xbvpara5hoc5lob4h6m67a9o", "My deck: OTCG24XBVPARA5H0C510B4H6M67A90. GL!", "OTCG2: OTCG24XBVPARA5H0C510B4H6M67A90"]) {
      assert.deepEqual(await keysOf(text), v0(EXAMPLE), text);
    }
  });

  test("il mazzo da 5 carte, con una carta doppia", async () => {
    assert.deepEqual(await keysOf(FIVE_CODE), v0(FIVE));
  });

  test("il codice vero di Pierluigi", async () => {
    const res = await decodeGameCode(PIER_CODE);
    assert.deepEqual(res, { keys: v0(PIER), version: 2 });
  });

  test("versione 1 anche con un a capo nel base64", async () => {
    const wrapped = EXAMPLE_V1.slice(0, 60) + "\r\n" + EXAMPLE_V1.slice(60);
    const res = await decodeGameCode(wrapped);
    assert.deepEqual(res, { keys: v0(EXAMPLE), version: 1 });
  });

  test("i codici sbagliati della guida si rifiutano", async () => {
    for (const bad of [
      "OTCG24XBVPARA5H0C510B4H6M67A9",
      "OTCG24XBVPARB5H0C510B4H6M67A90",
      "OTCG24XBPVARA5H0C510B4H6M67A90",
      "OTCG24XBVPARA5H0C510B4H6M67A900",
      "OTCG24XBVPURA5H0C510B4H6M67A90",
      "OTCG34XBVPARA5H0C510B4H6M67A90",
      EXAMPLE_V1.replace(/:ee0baee5$/, ":ee0baee6"),
    ]) {
      assert.ok("error" in (await decodeGameCode(bad)), bad);
    }
    assert.deepEqual(await decodeGameCode("OTCG34XBVPARA5H0C510B4H6M67A90"), { error: "version" });
    assert.deepEqual(await decodeGameCode(EXAMPLE_V1.replace(/:ee0baee5$/, ":ee0baee6")), { error: "checksum" });
    assert.deepEqual(await decodeGameCode(""), { error: "empty" });
    assert.deepEqual(await decodeGameCode("nessun codice qui"), { error: "prefix" });
  });

  test("OTCG2 dentro un codice della versione 1 non si legge come versione 2", async () => {
    const res = await decodeGameCode(`${EXAMPLE_V1} ${FIVE_CODE}`);
    assert.ok("keys" in res && res.version === 1);
    // e "OTCG" attaccato a una parola non è un codice
    assert.equal(hasGameCode(`xOTCG2${FIVE_CODE.slice(5)}`), false);
  });
});

describe("scrittura", () => {
  test("lo stesso mazzo dà lo stesso codice in qualunque ordine", async () => {
    assert.equal(await encodeGameCode(EXAMPLE), EXAMPLE_CODE);
    assert.equal(await encodeGameCode([...EXAMPLE].reverse()), EXAMPLE_CODE);
    assert.equal(await encodeGameCode(FIVE), FIVE_CODE);
    assert.equal(await encodeGameCode([...PIER].sort(() => 0.5 - Math.random())), PIER_CODE);
  });

  test("le varianti si tolgono, le chiavi storte no", async () => {
    assert.equal(await encodeGameCode(EXAMPLE.map((k, i) => (i ? `${k}_V0000${i % 10}` : k))), EXAMPLE_CODE);
    await assert.rejects(encodeGameCode(["C4_MB"]));
    await assert.rejects(encodeGameCode([]));
  });

  test("andata e ritorno su mazzi a caso", async () => {
    for (let n = 0; n < 200; n++) {
      const keys = Array.from({ length: 1 + (n % 14) }, () => `C${String(Math.floor(Math.random() * 100000)).padStart(5, "0")}_${["MB", "MC", "SB", "SC"][Math.floor(Math.random() * 4)]}`);
      const code = await encodeGameCode(keys);
      assert.match(code, GAME_CODE_RE);
      assert.deepEqual(await keysOf(`deck ${code.toLowerCase()} !`), v0([...keys].sort()));
    }
  });

  test("la versione 1 si scrive ancora per i test e si rilegge", async () => {
    const code = await encodeGameCodeV1(EXAMPLE);
    assert.equal(code, EXAMPLE_V1);
    assert.match(code, GAME_CODE_RE);
    assert.ok(hasGameCode(code) && hasGameCode(EXAMPLE_CODE) && hasGameCode("my deck otcg2abc"));
  });
});
