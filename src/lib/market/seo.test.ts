/**
 * Schede dei pezzi del Mercato nei motori di ricerca (13/12/2026), con i nomi veri di Steam. `node --test src/lib/market/seo.test.ts`.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { ITEM_INDEX_MIN_SOLD, enoughSales, itemDescription, itemTitle, pieceName } from "./seo.ts";
import type { MarketEntry } from "./filters";

const LOCALES = ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"] as const;
type Piece = Pick<MarketEntry, "title" | "set" | "tier" | "group" | "hash">;
const piece = (title: string, tier: string | null, group: Piece["group"], hash: string, set: string | null = null): Piece => ({ title, tier, group, hash, set });
const ML = "Myths & Legends";
const baby = piece("Baby Bear", "Prestige I", "prestige-1", "Baby Bear | Myths & Legends | #172 | Prestige I_unique", ML);
const mulan = piece("Mulan", "Prestige III", "prestige-3", "Mulan | Myths & Legends | #207 | Prestige III_unique", ML);
const mulanAlpha = piece("Mulan", "Prestige III", "prestige-3", "Mulan Alpha Prestige | Prestige III_unique", "Alpha Prestige");

describe("quali schede si indicizzano", () => {
  test("da dieci vendite in su, contando i pezzi e non le righe", () => {
    assert.equal(enoughSales(null), false);
    assert.equal(enoughSales([{ n: ITEM_INDEX_MIN_SOLD - 1 }]), false);
    assert.equal(enoughSales([{ n: 7 }, { n: 3 }]), true);
  });
});

describe("nome del pezzo", () => {
  test("carta e livello, premi col torneo, oggetti col tipo", () => {
    assert.equal(pieceName(baby), "Baby Bear Prestige I");
    assert.equal(pieceName(piece("Dorothy", "Top 32", "prize", "Dorothy | Myths & Legends | #203 | Harvest Bowl-Top 32_unique", "Harvest Bowl")), "Dorothy Harvest Bowl Top 32");
    assert.equal(pieceName(piece("Final Cut", "Card Back", "card-back", "Final Cut | Card Back")), "Final Cut Card Back");
    assert.equal(pieceName(piece("Death Capsule", null, "capsule", "Death Capsule")), "Death Capsule");
  });
  test("due pezzi con lo stesso nome si distinguono con la collezione", () => {
    assert.equal(pieceName(mulan, [mulanAlpha]), "Mulan Myths & Legends Prestige III");
    assert.equal(pieceName(mulanAlpha, [mulan]), "Mulan Alpha Prestige Prestige III");
    assert.equal(pieceName(mulan, [mulan]), "Mulan Prestige III");
  });
});

describe("title e description", () => {
  const names = ["Baby Bear Prestige I", "Three Not So Little Pigs Prestige I", "Death Capsule", "Fairy Godmother Prestige I"];
  for (const l of LOCALES)
    test(`${l}: col gioco, entro i limiti`, () => {
      for (const n of names) {
        const t = itemTitle(l, n);
        assert.ok(t.startsWith(n) && t.endsWith(" · Origins TCG") && t.length <= 60, t);
        const d = itemDescription(l, n, baby);
        assert.ok(d.includes("Origins TCG") && d.includes("Steam") && d.length <= 158 && !d.includes("{"), d);
        if (l !== "zh-cn") assert.ok(d.length >= 120, d);
      }
    });
  test("il gioco una volta sola; la coda si accorcia prima del nome", () => {
    assert.equal(itemTitle("it", "Aladdin Prestige I"), "Aladdin Prestige I: prezzo e vendite su Steam · Origins TCG");
    assert.equal(itemTitle("it", "Three Not So Little Pigs Prestige I"), "Three Not So Little Pigs Prestige I: prezzo · Origins TCG");
    assert.equal(itemTitle("en", "Summer 2026 Origins TCG Demo Avatar").match(/Origins TCG/g)?.length, 1);
  });
  test("collezione e numero nella description, quando ci stanno", () => {
    assert.ok(itemDescription("en", "Baby Bear Prestige I", baby).includes("(Myths & Legends #172)"));
    assert.ok(!itemDescription("en", "Mulan Prestige III", mulanAlpha).includes("("));
  });
});
