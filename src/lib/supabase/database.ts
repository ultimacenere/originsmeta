/**
 * Tipi delle tabelle di supabase/schema.sql, scritti a mano (niente CLI Supabase in questo progetto).
 * Vanno aggiornati insieme allo schema: senza questi tipi supabase-js rifiuta insert/update (tipo `never`).
 */
import type { BuilderCard } from "@/lib/deckrules";
import type { DeckStatus, Guide } from "@/lib/community/types";
import type { DeckTranslations } from "@/lib/community/deckTranslation";
import type { Locale } from "@/lib/i18n";
import type { DeckLink, StoredVideo } from "@/lib/videos";
import type { CommunityGuideTranslations } from "@/lib/community/guides";
import type { ComicEditions, ComicTranslations } from "@/lib/community/comics";
import type { DeckSetDeck, DeckSetGuide, DeckSetTranslations } from "@/lib/community/deckSets";

export type ProfileRow = {
  id: string;
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
  /** privata dal 25/10/2026 (blocco ID DISCORD PRIVATO): nessun client la legge, solo le funzioni security definer */
  discord_id: string | null;
  role: "user" | "admin";
  badge: string;
  created_at: string;
  /* profilo pubblico (pacchetto CREATOR, supabase/schema.sql, blocco CREATOR): le sole colonne che l'utente può cambiare */
  bio: string | null;
  /** canali, [{kind, url}] nella forma canonica di src/lib/community/profileLinks.ts */
  links: { kind: string; url: string }[];
  content_langs: string[];
  /** ultima modifica di bio, canali, lingue o tag: la scrive solo il trigger profiles_touch_showcase */
  showcase_updated_at: string | null;
  /* vetrina (pacchetto VETRINA, blocco VETRINA di supabase/schema.sql; regole in src/lib/community/showcase.ts): foto caricata per tutti,
     il resto solo per i ruoli con vetrina (trigger guard_profile_vetrina). Prima della migrazione le colonne non ci sono:
     le letture lo riconoscono (errore 42703) */
  avatar_path?: string | null;
  cover_preset?: string | null;
  cover_path?: string | null;
  /** sfondo della pagina del profilo (27/09/2026, blocco SFONDO di supabase/schema.sql) */
  background_preset?: string | null;
  background_path?: string | null;
  accent?: string | null;
  tagline?: string | null;
  favorite_legendary?: string | null;
  featured_deck?: string | null;
  featured_video?: string | null;
  /** [{day 0-6 (0 = lunedì), time "HH:MM", minutes?}] nel fuso schedule_tz (che c'è solo con degli orari) */
  schedule?: { day: number; time: string; minutes?: number }[];
  schedule_tz?: string | null;
  /** ultime modifiche di foto e vetrina: le scrive solo il trigger guard_profile_vetrina (limiti di frequenza) */
  avatar_updated_at?: string | null;
  vetrina_updated_at?: string | null;
  /** numeri pubblici sulla vetrina /u (pacchetto TRAGUARDI, blocco TRAGUARDI di supabase/schema.sql): solo ruoli con vetrina, difesa da trigger */
  show_stats: boolean;
  /** ultimi cambi di nome utente e nome mostrato dal sito (blocco NOME UTENTE, 23/10/2026): li scrive solo profile_set_names */
  username_changed_at?: string | null;
  display_name_changed_at?: string | null;
};

export type CommunityDeckRow = {
  id: string;
  slug: string;
  owner: string;
  name: string;
  legendary: string | null;
  cards: string[];
  custom_cards: BuilderCard[];
  archetype: string;
  deck_types: string[];
  video_url: string | null;
  /** video e risorse del mazzo (supabase/schema.sql, blocco VIDEO, 26/09/2026): forme e host controllati da vincoli SQL */
  videos: StoredVideo[];
  links: DeckLink[];
  guide: Guide;
  /** traduzioni automatiche della guida (25/09/2026): le scrive il sito dopo la pubblicazione, non l'autore */
  translations: DeckTranslations;
  code_om: string | null;
  /** versione delle carte e ultimo cambio di carte (blocco VERSIONI, 30/09/2026): le scrive solo il trigger guard_deck_version */
  version: number;
  cards_updated_at: string | null;
  status: DeckStatus;
  created_at: string;
  updated_at: string;
  /** artwork della Leggendaria (supabase/schema.sql, blocco IMMAGINI, 29/09/2026): <owner>/deck/<file> nel bucket profile-media,
   *  solo Creator, Staff e admin (trigger guard_deck_art) */
  art_path: string | null;
};

export type CommunityDeckInsert = Omit<CommunityDeckRow, "id" | "created_at" | "updated_at" | "status" | "video_url" | "code_om" | "legendary" | "deck_types" | "translations" | "videos" | "links" | "art_path" | "version" | "cards_updated_at"> & {
  id?: string;
  videos?: StoredVideo[];
  links?: DeckLink[];
  translations?: DeckTranslations;
  deck_types?: string[];
  status?: DeckStatus;
  video_url?: string | null;
  code_om?: string | null;
  legendary?: string | null;
  art_path?: string | null;
};

/* ---------- mazzi torneo (blocco MAZZI TORNEO, 04/10/2026): tre mazzi Conquest con una guida ---------- */
export type CommunityDeckSetRow = {
  id: string;
  slug: string;
  owner: string;
  name: string;
  decks: DeckSetDeck[];
  /** le tre Leggendarie nell'ordine dei mazzi: le scrive solo il trigger guard_deck_set */
  legendaries: string[];
  guide: DeckSetGuide;
  translations: DeckSetTranslations | null;
  videos: StoredVideo[];
  links: DeckLink[];
  status: "published" | "hidden";
  created_at: string;
  updated_at: string;
};
export type CommunityDeckSetInsert = Pick<CommunityDeckSetRow, "slug" | "owner" | "name" | "decks" | "guide"> &
  Partial<Pick<CommunityDeckSetRow, "translations" | "videos" | "links" | "status">>;

/* ---------- tier list salvate nel profilo (23/09/2026, §1 punto 27.5 della KB) ---------- */
export type TierListRow = {
  id: string;
  owner: string;
  /** le due schede del tool: Leggendarie o carte base */
  kind: "legendaries" | "cards";
  title: string;
  /** codice TL1: la fonte di verità, lo stesso del link e del salvataggio nel browser */
  code: string;
  /** le fasce già aperte ({"S":["dorothy"],…}): servono all'aggregazione SQL della tier list della community */
  entries: Record<string, string[]>;
  status: "published" | "hidden";
  created_at: string;
  updated_at: string;
};
export type TierListInsert = Omit<TierListRow, "id" | "created_at" | "updated_at" | "status" | "title"> & {
  id?: string;
  title?: string;
  status?: TierListRow["status"];
};

/** `version`: la versione del mazzo votata, scritta dal trigger guard_vote_version (blocco VERSIONI, 30/09/2026) */
export type DeckVoteRow = { deck_id: string; user_id: string; stars: number; version: number; created_at: string; updated_at: string };
/** Mazzo salvato da un utente ("Salva", blocco PREFERITI E TENDENZA, 30/09/2026): ognuno vede solo i suoi. */
export type DeckFavoriteRow = { user_id: string; deck_id: string; created_at: string };
/** Voto a una carta da 1 a 10 (blocco VOTI ALLE CARTE, 06/10/2026): `card` è lo slug della scheda; ognuno legge solo i suoi. */
export type CardVoteRow = { card: string; user_id: string; score: number; created_at: string; updated_at: string };
/** Tracker dei prezzi del mercato di Steam (blocco MERCATO, 17/10/2026): righe pubbliche, le scrive solo market_ingest. */
export type MarketSourceRow = { id: string; appid: number; cursor_start: number; total: number | null; sweep_started_at: string | null; last_sweep_at: string | null; last_page_at: string | null };
export type MarketItemRow = {
  source: string;
  hash_name: string;
  slug: string;
  name: string;
  item_type: string;
  kind: "card" | "pack" | "other";
  card: string | null;
  variant: string | null;
  icon: string | null;
  name_color: string | null;
  price: number | null;
  listings: number;
  first_seen: string;
  last_seen: string;
  /** prezzo del controllo di prima (blocco PREZZO DEL CONTROLLO PRECEDENTE) */
  price_prev: number | null;
  /** quando il prezzo più basso è cambiato l'ultima volta (stesso blocco) */
  price_at: string | null;
};
/** Vendite e ordini del mercato (blocco VENDITE E ORDINI DEL MERCATO, 13/12/2026): righe pubbliche, le scrive solo market_ingest_depth. */
export type MarketSalesRow = { source: string; hash_name: string; hour: string; price: number; sold: number };
export type MarketDepthRow = {
  source: string;
  hash_name: string;
  buy_price: number | null;
  buy_orders: number;
  sell_orders: number;
  sell_value: number;
  buy_value: number;
  buys: unknown;
  sells: unknown;
  book_at: string | null;
  sales_at: string | null;
  tried_at: string;
};
/** Prezzo più basso per grado (blocco PREZZI PER GRADO DEL MERCATO, 13/12/2026): grades = [[grado, centesimi, offerte], …]. */
export type MarketGradesRow = { source: string; hash_name: string; grades: unknown; total: number; read: number; read_at: string | null; tried_at: string; /** [[id, grado, centesimi, secondi|null], …] (blocco ANNUNCI DEL MERCATO) */ offers: unknown; full_at: string | null };
/** Avvisi di prezzo del Mercato (blocco AVVISI DI PREZZO, 09/12/2026): ognuno legge e scrive solo i suoi. */
export type MarketAlertRow = {
  id: number;
  user_id: string;
  game: "origins" | "standin";
  scope: "item" | "card";
  hash_name: string;
  slug: string;
  card: string | null;
  name: string;
  source: "steam" | "shop" | "any";
  kind: "abs" | "pct" | "avg";
  threshold: number;
  direction: "up" | "down" | "both";
  currency: "EUR" | "USD";
  baseline: number | null;
  baseline_at: string | null;
  cooldown_minutes: number;
  lang: string;
  active: boolean;
  last_fired_at: string | null;
  created_at: string;
  updated_at: string;
};
/** Colonne che l'utente scrive (grant per colonna): user_id lo mette il database, last_fired_at solo market_alert_fire. */
export type MarketAlertInsert = Pick<MarketAlertRow, "game" | "scope" | "hash_name" | "slug" | "card" | "name" | "source" | "kind" | "threshold" | "direction" | "currency" | "baseline" | "baseline_at" | "cooldown_minutes" | "lang"> & { active?: boolean };
export type MarketAlertUpdate = Partial<Pick<MarketAlertRow, "source" | "kind" | "threshold" | "direction" | "currency" | "baseline" | "baseline_at" | "cooldown_minutes" | "lang" | "active">>;
export type MarketAlertEventRow = { id: number; alert_id: number | null; notification_id: number | null; source: "steam" | "shop"; price: number; baseline: number; currency: "EUR" | "USD"; created_at: string; below_average: boolean; grade: string | null };
/** Indirizzi push (blocco AVVISI DI PREZZO): il client legge le colonne senza chiavi e cancella; si registrano con market_push_subscribe. */
export type PushSubscriptionRow = { id: number; kind: "web" | "fcm"; endpoint: string; user_agent: string | null; created_at: string; last_ok_at: string | null };
/** Un avviso da controllare (market_alerts_due, solo il cron). */
export type MarketAlertDueRow = Omit<MarketAlertRow, "active" | "baseline_at" | "created_at" | "updated_at">;
/** Come è impostato un canale del bot degli annunci. */
export type MarketFeedSettings = { lang: string; grades: string[] | null; max_cents: number | null; deals_only: boolean; active: boolean };
/** Un avviso «sotto la media» da controllare (market_deals_due, solo il cron). */
export type MarketDealDueRow = Omit<MarketAlertRow, "active" | "baseline_at" | "updated_at">;
export type MarketPriceRow = { source: string; hash_name: string; open: number; low: number; high: number; close: number; listings: number; samples: number };
type ReadOnly<Row> = { Row: Row; Insert: Partial<Row>; Update: Partial<Row>; Relationships: [] };
/** Versioni di prima delle carte di un mazzo (blocco VERSIONI, 30/09/2026): solo lettura, le scrive il trigger. */
export type CommunityDeckVersionRow = {
  deck_id: string;
  version: number;
  legendary: string | null;
  cards: string[];
  custom_cards: BuilderCard[];
  code_om: string | null;
  started_at: string;
  ended_at: string;
};
/** Statistiche dei mazzi per gli autori (26/09/2026, supabase/schema.sql, blocco STATS): totali per mazzo e giorno UTC. */
export type DeckStatsDailyRow = { deck_id: string; day: string; views: number; code_copies: number; link_clicks: number; video_plays: number };
/** statistiche dei fumetti per chi li disegna (02/11/2026): per fumetto, giorno UTC e lingua della pagina */
export type ComicStatsDailyRow = { comic_id: string; day: string; lang: string; views: number; reads: number };
export type DeckReportRow = { id: number; deck_id: string; user_id: string | null; reason: string; created_at: string };

/* guide della community (pacchetto GUIDE, 27/09/2026, blocco GUIDE di supabase/schema.sql): regole in src/lib/community/guides.ts */
export type CommunityGuideRow = {
  id: string;
  slug: string;
  owner: string;
  lang: Locale;
  title: string;
  summary: string;
  sections: { heading: string; body: string }[];
  category: string;
  cards: string[];
  videos: StoredVideo[];
  links: DeckLink[];
  cover_preset: string;
  cover_path: string | null;
  status: "draft" | "published" | "hidden";
  translations: CommunityGuideTranslations;
  /** parole e impronta del testo originale, scritte dal sito con il testo (le leggono elenchi e sitemap) */
  words: number | null;
  text_hash: string | null;
  created_at: string;
  updated_at: string;
  /** prima pubblicazione: la scrive solo il trigger guard_community_guide */
  published_at: string | null;
};
/** Le colonne con la grant di insert (slug, owner e testo); date, id e traduzioni no. */
export type CommunityGuideInsert = Pick<CommunityGuideRow, "slug" | "owner" | "lang" | "title"> &
  Partial<Pick<CommunityGuideRow, "summary" | "sections" | "category" | "cards" | "videos" | "links" | "cover_preset" | "cover_path" | "status" | "words" | "text_hash">>;
/** Le colonne con la grant di update: mai slug, owner, id e date. */
export type CommunityGuideUpdate = Partial<
  Pick<CommunityGuideRow, "lang" | "title" | "summary" | "sections" | "category" | "cards" | "videos" | "links" | "cover_preset" | "cover_path" | "status" | "translations" | "words" | "text_hash">
>;
/* fumetti dei Creator pubblicati come news (pacchetto FUMETTI, 29/09/2026, blocco FUMETTI di supabase/schema.sql): regole in src/lib/community/comics.ts */
export type CommunityComicRow = {
  id: string;
  slug: string;
  owner: string;
  lang: Locale;
  title: string;
  summary: string;
  /** tavole: file nella cartella `<owner>/comic/` del bucket profile-media, misure e testo */
  pages: { path: string; width: number; height: number; text: string }[];
  cover_path: string | null;
  status: "draft" | "published" | "hidden";
  translations: ComicTranslations;
  /** versioni disegnate nelle altre lingue (blocco FUMETTI IN PIÙ LINGUE, 30/09/2026) */
  editions: ComicEditions;
  /** indirizzi dei fumetti uniti in questo: li scrive solo scripts/merge-comics.mjs (nessuna grant) */
  former_slugs: string[];
  text_hash: string | null;
  created_at: string;
  updated_at: string;
  /** prima pubblicazione: la scrive solo il trigger guard_community_comic */
  published_at: string | null;
};
/** Le colonne con la grant di insert; date, id e traduzioni no. */
export type CommunityComicInsert = Pick<CommunityComicRow, "slug" | "owner" | "lang" | "title"> &
  Partial<Pick<CommunityComicRow, "summary" | "pages" | "cover_path" | "status" | "text_hash" | "editions">>;
/** Le colonne con la grant di update: mai slug, owner, id e date. */
export type CommunityComicUpdate = Partial<Pick<CommunityComicRow, "lang" | "title" | "summary" | "pages" | "cover_path" | "status" | "translations" | "text_hash" | "editions">>;
/** `first_in_day`: prima segnalazione della guida nelle 24 ore (la scrive il trigger; solo allora il sito avvisa lo staff) */
export type CommunityGuideReportRow = { id: number; guide_id: string; user_id: string; reason: string; created_at: string; first_in_day: boolean };

/* ---------- Tournament Organizer (16/09/2026) ---------- */
export type TournamentRow = {
  id: string;
  slug: string;
  tag: string;
  organizer: string;
  name: string;
  cover_url: string | null;
  description: string;
  rules: string;
  /** lingua del torneo scelta dall'organizzatore: una delle lingue del sito (dal 25/09/2026 anche lo spagnolo) */
  lang: Locale;
  starts_at: string;
  size: number;
  /** 09/11/2026: anche turni svizzeri e gironi (blocco SVIZZERA, GIRONI E SIDEBOARD) */
  format: "single_elim" | "swiss" | "groups" | "double_elim";
  deck_mode: "free" | "conquest";
  conquest_decks: number;
  conquest_min_different: number;
  best_of: number;
  discord_url: string | null;
  status: "open" | "running" | "finished" | "cancelled";
  listed: boolean;
  report: string | null;
  /** pubblico per tutti; privato solo per organizzatore, admin, iscritti e invitati */
  visibility: "public" | "private";
  /** 05/10/2026 (blocco TORNEO CRIMSON): check-in 2 ore / 5 minuti prima e lista d'attesa */
  checkin: boolean;
  /** l'avversario vede solo le Leggendarie; liste pubbliche dalla top 4 */
  hidden_decklists: boolean;
  /** lunghezza della finale (null = come le altre partite) */
  final_best_of: number | null;
  /** minuti di assenza prima della vittoria a tavolino (null = niente tavolino) */
  no_show_minutes: number | null;
  /**
   * 08/11/2026 (blocco BRACKET E TOP CUT): fase finale (Top N) con la qualificazione a bracket, pausa prima della fase
   * finale e quando lo staff l'ha avviata, ban di un mazzo. Facoltativi nel tipo: le letture di sempre
   * (TOURNAMENT_SELECT) non li chiedono, li legge getStageOptions (queries.ts), che regge il database non ancora migrato.
   */
  top_cut?: number | null;
  top_cut_hold?: boolean;
  top_cut_released_at?: string | null;
  deck_ban?: boolean;
  /**
   * 09/11/2026 (blocco SVIZZERA, GIRONI E SIDEBOARD): turni svizzeri (null = scelti all'avvio), gironi (giocatori per
   * girone, quanti passano, serpentina o casuale) e carte della sideboard (null = spenta). Facoltativi come i campi
   * dell'08/11: li legge getFormatOptions (queries.ts), che regge il database non ancora migrato.
   */
  swiss_rounds?: number | null;
  group_size?: number | null;
  group_advance?: number | null;
  group_seeding?: "snake" | "random" | null;
  sideboard?: number | null;
  /** 10/11/2026 (blocco DOPPIA ELIMINAZIONE): tabelloni, qualificati per lato e per tabellone, posti di ogni tabellone (scritti all'avvio) */
  de_pools?: number | null;
  de_qualify?: number | null;
  de_pool_size?: number | null;
  /** 11/11/2026 (blocco QUALIFICAZIONE SENZA FASE FINALE): doppia eliminazione che finisce con i suoi qualificati */
  de_qualifier?: boolean;
  /**
   * 02/12/2026 (blocco PAREGGIO, DOPPIA SCONFITTA E QUOTA D'ISCRIZIONE): quota scritta dall'organizzatore e il suo link
   * PayPal. Facoltativi come i campi dei formati: li legge readEntryFee (queries.ts), che regge il database non migrato.
   */
  entry_fee?: string | null;
  paypal_url?: string | null;
  created_at: string;
  updated_at: string;
};
export type TournamentInsert = Omit<TournamentRow, "id" | "tag" | "status" | "report" | "created_at" | "updated_at" | "listed" | "cover_url" | "discord_url" | "format" | "visibility" | "checkin" | "hidden_decklists" | "final_best_of" | "no_show_minutes"> & {
  id?: string;
  tag?: string;
  status?: TournamentRow["status"];
  report?: string | null;
  listed?: boolean;
  cover_url?: string | null;
  discord_url?: string | null;
  format?: TournamentRow["format"];
  visibility?: TournamentRow["visibility"];
  checkin?: boolean;
  hidden_decklists?: boolean;
  final_best_of?: number | null;
  no_show_minutes?: number | null;
};
export type TournamentInviteRow = { tournament_id: string; user_id: string; invited_by: string | null; created_at: string };
export type TournamentSecretRow = { tournament_id: string; invite_code: string; updated_at: string };
export type TournamentPlayerRow = {
  tournament_id: string;
  user_id: string;
  status: "registered" | "waitlist" | "dropped" | "disqualified";
  decks_submitted: boolean;
  checked_in_at: string | null;
  created_at: string;
  updated_at: string;
};
export type TournamentDecksRow = { tournament_id: string; user_id: string; codes: string[]; legendaries: string[]; /** 09/11/2026: riserva (slug), solo a migrazione fatta */ sideboard?: string[]; created_at: string; updated_at: string };
export type TournamentJudgeRow = { tournament_id: string; user_id: string; added_by: string | null; created_at: string };
/** Riga leggibile di public.tournament_announcements (19/11/2026; fuori `recipients`, che non ha la grant). */
export type TournamentAnnouncementRow = {
  id: number;
  tournament_ids: string[];
  author: string | null;
  title: string;
  body: string;
  link_url: string | null;
  pinned: boolean;
  created_at: string;
  updated_at: string;
  edited_at: string | null;
};
export type TournamentMessageRow = { id: number; match_id: string; user_id: string; body: string; created_at: string };
/** 02/12/2026: "pagato" segnato dallo staff del torneo; lo leggono lo staff e il giocatore stesso, si scrive con tournament_set_paid. */
export type TournamentPaymentRow = { tournament_id: string; user_id: string; paid_at: string; marked_by: string | null };
/** 08/11/2026: un ban per giocatore e partita; nessun client legge la tabella (match_bans, tournament_ban_stats). */
export type TournamentBanRow = { match_id: string; user_id: string; target: string; deck: number; legendary: string | null; created_at: string };
export type TournamentMatchRow = {
  id: string;
  tournament_id: string;
  round: number;
  position: number;
  player_a: string | null;
  player_b: string | null;
  winner: string | null;
  score_a: number | null;
  score_b: number | null;
  status: "pending" | "reported" | "confirmed" | "disputed" | "bye";
  reported_by: string | null;
  forfeit: boolean;
  note: string | null;
  /** 05/10/2026: quando la partita ha avuto i due giocatori, quando ciascuno ha aperto la stanza, quando è arrivato il primo referto */
  ready_at: string | null;
  seen_a: string | null;
  seen_b: string | null;
  reported_at: string | null;
  /** 09/11/2026: fase della partita (null = tabellone; 'swiss', 'group', 'champion') e girone; letti a parte (listMatchStages) */
  stage?: "swiss" | "group" | "champion" | "upper" | "lower" | null;
  grp?: number | null;
  created_at: string;
  updated_at: string;
};

/* ---------- casella messaggi utente ↔ staff (26/09/2026, supabase/schema.sql, blocco INBOX) ---------- */
export type ConversationRow = {
  id: string;
  /** l'utente della conversazione: l'altra parte è sempre lo staff */
  user_id: string;
  subject: string;
  origin: "user" | "staff" | "feedback";
  status: "open" | "closed";
  created_by: string | null;
  created_at: string;
  updated_at: string;
  last_message_at: string;
  last_user_message_at: string | null;
  last_staff_message_at: string | null;
  last_from_staff: boolean;
  last_preview: string;
  read_by_user_at: string | null;
  read_by_staff_at: string | null;
  /** colonne calcolate dal database (generated always as … stored) */
  unread_by_user: boolean;
  unread_by_staff: boolean;
};
export type MessageRow = { id: number; conversation_id: string; author_id: string | null; from_staff: boolean; body: string; created_at: string };

/* ---------- "Segui" e avvisi (27/09/2026, blocco SEGUI di supabase/schema.sql) ---------- */
export type FollowRow = { follower: string; followed: string; created_at: string };
/** authenticated legge solo queste colonne (grant per colonna): `event_key` resta fuori */
export type NotificationRow = {
  id: number;
  user_id: string;
  kind: "deck_published" | "live" | "guide_published" | "comic_published" | "deck_set_published" | "match_ready" | "deck_comment" | "comment_reply" | "tournament_announcement" | "price_alert";
  actor_id: string;
  /** percorso interno senza lingua: /decks/community/<slug>, /guides/community/<slug>, /u/<nome utente>, /tournaments/<slug>/match/<id> */
  target: string;
  created_at: string;
  read_at: string | null;
};

/* ---------- commenti ai mazzi (22/10/2026, blocco COMMENTI AI MAZZI di supabase/schema.sql) ---------- */
/** si leggono con RLS (mazzi pubblicati; i nascosti solo l'autore e lo staff), si scrivono solo con le funzioni deck_comment_* */
export type DeckCommentRow = {
  id: number;
  deck_id: string | null;
  set_id: string | null;
  parent_id: number | null;
  author: string;
  body: string;
  status: "visible" | "hidden" | "deleted";
  created_at: string;
  edited_at: string | null;
};

/* ---------- tracker/overlay (30/09/2026, blocco TRACKER di supabase/schema.sql) ---------- */
/** partita registrata dall'app OriginsMeta Tracker: la legge solo il proprietario, si scrive solo con tracker_submit */
export type TrackedMatchRow = {
  owner: string;
  /** impronta della partita (mai l'id del gioco) */
  id: string;
  device_id: string | null;
  ended_at: string | null;
  result: "W" | "L" | null;
  queue: "ranked" | "normal";
  /** patch in vigore alla fine della partita (id di patchOrder), la scrive il sito all'invio */
  patch: string | null;
  deck_name: string | null;
  deck_legendary: string | null;
  deck_cards: string[];
  /** le 13 carte in ordine, separate da virgole (la calcola il database) */
  deck_list: string | null;
  archetype: string | null;
  deck_code: string | null;
  rank: string | null;
  opponent_legendary: string | null;
  opponent_played: string[];
  turns: number | null;
  plays: { t: number; m: boolean; c: string | null; l: number | null }[];
  created_at: string;
};
/** authenticated legge solo queste colonne dei propri PC (grant per colonna): mai l'impronta del token */
/** Canale Twitch collegato per l'estensione Deck tracker (blocco TWITCH di schema.sql, 13/10/2026): il proprietario legge id e data. */
export type TwitchLinkRow = { owner: string; channel_id: string; linked_at: string };
export type TrackerDeviceRow = { id: string; owner: string; name: string; created_at: string; last_seen_at: string | null; revoked_at: string | null };
type TrackerStatCount = { games: number; wins: number; players: number };

/** Stanza del draft online (blocco DRAFT ONLINE di schema.sql): solo dati pubblici fra i due giocatori, lo stato sta altrove. */
export type DraftRoomRow = {
  id: string;
  code: string;
  format: "exchange" | "triple" | "packs";
  status: "waiting" | "drafting" | "done";
  creator: string;
  joiner: string | null;
  invited: string | null;
  next_code: string | null;
  version: number;
  created_at: string;
  updated_at: string;
};

export type Database = {
  public: {
    Tables: {
      /** draft online (blocco DRAFT ONLINE, 02/10/2026): i due giocatori leggono solo la loro riga, per il tempo reale; nessuna scrittura diretta */
      draft_rooms: {
        Row: DraftRoomRow;
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [];
      };
      /**
       * si scrivono solo con le RPC inbox_* (nessuna scrittura diretta: policy restrittive e nessun grant); authenticated
       * legge solo alcune colonne (grant per colonna): non created_by, read_by_*_at, last_user/staff_message_at di
       * conversations né author_id di messages, che lo staff riceve da inbox_message_authors
       */
      conversations: {
        Row: ConversationRow;
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "conversations_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "conversations_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      messages: {
        Row: MessageRow;
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey";
            columns: ["conversation_id"];
            isOneToOne: false;
            referencedRelation: "conversations";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "messages_author_id_fkey";
            columns: ["author_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: ProfileRow;
        Insert: Partial<ProfileRow> & { id: string };
        Update: Partial<ProfileRow>;
        Relationships: [];
      };
      community_decks: {
        Row: CommunityDeckRow;
        Insert: CommunityDeckInsert;
        Update: Partial<CommunityDeckInsert>;
        Relationships: [
          {
            foreignKeyName: "community_decks_owner_fkey";
            columns: ["owner"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      deck_votes: {
        Row: DeckVoteRow;
        Insert: { deck_id: string; user_id: string; stars: number; version?: number; created_at?: string; updated_at?: string };
        Update: Partial<DeckVoteRow>;
        Relationships: [
          {
            foreignKeyName: "deck_votes_deck_id_fkey";
            columns: ["deck_id"];
            isOneToOne: false;
            referencedRelation: "community_decks";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "deck_votes_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      deck_favorites: {
        Row: DeckFavoriteRow;
        Insert: { user_id: string; deck_id: string; created_at?: string };
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "deck_favorites_deck_id_fkey";
            columns: ["deck_id"];
            isOneToOne: false;
            referencedRelation: "community_decks";
            referencedColumns: ["id"];
          },
        ];
      };
      /** commenti ai mazzi (blocco COMMENTI AI MAZZI, 22/10/2026): lettura con RLS, scrittura solo con le funzioni deck_comment_* */
      deck_comments: {
        Row: DeckCommentRow;
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "deck_comments_author_fkey";
            columns: ["author"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "deck_comments_deck_id_fkey";
            columns: ["deck_id"];
            isOneToOne: false;
            referencedRelation: "community_decks";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "deck_comments_set_id_fkey";
            columns: ["set_id"];
            isOneToOne: false;
            referencedRelation: "community_deck_sets";
            referencedColumns: ["id"];
          },
        ];
      };
      /** mercato di Steam (blocco MERCATO, 17/10/2026): lettura per tutti, scrittura solo con market_ingest */
      market_sources: ReadOnly<MarketSourceRow>;
      market_items: ReadOnly<MarketItemRow>;
      market_sales: ReadOnly<MarketSalesRow>;
      market_depth: ReadOnly<MarketDepthRow>;
      market_grades: ReadOnly<MarketGradesRow>;
      market_grades_daily: ReadOnly<Pick<MarketGradesRow, "source" | "hash_name" | "grades"> & { day: string }>;
      market_prices_hourly: ReadOnly<MarketPriceRow & { hour: string }>;
      market_prices_daily: ReadOnly<MarketPriceRow & { day: string }>;
      market_fx: ReadOnly<{ day: string; usd_per_eur: number | string }>;
      /** avvisi di prezzo (blocco AVVISI DI PREZZO, 09/12/2026): RLS, ognuno solo i suoi */
      market_alerts: { Row: MarketAlertRow; Insert: MarketAlertInsert; Update: MarketAlertUpdate; Relationships: [] };
      /** scatti degli avvisi: lettura del proprietario, li scrive solo market_alert_fire */
      market_alert_events: { Row: MarketAlertEventRow; Insert: Record<string, never>; Update: Record<string, never>; Relationships: [] };
      /** indirizzi push: lettura (senza chiavi) e cancellazione del proprietario */
      push_subscriptions: { Row: PushSubscriptionRow; Insert: Record<string, never>; Update: Record<string, never>; Relationships: [] };
      /** voti alle carte da 1 a 10 (blocco VOTI ALLE CARTE, 06/10/2026): ognuno legge e scrive solo i suoi; gli aggregati da card_ratings */
      card_votes: {
        Row: CardVoteRow;
        Insert: { card: string; user_id: string; score: number; created_at?: string; updated_at?: string };
        Update: Partial<CardVoteRow>;
        Relationships: [
          {
            foreignKeyName: "card_votes_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      community_deck_versions: {
        Row: CommunityDeckVersionRow;
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "community_deck_versions_deck_id_fkey";
            columns: ["deck_id"];
            isOneToOne: false;
            referencedRelation: "community_decks";
            referencedColumns: ["id"];
          },
        ];
      };
      community_deck_sets: {
        Row: CommunityDeckSetRow;
        Insert: CommunityDeckSetInsert;
        Update: Partial<CommunityDeckSetInsert>;
        Relationships: [
          {
            foreignKeyName: "community_deck_sets_owner_fkey";
            columns: ["owner"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      deck_set_votes: {
        Row: { set_id: string; user_id: string; stars: number; created_at: string; updated_at: string };
        Insert: { set_id: string; user_id: string; stars: number };
        Update: { stars?: number };
        Relationships: [
          {
            foreignKeyName: "deck_set_votes_set_id_fkey";
            columns: ["set_id"];
            isOneToOne: false;
            referencedRelation: "community_deck_sets";
            referencedColumns: ["id"];
          },
        ];
      };
      /** la leggono l'autore del trio e lo staff; nessuna scrittura diretta: solo la RPC bump_deck_set_stat */
      deck_set_stats_daily: {
        Row: { set_id: string; day: string; views: number; code_copies: number; link_clicks: number; video_plays: number };
        Insert: never;
        Update: never;
        Relationships: [
          {
            foreignKeyName: "deck_set_stats_daily_set_id_fkey";
            columns: ["set_id"];
            isOneToOne: false;
            referencedRelation: "community_deck_sets";
            referencedColumns: ["id"];
          },
        ];
      };
      tier_lists: {
        Row: TierListRow;
        Insert: TierListInsert;
        Update: Partial<TierListInsert>;
        Relationships: [
          {
            foreignKeyName: "tier_lists_owner_fkey";
            columns: ["owner"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      /** la leggono l'autore del mazzo e lo staff; nessuna scrittura diretta: solo la RPC bump_deck_stat */
      deck_stats_daily: {
        Row: DeckStatsDailyRow;
        Insert: never;
        Update: never;
        Relationships: [
          {
            foreignKeyName: "deck_stats_daily_deck_id_fkey";
            columns: ["deck_id"];
            isOneToOne: false;
            referencedRelation: "community_decks";
            referencedColumns: ["id"];
          },
        ];
      };
      /** statistiche dei fumetti (02/11/2026): le leggono chi li disegna e lo staff; nessuna scrittura diretta: solo la RPC bump_comic_stat */
      comic_stats_daily: {
        Row: ComicStatsDailyRow;
        Insert: never;
        Update: never;
        Relationships: [
          {
            foreignKeyName: "comic_stats_daily_comic_id_fkey";
            columns: ["comic_id"];
            isOneToOne: false;
            referencedRelation: "community_comics";
            referencedColumns: ["id"];
          },
        ];
      };
      deck_reports: {
        Row: DeckReportRow;
        Insert: { deck_id: string; user_id?: string | null; reason: string };
        Update: Partial<DeckReportRow>;
        Relationships: [];
      };
      /** guide della community (pacchetto GUIDE): scrivono solo i ruoli con can_publish_guides, sulla propria riga */
      community_guides: {
        Row: CommunityGuideRow;
        Insert: CommunityGuideInsert;
        Update: CommunityGuideUpdate;
        Relationships: [
          {
            foreignKeyName: "community_guides_owner_fkey";
            columns: ["owner"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      community_comics: {
        Row: CommunityComicRow;
        Insert: CommunityComicInsert;
        Update: CommunityComicUpdate;
        Relationships: [
          {
            foreignKeyName: "community_comics_owner_fkey";
            columns: ["owner"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      /** segnalazioni delle guide: le scrive chi ha fatto l'accesso (mai sulla propria guida), le legge lo staff e ognuno le sue */
      community_guide_reports: {
        Row: CommunityGuideReportRow;
        Insert: { guide_id: string; user_id: string; reason: string };
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "community_guide_reports_guide_id_fkey";
            columns: ["guide_id"];
            isOneToOne: false;
            referencedRelation: "community_guides";
            referencedColumns: ["id"];
          },
        ];
      };
      tournaments: {
        Row: TournamentRow;
        Insert: TournamentInsert;
        Update: Partial<TournamentInsert>;
        Relationships: [
          {
            foreignKeyName: "tournaments_organizer_fkey";
            columns: ["organizer"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      tournament_players: {
        Row: TournamentPlayerRow;
        Insert: { tournament_id: string; user_id: string; status?: TournamentPlayerRow["status"]; decks_submitted?: boolean };
        Update: Partial<TournamentPlayerRow>;
        Relationships: [
          {
            foreignKeyName: "tournament_players_tournament_id_fkey";
            columns: ["tournament_id"];
            isOneToOne: false;
            referencedRelation: "tournaments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "tournament_players_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      tournament_decks: {
        Row: TournamentDecksRow;
        Insert: { tournament_id: string; user_id: string; codes: string[] };
        Update: Partial<TournamentDecksRow>;
        Relationships: [
          {
            foreignKeyName: "tournament_decks_tournament_id_fkey";
            columns: ["tournament_id"];
            isOneToOne: false;
            referencedRelation: "tournaments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "tournament_decks_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      /** annunci dei tornei (blocco ANNUNCI DEI TORNEI, 19/11/2026): si scrivono solo con tournament_announcement_post/edit/delete */
      tournament_announcements: {
        Row: TournamentAnnouncementRow;
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "tournament_announcements_author_fkey";
            columns: ["author"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      tournament_judges: {
        Row: TournamentJudgeRow;
        Insert: { tournament_id: string; user_id: string; added_by?: string | null };
        Update: Partial<TournamentJudgeRow>;
        Relationships: [
          {
            foreignKeyName: "tournament_judges_tournament_id_fkey";
            columns: ["tournament_id"];
            isOneToOne: false;
            referencedRelation: "tournaments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "tournament_judges_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      tournament_matches: {
        Row: TournamentMatchRow;
        Insert: Partial<TournamentMatchRow> & { tournament_id: string; round: number; position: number };
        Update: Partial<TournamentMatchRow>;
        Relationships: [
          {
            foreignKeyName: "tournament_matches_tournament_id_fkey";
            columns: ["tournament_id"];
            isOneToOne: false;
            referencedRelation: "tournaments";
            referencedColumns: ["id"];
          },
        ];
      };
      tournament_invites: {
        Row: TournamentInviteRow;
        Insert: { tournament_id: string; user_id: string; invited_by?: string | null };
        Update: Partial<TournamentInviteRow>;
        Relationships: [
          {
            foreignKeyName: "tournament_invites_tournament_id_fkey";
            columns: ["tournament_id"];
            isOneToOne: false;
            referencedRelation: "tournaments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "tournament_invites_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      tournament_payments: {
        Row: TournamentPaymentRow;
        Insert: never;
        Update: never;
        Relationships: [];
      };
      tournament_bans: {
        Row: TournamentBanRow;
        Insert: never;
        Update: never;
        Relationships: [];
      };
      tournament_secrets: {
        Row: TournamentSecretRow;
        Insert: { tournament_id: string; invite_code?: string };
        Update: Partial<TournamentSecretRow>;
        Relationships: [];
      };
      tournament_messages: {
        Row: TournamentMessageRow;
        Insert: { match_id: string; user_id: string; body: string };
        Update: Partial<TournamentMessageRow>;
        Relationships: [
          {
            foreignKeyName: "tournament_messages_match_id_fkey";
            columns: ["match_id"];
            isOneToOne: false;
            referencedRelation: "tournament_matches";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "tournament_messages_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      /** "Segui" (blocco SEGUI): ognuno legge, aggiunge e toglie solo i propri; si seguono solo i profili vetrina */
      follows: {
        Row: FollowRow;
        Insert: { follower: string; followed: string };
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "follows_follower_fkey";
            columns: ["follower"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "follows_followed_fkey";
            columns: ["followed"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      /** avvisi (blocco SEGUI): si scrivono solo con notify_followers e notify_live, si segnano come letti con notifications_mark_read */
      notifications: {
        Row: NotificationRow;
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "notifications_actor_id_fkey";
            columns: ["actor_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      /** partite del tracker (blocco TRACKER): lettura solo del proprietario, scrittura solo con tracker_submit */
      tracked_matches: {
        Row: TrackedMatchRow;
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "tracked_matches_owner_fkey";
            columns: ["owner"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      /** PC collegati (blocco TRACKER): lettura per colonna del proprietario, scrittura solo con le funzioni tracker_* */
      twitch_links: {
        Row: TwitchLinkRow;
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [];
      };
      tracker_devices: {
        Row: TrackerDeviceRow;
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "tracker_devices_owner_fkey";
            columns: ["owner"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      /** account Steam collegati (blocco STEAM, 09/11/2026): nessun client la legge; solo il server con la chiave segreta
          (accesso con Steam, src/app/auth/steam/callback/route.ts) e le funzioni steam_link_* */
      steam_links: {
        Row: { user_id: string; steam_id: string; linked_at: string };
        Insert: { user_id: string; steam_id: string; linked_at?: string };
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "steam_links_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: true;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      deck_set_ratings: {
        Row: { set_id: string; avg_stars: number; votes: number };
        Relationships: [];
      };
      deck_ratings: {
        Row: { deck_id: string; avg_stars: number; votes: number };
        Relationships: [];
      };
      /** Media delle fasce date dagli utenti a ogni carta (S=5 … D=1) e quanti l'hanno classificata: è la tier
          list della community. La fascia risultante la calcola il sito (src/lib/community/tierlists.ts). */
      tier_card_scores: {
        Row: { kind: "legendaries" | "cards"; slug: string; avg_score: number; votes: number };
        Relationships: [];
      };
    };
    Functions: {
      is_admin: { Args: Record<string, never>; Returns: boolean };
      /** nome mostrato e nome utente della propria riga (blocco NOME UTENTE, 23/10/2026): risposta jsonb letta da parseSetNamesResult */
      profile_set_names: { Args: { p_display: string | null; p_username: string | null }; Returns: unknown };
      /** il nome utente di oggi di chi ha lasciato p_old (redirect 308 di /u/<vecchio>) */
      profile_username_moved: { Args: { p_old: string }; Returns: string | null };
      /** profili con vetrina per id Discord, al massimo 512 (blocco ID DISCORD PRIVATO, 25/10/2026): discord_id non si legge dalla tabella */
      showcase_profiles_by_discord: { Args: { p_ids: string[] }; Returns: { discord_id: string; username: string; badge: string }[] };
      /** draft online (02/10/2026): solo dal server, con la sessione del giocatore e il segreto del cron (src/lib/draft/onlineActions.ts) */
      draft_room_create: { Args: { p_key: string; p_code: string; p_format: string; p_from?: string | null }; Returns: string };
      draft_room_get: { Args: { p_key: string; p_code: string }; Returns: (DraftRoomRow & { creator_name: string | null; joiner_name: string | null; seat: number | null; state: unknown })[] };
      draft_room_join: { Args: { p_key: string; p_code: string; p_state: unknown }; Returns: number };
      draft_room_put: { Args: { p_key: string; p_code: string; p_version: number; p_state: unknown; p_done: boolean }; Returns: number | null };
      draft_rooms_cleanup: { Args: { p_key: string }; Returns: number };
      /** preferiti e "Di tendenza" (blocco PREFERITI E TENDENZA, 30/09/2026): solo aggregati per mazzo pubblicato */
      deck_favorite_counts: { Args: Record<string, never>; Returns: { deck_id: string; favorites: number }[] };
      deck_trending: { Args: Record<string, never>; Returns: { deck_id: string; score: number }[] };
      /** commenti ai mazzi (blocco COMMENTI AI MAZZI, 22/10/2026): chi scrive, testo e tetti li controlla il database */
      deck_comment_add: { Args: { p_deck: string | null; p_set: string | null; p_parent: number | null; p_body: string }; Returns: number };
      deck_comment_edit: { Args: { p_id: number; p_body: string }; Returns: undefined };
      deck_comment_delete: { Args: { p_id: number }; Returns: string };
      deck_comment_hide: { Args: { p_id: number; p_hidden: boolean }; Returns: undefined };
      deck_comment_report: { Args: { p_id: number; p_reason: string }; Returns: boolean };
      /** numeri della dashboard privata (blocco NUMERI DELLA DASHBOARD, 22/10/2026): solo con il segreto del cron */
      kpi_daily: {
        Args: { p_key: string; p_from?: string };
        Returns: { day: string; signups: number; tracker_downloads: number; tracker_new_accounts: number; tracker_clicks_no_login: number; decks_created: number; decks_published: number; deck_sets_created: number; tracker_matches: number; tracker_matches_ranked: number }[];
      };
      /** tetto ai mazzi pubblicati: 5 per la community, 20 per l'Autore, nessuno per Creator, Pro, Staff e admin (27/09/2026) */
      max_published_decks: { Args: { uid: string }; Returns: number };
      join_tournament: { Args: { tid: string }; Returns: undefined };
      /** annunci dei tornei (19/11/2026): esito {id, recipients}; errori not_logged_in, invalid, not_found, forbidden, too_many */
      tournament_announcement_post: { Args: { p_tids: string[]; p_title: string; p_body: string; p_link: string | null; p_pinned: boolean }; Returns: unknown };
      tournament_announcement_edit: { Args: { p_id: number; p_title: string; p_body: string; p_link: string | null; p_pinned: boolean }; Returns: undefined };
      tournament_announcement_delete: { Args: { p_id: number }; Returns: undefined };
      leave_tournament: { Args: { tid: string }; Returns: undefined };
      submit_tournament_decks: { Args: { tid: string; codes: string[] }; Returns: undefined };
      start_tournament: { Args: { tid: string; seeded: string[] }; Returns: undefined };
      swap_players: { Args: { tid: string; u1: string; u2: string }; Returns: undefined };
      report_match_result: { Args: { mid: string; a: number; b: number }; Returns: undefined };
      set_match_result: { Args: { mid: string; a: number; b: number; forfeit?: boolean }; Returns: undefined };
      drop_player: { Args: { tid: string; uid: string }; Returns: undefined };
      finish_tournament: { Args: { tid: string; report?: string | null }; Returns: undefined };
      cancel_tournament: { Args: { tid: string }; Returns: undefined };
      send_message: { Args: { mid: string; body: string }; Returns: undefined };
      redeem_invite: { Args: { tag: string; code: string }; Returns: string };
      invite_player: { Args: { tid: string; uname: string }; Returns: undefined };
      revoke_invite: { Args: { tid: string; uid: string }; Returns: undefined };
      rotate_invite_code: { Args: { tid: string }; Returns: string };
      /* 05/10/2026, blocco TORNEO CRIMSON */
      check_in: { Args: { tid: string }; Returns: undefined };
      is_tournament_staff: { Args: { tid: string }; Returns: boolean };
      staff_check_in: { Args: { tid: string; uid: string; undo?: boolean }; Returns: undefined };
      mark_match_seen: { Args: { mid: string }; Returns: boolean };
      claim_no_show: { Args: { mid: string }; Returns: undefined };
      /** 08/11/2026, blocco BRACKET E TOP CUT */
      /** 28/11/2026, blocco CHIAMATA DELL'ARBITRO */
      judge_call: { Args: { mid: string; p_note: string }; Returns: string };
      judge_call_close: { Args: { mid: string }; Returns: undefined };
      /** 02/12/2026, blocco PAREGGIO, DOPPIA SCONFITTA E QUOTA D'ISCRIZIONE */
      set_match_draw: { Args: { mid: string; games?: number }; Returns: undefined };
      set_match_double_loss: { Args: { mid: string }; Returns: undefined };
      tournament_set_paid: { Args: { tid: string; uid: string; paid: boolean }; Returns: undefined };
      match_judge_call: { Args: { mid: string }; Returns: { called_at: string; note: string | null; handled_at: string | null; caller: string | null }[] };
      tournament_judge_calls_open: { Args: { tid: string }; Returns: { match_id: string; called_at: string; note: string | null; caller: string | null }[] };
      ban_deck: { Args: { mid: string; idx: number }; Returns: undefined };
      match_bans: { Args: { mid: string }; Returns: { user_id: string; target: string; deck: number | null; legendary: string | null; created_at: string }[] };
      release_top_cut: { Args: { tid: string }; Returns: number };
      tournament_ban_progress: { Args: { tid: string }; Returns: { match_id: string; bans: number }[] };
      tournament_ban_stats: { Args: { tid: string }; Returns: { legendary: string; bans: number; chances: number }[] };
      /* 09/11/2026: blocco SVIZZERA, GIRONI E SIDEBOARD */
      swiss_next_round: { Args: { tid: string }; Returns: number };
      start_final_stage: { Args: { tid: string }; Returns: number };
      tournament_standings: { Args: { tid: string }; Returns: { user_id: string; grp: number | null; rank: number; points: number; wins: number; losses: number; byes: number; played: number; mw: number; gw: number; omw: number; ogw: number; dropped: boolean }[] };
      submit_tournament_sideboard: { Args: { tid: string; cards: string[] }; Returns: undefined };
      declare_side_swaps: { Args: { mid: string; game_no: number; deck_no: number; list: { out: string; in: string }[] }; Returns: undefined };
      match_side_swaps: { Args: { mid: string }; Returns: { user_id: string; game: number; deck: number; swaps: { out: string; in: string }[]; created_at: string }[] };
      add_judge: { Args: { tid: string; uname: string }; Returns: undefined };
      remove_judge: { Args: { tid: string; uid: string }; Returns: undefined };
      tournament_legendaries: { Args: { tid: string }; Returns: { user_id: string; legendaries: string[] }[] };
      /** vincoli di video e risorse dei mazzi (schema.sql, blocco VIDEO): funzioni pure, il sito non le chiama */
      deck_text_ok: { Args: { t: string; maxlen: number }; Returns: boolean };
      deck_video_url_ok: { Args: { u: string }; Returns: boolean };
      deck_link_host_ok: { Args: { u: string }; Returns: boolean };
      deck_videos_ok: { Args: { v: StoredVideo[] }; Returns: boolean };
      deck_links_ok: { Args: { v: DeckLink[] }; Returns: boolean };
      /** +1 al contatore di oggi di un mazzo pubblicato (p_kind: view, code, link, video); anon e authenticated */
      /** mazzi torneo (04/10/2026): +1 al contatore di oggi di un trio pubblicato; anon e authenticated */
      bump_deck_set_stat: { Args: { p_slug: string; p_kind: string }; Returns: undefined };
      deck_set_stats_owns: { Args: { sid: string }; Returns: boolean };
      bump_deck_stat: { Args: { p_slug: string; p_kind: string }; Returns: undefined };
      /** fumetti (02/11/2026): +1 a visite o letture complete di un fumetto pubblicato nella lingua della pagina; anon e authenticated */
      bump_comic_stat: { Args: { p_slug: string; p_lang: string; p_kind: string }; Returns: undefined };
      comic_stats_owns: { Args: { cid: string }; Returns: boolean };
      deck_stats_is_staff: { Args: Record<string, never>; Returns: boolean };
      deck_stats_owns: { Args: { did: string }; Returns: boolean };
      /* "Segui" e avvisi (blocco SEGUI): errori con raise exception '<codice>' (notificationErrorCode, followErrorCode) */
      /** follower del profilo (solo il numero), se chi guarda lo segue, se si può seguire; anon e authenticated */
      follow_state: { Args: { p_profile: string }; Returns: { followers: number; following: boolean; followable: boolean } };
      /**
       * avviso ai follower dell'autore (p_actor, assente = chi chiama) per un mazzo o una guida appena pubblicati: la riga
       * deve essere pubblicata e sua, chi chiama deve essere l'autore o lo staff; restituisce i destinatari
       */
      notify_followers: { Args: { p_kind: "deck_published" | "guide_published" | "comic_published" | "deck_set_published"; p_target: string; p_actor?: string | null }; Returns: number };
      /** avviso di diretta, dal cron (anon) con il segreto CRON_SECRET; restituisce i destinatari */
      notify_live: { Args: { p_key: string; p_actor: string; p_stream_id: string }; Returns: number };
      /** pulizia degli avvisi scaduti (90 giorni) e del registro degli invii (180), dal cron con il segreto CRON_SECRET */
      notifications_cleanup: { Args: { p_key: string }; Returns: undefined };
      /** segna come letti i propri avvisi: tutti (p_ids assente) o quelli indicati; restituisce quanti */
      notifications_mark_read: { Args: { p_ids?: number[] | null }; Returns: number };
      /* casella messaggi (supabase/schema.sql, blocco INBOX): scritture solo da qui, errori con raise exception '<codice>' */
      is_staff: { Args: Record<string, never>; Returns: boolean };
      inbox_status: { Args: Record<string, never>; Returns: { unread: number; staff: boolean; staff_unread: number } };
      inbox_start: { Args: { topic: string; content: string; via_feedback?: boolean }; Returns: string };
      inbox_staff_start: { Args: { uname: string; topic: string; content: string }; Returns: string };
      /** restituisce from_staff del messaggio scritto */
      inbox_send: { Args: { cid: string; content: string }; Returns: boolean };
      inbox_mark_read: { Args: { cid: string; seen?: string | null }; Returns: boolean };
      inbox_set_status: { Args: { cid: string; new_status: "open" | "closed" }; Returns: undefined };
      /** chi ha scritto i messaggi di una conversazione: righe solo per lo staff (gli utenti non leggono author_id) */
      inbox_message_authors: { Args: { cid: string }; Returns: { message_id: number; author_id: string }[] };
      /* vetrina dei profili (blocco VETRINA di supabase/schema.sql): usate dal trigger guard_profile_vetrina, dai vincoli e dalla policy
         di caricamento del bucket profile-media; il sito non le chiama. EXECUTE solo per authenticated e service_role */
      profile_schedule_entry_ok: { Args: { e: unknown }; Returns: boolean };
      profile_schedule_ok: { Args: { s: unknown }; Returns: boolean };
      /** indirizzo pubblico di un file del bucket profile-media */
      profile_media_url: { Args: { p: string }; Returns: string };
      /** il file c'è nella propria cartella, con tipo ammesso e al massimo max_bytes (con i privilegi di chi chiama) */
      profile_media_ok: { Args: { p: string; max_bytes: number }; Returns: boolean };
      /** file dell'utente collegato nel bucket (tetto della policy di caricamento: 12, 60 per i ruoli con vetrina dal 29/09/2026) */
      profile_media_count: { Args: Record<string, never>; Returns: number };
      /** il file è in uso (profilo, copertina di una guida, artwork di un mazzo): policy di cancellazione del bucket e --orphans
       *  di clear-profile-media.mjs (blocco IMMAGINI, 29/09/2026; security definer) */
      profile_media_in_use: { Args: { p: string }; Returns: boolean };
      /** foto di Discord dai metadati dell'accesso (security definer): solo il proprio profilo o un admin, solo host Discord */
      profile_discord_avatar: { Args: { uid: string }; Returns: string | null };
      /* traguardi e numeri pubblici del profilo /u (blocco TRAGUARDI di supabase/schema.sql); risposte ricontrollate da achievements.ts */
      profile_achievement_facts: { Args: { pid: string }; Returns: unknown };
      profile_public_stats: { Args: { pid: string }; Returns: { decks: number; views: number; code_copies: number; votes: number; since: string | null }[] };
      /* guide della community (blocco GUIDE di supabase/schema.sql): permesso e vincoli; il sito non le chiama direttamente */
      can_publish_guides: { Args: { uid: string }; Returns: boolean };
      /* fumetti (blocco FUMETTI di supabase/schema.sql): permesso e controlli; il sito non le chiama direttamente */
      can_publish_comics: { Args: { uid: string }; Returns: boolean };
      /** file dell'utente collegato in una sua cartella del bucket profile-media (tetto della cartella dei fumetti) */
      profile_media_count_in: { Args: { folder: string }; Returns: number };
      community_guide_text_ok: { Args: { t: string; minlen: number; maxlen: number; multiline: boolean }; Returns: boolean };
      community_guide_sections_ok: { Args: { s: { heading: string; body: string }[]; complete: boolean }; Returns: boolean };
      community_guide_cards_ok: { Args: { c: string[] }; Returns: boolean };
      community_guide_translation_ok: { Args: { t: unknown; n: number }; Returns: boolean };
      /* tracker/overlay (blocco TRACKER): errori con raise exception '<codice>' (trackerErrorCode di src/lib/tracker/upload.ts) */
      /** codice monouso "ABCD-EFGH" per collegare l'app (10 minuti, al massimo 5 l'ora), per chi ha fatto l'accesso */
      tracker_link_code: { Args: Record<string, never>; Returns: string };
      /** l'app scambia il codice con il token (anon, dalla rotta /api/tracker/link) */
      tracker_link_claim: { Args: { p_code: string; p_name: string }; Returns: { token: string; username: string | null }[] };
      /** l'app si scollega con il suo token; true se valeva */
      tracker_device_unlink: { Args: { p_token: string }; Returns: boolean };
      /** estensione Twitch (blocco TWITCH, 13/10/2026): codice per collegare il canale (con l'accesso fatto) */
      twitch_link_code: { Args: Record<string, never>; Returns: string };
      /** il codice scritto nell'estensione, solo dalla rotta /api/twitch/link con il segreto del server; restituisce lo username */
      twitch_link_claim: { Args: { p_key: string; p_code: string; p_channel: string }; Returns: string | null };
      /** scollega il proprio canale; true se c'era */
      twitch_unlink: { Args: Record<string, never>; Returns: boolean };
      /** dettagli delle partite dal registro della 0.9 (anon, con il token, blocco LA PARTITA E I LUOGHI); quanti ne ha aggiunti */
      tracker_submit_details: { Args: { p_token: string; p_details: unknown }; Returns: number };
      /** aggregati di una patch per le sezioni La partita e Luoghi di /analytics (src/lib/tracker/matchStats.ts) */
      tracker_stats_match: { Args: { p_patch: string; p_costs: Record<string, number> }; Returns: unknown };
      /** stato dal vivo dall'app (anon, con il token); restituisce il canale collegato o null */
      tracker_live_push: { Args: { p_token: string; p_state: unknown }; Returns: string | null };
      /** ultimo stato di un canale collegato (anon), per l'estensione */
      twitch_live_state: { Args: { p_channel: string }; Returns: { state: unknown; updated_at: string }[] };
      /** un clic sul tasto di download dell'app (blocco DOWNLOAD DEL TRACKER, 15/10/2026), solo dalla rotta /api/tracker/download con il segreto del server */
      tracker_download_log: { Args: { p_key: string; p_owner: string | null; p_lang: string }; Returns: undefined };
      /** una pagina del giro del mercato di Steam (blocco MERCATO, 17/10/2026), solo dalla rotta /api/cron/market con il segreto del server; restituisce quanti oggetti ha salvato */
      market_ingest: {
        Args: { p_key: string; p_source: string; p_appid: number; p_items: unknown[]; p_next: number; p_total: number; p_done: boolean; p_usd_per_eur: number | null };
        Returns: number;
      };
      /** il tabellone di una fonte con i prezzi di 24 ore, 7 e 30 giorni fa e l'ultimo prezzo visto (anon) */
      market_board: {
        Args: { p_source: string };
        Returns: (Omit<MarketItemRow, "source" | "price_prev" | "price_at"> & { price_24h: number | null; price_7d: number | null; price_30d: number | null; last_price: number | null; last_price_at: string | null })[];
      };
      /** vendite e ordini di ogni oggetto, riassunti (blocco VENDITE E ORDINI DEL MERCATO, 13/12/2026; anon) */
      market_depth_board: {
        Args: { p_source: string };
        Returns: { hash_name: string; buy_price: number | null; buy_orders: number; sell_value: number; buy_value: number; sold_24h: number; value_24h: number; sold_7d: number; value_7d: number; last_sale_price: number | null; last_sale_at: string | null; book_at: string | null; sales_at: string | null }[];
      };
      market_sales_overview: { Args: { p_source: string }; Returns: unknown };
      /* avvisi di prezzo (blocco AVVISI DI PREZZO, 09/12/2026) */
      /** registra l'indirizzo push del browser di chi ha fatto l'accesso; restituisce l'id */
      market_push_subscribe: { Args: { p_kind: string; p_endpoint: string; p_p256dh: string | null; p_auth: string | null; p_user_agent?: string | null }; Returns: number };
      /** gli avvisi da controllare (solo il cron, con il segreto) */
      market_alerts_due: { Args: { p_key: string }; Returns: MarketAlertDueRow[] };
      /** avvisi «sotto la media» (blocco OFFERTE SOTTO LA MEDIA, 16/12/2026): da controllare e scatto, solo il cron */
      market_deals_due: { Args: { p_key: string }; Returns: MarketDealDueRow[] };
      market_deal_fire: { Args: { p_key: string; p_alert: number; p_hash: string; p_price: number; p_average: number; p_grade: string | null }; Returns: { notification: number | null; event: number; user: string; lang: string } | null };
      /** bot Discord degli annunci (blocco BOT DEGLI ANNUNCI, 17/12/2026), solo con il segreto del cron */
      market_feed_set: { Args: { p_key: string; p_platform: string; p_target: string; p_place: string | null; p_lang: string; p_grades: string[] | null; p_max: number | null; p_deals: boolean; p_by: string }; Returns: MarketFeedSettings };
      market_feed_get: { Args: { p_key: string; p_platform: string; p_target: string; p_off: boolean }; Returns: MarketFeedSettings | null };
      market_feed_claim: { Args: { p_key: string; p_platform: string }; Returns: { feed: number; target: string; lang: string; deals_only: boolean; listing: number; hash_name: string; grade: string; cents: number; found_at: string }[] };
      /** come market_feed_claim, con il negozio (steam | shop) e l indirizzo dell offerta dello Shop (blocco ANNUNCI DELLO SHOP, 17/12/2026) */
      market_feed_take: { Args: { p_key: string; p_platform: string }; Returns: { feed: number; target: string; lang: string; deals_only: boolean; listing: number; store: string; hash_name: string; grade: string; cents: number; url: string | null; found_at: string }[] };
      /** annunci dello Shop mai visti: [[id, nome, grado, centesimi, valuta, indirizzo, secondi], …]; quanti nuovi */
      market_shop_ingest: { Args: { p_key: string; p_source: string; p_rows: unknown }; Returns: number };
      market_feed_result: { Args: { p_key: string; p_ok: number[]; p_gone: number[] }; Returns: undefined };
      /** primo riferimento di un avviso creato senza offerte; true se scritto */
      market_alert_rebase: { Args: { p_key: string; p_alert: number; p_price: number }; Returns: boolean };
      /** uno scatto: avviso nella busta, scatto e nuovo riferimento; null se non è scattato */
      market_alert_fire: { Args: { p_key: string; p_alert: number; p_price: number; p_source: string }; Returns: { notification: number | null; event: number; user: string; baseline: number; lang: string } | null };
      /** indirizzi push degli utenti (chiavi comprese), solo il cron */
      market_push_targets: { Args: { p_key: string; p_users: string[] }; Returns: { id: number; user_id: string; kind: "web" | "fcm"; endpoint: string; p256dh: string | null; auth: string | null }[] };
      /** esito degli invii: arrivati e scaduti (che si tolgono) */
      market_push_result: { Args: { p_key: string; p_ok: number[]; p_gone: number[] }; Returns: undefined };
      /** partite dall'app (anon, con il token, dalla rotta /api/tracker/sync); restituisce quante aggiunte */
      tracker_submit: { Args: { p_token: string; p_matches: unknown[] }; Returns: number };
      /** scollega un proprio PC; true se c'era */
      tracker_revoke: { Args: { p_device: string }; Returns: boolean };
      /** cancella tutte le proprie partite; restituisce quante */
      tracker_forget: { Args: Record<string, never>; Returns: number };
      /* interesse per OriginsMeta Analytics (02/10/2026, pagina /analytics): una volta per browser e per account */
      analytics_interest_add: { Args: { p_client: string; p_locale: string; p_source: string }; Returns: { total: number; accounts: number; added: boolean }[] };
      analytics_interest_count: { Args: Record<string, never>; Returns: { total: number; accounts: number }[] };
      /* voti alle carte (06/10/2026, blocco VOTI ALLE CARTE): solo aggregati, per anon e authenticated; chi ha votato cosa non esce mai */
      /** media, voti e distribuzione (punteggio → quanti) di ogni carta votata, o di una sola con p_card */
      card_ratings: { Args: { p_card?: string | null }; Returns: { card: string; avg_score: number | string; votes: number; dist: Record<string, number> }[] };
      /** voti, votanti, carte votate e ora dell'ultimo voto */
      card_vote_totals: { Args: Record<string, never>; Returns: { votes: number; voters: number; cards: number; latest: string | null }[] };
      /* voti senza account (04/11/2026, blocco VOTI ALLE CARTE SENZA ACCOUNT): solo col segreto del server, codice e connessione come impronte sha256 */
      card_vote_guest: { Args: { p_key: string; p_voter: string; p_ip: string; p_card: string; p_score: number }; Returns: string };
      card_votes_guest_mine: { Args: { p_key: string; p_voter: string }; Returns: { card: string; score: number }[] };
      card_vote_guest_forget: { Args: { p_key: string; p_voter: string; p_card: string }; Returns: undefined };
      /* statistiche anonime (anon): solo aggregati di una patch, ogni numero sopra la soglia (stats.ts le ricontrolla) */
      tracker_stats_overview: { Args: { p_patch: string }; Returns: (TrackerStatCount & { with_opponent: number | null })[] };
      tracker_stats_legendaries: { Args: { p_patch: string }; Returns: (TrackerStatCount & { legendary: string })[] };
      tracker_stats_lists: { Args: { p_patch: string }; Returns: (TrackerStatCount & { list: string; legendary: string | null })[] };
      tracker_stats_archetypes: { Args: { p_patch: string }; Returns: (TrackerStatCount & { archetype: string })[] };
      tracker_stats_cards: {
        Args: { p_patch: string };
        Returns: {
          card: string;
          deck_games: number | null;
          deck_wins: number | null;
          deck_players: number | null;
          played_games: number | null;
          played_wins: number | null;
          played_players: number | null;
          avg_turn: number | null;
        }[];
      };
      tracker_stats_matchups: { Args: { p_patch: string }; Returns: (TrackerStatCount & { legendary: string; opponent: string })[] };
      tracker_stats_opponents: { Args: { p_patch: string }; Returns: (TrackerStatCount & { opponent: string })[] };
      /** le sette qui sopra in una lettura sola (blocco STATISTICHE IN UNA LETTURA, 25/10/2026): un array di righe per parte */
      tracker_stats_bundle: { Args: { p_patch: string }; Returns: unknown };
      /* account Steam (09/11/2026, blocco STEAM) */
      /** il proprio collegamento (nessuna riga se non c'è); steam_only = account nato con Steam senza altri modi per entrare */
      steam_link_status: { Args: Record<string, never>; Returns: { steam_id: string; linked_at: string; steam_only: boolean }[] };
      /** collega lo SteamID confermato da Steam, solo dalla rotta /auth/steam/callback con il segreto del server */
      steam_link_set: { Args: { p_key: string; p_steam_id: string }; Returns: string };
      /** blocco "17/11/2026: STEAM, ACCOUNT DOPPI": come steam_link_set, più lo spostamento da un account vuoto nato con Steam ('merged') */
      steam_link_claim: { Args: { p_key: string; p_steam_id: string }; Returns: string };
      /** scollega il proprio account Steam: ok, none, steam_only */
      steam_link_remove: { Args: Record<string, never>; Returns: string };
      /** eventi della community (10/11/2026): pagina e overlay, senza i talent da svelare né codici; null se l'evento non c'è */
      community_event_public: { Args: { p_slug: string }; Returns: unknown };
      /** la regia (link della regia o staff): tutto l'evento, link dei mod, conteggi dei codici, chi ha riscattato */
      community_event_control: { Args: { p_slug: string; p_token: string | null }; Returns: unknown };
      /** lo staff crea un evento: il link della regia */
      community_event_create: { Args: { p_slug: string; p_config: unknown }; Returns: string };
      /** lo staff cambia il link della regia */
      community_event_rotate: { Args: { p_slug: string }; Returns: string };
      /** la regia salva configurazione e/o stato sulla versione letta: la versione nuova */
      community_event_save: { Args: { p_slug: string; p_token: string | null; p_config: unknown | null; p_state: unknown | null; p_version: number }; Returns: number };
      /** la regia genera codici del giveaway: quanti sono in tutto */
      community_event_codes_add: { Args: { p_slug: string; p_token: string | null; p_count: number }; Returns: number };
      /** la regia crea i link dei mod dei canali degli slot */
      community_event_mods_sync: { Args: { p_slug: string; p_token: string | null }; Returns: unknown };
      /** il pannello del mod di un canale */
      community_event_mod_view: { Args: { p_slug: string; p_token: string }; Returns: unknown };
      /** il mod dà i codici ai vincitori di uno slot */
      community_event_assign: { Args: { p_slug: string; p_token: string; p_slot: number; p_logins: string[] }; Returns: unknown };
      /** il codice non riscattato passa a un altro vincitore: ok, dup, redeemed, invalid, not_found */
      community_event_swap: { Args: { p_slug: string; p_token: string; p_code: string; p_login: string }; Returns: string };
      /** il codice non riscattato torna libero: ok, redeemed, not_found */
      community_event_release: { Args: { p_slug: string; p_token: string; p_code: string }; Returns: string };
      /** un iscritto riscatta un codice: ok, mine, taken, invalid, limit, too_many, closed */
      community_event_redeem: { Args: { p_slug: string; p_code: string }; Returns: string };
      /** i codici riscattati dall'iscritto della sessione */
      community_event_my_codes: { Args: { p_slug: string }; Returns: { code: string; redeemed_at: string }[] };
      /** lo staff toglie impronte dei vincitori e account dai codici (restano i conteggi) */
      community_event_forget: { Args: { p_slug: string }; Returns: number };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
