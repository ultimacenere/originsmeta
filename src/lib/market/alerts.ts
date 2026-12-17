// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica alerts.test.ts)
import { formatMoney, type MarketCurrency, type MarketSourceId } from "./market.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica alerts.test.ts)
import { shopQuoteFor, type ShopQuote } from "./sources/types.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica alerts.test.ts)
import { sameGrade, steamGrade } from "./filters.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica alerts.test.ts)
import { lowGradeOf, type ItemGrades } from "./grades.ts";

/**
 * Avvisi di prezzo del Mercato (09/12/2026, fase 3 del Mercato come app a sé; decisioni di Pierluigi del 09/12/2026:
 * accesso di OriginsMeta solo per creare gli avvisi, notifiche nel sito e Web Push adesso, email e push Android più
 * avanti). Regole pure, senza import a runtime oltre alle altre regole pure del Mercato (`node --test
 * src/lib/market/alerts.test.ts`): le usano il cron /api/cron/market-alerts (quando scatta un avviso), l'API
 * /api/market/alerts (che cosa si può salvare) e la pagina "I miei avvisi".
 *
 * Un avviso guarda un pezzo del Mercato (o, con `scope: "card"`, il pezzo più economico della stessa carta) su una fonte
 * (Steam, OmniMeta Shop o la più bassa delle due) e scatta quando il prezzo si allontana dal riferimento (`baseline`, il
 * prezzo alla creazione o all'ultimo scatto) di almeno la soglia, in centesimi (`abs`) o in percento (`pct`), nel verso
 * scelto, non prima della pausa (`cooldownMinutes`) dall'ultimo scatto. Allo scatto il riferimento diventa il prezzo di
 * adesso. Tutti i prezzi sono interi in centesimi della valuta dell'avviso (EUR o USD; Steam è in dollari e si converte
 * con l'ultimo cambio BCE, lo Shop vende in euro). Il database (blocco AVVISI DI PREZZO di supabase/schema.sql)
 * ricontrolla attivo e pausa a ogni scatto.
 *
 * Dal 16/12/2026 (Pierluigi) c'è un terzo tipo, `avg`: scatta quando entra un annuncio di Steam sotto la media degli ultimi
 * 7 giorni di almeno la soglia (da 5%). Non ha un prezzo di riferimento: la media e gli annunci da segnalare li dà deals.ts,
 * e `baseline` è il prezzo dell'ultimo annuncio segnalato. Solo Steam e solo in discesa.
 */

export const MARKET_ALERT_MAX = 50;
export const PUSH_SUBSCRIPTION_MAX = 10;
export const ALERT_SOURCES = ["steam", "shop", "any"] as const;
export const ALERT_KINDS = ["pct", "abs", "avg"] as const;
export const ALERT_DIRECTIONS = ["down", "up", "both"] as const;
export const ALERT_SCOPES = ["item", "card"] as const;
/** Le pause fra due scatti che la pagina propone (minuti): 1 ora, 6 ore, 1 giorno, 1 settimana. */
export const ALERT_COOLDOWNS = [60, 360, 1440, 10080] as const;
export const ALERT_COOLDOWN_DEFAULT = 360;
export const ALERT_COOLDOWN_MIN = 60;
export const ALERT_COOLDOWN_MAX = 10080;
/** Pausa proposta per «sotto la media»: un'offerta buona dura poco. */
export const AVG_COOLDOWN_DEFAULT = 60;
export const AVG_MIN = 5;
export const AVG_MAX = 90;
export const PCT_MIN = 0.5;
export const PCT_MAX = 1000;
export const ABS_MIN = 1;
export const ABS_MAX = 100_000_000;
export const ALERT_LANGS = ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"] as const;
export const ALERT_GAMES: readonly MarketSourceId[] = ["origins", "standin"];
export const ALERTS_API_VERSION = 1;

export type AlertSource = (typeof ALERT_SOURCES)[number];
export type AlertKind = (typeof ALERT_KINDS)[number];
export type AlertDirection = (typeof ALERT_DIRECTIONS)[number];
export type AlertScope = (typeof ALERT_SCOPES)[number];
export type AlertLang = (typeof ALERT_LANGS)[number];
export type PriceSource = "steam" | "shop";

export type MarketAlert = {
  id: number;
  game: MarketSourceId;
  scope: AlertScope;
  hashName: string;
  slug: string;
  card: string | null;
  name: string;
  source: AlertSource;
  kind: AlertKind;
  /** centesimi della valuta (abs) o percento (pct, avg) */
  threshold: number;
  direction: AlertDirection;
  currency: MarketCurrency;
  /** riferimento in centesimi della valuta; null finché il pezzo non ha avuto un prezzo */
  baseline: number | null;
  baselineAt: string | null;
  cooldownMinutes: number;
  lang: AlertLang;
  active: boolean;
  lastFiredAt: string | null;
  createdAt: string;
  updatedAt: string;
};

/** Le colonne di market_alerts lette dal sito e dal cron. */
export const ALERT_COLUMNS = "id, game, scope, hash_name, slug, card, name, source, kind, threshold, direction, currency, baseline, baseline_at, cooldown_minutes, lang, active, last_fired_at, created_at, updated_at";

const has = <T extends string>(list: readonly T[], v: unknown): v is T => typeof v === "string" && (list as readonly string[]).includes(v);
const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v)) ? Number(v) : null);
const str = (v: unknown): string | null => (typeof v === "string" ? v : null);

/** Una riga di market_alerts (o di market_alerts_due) come `MarketAlert`; null se sporca. */
export function alertFromRow(row: unknown): MarketAlert | null {
  if (!row || typeof row !== "object") return null;
  const r = row as Record<string, unknown>;
  const id = num(r.id);
  const threshold = num(r.threshold);
  if (id === null || threshold === null) return null;
  if (!has(ALERT_GAMES, r.game) || !has(ALERT_SCOPES, r.scope) || !has(ALERT_SOURCES, r.source) || !has(ALERT_KINDS, r.kind) || !has(ALERT_DIRECTIONS, r.direction)) return null;
  if (r.currency !== "EUR" && r.currency !== "USD") return null;
  const hashName = str(r.hash_name);
  const slug = str(r.slug);
  if (!hashName || !slug) return null;
  const baseline = num(r.baseline);
  return {
    id,
    game: r.game,
    scope: r.scope,
    hashName,
    slug,
    card: str(r.card),
    name: str(r.name) ?? hashName,
    source: r.source,
    kind: r.kind,
    threshold,
    direction: r.direction,
    currency: r.currency,
    baseline: baseline === null ? null : Math.round(baseline),
    baselineAt: str(r.baseline_at),
    cooldownMinutes: num(r.cooldown_minutes) ?? ALERT_COOLDOWN_DEFAULT,
    lang: has(ALERT_LANGS, r.lang) ? r.lang : "en",
    active: r.active !== false,
    lastFiredAt: str(r.last_fired_at),
    createdAt: str(r.created_at) ?? "",
    updatedAt: str(r.updated_at) ?? "",
  };
}

/* ---------- che cosa si può salvare ---------- */

export type AlertRule = Pick<MarketAlert, "source" | "kind" | "threshold" | "direction" | "currency" | "cooldownMinutes">;
export type AlertInput = AlertRule & { game: MarketSourceId; slug: string; scope: AlertScope; lang: AlertLang };
export type AlertPatch = Partial<AlertRule & { active: boolean; lang: AlertLang; rebase: boolean }>;
export type AlertInputError = "invalid_body" | "slug" | "game" | "scope" | "source" | "kind" | "threshold" | "direction" | "currency" | "cooldown" | "lang" | "active";
export type Parsed<T> = { ok: true; value: T } | { ok: false; error: AlertInputError };

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** La soglia è valida per il suo tipo? Percento fra 0,5 e 1000 (con due decimali al massimo), centesimi interi da 1, sotto la media un percento intero fra 5 e 90. */
export function thresholdOk(kind: AlertKind, threshold: number): boolean {
  if (!Number.isFinite(threshold)) return false;
  if (kind === "avg") return Number.isInteger(threshold) && threshold >= AVG_MIN && threshold <= AVG_MAX;
  if (kind === "pct") return threshold >= PCT_MIN && threshold <= PCT_MAX && Math.abs(Math.round(threshold * 100) - threshold * 100) < 1e-6;
  return Number.isInteger(threshold) && threshold >= ABS_MIN && threshold <= ABS_MAX;
}

function rulePart(b: Record<string, unknown>, key: string, error: AlertInputError, ok: (v: unknown) => boolean): Parsed<unknown> | null {
  if (!(key in b) || b[key] === undefined) return null;
  return ok(b[key]) ? { ok: true, value: b[key] } : { ok: false, error };
}

/**
 * Il corpo di POST /api/market/alerts: `slug` del pezzo (obbligatorio), `game` (origins), `scope` (item), `source`
 * (any), `kind` (pct), `threshold` (obbligatoria: percento o centesimi interi), `direction` (both), `currency` (quella
 * passata da chi chiama, di solito quella della lingua), `cooldownMinutes` (360), `lang` (quella passata). Con `kind: "avg"`
 * (solo origins) fonte e verso sono sempre steam e down, la soglia parte da 5 e la pausa da 60.
 */
export function parseAlertInput(json: unknown, defaults: { currency: MarketCurrency; lang: AlertLang }): Parsed<AlertInput> {
  if (!json || typeof json !== "object" || Array.isArray(json)) return { ok: false, error: "invalid_body" };
  const b = json as Record<string, unknown>;
  if (typeof b.slug !== "string" || b.slug.length > 120 || !SLUG.test(b.slug)) return { ok: false, error: "slug" };
  const game = b.game ?? "origins";
  if (!has(ALERT_GAMES, game)) return { ok: false, error: "game" };
  const scope = b.scope ?? "item";
  if (!has(ALERT_SCOPES, scope)) return { ok: false, error: "scope" };
  const kind = b.kind ?? "pct";
  if (!has(ALERT_KINDS, kind)) return { ok: false, error: "kind" };
  const avg = kind === "avg";
  // la controfigura non ha lo storico per grado né l'elenco degli annunci
  if (avg && game !== "origins") return { ok: false, error: "game" };
  const source = avg ? "steam" : (b.source ?? "any");
  if (!has(ALERT_SOURCES, source)) return { ok: false, error: "source" };
  const threshold = num(b.threshold ?? (avg ? AVG_MIN : null));
  if (threshold === null || !thresholdOk(kind, threshold)) return { ok: false, error: "threshold" };
  const direction = avg ? "down" : (b.direction ?? "both");
  if (!has(ALERT_DIRECTIONS, direction)) return { ok: false, error: "direction" };
  const currency = b.currency ?? defaults.currency;
  if (currency !== "EUR" && currency !== "USD") return { ok: false, error: "currency" };
  const cooldown = b.cooldownMinutes ?? (avg ? AVG_COOLDOWN_DEFAULT : ALERT_COOLDOWN_DEFAULT);
  if (typeof cooldown !== "number" || !Number.isInteger(cooldown) || cooldown < ALERT_COOLDOWN_MIN || cooldown > ALERT_COOLDOWN_MAX) return { ok: false, error: "cooldown" };
  const lang = b.lang ?? defaults.lang;
  if (!has(ALERT_LANGS, lang)) return { ok: false, error: "lang" };
  return { ok: true, value: { game, slug: b.slug, scope, source, kind, threshold, direction, currency, cooldownMinutes: cooldown, lang } };
}

/**
 * Il corpo di PATCH /api/market/alerts/<id>: solo i campi da cambiare (source, kind, threshold, direction, currency,
 * cooldownMinutes, active, lang) più `rebase: true` per ripartire dal prezzo di adesso. Tipo e soglia si controllano
 * insieme a quelli che l'avviso ha già (`current`).
 */
export function parseAlertPatch(json: unknown, current: Pick<MarketAlert, "kind" | "threshold"> & { game?: MarketSourceId }): Parsed<AlertPatch> {
  if (!json || typeof json !== "object" || Array.isArray(json)) return { ok: false, error: "invalid_body" };
  const b = json as Record<string, unknown>;
  const out: AlertPatch = {};
  const checks: [string, AlertInputError, (v: unknown) => boolean][] = [
    ["source", "source", (v) => has(ALERT_SOURCES, v)],
    ["kind", "kind", (v) => has(ALERT_KINDS, v)],
    ["direction", "direction", (v) => has(ALERT_DIRECTIONS, v)],
    ["currency", "currency", (v) => v === "EUR" || v === "USD"],
    ["cooldownMinutes", "cooldown", (v) => typeof v === "number" && Number.isInteger(v) && v >= ALERT_COOLDOWN_MIN && v <= ALERT_COOLDOWN_MAX],
    ["active", "active", (v) => typeof v === "boolean"],
    ["lang", "lang", (v) => has(ALERT_LANGS, v)],
    ["rebase", "invalid_body", (v) => typeof v === "boolean"],
  ];
  for (const [key, error, ok] of checks) {
    const part = rulePart(b, key, error, ok);
    if (!part) continue;
    if (!part.ok) return part;
    (out as Record<string, unknown>)[key] = part.value;
  }
  if ("threshold" in b && b.threshold !== undefined) {
    const t = num(b.threshold);
    if (t === null) return { ok: false, error: "threshold" };
    out.threshold = t;
  }
  if (out.kind !== undefined || out.threshold !== undefined) {
    const kind = out.kind ?? current.kind;
    // cambiare il tipo senza la soglia nuova lascerebbe 10 (percento) come 10 centesimi: serve anche la soglia
    if (out.kind !== undefined && out.kind !== current.kind && out.threshold === undefined) return { ok: false, error: "threshold" };
    if (!thresholdOk(kind, out.threshold ?? current.threshold)) return { ok: false, error: "threshold" };
  }
  if ((out.kind ?? current.kind) === "avg") {
    if (current.game === "standin") return { ok: false, error: "game" };
    // fonte e verso non si scelgono: si scrivono solo quando l'avviso diventa «sotto la media»
    delete out.source;
    delete out.direction;
    delete out.rebase;
    if (current.kind !== "avg") Object.assign(out, { source: "steam", direction: "down" });
  }
  return { ok: true, value: out };
}

/** L'avviso è «sotto la media» e va azzerato l'ultimo prezzo segnalato? (Lo diventa adesso, o cambia la valuta.) */
export function patchClearsBaseline(patch: AlertPatch, current: Pick<MarketAlert, "kind" | "currency">): boolean {
  return (patch.kind ?? current.kind) === "avg" && (current.kind !== "avg" || (patch.currency !== undefined && patch.currency !== current.currency));
}

/** Il riferimento va rifatto con il prezzo di adesso? (Chiesto, o cambiano fonte o valuta: il vecchio non vale più.) */
export function patchNeedsRebase(patch: AlertPatch, current: Pick<MarketAlert, "source" | "currency"> & { kind?: AlertKind }): boolean {
  if ((patch.kind ?? current.kind) === "avg") return false;
  if (current.kind === "avg" && patch.kind !== undefined) return true;
  return patch.rebase === true || (patch.source !== undefined && patch.source !== current.source) || (patch.currency !== undefined && patch.currency !== current.currency);
}

/* ---------- prezzi ---------- */

/**
 * I prezzi di un pezzo: Steam in centesimi di dollaro, lo Shop nella sua valuta, grado per grado dal più conveniente.
 * `steamGrade` = grado della copia più economica di Steam: "?" se non lo sappiamo, null per gli oggetti senza grado.
 */
export type PiecePrices = { steamUsd: number | null; steamGrade: string | null; shop: { currency: MarketCurrency; offers: { grade: string | null; price: number }[] } | null };
export type AlertPrice = { price: number; source: PriceSource };

/** Centesimi di una valuta in centesimi interi di un'altra (null senza cambio). `usdPerEur` = dollari per un euro. */
export function convertMoney(cents: number, from: MarketCurrency, to: MarketCurrency, usdPerEur: number | null): number | null {
  if (!Number.isFinite(cents)) return null;
  if (from === to) return Math.round(cents);
  if (!usdPerEur || usdPerEur <= 0) return null;
  return Math.round(from === "EUR" ? cents * usdPerEur : cents / usdPerEur);
}

/**
 * Il prezzo di un pezzo su una fonte, nella valuta dell'avviso; con `any` il più basso (a pari prezzo Steam) fra copie dello
 * stesso grado (17/12/2026): la copia più economica di Steam e quella dello Shop con il suo grado. Una carta che su Steam non
 * c'è non prende il prezzo dello Shop, se no l'avviso scatterebbe passando da una 8.5 a una 10 Enhanced.
 */
export function piecePrice(source: AlertSource, p: PiecePrices, currency: MarketCurrency, usdPerEur: number | null): AlertPrice | null {
  const steam = source !== "shop" && p.steamUsd !== null ? convertMoney(p.steamUsd, "USD", currency, usdPerEur) : null;
  const offer = source === "shop" ? p.shop?.offers[0] : source === "any" ? p.shop?.offers.find((o) => sameGrade(o.grade, p.steamGrade)) : undefined;
  const shop = p.shop && offer && (source === "shop" || p.steamUsd !== null || p.steamGrade === null) ? convertMoney(offer.price, p.shop.currency, currency, usdPerEur) : null;
  if (steam === null && shop === null) return null;
  if (shop === null || (steam !== null && steam <= shop)) return { price: steam as number, source: "steam" };
  return { price: shop, source: "shop" };
}

/** Il più basso fra più pezzi (avvisi sulla carta): null se nessuno ha un prezzo sulla fonte. */
export function lowestPrice(source: AlertSource, pieces: readonly PiecePrices[], currency: MarketCurrency, usdPerEur: number | null): AlertPrice | null {
  let best: AlertPrice | null = null;
  for (const p of pieces) {
    const v = piecePrice(source, p, currency, usdPerEur);
    if (v && (!best || v.price < best.price)) best = v;
  }
  return best;
}

/** Il tabellone ridotto a quello che serve agli avvisi: prezzi per nome di Steam e, per carta, i pezzi. */
export type PriceIndex = { usdPerEur: number | null; byHash: Map<string, PiecePrices & { slug: string; name: string; card: string | null }>; byCard: Map<string, PiecePrices[]> };

export function buildPriceIndex(
  items: readonly { hash_name: string; slug: string; name: string; card: string | null; variant: string | null; price: number | null }[],
  quotes: readonly ShopQuote[],
  usdPerEur: number | null,
  grades: readonly ItemGrades[] = [],
): PriceIndex {
  const gradesOf = new Map(grades.map((g) => [g.hash, g.grades]));
  const byHash: PriceIndex["byHash"] = new Map();
  const byCard: PriceIndex["byCard"] = new Map();
  for (const it of items) {
    const q = quotes.length ? shopQuoteFor(quotes, { hash: it.hash_name, card: it.card, variant: it.variant }) : null;
    const prices: PiecePrices = {
      steamUsd: it.price,
      steamGrade: steamGrade({ hash: it.hash_name, lowGrade: lowGradeOf(gradesOf.get(it.hash_name), it.price) }),
      shop: q ? { currency: q.currency, offers: q.offers.map((o) => ({ grade: o.grade, price: o.priceCents })) } : null,
    };
    byHash.set(it.hash_name, { ...prices, slug: it.slug, name: it.name, card: it.card });
    if (it.card) byCard.set(it.card, [...(byCard.get(it.card) ?? []), prices]);
  }
  return { usdPerEur, byHash, byCard };
}

/** Il prezzo di adesso per un avviso (pezzo, o il pezzo più economico della carta). */
export function currentAlertPrice(alert: Pick<MarketAlert, "scope" | "hashName" | "card" | "source" | "currency">, index: PriceIndex): AlertPrice | null {
  if (alert.scope === "card" && alert.card) return lowestPrice(alert.source, index.byCard.get(alert.card) ?? [], alert.currency, index.usdPerEur);
  const p = index.byHash.get(alert.hashName);
  return p ? piecePrice(alert.source, p, alert.currency, index.usdPerEur) : null;
}

/* ---------- quando scatta ---------- */

export type AlertDecision =
  | { action: "fire"; price: number; source: PriceSource; delta: number; pct: number | null; direction: "up" | "down" }
  | { action: "rebase"; price: number; source: PriceSource }
  | { action: "skip"; reason: "inactive" | "average" | "no_price" | "cooldown" | "unchanged" | "direction" | "below" };

/** Variazione in percento dal riferimento (null con riferimento a zero). */
export function changeFrom(baseline: number, price: number): number | null {
  return baseline > 0 ? ((price - baseline) / baseline) * 100 : null;
}

/** La pausa dall'ultimo scatto è finita? */
export function cooldownOver(lastFiredAt: string | null, cooldownMinutes: number, now: number): boolean {
  if (!lastFiredAt) return true;
  const t = Date.parse(lastFiredAt);
  return !Number.isFinite(t) || now - t >= cooldownMinutes * 60_000;
}

/**
 * Che cosa fare di un avviso con il prezzo di adesso: scattare (variazione dal riferimento almeno pari alla soglia, nel
 * verso scelto, pausa finita), fissare il riferimento (non c'era: il pezzo non aveva offerte alla creazione), o niente.
 */
export function evaluateAlert(alert: Pick<MarketAlert, "active" | "kind" | "threshold" | "direction" | "baseline" | "cooldownMinutes" | "lastFiredAt">, current: AlertPrice | null, now: number): AlertDecision {
  if (!alert.active) return { action: "skip", reason: "inactive" };
  // questi li decide dealToNotify (deals.ts), annuncio per annuncio
  if (alert.kind === "avg") return { action: "skip", reason: "average" };
  if (!current) return { action: "skip", reason: "no_price" };
  if (alert.baseline === null || alert.baseline <= 0) return { action: "rebase", price: current.price, source: current.source };
  if (!cooldownOver(alert.lastFiredAt, alert.cooldownMinutes, now)) return { action: "skip", reason: "cooldown" };
  const delta = current.price - alert.baseline;
  if (delta === 0) return { action: "skip", reason: "unchanged" };
  const direction = delta > 0 ? "up" : "down";
  if (alert.direction !== "both" && alert.direction !== direction) return { action: "skip", reason: "direction" };
  const pct = changeFrom(alert.baseline, current.price);
  // un piccolo margine per i decimali: 10% esatto scatta con una soglia di 10
  const moved = alert.kind === "abs" ? Math.abs(delta) >= alert.threshold : pct !== null && Math.abs(pct) + 1e-9 >= alert.threshold;
  if (!moved) return { action: "skip", reason: "below" };
  return { action: "fire", price: current.price, source: current.source, delta, pct, direction };
}

/* ---------- indirizzi e testi ---------- */

/** Il percorso della scheda del pezzo, senza lingua (come lo scrive market_alert_fire nell'avviso). */
export function alertPath(game: MarketSourceId, slug: string): string {
  return `${game === "standin" ? "/market/demo" : "/market"}/${slug}`;
}

/** Variazione in percento per i testi: "+12,5%" / "−8%" con un decimale al massimo. */
export function formatPct(pct: number, locale: string): string {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 1, signDisplay: "exceptZero" }).format(pct) + "%";
}

export function fillAlert(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (all, key: string) => (Object.hasOwn(values, key) ? String(values[key]) : all));
}

/** La soglia in parole brevi: "10%" o "0,50 €". */
export function thresholdText(alert: Pick<MarketAlert, "kind" | "threshold" | "currency">, locale: string): string {
  if (alert.kind !== "abs") return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(alert.threshold) + "%";
  return formatMoney(alert.threshold, alert.currency, locale);
}

export type PushTexts = { title: string; up: string; down: string; deal: string };
export type PushMessage = { title: string; body: string; url: string; tag: string };

/**
 * Il contenuto della notifica push di uno scatto (JSON per public/sw-market.js), nella lingua dell'avviso: titolo, testo
 * con prezzo, variazione e riferimento di prima, indirizzo della scheda (`siteUrl` + lingua + percorso) e `tag` (una
 * notifica per avviso: la nuova sostituisce la vecchia).
 */
export function pushMessage(texts: PushTexts, alert: Pick<MarketAlert, "id" | "game" | "slug" | "name" | "currency" | "lang">, fired: { price: number; baseline: number }, siteUrl: string): PushMessage {
  const pct = changeFrom(fired.baseline, fired.price);
  const values = {
    name: alert.name,
    price: formatMoney(fired.price, alert.currency, alert.lang),
    before: formatMoney(fired.baseline, alert.currency, alert.lang),
    pct: pct === null ? "" : formatPct(pct, alert.lang),
  };
  return {
    title: fillAlert(texts.title, values),
    body: fillAlert(fired.price >= fired.baseline ? texts.up : texts.down, values),
    url: `${siteUrl.replace(/\/$/, "")}/${alert.lang}${alertPath(alert.game, alert.slug)}`,
    tag: `om-price-${alert.id}`,
  };
}

/** La notifica di un annuncio sotto la media: il pezzo in vendita (con scope card può non essere quello scelto), prezzo e media nella valuta dell'avviso. */
export function dealPushMessage(texts: PushTexts, alert: Pick<MarketAlert, "id" | "game" | "currency" | "lang">, deal: { name: string; slug: string; price: number; average: number; pct: number }, siteUrl: string): PushMessage {
  const values = {
    name: deal.name,
    price: formatMoney(deal.price, alert.currency, alert.lang),
    before: formatMoney(deal.average, alert.currency, alert.lang),
    pct: new Intl.NumberFormat(alert.lang, { style: "percent", maximumFractionDigits: 0 }).format(Math.round(deal.pct) / 100),
  };
  return { title: fillAlert(texts.title, values), body: fillAlert(texts.deal, values), url: `${siteUrl.replace(/\/$/, "")}/${alert.lang}${alertPath(alert.game, deal.slug)}`, tag: `om-price-${alert.id}` };
}

/* ---------- risposte JSON dell'API ---------- */

export type ApiAlert = {
  id: number;
  game: MarketSourceId;
  scope: AlertScope;
  slug: string;
  hashName: string;
  card: string | null;
  name: string;
  source: AlertSource;
  kind: AlertKind;
  threshold: number;
  direction: AlertDirection;
  currency: MarketCurrency;
  cooldownMinutes: number;
  lang: AlertLang;
  active: boolean;
  baseline: number | null;
  baselineAt: string | null;
  lastFiredAt: string | null;
  createdAt: string;
  /** prezzo di adesso sulla fonte dell'avviso, in centesimi della sua valuta (null senza offerte o se non letto) */
  current: number | null;
  currentSource: PriceSource | null;
  /** variazione di adesso dal riferimento, in percento con un decimale */
  change: number | null;
  /** percorso della scheda, senza lingua */
  path: string;
};

export function apiAlert(a: MarketAlert, current: AlertPrice | null): ApiAlert {
  const change = current && a.baseline !== null && a.kind !== "avg" ? changeFrom(a.baseline, current.price) : null;
  return {
    id: a.id,
    game: a.game,
    scope: a.scope,
    slug: a.slug,
    hashName: a.hashName,
    card: a.card,
    name: a.name,
    source: a.source,
    kind: a.kind,
    threshold: a.threshold,
    direction: a.direction,
    currency: a.currency,
    cooldownMinutes: a.cooldownMinutes,
    lang: a.lang,
    active: a.active,
    baseline: a.baseline,
    baselineAt: a.baselineAt,
    lastFiredAt: a.lastFiredAt,
    createdAt: a.createdAt,
    current: current?.price ?? null,
    currentSource: current?.source ?? null,
    change: change === null ? null : Math.round(change * 10) / 10,
    path: alertPath(a.game, a.slug),
  };
}

/* ---------- indirizzi push ---------- */

/**
 * I servizi push dei browser a cui il server manda le notifiche (09/12/2026): Chrome, Edge su Android, Opera, Samsung e
 * Brave (Firebase), Firefox (Mozilla), Edge su Windows (WNS), Safari (Apple). Solo https e solo questi: l'indirizzo lo
 * manda il browser, e il server non deve fare richieste verso indirizzi qualsiasi.
 */
const PUSH_HOSTS = [/^fcm\.googleapis\.com$/, /^android\.googleapis\.com$/, /^updates\.push\.services\.mozilla\.com$/, /^[a-z0-9-]+\.push\.services\.mozilla\.com$/, /^[a-z0-9-]+\.notify\.windows\.com$/, /^web\.push\.apple\.com$/, /^[a-z0-9-]+\.push\.apple\.com$/];

export function isPushEndpoint(endpoint: unknown): endpoint is string {
  if (typeof endpoint !== "string" || endpoint.length < 8 || endpoint.length > 1000) return false;
  try {
    const u = new URL(endpoint);
    return u.protocol === "https:" && !u.username && !u.password && (u.port === "" || u.port === "443") && PUSH_HOSTS.some((h) => h.test(u.hostname));
  } catch {
    return false;
  }
}

const B64URL = /^[A-Za-z0-9_-]+$/;

export type PushSubscriptionInput = { kind: "web"; endpoint: string; p256dh: string; auth: string; userAgent: string | null };

/**
 * Il corpo di POST /api/market/push-subscriptions: `{ endpoint, keys: { p256dh, auth } }` come lo dà
 * `PushSubscription.toJSON()` del browser, più `userAgent` facoltativo. `kind: "fcm"` (token dell'app Android) non si
 * accetta ancora: arriverà con l'account di Firebase.
 */
export function parsePushSubscription(json: unknown): { ok: true; value: PushSubscriptionInput } | { ok: false; error: "invalid_body" | "kind" | "endpoint" | "keys" } {
  if (!json || typeof json !== "object" || Array.isArray(json)) return { ok: false, error: "invalid_body" };
  const b = json as Record<string, unknown>;
  if ((b.kind ?? "web") !== "web") return { ok: false, error: "kind" };
  if (!isPushEndpoint(b.endpoint)) return { ok: false, error: "endpoint" };
  const keys = (b.keys && typeof b.keys === "object" ? b.keys : {}) as Record<string, unknown>;
  const p256dh = keys.p256dh;
  const auth = keys.auth;
  if (typeof p256dh !== "string" || p256dh.length < 40 || p256dh.length > 200 || !B64URL.test(p256dh)) return { ok: false, error: "keys" };
  if (typeof auth !== "string" || auth.length < 8 || auth.length > 100 || !B64URL.test(auth)) return { ok: false, error: "keys" };
  const ua = typeof b.userAgent === "string" ? b.userAgent.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, 300) : "";
  return { ok: true, value: { kind: "web", endpoint: b.endpoint, p256dh, auth, userAgent: ua || null } };
}
