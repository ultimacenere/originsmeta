import { NextResponse } from "next/server";
import { inviteUrl } from "@/lib/market/feed";

/** originsmeta.com/bot (17/12/2026): il link corto per aggiungere il bot Discord. Prima della configurazione porta al Mercato. */
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const appId = process.env.DISCORD_APP_ID?.trim() ?? "";
  return NextResponse.redirect(/^\d{5,25}$/.test(appId) ? inviteUrl(appId) : new URL("/en/market", request.url), 302);
}
