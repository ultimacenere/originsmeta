/**
 * Test della pubblicità con Nitro (14/11/2026): `node --test src/lib/ads/nitro.test.ts`.
 * Pagine con e senza annunci, indirizzi di Nitro, id del sito uguale in next.config.ts con il redirect 301 di /ads.txt,
 * annunci finti fuori dalla produzione, testi nelle otto lingue con il nome vero del link dei cookie, e nessun dato
 * degli iscritti passato a Nitro (niente `addUserToken` nel codice del sito).
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
// Node vuole l'estensione `.ts` nel percorso, ma il tsconfig del progetto non ha `allowImportingTsExtensions`:
// TypeScript segnala TS5097 sulle righe seguenti e le ignoriamo apposta, come in hubMeta.test.ts.
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { AD_SECTIONS, GLOBAL_PLACEMENTS, NO_AD_SECTIONS, RAIL_PLACEMENTS, contentWidth, pageKind, railSizes, slotSizes, wallAllowedPath, IN_CONTENT_SLOTS, NITRO_CMP_LANG, NITRO_GA_CONSENT_ID, NITRO_SITE_ID, adsAllowedPath, adsEnabled, nitroAdsTxtUrl, nitroDemo, nitroScriptUrl } from "./nitro.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { adsLabels } from "../adsLabels.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { adWallLabels } from "../adWallLabels.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { adblockDetected, neverWalled } from "./adblock.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { splitForAds } from "./splitMarkdown.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { en } from "../dictionaries/en.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { it as itDict } from "../dictionaries/it.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { es } from "../dictionaries/es.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { fr } from "../dictionaries/fr.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { pt } from "../dictionaries/pt.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { de } from "../dictionaries/de.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { ru } from "../dictionaries/ru.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { zhCn } from "../dictionaries/zh-cn.ts";

const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
const dicts = { en, it: itDict, es, fr, pt, de, ru, "zh-cn": zhCn } as const;

/** Le lingue del sito come le scrive i18n.ts (letto come testo: i18n.ts importa i dizionari senza estensione). */
function siteLocales(): string[] {
  const src = readFileSync(join(ROOT, "src", "lib", "i18n.ts"), "utf8");
  const m = /export const locales = \[([^\]]+)\]/.exec(src);
  assert.ok(m, "locales non trovate in i18n.ts");
  return [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
}

describe("interruttore e indirizzi", () => {
  test("annunci accesi solo con un id del sito valido", () => {
    assert.equal(adsEnabled(null), false);
    assert.equal(adsEnabled("1234"), true);
    assert.equal(adsEnabled("abc-123"), true);
    assert.equal(adsEnabled(""), false);
    assert.equal(adsEnabled("12 34"), false);
    assert.equal(adsEnabled("../x"), false);
  });

  test("script e ads.txt di Nitro con l'id del sito", () => {
    assert.equal(nitroScriptUrl("1234"), "https://s.nitropay.com/ads-1234.js");
    assert.equal(nitroAdsTxtUrl("1234"), "https://api.nitropay.com/v1/ads-1234.txt");
  });

  test("lo stesso id in next.config.ts, con il redirect 301 di /ads.txt", () => {
    const config = readFileSync(join(ROOT, "next.config.ts"), "utf8");
    const m = /const NITRO_SITE_ID: string \| null = (null|"[^"]*");/.exec(config);
    assert.ok(m, "NITRO_SITE_ID non trovato in next.config.ts");
    assert.equal(m[1] === "null" ? null : m[1].slice(1, -1), NITRO_SITE_ID);
    assert.match(config, /source: "\/ads\.txt", destination: `https:\/\/api\.nitropay\.com\/v1\/ads-\$\{NITRO_SITE_ID\}\.txt`, statusCode: 301/);
  });

  test("consenso per Google Analytics: nessuno o l'Internal ID del pannello, `ga`", () => {
    assert.ok(NITRO_GA_CONSENT_ID === null || NITRO_GA_CONSENT_ID === "ga");
  });

  test("lingua della finestra del consenso per ogni lingua del sito", () => {
    for (const l of siteLocales()) assert.ok(NITRO_CMP_LANG[l], `${l}: manca la lingua della CMP`);
  });

  test("annunci finti fuori dalla produzione", () => {
    assert.equal(nitroDemo("originsmeta.com"), false);
    assert.equal(nitroDemo("www.originsmeta.com"), false);
    assert.equal(nitroDemo("OriginsMeta.com"), false);
    assert.equal(nitroDemo("originsmeta-git-claude-nitro.vercel.app"), true);
    assert.equal(nitroDemo("originsmeta.vercel.app"), true);
    assert.equal(nitroDemo("localhost"), true);
  });
});

describe("pagine con gli annunci", () => {
  test("le pagine da leggere sì, in tutte le lingue", () => {
    for (const locale of siteLocales()) {
      for (const path of [
        "",
        "/",
        "/news/patch-0-7",
        "/guides/origins-tcg-legendaries",
        "/guides/community/una-guida",
        "/cards/merlin",
        "/locations",
        "/tier-list",
        "/tier-list/community",
        "/metashifting",
        "/decks",
        "/decks/community/glinda-pigs",
        "/decks/tournament/tre-mazzi",
        "/analytics/crimson-cup/playoffs",
        "/creators",
        "/faq",
        "/authors",
        "/u/coachcrono",
        "/theory-craft/decks",
      ]) {
        assert.equal(adsAllowedPath(`/${locale}${path}`), true, `/${locale}${path}`);
      }
    }
    assert.equal(adsAllowedPath("/it/news/patch-0-7?x=1#in-breve"), true);
  });

  test("niente annunci su account, accesso, pagine legali, regia degli eventi e overlay", () => {
    for (const path of ["/", "/xx/news", "/news", "/it/account", "/it/account/messages", "/it/login", "/it/privacy", "/it/terms", "/it/style", "/it/events/attrix-showmatch/regia", "/it/events/attrix-showmatch/mod", "/it/non-esiste", "/overlay/deck/glinda-pigs", "/broadcast"]) {
      assert.equal(adsAllowedPath(path), false, path);
      assert.equal(wallAllowedPath(path), false, path);
    }
  });

  test("sugli strumenti gli annunci ci sono, ma senza il video sopra i comandi", () => {
    for (const path of ["/it/deck-builder", "/it/draft", "/it/draft/r/abcd", "/it/market", "/it/live", "/it/tournaments/om-btgp", "/it/tournaments/om-btgp/match/1", "/it/tier-list/create", "/it/theory-craft", "/it/decks/publish", "/it/guides/new", "/it/events/attrix-showmatch"]) {
      assert.equal(pageKind(path), "tool", path);
    }
    for (const path of ["/it", "/it/tournaments", "/it/theory-craft/decks", "/it/tracker", "/it/kickstarter", "/it/twitch", "/it/analytics/cards"]) assert.equal(pageKind(path), "content", path);
    assert.equal(GLOBAL_PLACEMENTS.find((p: { id: string }) => p.id === "om-video")?.tools, false);
  });

  test("ogni cartella di src/app/[locale] è classificata, con o senza annunci", () => {
    const base = join(ROOT, "src", "app", "[locale]");
    const dirs = ["(site)", "(landing)"].flatMap((g) => readdirSync(join(base, g)).filter((n) => statSync(join(base, g, n)).isDirectory() && n !== "[...rest]"));
    assert.deepEqual([...new Set(dirs)].sort(), [...AD_SECTIONS.filter((s: string) => s), ...NO_AD_SECTIONS].sort());
  });

  test("il prefisso delle lingue di nitro.ts copre tutte le lingue del sito", () => {
    const src = readFileSync(join(ROOT, "src", "lib", "ads", "nitro.ts"), "utf8");
    const m = /const LOCALE_PREFIX = \/\^\\\/\(([^)]+)\)/.exec(src);
    assert.ok(m, "LOCALE_PREFIX non trovato");
    assert.deepEqual(m[1].split("|").sort(), siteLocales().sort());
  });

  test("gli spazi hanno id tutti diversi", () => {
    const ids = [...GLOBAL_PLACEMENTS, ...RAIL_PLACEMENTS].map((p: { id: string }) => p.id).concat( Object.values(IN_CONTENT_SLOTS));
    assert.equal(new Set(ids).size, ids.length);
  });
});

describe("colonne e misure", () => {
  test("la colonna entra solo dove c'è posto accanto al contenuto", () => {
    assert.deepEqual(railSizes(1905, 950, 1280), [[300, 600], [160, 600], [300, 250]]);
    assert.deepEqual(railSizes(1685, 950, 1280), [[160, 600]]);
    assert.deepEqual(railSizes(1521, 750, 768), [[300, 600], [160, 600], [300, 250]]);
    assert.deepEqual(railSizes(1351, 750, 768), [[160, 600]]);
    // portatile basso: le colonne alte no, il riquadro sì se c'è larghezza
    assert.deepEqual(railSizes(1521, 640, 768), [[300, 250]]);
    assert.deepEqual(railSizes(1351, 640, 1280), []);
    assert.deepEqual(railSizes(375, 800, 768), []);
    // a destra col video flottante: il riquadro basso, o niente
    assert.deepEqual(railSizes(1905, 950, 1280, true), [[300, 250]]);
    assert.deepEqual(railSizes(1351, 750, 768, true), []);
  });

  test("ogni misura proposta sta davvero fra il bordo e il contenuto", () => {
    for (let w = 320; w < 2600; w += 37) for (const c of [768, 896, 1024, 1152, 1280]) for (const [s] of railSizes(w, 900, c)) assert.ok(10 + s <= (w - c) / 2 + 24, `${w}/${c}/${s}`);
  });

  test("larghezza delle pagine e misure degli spazi nel testo", () => {
    assert.equal(contentWidth("/it/news/patch-0-7"), 768);
    assert.equal(contentWidth("/it/cards"), 1280);
    assert.deepEqual(slotSizes("box", 343), [[336, 280], [300, 250]]);
    assert.deepEqual(slotSizes("box", 288), []);
    assert.deepEqual(slotSizes("banner", 343), [[320, 100], [320, 50]]);
  });
});

describe("annunci dentro gli articoli", () => {
  const section = (n: number, len: number) => `## Sezione ${n}\n\n${"parola ".repeat(len)}\n\n`;

  test("i pezzi rimessi in fila sono il testo, e cominciano da un titolo", () => {
    const md = `intro\n\n${[1, 2, 3, 4, 5, 6].map((n) => section(n, 200)).join("")}`;
    const parts = splitForAds(md, 4);
    assert.equal(parts.join(""), md);
    assert.ok(parts.length > 1 && parts.length <= 5);
    for (const p of parts.slice(1)) assert.match(p, /^## /);
  });

  test("testo corto intero; mai dentro un blocco di codice; mai una coda corta", () => {
    assert.equal(splitForAds(section(1, 50) + section(2, 50), 4).length, 1);
    const code = `${"x ".repeat(1500)}\n\n\`\`\`\n## non è un titolo\n\`\`\`\n`;
    assert.equal(splitForAds(code, 4).length, 1);
    assert.equal(splitForAds(section(1, 400) + section(2, 20), 4).length, 1);
    assert.equal(splitForAds(section(1, 400) + section(2, 400), 0).length, 1);
  });
});

describe("chi blocca gli annunci", () => {
  const ok = { pixel: "ok" as const, script: "ok" as const, baitHidden: false, auctionsBlocked: 0 };

  test("blocco vero: tutti e due i file fermati, oppure uno più il riquadro nascosto", () => {
    assert.equal(adblockDetected({ ...ok, pixel: "fail", script: "fail" }, true), true);
    assert.equal(adblockDetected({ ...ok, pixel: "fail", baitHidden: true }, true), true);
    assert.equal(adblockDetected({ ...ok, script: "stub", baitHidden: true }, true), true);
  });

  test("Nitro passa ma le aste no (11/12/2026): due aziende ferme bastano, una no, e mai senza rete", () => {
    assert.equal(adblockDetected({ ...ok, auctionsBlocked: 2 }, true), true);
    assert.equal(adblockDetected({ ...ok, auctionsBlocked: 3 }, true), true);
    assert.equal(adblockDetected({ ...ok, auctionsBlocked: 1 }, true), false);
    assert.equal(adblockDetected({ ...ok, auctionsBlocked: 3 }, false), false);
  });

  test("nessun blocco: tutto arrivato, rete lenta, un solo segnale, Nitro giù o rete caduta", () => {
    assert.equal(adblockDetected(ok, true), false);
    assert.equal(adblockDetected({ ...ok, baitHidden: true }, true), false);
    assert.equal(adblockDetected({ ...ok, pixel: "pending", script: "pending" }, true), false);
    assert.equal(adblockDetected({ ...ok, pixel: "fail" }, true), false);
    assert.equal(adblockDetected({ ...ok, pixel: "fail", script: "fail", baitHidden: true }, false), false);
  });

  test("i robot di ricerca e delle IA non arrivano nemmeno alla prova", () => {
    for (const ua of [
      "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
      "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
      "Mozilla/5.0 (compatible; Google-InspectionTool/1.0;)",
      "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)",
      "Mozilla/5.0 (compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot)",
      "Mozilla/5.0 (compatible; ChatGPT-User/1.0; +https://openai.com/bot)",
      "Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)",
      "Mozilla/5.0 (compatible; Claude-User/1.0; +Claude-User@anthropic.com)",
      "Mozilla/5.0 (compatible; Claude-SearchBot/1.0)",
      "Mozilla/5.0 (compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)",
      "Mozilla/5.0 (compatible; Perplexity-User/1.0; +https://perplexity.ai/perplexity-user)",
      "Mozilla/5.0 (Macintosh) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17 Safari/605.1.15 (Applebot/0.1)",
      "Mozilla/5.0 (compatible; YandexBot/3.0)",
      "Mozilla/5.0 (compatible; Baiduspider/2.0)",
      "Mozilla/5.0 (compatible; YandexRenderResourcesBot/1.0)",
      "DuckAssistBot/1.2",
      "Mozilla/5.0 (compatible; MistralAI-User/1.0)",
      "meta-externalagent/1.1",
      "Mozilla/5.0 HeadlessChrome/125",
    ])
      assert.equal(neverWalled(ua, false), true, ua);
    assert.equal(neverWalled("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36", false), false);
  });

  test("la finestra non chiude le pagine del torneo, dove si fa il check-in", () => {
    for (const p of ["/it/tournaments/om-btgp", "/it/tournaments/om-btgp/match/12", "/en/tournaments/om-btgp/deck"]) assert.equal(wallAllowedPath(p), false, p);
    for (const p of ["/it", "/it/tournaments", "/it/deck-builder", "/it/news/patch-0-7"]) assert.equal(wallAllowedPath(p), true, p);
  });

  test("testi della finestra in ogni lingua", () => {
    assert.deepEqual(Object.keys(adWallLabels).sort(), siteLocales().sort());
    for (const [l, w] of Object.entries(adWallLabels) as [string, { steps: readonly string[] }][]) {
      for (const v of Object.values(w)) assert.ok(v.length > 0, l);
      assert.ok(w.steps[1].includes("originsmeta.com") && w.steps[2].includes("nitropay.com"), l);
    }
  });
});

describe("testi nelle otto lingue", () => {
  test("scritta degli spazi e paragrafo dell'informativa in ogni lingua", () => {
    assert.deepEqual(Object.keys(adsLabels).sort(), siteLocales().sort());
    for (const [locale, l] of Object.entries(adsLabels) as [keyof typeof dicts, { label: string; privacy: string }][]) {
      assert.ok(l.label.length > 0 && l.label.length <= 20, `${locale}: label`);
      for (const must of ["Nitro", "Overwolf", "IAB TCF", "Google Analytics", "Do Not Sell My Personal Information", "nitropay.com/privacy"]) {
        assert.ok(l.privacy.includes(must), `${locale}: manca "${must}"`);
      }
      // il link del piede che riapre le scelte, col suo nome vero
      assert.ok(l.privacy.includes(dicts[locale].cookies.manage), `${locale}: manca "${dicts[locale].cookies.manage}"`);
    }
  });
});

describe("dati degli iscritti", () => {
  test("nessuna chiamata ad addUserToken nel codice del sito", () => {
    const hits: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const p = join(dir, name);
        if (statSync(p).isDirectory()) walk(p);
        else if (/\.(?:ts|tsx)$/.test(name) && !name.endsWith(".test.ts") && /addUserToken\s*\(/.test(readFileSync(p, "utf8"))) hits.push(p);
      }
    };
    walk(join(ROOT, "src"));
    assert.deepEqual(hits, []);
  });
});
