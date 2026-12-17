import { NextResponse } from "next/server";
import { CRON_SECRET_MIN, cronAuthorized } from "@/lib/community/notifications";
import { runMarketFeed, setUpFeedBots } from "@/lib/market/feedRun";

/**
 * Manda su Discord e Telegram gli annunci nuovi delle carte (17/12/2026), di Steam e di OmniMeta Shop. La chiama il lettore
 * veloce di Steam appena ne trova uno e una volta al minuto, e ogni minuto il cron di Vercel (per gli annunci dello Shop, anche
 * a PC spento), con `Authorization: Bearer <CRON_SECRET>`. Il giro sta in src/lib/market/feedRun.ts. `?commands=1` registra i
 * comandi dei bot e l'indirizzo a cui Telegram manda i suoi (una volta, e quando cambiano).
 */
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const headers = { "cache-control": "private, no-store" };

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET?.trim() ?? "";
  if (secret.length < CRON_SECRET_MIN) return NextResponse.json({ ok: false, skipped: "no_secret" }, { headers });
  if (!cronAuthorized(request.headers.get("authorization"), secret)) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401, headers });
  const run = new URL(request.url).searchParams.get("commands") === "1" ? await setUpFeedBots() : await runMarketFeed(secret);
  return NextResponse.json(run.body, { status: run.status, headers });
}
