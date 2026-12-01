/**
 * Test della tendina dei siti nel logo (01/12/2026): `node --test src/lib/siteSwitcher.test.ts`.
 * Un solo elenco di siti (`SITES`), il sito attuale c'è una volta, ogni voce ha indirizzo https e il logo in public/ (nella
 * tendina solo i loghi, niente descrizioni); le etichette della tendina sono in otto lingue; l'header usa la tendina al
 * posto del link del logo e il clic verso un altro sito conta `site_switch`.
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

test("ogni logo esiste in public/, con le misure del file", () => {
  for (const s of SITES) {
    assert.match(s.logo.src, /^\/media\/[a-z0-9/-]+\.(svg|webp|png)$/, s.id);
    const file = `public${s.logo.src}`;
    assert.ok(fs.existsSync(file), `${s.id}: manca ${file}`);
    assert.ok(s.logo.width > s.logo.height, `${s.id}: il logo è la scritta intera, non l'icona quadrata`);
    if (file.endsWith(".svg")) {
      const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(fs.readFileSync(file, "utf8"));
      assert.ok(vb, s.id);
      assert.ok(Math.abs(Number(vb[1]) / Number(vb[2]) - s.logo.width / s.logo.height) < 0.02, `${s.id}: proporzioni diverse dal file`);
    }
  }
});

test("lo shop usa il logo nuovo a graffiti (1/12/2026), non il simbolo «In custodia»", () => {
  const shop = SITES.find((s) => s.id === "omnimeta-shop");
  assert.ok(shop);
  const svg = fs.readFileSync(`public${shop.logo.src}`, "utf8");
  assert.match(svg, /viewBox="0 0 752 205\.1"/);
  assert.match(svg, /id="oro"/, "«SHOP» color oro");
});

test("etichette della tendina nelle otto lingue", () => {
  assert.deepEqual(Object.keys(siteSwitcherLabels).sort(), [...locales].sort());
  for (const l of locales) {
    const t = siteSwitcherLabels[l as keyof typeof siteSwitcherLabels];
    for (const [k, v] of Object.entries(t)) assert.ok(filled(v), `${l}.${k}`);
  }
});

test("l'header usa la tendina al posto del link del logo; nella tendina solo i loghi", () => {
  const header = fs.readFileSync("src/components/Header.tsx", "utf8");
  assert.match(header, /<SiteSwitcher locale=\{locale\} siteName=\{dict\.meta\.siteName\} \/>/);
  assert.doesNotMatch(header, /<Wordmark\b/, "il logo sta dentro SiteSwitcher");
  const sw = fs.readFileSync("src/components/SiteSwitcher.tsx", "utf8");
  assert.match(sw, /data-om-event="site_switch" data-om-site=\{site\.id\}/);
  assert.match(sw, /aria-current="true"/);
  assert.match(sw, /alt=\{site\.name\}/, "il nome del sito sta nell'alt del logo");
  assert.doesNotMatch(sw, /description/, "niente spiegazioni nella tendina");
  const analytics = fs.readFileSync("src/lib/analytics.ts", "utf8");
  assert.match(analytics, /site_switch: \{ site: string \};/);
  assert.match(analytics, /site_switch: \["site"\],/);
});
