/**
 * /market come fonte dei prezzi (14/12/2026): `node --test src/lib/marketSource.test.ts`.
 * Testi in otto lingue con gli stessi segnaposto, i pezzi nominati e il nodo Dataset; e i testi della scheda carta.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import * as nodeModule from "node:module";

type Resolved = { url: string; format?: string | null; importAttributes?: Record<string, string>; shortCircuit?: boolean };
type ResolveHook = (specifier: string, context: object, next: (specifier: string, context?: object) => Resolved) => Resolved;
// I tipi di @types/node del progetto (20.x) non conoscono ancora `registerHooks`: la funzione c'è in Node 24.
const { registerHooks } = nodeModule as unknown as { registerHooks: (hooks: { resolve: ResolveHook }) => void };
registerHooks({
  resolve(specifier, context, next) {
    if (/^\.\.?\//.test(specifier) && !/\.(?:[cm]?[jt]sx?|json)$/.test(specifier)) {
      try {
        return next(`${specifier}.ts`, context);
      } catch {
        // non è un modulo .ts: si risolve com'è scritto
      }
    }
    const resolved = next(specifier, context);
    return resolved.url.endsWith(".json") ? { ...resolved, importAttributes: { type: "json" } } : resolved;
  },
});


// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const mod: typeof import("./marketSource") = await import("./marketSource.ts");
const { marketDataset, marketHighlights, marketSourceLabels } = mod;
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const { cardMarketLabels }: typeof import("./cardMarketLabels") = await import("./cardMarketLabels.ts");

const locales = ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"] as const;
const marks = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort();

describe("fonte di /market", () => {
  test("ogni lingua ha tutti i testi, con gli stessi segnaposto dell'inglese", () => {
    for (const labels of [marketSourceLabels, cardMarketLabels] as Record<string, Record<string, string | string[]>>[]) {
      assert.deepEqual(Object.keys(labels).sort(), [...locales].sort());
      for (const l of locales)
        for (const [k, en] of Object.entries(labels.en)) {
          const v = labels[l][k];
          if (Array.isArray(en)) assert.equal((v as string[]).length, en.length, `${l}.${k}`);
          else {
            assert.ok(String(v).trim(), `${l}.${k}`);
            assert.deepEqual(marks(String(v)), marks(en), `${l}.${k}`);
          }
        }
    }
  });

  test("francese: spazio insecabile prima di : ; ? !", () => {
    const text = [...Object.values(marketSourceLabels.fr), ...Object.values(cardMarketLabels.fr)].flat().join(" ");
    assert.doesNotMatch(text, / [:;?!]/);
    assert.doesNotMatch(text, /~/);
  });

  test("mai quante persone vendono o comprano", () => {
    for (const l of locales) assert.doesNotMatch(Object.values(marketSourceLabels[l]).flat().join(" "), /sellers|buyers|venditori|compratori|vendedores|compradores|vendeurs|acheteurs|Verkäufer|Käufer|продавц|покупател|卖家|买家/i, l);
  });

  test("i pezzi nominati: prezzo più alto, partenza e più venduto, solo da quelli in vendita", () => {
    const rows = [
      { slug: "a", title: "A", price: 3, sold7d: 9 },
      { slug: "b", title: "B", price: 5000, sold7d: null },
      { slug: "c", title: "C", price: null, sold7d: 40 },
    ];
    const h = marketHighlights(rows);
    assert.equal(h.top?.slug, "b");
    assert.equal(h.min, 3);
    assert.equal(h.best?.slug, "c");
    assert.deepEqual(marketHighlights([]), { top: null, min: null, best: null });
  });

  test("il nodo Dataset: un @id per lingua, gratis, con il giorno dell'ultima lettura", () => {
    const ids = new Set<unknown>();
    for (const l of locales) {
      const d = marketDataset(l, "2026-12-14T09:10:00Z");
      assert.equal(d["@type"], "Dataset");
      assert.equal(d.url, `https://originsmeta.com/${l}/market`);
      assert.equal(d.dateModified, "2026-12-14");
      assert.equal(d.isAccessibleForFree, true);
      const n = String(d.description).length;
      assert.ok(n >= 50 && n <= 5000, `${l}: ${n}`);
      ids.add(d["@id"]);
    }
    assert.equal(ids.size, locales.length);
  });
});
