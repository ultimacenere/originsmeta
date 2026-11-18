// Analisi magie (19/11/2026): sulle letture di rescan-spells.mjs conta, sessione per sessione, le magie lette e i casi
// a rischio (lette fuori dal tabellone, file interrotte, fase che sfarfalla, magie in mano durante la rivelazione).
// Uso: node scripts/analyze-spells.mjs <cartella delle letture> <cartella delle sessioni> [--list]
import "./ts-hooks.mjs";
import fs from "node:fs";
import path from "node:path";
import { splitMatches, reconstruct, SPELL_GAP_MS } from "../src/shared/reconstruct.ts";
import { isSpellKey } from "../src/shared/recognize.ts";

const root = path.resolve(import.meta.dirname, "..");
const CARDS = JSON.parse(fs.readFileSync(path.join(root, "src/cards.json"), "utf8"));
const name = (k) => CARDS[k]?.n ?? k;
const [scanDir, sessDir] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const LIST = process.argv.includes("--list");
// --gate: come la finestra nascosta corretta (19/11/2026), magia e fase anche senza mana se il tabellone ha carte
const GATE = process.argv.includes("--gate");
const T = { frames: 0, onBoard: 0, spellFrames: 0, spellOffBoardFrames: 0, revealRuns: 0, planRuns: 0, runs1: 0, lostOffBoardRuns: 0, splitRuns: 0, phaseFlicker: 0, planNoLeave: 0, revealInHand: 0, nearMiss: 0, matches: 0, matchesNoDeck: 0, me: 0, opp: 0, oppInMyDeck: 0 };
const L = { lostOffBoard: [], split: [], planNoLeave: [], revealInHand: [], runs1: [], nearMiss: [], plays: [] };

function runsOf(list, key) {
  const out = [];
  let cur = null;
  for (const f of list) {
    const k = key(f);
    if (!k) continue;
    if (cur && cur.key === k && f.ms - cur.last <= SPELL_GAP_MS) {
      cur.n++;
      cur.last = f.ms;
      cur.frames.push(f);
      continue;
    }
    cur = { key: k, n: 1, first: f.ms, last: f.ms, frames: [f] };
    out.push(cur);
  }
  return out;
}

for (const file of fs.readdirSync(scanDir).filter((f) => f.endsWith(".jsonl")).sort()) {
  const sess = file.replace(/\.jsonl$/, "");
  const frames = fs
    .readFileSync(path.join(scanDir, file), "utf8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l))
    .map((f) => (GATE && f.maxMana === null && f.board.some(Boolean) ? { ...f, spell: f.dbg.spellAny, phase: f.dbg.phase } : f));
  const evFile = path.join(sessDir, sess, "events.jsonl");
  const events = fs.existsSync(evFile) ? fs.readFileSync(evFile, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)) : [];
  T.frames += frames.length;
  T.onBoard += frames.filter((f) => f.maxMana !== null).length;
  T.spellFrames += frames.filter((f) => f.spell).length;
  T.spellOffBoardFrames += frames.filter((f) => f.maxMana === null && f.dbg.spellAny).length;

  const onRuns = runsOf(frames, (f) => f.spell);
  // 1) magie lette solo nei fotogrammi senza mana (la finestra nascosta non le cerca: frames.ts:214), dopo il primo mana
  const firstMana = frames.findIndex((f) => f.maxMana !== null);
  const offRuns = firstMana < 0 ? [] : runsOf(frames.slice(firstMana + 1), (f) => (f.maxMana === null ? f.dbg.spellAny : null)).filter((r) => r.n >= 2);
  const lostOff = offRuns.filter((r) => !onRuns.some((o) => o.key === r.key && o.first <= r.last + SPELL_GAP_MS && o.last >= r.first - SPELL_GAP_MS));
  T.lostOffBoardRuns += lostOff.length;
  for (const r of lostOff) L.lostOffBoard.push(`${sess} ${r.frames[0].file}..${r.frames[r.frames.length - 1].file} ${name(r.key)} n=${r.n} fase=${r.frames.map((f) => f.dbg.phase[0]).join("")}`);

  // 2) file interrotte da un fotogramma di un'altra magia: A A X A A entro 3 s diventano due rivelazioni (spellRuns)
  const revealOnly = runsOf(frames.filter((f) => f.phase !== "plan"), (f) => f.spell);
  T.revealRuns += revealOnly.filter((r) => r.n >= 2).length;
  for (let i = 0; i + 2 < revealOnly.length; i++) {
    const [a, x, b] = [revealOnly[i], revealOnly[i + 1], revealOnly[i + 2]];
    if (a.key === b.key && x.key !== a.key && x.n === 1 && a.n >= 2 && b.n >= 2 && b.first - a.last <= SPELL_GAP_MS) {
      T.splitRuns++;
      L.split.push(`${sess} ${a.frames[0].file} ${name(a.key)} n=${a.n} | ${name(x.key)} ${x.frames[0].file} | ${b.frames[0].file} n=${b.n}`);
    }
  }
  for (const r of revealOnly.filter((r) => r.n === 1)) {
    T.runs1++;
    L.runs1.push(`${sess} ${r.frames[0].file} ${name(r.key)} ss=${r.frames[0].dbg.ss} am=${r.frames[0].dbg.am}`);
  }

  // 3) fase: un "plan" isolato fra due fotogrammi di rivelazione mentre il riquadro mostra una magia
  frames.forEach((f, i) => {
    if (f.phase === "plan" && f.spell && frames[i - 1]?.phase === "reveal" && frames[i + 1]?.phase === "reveal") T.phaseFlicker++;
  });

  // 4) magie viste in pianificazione che poi non lasciano la mia mano (anteprima, bersaglio annullato?)
  const planRuns = runsOf(frames.filter((f) => f.phase === "plan"), (f) => f.spell);
  T.planRuns += planRuns.length;
  for (const r of planRuns) {
    const i0 = frames.indexOf(r.frames[0]);
    const before = frames.slice(Math.max(0, i0 - 6), i0 + 1).filter((f) => f.hand).map((f) => f.hand.filter((k) => k === r.key).length);
    let j = frames.indexOf(r.frames[r.frames.length - 1]);
    while (j + 1 < frames.length && frames[j + 1].phase === "plan") j++;
    const after = frames.slice(Math.max(0, j - 2), j + 1).filter((f) => f.hand).map((f) => f.hand.filter((k) => k === r.key).length);
    const left = before.length && after.length ? Math.max(...before) - Math.min(...after) : null;
    if (left === 0) {
      T.planNoLeave++;
      L.planNoLeave.push(`${sess} ${r.frames[0].file}..${r.frames[r.frames.length - 1].file} ${name(r.key)} n=${r.n} mano prima=${before} dopo=${after}`);
    }
  }

  // 5) magie in rivelazione mentre la stessa carta è nella mia mano in tutti i fotogrammi della fila
  for (const r of revealOnly.filter((r) => r.n >= 2)) {
    if (r.frames.every((f) => f.hand?.includes(r.key))) {
      T.revealInHand++;
      L.revealInHand.push(`${sess} ${r.frames[0].file}..${r.frames[r.frames.length - 1].file} ${name(r.key)} n=${r.n}`);
    }
  }

  // 6) quasi letture: un fotogramma del tabellone senza magia accanto a uno con la magia che la lettura migliore indica
  frames.forEach((f, i) => {
    if (f.spell || f.maxMana === null) return;
    const nb = [frames[i - 1], frames[i + 1]].find((g) => g?.spell && g.spell === f.dbg.sp);
    if (nb && f.dbg.ss >= 0.5) {
      T.nearMiss++;
      L.nearMiss.push(`${sess} ${f.file} ${name(f.dbg.sp)} ss=${f.dbg.ss} tutte:${name(f.dbg.ab)} ${f.dbg.as}/${f.dbg.am}`);
    }
  });

  // 7) partite: le magie che reconstruct dà a me e all'avversario, col mazzo della partita (eventi "match")
  const decks = events.filter((e) => e.t === "match").map((e) => ({ ms: e.ms, cards: e.cards }));
  for (const piece of splitMatches(frames)) {
    const endMs = piece[piece.length - 1].ms;
    const ev = decks.find((d) => d.ms >= piece[0].ms && d.ms <= endMs + 15 * 60_000) ?? null;
    const info = { token: (k) => CARDS[k]?.t === "token", legendary: (k) => CARDS[k]?.l === 1, myDeck: () => ev?.cards ?? null, makesSpells: (k) => CARDS[k]?.sp === 1 };
    const m = reconstruct(piece, info);
    if (!m.turns) continue;
    T.matches++;
    if (!ev) T.matchesNoDeck++;
    const sp = m.plays.filter((p) => isSpellKey(p.card));
    T.me += sp.filter((p) => p.me).length;
    T.opp += sp.filter((p) => !p.me).length;
    T.oppInMyDeck += sp.filter((p) => !p.me && ev?.cards.includes(p.card)).length;
    L.plays.push(`${sess} ${piece[0].file}..${piece[piece.length - 1].file} round=${m.turns} mazzo=${ev ? "sì" : "NO"} completa=${m.complete} ${sp.map((p) => `T${p.turn}:${p.me ? "ME" : "OPP"}:${name(p.card)}${!p.me && ev?.cards.includes(p.card) ? "(!mazzo mio)" : ""}`).join(" ") || "-"}`);
  }
}
console.log(JSON.stringify(T, null, 1));
if (LIST) for (const [k, v] of Object.entries(L)) {
  console.log(`\n== ${k} (${v.length})`);
  for (const x of v) console.log("  " + x);
}
