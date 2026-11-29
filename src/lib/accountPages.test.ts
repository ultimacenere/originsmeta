/**
 * Area account rifatta (29/11/2026): `node --test src/lib/accountPages.test.ts`.
 * - testi di accountLabels.ts e myStatsLabels.ts: stesse chiavi e stessi segnaposto dell'inglese nelle otto lingue, e
 *   tradotti davvero (non una copia dell'inglese);
 * - le schede puntano a pagine che esistono, le pagine nuove stanno nel matcher del proxy;
 * - le vecchie ancore portano a pagine dell'area account e alle sezioni che ci sono davvero;
 * - il codice per Twitch si crea in /account/twitch: lo dicono /for-creators, /twitch e le guide.
 */
import * as nodeModule from "node:module";
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

type Resolved = { url: string; format?: string | null; shortCircuit?: boolean };
type ResolveHook = (specifier: string, context: object, next: (specifier: string, context?: object) => Resolved) => Resolved;
const { registerHooks } = nodeModule as unknown as { registerHooks: (hooks: { resolve: ResolveHook }) => void };
registerHooks({
  resolve(specifier, context, next) {
    if (/^\.\.?\//.test(specifier) && !/\.(?:[cm]?[jt]sx?|json)$/.test(specifier)) {
      try {
        return next(`${specifier}.ts`, context);
      } catch {
        // non è un modulo .ts
      }
    }
    return next(specifier, context);
  },
});

// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const { accountLabels }: typeof import("./accountLabels") = await import("./accountLabels.ts");
// @ts-expect-error TS5097
const { myStatsLabels }: typeof import("./myStatsLabels") = await import("./myStatsLabels.ts");
// @ts-expect-error TS5097
const pages: typeof import("./accountPages") = await import("./accountPages.ts");
const { ACCOUNT_TABS, ACCOUNT_MOVED, TRACKER_MOVED, ACCOUNT_NEW_PATHS } = pages;

const LOCALES = ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"] as const;
type Tree = { [key: string]: string | Tree };

function leaves(obj: Tree, prefix = ""): Map<string, string> {
  const out = new Map<string, string>();
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === "string") out.set(key, v);
    else for (const [kk, vv] of leaves(v, key)) out.set(kk, vv);
  }
  return out;
}
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

for (const [name, labels] of [
  ["accountLabels", accountLabels],
  ["myStatsLabels", myStatsLabels],
] as const) {
  describe(name, () => {
    const en = leaves(labels.en as unknown as Tree);
    for (const locale of LOCALES.filter((l) => l !== "en")) {
      test(`${locale}: stesse chiavi e segnaposto dell'inglese, nessun testo vuoto, tradotto`, () => {
        assert.notEqual(labels[locale], labels.en, `${locale}: è ancora l'inglese`);
        const other = leaves(labels[locale] as unknown as Tree);
        assert.deepEqual([...other.keys()].sort(), [...en.keys()].sort());
        let same = 0;
        for (const [key, text] of other) {
          assert.ok(text.trim(), `${locale} ${key} vuota`);
          assert.deepEqual(placeholders(text), placeholders(en.get(key) ?? ""), `${locale} ${key}: segnaposto diversi`);
          if (text === en.get(key)) same++;
        }
        // nomi propri e parole uguali in ogni lingua (Tracker, Twitch, Patch, Win rate) ci stanno, una copia no
        assert.ok(same / other.size < 0.2, `${locale}: ${same} testi su ${other.size} uguali all'inglese`);
      });
    }
  });
}

describe("schede e pagine", () => {
  test("ogni scheda ha la sua pagina, una volta sola", () => {
    const paths = ACCOUNT_TABS.map((t) => t.path);
    assert.equal(new Set(paths).size, paths.length);
    for (const p of paths) assert.ok(existsSync(`src/app/[locale]/(site)${p}/page.tsx`), `manca la pagina di ${p}`);
  });

  test("le pagine nuove stanno nel matcher del proxy", () => {
    const proxy = readFileSync("src/proxy.ts", "utf8");
    for (const p of ACCOUNT_NEW_PATHS) assert.ok(proxy.includes(`"/:locale(en|it|es|fr|pt|de|ru|zh-cn)${p}"`), `${p} manca nel matcher`);
  });

  test("ogni pagina dell'area account mostra le schede", () => {
    for (const t of ACCOUNT_TABS) {
      const src = readFileSync(`src/app/[locale]/(site)${t.path}/page.tsx`, "utf8");
      assert.ok(src.includes(`<AccountTabs locale={locale} active="${t.id}"`), `${t.path}: niente schede o scheda sbagliata`);
    }
  });
});

describe("vecchie ancore", () => {
  const tabPaths = new Set<string>(ACCOUNT_TABS.map((t) => t.path));
  test("portano a pagine dell'area account", () => {
    for (const [hash, to] of Object.entries({ ...ACCOUNT_MOVED, ...TRACKER_MOVED })) {
      assert.match(hash, /^#[a-z-]+$/);
      assert.ok(tabPaths.has(to.split("#")[0]), `${hash} → ${to}: non è una pagina dell'account`);
    }
  });

  test("le sezioni di arrivo ci sono", () => {
    const stats = readFileSync("src/app/[locale]/(site)/account/stats/page.tsx", "utf8");
    const twitch = readFileSync("src/app/[locale]/(site)/account/twitch/page.tsx", "utf8");
    assert.ok(stats.includes('id="deck-stats"'), "il pannello dei mazzi in /account/stats ha l'ancora deck-stats");
    assert.ok(stats.includes("<ComicStatsPanel") && readFileSync("src/components/comics/ComicStatsPanel.tsx", "utf8").includes('id="comic-stats"'));
    assert.ok(twitch.includes("<AccountStreamGuide") && readFileSync("src/components/stream/StreamTools.tsx", "utf8").includes('id="stream-tools"'));
    assert.ok(twitch.includes('id="extension"'));
    // /account non ha più quei pannelli: l'ancora porterebbe nel vuoto senza il rimando
    const account = readFileSync("src/app/[locale]/(site)/account/page.tsx", "utf8");
    for (const gone of ["<DeckStatsPanel", "<ComicStatsPanel", "<AccountStreamGuide"]) assert.ok(!account.includes(gone), `${gone} è ancora in /account`);
    assert.ok(account.includes("movesIn(locale, ACCOUNT_MOVED)"));
    assert.ok(readFileSync("src/app/[locale]/(site)/account/tracker/page.tsx", "utf8").includes("movesIn(locale, TRACKER_MOVED)"));
  });
});

describe("il codice per Twitch si crea in /account/twitch", () => {
  test("/for-creators, in otto lingue", () => {
    for (const l of LOCALES) {
      const src = readFileSync(`src/lib/forCreatorsLabels-${l}.ts`, "utf8");
      const line = src.split("\n").find((x) => x.includes("Twitch") && x.includes("path: \"/account/"));
      assert.ok(line?.includes('path: "/account/twitch"'), `${l}: il passo del codice per Twitch non porta a /account/twitch`);
    }
  });
  test("/twitch e le guide", () => {
    const landing = readFileSync("src/app/[locale]/(landing)/twitch/page.tsx", "utf8");
    assert.match(landing, /href=\{twitchCodeHref\}[^>]*twitchSetupTrack\("twitch_code"\)/);
    for (const f of ["guides.ts", "guides-es.ts", "guides-fr.ts", "guides-pt.ts", "guides-de.ts", "guides-ru.ts", "guides-zh-cn-b.ts"]) {
      assert.ok(!readFileSync(`src/lib/content/${f}`, "utf8").includes("/account#stream-tools"), `${f}: link alla vecchia ancora`);
    }
  });
});
