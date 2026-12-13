import { NextResponse } from "next/server";
import { CRON_SECRET_MIN, cronAuthorized } from "@/lib/community/notifications";
import { marketRunRequest } from "@/lib/market/market";
import { supabaseKey, supabaseUrl } from "@/lib/supabase/env";

/**
 * Avvia il raccoglitore del Mercato su Supabase (13/12/2026, Pierluigi: "Letture senza PC"): il cron di Vercel la chiama due
 * volte ogni 10 minuti (vercel.json: ?part=prices ai minuti 8, 18…, ?part=grades ai minuti 3, 13…) con
 * `Authorization: Bearer <CRON_SECRET>`. La funzione market-collect risponde 202 e lavora per conto suo. Mai in cache.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const headers = { "cache-control": "private, no-store" };

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET?.trim() ?? "";
  if (secret.length < CRON_SECRET_MIN) return NextResponse.json({ ok: false, skipped: "no_secret" }, { headers });
  if (!cronAuthorized(request.headers.get("authorization"), secret)) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401, headers });
  const part = new URL(request.url).searchParams.get("part") === "grades" ? "grades" : "prices";
  const { url, init } = marketRunRequest(supabaseUrl, supabaseKey, secret, part);
  try {
    const res = await fetch(url, { ...init, cache: "no-store", signal: AbortSignal.timeout(45_000) });
    if (res.status === 202) return NextResponse.json({ ok: true, part }, { headers });
    const detail = (await res.text()).slice(0, 200);
    console.error("[market-run]", part, res.status, detail);
    return NextResponse.json({ ok: false, error: `function_${res.status}` }, { status: 502, headers });
  } catch (error) {
    console.error("[market-run]", part, error instanceof Error ? error.message : error);
    return NextResponse.json({ ok: false, error: "function_unreachable" }, { status: 502, headers });
  }
}
