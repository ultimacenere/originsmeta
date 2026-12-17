import "server-only";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/database";
import type { Db } from "@/lib/supabase/public";
import { supabaseEnabled, supabaseKey, supabaseUrl } from "@/lib/supabase/env";
import { currentUser } from "@/lib/supabase/server";
import type { Locale } from "@/lib/i18n";
import { pieceLabel } from "./entries";
import { loadMarketBoard } from "./queries";
import { loadShopPrices } from "./sources";
import { buildPriceIndex, type PriceIndex } from "./alerts";
import { dealsOf, type Deal } from "./deals";
import { liveOffers, type Offer } from "./offers";
import { loadAverages, loadGrades, loadOfferReads } from "./salesQueries";
import { CARD_GROUPS, pieceGroupOf, type BoardItem, type MarketSourceId } from "./market";

/**
 * Parti comuni delle rotte degli avvisi di prezzo (09/12/2026): /api/market/alerts, /api/market/alerts/<id>,
 * /api/market/push-subscriptions e il cron /api/cron/market-alerts.
 *
 * Chi chiama: l'app Android (e qualsiasi client) con `Authorization: Bearer <access token di Supabase>`, il sito con la
 * sessione nei cookie. Il token si verifica con `getClaims` (firma ES256 con la chiave pubblica del progetto) e va al
 * database con la richiesta: lì le policy RLS fanno vedere a ciascuno solo i suoi avvisi. Con i cookie, le richieste che
 * cambiano qualcosa devono arrivare dal sito stesso (Origin uguale) e in JSON: un altro sito non può creare o cancellare
 * avvisi a nome di chi ha la sessione aperta.
 */

export const privateHeaders = { "Cache-Control": "private, no-store" } as const;

export function jsonError(status: number, error: string, message: string) {
  return NextResponse.json({ error, message }, { status, headers: privateHeaders });
}

export type AlertsAuth = { ok: true; db: Db; userId: string } | { ok: false; response: NextResponse };

const UNSAFE = new Set(["POST", "PATCH", "PUT", "DELETE"]);

/** Origin della richiesta uguale all'host (o assente, come nelle richieste dello stesso sito di alcuni browser). */
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return request.headers.get("sec-fetch-site") !== "cross-site";
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export async function alertsAuth(request: Request): Promise<AlertsAuth> {
  if (!supabaseEnabled) return { ok: false, response: jsonError(503, "unavailable", "Accounts are not active.") };
  const header = request.headers.get("authorization") ?? "";
  const bearer = /^Bearer\s+([A-Za-z0-9._-]{20,4096})$/.exec(header)?.[1];
  if (bearer) {
    const db = createClient<Database>(supabaseUrl, supabaseKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      global: { headers: { Authorization: `Bearer ${bearer}` }, fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
    });
    const { data, error } = await db.auth.getClaims(bearer);
    const sub = data?.claims?.sub;
    if (error || !sub) return { ok: false, response: jsonError(401, "unauthorized", "Invalid or expired access token.") };
    return { ok: true, db, userId: sub };
  }
  if (header) return { ok: false, response: jsonError(401, "unauthorized", "Use Authorization: Bearer <Supabase access token>.") };
  if (UNSAFE.has(request.method) && !sameOrigin(request)) return { ok: false, response: jsonError(403, "forbidden", "Cross-site request refused.") };
  const { supabase, user } = await currentUser();
  if (!supabase || !user) return { ok: false, response: jsonError(401, "unauthorized", "Sign in to OriginsMeta to use price alerts.") };
  return { ok: true, db: supabase, userId: user.id };
}

/** Il corpo JSON della richiesta (solo `application/json`, al massimo 8 KB); null se non lo è. */
export async function jsonBody(request: Request): Promise<unknown> {
  if (!(request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) return null;
  const text = await request.text().catch(() => "");
  if (!text || text.length > 8_192) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

/** Tabella o funzione che non c'è ancora (migrazione non applicata). */
export function missingSchema(error: { code?: string | null } | null | undefined): boolean {
  return Boolean(error && ["42P01", "42883", "42703", "PGRST200", "PGRST202", "PGRST205"].includes(error.code ?? ""));
}

export const unavailable = () => jsonError(503, "unavailable", "Price alerts are not active yet.");

export type DealBoard = { offers: Offer[]; deals: Map<Offer, Deal>; items: Map<string, BoardItem>; usdPerEur: number | null };

/** I pezzi che segue un avviso «sotto la media»: quello scelto o, con scope card, tutte le versioni della carta (non le emote e i dorsi che la ritraggono). */
export function dealHashes(alert: { scope: string; card: string | null; hashName: string }, items: ReadonlyMap<string, BoardItem>): Set<string> {
  const out = new Set([alert.hashName]);
  if (alert.scope === "card" && alert.card) for (const [hash, it] of items) if (it.card === alert.card && CARD_GROUPS.includes(pieceGroupOf(it))) out.add(hash);
  return out;
}

/** Gli annunci di Steam di adesso con quelli sotto la media, come in «In vendita» (Offers.tsx), per gli avvisi. null se il tabellone non si legge. */
export async function loadDealBoard(): Promise<DealBoard | null> {
  const [board, reads] = await Promise.all([loadMarketBoard("origins"), loadOfferReads()]);
  if (!board) return null;
  const readAt = board.status?.lastPageAt ?? null;
  const offers = liveOffers(board.items, reads.graded, reads.book, readAt ? Date.parse(readAt) : null);
  return {
    offers,
    deals: dealsOf(offers, await loadAverages(readAt)),
    items: new Map(board.items.map((it) => [it.hash_name, it])),
    usdPerEur: board.fx.length ? board.fx[board.fx.length - 1].usdPerEur : null,
  };
}

type AlertItem = { hash: string; card: string | null; slug: string; name: (locale: Locale) => string };

/** I prezzi di adesso di una fonte (tabellone di Steam più quote dello Shop), per gli avvisi. null se il tabellone non si legge. */
export async function loadPriceIndex(game: MarketSourceId): Promise<{ index: PriceIndex; items: Map<string, AlertItem> } | null> {
  const [board, shop, grades] = await Promise.all([loadMarketBoard(game), loadShopPrices(game), game === "origins" ? loadGrades() : []]);
  if (!board) return null;
  const usdPerEur = board.fx.length ? board.fx[board.fx.length - 1].usdPerEur : null;
  const index = buildPriceIndex(board.items, shop.quotes, usdPerEur, grades);
  const items = new Map(board.items.map((it) => [it.slug, { hash: it.hash_name, name: (locale: Locale) => pieceLabel(it, game, locale), card: it.card, slug: it.slug }]));
  return { index, items };
}
