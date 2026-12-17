/** Tutte le copie di una carta in una richiesta, con i prezzi riportati in dollari. `node --test src/lib/market/copies.test.ts`. */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { copiesUrl, copyCents, learnRates, parseCopies, type Copy, type Rates } from "./copies.ts";

const copy = (id: string, currency: number, amount: number): Copy => ({ id, grade: "9", amount, currency });

describe("copie di una carta", () => {
  test("una richiesta da 100 con il nome intero", () => {
    const q = JSON.parse(new URL(copiesUrl({ appid: 4429430 }, "A & B | #1_unique")).searchParams.get("qp")!)[0];
    assert.deepEqual([q.count, q.strQuery, q.bSearchDescriptions, q.start], [100, "A & B | #1_unique", true, 0]);
  });
  test("occupato o rotto non è una lettura", () => {
    for (const bad of [null, {}, { data: { eResult: 10 } }, { data: { eResult: 1, listings: [] } }]) assert.equal(parseCopies(bad, "x"), null);
  });
  test("il cambio viene dalle copie conosciute, quello di mezzo e dai prezzi alti", () => {
    const rates: Rates = new Map();
    learnRates(rates, [copy("a", 3, 25), copy("b", 3, 1000), copy("c", 3, 2000), copy("d", 3, 500), copy("e", 5, 1000)], new Map([["a", 29], ["b", 1070], ["c", 2140], ["d", 700]]));
    assert.equal(rates.get(3)!.rate, 1.07);
    assert.equal(copyCents(copy("z", 3, 3000), rates, new Map()), 3210);
    assert.equal(copyCents(copy("z", 5, 1000), rates, new Map()), null, "cambio mai visto");
    assert.equal(copyCents(copy("z", 1, 77), rates, new Map()), 77);
  });
  test("un prezzo già letto in dollari resta, se non è cambiato davvero", () => {
    const rates: Rates = new Map([[3, { rate: 1.07, top: 2000 }]]);
    assert.equal(copyCents(copy("b", 3, 1000), rates, new Map([["b", 1072]])), 1072);
    assert.equal(copyCents(copy("b", 3, 500), rates, new Map([["b", 1072]])), 535);
  });
  test("da un prezzo di pochi centesimi non si stima uno alto", () => {
    const rates: Rates = new Map();
    learnRates(rates, [copy("a", 8, 4500)], new Map([["a", 28]]));
    assert.equal(copyCents(copy("z", 8, 5000), rates, new Map()), 31);
    assert.equal(copyCents(copy("z", 8, 900_000), rates, new Map()), null);
  });
});
