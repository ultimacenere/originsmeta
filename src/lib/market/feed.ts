import type { Locale } from "../i18n";
import type { MarketFeedLabels } from "../marketFeedLabels";

/**
 * Il bot Discord degli annunci del Mercato (17/12/2026), funzioni pure (feed.test.ts): comandi, risposte e messaggi. Chi lo
 * aggiunge a un server scrive /market start nel canale che vuole; chi lo aggiunge al suo account fa lo stesso nei messaggi
 * diretti con il bot. I comandi arrivano a /api/discord/interactions, i messaggi partono da /api/cron/market-feed.
 */

/** Le scelte dei gradi: una voce di Discord non è un campo libero, così nessuno sbaglia a scrivere. */
export const FEED_GRADES = {
  collector: ["1", "10", "10E", "S"],
  one: ["1"],
  ten: ["10", "10E"],
  top: ["9", "9.5", "10", "10E", "S"],
  all: null,
} as const satisfies Record<string, readonly string[] | null>;
export type FeedGrades = keyof typeof FEED_GRADES;

const GRADE_CHOICES: { name: string; value: FeedGrades }[] = [
  { name: "1 · 10 · Enhanced 10 · S", value: "collector" },
  { name: "1", value: "one" },
  { name: "10 · Enhanced 10", value: "ten" },
  { name: "9 → S", value: "top" },
  { name: "1 → S", value: "all" },
];

const LANGS: { name: string; value: Locale; discord: string }[] = [
  { name: "English", value: "en", discord: "en-US" },
  { name: "Italiano", value: "it", discord: "it" },
  { name: "Español", value: "es", discord: "es-ES" },
  { name: "Français", value: "fr", discord: "fr" },
  { name: "Português", value: "pt", discord: "pt-BR" },
  { name: "Deutsch", value: "de", discord: "de" },
  { name: "Русский", value: "ru", discord: "ru" },
  { name: "简体中文", value: "zh-cn", discord: "zh-CN" },
];

/** "es-419" → es, "en-GB" → en; una lingua che il sito non ha → inglese. */
export function langOfDiscord(code: unknown): Locale {
  const c = typeof code === "string" ? code : "";
  return (LANGS.find((l) => l.discord === c) ?? LANGS.find((l) => l.discord.split("-")[0] === c.split("-")[0]) ?? LANGS[0]).value;
}

/* ---------- permessi ---------- */

const bit = (n: number) => BigInt(1) << BigInt(n);
const VIEW = bit(10);
const SEND = bit(11);
const EMBED = bit(14);
const THREAD_SEND = bit(38);
const ADMIN = bit(3);
const MANAGE_GUILD = bit(5);
const NONE = BigInt(0);
export const BOT_PERMISSIONS = String(VIEW | SEND | EMBED | THREAD_SEND);
const bits = (v: unknown): bigint => (typeof v === "string" && /^\d{1,30}$/.test(v) ? BigInt(v) : NONE);
/** Canali che sono una discussione dentro un altro canale: lì vale un altro permesso di scrittura. */
const THREADS = new Set([10, 11, 12]);

export const inviteUrl = (appId: string): string => `https://discord.com/oauth2/authorize?client_id=${appId}&scope=bot+applications.commands&permissions=${BOT_PERMISSIONS}`;

/* ---------- comandi ---------- */

/** I comandi da registrare (PUT /applications/<id>/commands). Su un server li vede solo chi lo gestisce. */
export function feedCommands(labels: Record<Locale, MarketFeedLabels>) {
  const text = (key: "cmd" | "cmdStart" | "cmdStop" | "cmdStatus" | "optGrades" | "optMax" | "optDeals" | "optLang") => ({
    description: labels.en[key],
    description_localizations: Object.fromEntries(LANGS.filter((l) => l.value !== "en").map((l) => [l.discord, labels[l.value][key]])),
  });
  return [
    {
      name: "market",
      type: 1,
      ...text("cmd"),
      default_member_permissions: String(MANAGE_GUILD),
      // 0 = aggiunto a un server, 1 = aggiunto al proprio account; contesti: server e messaggi diretti col bot
      integration_types: [0, 1],
      contexts: [0, 1],
      options: [
        {
          name: "start",
          type: 1,
          ...text("cmdStart"),
          options: [
            { name: "grades", type: 3, ...text("optGrades"), choices: GRADE_CHOICES },
            { name: "max_price", type: 10, ...text("optMax"), min_value: 0.03, max_value: 100_000 },
            { name: "deals_only", type: 5, ...text("optDeals") },
            { name: "language", type: 3, ...text("optLang"), choices: LANGS.map(({ name, value }) => ({ name, value })) },
          ],
        },
        { name: "stop", type: 1, ...text("cmdStop") },
        { name: "status", type: 1, ...text("cmdStatus") },
      ],
    },
  ];
}

export type FeedRequest =
  | { kind: "refuse"; lang: Locale; why: "notAllowed" | "noPermission" | "error" }
  | { kind: "stop" | "status"; lang: Locale; target: string }
  | { kind: "start"; lang: Locale; target: string; place: string | null; by: string; grades: readonly string[] | null; maxCents: number | null; deals: boolean };

const SNOWFLAKE = /^\d{5,25}$/;

/** Che cosa chiede un comando /market, controllati i permessi di chi scrive e quelli del bot nel canale. */
export function feedRequest(body: unknown): FeedRequest {
  const i = (body ?? {}) as Record<string, unknown>;
  const guild = typeof i.guild_id === "string" ? i.guild_id : null;
  const own = langOfDiscord(i.locale);
  const channel = (i.channel ?? {}) as { id?: unknown; type?: unknown };
  const target = String(channel.id ?? i.channel_id ?? "");
  const member = i.member as { permissions?: unknown; user?: { id?: unknown } } | undefined;
  const by = String(member?.user?.id ?? (i.user as { id?: unknown } | undefined)?.id ?? "");
  const data = (i.data ?? {}) as { name?: unknown; options?: { name?: unknown; options?: { name?: unknown; value?: unknown }[] }[] };
  const sub = data.options?.[0];
  if (data.name !== "market" || !sub || !SNOWFLAKE.test(target) || !SNOWFLAKE.test(by)) return { kind: "refuse", lang: own, why: "error" };
  if (guild && (bits(member?.permissions) & (ADMIN | MANAGE_GUILD)) === NONE) return { kind: "refuse", lang: own, why: "notAllowed" };
  if (sub.name === "stop" || sub.name === "status") return { kind: sub.name, lang: own, target };
  if (sub.name !== "start") return { kind: "refuse", lang: own, why: "error" };
  if (guild) {
    // aggiunto solo all'account di chi scrive, il bot nel server non c'è: può rispondere al comando ma non mandare messaggi
    const owners = (i.authorizing_integration_owners ?? {}) as Record<string, unknown>;
    const can = bits(i.app_permissions);
    const need = VIEW | EMBED | (THREADS.has(Number(channel.type)) ? THREAD_SEND : SEND);
    if (owners["0"] === undefined || ((can & ADMIN) === NONE && (can & need) !== need)) return { kind: "refuse", lang: own, why: "noPermission" };
  }
  const opt = new Map((sub.options ?? []).map((o) => [String(o.name), o.value]));
  const picked = String(opt.get("grades") ?? "collector");
  const max = Number(opt.get("max_price") ?? NaN);
  const lang = LANGS.find((l) => l.value === opt.get("language"))?.value ?? (guild ? langOfDiscord(i.guild_locale) : own);
  return {
    kind: "start",
    lang,
    target,
    place: guild,
    by,
    grades: Object.hasOwn(FEED_GRADES, picked) ? FEED_GRADES[picked as FeedGrades] : FEED_GRADES.collector,
    maxCents: Number.isFinite(max) && max > 0 ? Math.min(100_000_000, Math.max(1, Math.round(max * 100))) : null,
    deals: opt.get("deals_only") === true,
  };
}

export type FeedSettings = { grades: string[] | null; max_cents: number | null; deals_only: boolean; active: boolean };

export const money = (cents: number, currency: "USD" | "EUR", locale: string) => new Intl.NumberFormat(locale, { style: "currency", currency, currencyDisplay: "narrowSymbol" }).format(cents / 100);
const shortGrade = (g: string) => (g === "10E" ? "Enhanced 10" : g);

export function settingsText(head: string, s: FeedSettings, l: MarketFeedLabels, locale: string): string {
  return [
    head,
    `• ${l.grades.replace("{v}", s.grades ? s.grades.map(shortGrade).join(", ") : l.anyGrade)}`,
    `• ${l.max.replace("{v}", s.max_cents === null ? l.noMax : money(s.max_cents, "USD", locale))}`,
    ...(s.deals_only ? [`• ${l.deals}`] : []),
  ].join("\n");
}

/* ---------- messaggi ---------- */

/**
 * Un annuncio pronto da mostrare. `pct` = quanto sta sotto la media (positivo), null se non è un affare. `shop` = l'offerta su
 * OmniMeta Shop (17/12/2026), null per gli annunci di Steam.
 */
export type FeedListing = { title: string; grade: string; gradeLabel: string | null; cents: number; eur: number | null; pct: number | null; hash: string; slug: string; icon: string | null; foundAt: string; shop?: string | null };

/** Dove si compra: la pagina di Steam col grado dell'annuncio, o l'offerta su OmniMeta Shop. */
export const buyLink = (x: Pick<FeedListing, "hash" | "grade" | "shop">, l: Pick<MarketFeedLabels, "buy" | "buyShop">, appid: number): { label: string; url: string } =>
  x.shop ? { label: l.buyShop, url: x.shop } : { label: l.buy, url: steamGradeUrl(appid, x.hash, x.grade) };

/** Discord accetta fino a 10 riquadri e 5 file di tasti; oltre, la riga "+N altri". */
export const FEED_PER_MESSAGE = 5;

/** La pagina di Steam della carta, già filtrata sul grado dell'annuncio (il parametro `q` della pagina cerca nel testo della copia). */
export function steamGradeUrl(appid: number, hash: string, grade: string): string {
  const text = grade === "-" ? "" : grade === "10E" ? "Grade 10 Enhanced" : `Grade ${grade}`;
  return `https://steamcommunity.com/market/listings/${appid}/${encodeURIComponent(hash)}${text ? `?q=${encodeURIComponent(text)}` : ""}`;
}

/** Il colore della barra: oro per S ed Enhanced 10, rosa per il grado 1 che cercano i collezionisti, menta per il resto. */
const colorOf = (grade: string) => (grade === "S" || grade === "10E" ? 0xf2c14e : grade === "1" ? 0xff7aa5 : 0x31e3bd);

const utmOf = (from: "discord" | "telegram") => `utm_source=${from}&utm_medium=bot&utm_campaign=market-bot`;
export const cardPage = (site: string, lang: Locale, slug: string, from: "discord" | "telegram") => `${site}/${lang}/market/${slug}?${utmOf(from)}`;

/** "-23%" nella lingua del canale. */
export const belowText = (pct: number, l: MarketFeedLabels, lang: Locale) => `🔥 ${l.below.replace("{pct}", new Intl.NumberFormat(lang, { style: "percent", maximumFractionDigits: 0 }).format(-Math.round(pct) / 100))}`;

export function feedMessage(listings: readonly FeedListing[], l: MarketFeedLabels, lang: Locale, site: string, appid: number) {
  const shown = listings.slice(0, FEED_PER_MESSAGE);
  const rest = listings.length - shown.length;
  const page = (x: FeedListing) => cardPage(site, lang, x.slug, "discord");
  const number = (n: number) => (shown.length > 1 ? `${n + 1}. ` : "");
  return {
    ...(rest > 0 ? { content: `[${l.more.replace("{n}", String(rest))}](<${site}/${lang}/market/listings?${utmOf("discord")}>)` } : {}),
    embeds: shown.map((x, n) => ({
      title: (number(n) + [x.title, ...(x.gradeLabel ? [x.gradeLabel] : [])].join(" · ")).slice(0, 256),
      url: page(x),
      description: [
        (x.shop ? l.listedShop : l.listed).replace("{price}", () => money(x.cents, "USD", lang) + (x.eur === null ? "" : ` (≈ ${money(x.eur, "EUR", lang)})`)),
        ...(x.pct === null ? [] : [belowText(x.pct, l, lang)]),
      ].join("\n"),
      color: colorOf(x.grade),
      ...(x.icon ? { thumbnail: { url: x.icon } } : {}),
      footer: { text: `originsmeta.com · ${x.shop ? l.footerShop : l.footer}` },
      timestamp: x.foundAt,
    })),
    components: shown.map((x, n) => ({
      type: 1,
      components: [
        { type: 2, style: 5, label: number(n) + buyLink(x, l, appid).label, url: buyLink(x, l, appid).url },
        { type: 2, style: 5, label: number(n) + l.open, url: page(x) },
      ],
    })),
    allowed_mentions: { parse: [] as string[] },
  };
}
