import { NextResponse } from "next/server";
import { isLocale } from "@/lib/i18n";
import { marketFeedLabels } from "@/lib/marketFeedLabels";
import { FEED_GRADES } from "@/lib/market/feed";
import { applyChange, settingsMessage, telegramAsk, telegramPlace, telegramTarget, telegramText, type TelegramSettings } from "@/lib/market/telegram";
import { supabaseAnon } from "@/lib/supabase/public";
import type { MarketFeedSettings } from "@/lib/supabase/database";
import { telegramCall, telegramName, telegramSecretOk, telegramToken } from "@/lib/telegramBot";

/**
 * Comandi e tasti del bot Telegram (17/12/2026). Solo Telegram conosce la parola nell'intestazione. Si risponde sempre 200 a un
 * aggiornamento vero: con un errore Telegram lo rimanderebbe per ore.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const done = () => NextResponse.json({ ok: true });
const ADMINS = new Set(["creator", "administrator"]);

export async function POST(request: Request) {
  const token = telegramToken();
  if (!token) return NextResponse.json({ error: "off" }, { status: 503 });
  if (!telegramSecretOk(token, request.headers.get("x-telegram-bot-api-secret-token"))) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const update = (await request.json().catch(() => null)) as unknown;
  const name = await telegramName(token);
  const ask = name ? telegramAsk(update, name) : null;
  if (!ask) return done();

  const target = telegramTarget(ask.chat, ask.thread);
  const place = telegramPlace(target);
  /** Il tasto ha già avuto la sua risposta: ne accetta una sola, e deve arrivare in pochi secondi. */
  let pressed = false;
  const answer = async (text: string, alert = false) => {
    if (ask.callback && !pressed) return telegramCall(token, "answerCallbackQuery", { callback_query_id: ask.callback.id, ...(alert ? { text, show_alert: true } : {}) });
    return telegramCall(token, "sendMessage", { ...place, text: telegramText(text), parse_mode: "HTML" });
  };

  let l = marketFeedLabels[ask.lang];
  if (ask.checkAdmin) {
    const r = await telegramCall<{ status?: string }>(token, "getChatMember", { chat_id: place.chat_id, user_id: Number(ask.user) });
    if (!ADMINS.has(r.result?.status ?? "")) {
      if (ask.direct) await answer(l.tgAdmins, true);
      return done();
    }
  }

  // subito, prima del database: se no il tasto resta a girare e Telegram lo dà per scaduto
  if (ask.callback) {
    await answer("");
    pressed = true;
  }

  const secret = process.env.CRON_SECRET?.trim() ?? "";
  const db = supabaseAnon();
  if (!db || !secret) {
    await answer(l.error, true);
    return done();
  }
  const settings = (d: MarketFeedSettings): TelegramSettings => ({ ...d, lang: isLocale(d.lang) ? d.lang : "en" });
  const found = await db.rpc("market_feed_get", { p_key: secret, p_platform: "telegram", p_target: target, p_off: ask.kind === "stop" });
  if (found.error) {
    console.error("[telegram-bot] get", found.error.message);
    await answer(l.error, true);
    return done();
  }
  const now = found.data ? settings(found.data) : null;
  if (now) l = marketFeedLabels[now.lang];

  if (ask.kind === "stop") {
    if (ask.callback) {
      await telegramCall(token, "editMessageText", { chat_id: place.chat_id, message_id: ask.callback.message, text: telegramText(`${now ? l.off : l.none} /start`), parse_mode: "HTML" });
    } else await answer(now ? l.off : l.none);
    return done();
  }
  if (ask.kind === "status" && !now) {
    await answer(l.none);
    return done();
  }

  // /start riaccende con le impostazioni di prima; un tasto le cambia; status le mostra e basta
  const fresh: TelegramSettings = { lang: ask.lang, grades: [...FEED_GRADES.collector], max_cents: null, deals_only: false, active: true };
  let next = now ?? fresh;
  if (ask.kind === "change" && ask.change) next = applyChange(next, ask.change);
  if (ask.kind !== "status") {
    const r = await db.rpc("market_feed_set", {
      p_key: secret,
      p_platform: "telegram",
      p_target: target,
      p_place: ask.isPrivate ? null : ask.chat,
      p_lang: next.lang,
      p_grades: next.grades,
      p_max: next.max_cents,
      p_deals: next.deals_only,
      p_by: ask.user,
    });
    if (r.error) {
      console.error("[telegram-bot] set", r.error.message);
      await answer(r.error.message.includes("too_many") ? l.tooMany.replaceAll("`", "").replace("/market stop", "/stop") : l.error, true);
      return done();
    }
    next = settings(r.data);
  }
  l = marketFeedLabels[next.lang];
  const message = settingsMessage(next.active ? (ask.kind === "status" ? l.status : l.on) : l.paused, next, l, ask.isPrivate ? `https://t.me/${name}?startgroup=1` : null);
  if (ask.callback) {
    await telegramCall(token, "editMessageText", { chat_id: place.chat_id, message_id: ask.callback.message, ...message });
    return done();
  }
  const sent = await telegramCall(token, "sendMessage", { ...place, ...message });
  // se lì non si può scrivere, gli avvisi non devono restare accesi
  if (!sent.ok && ask.kind === "start" && !now && (sent.status === 403 || sent.status === 400)) await db.rpc("market_feed_get", { p_key: secret, p_platform: "telegram", p_target: target, p_off: true });
  return done();
}
