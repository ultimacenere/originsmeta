/**
 * Test del popup "Il Market è aperto!!" (16/12/2026): `node --test src/lib/shopPromo.test.ts`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { SHOP_PROMO, SHOP_PROMO_SEEN_KEY, shopPromoText } from "./shopPromo.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { PROMO_SEEN_KEY } from "./tournamentPromo.ts";

const locales = ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"] as const;

test("otto lingue, campi pieni", () => {
  assert.deepEqual(Object.keys(shopPromoText).sort(), [...locales].sort());
  for (const l of locales) for (const [k, v] of Object.entries(shopPromoText[l])) assert.ok(typeof v === "string" && v.trim().length > 0, `${l}.${k}`);
});

test("il titolo è quello chiesto e ogni lingua nomina lo shop", () => {
  assert.equal(shopPromoText.it.title, "Il Market è aperto!!");
  for (const l of locales) assert.match(shopPromoText[l].pitch, /OmniMeta Shop/, l);
});

test("memoria separata da quella del popup di un torneo; id leggibile o spento", () => {
  assert.notEqual(SHOP_PROMO_SEEN_KEY, PROMO_SEEN_KEY);
  assert.ok(SHOP_PROMO === null || /^[a-z0-9-]+$/.test(SHOP_PROMO));
});

test("il layout lo monta verso la home dello shop", () => {
  const layout = fs.readFileSync(new URL("../app/[locale]/layout.tsx", import.meta.url), "utf8");
  assert.match(layout, /<ShopPromoDialog id=\{SHOP_PROMO\} href=\{SHOP_HOME_URL\} text=\{shopPromoText\[l\]\} \/>/);
});
