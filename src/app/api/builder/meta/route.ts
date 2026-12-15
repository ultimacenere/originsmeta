import { NextResponse } from "next/server";
import { playedWith, type PlayedWith } from "@/lib/community/builderMeta";
import { latestUsdPerEur } from "@/lib/market/apiServer";
import { marketEntries } from "@/lib/market/entries";
import { CARD_GROUPS } from "@/lib/market/market";
import { loadMarketSources } from "@/lib/market/sources";

/**
 * I suggerimenti del deck builder (15/12/2026): con che cosa si gioca ogni Leggendaria (solo l'ordine, nessun numero) e il
 * pezzo da collezione più economico di ogni carta sul Mercato. Una risposta sola per tutte le lingue, mezz'ora nella cache
 * della CDN: il builder la chiede dal browser, così la sua pagina resta statica. Un pezzo che manca torna vuoto.
 */
export const dynamic = "force-dynamic";

/** p = centesimi di dollaro, s = scheda del pezzo (/market/<s>), v = versione */
export type BuilderPrice = { p: number; s: string; v: string };
export type BuilderMeta = PlayedWith & { market: Record<string, BuilderPrice>; usdPerEur: number | null };

async function prices(): Promise<Pick<BuilderMeta, "market" | "usdPerEur">> {
  const { steam } = await loadMarketSources("origins");
  const market: BuilderMeta["market"] = {};
  for (const e of steam ? marketEntries(steam.items, "origins", "en") : []) {
    if (!e.card || e.price === null || !e.group || !CARD_GROUPS.includes(e.group)) continue;
    if (!market[e.card] || e.price < market[e.card].p) market[e.card] = { p: e.price, s: e.slug, v: e.tags.join(", ") };
  }
  return { market, usdPerEur: steam ? latestUsdPerEur(steam.fx) : null };
}

const orElse = <T,>(p: Promise<T>, empty: T, what: string) =>
  p.catch((e: unknown) => {
    console.error("[builder]", what, e instanceof Error ? e.message : e);
    return empty;
  });

export async function GET() {
  const [played, market] = await Promise.all([
    orElse<PlayedWith>(playedWith(), { order: [], rank: {}, lists: {} }, "tracker"),
    orElse(prices(), { market: {}, usdPerEur: null }, "market"),
  ]);
  const empty = !played.order.length && !Object.keys(market.market).length;
  const body: BuilderMeta = { ...played, ...market };
  return NextResponse.json(body, { headers: { "cache-control": empty ? "public, max-age=60, s-maxage=60" : "public, max-age=300, s-maxage=1800, stale-while-revalidate=86400" } });
}
