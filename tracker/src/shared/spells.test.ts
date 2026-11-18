/**
 * Magie lette dal riquadro in alto a sinistra: i casi in cui la 0.5.4 le perde o le dà al giocatore sbagliato (analisi
 * del 19/11/2026, `_analisi_profonda_2026-11-19/tracker-magie.md`). `npm test` nella cartella tracker/.
 * Ogni test dice il comportamento giusto; sulla 0.5.4 (origin/main a5d008d) falliscono tutti.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { reconstruct, spellPlays, type CardInfo, type ScanFrame } from "./reconstruct";
import { BOARD_SLOTS } from "./recognize";

const SEARING = "C00026_SB";
const AXE = "C00015_SB";
const DARK_OMEN = "C00028_SB";
const BOOK = "C00167_SB";
const LEGION = "C00042_SC";

const info: CardInfo = { token: () => false, legendary: (k) => k === LEGION || k === "L_OPP" };
const empty = () => BOARD_SLOTS.map(() => null as string | null);
const f = (ms: number, mana: number | null, extra: Partial<ScanFrame>): ScanFrame => ({ ms, board: empty(), vs: null, maxMana: mana, ...extra });

test("una lettura sbagliata di un fotogramma in mezzo alla stessa rivelazione non la conta due volte", () => {
  // Searing Light dell'avversario resta nel riquadro 3 secondi; a metà un fotogramma si legge Axe Throw (animazione)
  const frames = [
    f(0, 4, { phase: "reveal", spell: SEARING }),
    f(500, 4, { phase: "reveal", spell: SEARING }),
    f(1000, 4, { phase: "reveal", spell: AXE }),
    f(1500, 4, { phase: "reveal", spell: SEARING }),
    f(2000, 4, { phase: "reveal", spell: SEARING }),
  ];
  assert.deepEqual(spellPlays(frames, 3, info), [{ turn: 3, me: false, card: SEARING, lane: 0 }]);
});

test("una mia magia vista in pianificazione ma rimasta in mano non ruba la stessa magia dell'avversario", () => {
  // pianificazione: passo il mouse su Searing Light (o scelgo il bersaglio e annullo): il riquadro la mostra, la mano no
  const frames = [
    f(0, 4, { phase: "plan", hand: [SEARING, "A"], spell: null }),
    f(500, 4, { phase: "plan", hand: [SEARING, "A"], spell: SEARING }),
    f(1000, 4, { phase: "plan", hand: [SEARING, "A"], spell: null }),
    f(1500, 4, { phase: "plan", hand: [SEARING, "A"], spell: null }),
    // rivelazione: la Searing Light è dell'avversario, la mia è ancora in mano
    f(4000, 4, { phase: "reveal", hand: [SEARING, "A"], spell: SEARING }),
    f(4500, 4, { phase: "reveal", hand: [SEARING, "A"], spell: SEARING }),
  ];
  const deck: CardInfo = { ...info, myDeck: () => [SEARING, "A"] };
  assert.deepEqual(spellPlays(frames, 3, deck), [{ turn: 3, me: false, card: SEARING, lane: 0 }]);
});

test("con Spellbook nel mio mazzo le magie dell'avversario che non sono mai state nella mia mano restano sue", () => {
  // io: mazzo con Spellbook (genera magie). L'avversario gioca Dark Omen: mai vista nella mia mano, mai mirata da me
  const frames = [
    f(0, 4, { phase: "plan", hand: ["A", "B"], spell: null }),
    f(500, 4, { phase: "plan", hand: ["A", "B"], spell: null }),
    f(4000, 4, { phase: "reveal", hand: ["A", "B"], spell: DARK_OMEN }),
    f(4500, 4, { phase: "reveal", hand: ["A", "B"], spell: DARK_OMEN }),
  ];
  const caster: CardInfo = { ...info, myDeck: () => [BOOK, "A", "B"], makesSpells: (k) => k === BOOK };
  assert.deepEqual(spellPlays(frames, 4, caster), [{ turn: 4, me: false, card: DARK_OMEN, lane: 0 }]);
});

test("Spellbook dell'avversario rivisto a ogni round per il suo effetto conta una giocata, non una per round", () => {
  // round 3: l'avversario gioca Spellbook; nei round 4, 5, 6 il riquadro la rimostra all'inizio del round (effetto)
  const frames: ScanFrame[] = [f(0, 3, { phase: "plan", hand: ["A"] }), f(500, 3, { phase: "plan", hand: ["A"] })];
  for (let r = 3; r <= 6; r++) {
    const t = r * 60_000;
    frames.push(f(t, r + 1, { phase: "plan", hand: ["A"] }), f(t + 500, r + 1, { phase: "plan", hand: ["A"] }), f(t + 1000, r + 1, { phase: "plan", hand: ["A"] }));
    frames.push(f(t + 20_000, r + 1, { phase: "reveal", hand: ["A"] }), f(t + 20_500, r + 1, { phase: "reveal", hand: ["A"] }), f(t + 21_000, r + 1, { phase: "reveal", hand: ["A"] }));
    frames.push(f(t + 22_000, r + 1, { phase: "reveal", spell: BOOK }), f(t + 22_500, r + 1, { phase: "reveal", spell: BOOK }));
  }
  const m = reconstruct(frames, { ...info, myDeck: () => ["A"], recurring: (k) => k === BOOK });
  assert.equal(m.plays.filter((p) => !p.me && p.card === BOOK).length, 1);
});

test("la mia Leggendaria magia senza prova non diventa la Leggendaria dell'avversario", () => {
  // nessuna schermata VS letta (dal 10/11 il gioco non l'ha più); la mano non si legge (finestra piccola): la mia
  // Legion of the Dead si rivela al round 6
  const frames: ScanFrame[] = [
    f(0, 2, { board: Object.assign(empty(), { 9: "A" }) }),
    f(500, 2, { board: Object.assign(empty(), { 9: "A" }) }),
    f(60_000, 7, { phase: "plan" }),
    f(60_500, 7, { phase: "plan" }),
    f(80_000, 7, { phase: "reveal", spell: LEGION }),
    f(80_500, 7, { phase: "reveal", spell: LEGION }),
  ];
  const m = reconstruct(frames, { ...info, myDeck: () => [LEGION, "A"] });
  assert.notEqual(m.oppLegendary, LEGION);
});
