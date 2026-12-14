import { NextResponse } from "next/server";
import { marketEntries } from "@/lib/market/entries";
import { cardPrices, type CardPrices } from "@/lib/market/cardPrices";
import { CARD_GROUPS } from "@/lib/market/market";
import { attachShopQuotes, loadMarketSources } from "@/lib/market/sources";

/**
 * GET /api/market/cards (14/12/2026): i prezzi che le schede carta caricano dal browser, tutti insieme. Un indirizzo solo
 * per tutte le carte e tutte le lingue: dieci minuti nella CDN, cinque nel browser, quindi la funzione lavora poche volte
 * l'ora anche con migliaia di visite.
 */
export async function GET() {
  const { steam, shop } = await loadMarketSources("origins").catch(() => ({ steam: null, shop: { enabled: false, quotes: [] } }));
  if (!steam) return NextResponse.json({ error: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  const usdPerEur = steam.fx.length ? steam.fx[steam.fx.length - 1].usdPerEur : null;
  const body: CardPrices = {
    version: 1,
    updatedAt: steam.status?.lastPageAt ?? null,
    usdPerEur,
    prices: cardPrices(attachShopQuotes(marketEntries(steam.items, "origins", "en").filter((e) => e.group && CARD_GROUPS.includes(e.group)), shop.quotes, usdPerEur)),
  };
  return NextResponse.json(body, { headers: { "Cache-Control": "public, max-age=300, s-maxage=600, stale-while-revalidate=3600" } });
}
