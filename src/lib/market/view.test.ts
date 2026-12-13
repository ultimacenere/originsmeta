/** Schede o tabella nel Mercato (13/12/2026): `node --test src/lib/market/view.test.ts` (in `npm test`). */
import assert from "node:assert/strict";
import { test } from "node:test";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { pickView, viewOf, withView } from "./view.ts";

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
