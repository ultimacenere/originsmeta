import assert from "node:assert/strict";
import { describe, test } from "node:test";
// @ts-expect-error TS5097: estensione .ts richiesta da Node
import { TAPE_MIN_CENTS, marketTape } from "./tape.ts";

// @ts-expect-error TS5097: estensione .ts richiesta da Node
import { LIVE_EVERY_MS, LIVE_RETRIES, LIVE_RETRY_MS, liveDelay } from "./live.ts";

const p = (id: string, price: number | null, price24h: number | null, listings = 1) => ({ id, price, price24h, listings });
const ids = (items: ReturnType<typeof p>[], each?: number) => marketTape(items, each).map((m) => m.item.id);

describe("listino del Mercato", () => {
  test("su e giù alternati, dal più forte; finito un verso va avanti l'altro", () => {
    assert.deepEqual(ids([p("giu10", 90, 100), p("su20", 120, 100), p("giu50", 50, 100), p("su80", 180, 100), p("giu30", 70, 100)]), ["su80", "giu50", "su20", "giu30", "giu10"]);
  });
  test("fuori chi non è in vendita, chi non ha il prezzo di ieri, chi è fermo e chi si muove di pochi centesimi", () => {
    assert.deepEqual(ids([p("finito", 50, 100, 0), p("nuovo", 50, null), p("senza", null, 100), p("fermo", 100, 100), p("spicci", 9, 8)]), []);
    assert.deepEqual(ids([p("giusto", 100 + TAPE_MIN_CENTS, 100)]), ["giusto"]);
  });
  test("al massimo tanti per verso", () => {
    const many = Array.from({ length: 30 }, (_, i) => p(`g${i}`, 100 + i, 200));
    assert.equal(ids(many, 4).length, 4);
    assert.equal(ids([...many, p("su", 300, 200)], 4).length, 5);
  });
});

test("prezzi che si aggiornano da soli: ogni minuto, e dopo un aggiornamento a vuoto poche riprove ravvicinate", () => {
  assert.deepEqual([0, 1, LIVE_RETRIES, LIVE_RETRIES + 1].map(liveDelay), [LIVE_EVERY_MS, LIVE_RETRY_MS, LIVE_RETRY_MS, LIVE_EVERY_MS]);
});
