import { NextResponse } from "next/server";
import { isLocale, siteUrl, type Locale } from "@/lib/i18n";
import { MARKET_SOURCE_IDS, type MarketCurrency, type MarketSourceId } from "./market";
import type { MarketStatus } from "./queries";

/**
 * Parti comuni delle due rotte dell'API pubblica del Mercato (09/12/2026, fase 1): parametri generali, intestazioni di
 * cache e CORS, errori in JSON. Le forme delle risposte stanno in api.ts.
 *
 * Cache: la CDN di Vercel tiene ogni indirizzo (query compresa) 5 minuti e poi lo serve ancora mentre lo rigenera; il
 * raccoglitore scrive ogni 10 minuti e le letture hanno la data cache di 60 s (`supabasePublic`). Sola lettura, niente
 * sessione né cookie: CORS aperto.
 */
export const API_CACHE = "public, max-age=60, s-maxage=300, stale-while-revalidate=600";

export const apiHeaders = {
  "Cache-Control": API_CACHE,
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
} as const;

export type ApiCommon = { game: MarketSourceId; currency: MarketCurrency; locale: Locale; pageBase: string };

/** game (origins|standin), currency (EUR|USD, partenza USD), lang (lingua delle etichette e degli indirizzi, partenza en). */
export function apiCommon(params: URLSearchParams): ApiCommon {
  const g = params.get("game");
  const game: MarketSourceId = g && (MARKET_SOURCE_IDS as readonly string[]).includes(g) ? (g as MarketSourceId) : "origins";
  const c = params.get("currency")?.toUpperCase();
  const currency: MarketCurrency = c === "EUR" ? "EUR" : "USD";
  const lang = params.get("lang") ?? "en";
  const locale: Locale = isLocale(lang) ? lang : "en";
  return { game, currency, locale, pageBase: `${siteUrl}/${locale}${game === "standin" ? "/market/demo" : "/market"}` };
}

export const latestUsdPerEur = (fx: { usdPerEur: number }[]) => (fx.length ? fx[fx.length - 1].usdPerEur : null);
export const updatedAtOf = (status: MarketStatus | null) => status?.lastPageAt ?? null;

export function apiError(status: number, error: string, message: string) {
  // gli errori non si tengono a lungo nella CDN: un minuto
  return NextResponse.json({ error, message }, { status, headers: { ...apiHeaders, "Cache-Control": "public, max-age=30, s-maxage=60" } });
}

export function apiOptions() {
  return new NextResponse(null, { status: 204, headers: apiHeaders });
}
