/**
 * Test della slide di OmniMeta Shop nella home (28/11/2026): `node --test src/lib/shopSlide.test.ts`.
 * Tutte e otto le lingue, nessun campo vuoto, l'immagine c'è, il francese ha lo spazio insecabile prima dei due punti, e il
 * testo dice nelle prime due righe che gli acquisti non sono aperti (sul telefono il testo si ferma a due righe).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { SHOP_URL, shopSlideLabels } from "./shopSlide.ts";

// le lingue del sito (i18n.ts non si importa: carica i dizionari)
const locales = ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"] as const;

test("otto lingue, campi pieni", () => {
  assert.deepEqual(Object.keys(shopSlideLabels).sort(), [...locales].sort());
  for (const l of locales) {
    const s = shopSlideLabels[l as keyof typeof shopSlideLabels];
    for (const [k, v] of Object.entries(s)) assert.ok(typeof v === "string" && v.trim().length > 0, `${l}.${k}`);
  }
});

test("che gli acquisti non sono aperti sta nelle prime 95 lettere (due righe sul telefono)", () => {
  const mark: Record<string, RegExp> = {
    en: /buying isn't open yet/,
    it: /gli acquisti non sono ancora aperti/,
    es: /las compras aún no están abiertas/,
    fr: /pas encore les achats/,
    pt: /as compras ainda não abriram/,
    de: /Kaufen noch nicht/,
    ru: /покупать пока нельзя/,
    "zh-cn": /还不能购买/,
  };
  for (const l of locales) {
    const text = shopSlideLabels[l as keyof typeof shopSlideLabels].text;
    const m = mark[l].exec(text);
    assert.ok(m, l);
    assert.ok(m.index + m[0].length <= 95, `${l}: troppo in fondo`);
  }
});

test("francese con lo spazio insecabile prima dei due punti", () => {
  const fr = shopSlideLabels.fr;
  for (const v of Object.values(fr)) assert.doesNotMatch(v, /[^  ]:/);
});

test("indirizzo e immagine", () => {
  assert.equal(SHOP_URL, "https://omnimeta.shop/login");
  assert.ok(fs.existsSync(new URL("../../public/media/omnimeta-shop-slide.webp", import.meta.url)));
});
