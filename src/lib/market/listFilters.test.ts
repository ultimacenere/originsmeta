/** Filtri di «In vendita» e «Vendite» nell'indirizzo (16/12/2026): `node --test src/lib/market/listFilters.test.ts` (in `npm test`). */
import assert from "node:assert/strict";
import { test } from "node:test";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { parseListFilters, toggleGrade, withListFilters } from "./listFilters.ts";

const TYPES = ["cards", "emotes"];
const none = { q: "", type: null, grades: [], max: "", sort: "new" as const, since: 0, deal: false };

test("andata e ritorno: tutti i filtri tornano uguali, quelli di partenza non si scrivono", () => {
  const all = { q: "robin hood ", type: "cards", grades: ["10E", "10", "8"], max: "2,5", sort: "low" as const, since: 2, deal: true };
  const qs = withListFilters("", all);
  assert.match(qs, /grade=10E,10,8&/);
  assert.match(qs, /since=6/);
  assert.deepEqual(parseListFilters(`?${qs}`, TYPES), all);
  assert.equal(withListFilters(`?${qs}`, none), "");
  assert.deepEqual(parseListFilters("", TYPES), none);
});
test("vista e parametri di altri restano", () => {
  assert.equal(withListFilters("?vista=schede&q=a&utm_source=x", { ...none, sort: "high" }), "sort=high&vista=schede&utm_source=x");
});
test("i valori sconosciuti non contano", () => {
  assert.deepEqual(parseListFilters("?type=boh&grade=42,-,?,9,9&sort=sold&since=7&deal=si", TYPES), { ...none, grades: ["9"] });
});
test("più gradi insieme, sempre dal più alto; toccato di nuovo, il grado esce", () => {
  assert.deepEqual(toggleGrade(toggleGrade(["9"], "10E"), "10"), ["10E", "10", "9"]);
  assert.deepEqual(toggleGrade(["10E", "9"], "9"), ["10E"]);
});
