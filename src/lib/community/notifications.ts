import type { InboxStatus } from "./messages";

/**
 * Avvisi per chi segue (pacchetto SEGUI, 27/09/2026): le regole in funzioni pure, senza import (a parte un tipo), così
 * si provano con `node --test src/lib/community/notifications.test.ts`. Il database sta nel blocco SEGUI di supabase/schema.sql, gli
 * invii in `notify.ts`, le letture in `notificationQueries.ts`, la sezione "Notifiche" di /account/messages in
 * src/components/follow/.
 *
 * Tre tipi di avviso, per chi segue un profilo vetrina (Creator, Autore, Pro, Staff):
 *   - `deck_published`: ha pubblicato un mazzo (Server Action di pubblicazione, dentro after());
 *   - `live`: è andato in diretta su Twitch con Origins TCG (rotta /api/cron/live, cron di Vercel ogni 10 minuti);
 *   - `guide_published`: ha pubblicato una guida della community (pacchetto GUIDE, con `notifyFollowers`);
 *   - `comic_published`: ha pubblicato un fumetto fra le news (pacchetto FUMETTI, 29/09/2026, con `notifyFollowers`);
 *   - `deck_set_published`: ha pubblicato un mazzo torneo, tre mazzi Conquest con una guida (04/10/2026,
 *     `/decks/tournament/<slug>`).
 *   - `match_ready`: la tua partita di torneo è pronta (05/10/2026, blocco TORNEO CRIMSON): non arriva da chi segui ma
 *     dal tabellone (`tm_notify_ready`), chi l'ha "causato" è l'avversario; porta alla stanza `/tournaments/<slug>/match/<id>`.
 *   - `deck_comment` e `comment_reply` (22/10/2026, blocco COMMENTI AI MAZZI): un commento sotto un tuo mazzo, una
 *     risposta a un tuo commento; li scrive `deck_comment_add`, chi l'ha "causato" è chi ha scritto; portano alla scheda
 *     del mazzo (`/decks/community/<slug>` o `/decks/tournament/<slug>`), alla sezione dei commenti.
 *   - `tournament_announcement` (19/11/2026, blocco ANNUNCI DEI TORNEI): l'organizzatore o un arbitro di un torneo a cui
 *     sei iscritto (anche in lista d'attesa) ha pubblicato un annuncio; lo scrive `tournament_announcement_post`, chi
 *     l'ha "causato" è chi ha scritto; porta alla bacheca della scheda del torneo (`/tournaments/<slug>#announcements`).
 *   - `price_alert` (09/12/2026, blocco AVVISI DI PREZZO): un tuo avviso di prezzo del Mercato è scattato; lo scrive
 *     `market_alert_fire` dal cron /api/cron/market-alerts, chi l'ha "causato" sei tu; porta alla scheda del pezzo
 *     (`/market/<slug>`, `/market/demo/<slug>` per la controfigura). Prezzo e riferimento in market_alert_events.
 * Ogni avviso porta a un percorso interno senza lingua (`target`): la scheda del mazzo, la guida
 * (`/guides/community/<slug>`), il fumetto (`/news/comics/<slug>`), la pagina /u di chi è in diretta. Il sito lo ricontrolla (`isSafeTarget`) prima di farne
 * un link. Il database verifica che il mazzo o la guida esistano, siano pubblicati e siano dell'autore dell'avviso.
 */

export const NOTIFICATION_KINDS = ["deck_published", "live", "guide_published", "comic_published", "deck_set_published", "match_ready", "deck_comment", "comment_reply", "tournament_announcement", "price_alert"] as const;
export type NotificationKind = (typeof NOTIFICATION_KINDS)[number];
/** I tipi che partono da chi pubblica (RPC `notify_followers`); la diretta parte dal cron (`notify_live`), la partita pronta dal tabellone, i commenti da `deck_comment_add`, gli annunci da `tournament_announcement_post`. */
export type PublishKind = Exclude<NotificationKind, "live" | "match_ready" | "deck_comment" | "comment_reply" | "tournament_announcement" | "price_alert">;

/** Gli avvisi dei commenti (22/10/2026): portano alla sezione dei commenti della scheda. */
export const COMMENT_KINDS: readonly NotificationKind[] = ["deck_comment", "comment_reply"];

/** Quanti avvisi mostra la sezione "Notifiche" (i più recenti). */
export const NOTIFICATIONS_SHOWN = 50;
/** Al massimo 10 invii al giorno per autore e tipo (mazzi, guide): uguale in `notify_followers`. */
export const NOTIFY_DAILY_MAX = 10;
/** Fra due avvisi di diretta della stessa persona almeno 3 ore (dall'ultimo partito davvero): uguale in `notify_live`. */
export const LIVE_COOLDOWN_HOURS = 3;
/** Gli avvisi durano 90 giorni: uguale in `notifications_prune`. */
export const NOTIFICATION_RETENTION_DAYS = 90;
/** Il registro degli invii (chi ha causato l'avviso, quando, a quante persone) dura 180 giorni: uguale in `notifications_prune`. */
export const NOTIFICATION_EVENT_RETENTION_DAYS = 180;
/** Lunghezza minima del segreto della rotta del cron (CRON_SECRET): uguale in `notify_key_ok` e in scripts/set-cron-key.mjs. */
export const CRON_SECRET_MIN = 32;
/** Ancora della sezione "Notifiche" in /account/messages. */
export const NOTIFICATIONS_ANCHOR = "notifications";

export function isNotificationKind(v: unknown): v is NotificationKind {
  return typeof v === "string" && (NOTIFICATION_KINDS as readonly string[]).includes(v);
}

const DECK_TARGET = /^\/decks\/community\/([a-z0-9-]{1,80})$/;
/** I mazzi torneo (04/10/2026): stessa forma degli slug dei mazzi, come in notify_followers. */
const DECK_SET_TARGET = /^\/decks\/tournament\/([a-z0-9-]{1,80})$/;
/** Le guide della community (pacchetto GUIDE): slug di 3-60 caratteri, parole separate da un trattino (community_guides_slug_check). */
const GUIDE_TARGET = /^\/guides\/community\/([a-z0-9]+(?:-[a-z0-9]+)*)$/;
const PROFILE_TARGET = /^\/u\/([a-z0-9_-]{1,60})$/;
/** I fumetti (pacchetto FUMETTI): slug di 3-60 caratteri come le guide (community_comics_slug_check). */
const COMIC_TARGET = /^\/news\/comics\/([a-z0-9]+(?:-[a-z0-9]+)*)$/;
/** La stanza di una partita di torneo (05/10/2026, avviso `match_ready`), come la scrive tm_notify_ready. */
const MATCH_TARGET = /^\/tournaments\/[a-z0-9-]{1,90}\/match\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** La scheda di un torneo (19/11/2026, avviso `tournament_announcement`), come la scrive tournament_announcement_post. */
const TOURNAMENT_TARGET = /^\/tournaments\/([a-z0-9-]{1,90})$/;
/** La scheda di un pezzo del Mercato (09/12/2026, avviso `price_alert`), come la scrive market_alert_fire (slug fino a 120). */
const MARKET_TARGET = /^\/market\/(demo\/)?([a-z0-9]+(?:-[a-z0-9]+)*)$/;

/** Gioco e slug del pezzo di un avviso `price_alert`, altrimenti null. */
export function marketTargetOf(target: string): { game: "origins" | "standin"; slug: string } | null {
  const m = MARKET_TARGET.exec(target);
  if (!m || m[2].length > 120) return null;
  return { game: m[1] ? "standin" : "origins", slug: m[2] };
}

function isGuideTarget(target: string): boolean {
  const slug = GUIDE_TARGET.exec(target)?.[1];
  return Boolean(slug && slug.length >= 3 && slug.length <= 60);
}

function isComicTarget(target: string): boolean {
  const slug = COMIC_TARGET.exec(target)?.[1];
  return Boolean(slug && slug.length >= 3 && slug.length <= 60);
}

/** Il percorso di un avviso è uno di quelli che il sito sa aprire: scheda di un mazzo, guida della community, fumetto, pagina /u, stanza partita, scheda di un torneo. */
export function isSafeTarget(target: unknown): target is string {
  return typeof target === "string" && target.length <= 160 && (DECK_TARGET.test(target) || DECK_SET_TARGET.test(target) || isGuideTarget(target) || isComicTarget(target) || PROFILE_TARGET.test(target) || MATCH_TARGET.test(target) || TOURNAMENT_TARGET.test(target) || marketTargetOf(target) !== null);
}

/** Lo slug del torneo di un avviso `tournament_announcement` (per leggerne il nome), altrimenti null. */
export function tournamentSlugOf(target: string): string | null {
  return TOURNAMENT_TARGET.exec(target)?.[1] ?? null;
}

/** Lo slug del mazzo di un avviso `deck_published` (per leggerne il nome), altrimenti null. */
export function deckSlugOf(target: string): string | null {
  return DECK_TARGET.exec(target)?.[1] ?? null;
}

/** Lo slug del mazzo torneo di un avviso `deck_set_published` (per leggerne il nome), altrimenti null. */
export function deckSetSlugOf(target: string): string | null {
  return DECK_SET_TARGET.exec(target)?.[1] ?? null;
}

/** Lo slug della guida di un avviso `guide_published` (per leggerne il titolo e sapere se è ancora online), altrimenti null. */
export function guideSlugOf(target: string): string | null {
  return isGuideTarget(target) ? (GUIDE_TARGET.exec(target)?.[1] ?? null) : null;
}

/** Lo slug del fumetto di un avviso `comic_published` (per leggerne il titolo e sapere se è ancora online), altrimenti null. */
export function comicSlugOf(target: string): string | null {
  return isComicTarget(target) ? (COMIC_TARGET.exec(target)?.[1] ?? null) : null;
}

/**
 * Il percorso da mandare a `notify_followers`, come lo vuole il database: per un mazzo lo slug o `/decks/community/<slug>`,
 * per una guida lo slug o `/guides/community/<slug>`, per un fumetto lo slug o `/news/comics/<slug>`. Una lingua in
 * testa (/it/…) si toglie: gli avvisi si aprono nella lingua di chi li legge. null se non ha la forma giusta (niente
 * chiamata al database).
 */
export function publishTarget(kind: PublishKind, raw: string): string | null {
  let t = String(raw ?? "").trim();
  t = t.replace(/^\/(?:en|it|es)(?=\/)/, "");
  if (kind === "deck_published") {
    if (!t.startsWith("/")) t = `/decks/community/${t}`;
    return DECK_TARGET.test(t) ? t : null;
  }
  if (kind === "deck_set_published") {
    if (!t.startsWith("/")) t = `/decks/tournament/${t}`;
    return DECK_SET_TARGET.test(t) ? t : null;
  }
  if (kind === "comic_published") {
    if (!t.startsWith("/")) t = `/news/comics/${t}`;
    return isComicTarget(t) ? t : null;
  }
  if (!t.startsWith("/")) t = `/guides/community/${t}`;
  return isGuideTarget(t) ? t : null;
}

/**
 * Da quando si mostrano e si contano gli avvisi (ISO): gli ultimi `NOTIFICATION_RETENTION_DAYS` giorni. La pulizia del
 * database li cancella dopo, ma fra un giro e l'altro il sito non li mostra già più.
 */
export function notificationsSince(now: number = Date.now()): string {
  return new Date(now - NOTIFICATION_RETENTION_DAYS * 86_400_000).toISOString();
}

/** Il link di un avviso nella lingua di chi lo legge; null per un percorso che il sito non riconosce. Gli avvisi dei commenti portano alla loro sezione. */
export function notificationHref(locale: string, target: string, kind?: NotificationKind): string | null {
  if (!isSafeTarget(target)) return null;
  // annunci (19/11/2026): alla bacheca della scheda del torneo
  if (kind === "tournament_announcement") return `/${locale}${target}#announcements`;
  return kind && COMMENT_KINDS.includes(kind) ? `/${locale}${target}#comments` : `/${locale}${target}`;
}

/**
 * Gli avvisi da leggere di un mazzo o di una guida che non è più online (`gone`: cercato e non trovato, mai per un errore
 * di lettura): non c'è niente da aprire, quindi la sezione "Notifiche" li segna come letti da sola (`MarkGoneRead`).
 * Prima restavano da leggere per sempre e tenevano accesa la busta (29/09/2026: un mazzo pubblicato per sbaglio e
 * cancellato subito).
 */
export function goneUnreadIds(items: readonly { id: number; read_at: string | null; gone: boolean }[]): number[] {
  return items.filter((n) => n.gone && !n.read_at).map((n) => n.id);
}

/* ---------- busta dell'header: messaggi + avvisi ---------- */

/** Lo stato della busta con gli avvisi non letti (campo `notifications` di /api/inbox/status). */
export type NotifiedInboxStatus = InboxStatus & { notifications?: number };

const count = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v) && v > 0 ? Math.floor(v) : typeof v === "string" && /^\d{1,9}$/.test(v) ? Number(v) : 0;

/** Aggiunge allo stato della casella il numero degli avvisi da leggere letto dal JSON della rotta (assente = 0). */
export function withNotificationCount<T extends object>(status: T | null, json: unknown): (T & { notifications: number }) | null {
  if (!status) return null;
  const n = json && typeof json === "object" && !Array.isArray(json) ? count((json as Record<string, unknown>).notifications) : 0;
  return { ...status, notifications: n };
}

/** Avvisi da leggere nello stato della busta. */
export function notificationCount(status: { notifications?: number } | null | undefined): number {
  return count(status?.notifications);
}

/**
 * Dove porta la busta: dove porterebbe per i messaggi (`messagesHref`, cioè `envelopeHref` di messages.ts) quando ci sono
 * messaggi da leggere o nessuna novità; alla sezione "Notifiche" di /account/messages quando le novità sono solo avvisi.
 */
export function envelopeTarget(messagesHref: string, messages: number, notifications: number, locale: string): string {
  if (messages > 0 || notifications < 1) return messagesHref;
  return `/${locale}/account/messages#${NOTIFICATIONS_ANCHOR}`;
}

/**
 * Nome della busta per i lettori di schermo: quello dei messaggi (`envelopeLabel` di messages.ts, "Messaggi, 2 non
 * letti") più gli avvisi, con il numero intero ("…, 3 notifiche nuove").
 */
export function envelopeAria(base: string, notifications: number, labels: { notifOne: string; notifMany: string }): string {
  const n = count(notifications);
  if (n < 1) return base;
  return `${base}, ${n === 1 ? labels.notifOne : labels.notifMany.replace("{n}", String(n))}`;
}

/* ---------- errori ---------- */

export type NotificationErrorCode = "notLoggedIn" | "forbidden" | "badTarget" | "notFound" | "unavailable" | "db";

const RAISED: Record<string, NotificationErrorCode> = {
  not_logged_in: "notLoggedIn",
  forbidden: "forbidden",
  bad_kind: "badTarget",
  bad_target: "badTarget",
  not_found: "notFound",
  too_many: "badTarget",
};

/** Dall'errore di Supabase al codice del sito; tabella o funzione mancante (migrazione non applicata) → `unavailable`. */
export function notificationErrorCode(error: { message?: string | null; code?: string | null } | null | undefined): NotificationErrorCode {
  if (!error) return "db";
  const code = error.code ?? "";
  if (["42P01", "42883", "42703", "PGRST200", "PGRST202", "PGRST205"].includes(code)) return "unavailable";
  const msg = (error.message ?? "").trim();
  return Object.hasOwn(RAISED, msg) ? RAISED[msg] : "db";
}

/**
 * Un conteggio HEAD (`select(…, { count: "exact", head: true })`) su una tabella che non c'è: PostgREST risponde 404
 * senza corpo e postgrest-js lo trasforma in 204 senza errore e senza conteggio. Una tabella che c'è risponde sempre con
 * il conteggio (200 o 206).
 */
export function missingHeadCount(res: { error: unknown; count: number | null | undefined; status: number }): boolean {
  return !res.error && (res.count === null || res.count === undefined) && res.status === 204;
}

/* ---------- cron delle dirette ---------- */

/**
 * La chiamata del cron di Vercel porta `Authorization: Bearer <CRON_SECRET>`. Senza segreto (o con uno troppo corto) la
 * rotta non fa nulla; il confronto non si ferma al primo carattere diverso.
 */
export function cronAuthorized(header: string | null | undefined, secret: string | null | undefined): boolean {
  if (!secret || secret.length < CRON_SECRET_MIN || typeof header !== "string") return false;
  const expected = `Bearer ${secret}`;
  if (header.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= header.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

/** Un profilo vetrina con un canale Twitch, da controllare. */
export type LiveProfile = { id: string; username: string; login: string };
/** Una diretta come la restituisce Helix (i campi che servono qui). */
export type LiveStream = { id?: string; user_login: string };
/** Un avviso di diretta da mandare: chi è in diretta (id del profilo) e l'id della diretta. */
export type LiveAlert = { actorId: string; username: string; streamId: string };

/**
 * Le dirette su Origins TCG dei profili (`isOrigins`, cioè `isOriginsStream` di twitchLive.ts), una per profilo e per
 * diretta. Più profili sullo stesso canale ricevono ognuno il suo avviso (i loro follower sono diversi: `notify_live`
 * registra un evento per persona e per diretta, e chi li segue tutti e due riceve un avviso solo); una diretta senza id
 * numerico si salta (il database la rifiuterebbe).
 */
export function liveAlerts<S extends LiveStream>(profiles: readonly LiveProfile[], streams: readonly S[], isOrigins: (s: S) => boolean): LiveAlert[] {
  const byLogin = new Map<string, S>();
  for (const s of streams) {
    if (!s?.user_login || typeof s.id !== "string" || !/^\d{1,40}$/.test(s.id) || !isOrigins(s)) continue;
    byLogin.set(s.user_login.toLowerCase(), s);
  }
  const out: LiveAlert[] = [];
  const seen = new Set<string>();
  for (const p of profiles) {
    const s = byLogin.get(p.login.toLowerCase());
    if (!s || seen.has(p.id)) continue;
    seen.add(p.id);
    out.push({ actorId: p.id, username: p.username, streamId: s.id as string });
  }
  return out;
}
