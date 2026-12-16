import type { Db } from "@/lib/supabase/public";
import type { NotificationRow } from "@/lib/supabase/database";
import type { Profile } from "./types";
import {
  NOTIFICATIONS_SHOWN,
  comicSlugOf,
  deckSetSlugOf,
  deckSlugOf,
  guideSlugOf,
  isNotificationKind,
  marketTargetOf,
  missingHeadCount,
  notificationErrorCode,
  notificationsSince,
  tournamentSlugOf,
  type NotificationErrorCode,
} from "./notifications";

/**
 * Letture degli avvisi (pacchetto SEGUI, 27/09/2026), solo lato server e con la sessione di chi guarda: la policy fa
 * vedere a ciascuno solo i suoi. Le usano la rotta /api/inbox/status (numero per la busta dell'header) e la sezione
 * "Notifiche" di /account/messages (pagina privata e dinamica). Solo gli avvisi degli ultimi 90 giorni
 * (`notificationsSince`), anche se la pulizia del database non è ancora passata.
 *
 * Nessuna lancia: la busta e la pagina dei messaggi non si rompono per gli avvisi. Prima della migrazione (tabella
 * mancante) il numero è 0 e la sezione non compare (`unavailable`); per 5 minuti non si riprova a leggere la tabella
 * (stesso schema di `missingUntil` in creators.ts).
 */

export type NotificationActor = Profile & { id: string };

/**
 * Un avviso da mostrare: chi ha fatto la cosa e, per un mazzo, il nome (null se il mazzo non è più pubblico); per una
 * guida il titolo (null se la guida non è più online: riportata tra le bozze, nascosta dallo staff o eliminata).
 * `gone`: il mazzo o la guida sono stati cercati e non ci sono più (con un errore di lettura resta false).
 */
export type NotificationItem = NotificationRow & { actor: NotificationActor | null; deckName: string | null; guideTitle: string | null; comicTitle: string | null; setName?: string | null; tournamentName?: string | null; priceAlert?: PriceAlertDetail | null; gone: boolean };

/** Avviso di prezzo del Mercato (09/12/2026): nome del pezzo e scatto (prezzo e riferimento in centesimi della valuta; con `belowAverage` il riferimento è la media dei 7 giorni). */
export type PriceAlertDetail = { name: string | null; price: number | null; baseline: number | null; currency: "EUR" | "USD" | null; belowAverage: boolean; grade: string | null };
type PriceEvent = { notification_id: number | null; price: number; baseline: number; currency: "EUR" | "USD"; below_average?: boolean; grade?: string | null };

export type NotificationsResult = { ok: true; data: { items: NotificationItem[]; unread: number } } | { ok: false; error: NotificationErrorCode };

const COLUMNS = "id, user_id, kind, actor_id, target, created_at, read_at";
const MISSING_RETRY_MS = 5 * 60_000;
const state = { missingUntil: 0 };

function missing(error: { message?: string; code?: string } | null): boolean {
  if (notificationErrorCode(error) !== "unavailable") return false;
  state.missingUntil = Date.now() + MISSING_RETRY_MS;
  return true;
}

function priceDetail(e: PriceEvent | undefined, name: string | undefined): PriceAlertDetail {
  return { name: name ?? null, price: e?.price ?? null, baseline: e?.baseline ?? null, currency: e?.currency ?? null, belowAverage: e?.below_average === true, grade: e?.grade ?? null };
}

/** Gli scatti degli avvisi di prezzo; prima della migrazione del 16/12/2026 (42703) senza le colonne «sotto la media». */
async function priceEventsOf(client: Db, ids: number[]): Promise<PriceEvent[]> {
  const res = await client.from("market_alert_events").select("notification_id, price, baseline, currency, below_average, grade").in("notification_id", ids);
  if (res.error?.code !== "42703") return res.data ?? [];
  return (await client.from("market_alert_events").select("notification_id, price, baseline, currency").in("notification_id", ids)).data ?? [];
}

/**
 * Avvisi da leggere di `userId`, per la busta dell'header. 0 con qualsiasi errore. Prima della migrazione la richiesta
 * HEAD su una tabella che non c'è risponde 404 senza corpo, e supabase-js la dà come 204 senza errore e senza conteggio
 * (`missingHeadCount`): anche quello vale "migrazione mancante" e ferma le richieste per 5 minuti.
 */
export async function unreadNotificationCount(client: Db, userId: string): Promise<number> {
  if (Date.now() < state.missingUntil) return 0;
  const res = await client
    .from("notifications")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .is("read_at", null)
    .gte("created_at", notificationsSince());
  if (res.error) {
    if (!missing(res.error)) console.error("[follows] notifiche da leggere:", res.error.code ?? "", res.error.message);
    return 0;
  }
  if (missingHeadCount(res)) {
    state.missingUntil = Date.now() + MISSING_RETRY_MS;
    return 0;
  }
  return typeof res.count === "number" && res.count > 0 ? res.count : 0;
}

/**
 * Gli ultimi `NOTIFICATIONS_SHOWN` avvisi di `userId` (degli ultimi 90 giorni), dal più recente, con i profili di chi li
 * ha causati (pubblici), i nomi dei mazzi ancora pubblicati e i titoli delle guide ancora pubblicate (un mazzo o una
 * guida non più online resta senza nome: la sezione lo dice e non fa il link, che porterebbe a un 404).
 */
export async function listNotifications(client: Db, userId: string): Promise<NotificationsResult> {
  const res = await client
    .from("notifications")
    .select(COLUMNS)
    .eq("user_id", userId)
    .gte("created_at", notificationsSince())
    .order("created_at", { ascending: false })
    .limit(NOTIFICATIONS_SHOWN);
  if (res.error) {
    if (missing(res.error)) return { ok: false, error: "unavailable" };
    console.error("[follows] notifiche:", res.error.code ?? "", res.error.message);
    return { ok: false, error: notificationErrorCode(res.error) };
  }
  const rows = ((res.data ?? []) as NotificationRow[]).filter((r) => isNotificationKind(r.kind));
  const actorIds = [...new Set(rows.map((r) => r.actor_id))];
  // gli avvisi dei commenti (22/10/2026) portano a un mazzo singolo o a un mazzo torneo: il nome si legge come per i mazzi
  const deckKind = (r: NotificationRow) => r.kind === "deck_published" || ((r.kind === "deck_comment" || r.kind === "comment_reply") && deckSlugOf(r.target) !== null);
  const setKind = (r: NotificationRow) => r.kind === "deck_set_published" || ((r.kind === "deck_comment" || r.kind === "comment_reply") && deckSetSlugOf(r.target) !== null);
  const slugs = [...new Set(rows.flatMap((r) => (deckKind(r) ? [deckSlugOf(r.target)] : [])).filter((s): s is string => Boolean(s)))];
  const guideSlugs = [...new Set(rows.flatMap((r) => (r.kind === "guide_published" ? [guideSlugOf(r.target)] : [])).filter((s): s is string => Boolean(s)))];
  const comicSlugs = [...new Set(rows.flatMap((r) => (r.kind === "comic_published" ? [comicSlugOf(r.target)] : [])).filter((s): s is string => Boolean(s)))];
  const setSlugs = [...new Set(rows.flatMap((r) => (setKind(r) ? [deckSetSlugOf(r.target)] : [])).filter((s): s is string => Boolean(s)))];
  // annunci dei tornei (19/11/2026): il nome del torneo dalla scheda (un torneo privato che non si vede più resta senza nome)
  const tournamentSlugs = [...new Set(rows.flatMap((r) => (r.kind === "tournament_announcement" ? [tournamentSlugOf(r.target)] : [])).filter((s): s is string => Boolean(s)))];
  // avvisi di prezzo (09/12/2026): lo scatto (prezzo, riferimento) e il nome del pezzo; un errore lascia il testo generico
  const priceRows = rows.filter((r) => r.kind === "price_alert");
  const marketSlugs = [...new Set(priceRows.map((r) => marketTargetOf(r.target)?.slug).filter((s): s is string => Boolean(s)))];
  const none = Promise.resolve({ data: [], error: null });
  const [actors, decks, guides, comics, sets, tournaments, unread, priceEvents, marketNames] = await Promise.all([
    actorIds.length ? client.from("profiles").select("id, username, display_name, avatar_url, badge").in("id", actorIds) : none,
    slugs.length ? client.from("community_decks").select("slug, name").in("slug", slugs).eq("status", "published") : none,
    // guide ancora online (revisione del 27/09/2026): prima l'avviso portava anche a una guida tornata tra le bozze
    guideSlugs.length ? client.from("community_guides").select("slug, title").in("slug", guideSlugs).eq("status", "published") : none,
    // fumetti ancora online (pacchetto FUMETTI, 29/09/2026), come le guide
    comicSlugs.length ? client.from("community_comics").select("slug, title").in("slug", comicSlugs).eq("status", "published") : none,
    // mazzi torneo ancora online (04/10/2026), come i mazzi
    setSlugs.length ? client.from("community_deck_sets").select("slug, name").in("slug", setSlugs).eq("status", "published") : none,
    tournamentSlugs.length ? client.from("tournaments").select("slug, name").in("slug", tournamentSlugs) : none,
    unreadNotificationCount(client, userId),
    priceRows.length ? priceEventsOf(client, priceRows.map((r) => r.id)) : [],
    marketSlugs.length ? client.from("market_items").select("source, hash_name, slug, name, item_type, kind, card, variant").in("slug", marketSlugs) : none,
  ]);
  const priceByNotification = new Map(priceEvents.map((e) => [e.notification_id, e]));
  // solo qui: la rotta della busta usa questo file a ogni pagina e il database delle carte pesa
  const { pieceLabel } = await (marketSlugs.length ? import("@/lib/market/entries") : Promise.resolve({ pieceLabel: () => "" }));
  const marketNameBySlug = new Map((marketNames.data ?? []).map((m) => [m.slug, pieceLabel(m, m.source === "standin" ? "standin" : "origins", "en")]));
  // profili, nomi dei mazzi e titoli delle guide sono un di più: con un errore (anche la tabella delle guide che non c'è
  // ancora) l'avviso resta, con "un profilo che segui" e senza nome
  if (actors.error) console.error("[follows] profili degli avvisi:", actors.error.message);
  if (decks.error) console.error("[follows] mazzi degli avvisi:", decks.error.message);
  if (guides.error) console.error("[follows] guide degli avvisi:", guides.error.message);
  if (comics.error) console.error("[follows] fumetti degli avvisi:", comics.error.message);
  if (sets.error) console.error("[follows] mazzi torneo degli avvisi:", sets.error.message);
  const byId = new Map(((actors.data ?? []) as NotificationActor[]).map((p) => [p.id, p]));
  const names = new Map(((decks.data ?? []) as { slug: string; name: string }[]).map((d) => [d.slug, d.name]));
  const titles = new Map(((guides.data ?? []) as { slug: string; title: string }[]).map((g) => [g.slug, g.title]));
  const comicTitles = new Map(((comics.data ?? []) as { slug: string; title: string }[]).map((c) => [c.slug, c.title]));
  const setNames = new Map(((sets.data ?? []) as { slug: string; name: string }[]).map((x) => [x.slug, x.name]));
  if (tournaments.error) console.error("[follows] tornei degli avvisi:", tournaments.error.message);
  const tournamentNames = new Map(((tournaments.data ?? []) as { slug: string; name: string }[]).map((x) => [x.slug, x.name]));
  const items = rows.map((r) => {
    const slug = deckKind(r) ? deckSlugOf(r.target) : null;
    const guide = r.kind === "guide_published" ? guideSlugOf(r.target) : null;
    const comic = r.kind === "comic_published" ? comicSlugOf(r.target) : null;
    const set = setKind(r) ? deckSetSlugOf(r.target) : null;
    return {
      ...r,
      actor: byId.get(r.actor_id) ?? null,
      deckName: slug ? (names.get(slug) ?? null) : null,
      guideTitle: guide ? (titles.get(guide) ?? null) : null,
      comicTitle: comic ? (comicTitles.get(comic) ?? null) : null,
      setName: set ? (setNames.get(set) ?? null) : null,
      tournamentName: r.kind === "tournament_announcement" ? (tournamentNames.get(tournamentSlugOf(r.target) ?? "") ?? null) : null,
      priceAlert: r.kind === "price_alert" ? priceDetail(priceByNotification.get(r.id), marketNameBySlug.get(marketTargetOf(r.target)?.slug ?? "")) : null,
      gone: slug ? !decks.error && !names.has(slug) : guide ? !guides.error && !titles.has(guide) : comic ? !comics.error && !comicTitles.has(comic) : set ? !sets.error && !setNames.has(set) : false,
    };
  });
  return { ok: true, data: { items, unread: Math.max(unread, rows.filter((r) => !r.read_at).length) } };
}
