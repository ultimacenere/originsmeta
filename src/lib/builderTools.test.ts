import assert from "node:assert/strict";
import { describe, test } from "node:test";
import type { BuilderCard } from "./deckrules";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const T: typeof import("./builderTools") = await import("./builderTools.ts");

const card = (slug: string, x: Partial<BuilderCard> = {}): BuilderCard => ({ slug, name: slug, type: "unit", legendary: false, mana: 2, power: 2, health: 2, sagaLabel: "", ...x });
const pool = [card("leg", { legendary: true, mana: 5 }), card("a", { mana: 1 }), card("b", { mana: 12 }), card("s", { type: "spell", mana: 3, power: undefined, health: undefined }), card("hare", { mana: 5, power: 4, health: 1, next: { mana: 4, power: 4, health: 1 } })];
const lookup = (s: string) => pool.find((c) => c.slug === s);

describe("builderTools", () => {
  test("valori della patch annunciata e valori di prima", () => {
    const hare = lookup("hare")!;
    assert.equal(T.viewCard(hare, false), hare);
    const n = T.viewCard(hare, true);
    assert.deepEqual([n.mana, n.was?.mana, n.costChanged, n.statsChanged], [4, 5, true, false]);
    const p = T.viewCard(card("x", { power: 3, prev: { mana: 2, power: 2, health: 2 } }), false);
    assert.deepEqual([p.statsChanged, p.costChanged, p.was?.power], [true, false, 2]);
    assert.equal(T.isChanged(T.viewCard(card("x", { next: { mana: 2, power: 2, health: 2, note: "n" } }), true)), true);
  });
  test("curva, media e conteggi", () => {
    const s = T.deckSummary({ legendary: "leg", cards: ["a", "b", "s"] }, lookup);
    assert.equal(s.curve.length, 11);
    assert.deepEqual([s.curve[1], s.curve[3], s.curve[5], s.curve[10]], [2, 2, 1, 2]);
    assert.equal(s.average, (5 + 2 + 24 + 6) / 7);
    assert.deepEqual([s.units, s.spells, s.low], [2, 1, 2]);
    assert.equal(T.deckSummary({ legendary: null, cards: [] }, lookup).average, 0);
  });
  test("differenze fra due mazzi", () => {
    assert.deepEqual(T.deckDiff({ legendary: "leg", cards: ["a", "b"] }, { legendary: "leg", cards: ["b", "s"] }), { onlyA: ["a"], common: ["leg", "b"], onlyB: ["s"] });
  });
  test("bozze: senza doppioni, con un tetto, tolleranti", () => {
    assert.deepEqual(T.parseDrafts("rotto"), []);
    assert.deepEqual(T.parseDrafts('[{"code":"x","at":1},null,{"at":2}]'), [{ code: "x", at: 1 }]);
    let l = T.addDraft([], "a", 1);
    l = T.addDraft(l, "b", 2);
    l = T.addDraft(l, "a", 3);
    assert.deepEqual(l, [{ code: "a", at: 3 }, { code: "b", at: 2 }]);
    for (let i = 0; i < 50; i++) l = T.addDraft(l, `c${i}`, i);
    assert.equal(l.length, T.DRAFTS_MAX);
  });
});
