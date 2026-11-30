/*
  /analytics/harvest-bowl (30/11/2026): i testi in otto lingue (limiti di Google, stessi segnaposto) e la coerenza della
  fotografia dei quattro tornei (src/lib/data/harvestBowlStats.ts) con il database carte.
*/
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { harvestStatsLabels } from "./harvestStatsLabels.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { harvestStats } from "./data/harvestBowlStats.ts";

const TITLE_MAX_NO_BRAND = 46;
const DESC_MIN = 110;
/** Il cinese dice lo stesso in molti meno caratteri. */
const DESC_MIN_ZH = 40;
const DESC_MAX = 160;

type WooCard = { slug: string; legendary?: boolean };
const woo = JSON.parse(fs.readFileSync(new URL("./data/woo-cards.json", import.meta.url), "utf8")) as WooCard[] | { cards: WooCard[] };
const bySlug = new Map((Array.isArray(woo) ? woo : woo.cards).map((c) => [c.slug, c]));

/** Tutte le stringhe di un oggetto, con il loro percorso. */
function strings(o: unknown, path = ""): [string, string][] {
  if (typeof o === "string") return [[path, o]];
  if (Array.isArray(o)) return o.flatMap((v, i) => strings(v, `${path}[${i}]`));
  if (o && typeof o === "object") return Object.entries(o).flatMap(([k, v]) => strings(v, path ? `${path}.${k}` : k));
  return [];
}
const holes = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");

describe("Harvest Bowl in numeri: testi", () => {
  const en = new Map(strings(harvestStatsLabels.en));
  for (const [locale, L] of Object.entries(harvestStatsLabels)) {
    test(`${locale}: title e description nei limiti, stessi segnaposto dell'inglese`, () => {
      assert.ok(L.meta.title.length <= TITLE_MAX_NO_BRAND, `title di ${L.meta.title.length} caratteri: ${L.meta.title}`);
      assert.ok(L.meta.description.length >= (locale === "zh-cn" ? DESC_MIN_ZH : DESC_MIN) && L.meta.description.length <= DESC_MAX, `description di ${L.meta.description.length} caratteri`);
      const mine = strings(L);
      assert.equal(mine.length, en.size, "stesse chiavi dell'inglese");
      for (const [path, s] of mine) assert.equal(holes(s), holes(en.get(path) ?? ""), `${locale} ${path}`);
    });
  }
  test("francese: spazio insecabile prima di : ; ? !", () => {
    for (const [path, s] of strings(harvestStatsLabels.fr)) assert.ok(!/ [:;?!]/.test(s), `fr ${path}: ${s}`);
  });
});

describe("Harvest Bowl in numeri: dati", () => {
  const S = harvestStats;
  test("ogni carta e ogni Leggendaria esiste nel database carte", () => {
    const slugs = [
      ...S.legendaries.map((l) => l.slug),
      ...S.cards.map((c) => c.slug),
      ...S.lists.flatMap((l) => [l.legendary, ...l.cards]),
      S.winner.legendary,
      ...S.winner.cards,
      ...S.winner.sideboard,
      ...S.sideboard.map((x) => x.slug),
      ...S.top8Cards.map((x) => x.slug),
      ...S.liftUp.flatMap((x) => [x.legendary, x.card]),
      ...S.liftDown.flatMap((x) => [x.legendary, x.card]),
    ];
    for (const s of slugs) assert.ok(bySlug.has(s), s);
    for (const l of S.legendaries) assert.equal(bySlug.get(l.slug)?.legendary, true, l.slug);
  });
  test("i totali tornano", () => {
    assert.equal(S.legendaries.reduce((a, l) => a + l.decks, 0), S.totals.decks);
    assert.equal(Object.values(S.eventDecks).reduce((a, n) => a + n, 0), S.totals.decks);
    assert.equal(S.eventDecks.finals, S.totals.finalsDecks);
    assert.equal(S.top8Legendaries.reduce((a, x) => a + x.n, 0), 8);
    assert.equal(S.winner.cards.length, 12);
    for (const l of S.legendaries) assert.ok(l.wins <= l.matches && l.sweeps <= l.wins, l.slug);
    for (const m of S.matchups) {
      const back = S.matchups.find((x) => x.a === m.b && x.b === m.a);
      assert.ok(back && back.matches === m.matches && back.wins === m.matches - m.wins, `${m.a} contro ${m.b}`);
    }
  });
});
