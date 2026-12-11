/**
 * Test dei dettagli delle partite (details.ts, 11/12/2026): l'archivio sul PC e il recupero dai registri già scritti.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DetailStore, backfill, matchOfLog } from "./details";
import { readMatchLog } from "../../../src/lib/tracker/matchlog";
import type { TrackedMatch } from "../../../src/lib/tracker/match";

const END = "2026-12-10T10:06:00Z";
const log = (queue = "Ranked") =>
  [
    { t: "match", utc: "2026-12-10T10:00:00Z", schemaVersion: 1, game: "OriginsTCG", version: "0.9.0", build: 410, logId: "aaaaaaaa-0000-4000-8000-000000000003", queue, rules: "Standard", arena: "01_Arena", localSeat: 0, players: [] },
    { t: "location", utc: null, index: 0, key: "LN0159" },
    { t: "end", utc: END, outcome: "Win", reason: "Normal", round: 9, durationS: 360 },
  ]
    .map((l) => JSON.stringify(l))
    .join("\n") + "\n";

const match = (id: string, endedAt: string, result: "W" | "L" = "W") => ({ v: 2, id: id.repeat(32), endedAt, result }) as unknown as TrackedMatch;
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "om-details-"));
const state = (queue?: string) => readMatchLog(log(queue).trim().split("\n").map((l) => JSON.parse(l)));

describe("dettagli delle partite", () => {
  test("la partita è quella con lo stesso esito finita alla stessa ora", () => {
    const right = match("a", "2026-12-10T10:06:08Z");
    assert.equal(matchOfLog(state(), [match("b", "2026-12-10T10:09:00Z"), right, match("c", END, "L")]), right);
    assert.equal(matchOfLog(state(), [match("b", "2026-12-10T10:09:00Z")]), null);
    assert.equal(matchOfLog(state("BotBattle"), [right]), null, "una coda che non si registra resta fuori");
  });

  test("recupero dai registri: una volta sola, e resta dopo il riavvio", () => {
    const game = tmp();
    fs.mkdirSync(path.join(game, "MatchLog"));
    fs.writeFileSync(path.join(game, "MatchLog", "20261210.jsonl"), log());
    fs.writeFileSync(path.join(game, "MatchLog", "rotto.jsonl"), "{non json\n");
    const dir = tmp();
    const store = new DetailStore(dir);
    const matches = [match("a", END)];
    assert.equal(backfill([game, path.join(game, "non-esiste")], matches, store), 1);
    assert.equal(backfill([game], matches, store), 0);
    const again = new DetailStore(dir);
    again.load();
    assert.equal(again.list.length, 1);
    assert.equal(again.list[0].seconds, 360);
    assert.deepEqual(again.list[0].locations, ["LN0159", null, null]);
    assert.equal(backfill([game], matches, again), 0);
  });

  test("una riga rotta nell'archivio si salta", () => {
    const dir = tmp();
    fs.writeFileSync(path.join(dir, "details.jsonl"), '{"id":"x"}\nnon json\n');
    const store = new DetailStore(dir);
    store.load();
    assert.equal(store.list.length, 0);
  });
});
