import { NextResponse } from "next/server";
import { botConfig, signatureOk } from "@/lib/discordBot";
import { marketFeedLabels } from "@/lib/marketFeedLabels";
import { feedRequest, langOfDiscord, settingsText } from "@/lib/market/feed";
import { supabaseAnon } from "@/lib/supabase/public";

/**
 * I comandi del bot Discord (17/12/2026), "Interactions Endpoint URL" sul portale di Discord. Solo richieste firmate da Discord.
 * Risposta entro 3 secondi, quindi una sola chiamata al database. Le conferme si vedono nel canale, il resto solo chi scrive.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 10;

const EPHEMERAL = 64;
const say = (content: string, quiet = true) => NextResponse.json({ type: 4, data: { content, ...(quiet ? { flags: EPHEMERAL } : {}), allowed_mentions: { parse: [] } } });

export async function POST(request: Request) {
  const bot = botConfig();
  if (!bot) return NextResponse.json({ error: "off" }, { status: 503 });
  const raw = await request.text();
  if (raw.length > 100_000 || !signatureOk(bot.publicKey, request.headers.get("x-signature-ed25519"), request.headers.get("x-signature-timestamp"), raw)) {
    return NextResponse.json({ error: "bad signature" }, { status: 401 });
  }
  let body: { type?: number; locale?: string };
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "bad body" }, { status: 400 });
  }
  if (body.type === 1) return NextResponse.json({ type: 1 });
  if (body.type !== 2) return say(marketFeedLabels[langOfDiscord(body.locale)].error);

  const ask = feedRequest(body);
  const l = marketFeedLabels[ask.lang];
  if (ask.kind === "refuse") return say(l[ask.why]);
  const secret = process.env.CRON_SECRET?.trim() ?? "";
  const db = supabaseAnon();
  if (!db || !secret) return say(l.error);
  if (ask.kind === "start") {
    const r = await db.rpc("market_feed_set", {
      p_key: secret,
      p_platform: "discord",
      p_target: ask.target,
      p_place: ask.place,
      p_lang: ask.lang,
      p_grades: ask.grades ? [...ask.grades] : null,
      p_max: ask.maxCents,
      p_deals: ask.deals,
      p_by: ask.by,
    });
    if (r.error) {
      console.error("[discord-bot] start", r.error.message);
      return say(r.error.message.includes("too_many") ? l.tooMany : l.error);
    }
    return say(settingsText(l.on, r.data, l, ask.lang), false);
  }
  const r = await db.rpc("market_feed_get", { p_key: secret, p_platform: "discord", p_target: ask.target, p_off: ask.kind === "stop" });
  if (r.error) {
    console.error("[discord-bot]", ask.kind, r.error.message);
    return say(l.error);
  }
  if (!r.data) return say(l.none);
  return ask.kind === "stop" ? say(l.off, false) : say(settingsText(r.data.active ? l.status : l.paused, r.data, l, ask.lang));
}
