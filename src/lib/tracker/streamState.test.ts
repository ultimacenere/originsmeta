/**
 * Test dello stato dello schermo della v0.9 per l'overlay (Tracker V2.0, 17/11/2026): `node --test
 * src/lib/tracker/streamState.test.ts`. Documenti scritti da zero con la forma della guida di Koin (schema 1).
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { liveZones, readLiveZones, readStreamDoc, STALE_MS, STREAM_MAX_CARDS } from "./streamState.ts";

const doc = {
  schemaVersion: 1, game: "OriginsTCG", version: "0.9.0", build: 400, content: "1", seq: 10, utc: "2026-11-16T10:00:00Z",
  match: { id: "m", round: 4, phase: "placement" }, aspect: 1.778, hidden: false,
  cards: [
    { id: 1, key: "H0001_V00000", side: "opponent", zone: "commander", rect: [0.85, 0.06, 0.1, 0.2] },
    { id: 2, key: "C00239_MB_V00000", side: "player", zone: "hand", rect: [0.2331, 0.811, 0.058, 0.138] },
    { id: 3, key: "C00075_MB_V00002", side: "opponent", zone: "board", rect: [0.512, 0.318, 0.061, 0.142] },
    { id: 4, key: "C00076_MB_V00000", side: "opponent", zone: "board", rect: [0.582, 0.318, 0.061, 0.142], faceDown: true },
    { id: 5, key: "C00301_SB_V00000", side: "player", zone: "tower", rect: [0, 0, 0.1, 0.1] },
  ],
  locations: [{ key: "LN0041", lane: 1, rect: [0.41, 0.455, 0.18, 0.052] }],
};

describe("state.json", () => {
  test("solo carte vere a faccia in su, zone conosciute, rettangoli in millesimi", () => {
    const d = readStreamDoc(doc)!;
    assert.deepEqual(d.zones, [
      ["C00239_MB_V00000", 0, "h", 233, 811, 58, 138],
      ["C00075_MB_V00002", 1, "b", 512, 318, 61, 142],
    ]);
    assert.equal(d.aspect, 1.778);
  });
  test("fra due partite, tabellone nascosto, documento fermo: niente zone", () => {
    const now = 1_000_000;
    assert.equal(liveZones(readStreamDoc({ ...doc, match: null }), now, now), null);
    assert.equal(liveZones(readStreamDoc({ ...doc, hidden: true }), now, now), null);
    assert.equal(liveZones(readStreamDoc(doc), now - STALE_MS - 1, now), null);
    assert.equal(liveZones(readStreamDoc(doc), now, now)?.zones.length, 2);
  });
  test("la mano si può nascondere agli spettatori", () => {
    const z = liveZones(readStreamDoc(doc), 0, 0, { hideHand: true })!;
    assert.deepEqual(z.zones.map((x) => x[2]), ["b"]);
  });
  test("documenti strani: null, mai un errore", () => {
    assert.equal(readStreamDoc(null), null);
    assert.equal(readStreamDoc([]), null);
    assert.equal(readStreamDoc({ ...doc, game: "Altro" }), null);
    assert.deepEqual(readStreamDoc({ ...doc, cards: "x" })?.zones, []);
  });
  test("l'estensione accetta solo zone con la forma giusta e non troppe", () => {
    const d = readStreamDoc(doc)!;
    assert.deepEqual(readLiveZones(d.zones), d.zones);
    assert.equal(readLiveZones([["../x", 0, "b", 1, 1, 1, 1]]), null);
    assert.equal(readLiveZones([["C00001_MB", 2, "b", 1, 1, 1, 1]]), null);
    assert.equal(readLiveZones(Array.from({ length: STREAM_MAX_CARDS + 1 }, () => ["C00001_MB", 0, "b", 1, 1, 1, 1])), null);
  });
});

describe("zone nello stato dal vivo per l'estensione", () => {
  test("liveStateOf le porta e parseLiveState le tiene; se rotte le lascia fuori", async () => {
    // @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
    const { liveStateOf, parseLiveState } = await import("./live.ts");
    const zones = readStreamDoc(doc)!.zones;
    const view = { deck: null, live: { inMatch: true, round: 4, deckLeft: 10, opponent: { deckLeft: 12, legendary: null, seen: [] }, cards: zones, aspect: 1.778 } };
    const st = liveStateOf(view);
    assert.deepEqual(st.live?.cards, zones);
    const back = parseLiveState(JSON.parse(JSON.stringify(st)));
    assert.deepEqual(back?.live?.cards, zones);
    assert.equal(back?.live?.aspect, 1.778);
    const broken = JSON.parse(JSON.stringify(st));
    broken.live.cards = [["x", 0, "b", 1, 1, 1, 1]];
    assert.equal(parseLiveState(broken)?.live?.cards, undefined);
  });
});

describe("luoghi a schermo", () => {
  test("rettangolo da state.json, nome e testo dal registro della stessa corsia e chiave", async () => {
    // @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
    const { withLocationText, readLiveLocs } = await import("./streamState.ts");
    const d = readStreamDoc(doc)!;
    assert.deepEqual(d.locs, [["LN0041", 1, 410, 455, 180, 52]]);
    const log = [null, { key: "LN0041", name: "Mana Battery", text: "Keep your leftover mana between rounds." }, null];
    const locs = withLocationText(d.locs, log);
    assert.deepEqual(locs, [["LN0041", 1, 410, 455, 180, 52, "Mana Battery", "Keep your leftover mana between rounds."]]);
    assert.deepEqual(withLocationText(d.locs, [null, { key: "LN0099", name: "Altro", text: "x" }, null])[0].slice(6), ["", ""]);
    assert.deepEqual(readLiveLocs(locs), locs);
    assert.equal(readLiveLocs([["LN0041", 1, 1, 1, 1, 1, "<b>x</b>", ""]]), null, "niente tag");
  });
});
