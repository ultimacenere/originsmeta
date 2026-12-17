import { NextResponse } from "next/server";
import { CRON_SECRET_MIN, cronAuthorized } from "@/lib/community/notifications";
import { botConfig } from "@/lib/discordBot";
import { telegramToken } from "@/lib/telegramBot";
import { watchRunRequest } from "@/lib/market/watch";
import { supabaseKey, supabaseUrl } from "@/lib/supabase/env";

/**
 * Avvia ogni minuto il lettore veloce degli annunci su Supabase (17/12/2026, supabase/functions/market-watch). Finché non c'è
 * almeno un bot (Discord o Telegram) non parte: senza nessuno a cui mandarli, gli sguardi a Steam sarebbero richieste sprecate.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const headers = { "cache-control": "private, no-store" };

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET?.trim() ?? "";
  if (secret.length < CRON_SECRET_MIN) return NextResponse.json({ ok: false, skipped: "no_secret" }, { headers });
  if (!cronAuthorized(request.headers.get("authorization"), secret)) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401, headers });
  if (!botConfig() && !telegramToken()) return NextResponse.json({ ok: true, skipped: "bot_off" }, { headers });
  const { url, init } = watchRunRequest(supabaseUrl, supabaseKey, secret);
  try {
    const res = await fetch(url, { ...init, cache: "no-store", signal: AbortSignal.timeout(25_000) });
    if (res.ok) return NextResponse.json(await res.json(), { headers });
    console.error("[market-watch]", res.status, (await res.text()).slice(0, 200));
    return NextResponse.json({ ok: false, error: `function_${res.status}` }, { status: 502, headers });
  } catch (error) {
    console.error("[market-watch]", error instanceof Error ? error.message : error);
    return NextResponse.json({ ok: false, error: "function_unreachable" }, { status: 502, headers });
  }
}
