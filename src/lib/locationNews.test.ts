/** Test del segnalino NEW dei luoghi (11/12/2026). Il gancio di risoluzione è quello di theoryCraft.test.ts. */
import * as nodeModule from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

type Resolved = { url: string; format?: string | null; importAttributes?: Record<string, string>; shortCircuit?: boolean };
type ResolveHook = (specifier: string, context: object, next: (specifier: string, context?: object) => Resolved) => Resolved;
const { registerHooks } = nodeModule as unknown as { registerHooks: (hooks: { resolve: ResolveHook }) => void };
const srcUrl = new URL("../", import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    const spec = specifier.startsWith("@/") ? new URL(specifier.slice(2), srcUrl).href : specifier;
    if ((/^\.\.?\//.test(spec) || spec.startsWith("file:")) && !/\.(?:[cm]?[jt]sx?|json)$/.test(spec)) {
      try {
        return next(`${spec}.ts`, context);
      } catch {
        // non è un modulo .ts: si risolve com'è scritto
      }
    }
    const resolved = next(spec, context);
    return resolved.url.endsWith(".json") ? { ...resolved, importAttributes: { type: "json" } } : resolved;
  },
});

// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const { locations }: typeof import("./data/locations") = await import("./data/locations.ts");
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const { patches }: typeof import("./data/cards") = await import("./data/cards.ts");
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const { locationNews, locationNewsPatch, LOCATION_NEW_DAYS }: typeof import("./locationNews") = await import("./locationNews.ts");
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const { locales }: typeof import("./i18n") = await import("./i18n.ts");

const at = (day: string, plus = 0) => Date.parse(day) + plus * 86_400_000;

test("con la 0.9 sono nuovi i 21 luoghi entrati e cambiati i sette delle patch notes (London Bridge ha solo il nome nuovo)", () => {
  const now = at(patches["0.9"].date, 3);
  const by = (kind: string) => locations.filter((l) => { const n = locationNewsPatch(l, now); return n?.kind === kind && n.patch === "0.9"; }).map((l) => l.slug);
  assert.equal(by("new").length, 21);
  assert.deepEqual(by("changed").sort(), ["giants-beacon", "gold-spinning-wheel", "london-bridge", "the-gallows", "the-hill", "training-dojo", "wonderland"]);
});

test("il segnalino si spegne da solo", () => {
  const l = { since: "0.9" as const };
  assert.ok(locationNewsPatch(l, at(patches["0.9"].date, LOCATION_NEW_DAYS) - 1));
  assert.equal(locationNewsPatch(l, at(patches["0.9"].date, LOCATION_NEW_DAYS)), null);
  assert.equal(locationNewsPatch({}, at(patches["0.9"].date)), null);
});

test("il segnalino c'è in tutte le lingue", () => {
  for (const locale of locales) {
    const n = locationNews({ changed: "0.9" }, locale, at(patches["0.9"].date, 1));
    assert.ok(n?.label && n.tip.includes("0.9"), locale);
  }
});
