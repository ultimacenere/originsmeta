import { NextResponse, type NextRequest } from "next/server";
import { marketEntries } from "@/lib/market/entries";
import { attachSales } from "@/lib/market/sales";
import { attachGrades } from "@/lib/market/grades";
import { loadDepthBoard, loadGrades } from "@/lib/market/salesQueries";
import { parseFilters } from "@/lib/market/filters";
import { API_LIMIT_DEFAULT, boardResponse, intParam } from "@/lib/market/api";
import { apiCommon, apiError, apiHeaders, apiOptions, latestUsdPerEur, updatedAtOf } from "@/lib/market/apiServer";
import { attachShopQuotes, loadMarketSources, shopPriceCount } from "@/lib/market/sources";

/**
 * GET /api/market/board (09/12/2026, fase 1 del Mercato come app a sé): il tabellone del Mercato in JSON, pubblico e in
 * sola lettura, per la futura app Android. Stessi filtri dell'indirizzo del tabellone (q, card, legendary, rarity,
 * type, saga, set, tier, kind, sale, min, max, cur, period, move, sort, order, source) più game, currency, lang, offset
 * e limit. Forma della risposta: `MarketApiBoard` di src/lib/market/api.ts; documentazione in docs/market-api.md.
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const common = apiCommon(params);
  const filters = parseFilters(params);
  let sources;
  try {
    sources = await loadMarketSources(common.game);
  } catch (error) {
    console.error("[api/market/board]", error instanceof Error ? error.message : error);
    return apiError(502, "upstream", "Market data could not be read, try again shortly.");
  }
  if (!sources.steam) return apiError(503, "unavailable", "The market tracker is not active.");
  const usdPerEur = latestUsdPerEur(sources.steam.fx);
  const [depth, grades] = common.game === "origins" ? await Promise.all([loadDepthBoard(), loadGrades()]) : [null, []];
  const entries = attachGrades(attachSales(attachShopQuotes(marketEntries(sources.steam.items, common.game, common.locale), sources.shop.quotes, usdPerEur), depth ?? []), grades);
  const body = boardResponse(
    entries,
    filters,
    {
      game: common.game,
      currency: common.currency,
      usdPerEur,
      updatedAt: updatedAtOf(sources.steam.status),
      pageBase: common.pageBase,
      shopEnabled: sources.shop.enabled,
      shopPrices: shopPriceCount(entries),
      choice: filters.source,
    },
    { offset: intParam(params.get("offset"), 0), limit: intParam(params.get("limit"), API_LIMIT_DEFAULT) },
    common.locale,
  );
  return NextResponse.json(body, { headers: apiHeaders });
}

export function OPTIONS() {
  return apiOptions();
}
