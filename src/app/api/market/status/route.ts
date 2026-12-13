import { NextResponse } from "next/server";
import { loadMarketReadAt } from "@/lib/market/queries";

/**
 * GET /api/market/status (13/12/2026): solo l'ora dell'ultima lettura di Steam, per le pagine del Mercato che si
 * aggiornano da sole (MarketLive.tsx). Uguale per tutti: mezzo minuto nella CDN, così le schede aperte non arrivano qui.
 */
export async function GET() {
  const updatedAt = await loadMarketReadAt("origins").catch(() => null);
  return NextResponse.json({ updatedAt }, { headers: { "Cache-Control": "public, max-age=0, s-maxage=30, stale-while-revalidate=30" } });
}
