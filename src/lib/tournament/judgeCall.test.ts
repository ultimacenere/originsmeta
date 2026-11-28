/**
 * Chiamata dell'arbitro (28/11/2026, judgeCall.ts): coda «Da sistemare», attesa fra due chiamate, nota, testi nelle otto
 * lingue e numeri uguali al blocco CHIAMATA DELL'ARBITRO di supabase/schema.sql. `npm test`.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
// TypeScript segnala TS5097 sulle due righe seguenti e le ignoriamo apposta, come in src/lib/deckrules.test.ts.
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { JUDGE_CALL_REPEAT_MINUTES, JUDGE_NOTE_MAX, cleanJudgeNote, judgeCallLabels, judgeCallWait } from "./judgeCall.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { staffQueue, type QueueMatch } from "./rules.ts";

const block = (() => {
  const sql = readFileSync(new URL("../../../supabase/schema.sql", import.meta.url), "utf8");
  const at = sql.indexOf("-- ===== 28/11/2026: CHIAMATA DELL'ARBITRO =====");
  assert.ok(at >= 0, "blocco CHIAMATA DELL'ARBITRO in schema.sql");
  return sql.slice(at);
})();

const match = (id: string, over: Partial<QueueMatch> = {}): QueueMatch =>
  ({ id, round: 1, position: 0, player_a: "a", player_b: "b", status: "confirmed", ready_at: null, seen_a: null, seen_b: null, reported_at: null, ...over }) as QueueMatch;

describe("chiamata dell'arbitro", () => {
  test("numeri uguali all'SQL", () => {
    assert.match(block, new RegExp(`interval '${JUDGE_CALL_REPEAT_MINUTES} minutes'`));
    assert.match(block, new RegExp(`char_length\\(note\\) <= ${JUDGE_NOTE_MAX}`));
    assert.match(block, new RegExp(`, ${JUDGE_NOTE_MAX}\\), ''\\)`));
    assert.match(block, /raise exception 'judge_call_recent'/);
  });

  test("la chiamata va in cima alla coda, anche su una partita già chiusa", () => {
    const now = Date.parse("2026-11-28T20:00:00Z");
    const ms = [match("x", { status: "disputed", ready_at: "2026-11-28T19:00:00Z" }), match("y")];
    const q = staffQueue(ms, { now, calls: new Map([["y", { at: now - 60_000, note: "help", caller: "a" }]]) });
    assert.deepEqual(q.map((i) => [i.match.id, i.kind]), [["y", "judgeCalled"], ["x", "disputed"]]);
    assert.equal(q[0].call?.note, "help");
  });

  test("attesa fra due chiamate", () => {
    const at = "2026-11-28T20:00:00Z";
    const t = Date.parse(at);
    assert.equal(judgeCallWait(null, t), 0);
    assert.equal(judgeCallWait({ calledAt: at, handledAt: null }, t + 60_000), (JUDGE_CALL_REPEAT_MINUTES - 1) * 60_000);
    assert.equal(judgeCallWait({ calledAt: at, handledAt: null }, t + JUDGE_CALL_REPEAT_MINUTES * 60_000), 0);
    assert.equal(judgeCallWait({ calledAt: at, handledAt: at }, t), 0);
  });

  test("nota pulita", () => {
    assert.equal(cleanJudgeNote("   "), null);
    assert.equal(cleanJudgeNote(" a \n  b "), "a b");
    assert.equal(cleanJudgeNote("x".repeat(500))?.length, JUDGE_NOTE_MAX);
  });

  test("otto lingue con le stesse chiavi e gli stessi segnaposto", () => {
    const ref = judgeCallLabels.en;
    for (const [loc, l] of Object.entries(judgeCallLabels)) {
      assert.deepEqual(Object.keys(l).sort(), Object.keys(ref).sort(), loc);
      for (const k of Object.keys(ref) as (keyof typeof ref)[]) {
        const holes = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort();
        assert.deepEqual(holes(l[k]), holes(ref[k]), `${loc}.${k}`);
        assert.ok(l[k].trim(), `${loc}.${k} vuoto`);
      }
    }
    assert.equal(Object.keys(judgeCallLabels).length, 8);
  });
});
