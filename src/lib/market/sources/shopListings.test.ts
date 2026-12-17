/**
 * Gli annunci di OmniMeta Shop uno per uno (17/12/2026): lettura dell'endpoint, gradi, righe per il feed.
 * `node --test src/lib/market/sources/shopListings.test.ts`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { parseShopListings, shopFeedRows, shopGrade, shopListingUsd, shopNewsAt } from "./shopListings.ts";

const ID = "3f6c1a2e-9b7d-4c1e-8a55-0d2b1c3e4f5a";
const item = (over: Record<string, unknown> = {}) => ({
  id: ID,
  hashName: "Dracula_unique",
  grade: "10 Enhanced",
  price: 1250,
  currency: "EUR",
  url: `https://omnimeta.shop/card/Dracula_unique?offer=${ID}`,
  listedAt: "2026-12-17T10:00:00.000Z",
  gradedAt: "2026-12-17T10:00:00.000Z",
  ...over,
});

test("shopGrade: i gradi dello Shop in quelli del sito", () => {
  assert.deepEqual(shopGrade("10 Enhanced"), { grade: "10E", read: true });
  assert.deepEqual(shopGrade("9.5"), { grade: "9.5", read: true });
  assert.deepEqual(shopGrade("1"), { grade: "1", read: true });
  assert.deepEqual(shopGrade("10"), { grade: "10", read: true });
  assert.deepEqual(shopGrade("none"), { grade: null, read: true });
  assert.deepEqual(shopGrade(null), { grade: null, read: false });
  for (const bad of ["0.5", "11", "9 Enhanced", "S", "", 10, undefined]) assert.equal(shopGrade(bad), undefined, String(bad));
});

test("parseShopListings: forma, voci sporche scartate", () => {
  assert.equal(parseShopListings(null), null);
  assert.equal(parseShopListings({ version: 2, items: [] }), null);
  assert.equal(parseShopListings({ version: 1 }), null);
  const out = parseShopListings({
    version: 1,
    items: [
      item(),
      item(), // stesso id: una volta sola
      item({ id: "not-a-uuid" }),
      item({ id: "3f6c1a2e-9b7d-4c1e-8a55-0d2b1c3e4f5b", url: "javascript:alert(1)" }),
      item({ id: "3f6c1a2e-9b7d-4c1e-8a55-0d2b1c3e4f5c", price: 12.5 }),
      item({ id: "3f6c1a2e-9b7d-4c1e-8a55-0d2b1c3e4f5d", currency: "GBP" }),
      item({ id: "3f6c1a2e-9b7d-4c1e-8a55-0d2b1c3e4f5e", grade: "S" }),
      item({ id: "3F6C1A2E-9B7D-4C1E-8A55-0D2B1C3E4F60", grade: null, gradedAt: null, currency: "usd" }),
      item({ id: "3f6c1a2e-9b7d-4c1e-8a55-0d2b1c3e4f61", hashName: "Mulan/Fa Mulan", grade: "none", gradedAt: undefined }),
    ],
  });
  assert.ok(out);
  assert.deepEqual(out.map((l) => l.id), [ID, "3f6c1a2e-9b7d-4c1e-8a55-0d2b1c3e4f60", "3f6c1a2e-9b7d-4c1e-8a55-0d2b1c3e4f61"]);
  assert.deepEqual(out[0], { id: ID, hash: "Dracula_unique", grade: "10E", gradeRead: true, cents: 1250, currency: "EUR", url: item().url, listedAt: Date.parse("2026-12-17T10:00:00Z"), gradedAt: Date.parse("2026-12-17T10:00:00Z") });
  assert.equal(out[1].currency, "USD");
  assert.equal(out[1].gradeRead, false);
  assert.equal(out[1].gradedAt, null);
  // senza grado e senza l'ora della lettura: vale quella dell'annuncio
  assert.equal(out[2].grade, null);
  assert.equal(out[2].gradedAt, out[2].listedAt);
});

test("shopFeedRows: grado letto, notizia dal momento in cui si può annunciare, mai oltre i 7 giorni", () => {
  const now = Date.parse("2026-12-17T10:05:00Z");
  const [fresh, unread, plain] = parseShopListings({
    version: 1,
    items: [
      item({ gradedAt: "2026-12-17T10:04:00.000Z" }), // grado letto dopo: la notizia è la lettura
      item({ id: "3f6c1a2e-9b7d-4c1e-8a55-0d2b1c3e4f60", grade: null, gradedAt: null }),
      item({ id: "3f6c1a2e-9b7d-4c1e-8a55-0d2b1c3e4f61", grade: "none", currency: "USD", listedAt: "2026-12-01T10:00:00.000Z", gradedAt: "2026-12-01T10:00:00.000Z" }),
    ],
  })!;
  assert.equal(shopNewsAt(fresh), Date.parse("2026-12-17T10:04:00Z"));
  const rows = shopFeedRows([fresh, unread, plain], now);
  assert.deepEqual(rows, [[ID, "Dracula_unique", "10E", 1250, "EUR", fresh.url, Date.parse("2026-12-17T10:04:00Z") / 1000]]);
  // un annuncio "dal futuro" (orologi diversi) vale adesso
  const ahead = shopFeedRows([{ ...fresh, listedAt: now + 60_000, gradedAt: now + 60_000 }], now);
  assert.equal(ahead[0][6], now / 1000);
  // senza grado: "-"
  assert.equal(shopFeedRows([{ ...plain, listedAt: now, gradedAt: now }], now)[0][2], "-");
});

test("shopListingUsd: euro col cambio, dollari così come sono", () => {
  assert.equal(shopListingUsd({ cents: 1000, currency: "EUR" }, 1.05), 1050);
  assert.equal(shopListingUsd({ cents: 1000, currency: "EUR" }, null), null);
  assert.equal(shopListingUsd({ cents: 999, currency: "USD" }, null), 999);
});
