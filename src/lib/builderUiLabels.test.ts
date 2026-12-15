/**
 * Testi del deck builder nelle otto lingue (builderUiLabels.ts): stesse chiavi, stessi segnaposto, niente testo vuoto, e la
 * spaziatura francese prima di due punti e simili. `node --test src/lib/builderUiLabels.test.ts`.
 */
import assert from "node:assert/strict";
import { describe, test } from "node:test";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const { builderUiLabels }: typeof import("./builderUiLabels") = await import("./builderUiLabels.ts");

const holes = (s: string) => [...s.matchAll(/\{\w+\}/g)].map((m) => m[0]).sort().join(" ");

describe("testi del deck builder", () => {
  const en = builderUiLabels.en as Record<string, string>;
  for (const [locale, labels] of Object.entries(builderUiLabels)) {
    test(locale, () => {
      const l = labels as Record<string, string>;
      assert.deepEqual(Object.keys(l).sort(), Object.keys(en).sort());
      for (const [k, v] of Object.entries(l)) {
        assert.ok(v.trim(), `${locale}.${k} è vuoto`);
        assert.equal(holes(v), holes(en[k]), `${locale}.${k}: segnaposto diversi`);
        if (locale === "fr") assert.ok(!/ [:;?!]/.test(v), `fr.${k}: serve lo spazio insecabile`);
      }
    });
  }
});
