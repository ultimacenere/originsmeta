// Prova (19/11/2026): riquadro delle magie e tasto della fase ancorati ai bordi della finestra invece che all'area 16:9 centrata.
import "./ts-hooks.mjs";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { layoutFor, loadRefs, readPhase, readSpell, windowContent, PREVIEW_ART } from "../src/shared/recognize.ts";
const root = path.resolve(import.meta.dirname, "..");
const sharp = createRequire(path.join(root, "..", "package.json"))("sharp");
const C = JSON.parse(fs.readFileSync(path.join(root, "src/cards.json"), "utf8"));
const previewRefs = loadRefs(JSON.parse(fs.readFileSync(path.join(root, "src", PREVIEW_ART), "utf8")));
for (const file of process.argv.slice(2)) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const img = { data, width: info.width, height: info.height, channels: 3 };
  const content = windowContent(img, false);
  const at = layoutFor(content);
  const left = { ...at.ui, x: content.x };
  const right = { ...at.ui, x: content.x + content.w - at.ui.w };
  console.log(path.basename(file), `${img.width}x${img.height}`, "content", JSON.stringify(content), "| centrata:", C[readSpell(img, previewRefs, at.ui)]?.n ?? "-", readPhase(img, at.ui), "| ancorata:", C[readSpell(img, previewRefs, at.ui, content)]?.n ?? "-", readPhase(img, at.ui, content));
}
