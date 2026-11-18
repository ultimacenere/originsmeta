// Ricerca (19/11/2026): dove sta davvero l'illustrazione nel riquadro delle magie in un fotogramma con una magia nota.
// node scripts/panel-fit.mjs <jpg> <chiave> : prova x, y, larghezza (alt = larghezza × 150/253) e stampa le migliori.
import "./ts-hooks.mjs";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { artVector, bestMatch, loadRefs, PREVIEW_ART, windowContent } from "../src/shared/recognize.ts";
const root = path.resolve(import.meta.dirname, "..");
const sharp = createRequire(path.join(root, "..", "package.json"))("sharp");
const refs = loadRefs(JSON.parse(fs.readFileSync(path.join(root, "src", PREVIEW_ART), "utf8")));
const [file, key] = process.argv.slice(2);
const ref = refs.find((r) => r.key === key);
const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const img = { data, width: info.width, height: info.height, channels: 3 };
const content = windowContent(img, false);
const res = [];
for (let w = 100; w <= Math.min(420, img.width / 3); w += 6)
  for (let x = 0; x <= 400; x += 4)
    for (let y = 100; y <= 480; y += 4) {
      const h = (w * 150) / 253;
      const v = artVector(img, { x, y, w, h });
      let s = 0;
      for (let i = 0; i < v.length; i++) s += v[i] * ref.v[i];
      res.push({ x, y, w, h: Math.round(h), s });
    }
res.sort((a, b) => b.s - a.s);
const top = res[0];
const m = bestMatch(artVector(img, top), refs);
console.log(path.basename(file), `${img.width}x${img.height}`, "content", JSON.stringify(content), "migliore", JSON.stringify({ ...top, s: +top.s.toFixed(3) }), "tutte:", m.best, m.score.toFixed(3), "distacco", m.margin.toFixed(3));
console.log("  in unità del riquadro (2000×1125) rispetto al bordo sinistro e alto dell'area interna, scala", (top.w / 253).toFixed(3), ": x", ((top.x - content.x) / (top.w / 253)).toFixed(0), "y", ((top.y - content.y) / (top.w / 253)).toFixed(0), "| altezza/1125 =", (content.h / 1125).toFixed(3), "larghezza/2000 =", (content.w / 2000).toFixed(3));
