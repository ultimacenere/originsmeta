/**
 * Test della slide di OriginsMeta Tracker 2.0 nella home (03/12/2026): `node --test src/lib/tracker2Slide.test.ts`.
 * Tutte e otto le lingue, nessun campo vuoto, il francese con lo spazio insecabile prima dei due punti, nessun testo che
 * spiega come funziona il Tracker (regola di Pierluigi del 03/12/2026), l'immagine c'è e la pagina dedicata /tracker-2
 * esiste fra le rotte delle lingue.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { TRACKER2_PATH, TRACKER2_SLIDE_IMAGE, tracker2SlideLabels } from "./tracker2Slide.ts";

// le lingue del sito (i18n.ts non si importa: carica i dizionari)
const locales = ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"] as const;

test("otto lingue, campi pieni", () => {
  assert.deepEqual(Object.keys(tracker2SlideLabels).sort(), [...locales].sort());
  for (const l of locales) {
    const s = tracker2SlideLabels[l as keyof typeof tracker2SlideLabels];
    for (const [k, v] of Object.entries(s)) assert.ok(typeof v === "string" && v.trim().length > 0, `${l}.${k}`);
    assert.equal(s.title, "OriginsMeta Tracker 2.0", `${l}: il titolo è il nome dell'app`);
    assert.match(s.kicker, /0\.9/, `${l}: il kicker dice la versione del gioco`);
  }
});

test("francese con lo spazio insecabile prima dei due punti", () => {
  for (const v of Object.values(tracker2SlideLabels.fr)) assert.doesNotMatch(v, /[^  ]:/);
});

test("mai come funziona: niente file, registri, schermo, OCR né API", () => {
  const banned = /\b(?:file|files|log|ocr|api|scanner|json|ini)\b|registro|schermo|screen|écran|pantalla|tela|Bildschirm|экран|屏幕|文件|日志/i;
  for (const l of locales) for (const v of Object.values(tracker2SlideLabels[l as keyof typeof tracker2SlideLabels])) assert.doesNotMatch(v, banned, l);
});

test("immagine e pagina dedicata", () => {
  assert.ok(fs.existsSync(new URL(`../../public${TRACKER2_SLIDE_IMAGE}`, import.meta.url)), TRACKER2_SLIDE_IMAGE);
  assert.equal(TRACKER2_PATH, "/tracker-2");
  const app = new URL("../app/[locale]/", import.meta.url);
  const groups = fs.readdirSync(app, { withFileTypes: true }).filter((e) => e.isDirectory() && e.name.startsWith("("));
  assert.ok(
    groups.some((g) => fs.existsSync(new URL(`${g.name}${TRACKER2_PATH}/page.tsx`, app))),
    `manca la pagina ${TRACKER2_PATH} sotto src/app/[locale]/(…)`,
  );
});
