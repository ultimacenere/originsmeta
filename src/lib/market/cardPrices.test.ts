/** Prezzi per le schede carta (14/12/2026): `node --test src/lib/market/cardPrices.test.ts`. */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { SHOP_MIN_CENTS, cardPrices, cheapestShop } from "./cardPrices.ts";

const shop = (price: number, currency: "EUR" | "USD" = "EUR") => ({ price, currency, usd: price, listings: 1, url: `https://omnimeta.shop/card/${price}`, at: "2026-12-14T00:00:00Z" });

describe("prezzi delle schede carta", () => {
  test("solo pezzi di una carta, in vendita su Steam o con un'offerta dello shop che si mostra", () => {
    const out = cardPrices([
      { slug: "a", card: "dracula", price: 120, shop: null },
      { slug: "b", card: "dracula", price: null, shop: shop(SHOP_MIN_CENTS) },
      { slug: "c", card: "dracula", price: null, shop: shop(SHOP_MIN_CENTS - 1) },
      { slug: "d", card: null, price: 50, shop: null },
      { slug: "e", card: "alice", price: 90, shop: shop(25_000) },
    ]);
    assert.deepEqual(Object.keys(out).sort(), ["a", "b", "e"]);
    assert.equal(out.b.shop?.price, SHOP_MIN_CENTS);
    // un'offerta più cara di Steam non si mostra: resta il prezzo di Steam
    assert.deepEqual(out.e, { steam: 90 });
  });

  test("l'offerta più bassa dello shop fra i pezzi della carta", () => {
    const out = cardPrices([
      { slug: "a", card: "x", price: null, shop: shop(9000) },
      { slug: "b", card: "x", price: 2500, shop: shop(2500) },
      { slug: "z", card: "y", price: 3000, shop: shop(2000) },
    ]);
    assert.equal(cheapestShop(out, ["a", "b"])?.slug, "b");
    assert.equal(cheapestShop(out, ["manca"]), null);
  });
});
