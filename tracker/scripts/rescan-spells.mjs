// Analisi magie (19/11/2026): rilegge i fotogrammi di una sessione come la finestra nascosta (frames.ts) e scrive una riga
// ScanFrame per fotogramma (ms dal nome del file) con in più `dbg`: la lettura del riquadro delle magie con punteggi.
// Uso: node scripts/rescan-spells.mjs <cartella sessione> <uscita.jsonl> [--screen=2560x1440]
import "./ts-hooks.mjs";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { EXTRA_ART, layoutFor, loadRefs, readBoard, readHandAt, readLife, readMana, readPhase, readResult, readSpell, readVersus, readStartLegendary, readOppHand, windowContent, PREVIEW_ART, VARIANT_ART, VARIANT_HAND_ART, SKIN_HAND_ART, variantRefs, artVector, bestMatch, inside, isSpellKey, SPELL_PANEL, SPELL_SHIFTS, OPP_MANA_TEXT } from "../src/shared/recognize.ts";

const root = path.resolve(import.meta.dirname, "..");
const sharp = createRequire(path.join(root, "..", "package.json"))("sharp");
const j = (f) => JSON.parse(fs.readFileSync(path.join(root, "src", f), "utf8"));
const refs = [...loadRefs(j("card-art.json"), j(EXTRA_ART)), ...variantRefs(loadRefs(j(VARIANT_ART)))];
const handRefs = [...loadRefs(j("card-art-hand.json")), ...variantRefs(loadRefs(j(VARIANT_HAND_ART), j(SKIN_HAND_ART)))];
const previewRefs = loadRefs(j(PREVIEW_ART));
const spellRefs = previewRefs.filter((r) => isSpellKey(r.key));
const [dir, out] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const [screenW, screenH] = (process.argv.find((a) => a.startsWith("--screen="))?.slice(9) ?? "2560x1440").split("x").map(Number);
const SW = 2000, SH = 1125;
const ANCHOR = process.argv.includes("--anchor");
function spellDebug(img, ui) {
  let best = null;
  for (const [dx, dy] of SPELL_SHIFTS) {
    const r = inside(ui, { ...SPELL_PANEL, x: SPELL_PANEL.x + dx / SW, y: SPELL_PANEL.y + dy / SH });
    const v = artVector(img, r);
    const m = bestMatch(v, spellRefs);
    if (!best || m.score > best.m.score) best = { m, v, dx, dy };
  }
  const all = bestMatch(best.v, previewRefs);
  return { sp: best.m.best, ss: +best.m.score.toFixed(3), dx: best.dx, dy: best.dy, ab: all.best, as: +all.score.toFixed(3), am: +all.margin.toFixed(3) };
}
let layout = null;
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".jpg")).sort();
const lines = [];
for (const f of files) {
  const { data, info } = await sharp(path.join(dir, f)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const img = { data, width: info.width, height: info.height, channels: 3 };
  if (!layout || layout.w !== img.width || layout.h !== img.height) layout = { w: img.width, h: img.height, votes: [], key: "", at: null };
  layout.votes = [...layout.votes, JSON.stringify(windowContent(img, Math.abs(img.width - screenW) <= 3 && Math.abs(img.height - screenH) <= 3))].slice(-15);
  const tally = new Map();
  for (const v of layout.votes) tally.set(v, (tally.get(v) ?? 0) + 1);
  const best = [...tally].sort((a, b) => b[1] - a[1])[0][0];
  if (best !== layout.key) layout = { ...layout, key: best, at: layoutFor(JSON.parse(best)) };
  const { board, ui } = layout.at;
  const vs = readVersus(img, refs, layout.at.vs);
  const mana = readMana(img, board);
  const onBoard = mana !== null;
  const start = !(vs.me.key && vs.opp.key) && !onBoard ? readStartLegendary(img, refs, layout.at.vs).key : null;
  const h = onBoard ? readHandAt(img, handRefs, layout.at.content).slice(0, 12) : null;
  lines.push(JSON.stringify({
    ms: Number(f.slice(0, 9)), file: f, w: img.width, h: img.height,
    board: readBoard(img, refs, board).map((m) => m.key),
    vs: vs.me.key && vs.opp.key ? { me: vs.me.key, opp: vs.opp.key } : start ? { me: null, opp: start } : null,
    maxMana: mana ? mana.max : null,
    result: readResult(img, ui),
    ...(onBoard ? { hand: h.map((c) => c.key), handX: h.map((c) => c.x), life: readLife(img, board), mana: { me: mana, opp: readMana(img, board, OPP_MANA_TEXT) }, oppHand: readOppHand(img, ui), spell: readSpell(img, previewRefs, ui, ANCHOR ? layout.at.content : undefined), phase: readPhase(img, ui, ANCHOR ? layout.at.content : undefined) } : {}),
    // la lettura del riquadro anche fuori dal tabellone (mana non letto), per contare le magie perse per quel motivo
    dbg: { ...spellDebug(img, ui), phase: readPhase(img, ui, ANCHOR ? layout.at.content : undefined), spellAny: readSpell(img, previewRefs, ui, ANCHOR ? layout.at.content : undefined) },
  }));
}
fs.writeFileSync(out, lines.join("\n") + "\n");
console.log(`${path.basename(dir)}: ${files.length} fotogrammi`);
