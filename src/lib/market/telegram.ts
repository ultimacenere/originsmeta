import type { Locale } from "../i18n";
import type { MarketFeedLabels } from "../marketFeedLabels";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica telegram.test.ts)
import { belowText, buyLink, cardPage, FEED_GRADES, langOfDiscord, money, settingsText, type FeedGrades, type FeedListing, type FeedSettings } from "./feed.ts";

/**
 * Il bot Telegram degli annunci del Mercato (17/12/2026), funzioni pure (telegram.test.ts). /start accende gli avvisi nella chat
 * (privata, gruppo, argomento di un gruppo o canale) e mostra i tasti per cambiare gradi, prezzo massimo, sconto e lingua; /stop e
 * /status. Gli aggiornamenti arrivano a /api/telegram/webhook, i messaggi partono da /api/cron/market-feed come quelli di Discord.
 */

export type TelegramSettings = FeedSettings & { lang: Locale };
export type TelegramChange = { grades: FeedGrades } | { max: number | null } | { deals: boolean } | { lang: Locale };
export type TelegramAsk = {
  /** start, stop, status o un tasto premuto (change) */
  kind: "start" | "stop" | "status" | "change";
  chat: string;
  thread: number | null;
  user: string;
  /** Va controllato che chi scrive amministri il gruppo. Non serve in privato, nei canali (pubblica solo chi amministra) e per chi scrive come gruppo. */
  checkAdmin: boolean;
  /** Ha scritto proprio a questo bot: solo allora si risponde anche con un rifiuto. */
  direct: boolean;
  lang: Locale;
  isPrivate: boolean;
  change?: TelegramChange;
  callback?: { id: string; message: number };
};

const PRICES = [100, 500, 2000] as const;
const LANG_BUTTONS: [Locale, string][] = [["en", "EN"], ["it", "IT"], ["es", "ES"], ["fr", "FR"], ["pt", "PT"], ["de", "DE"], ["ru", "RU"], ["zh-cn", "中文"]];
const GRADE_BUTTONS: [FeedGrades, string][] = [["collector", "1·10·S"], ["one", "1"], ["ten", "10"], ["top", "9→S"], ["all", "1→S"]];

/** Dove scrivere, come sta in market_feeds.target: "chat" o "chat:argomento". */
export const telegramTarget = (chat: string, thread: number | null): string => (thread === null ? chat : `${chat}:${thread}`);
export function telegramPlace(target: string): { chat_id: number; message_thread_id?: number } {
  const [chat, thread] = target.split(":");
  return { chat_id: Number(chat), ...(thread ? { message_thread_id: Number(thread) } : {}) };
}

type Chat = { id?: unknown; type?: unknown };
type Message = { message_id?: unknown; text?: unknown; chat?: Chat; from?: { id?: unknown; language_code?: unknown }; sender_chat?: { id?: unknown }; message_thread_id?: unknown; is_topic_message?: unknown };

function changeOf(data: unknown): TelegramChange | "stop" | null {
  if (data === "stop") return "stop";
  const [key, value] = typeof data === "string" ? data.split(":") : [];
  if (key === "g" && Object.hasOwn(FEED_GRADES, value)) return { grades: value as FeedGrades };
  if (key === "p" && /^\d{1,9}$/.test(value)) return { max: Number(value) || null };
  if (key === "d") return { deals: value === "1" };
  if (key === "l") {
    const lang = LANG_BUTTONS.find(([code]) => code === value)?.[0];
    return lang ? { lang } : null;
  }
  return null;
}

/** Che cosa chiede un aggiornamento; null se non riguarda il bot (chiacchiere, comandi per un altro bot). */
export function telegramAsk(update: unknown, botName: string): TelegramAsk | null {
  const u = (update ?? {}) as { message?: Message; channel_post?: Message; callback_query?: { id?: unknown; data?: unknown; from?: Message["from"]; message?: Message } };
  const cb = u.callback_query;
  const m = cb?.message ?? u.message ?? u.channel_post;
  const chat = String(m?.chat?.id ?? "");
  if (!m || !/^-?\d{1,20}$/.test(chat)) return null;
  const from = cb ? cb.from : m.from;
  const type = m.chat?.type;
  const isPrivate = type === "private";
  const isChannel = type === "channel";
  const base = {
    chat,
    thread: m.is_topic_message === true && Number.isInteger(m.message_thread_id) ? Number(m.message_thread_id) : null,
    // nei canali e per chi scrive come gruppo non c'è una persona: conta la chat
    user: String(from?.id ?? chat),
    lang: langOfDiscord(from?.language_code),
    isPrivate,
  };
  if (cb) {
    const change = changeOf(cb.data);
    if (!change || typeof cb.id !== "string" || !Number.isInteger(m.message_id)) return null;
    const callback = { id: cb.id, message: Number(m.message_id) };
    // un tasto lo può premere chiunque legga, anche in un canale: lì si controlla sempre
    return { ...base, ...(change === "stop" ? { kind: "stop" as const } : { kind: "change" as const, change }), checkAdmin: !isPrivate, direct: true, callback };
  }
  const cmd = /^\/(start|stop|status)(?:@(\w+))?(?:\s|$)/i.exec(typeof m.text === "string" ? m.text : "");
  if (!cmd || (cmd[2] && cmd[2].toLowerCase() !== botName.toLowerCase())) return null;
  const asGroup = m.sender_chat?.id !== undefined && String(m.sender_chat.id) === chat;
  return { ...base, kind: cmd[1].toLowerCase() as "start" | "stop" | "status", checkAdmin: !isPrivate && !isChannel && !asGroup, direct: isPrivate || Boolean(cmd[2]) };
}

/** Le impostazioni dopo un tasto. */
export function applyChange(s: TelegramSettings, change: TelegramChange): TelegramSettings {
  if ("grades" in change) return { ...s, grades: FEED_GRADES[change.grades] ? [...FEED_GRADES[change.grades]!] : null };
  if ("max" in change) return { ...s, max_cents: change.max };
  if ("deals" in change) return { ...s, deals_only: change.deals };
  return { ...s, lang: change.lang };
}

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** I testi sono quelli di Discord: qui i comandi non hanno /market davanti né gli apici. */
export const telegramText = (s: string) => escape(s).replace(/`\/market (\w+)`/g, "/$1");

const same = (a: readonly string[] | null, b: readonly string[] | null) => (a === null || b === null ? a === b : a.length === b.length && a.every((g) => b.includes(g)));

/** Il messaggio con le impostazioni e i tasti per cambiarle. */
export function settingsMessage(head: string, s: TelegramSettings, l: MarketFeedLabels, groupUrl: string | null) {
  const on = (yes: boolean, text: string) => (yes ? `✅ ${text}` : text);
  return {
    text: `${telegramText(settingsText(head, s, l, s.lang))}\n\n${escape(l.tgTap)}`,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        GRADE_BUTTONS.map(([key, name]) => ({ text: on(same(s.grades, FEED_GRADES[key]), name), callback_data: `g:${key}` })),
        [...PRICES.map((p) => ({ text: on(s.max_cents === p, `≤ $${p / 100}`), callback_data: `p:${p}` })), { text: on(s.max_cents === null, "∞ $"), callback_data: "p:0" }],
        [{ text: on(s.deals_only, l.deals), callback_data: `d:${s.deals_only ? 0 : 1}` }],
        LANG_BUTTONS.slice(0, 4).map(([code, name]) => ({ text: on(s.lang === code, name), callback_data: `l:${code}` })),
        LANG_BUTTONS.slice(4).map(([code, name]) => ({ text: on(s.lang === code, name), callback_data: `l:${code}` })),
        [...(groupUrl ? [{ text: `➕ ${l.tgGroup}`, url: groupUrl }] : []), { text: `🔕 ${l.tgOff}`, callback_data: "stop" }],
      ],
    },
  };
}

/** Quanti annunci in un messaggio solo: un gruppo accetta 20 messaggi al minuto, quindi più annunci insieme sono un elenco. */
export const TELEGRAM_PER_MESSAGE = 10;

/** Uno: foto con due tasti. Di più: un elenco con i link. `photo` null = messaggio di solo testo. */
export function telegramListings(listings: readonly FeedListing[], l: MarketFeedLabels, lang: Locale, site: string, appid: number) {
  const name = (x: FeedListing) => escape([x.title, ...(x.gradeLabel ? [x.gradeLabel] : [])].join(" · "));
  const price = (x: FeedListing) => money(x.cents, "USD", lang) + (x.eur === null ? "" : ` (≈ ${money(x.eur, "EUR", lang)})`);
  const below = (x: FeedListing) => (x.pct === null ? "" : escape(belowText(x.pct, l, lang)));
  if (listings.length === 1) {
    const x = listings[0];
    return {
      photo: x.icon,
      text: [`<b>${name(x)}</b>`, escape(x.shop ? l.listedShop : l.listed).replace(/\*\*\{price\}\*\*/, () => `<b>${escape(price(x))}</b>`), ...(below(x) ? [below(x)] : []), `<i>${escape(x.shop ? l.footerShop : l.footer)}</i>`].join("\n"),
      keyboard: { inline_keyboard: [[{ text: buyLink(x, l, appid).label, url: buyLink(x, l, appid).url }], [{ text: l.open, url: cardPage(site, lang, x.slug, "telegram") }]] },
    };
  }
  const shown = listings.slice(0, TELEGRAM_PER_MESSAGE);
  const rest = listings.length - shown.length;
  return {
    photo: null,
    text: [
      ...shown.map((x) => `• <a href="${escape(cardPage(site, lang, x.slug, "telegram"))}">${name(x)}</a>\n   <b>${escape(price(x))}</b>${below(x) ? ` ${below(x)}` : ""} · <a href="${escape(buyLink(x, l, appid).url)}">${escape(buyLink(x, l, appid).label)}</a>`),
      ...(rest > 0 ? [`<a href="${site}/${lang}/market/listings">${escape(l.more.replace("{n}", String(rest)))}</a>`] : []),
      // le note dei negozi presenti nel messaggio
      ...[...(shown.some((x) => !x.shop) ? [l.footer] : []), ...(shown.some((x) => x.shop) ? [l.footerShop] : [])].map((t) => `<i>${escape(t)}</i>`),
    ].join("\n"),
    keyboard: null,
  };
}
