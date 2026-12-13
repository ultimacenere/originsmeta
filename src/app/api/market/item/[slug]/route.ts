import { NextResponse, type NextRequest } from "next/server";
import { marketEntries } from "@/lib/market/entries";
import { attachGrades } from "@/lib/market/grades";
import { loadGrades } from "@/lib/market/salesQueries";
import { parseFilters } from "@/lib/market/filters";
import { itemResponse } from "@/lib/market/api";
import { apiCommon, apiError, apiHeaders, apiOptions, latestUsdPerEur, updatedAtOf } from "@/lib/market/apiServer";
import { loadMarketItem } from "@/lib/market/queries";
import { attachShopQuotes, loadShopPrices } from "@/lib/market/sources";
import { MARKET_RANGES, rangePoints, type MarketRange } from "@/lib/market/market";

/**
 * GET /api/market/item/<slug> (09/12/2026, fase 1): un pezzo del Mercato con lo storico in JSON, pubblico e in sola
 * lettura, per la futura app Android. Parametri: game, currency, lang, source e range (24h, 7d, 30d, all; partenza
 * 30d). Forma della risposta: `MarketApiItem` di src/lib/market/api.ts; documentazione in docs/market-api.md.
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const query = request.nextUrl.searchParams;
  const common = apiCommon(query);
  const r = query.get("range");
  const range: MarketRange = r && (MARKET_RANGES as readonly string[]).includes(r) ? (r as MarketRange) : "30d";
  const { source: choice } = parseFilters(query);
  let data;
  let shop;
  try {
    [data, shop] = await Promise.all([loadMarketItem(common.game, slug), loadShopPrices(common.game)]);
  } catch (error) {
    console.error("[api/market/item]", error instanceof Error ? error.message : error);
    return apiError(502, "upstream", "Market data could not be read, try again shortly.");
  }
  if (!data) return apiError(404, "not_found", "No market item with this slug.");
  const usdPerEur = latestUsdPerEur(data.fx);
  const [entry, ...siblings] = attachGrades(attachShopQuotes(marketEntries([data.item, ...data.siblings.map((s) => s.item)], common.game, common.locale), shop.quotes, usdPerEur), common.game === "origins" ? await loadGrades() : []);
  const history = rangePoints(range, data.hourly, data.daily, data.at);
  const body = itemResponse(entry, { range, ...history }, new Map(data.fx.map((f) => [f.day, f.usdPerEur])), siblings, {
    game: common.game,
    currency: common.currency,
    usdPerEur,
    updatedAt: updatedAtOf(data.status),
    pageBase: common.pageBase,
    shopEnabled: shop.enabled,
    // sulla scheda conta che lo Shop dia prezzi, anche se non per questo pezzo (allora `shop` è null)
    shopPrices: shop.quotes.length,
    choice,
  });
  return NextResponse.json(body, { headers: apiHeaders });
}

export function OPTIONS() {
  return apiOptions();
}
