import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readMatchLog, type LogEvent } from "../../../src/lib/tracker/matchlog";
import { scanFromLog } from "./fromMatchLog";
import { deckTrackerView } from "../main/deckTracker";

const ev = (o: Record<string, unknown>) => ({ utc: null, ...o }) as LogEvent;
const card = (id: number, base: string) => ({ id, key: `${base}_V00000`, base });
const events: LogEvent[] = [
  ev({ t: "match", utc: "2026-11-16T10:00:00Z", logId: "x", queue: "Ranked", localSeat: 1, players: [{ seat: 0, deck: null }, { seat: 1, rank: "Recruit III", deck: { name: "Pigs", cards: [{ base: "C00046_MC" }, { base: "C00199_MB" }, { base: "Tower" }] } }] }),
  ev({ t: "phase", round: 1, phase: "placement", hand: [5, 5], deck: [20, 19], mana: [1, 2], maxMana: [1, 2], towers: [[20, 20, 20], [20, 20, 20]] }),
  ev({ t: "draw", seat: 1, card: card(3, "C00199_MB") }),
  ev({ t: "draw", seat: 1, card: card(4, "C00199_MB") }),
  ev({ t: "reveal", seat: 1, card: card(3, "C00199_MB"), pos: { location: 2, side: 1, space: 0 } }),
  ev({ t: "reveal", seat: 0, card: card(30, "C00118_MC"), pos: { location: 0, side: 0, space: 0 } }),
  ev({ t: "reveal", seat: 0, card: card(31, "C00013_SB"), pos: null }),
  ev({ t: "kill", seat: 0, card: 30 }),
];

describe("Deck tracker dal registro", () => {
  const scan = scanFromLog(readMatchLog(events), 0);
  test("il mio posto può essere l'1: mana, pescate e cimiteri dal mio lato", () => {
    assert.deepEqual(scan.mana, { me: { current: 2, max: 2 }, opp: { current: 1, max: 1 } });
    assert.deepEqual(scan.drawn, { C00199_MB: 2 });
    assert.equal(scan.oppDrawn, 5);
    assert.deepEqual(scan.graveyard, { me: [], opp: ["C00118_MC"] });
    assert.equal(scan.oppLegendary, "C00118_MC");
    assert.equal(scan.myLegendary, "C00046_MC");
  });
  test("corsie come lo scanner: 1–3, 0 per le magie", () => {
    assert.deepEqual(scan.plays.map((p) => p.lane), [3, 1, 0]);
  });
  test("la vista del pannello si costruisce come con lo scanner", () => {
    const lookup = (k: string) => ({ name: k, slug: null, mana: 1, type: k.endsWith("SB") ? "spell" : "unit", legendary: k.endsWith("MC") });
    const v = deckTrackerView({ activeDeck: { name: "Pigs", legendary: "C00046_MC", cards: ["C00046_MC", "C00199_MB"] } as never, matches: [], live: { scan, inMatch: true }, scanner: true, card: lookup as never, now: 0 });
    assert.equal(v.live?.round, 1);
    assert.equal(v.deck?.cards.find((c) => c.key === "C00199_MB")?.played, 1);
    assert.equal(v.live?.opponent.legendary?.key, "C00118_MC");
    assert.deepEqual(v.live?.graveyard.opp.map((c) => c.key), ["C00118_MC"]);
  });
  test("carte nel mio mazzo: il numero del gioco, anche dopo un mulligan (le carte prese al posto di quelle rimandate non hanno un draw)", () => {
    assert.equal(scan.deckLeft, 19);
    const lookup = (k: string) => ({ name: k, slug: null, mana: 1, type: "unit", legendary: k.endsWith("MC") });
    const v = deckTrackerView({ activeDeck: null, matches: [], live: { scan, inMatch: true }, scanner: true, card: lookup as never, now: 0 });
    assert.equal(v.live?.deckLeft, 19);
  });
});
