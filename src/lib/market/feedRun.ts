import "server-only";
import { revalidatePath } from "next/cache";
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
import { loadShopListings } from "@/lib/market/sources/shop";
import { shopFeedRows } from "@/lib/market/sources/shopListings";
import { telegramListings, telegramPlace, telegramTarget } from "@/lib/market/telegram";
import { marketFeedLabels } from "@/lib/marketFeedLabels";
import { marketGradeLabels } from "@/lib/marketGradeLabels";
import { supabaseAnon } from "@/lib/supabase/public";

/**
 * Il giro del feed degli annunci (17/12/2026), condiviso da /api/cron/market-feed (il lettore veloce di Steam, e ogni minuto il
 * cron di Vercel) e da /api/market/shop-nudge (la spinta di OmniMeta Shop appena nasce un annuncio). Prima legge gli annunci
 * dello Shop e salva quelli mai visti (market_shop_ingest), poi il database dà a ogni canale i suoi annunci, Steam e Shop
 * insieme, e sposta il segno prima dell'invio: uno non parte mai due volte, anche con due giri insieme.
 */

/** Il canale non c'è più o il bot non può scriverci. */
const GONE = new Set([403, 404]);
type Platform = "discord" | "telegram";
type Sent = "ok" | "gone" | "error";
type Feed = { platform: Platform; target: string; lang: Locale; listings: FeedListing[] };
type Db = NonNullable<ReturnType<typeof supabaseAnon>>;
type Due = { feed: number; target: string; lang: string; deals_only: boolean; listing: number; store?: string; hash_name: string; grade: string; cents: number; url?: string | null; found_at: string };
export type FeedRunResult = { status: number; body: Record<string, unknown> };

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

/** Registra i comandi dei bot e l'indirizzo a cui Telegram manda i suoi (`?commands=1`). */
export async function setUpFeedBots(): Promise<FeedRunResult> {
  const bot = botConfig();
  const telegram = telegramToken();
  if (!bot && !telegram) return { status: 200, body: { ok: true, skipped: "bot_off" } };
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
  const ok = Object.values(out).every(Boolean);
  return { status: ok ? 200 : 502, body: { ok, ...out } };
}

/**
 * Gli annunci dello Shop mai visti, salvati per il feed; quanti sono nuovi, null se non si è potuto (Shop spento o che non
 * risponde, blocco SQL non ancora migrato). Non ferma mai il giro di Steam.
 */
async function ingestShop(db: Db, secret: string, mode: "feed" | "nudge"): Promise<number | null> {
  try {
    const rows = shopFeedRows(await loadShopListings(mode), Date.now());
    if (!rows.length) return 0;
    const r = await db.rpc("market_shop_ingest", { p_key: secret, p_source: "origins", p_rows: rows });
    if (r.error) {
      console.error("[market-feed] Shop", r.error.code ?? "", r.error.message);
      return null;
    }
    return r.data ?? 0;
  } catch (e) {
    console.error("[market-feed] Shop", e instanceof Error ? e.message : e);
    return null;
  }
}

/** La coda di una piattaforma: market_feed_take (Steam e Shop) e, finché il blocco ANNUNCI DELLO SHOP non è migrato, quella di prima. */
async function takeDue(db: Db, secret: string, platform: Platform) {
  const take = await db.rpc("market_feed_take", { p_key: secret, p_platform: platform });
  const missing = take.error && (take.error.code === "PGRST202" || take.error.code === "42883");
  if (!missing) return { data: take.data as Due[] | null, error: take.error };
  const claim = await db.rpc("market_feed_claim", { p_key: secret, p_platform: platform });
  return { data: claim.data as Due[] | null, error: claim.error };
}

export async function runMarketFeed(secret: string, shop: "feed" | "nudge" = "feed"): Promise<FeedRunResult> {
  const bot = botConfig();
  const telegram = telegramToken();
  if (!bot && !telegram) return { status: 200, body: { ok: true, skipped: "bot_off" } };
  const db = supabaseAnon();
  if (!db) return { status: 200, body: { ok: false, skipped: "no_community" } };
  const fromShop = await ingestShop(db, secret, shop);
  const platforms: Platform[] = [...(bot ? ["discord" as const] : []), ...(telegram ? ["telegram" as const] : [])];
  const due = await Promise.all(platforms.map(async (platform) => ({ platform, ...(await takeDue(db, secret, platform)) })));
  for (const d of due) if (d.error) console.error("[market-feed] coda", d.platform, d.error.code ?? "", d.error.message);
  if (due.every((d) => d.error)) return { status: 502, body: { ok: false, error: "db" } };
  const rows = due.flatMap((d) => (d.data ?? []).map((r) => ({ ...r, platform: d.platform })));
  // annunci nuovi: «In vendita» si rifà alla prossima visita, senza aspettare il suo minuto
  if (rows.length || fromShop) for (const l of locales) revalidatePath(`/${l}/market/listings`);
  if (!rows.length) return { status: 200, body: { ok: true, sent: 0, shop: fromShop } };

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
      shop: r.store === "shop" && r.url ? r.url : null,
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
  return { status: 200, body: { ok: ok.length === jobs.length, sent: ok.length, failed: jobs.length - ok.length, shop: fromShop } };
}
