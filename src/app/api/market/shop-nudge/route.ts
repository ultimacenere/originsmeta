import { after, NextResponse } from "next/server";
import { CRON_SECRET_MIN, cronAuthorized } from "@/lib/community/notifications";
import { runMarketFeed } from "@/lib/market/feedRun";

/**
 * La spinta di OmniMeta Shop (17/12/2026): lo Shop la manda appena un annuncio va in vendita (repo omnimeta-shop,
 * src/lib/originsmetaNudge.ts), con `Authorization: Bearer <SHOP_NUDGE_SECRET>`. Non porta dati: il sito rilegge gli annunci
 * dall'endpoint pubblico dello Shop, saltando la sua cache, e fa il giro del feed (src/lib/market/feedRun.ts). Risponde subito,
 * il giro continua dopo. Senza SHOP_NUDGE_SECRET (almeno 32 caratteri) è spenta: gli annunci arrivano col giro di ogni minuto.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const headers = { "cache-control": "private, no-store" };

export async function POST(request: Request) {
  const nudge = process.env.SHOP_NUDGE_SECRET?.trim() ?? "";
  const secret = process.env.CRON_SECRET?.trim() ?? "";
  if (nudge.length < CRON_SECRET_MIN || secret.length < CRON_SECRET_MIN) return NextResponse.json({ ok: false, skipped: "no_secret" }, { status: 503, headers });
  if (!cronAuthorized(request.headers.get("authorization"), nudge)) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401, headers });
  after(async () => {
    const run = await runMarketFeed(secret, "nudge");
    if (run.status !== 200) console.error("[shop-nudge]", run.status, JSON.stringify(run.body));
  });
  return NextResponse.json({ ok: true }, { status: 202, headers });
}
