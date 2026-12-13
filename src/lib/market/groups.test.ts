/**
 * Gruppi per tipo della vetrina del Mercato (13/12/2026), con i nomi veri di Steam. `node --test src/lib/market/groups.test.ts`.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { PIECE_GROUPS, pieceGroupOf, type MarketKind } from "./market.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { DEFAULT_FILTERS, activeFilterCount, boardFacets, filtersToQuery, flatGroups, groupEntries, matchesFilters, parseFilters, type MarketEntry } from "./filters.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { marketGroupLabels } from "../marketGroupLabels.ts";

const of = (hash_name: string, item_type = "Card", kind: MarketKind = "card") => pieceGroupOf({ hash_name, item_type, kind });
const entry = (slug: string, over: Partial<MarketEntry>): MarketEntry => ({ slug, title: slug, hash: slug, haystack: slug, tier: null, price: 100, kind: "card", group: "card", lastSeen: "2026-12-13T10:00:00Z", listings: 1, ...over }) as MarketEntry;

describe("gruppo di un pezzo", () => {
  test("carte: premi, livelli Prestige, illustrazioni alternative, altre", () => {
    assert.equal(of("Dracula Crimson Cup Tournament Card | Top 32_unique"), "prize");
    assert.equal(of("Van Helsing Grandmaster | Top 10_unique"), "prize");
    assert.equal(of("Dorothy | Myths & Legends | #203 | Harvest Bowl-top 32 | Alpha Edition_unique"), "prize");
    assert.equal(of("Golden Egg | Myths & Legends | #022 | Harvest Bowl-Top 4_unique"), "prize");
    assert.equal(of("Golden Egg | Myths & Legends | #022 | Prestige I_unique"), "prestige-1");
    assert.equal(of("Beauty | Myths & Legends | #178 | Prestige II_unique"), "prestige-2");
    assert.equal(of("Mulan Alpha Prestige | Prestige III_unique"), "prestige-3");
    assert.equal(of("Obliterate | Myths & Legends | #180 | Prestige IV_unique"), "prestige-4");
    assert.equal(of("Big Bad Wolf | Myths & Legends | #014 | Alternate Art | Alpha Edition_unique"), "alt");
    assert.equal(of("Merlin | Myths & Legends | #205 | Foil_rare"), "card");
  });

  test("oggetti: vince il tipo di Steam, anche con una carta o un piazzamento nel nome", () => {
    assert.equal(of("Fall 2026 Dracula | Avatar", "Avatar"), "avatar");
    assert.equal(of("Fall 2026 Dracula Castle Grandmaster Top 100 | Card Back", "Card Back"), "card-back");
    assert.equal(of("Death Cool | Sticker Emote", "Sticker Emote"), "sticker");
    assert.equal(of("Just right! | Text Emote", "Text Emote", "other"), "text");
    assert.equal(of("Goldi Capsule", "Capsule", "pack"), "capsule");
    assert.equal(of("Goldi Commander", "Commander"), "commander");
    assert.equal(of("Collector by Choice | Title", "Title", "other"), "title");
    assert.equal(of("Myths & Legends Booster", "Booster Pack", "pack"), "pack");
    assert.equal(of("Qualcosa di nuovo", "Playmat", "other"), "other");
  });
});

describe("gruppi nella vetrina", () => {
  const list = [entry("a", { group: "sticker", kind: "other", tier: "Sticker Emote" }), entry("b", { group: "prestige-1", tier: "Prestige I" }), entry("c", { group: "prize", tier: "Top 8" }), entry("d", { group: "prestige-1", tier: "Prestige I" })];

  test("nell'ordine fisso, e dentro il gruppo nell'ordine che arriva", () => {
    assert.deepEqual(groupEntries(list, DEFAULT_FILTERS)?.map((g) => [g.id, g.items.map((e) => e.slug).join("")]), [["prize", "c"], ["prestige-1", "bd"], ["sticker", "a"]]);
  });

  test("niente titoletti con un ordinamento scelto, un gruppo solo o la controfigura", () => {
    // in righe: un elenco solo, i pezzi fuori vendita in fondo e il più caro per primo nel suo gruppo
    const priced = [entry("x", { group: "sticker", price: 900 }), entry("y", { group: "prize", price: 10 }), entry("z", { group: "prize", price: null }), entry("w", { group: "prize", price: 50 })];
    assert.equal(flatGroups(groupEntries(priced, DEFAULT_FILTERS)!, ["steam"]).map((e) => e.slug).join(""), "wyxz");
    assert.equal(groupEntries(list, { ...DEFAULT_FILTERS, sort: "price" }), null);
    assert.equal(groupEntries(list, { ...DEFAULT_FILTERS, move: "up" }), null);
    assert.equal(groupEntries([list[1], list[3]], DEFAULT_FILTERS), null);
    assert.equal(groupEntries([list[0], entry("cs", { group: null })], DEFAULT_FILTERS), null);
  });

  test("il filtro group sta nell'indirizzo, conta come filtro e ignora i valori sconosciuti", () => {
    const f = parseFilters(new URLSearchParams("group=card-back"));
    assert.equal(f.group, "card-back");
    assert.equal(filtersToQuery(f), "group=card-back");
    assert.equal(activeFilterCount(f), 1);
    assert.equal(parseFilters(new URLSearchParams("group=boh")).group, null);
    const ctx = { usdPerEur: null, currency: "USD" as const, locale: "it" };
    assert.deepEqual(list.filter((e) => matchesFilters(e, { ...DEFAULT_FILTERS, group: "prestige-1" }, ctx)).map((e) => e.slug), ["b", "d"]);
  });

  test("menu: i gruppi nell'ordine della vetrina, il tipo degli oggetti non è una versione", () => {
    const facets = boardFacets(list, "it");
    assert.deepEqual(facets.groups.map((o) => [o.value, o.n]), [["prize", 1], ["prestige-1", 2], ["sticker", 1]]);
    assert.ok(!facets.tiers.some((o) => o.value === "Sticker Emote"));
  });
});

test("nomi dei gruppi in tutte e otto le lingue", () => {
  assert.equal(Object.keys(marketGroupLabels).length, 8);
  for (const [locale, l] of Object.entries(marketGroupLabels)) {
    assert.deepEqual(Object.keys(l.names).sort(), [...PIECE_GROUPS].sort(), locale);
    assert.equal(new Set(Object.values(l.names)).size, PIECE_GROUPS.length, `${locale}: due gruppi con lo stesso nome`);
    assert.ok(l.all.includes("{n}"), locale);
  }
});
