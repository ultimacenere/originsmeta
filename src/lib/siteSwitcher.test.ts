/**
 * Test della tendina dei siti nel logo (01/12/2026): `node --test src/lib/siteSwitcher.test.ts`.
 * Un solo elenco di siti (`SITES`), il sito attuale c'è una volta, ogni voce ha indirizzo https, icona in public/ e la
 * descrizione nelle otto lingue; le etichette della tendina sono in otto lingue; l'header usa la tendina al posto del link
 * del logo e il clic verso un altro sito conta `site_switch`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { CURRENT_SITE, SITES, siteSwitcherLabels } from "./siteSwitcher.ts";

// le lingue del sito (i18n.ts non si importa: carica i dizionari)
const locales = ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"] as const;
const filled = (v: unknown) => typeof v === "string" && v.trim().length > 0;

test("il sito attuale c'è una volta ed è il primo", () => {
  assert.equal(SITES.filter((s) => s.id === CURRENT_SITE).length, 1);
  assert.equal(SITES[0].id, CURRENT_SITE);
});

test("per ora OriginsMeta e OmniMeta Shop (gli altri siti si aggiungono qui)", () => {
  assert.deepEqual(
    SITES.map((s) => [s.id, s.url]),
    [
      ["originsmeta", "https://originsmeta.com"],
      ["omnimeta-shop", "https://omnimeta.shop"],
    ],
  );
});

test("id e indirizzi unici, https, nomi pieni", () => {
  assert.equal(new Set(SITES.map((s) => s.id)).size, SITES.length);
  assert.equal(new Set(SITES.map((s) => new URL(s.url).host)).size, SITES.length);
  for (const s of SITES) {
    assert.equal(new URL(s.url).protocol, "https:", s.id);
    assert.ok(filled(s.name), s.id);
  }
});

test("ogni icona esiste in public/", () => {
  for (const s of SITES) {
    assert.match(s.icon, /^\/media\/sites\/[a-z0-9-]+\.(svg|webp|png)$/, s.id);
    assert.ok(fs.existsSync(`public${s.icon}`), `${s.id}: manca public${s.icon}`);
  }
});

test("descrizioni nelle otto lingue, corte, senza a capo", () => {
  for (const s of SITES) {
    assert.deepEqual(Object.keys(s.description).sort(), [...locales].sort(), s.id);
    for (const l of locales) {
      const d = s.description[l as keyof typeof s.description];
      assert.ok(filled(d), `${s.id}.${l}`);
      assert.ok(d.length <= 80, `${s.id}.${l}: troppo lunga per una riga e mezza`);
      assert.doesNotMatch(d, /\n/, `${s.id}.${l}`);
    }
  }
});

test("etichette della tendina nelle otto lingue", () => {
  assert.deepEqual(Object.keys(siteSwitcherLabels).sort(), [...locales].sort());
  for (const l of locales) {
    const t = siteSwitcherLabels[l as keyof typeof siteSwitcherLabels];
    for (const [k, v] of Object.entries(t)) assert.ok(filled(v), `${l}.${k}`);
  }
});

test("lo shop non si presenta come aperto agli acquisti", () => {
  const shop = SITES.find((s) => s.id === "omnimeta-shop");
  assert.ok(shop);
  for (const l of locales) assert.doesNotMatch(shop.description[l as keyof typeof shop.description], /\b(buy now|compra ora|acquista)\b/i, l);
});

test("l'header usa la tendina al posto del link del logo", () => {
  const header = fs.readFileSync("src/components/Header.tsx", "utf8");
  assert.match(header, /<SiteSwitcher locale=\{locale\} siteName=\{dict\.meta\.siteName\} \/>/);
  assert.doesNotMatch(header, /<Wordmark\b/, "il logo sta dentro SiteSwitcher");
  const sw = fs.readFileSync("src/components/SiteSwitcher.tsx", "utf8");
  assert.match(sw, /data-om-event="site_switch" data-om-site=\{site\.id\}/);
  assert.match(sw, /aria-current="true"/);
  const analytics = fs.readFileSync("src/lib/analytics.ts", "utf8");
  assert.match(analytics, /site_switch: \{ site: string \};/);
  assert.match(analytics, /site_switch: \["site"\],/);
});
