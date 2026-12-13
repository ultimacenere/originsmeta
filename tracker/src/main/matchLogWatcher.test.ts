import { describe, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { MatchLogWatcher, RESULT_WAIT_MS } from "./matchLogWatcher";
import type { MatchLogState } from "../../../src/lib/tracker/matchlog";

function setup() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "om-matchlog-"));
  const dir = path.join(root, "MatchLog");
  fs.mkdirSync(dir);
  return { root, dir };
}
const line = (o: object) => JSON.stringify(o) + "\n";
const MATCH = line({ t: "match", utc: "2026-11-16T10:00:00Z", logId: "id-1", queue: "Ranked", localSeat: 0, players: [{ seat: 0, rank: "Recruit III", deck: { name: "", cards: [{ base: "C00046_MC" }] } }, { seat: 1, name: "0123456789abcdef", deck: null }] });

describe("osservatore del registro", () => {
  test("segue il file mentre il gioco scrive, anche una riga a metà, e manda la fine una volta", () => {
    const { root, dir } = setup();
    let t = 0;
    const w = new MatchLogWatcher([root], () => t);
    const states: MatchLogState[] = [];
    const ended: MatchLogState[] = [];
    w.on("state", (s) => states.push(s));
    w.on("ended", (s) => ended.push(s));
    w.tick(); // niente latest.json: nessun errore
    fs.writeFileSync(path.join(dir, "latest.json"), JSON.stringify({ file: "a.jsonl", schemaVersion: 1 }));
    fs.writeFileSync(path.join(dir, "a.jsonl"), MATCH + '{"t":"phase","utc":"x","round":1,"pha');
    w.tick();
    assert.equal(states.at(-1)?.queue, "Ranked");
    assert.equal(states.at(-1)?.round, 0);
    fs.appendFileSync(path.join(dir, "a.jsonl"), 'se":"placement"}\n' + line({ t: "end", utc: "2026-11-16T10:05:00Z", outcome: "Win", reason: "Normal", round: 7 }));
    w.tick();
    assert.equal(states.at(-1)?.round, 1);
    assert.equal(ended.length, 0, "aspetta la riga result");
    t += RESULT_WAIT_MS;
    w.tick();
    w.tick();
    assert.equal(ended.length, 1);
    assert.equal(ended[0].end?.outcome, "Win");
  });
  test("con la riga result la fine parte subito; un file nuovo riparte da capo", () => {
    const { root, dir } = setup();
    const w = new MatchLogWatcher([root], () => 0);
    const ended: MatchLogState[] = [];
    w.on("ended", (s) => ended.push(s));
    fs.writeFileSync(path.join(dir, "latest.json"), JSON.stringify({ file: "a.jsonl" }));
    fs.writeFileSync(path.join(dir, "a.jsonl"), MATCH + line({ t: "end", utc: "u", outcome: "Loss", reason: "Normal", round: 5 }) + line({ t: "result", utc: "u", vp: { before: 10, after: 0 } }));
    w.tick();
    assert.equal(ended.length, 1);
    assert.equal(ended[0].result?.vp?.after, 0);
    fs.writeFileSync(path.join(dir, "latest.json"), JSON.stringify({ file: "b.jsonl" }));
    fs.writeFileSync(path.join(dir, "b.jsonl"), MATCH);
    w.tick();
    assert.equal(w.state?.end, null);
    assert.ok(w.inMatch());
  });
  test("una partita vecchia senza fine, trovata all'avvio, non è in corso; se il gioco ci riscrive sì", () => {
    const { root, dir } = setup();
    const t = Date.parse("2026-11-17T10:00:00Z");
    const w = new MatchLogWatcher([root], () => t);
    fs.writeFileSync(path.join(dir, "latest.json"), JSON.stringify({ file: "a.jsonl" }));
    fs.writeFileSync(path.join(dir, "a.jsonl"), MATCH);
    w.tick();
    assert.equal(w.inMatch(), false);
    fs.appendFileSync(path.join(dir, "a.jsonl"), line({ t: "phase", utc: "2026-11-17T10:00:00Z", round: 2, phase: "placement" }));
    w.tick();
    assert.equal(w.inMatch(), true);
  });
  test("latest.json con un percorso: ignorato", () => {
    const { root, dir } = setup();
    const w = new MatchLogWatcher([root], () => 0);
    fs.writeFileSync(path.join(dir, "latest.json"), JSON.stringify({ file: "../../segreto.jsonl" }));
    w.tick();
    assert.equal(w.state, null);
  });
});
