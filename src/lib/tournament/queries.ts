import { supabasePublic, type Db } from "@/lib/supabase/public";
import type { Locale } from "@/lib/i18n";
import { canListTournaments, type Tournament, type TournamentInvite, type TournamentJudge, type TournamentMatch, type TournamentMessage, type TournamentPlayer } from "./types";
import type { BanTally, MatchBan } from "./stages";
import type { JudgeCall, OpenJudgeCall } from "./judgeCall";
import { entryFeeOf, type EntryFee } from "./entryFee";

/**
 * Letture dei tornei. Con il client anonimo (`supabasePublic`, pagine ISR) si vede quello che le policy
 * concedono a tutti: tornei, iscritti, partite; le liste consegnate solo a torneo finito. Con il client
 * dell'utente (pagine dinamiche) si vedono anche i propri mazzi e quelli degli avversari.
 */

const ORGANIZER = "profile:profiles!tournaments_organizer_fkey(username, display_name, avatar_url, badge, role)";
/** Colonne di una scheda torneo (`TournamentCard`); esportata per la vetrina dei creator (src/lib/community/creators.ts). */
export const TOURNAMENT_SELECT = `id, slug, tag, organizer, name, cover_url, description, rules, lang, starts_at, size, format, deck_mode, conquest_decks, conquest_min_different, best_of, final_best_of, checkin, hidden_decklists, no_show_minutes, discord_url, status, listed, report, visibility, created_at, updated_at, ${ORGANIZER}, players:tournament_players(count)`;
export const PLAYER_SELECT = "tournament_id, user_id, status, decks_submitted, checked_in_at, created_at, updated_at, profile:profiles!tournament_players_user_id_fkey(username, display_name, avatar_url, badge)";
export const MATCH_SELECT = "id, tournament_id, round, position, player_a, player_b, winner, score_a, score_b, status, reported_by, forfeit, note, ready_at, seen_a, seen_b, reported_at, created_at, updated_at";

export type RawTournament = Omit<Tournament, "players"> & { players?: { count: number }[] | number | null };

export function shapeTournament(r: RawTournament): Tournament {
  const p = r.players;
  const players = Array.isArray(p) ? Number(p[0]?.count ?? 0) : typeof p === "number" ? p : 0;
  return { ...r, players };
}

/** Sul calendario e nella lista pubblica solo i tornei `listed` di Creator/Pro/Staff o admin (doppio controllo, oltre al trigger). */
export function listable(t: Tournament): boolean {
  return canListTournaments(t.profile);
}

/**
 * Errori delle letture. Di base si scrivono nel log e la lettura risponde vuota, come sempre. Con `strict` (27/11/2026,
 * cache della scheda torneo in pageData.ts) lanciano: una risposta vuota per un guasto di Supabase non deve finire nella
 * cache e restarci per tutti i visitatori.
 */
function failed(what: string, message: string, strict: boolean): void {
  if (strict) throw new Error(`[tournaments] ${what}: ${message}`);
  console.error(`[tournaments] ${what}:`, message);
}

export async function listListedTournaments(limit = 60, strict = false): Promise<Tournament[]> {
  const client = supabasePublic();
  if (!client) return [];
  const { data, error } = await client.from("tournaments").select(TOURNAMENT_SELECT).eq("listed", true).eq("visibility", "public").neq("status", "cancelled").order("starts_at", { ascending: true }).limit(limit);
  if (error) {
    failed("listListedTournaments", error.message, strict);
    return [];
  }
  return ((data ?? []) as unknown as RawTournament[]).map(shapeTournament).filter(listable);
}

export async function getTournament(slug: string, client: Db | null = supabasePublic()): Promise<Tournament | null> {
  if (!client) return null;
  const { data, error } = await client.from("tournaments").select(TOURNAMENT_SELECT).eq("slug", slug).maybeSingle();
  if (error || !data) return null;
  return shapeTournament(data as unknown as RawTournament);
}

/** Cerca un torneo dal tag; con il client di sessione (route /t/[tag]) la lettura non passa dalla data cache di Next. */
export async function getTournamentByTag(tag: string, client: Db | null = supabasePublic()): Promise<Pick<Tournament, "slug" | "lang"> | null> {
  if (!client) return null;
  const { data } = await client.from("tournaments").select("slug, lang").eq("tag", tag).maybeSingle();
  return (data as { slug: string; lang: Locale } | null) ?? null;
}

/** Liste consegnate visibili al client passato (per l'anonimo: solo a torneo finito, per policy). */
export async function listVisibleDecks(tid: string, client: Db | null = supabasePublic(), strict = false): Promise<{ user_id: string; codes: string[] }[]> {
  if (!client) return [];
  const { data, error } = await client.from("tournament_decks").select("user_id, codes").eq("tournament_id", tid);
  if (error) failed("listVisibleDecks", error.message, strict);
  return ((data ?? []) as { user_id: string; codes: unknown }[]).map((r) => ({ user_id: r.user_id, codes: Array.isArray(r.codes) ? r.codes.filter((c): c is string => typeof c === "string") : [] }));
}

/**
 * Le Leggendarie dei mazzi consegnati (05/10/2026): quelle che il client può vedere, cioè di chi può leggere le liste
 * e degli avversari (con le liste segrete l'avversario vede solo queste). Mappa utente → Leggendarie nell'ordine dei mazzi.
 */
export async function listLegendaries(tid: string, client: Db | null): Promise<Map<string, string[]>> {
  if (!client) return new Map();
  const { data, error } = await client.rpc("tournament_legendaries", { tid });
  if (error) console.error("[tournaments] listLegendaries:", error.message);
  const rows = (Array.isArray(data) ? data : []) as { user_id: string; legendaries: unknown }[];
  return new Map(rows.map((r) => [r.user_id, Array.isArray(r.legendaries) ? r.legendaries.filter((s): s is string => typeof s === "string" && s.length > 0) : []]));
}

/** Arbitri del torneo con il profilo (pubblici come il torneo). */
export async function listJudges(tid: string, client: Db | null = supabasePublic(), strict = false): Promise<TournamentJudge[]> {
  if (!client) return [];
  const { data, error } = await client.from("tournament_judges").select("tournament_id, user_id, added_by, created_at, profile:profiles!tournament_judges_user_id_fkey(username, display_name, avatar_url, badge)").eq("tournament_id", tid).order("created_at", { ascending: true });
  if (error) failed("listJudges", error.message, strict);
  return ((data ?? []) as unknown as TournamentJudge[]) ?? [];
}

export async function listPlayers(tid: string, client: Db | null = supabasePublic(), strict = false): Promise<TournamentPlayer[]> {
  if (!client) return [];
  const { data, error } = await client.from("tournament_players").select(PLAYER_SELECT).eq("tournament_id", tid).order("created_at", { ascending: true });
  if (error) failed("listPlayers", error.message, strict);
  return ((data ?? []) as unknown as TournamentPlayer[]) ?? [];
}

/**
 * Le partite con fase e girone in una lettura sola (27/11/2026, cache della scheda torneo): quello che fanno
 * listMatches + withMatchStages, su un database migrato. Lancia sugli errori (anche una colonna mancante): chi la
 * chiama ripiega sulle due letture di sempre.
 */
export async function listMatchesWithStages(tid: string, format: string, client: Db | null = supabasePublic()): Promise<TournamentMatch[]> {
  if (!client) return [];
  const { data, error } = await client.from("tournament_matches").select(matchSelectFor(format)).eq("tournament_id", tid).order("round", { ascending: true }).order("position", { ascending: true });
  if (error) failed("listMatchesWithStages", error.message, true);
  return ((data ?? []) as unknown as TournamentMatch[]) ?? [];
}

/** Colonne delle partite per formato: fase e girone solo fuori dall'eliminazione diretta, come withMatchStages. */
export function matchSelectFor(format: string): string {
  return format === "single_elim" ? MATCH_SELECT : `${MATCH_SELECT}, stage, grp`;
}

export async function listMatches(tid: string, client: Db | null = supabasePublic()): Promise<TournamentMatch[]> {
  if (!client) return [];
  const { data, error } = await client.from("tournament_matches").select(MATCH_SELECT).eq("tournament_id", tid).order("round", { ascending: true }).order("position", { ascending: true });
  if (error) console.error("[tournaments] listMatches:", error.message);
  return ((data ?? []) as unknown as TournamentMatch[]) ?? [];
}

/** Una partita (client con la sessione: la stanza partita è riservata alle parti). */
export async function getMatch(matchId: string, client: Db | null): Promise<TournamentMatch | null> {
  if (!client) return null;
  const { data } = await client.from("tournament_matches").select(MATCH_SELECT).eq("id", matchId).maybeSingle();
  return (data as unknown as TournamentMatch | null) ?? null;
}

/** Messaggi della chat di una partita, dal più vecchio; la policy li mostra solo alle parti. */
export async function listMessages(matchId: string, client: Db | null, afterId = 0, limit = 200): Promise<TournamentMessage[]> {
  if (!client) return [];
  const { data, error } = await client.from("tournament_messages").select("id, match_id, user_id, body, created_at").eq("match_id", matchId).gt("id", afterId).order("id", { ascending: true }).limit(limit);
  if (error) console.error("[tournaments] listMessages:", error.message);
  return ((data ?? []) as unknown as TournamentMessage[]) ?? [];
}

/** Codici consegnati dall'utente per un torneo (client con la sua sessione), oppure null. */
export async function getMyDecks(client: Db, tid: string, userId: string): Promise<string[] | null> {
  const { data } = await client.from("tournament_decks").select("codes").eq("tournament_id", tid).eq("user_id", userId).maybeSingle();
  const codes = (data as { codes: unknown } | null)?.codes;
  return Array.isArray(codes) ? codes.filter((c): c is string => typeof c === "string") : null;
}

/** Tornei dell'utente: organizzati, giocati e quelli privati a cui è stato invitato (client con la sua sessione). */
export async function listUserTournaments(client: Db, userId: string): Promise<{ organized: Tournament[]; playing: Tournament[]; invited: Tournament[] }> {
  const [org, mine, inv] = await Promise.all([
    client.from("tournaments").select(TOURNAMENT_SELECT).eq("organizer", userId).order("starts_at", { ascending: false }).limit(50),
    client.from("tournament_players").select("tournament_id").eq("user_id", userId).limit(100),
    client.from("tournament_invites").select("tournament_id").eq("user_id", userId).limit(100),
  ]);
  const organized = ((org.data ?? []) as unknown as RawTournament[]).map(shapeTournament);
  const playingIds = ((mine.data ?? []) as { tournament_id: string }[]).map((r) => r.tournament_id).filter((id) => !organized.some((t) => t.id === id));
  const invitedIds = ((inv.data ?? []) as { tournament_id: string }[]).map((r) => r.tournament_id).filter((id) => !organized.some((t) => t.id === id) && !playingIds.includes(id));
  const fetchByIds = async (ids: string[]): Promise<Tournament[]> => {
    if (!ids.length) return [];
    const { data } = await client.from("tournaments").select(TOURNAMENT_SELECT).in("id", ids).order("starts_at", { ascending: false });
    return ((data ?? []) as unknown as RawTournament[]).map(shapeTournament);
  };
  const [playing, invited] = await Promise.all([fetchByIds(playingIds), fetchByIds(invitedIds)]);
  return { organized, playing, invited: invited.filter((t) => t.status === "open" || t.status === "running") };
}

/* ---------- 08/11/2026: fase finale a bracket, pausa e ban (blocco BRACKET E TOP CUT di schema.sql) ---------- */

export type StageOptions = { top_cut: number | null; top_cut_hold: boolean; top_cut_released_at: string | null; deck_ban: boolean };
export const NO_STAGES: StageOptions = { top_cut: null, top_cut_hold: false, top_cut_released_at: null, deck_ban: false };

/**
 * Opzioni del blocco BRACKET E TOP CUT di un torneo. Sono una lettura a parte (non in TOURNAMENT_SELECT) così le pagine
 * reggono il database non ancora migrato: colonne mancanti = torneo senza fase finale, senza pausa e senza ban.
 */
export async function getStageOptions(client: Db | null, tid: string): Promise<StageOptions> {
  if (!client) return NO_STAGES;
  const { data, error } = await client.from("tournaments").select(STAGE_COLUMNS).eq("id", tid).maybeSingle();
  if (error || !data) return NO_STAGES;
  return stageOptionsOf(data as Partial<StageOptions>);
}

/** Colonne del blocco BRACKET E TOP CUT (lette insieme al torneo dalla cache della scheda, pageData.ts). */
export const STAGE_COLUMNS = "top_cut, top_cut_hold, top_cut_released_at, deck_ban";

export function stageOptionsOf(r: Partial<StageOptions>): StageOptions {
  return { top_cut: r.top_cut ?? null, top_cut_hold: Boolean(r.top_cut_hold), top_cut_released_at: r.top_cut_released_at ?? null, deck_ban: Boolean(r.deck_ban) };
}

/** Ban di una partita come li lascia vedere match_bans (il ban dell'avversario senza mazzo finché non hanno bannato tutti e due). */
export async function listMatchBans(client: Db | null, mid: string): Promise<MatchBan[]> {
  if (!client) return [];
  const { data, error } = await client.rpc("match_bans", { mid });
  if (error) {
    if (!/match_bans/.test(error.message ?? "")) console.error("[tournaments] listMatchBans:", error.message);
    return [];
  }
  return (Array.isArray(data) ? data : []) as MatchBan[];
}

/** Leggendarie bannate nel torneo (allo staff sempre, a tutti a torneo finito), dalla più bannata. */
export async function listBanStats(client: Db | null, tid: string, strict = false): Promise<BanTally[]> {
  if (!client) return [];
  const { data, error } = await client.rpc("tournament_ban_stats", { tid });
  if (error) {
    if (strict) failed("listBanStats", error.message, true);
    return [];
  }
  return ((Array.isArray(data) ? data : []) as BanTally[]).filter((r) => r.legendary);
}

/** Ban fatti per partita (solo lo staff, tournament_ban_progress): partita → numero di ban (0, 1 o 2). */
export async function listBanProgress(client: Db | null, tid: string): Promise<Map<string, number>> {
  if (!client) return new Map();
  const { data, error } = await client.rpc("tournament_ban_progress", { tid });
  if (error) return new Map();
  return new Map(((Array.isArray(data) ? data : []) as { match_id: string; bans: number }[]).map((r) => [r.match_id, Number(r.bans)]));
}

/** Codice del link d'invito (solo organizzatore e admin, per policy), oppure null. */
export async function getInviteCode(client: Db, tid: string): Promise<string | null> {
  const { data } = await client.from("tournament_secrets").select("invite_code").eq("tournament_id", tid).maybeSingle();
  return (data as { invite_code: string } | null)?.invite_code ?? null;
}

/** Invitati a un torneo privato con il profilo (organizzatore e admin). */
export async function listInvites(client: Db, tid: string): Promise<TournamentInvite[]> {
  const { data, error } = await client.from("tournament_invites").select("tournament_id, user_id, invited_by, created_at, profile:profiles!tournament_invites_user_id_fkey(username, display_name, avatar_url, badge)").eq("tournament_id", tid).order("created_at", { ascending: true });
  if (error) console.error("[tournaments] listInvites:", error.message);
  return ((data ?? []) as unknown as TournamentInvite[]) ?? [];
}

/* ---------- 09/11/2026: svizzera, gironi e sideboard (blocco SVIZZERA, GIRONI E SIDEBOARD di schema.sql) ---------- */

export type FormatOptions = { swiss_rounds: number | null; group_size: number | null; group_advance: number | null; group_seeding: "snake" | "random" | null; sideboard: number | null; de_pools: number | null; de_qualify: number | null; de_pool_size: number | null; de_qualifier: boolean };
export const NO_FORMAT_OPTIONS: FormatOptions = { swiss_rounds: null, group_size: null, group_advance: null, group_seeding: null, sideboard: null, de_pools: null, de_qualify: null, de_pool_size: null, de_qualifier: false };

/** Opzioni dei formati nuovi, lette a parte come getStageOptions: colonne mancanti = nessuna opzione (database non migrato). */
export async function getFormatOptions(client: Db | null, tid: string): Promise<FormatOptions> {
  if (!client) return NO_FORMAT_OPTIONS;
  const { data, error } = await client.from("tournaments").select("swiss_rounds, group_size, group_advance, group_seeding, sideboard").eq("id", tid).maybeSingle();
  if (error || !data) return NO_FORMAT_OPTIONS;
  const r = data as Partial<FormatOptions>;
  // 10/11/2026: le colonne della doppia eliminazione a parte, così un database migrato solo al 09/11 regge ancora
  const { data: de } = await client.from("tournaments").select("de_pools, de_qualify, de_pool_size").eq("id", tid).maybeSingle();
  const d = (de ?? {}) as Partial<FormatOptions>;
  // 11/11/2026: la qualificazione senza fase finale, letta a parte e solo per la doppia eliminazione (colonna mancante = spenta)
  const { data: dq } = d.de_pools ? await client.from("tournaments").select("de_qualifier").eq("id", tid).maybeSingle() : { data: null };
  const qualifier = Boolean((dq as { de_qualifier?: boolean } | null)?.de_qualifier);
  return formatOptionsOf({ ...r, ...d, de_qualifier: qualifier });
}

/** Tutte le colonne dei formati nuovi in una lettura: solo su un database migrato fino all'11/11/2026 (cache della scheda). */
export const FORMAT_COLUMNS = "swiss_rounds, group_size, group_advance, group_seeding, sideboard, de_pools, de_qualify, de_pool_size, de_qualifier";

export function formatOptionsOf(r: Partial<FormatOptions>): FormatOptions {
  return { swiss_rounds: r.swiss_rounds ?? null, group_size: r.group_size ?? null, group_advance: r.group_advance ?? null, group_seeding: r.group_seeding ?? null, sideboard: r.sideboard ?? null, de_pools: r.de_pools ?? null, de_qualify: r.de_qualify ?? null, de_pool_size: r.de_pool_size ?? null, de_qualifier: Boolean(r.de_pools && r.de_qualifier) };
}

/**
 * Le partite con fase e girone: per svizzera e gironi (che esistono solo a migrazione fatta) si leggono `stage` e `grp`
 * e si uniscono alle partite di listMatches. Per gli altri tornei le partite restano come sono (stage assente = tabellone).
 */
export async function withMatchStages(client: Db | null, tid: string, format: string, matches: TournamentMatch[]): Promise<TournamentMatch[]> {
  if (!client || format === "single_elim" || !matches.length) return matches;
  const { data, error } = await client.from("tournament_matches").select("id, stage, grp").eq("tournament_id", tid);
  if (error) {
    console.error("[tournaments] withMatchStages:", error.message);
    return matches;
  }
  const by = new Map(((data ?? []) as { id: string; stage: TournamentMatch["stage"]; grp: number | null }[]).map((r) => [r.id, r]));
  return matches.map((m) => ({ ...m, stage: by.get(m.id)?.stage ?? null, grp: by.get(m.id)?.grp ?? null }));
}

/** Sideboard consegnate che il client può leggere (stesse regole delle liste): utente → slug delle carte. */
export async function listSideboards(client: Db | null, tid: string): Promise<Map<string, string[]>> {
  if (!client) return new Map();
  const { data, error } = await client.from("tournament_decks").select("user_id, sideboard").eq("tournament_id", tid);
  if (error) return new Map();
  return new Map(((data ?? []) as { user_id: string; sideboard: unknown }[]).map((r) => [r.user_id, Array.isArray(r.sideboard) ? r.sideboard.filter((s): s is string => typeof s === "string") : []]));
}

export type SideSwapRow = { user_id: string; game: number; deck: number; swaps: { out: string; in: string }[]; created_at: string };

/** Scambi con la sideboard di una partita che il client può vedere (match_side_swaps). */
export async function listMatchSideSwaps(client: Db | null, mid: string): Promise<SideSwapRow[]> {
  if (!client) return [];
  const { data, error } = await client.rpc("match_side_swaps", { mid });
  if (error) return [];
  return (Array.isArray(data) ? data : []) as SideSwapRow[];
}

/* ---------- 28/11/2026: chiamata dell'arbitro (blocco CHIAMATA DELL'ARBITRO di schema.sql) ---------- */

/** La chiamata dell'arbitro di una partita (giocatori e staff); null se non c'è o se il database non è ancora migrato. */
export async function getJudgeCall(client: Db | null, mid: string): Promise<JudgeCall | null> {
  if (!client) return null;
  const { data, error } = await client.rpc("match_judge_call", { mid });
  if (error || !Array.isArray(data) || !data[0]) return null;
  const r = data[0];
  return { calledAt: r.called_at, note: r.note ?? null, handledAt: r.handled_at ?? null, caller: r.caller ?? null };
}

/** Chiamate aperte di un torneo per la coda dello staff; vuota se il database non è ancora migrato. */
export async function listOpenJudgeCalls(client: Db | null, tid: string): Promise<OpenJudgeCall[]> {
  if (!client) return [];
  const { data, error } = await client.rpc("tournament_judge_calls_open", { tid });
  if (error || !Array.isArray(data)) return [];
  return data.map((r) => ({ matchId: r.match_id, calledAt: r.called_at, note: r.note ?? null, caller: r.caller ?? null }));
}

/* ---------- 02/12/2026: quota d'iscrizione e pagamenti (blocco PAREGGIO, DOPPIA SCONFITTA E QUOTA D'ISCRIZIONE) ---------- */

/**
 * Quota e link PayPal dell'organizzatore, letti a parte come getStageOptions: colonne mancanti (database non migrato) o
 * un errore = nessuna quota. Con `strict` (cache della scheda) un errore che non sia una colonna mancante lancia.
 */
export async function readEntryFee(client: Db | null, tid: string, strict = false): Promise<EntryFee | null> {
  if (!client) return null;
  const { data, error } = await client.from("tournaments").select("entry_fee, paypal_url").eq("id", tid).maybeSingle();
  if (error) {
    if (strict && !/entry_fee|paypal_url|column/i.test(error.message ?? "")) failed("readEntryFee", error.message, true);
    return null;
  }
  return entryFeeOf(data as Partial<EntryFee> | null);
}

/** Chi lo staff ha segnato come pagato (policy: staff del torneo e ognuno per sé). Tabella mancante = nessuno. */
export async function listPaidIds(client: Db | null, tid: string): Promise<string[]> {
  if (!client) return [];
  const { data, error } = await client.from("tournament_payments").select("user_id").eq("tournament_id", tid);
  if (error) return [];
  return ((data ?? []) as { user_id: string }[]).map((r) => r.user_id);
}
