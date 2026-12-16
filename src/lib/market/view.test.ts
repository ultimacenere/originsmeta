/** Schede o tabella nel Mercato (13/12/2026): `node --test src/lib/market/view.test.ts` (in `npm test`). */
import assert from "node:assert/strict";
import { test } from "node:test";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { columnBlocks, pickView, viewOf, withView } from "./view.ts";

test("vince l'indirizzo, poi la scelta salvata, poi la vista della pagina; i valori sconosciuti non contano", () => {
  assert.equal(pickView("?vista=schede", "tabella", "table"), "cards");
  assert.equal(pickView("?sort=price", "tabella", "cards"), "table");
  assert.equal(pickView("", null, "table"), "table");
  assert.equal(pickView("?vista=boh", "boh", "cards"), "cards");
});
test("nell'indirizzo una volta sola, senza toccare i filtri", () => {
  assert.equal(withView("?q=a+b&vista=schede&sort=price", "table"), "q=a+b&sort=price&vista=tabella");
  assert.equal(withView("?vista=schede", null), "");
  assert.equal(viewOf("?" + withView("", "cards")), "cards");
});
test("le colonne in blocchi: «Mostra altre» aggiunge sotto senza rimescolare le righe già lette", () => {
  const rows = Array.from({ length: 10 }, (_, i) => i);
  assert.deepEqual(columnBlocks(rows, 4), [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9]]);
  assert.deepEqual(columnBlocks(rows.slice(0, 6), 4)[0], columnBlocks(rows, 4)[0]);
  assert.deepEqual(columnBlocks([], 4), []);
});
