/*
  La patch annunciata del deck builder (src/lib/data/upcomingPatch.ts) deve dire gli stessi numeri della news con le patch
  notes: qui si leggono le tabelle della versione inglese e si confrontano carta per carta.
*/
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
const P: typeof import("./builderPatch") = await import("./builderPatch.ts");
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const U: typeof import("./data/upcomingPatch") = await import("./data/upcomingPatch.ts");
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const C: typeof import("./data/cards") = await import("./data/cards.ts");
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const N: typeof import("./data/news") = await import("./data/news.ts");

const patch = U.upcomingPatch;
const body = N.news.find((x) => x.slug === patch?.news)?.body?.en ?? "";
const rows = body
  .split("\n")
  .filter((l) => l.startsWith("| ") && !l.startsWith("| Card") && !l.startsWith("| ---"))
  .map((l) => l.split("|").slice(1, -1).map((x) => x.trim()));
const nameOf = (cell: string) => cell.replace(/^\[(.+)\]\(.*\)$/, "$1");
const slugOf = (cell: string) => {
  const name = nameOf(cell);
  return C.cards.find((c) => c.name === name)?.slug ?? patch?.unknown.find((c) => c.name === name)?.slug ?? name;
};
const line = (c: { mana?: number; power?: number; health?: number }) => `${c.mana} · ${c.power}/${c.health}`;
const arrivals = rows.filter((r) => /^\d+$/.test(r[1]));
const changes = rows.filter((r) => / · /.test(r[1]));

test("le carte in arrivo sono quelle della news, con gli stessi numeri", { skip: !patch }, () => {
  assert.deepEqual(arrivals.map((r) => slugOf(r[0])).sort(), patch!.groups.flatMap((g) => g.cards).sort());
  for (const [cell, mana, stats, text] of arrivals) {
    const slug = slugOf(cell);
    const c = C.getCard(slug) ?? patch!.unknown.find((x) => x.slug === slug);
    assert.ok(c, slug);
    assert.equal(c.mana, Number(mana), slug);
    if (stats !== "spell") assert.equal(`${c.power}/${c.health}`, stats, slug);
    const unknown = patch!.unknown.find((x) => x.slug === slug);
    if (unknown) assert.equal(unknown.ability.en, text, slug);
  }
});

test("le carte che cambiano hanno i valori della tabella", { skip: !patch }, () => {
  assert.deepEqual(changes.map((r) => slugOf(r[0])).sort(), Object.keys(patch!.changes).sort());
  for (const [cell, before, after, what] of changes) {
    const slug = slugOf(cell);
    const to = patch!.changes[slug];
    const spell = / damage$/.test(after);
    if (spell) assert.equal(to.mana, Number(after.split(" · ")[0]), slug);
    else assert.equal(line(to), after, slug);
    // finché la patch è solo annunciata, "prima" è quello che il sito dà per la carta di oggi
    if (P.announcedPatch && !spell) assert.equal(line(C.getCard(slug)!), before, slug);
    // ciò che i numeri non dicono deve avere una nota
    if (before === after || /cannot|Rebirth|Legendary Power/.test(what)) assert.ok(to.note, slug);
  }
});

test("il codice corto conosce le carte in arrivo e i valori nuovi solo con la patch annunciata", { skip: !P.announcedPatch }, () => {
  const now = new Map(P.linkCards(false).map((c) => [c.slug, c]));
  const next = new Map(P.linkCards(true).map((c) => [c.slug, c]));
  for (const [slug, to] of Object.entries(P.announcedPatch!.changes)) {
    const old = C.getCard(slug)!;
    assert.equal(now.get(slug)!.mana, old.mana, slug);
    assert.equal(now.get(slug)!.changed, false, slug);
    assert.equal(next.get(slug)!.mana, to.mana, slug);
    assert.equal(next.get(slug)!.costChanged, to.mana !== old.mana, slug);
  }
  for (const c of P.announcedPatch!.unknown) assert.ok(next.has(c.slug), c.slug);
  assert.equal(P.arrivingGroup("roo"), undefined);
});
