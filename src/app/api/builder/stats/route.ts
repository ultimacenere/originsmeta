import { NextResponse, type NextRequest } from "next/server";
import { legendaryStats } from "@/lib/community/builderMeta";
import { getCard } from "@/lib/data/cards";
import { readDeckLink } from "@/lib/deckLinkServer";
import { ANALYTICS_MEMBERS_ONLY } from "@/lib/membersOnly";
import { currentUser } from "@/lib/supabase/server";

/**
 * Quota e win rate nel deck builder, solo con l'accesso (15/12/2026): la stessa regola di Analytics (03/11/2026).
 *
 * GET ?l=<Leggendaria>&d=<codice corto>,<codice corto> → { cards: { <carta>: { share, win } }, lists: [win rate | null] }.
 * Percentuali, mai il numero di partite. Dipende dalla sessione: privata e mai in cache.
 */
export const dynamic = "force-dynamic";
const headers = { "cache-control": "private, no-store" };

export async function GET(req: NextRequest) {
  if (ANALYTICS_MEMBERS_ONLY && !(await currentUser()).user) return NextResponse.json({ error: "login" }, { status: 401, headers });
  const sp = req.nextUrl.searchParams;
  const legendary = getCard(sp.get("l") ?? "");
  const decks = (sp.get("d") ?? "")
    .split(",")
    .slice(0, 2)
    .map((code) => readDeckLink(code, null))
    .map((d) => ({ legendary: d?.legendary?.slug ?? "", cards: d?.cards.map((c) => c.slug) ?? [] }));
  try {
    return NextResponse.json(await legendaryStats(legendary?.legendary ? legendary.slug : null, sp.has("d") ? decks : []), { headers });
  } catch (e) {
    console.error("[builder] stats", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "db" }, { status: 503, headers });
  }
}
