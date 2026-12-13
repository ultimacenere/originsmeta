import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { DEFAULT_CUSTOM } from "../main/panelLayout";
import type { DeckTrackerView, PanelCustom, PanelTemplate } from "../shared/types";
import { createDeckRenderer, type PanelSide } from "./deckRender";

/** La radice del pannello quanto basta a `paint`: qui si guarda solo l'HTML. */
function html(view: PanelSide, layout: PanelTemplate, v: DeckTrackerView): string {
  const root = { innerHTML: "", classList: { add() {}, remove() {}, toggle() {} }, style: { setProperty() {} }, querySelectorAll: () => [] };
  createDeckRenderer({ view, lang: "it", inWindow: true }).paint(root as unknown as HTMLElement, layout, v, "");
  return root.innerHTML;
}
const VIEW: DeckTrackerView = {
  deck: { name: "Prova", legendary: null, cards: [] },
  record: null,
  scanner: true,
  live: {
    inMatch: true, round: 3, deckLeft: 18, life: { me: 2, opp: 1 }, mana: { me: null, opp: null }, direction: null,
    opponent: { deckLeft: 18, legendary: null, seen: [] },
    towers: { me: [20, 12, 5], opp: [20, 20, 20] },
    graveyard: { me: [], opp: [] },
  },
  updatedAt: "2026-12-13T22:00:00Z",
};
const rounds = (h: string) => h.split('class="mround"').length - 1;
const custom = (c: Partial<PanelCustom>): DeckTrackerView => ({ ...VIEW, custom: { ...DEFAULT_CUSTOM, ...c } });

describe("barriere nei pannelli (13/12/2026)", () => {
  for (const layout of ["classic", "strips", "columns"] as const)
    for (const view of ["me", "opp"] as const)
      test(`${layout}, ${view}: accese come prima, spente senza fascia e col round accanto al logo`, () => {
        const on = html(view, layout, VIEW);
        assert.match(on, /class="mtowers"/);
        assert.equal(rounds(on), 1);
        const off = html(view, layout, { ...VIEW, showBarriers: false });
        assert.doesNotMatch(off, /mtowers|mstrip/);
        assert.equal(rounds(off), 1);
      });
  test("Personalizzato: l'interruttore generale toglie barre e segmenti", () => {
    assert.match(html("opp", "custom", custom({})), /mtowers/);
    assert.doesNotMatch(html("opp", "custom", { ...custom({}), showBarriers: false }), /mtowers|mstrip|class="pips"/);
  });
  test("Personalizzato: la spunta di un lato toglie le barre solo di quel lato", () => {
    const v = custom({ opp: { ...DEFAULT_CUSTOM.opp, life: false } });
    assert.doesNotMatch(html("opp", "custom", v), /mtowers|class="pips"/);
    assert.match(html("me", "custom", v), /mtowers/);
  });
});
