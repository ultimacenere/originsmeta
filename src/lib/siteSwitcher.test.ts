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
import { CURRENT_SITE, SITES, otherSites, siteHref, siteSwitcherLabels } from "./siteSwitcher.ts";

// le lingue del sito (i18n.ts non si importa: carica i dizionari)
const locales = ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"] as const;
const filled = (v: unknown) => typeof v === "string" && v.trim().length > 0;

test("il sito attuale c'è una volta nell'elenco (l'ordine è lo stesso su ogni sito del network)", () => {
  assert.equal(SITES.filter((s) => s.id === CURRENT_SITE).length, 1);
});

test("nella tendina solo gli altri siti: al sito attuale porta la casetta", () => {
  assert.deepEqual(
    otherSites().map((s) => s.id),
    ["forevermeta", "guildrunmeta", "d5meta"],
  );
  assert.deepEqual(
    otherSites("d5meta").map((s) => s.id),
    ["originsmeta", "forevermeta", "guildrunmeta"],
  );
});

test("tutti i siti fan online del network, nello stesso ordine su ogni sito (lo shop no: ha la sua voce del menu)", () => {
  assert.deepEqual(
    SITES.map((s) => [s.id, s.url]),
    [
      ["originsmeta", "https://originsmeta.com"],
      ["forevermeta", "https://forevermeta.me"],
      ["guildrunmeta", "https://guildrunmeta.com"],
      ["d5meta", "https://d5meta.me"],
    ],
  );
});

test("il link porta alla stessa lingua quando l'altro sito ce l'ha, altrimenti alla home", () => {
  const by = (id: string) => SITES.find((s) => s.id === id)!;
  assert.equal(siteHref(by("forevermeta"), "it"), "https://forevermeta.me/it");
  assert.equal(siteHref(by("forevermeta"), "ru"), "https://forevermeta.me");
  assert.equal(siteHref(by("d5meta"), "fr"), "https://d5meta.me/fr");
  for (const s of SITES) {
    assert.ok(!s.url.endsWith("/"), `${s.id}: niente barra finale`);
    for (const l of s.locales) assert.ok((locales as readonly string[]).includes(l), `${s.id}: lingua ${l} sconosciuta`);
  }
  assert.deepEqual([...by("originsmeta").locales].sort(), [...locales].sort(), "OriginsMeta ha le sue otto lingue");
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
  assert.match(sw, /\{otherSites\(\)\.map\(/, "la tendina non mostra il sito attuale");
  assert.match(sw, /alt=\{site\.name\}/, "il nome del sito sta nell'alt del logo");
  assert.doesNotMatch(sw, /description/, "niente spiegazioni nella tendina");
  assert.match(sw, /aria-label=\{t\.home\}/, "la casetta accanto al logo ha il nome Home tradotto");
  const analytics = fs.readFileSync("src/lib/analytics.ts", "utf8");
  assert.match(analytics, /site_switch: \{ site: string \};/);
  assert.match(analytics, /site_switch: \["site"\],/);
});

test("MarketAnalytics e Shop sono due voci del menu principale, le tier list stanno sotto Analytics (14/12/2026)", () => {
  const header = fs.readFileSync("src/components/Header.tsx", "utf8");
  assert.match(header, /^    \{ label: dict\.nav\.shop, path: "\/shop", external: SHOP_HOME_URL \},$/m);
  assert.match(header, /^    \{ label: dict\.nav\.marketTracker, path: "\/market",/m);
  assert.match(header, /path: "\/tracker", mobile: true \},\s+\.\.\.tierLists,/);
  assert.match(fs.readFileSync("src/lib/shopSlide.ts", "utf8"), /export const SHOP_HOME_URL = "https:\/\/omnimeta\.shop";/);
  for (const l of locales) {
    const d = fs.readFileSync(`src/lib/dictionaries/${l}.ts`, "utf8");
    assert.match(d, /shop: "[^"]+",\s+marketTracker: "[^"]+",/, l);
  }
  const footer = fs.readFileSync("src/components/Footer.tsx", "utf8");
  assert.match(footer, /href=\{navHref\(locale, it\)\}/, "anche il footer porta lo shop fuori dal sito");
});
