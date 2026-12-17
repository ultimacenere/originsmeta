import { NextResponse } from "next/server";
import { telegramName, telegramToken } from "@/lib/telegramBot";

/** originsmeta.com/telegram (17/12/2026): il link corto al bot Telegram. Prima della configurazione porta al Mercato. */
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const token = telegramToken();
  const name = token ? await telegramName(token) : null;
  return NextResponse.redirect(name ? `https://t.me/${name}?start=site` : new URL("/en/market", request.url), 302);
}
