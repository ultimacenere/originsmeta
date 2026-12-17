import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { CRON_SECRET_MIN, cronAuthorized } from "@/lib/community/notifications";
import { botCall, botConfig } from "@/lib/discordBot";
import { telegramCall, telegramSecret, telegramToken } from "@/lib/telegramBot";
import { isLocale, locales, siteUrl, type Locale } from "@/lib/i18n";
import { averageFor, DEAL_MIN_CENTS, DEAL_MIN_PCT } from "@/lib/market/deals";
import { pieceLabel } from "@/lib/market/entries";
import { feedCommands, feedMessage, type FeedListing } from "@/lib/market/feed";
import { gradeName } from "@/lib/market/grades";
import { convertCents, iconUrl, MARKET_SOURCES } from "@/lib/market/market";
import { loadMarketBoard } from "@/lib/market/queries";
import { loadAverages } from "@/lib/market/salesQueries";
import { telegramListings, telegramPlace, telegramTarget } from "@/lib/market/telegram";
import { marketFeedLabels } from "@/lib/marketFeedLabels";
import { marketGradeLabels } from "@/lib/marketGradeLabels";
import { supabaseAnon } from "@/lib/supabase/public";

/**
 * Manda su Discord e Telegram gli annunci nuovi delle carte (17/12/2026). La chiama market-watch di Supabase appena ne trova uno e una volta
 * al minuto, con `Authorization: Bearer <CRON_SECRET>`. Il database dà a ogni canale i suoi annunci e sposta il segno prima
 * dell'invio: uno non parte mai due volte. `?commands=1` registra i comandi dei bot e
 * l'indirizzo a cui Telegram manda i suoi (una volta, e quando cambiano).
 */
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const headers = { "cache-control": "private, no-store" };
/** Il canale non c'è più o il bot non può scriverci. */
const GONE = new Set([403, 404]);
type Platform = "discord" | "telegram";
type Sent = "ok" | "gone" | "error";
type Feed = { platform: Platform; target: string; lang: Locale; listings: FeedListing[] };
type Db = NonNullable<ReturnType<typeof supabaseAnon>>;

async function sendDiscord(token: string, f: Feed): Promise<Sent> {
  const r = await botCall(token, "POST", `/channels/${f.target}/messages`, feedMessage(f.listings, marketFeedLabels[f.lang], f.lang, siteUrl, MARKET_SOURCES.origins.appid));
  return r.ok ? "ok" : GONE.has(r.status) ? "gone" : "error";
}

async function sendTelegram(token: string, f: Feed, db: Db, secret: string): Promise<Sent> {
  const m = telegramListings(f.listings, marketFeedLabels[f.lang], f.lang, siteUrl, MARKET_SOURCES.origins.appid);
  const send = async (target: string) => {
    const base = { ...telegramPlace(target), parse_mode: "HTML", ...(m.keyboard ? { reply_markup: m.keyboard } : {}) };
    const photo = m.photo ? await telegramCall(token, "sendPhoto", { ...base, photo: m.photo, caption: m.text }) : null;
    // senza foto, o se Telegram non riesce a scaricarla
    if (photo && (photo.ok || photo.gone || photo.movedTo || photo.status !== 400)) return photo;
    return telegramCall(token, "sendMessage", { ...base, text: m.text, link_preview_options: { is_disabled: true } });
  };
  let r = await send(f.target);
  if (r.movedTo) {
    // il gruppo ha un numero nuovo: gli avvisi si spostano lì con le stesse impostazioni
    const target = telegramTarget(r.movedTo, telegramPlace(f.target).message_thread_id ?? null);
    const old = await db.rpc("market_feed_get", { p_key: secret, p_platform: "telegram", p_target: f.target, p_off: true });
    if (old.data) {
      const s = old.data;
      const moved = await db.rpc("market_feed_set", { p_key: secret, p_platform: "telegram", p_target: target, p_place: r.movedTo, p_lang: s.lang, p_grades: s.grades, p_max: s.max_cents, p_deals: s.deals_only, p_by: r.movedTo });
      if (moved.error) console.error("[market-feed] gruppo spostato", moved.error.message);
    }
    r = await send(target);
  }
  return r.ok ? "ok" : r.gone ? "gone" : "error";
}

async function setUp(bot: ReturnType<typeof botConfig>, telegram: string | null) {
  const out: Partial<Record<Platform, boolean>> = {};
  if (bot) out.discord = (await botCall(bot.token, "PUT", `/applications/${bot.appId}/commands`, feedCommands(marketFeedLabels))).ok;
  if (telegram) {
    const hook = await telegramCall(telegram, "setWebhook", { url: `${siteUrl}/api/telegram/webhook`, secret_token: telegramSecret(telegram), allowed_updates: ["message", "channel_post", "callback_query"], max_connections: 20 });
    const commands = await Promise.all(
      locales.map((lang) => {
        const l = marketFeedLabels[lang];
        // Telegram vuole la lingua in due lettere; l'inglese vale per tutte le altre
        return telegramCall(telegram, "setMyCommands", { commands: [{ command: "start", description: l.cmdStart }, { command: "stop", description: l.cmdStop }, { command: "status", description: l.cmdStatus }], ...(lang === "en" ? {} : { language_code: lang.slice(0, 2) }) });
      }),
    );
    out.telegram = hook.ok && commands.every((c) => c.ok);
  }
  return out;
}

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET?.trim() ?? "";
  if (secret.length < CRON_SECRET_MIN) return NextResponse.json({ ok: false, skipped: "no_secret" }, { headers });
  if (!cronAuthorized(request.headers.get("authorization"), secret)) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401, headers });
  const bot = botConfig();
  const telegram = telegramToken();
  if (!bot && !telegram) return NextResponse.json({ ok: true, skipped: "bot_off" }, { headers });
  if (new URL(request.url).searchParams.get("commands") === "1") {
    const done = await setUp(bot, telegram);
    const ok = Object.values(done).every(Boolean);
    return NextResponse.json({ ok, ...done }, { status: ok ? 200 : 502, headers });
  }
  const db = supabaseAnon();
  if (!db) return NextResponse.json({ ok: false, skipped: "no_community" }, { headers });
  const platforms: Platform[] = [...(bot ? ["discord" as const] : []), ...(telegram ? ["telegram" as const] : [])];
  const due = await Promise.all(platforms.map(async (platform) => ({ platform, ...(await db.rpc("market_feed_claim", { p_key: secret, p_platform: platform })) })));
  for (const d of due) if (d.error) console.error("[market-feed] coda", d.platform, d.error.code ?? "", d.error.message);
  if (due.every((d) => d.error)) return NextResponse.json({ ok: false, error: "db" }, { status: 502, headers });
  const rows = due.flatMap((d) => (d.data ?? []).map((r) => ({ ...r, platform: d.platform })));
  if (!rows.length) return NextResponse.json({ ok: true, sent: 0 }, { headers });
  // annunci nuovi: «In vendita» si rifà alla prossima visita, senza aspettare il suo minuto
  for (const l of locales) revalidatePath(`/${l}/market/listings`);

  const board = await loadMarketBoard("origins");
  const items = new Map((board?.items ?? []).map((i) => [i.hash_name, i]));
  const averages = await loadAverages(board?.status?.lastPageAt ?? null);
  const fx = board?.fx.at(-1)?.usdPerEur ?? null;
  const feeds = new Map<number, Feed>();
  for (const r of rows) {
    const item = items.get(r.hash_name);
    if (!item) continue;
    const lang: Locale = isLocale(r.lang) ? r.lang : "en";
    const average = averageFor({ hash: r.hash_name, grade: r.grade === "-" ? null : r.grade }, averages);
    const under = average === null || average - r.cents < DEAL_MIN_CENTS ? 0 : (1 - r.cents / average) * 100;
    const pct = under >= DEAL_MIN_PCT ? under : null;
    if (r.deals_only && pct === null) continue;
    const feed = feeds.get(r.feed) ?? { platform: r.platform, target: r.target, lang, listings: [] };
    feeds.set(r.feed, feed);
    feed.listings.push({
      title: pieceLabel(item, "origins", lang),
      grade: r.grade,
      gradeLabel: r.grade === "-" ? null : gradeName(r.grade, marketGradeLabels[lang]),
      cents: r.cents,
      eur: convertCents(r.cents, "EUR", fx),
      pct,
      hash: r.hash_name,
      slug: item.slug,
      icon: item.icon ? iconUrl(item.icon) : null,
      foundAt: r.found_at,
    });
  }

  const ok: number[] = [];
  const gone: number[] = [];
  const jobs = [...feeds];
  // a gruppi di 10: Discord accetta 50 richieste al secondo per bot, Telegram 30
  for (let n = 0; n < jobs.length; n += 10) {
    await Promise.all(
      jobs.slice(n, n + 10).map(async ([id, f]) => {
        const sent = f.platform === "telegram" ? telegram && (await sendTelegram(telegram, f, db, secret)) : bot && (await sendDiscord(bot.token, f));
        if (sent === "ok") ok.push(id);
        else if (sent === "gone") gone.push(id);
      }),
    );
  }
  if (ok.length || gone.length) {
    const r = await db.rpc("market_feed_result", { p_key: secret, p_ok: ok, p_gone: gone });
    if (r.error) console.error("[market-feed] esito", r.error.message);
  }
  return NextResponse.json({ ok: ok.length === jobs.length, sent: ok.length, failed: jobs.length - ok.length }, { headers });
}
