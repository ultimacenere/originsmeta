"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import Link from "@/components/IntentLink";
import { supabaseBrowser } from "@/lib/supabase/client";
import { supabaseEnabled } from "@/lib/supabase/env";
import { voteDeck } from "@/lib/community/actions";
import { badgePill, badgeStyle } from "@/lib/cardArt";
import { deckPeekOf, sharedPeeks } from "@/lib/cardPeek";
import { CardPeek, hasPeek } from "./CardPeek";
import { trackEvent } from "@/lib/analytics";
import type { ProfileLink } from "@/lib/community/profileLinks";
import type { ChannelLabels, LiveLabels } from "@/lib/creatorLabels";
import { ChannelLinks } from "./ChannelLinks";
import { LiveBadge } from "./LiveBadge";
import { ArchetypeIcon } from "./ArchetypeIcon";
import { bumpDeckStat } from "@/lib/community/deckStatsClient";
import { compareSaved, compareTrending, recentAt, trendingEligible } from "@/lib/community/favorites";

type DeckCard = {
  name: string;
  thumb?: string;
  /** carta intera (480 px): serve al riquadro della Leggendaria e all anteprima al passaggio del mouse */
  image?: string;
  art?: string;
  mana?: number;
  power?: number;
  health?: number;
  legendary?: boolean;
  typeLabel?: string;
  alignment?: "good" | "evil" | "neutral";
  alignmentLabel?: string;
  ability?: string;
  /** per la carta del gioco nell'anteprima (25/11/2026) */
  slug?: string;
  type?: string;
};

export type ExplorerDeck = {
  slug: string;
  /** slug del mazzo della community in Supabase: la copia del codice conta anche nelle statistiche dell'autore (pacchetto STATS) */
  statsSlug?: string;
  name: string;
  href: string;
  tagline: string;
  /** `href` = scheda della carta, quando la Leggendaria è nel nostro database */
  legendary?: {
    slug: string;
    name: string;
    href?: string;
    cover?: string;
    thumb?: string;
    image?: string;
    mana?: number;
    /** per la carta del gioco nell'anteprima (25/11/2026) */
    art?: string;
    power?: number;
    health?: number;
    ability?: string;
    alignment?: "good" | "evil" | "neutral";
  };
  /** artwork della Leggendaria caricato da un Creator o dallo Staff (29/09/2026, `deckArtUrl`): prende il posto della
   *  miniatura ufficiale; l'anteprima al passaggio del mouse resta la carta ufficiale */
  art?: string;
  archetype: string;
  archetypeLabel: string;
  /** chi ha pubblicato il mazzo (nome mostrato): mai "creator" né "autore", che dal 27/09/2026 sono ruoli */
  publisher: string;
  /** pagina pubblica (/u/<nome>) e foto di chi l'ha pubblicato (20/12/2026: "si deve vedere meglio chi è il creator") */
  publisherHref?: string;
  publisherAvatar?: string;
  /**
   * voto dall'elenco senza aprire il mazzo (20/12/2026, solo mazzi della community): id del mazzo per `voteDeck`, proprietario
   * (non vota il suo) e versione in vigore, come `StarRating` nella scheda
   */
  vote?: { deckId: string; ownerId: string; version: number | null };
  source: string;
  sourceLabel: string;
  /** nomi delle carte, per la ricerca */
  cardNames: string[];
  /** carte del mazzo con miniatura e costo, già ordinate per costo */
  cardArt: DeckCard[];
  /** codice del gioco (OTCG2…) del mazzo, da copiare senza aprire la scheda; assente se una carta non ha l'ID ufficiale */
  code?: string;
  updated: string;
  /**
   * Data di creazione (aaaa-mm-gg) e versione del gioco di quel giorno (Pierluigi, 23/09/2026: "sui mazzi del
   * sito deve essere specificato la data di creazione e la versione del gioco o patch"). La patch non la sceglie
   * chi pubblica: si ricava dalla data con `patchAt` (src/lib/data/cards.ts), cioè dal calendario ufficiale.
   */
  created?: string;
  /** data già scritta nella lingua della pagina, per non portare l'intera formattazione nel browser */
  createdLabel?: string;
  /**
   * Istante dell'ultimo cambio di carte, o della pubblicazione se le carte sono quelle di allora (solo mazzi della
   * community): l'ordine "Più recenti" (Pierluigi, 09/11/2026: "conta come aggiornamento solo un cambio delle carte").
   * Senza, l'ordine usa `created` e poi `updated`.
   */
  cardsAt?: string;
  /** giorno (aaaa-mm-gg) e data scritta dell'ultimo cambio di carte, solo se le carte sono cambiate dopo la pubblicazione */
  cardsUpdated?: string;
  cardsUpdatedLabel?: string;
  patchId?: string;
  patchLabel?: string;
  /** media e numero dei voti (solo mazzi della community) */
  rating?: { avg: number; votes: number };
  /** punteggio "Di tendenza" della settimana e numero di salvataggi (blocco PREFERITI E TENDENZA, 30/09/2026; solo mazzi della community) */
  trend?: number;
  favorites?: number;
  /** voto pesato sul numero di voti (weightedRating): l'ordine "Più votati", lo stesso della classifica di /decks */
  score?: number;
  /**
   * win rate delle partite registrate con OriginsMeta Tracker da chi gioca le stesse 13 carte, nella patch in corso
   * (11/10/2026, solo mazzi della community; assente senza partite)
   */
  winrate?: { wins: number; games: number };
  /** tipo di mazzo e ruolo di chi l'ha pubblicato (solo mazzi della community) */
  deckTypeLabels?: string[];
  publisherBadge?: string;
  /** ruolo di chi l'ha pubblicato (community, creator, author, pro, staff, già normalizzato); "community" non si mostra */
  publisherBadgeId?: string;
  /** canali principali di chi l'ha pubblicato, solo per Creator, Autore, Pro e Staff (pacchetto CREATOR, 26/09/2026) */
  channels?: ProfileLink[];
  /** nome utente di chi l'ha pubblicato per il badge LIVE, solo per quei ruoli e con un canale Twitch */
  liveUser?: string;
};

type Labels = {
  legendary: string;
  archetype: string;
  /** "Pubblicato da": filtro sulla persona e riga delle schede (27/09/2026, prima "Autore") */
  publishedBy: string;
  /** filtro per ruolo, il tag del profilo (diretta del 23/09/2026; "Ruolo" dal 27/09): etichetta e voci [id, nome] nell'ordine in cui compaiono */
  role: string;
  roles: [string, string][];
  /** tasto che rimette tutti i filtri su "Tutti" */
  clear: string;
  card: string;
  all: string;
  /** "Tutti" in italiano, per archetipo, ruolo e pubblicato da ("Tutte" resta a Leggendaria e versione) */
  allMasculine: string;
  results: string;
  noResults: string;
  votes: string;
  vote: string;
  /** pastiglia del win rate (11/10/2026): "{n} partite" e "1 partita", e il testo al passaggio del mouse */
  winrate?: { games: string; gamesOne: string; title: string };
  viewBlocks: string;
  viewList: string;
  copyCode: string;
  copied: string;
  /** riga che sostituisce "N risultati" quando i mazzi sono pochi (es. "I primi mazzi della community") */
  firstDecks: string;
  /* filtro per versione del gioco e ordinamento (23/09/2026) */
  patch: string;
  patchFilter: string;
  /**
   * versioni del gioco del filtro [id, nome], dalla più recente (30/09/2026, Pierluigi: "aggiungi un filtro per selezionare
   * la versione del gioco"): tutte dalla prima usata da un mazzo all'ultima uscita, anche senza mazzi, come i ruoli
   */
  versions: [string, string][];
  sortBy: string;
  sortNewest: string;
  sortRated: string;
  /** "Di tendenza" e "Più salvati" (30/09/2026): senza, gli ordini non ci sono (migrazione mancante) */
  sortTrending?: string;
  sortSaved?: string;
  /** riga sotto l'ordinamento "Di tendenza" (20/12/2026): solo i mazzi delle ultime 4 patch, con la più vecchia già scritta */
  trendingRecent?: string;
  /**
   * testi del voto sulle schede dell'elenco (20/12/2026), gli stessi di `StarRating`, e la pagina di accesso che riporta
   * qui: senza, il voto dall'elenco non c'è e resta la pastiglia con la media
   */
  voteBox?: { rate: string; yourVote: string; loginToVote: string; ownDeck: string; voted: string; voteError: string; noVotes: string };
  loginHref?: string;
  createdOn: string;
  /** "Aggiornato" davanti alla data di un mazzo con le carte cambiate dopo la pubblicazione (09/11/2026) */
  updatedOn?: string;
  /** canali e badge LIVE accanto a chi ha pubblicato (pacchetto CREATOR): senza, non si mostrano */
  channels?: ChannelLabels;
  live?: LiveLabels;
};

/** Ordini dell'elenco: "Di tendenza" e "Più salvati" dal 30/09/2026. */
type SortKey = "new" | "rated" | "trending" | "saved";
const toSortKey = (v: string): SortKey => (v === "rated" || v === "trending" || v === "saved" ? v : "new");

/** Tessera "il tuo mazzo qui": primo elemento della griglia finché i mazzi sono pochi. */
export type ExplorerInvite = { href: string; title: string; text: string; cta: string };

/**
 * Sotto questa soglia "2 risultati" dice "qui non viene nessuno" (UX-13): finché nessun filtro è attivo il
 * conteggio diventa una riga di benvenuto e il primo posto della griglia è un invito a pubblicare.
 * I filtri invece si vedono sempre (diretta Twitch del 23/09/2026): con 9 mazzi online il pannello era nascosto e
 * in diretta sembrava che i filtri per Leggendaria e archetipo non esistessero.
 */
const FEW_DECKS = 12;

/** Ruolo di chi ha pubblicato un mazzo, per il filtro: i mazzi della community senza ruolo sono "community", quelli editoriali non ne hanno. */
function roleOf(d: ExplorerDeck): string | undefined {
  return d.publisherBadgeId ?? (d.source === "community" ? "community" : undefined);
}

/**
 * Carta del mazzo: illustrazione ufficiale con il costo in mana, o le iniziali se non ce l'abbiamo.
 * Al passaggio del mouse si apre la carta in grande con nome, costo, statistiche e testo dell'abilità (`CardPeek`,
 * la stessa anteprima di chip e deck builder), così si legge il mazzo senza aprirlo. Su touch il pannello non
 * esiste (`hover: none`) e resta il nome nel `title`. Il pannello nasce al primo passaggio del mouse (GEO-01,
 * 25/09/2026): nell'HTML di /decks c'è solo il segnaposto con i dati in `data-peek`, non più il testo delle tredici
 * carte di ogni mazzo, che era il 69% delle parole della pagina. `shared`: i dati di una carta ripetuta in più mazzi
 * li porta solo la prima copia mostrata (vedi `peekShares` sotto).
 */
function DeckCardArt({ card, size, legendary = false, shared, art }: { card: DeckCard; size: "xs" | "sm" | "md"; legendary?: boolean; shared?: "first" | "copy"; art?: string }) {
  const isLeg = legendary || card.legendary;
  const peek = { ...card, legendary: isLeg };
  return (
    <span className={`deck-card-wrap ${hasPeek(peek) ? "has-peek" : ""}`}>
      <span className={`deck-card deck-card-${size} ${isLeg ? "is-legendary" : ""}`} title={card.name}>
        {/* oltre gli 80 px la miniatura da 160 px si vede sgranata sugli schermi densi: lì va la carta intera. L'artwork
            di un Creator (`art`, 29/09/2026) sostituisce solo l'immagine: l'anteprima resta quella della carta ufficiale */}
        {art || card.thumb || card.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={art ?? (size === "md" ? card.image : undefined) ?? card.thumb ?? card.image} alt="" loading="lazy" decoding="async" />
        ) : (
          <span className="deck-card-initials" aria-hidden="true">
            {card.name.slice(0, 2).toUpperCase()}
          </span>
        )}
        {card.mana !== undefined ? <span className="deck-card-mana">{card.mana}</span> : null}
      </span>
      <CardPeek card={peek} shared={shared} />
    </span>
  );
}

function CopyCode({ code, labels, statsSlug }: { code: string; labels: Labels; statsSlug?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        navigator.clipboard?.writeText(code).then(
          () => {
            trackEvent("game_code_copy", { placement: "decks_list" });
            // statistiche dell'autore (pacchetto STATS): lo slug non va nei parametri di GA4
            if (statsSlug) bumpDeckStat(statsSlug, "code");
            setDone(true);
            window.setTimeout(() => setDone(false), 1600);
          },
          () => {},
        );
      }}
      className="stat-pill border-2 border-sky text-[11px] text-pale hover:bg-night-3"
      title={labels.copyCode}
    >
      {done ? labels.copied : labels.copyCode}
    </button>
  );
}

/** Foto di chi ha pubblicato, con l'iniziale su fondo menta quando non c'è o non si carica (come `Avatar` dell'header). */
function PublisherAvatar({ src, name, size }: { src?: string; name: string; size: number }) {
  const [broken, setBroken] = useState(false);
  const initial = name.trim().charAt(0).toUpperCase() || "?";
  return src && !broken ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className="shrink-0 rounded-full bg-felt-soft object-cover ring-2 ring-mint/60"
      style={{ width: size, height: size }}
      onError={() => setBroken(true)}
    />
  ) : (
    <span className="flex shrink-0 items-center justify-center rounded-full bg-mint font-display font-bold text-ink" style={{ width: size, height: size, fontSize: Math.max(11, Math.round(size * 0.45)) }} aria-hidden="true">
      {initial}
    </span>
  );
}

type VoteBoxLabels = NonNullable<Labels["voteBox"]>;

/**
 * Voto da 1 a 5 stelle sulla scheda dell'elenco (20/12/2026, Pierluigi: "devono essere votabili anche senza doverli
 * aprire"). Stessa Server Action e stessi controlli della scheda del mazzo (`voteDeck`: accesso, un voto per persona e
 * per versione, il proprietario non vota il suo), stessi testi di `StarRating`. Le stelle piene in oro sono la media, in
 * menta il proprio voto. Chi non ha fatto l'accesso al clic vede "Accedi per votare", che riporta a questa pagina; il
 * proprietario vede perché non può votare. Media e numero di voti si aggiornano subito con quelli che rende il database.
 */
function QuickVote({
  deck,
  vote,
  userId,
  mine,
  stats,
  onVoted,
  labels,
  voteLabel,
  votesLabel,
  loginHref,
}: {
  deck: ExplorerDeck;
  vote: NonNullable<ExplorerDeck["vote"]>;
  /** undefined finché il browser non sa se c'è una sessione */
  userId: string | null | undefined;
  mine: number | undefined;
  stats: { avg: number; votes: number };
  onVoted: (deckId: string, stars: number, stats?: { avg: number; votes: number }) => void;
  labels: VoteBoxLabels;
  voteLabel: string;
  votesLabel: string;
  loginHref: string;
}) {
  const [hover, setHover] = useState(0);
  const [msg, setMsg] = useState<{ kind: "ok" | "err" | "login" | "own"; text: string } | null>(null);
  const [pending, start] = useTransition();
  const isOwner = Boolean(userId) && userId === vote.ownerId;
  const live = Boolean(userId) && !isOwner;

  const cast = (n: number) => {
    if (pending || userId === undefined) return;
    if (!userId) return setMsg({ kind: "login", text: labels.loginToVote });
    if (isOwner) return setMsg({ kind: "own", text: labels.ownDeck });
    start(async () => {
      const r = await voteDeck(vote.deckId, n, deck.href);
      if (r.error === "notLoggedIn") setMsg({ kind: "login", text: labels.loginToVote });
      else if (r.error) setMsg({ kind: "err", text: r.error === "ownDeck" ? labels.ownDeck : labels.voteError });
      else {
        // la stessa misura della scheda: voto nuovo o cambiato (`mine` è ancora quello di prima del clic)
        trackEvent("deck_vote", { stars: n, vote_type: mine ? "update" : "new" });
        onVoted(vote.deckId, n, r.avg !== undefined && r.votes !== undefined ? { avg: r.avg, votes: r.votes } : undefined);
        setMsg({ kind: "ok", text: labels.voted });
      }
    });
  };

  const shown = hover || mine || Math.round(stats.avg);
  const own = Boolean(hover || mine);
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
      <div className="-ml-1 flex" role="group" aria-label={`${labels.rate}: ${deck.name}`} onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => cast(n)}
            onMouseEnter={() => live && setHover(n)}
            onFocus={() => live && setHover(n)}
            onBlur={() => setHover(0)}
            aria-label={`${n}/5`}
            aria-pressed={mine === n}
            aria-disabled={!live || pending}
            className={`px-1 py-0.5 text-[22px] leading-none transition ${n <= shown ? (own ? "text-mint" : "text-gold") : "text-pale-muted"} ${live && !pending ? "cursor-pointer hover:scale-110" : "cursor-pointer"} ${pending ? "opacity-60" : ""}`}
          >
            {n <= shown ? "★" : "☆"}
          </button>
        ))}
      </div>
      <span className="font-mono text-xs text-pale">
        {stats.votes ? `${stats.avg.toFixed(1)} · ${stats.votes} ${stats.votes === 1 ? voteLabel : votesLabel}` : labels.noVotes}
      </span>
      <span className="min-w-0 text-xs" aria-live="polite">
        {msg?.kind === "login" ? (
          <Link href={loginHref} className="font-semibold text-mint underline underline-offset-2 hover:text-sky">
            {msg.text}
          </Link>
        ) : msg ? (
          <span className={msg.kind === "err" ? "text-error" : msg.kind === "ok" ? "text-mint" : "text-pale-muted"}>{msg.text}</span>
        ) : mine ? (
          <span className="text-pale-muted">
            {labels.yourVote}: {mine}/5
          </span>
        ) : null}
      </span>
    </div>
  );
}

/**
 * Sessione e voti di chi guarda l'elenco, letti una volta nel browser (la pagina è statica, ISR): il voto che conta è
 * l'ultimo dato, di qualsiasi versione del mazzo, come in `StarRating`. Una sola lettura per tutta la lista.
 */
function useMyDeckVotes(enabled: boolean) {
  // come `StarRating`: con la community spenta si sa subito che non c'è sessione
  const [userId, setUserId] = useState<string | null | undefined>(enabled && supabaseEnabled ? undefined : null);
  const [mine, setMine] = useState<Map<string, number>>(() => new Map());
  useEffect(() => {
    if (!enabled) return;
    const sb = supabaseBrowser();
    if (!sb) return;
    let alive = true;
    (async () => {
      const {
        data: { session },
      } = await sb.auth.getSession();
      const uid = session?.user.id ?? null;
      if (!alive) return;
      setUserId(uid);
      if (!uid) return;
      // dal più recente per versione: il primo per mazzo è l'ultimo voto; senza la colonna (migrazione VERSIONI) si legge senza ordine
      const first = await sb.from("deck_votes").select("deck_id, stars, version").eq("user_id", uid).order("version", { ascending: false });
      const res = first.error ? await sb.from("deck_votes").select("deck_id, stars").eq("user_id", uid) : first;
      if (!alive || res.error || !res.data) return;
      const m = new Map<string, number>();
      for (const row of res.data as unknown as { deck_id: string; stars: number }[]) if (!m.has(row.deck_id)) m.set(row.deck_id, row.stars);
      setMine(m);
    })();
    return () => {
      alive = false;
    };
  }, [enabled]);
  return { userId, mine, setMine };
}

export function DeckExplorer({
  decks,
  labels,
  invite,
  trendingPatches,
}: {
  decks: ExplorerDeck[];
  labels: Labels;
  invite?: ExplorerInvite;
  /** patch ammesse nell'ordine "Di tendenza" (20/12/2026, `trendingPatches` di favorites.ts); null o assente: nessun limite */
  trendingPatches?: string[] | null;
}) {
  const [legendary, setLegendary] = useState("all");
  const [archetype, setArchetype] = useState("all");
  const [role, setRole] = useState("all");
  const [publisher, setPublisher] = useState("all");
  const [patch, setPatch] = useState("all");
  const [card, setCard] = useState("");
  const [view, setView] = useState<"blocks" | "list">("blocks");
  /* Ordine di partenza: dal più recente al più vecchio (Pierluigi, 23/09/2026). Prima i mazzi erano ordinati per
     voto medio, e con due soli voti la classifica diceva poco; chi arriva vuole vedere l'ultimo mazzo uscito. */
  const [sort, setSort] = useState<SortKey>("new");
  const firstFilter = useRef<HTMLSelectElement>(null);
  /* voto dall'elenco (20/12/2026): solo con i testi e la pagina di accesso, e se c'è almeno un mazzo della community */
  const voteBox = labels.voteBox && labels.loginHref ? labels.voteBox : null;
  const { userId, mine, setMine } = useMyDeckVotes(Boolean(voteBox) && decks.some((d) => d.vote));
  /* media e voti tornati dal database dopo un voto: prendono il posto di quelli della pagina (ISR, fino a 5 minuti) */
  const [freshStats, setFreshStats] = useState<Map<string, { avg: number; votes: number }>>(() => new Map());
  const onVoted = (deckId: string, stars: number, stats?: { avg: number; votes: number }) => {
    setMine((m) => new Map(m).set(deckId, stars));
    if (stats) setFreshStats((m) => new Map(m).set(deckId, stats));
  };
  const statsOf = (d: ExplorerDeck) => (d.vote ? freshStats.get(d.vote.deckId) : undefined) ?? d.rating ?? { avg: 0, votes: 0 };
  const quickVote = (d: ExplorerDeck) =>
    voteBox && labels.loginHref && d.vote ? (
      <QuickVote
        deck={d}
        vote={d.vote}
        userId={userId}
        mine={mine.get(d.vote.deckId)}
        stats={statsOf(d)}
        onVoted={onVoted}
        labels={voteBox}
        voteLabel={labels.vote}
        votesLabel={labels.votes}
        loginHref={labels.loginHref}
      />
    ) : null;

  const legendaries = useMemo(() => Array.from(new Map(decks.filter((d) => d.legendary).map((d) => [d.legendary!.slug, d.legendary!.name])).entries()), [decks]);
  const archetypes = useMemo(() => Array.from(new Map(decks.map((d) => [d.archetype, d.archetypeLabel])).entries()), [decks]);
  const publishers = useMemo(() => Array.from(new Set(decks.map((d) => d.publisher))), [decks]);
  /* mazzi per versione del gioco, per il numero accanto a ogni voce del filtro (anche 0: la versione appena uscita) */
  const perVersion = useMemo(() => {
    const m = new Map<string, number>();
    for (const d of decks) if (d.patchId) m.set(d.patchId, (m.get(d.patchId) ?? 0) + 1);
    return m;
  }, [decks]);

  const list = useMemo(() => {
    const needle = card.trim().toLowerCase();
    const filtered = decks.filter((d) => {
      if (legendary !== "all" && d.legendary?.slug !== legendary) return false;
      if (archetype !== "all" && d.archetype !== archetype) return false;
      if (role !== "all" && roleOf(d) !== role) return false;
      if (publisher !== "all" && d.publisher !== publisher) return false;
      if (patch !== "all" && d.patchId !== patch) return false;
      if (needle && !d.cardNames.some((c) => c.toLowerCase().includes(needle)) && !d.name.toLowerCase().includes(needle)) return false;
      // "Di tendenza" senza i mazzi vecchi di 4 patch o più (20/12/2026, Pierluigi); gli altri ordini li mostrano tutti
      if (sort === "trending" && !trendingEligible(d.patchId, trendingPatches)) return false;
      return true;
    });
    // "più recenti": l'ultimo cambio di carte dei mazzi della community (09/11/2026; un cambio di guida o di nome non
    // conta), altrimenti la data di creazione, con quella di aggiornamento come ripiego per i mazzi editoriali
    const when = recentAt;
    if (sort === "trending") return filtered.sort(compareTrending);
    if (sort === "saved") return filtered.sort(compareSaved);
    return filtered.sort((a, b) =>
      sort === "new"
        ? when(b).localeCompare(when(a))
        : // prima i mazzi votati, poi il voto pesato; a pari voto pesato l'ordine è per nome, come briefOrder (tierstats.ts);
          // i mazzi senza voti restano dal più recente, come in loadTierData (tierData.ts)
          Number((b.rating?.votes ?? 0) > 0) - Number((a.rating?.votes ?? 0) > 0) ||
          (Math.abs((b.score ?? 0) - (a.score ?? 0)) > 1e-9 ? (b.score ?? 0) - (a.score ?? 0) : 0) ||
          ((a.rating?.votes ?? 0) > 0 ? a.name.localeCompare(b.name, "en") : 0) ||
          when(b).localeCompare(when(a)),
    );
  }, [decks, legendary, archetype, role, publisher, patch, card, sort, trendingPatches]);

  /* Anteprime delle carte base: la stessa carta torna in molti mazzi e nell'HTML i suoi dati bastano una volta (RIV-09:
     su 16 mazzi 208 anteprime e 84 carte diverse). Si calcola sulla lista già filtrata e ordinata, perché la copia che
     porta i dati deve essere fra quelle mostrate; le carte base ci sono in tutte e due le viste, le Leggendarie (una per
     mazzo, con pochi dati) portano i loro. */
  const peekShares = useMemo(
    () =>
      sharedPeeks(
        list.flatMap((d) => d.cardArt),
        (c) => c.name,
        (c) => JSON.stringify(deckPeekOf(c)),
      ),
    [list],
  );

  const few = decks.length < FEW_DECKS;
  // con un filtro attivo contano i risultati, non il benvenuto: e l'invito a pubblicare non deve sembrare un risultato
  const filtering = legendary !== "all" || archetype !== "all" || role !== "all" || publisher !== "all" || patch !== "all" || card.trim() !== "";
  const showInvite = Boolean(invite) && few && !filtering;
  const clearFilters = () => {
    setLegendary("all");
    setArchetype("all");
    setRole("all");
    setPublisher("all");
    setPatch("all");
    setCard("");
    // il tasto sparisce con i filtri: il focus va sul primo filtro, non si perde in cima alla pagina
    firstFilter.current?.focus();
  };

  const selectCls = "rounded-lg border border-felt-line bg-felt-deep px-3 py-2 text-sm text-chalk focus:border-mint";
  const viewBtn = (active: boolean) => `rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition ${active ? "bg-mint text-ink" : "text-pale hover:bg-night-3"}`;

  /**
   * Accanto al nome di chi ha pubblicato (pacchetto CREATOR, 26/09/2026): il ruolo ("Community" non si mostra), il badge LIVE
   * e i canali principali, questi ultimi solo per Creator, Autore, Pro e Staff. `icon`: nella riga stretta della vista elenco i canali
   * sono solo icone (piattaforma e canale nel title e per i lettori di schermo).
   */
  const publisherExtras = (d: ExplorerDeck, variant: "compact" | "icon" = "compact") => {
    const badge = d.publisherBadgeId && d.publisherBadgeId !== "community" && d.publisherBadge ? d.publisherBadge : null;
    const live = Boolean(d.liveUser && labels.live);
    const channels = Boolean(d.channels && d.channels.length > 0 && labels.channels);
    if (!badge && !live && !channels) return null;
    return (
      <span className="inline-flex min-w-0 max-w-full flex-wrap items-center gap-1">
        {badge && d.publisherBadgeId ? <span className={`${badgePill} ${badgeStyle[d.publisherBadgeId] ?? badgeStyle.community}`}>{badge}</span> : null}
        {live && d.liveUser && labels.live ? <LiveBadge username={d.liveUser} labels={labels.live} placement="decks_list" size="sm" /> : null}
        {channels && d.channels && labels.channels ? <ChannelLinks links={d.channels} labels={labels.channels} ownerName={d.publisher} placement="decks_list" variant={variant} /> : null}
      </span>
    );
  };

  /**
   * Chi ha pubblicato il mazzo, in evidenza (20/12/2026, Pierluigi: "si deve vedere meglio chi è il creator"): foto del
   * profilo, nome in grassetto con il link alla sua pagina pubblica, poi ruolo, LIVE e canali (`publisherExtras`).
   * "Pubblicato da" resta per i lettori di schermo; foto e posizione sotto il nome del mazzo bastano a chi guarda.
   */
  const publisherName = (d: ExplorerDeck, cls: string) =>
    d.publisherHref ? (
      <Link href={d.publisherHref} className={`${cls} hover:text-mint hover:underline`}>
        <span className="sr-only">{labels.publishedBy}: </span>
        {d.publisher}
      </Link>
    ) : (
      <span className={cls}>
        <span className="sr-only">{labels.publishedBy}: </span>
        {d.publisher}
      </span>
    );

  /** Riga dei tag comune alle due viste: provenienza, archetipo, tipi di mazzo, voto (il ruolo sta accanto al nome). */
  const tags = (d: ExplorerDeck) => (
    <>
      {d.source === "community" && d.publisherBadgeId === "staff" ? null : (
        <span className={`stat-pill text-[11px] font-semibold uppercase ${d.source === "community" ? "bg-mint text-ink" : "bg-night-3 text-chalk"}`}>{d.sourceLabel}</span>
      )}
      {/* pastiglie a fondo pieno con testo ink scuro: menta scuro + testo chiaro faceva 2,3:1 */}
      {/* simbolino dell'archetipo davanti al nome (icone di Pierluigi, 12/10/2026) */}
      <span className="stat-pill inline-flex items-center gap-1 bg-sky text-[11px] text-ink">
        <ArchetypeIcon id={d.archetype} size="xs" />
        {d.archetypeLabel}
      </span>
      {d.deckTypeLabels?.map((t) => (
        <span key={t} className="stat-pill bg-night-3 text-[11px] text-pale">
          {t}
        </span>
      ))}
      {/* con il voto dall'elenco media e voti stanno accanto alle stelle (`QuickVote`): qui la pastiglia resterebbe un doppione */}
      {d.rating && d.rating.votes > 0 && !(voteBox && d.vote) ? (
        <span className="stat-pill bg-night-3 font-mono text-[11px] text-mint">
          ★ {d.rating.avg.toFixed(1)} · {d.rating.votes} {d.rating.votes === 1 ? labels.vote : labels.votes}
        </span>
      ) : null}
      {/* win rate delle partite registrate con l'app (11/10/2026): sempre con il numero di partite accanto */}
      {d.winrate && labels.winrate ? (
        <span className="stat-pill bg-night-3 font-mono text-[11px] text-chalk" title={labels.winrate.title}>
          WR {Math.round((100 * d.winrate.wins) / d.winrate.games)}% · {d.winrate.games === 1 ? labels.winrate.gamesOne : labels.winrate.games.replace("{n}", String(d.winrate.games))}
        </span>
      ) : null}
      {/* salvataggi (30/09/2026): la stella vuota come sul tasto "Salva" della scheda */}
      {d.favorites ? <span className="stat-pill bg-night-3 font-mono text-[11px] text-gold">☆ {d.favorites}</span> : null}
    </>
  );

  /* Tessera invito, nelle due viste: segnaposto della carta con il "+", titolo, testo e tasto verso il builder */
  const inviteBlock = invite ? (
    <li className="card-night border-dashed p-4 sm:p-5">
      <div className="flex gap-4">
        <div className="w-[140px] shrink-0" aria-hidden="true">
          <span className="deck-card deck-card-md">
            <span className="deck-card-initials text-mint">+</span>
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="t-item">{invite.title}</p>
          <p className="mt-2 text-sm text-pale">{invite.text}</p>
          <p className="mt-4">
            <Link href={invite.href} className="btn btn-primary text-xs">
              {invite.cta} →
            </Link>
          </p>
        </div>
      </div>
    </li>
  ) : null;
  const inviteRow = invite ? (
    <li className="card-night flex flex-wrap items-center gap-x-4 gap-y-3 border-dashed p-3 sm:flex-nowrap">
      <span className="w-6 shrink-0 text-right font-display text-lg font-bold text-mint" aria-hidden="true">
        +
      </span>
      <span className="min-w-0 flex-1 basis-56">
        <span className="t-item block">{invite.title}</span>
        <span className="mt-1 block text-sm text-pale">{invite.text}</span>
      </span>
      <Link href={invite.href} className="btn btn-primary shrink-0 text-xs">
        {invite.cta} →
      </Link>
    </li>
  ) : null;

  return (
    <div>
      <div className="felt-panel mb-6 grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <label className="flex flex-col gap-1">
          <span className="kicker text-chalk-muted">{labels.legendary}</span>
          <select ref={firstFilter} id="deck-legendary" value={legendary} onChange={(e) => setLegendary(e.target.value)} className={selectCls}>
            <option value="all">{labels.all}</option>
            {legendaries.map(([slug, name]) => (
              <option key={slug} value={slug}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="kicker text-chalk-muted">{labels.archetype}</span>
          <select id="deck-archetype" value={archetype} onChange={(e) => setArchetype(e.target.value)} className={selectCls}>
            <option value="all">{labels.allMasculine}</option>
            {archetypes.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
        {/* Tutti i ruoli, anche quelli che oggi non hanno mazzi: in diretta (23/09) sono stati chiesti Staff, Influencer
            (dal 27/09 Creator) e Community, e la voce vuota dice "Nessun mazzo" invece di sparire. */}
        <label className="flex flex-col gap-1">
          <span className="kicker text-chalk-muted">{labels.role}</span>
          <select id="deck-role" value={role} onChange={(e) => setRole(e.target.value)} className={selectCls}>
            <option value="all">{labels.allMasculine}</option>
            {labels.roles.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="kicker text-chalk-muted">{labels.publishedBy}</span>
          <select id="deck-publisher" value={publisher} onChange={(e) => setPublisher(e.target.value)} className={selectCls}>
            <option value="all">{labels.allMasculine}</option>
            {publishers.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        {/* Versione del gioco (30/09/2026, Pierluigi): prima era un menu piccolo sulla riga del conteggio, visibile solo con
            mazzi di due versioni; ora sta con gli altri filtri, sempre, con ogni versione e quanti mazzi ha. */}
        <label className="flex flex-col gap-1">
          <span className="kicker text-chalk-muted">{labels.patchFilter}</span>
          <select id="deck-version" value={patch} onChange={(e) => setPatch(e.target.value)} className={selectCls}>
            <option value="all">{labels.all}</option>
            {labels.versions.map(([id, name]) => (
              <option key={id} value={id}>
                {`${name} (${perVersion.get(id) ?? 0})`}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="kicker text-chalk-muted">{labels.card}</span>
          <input id="deck-card" type="search" value={card} onChange={(e) => setCard(e.target.value)} placeholder="Merlin…" className={selectCls} />
        </label>
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {/* con pochi mazzi e nessun filtro niente "2 risultati": una riga che li presenta come i primi della community */}
          <p className="kicker text-chalk-muted" aria-live="polite">
            {few && !filtering ? (decks.length ? labels.firstDecks : null) : `${list.length} ${labels.results}`}
          </p>
          {filtering ? (
            <button type="button" onClick={clearFilters} className="btn btn-ghost text-xs">
              {labels.clear}
            </button>
          ) : null}
        </div>
        {/* L'ordinamento sta sulla riga del conteggio (nato quando il pannello dei filtri con pochi mazzi non si vedeva):
            dice in che ordine sono i mazzi, non che cosa contengono. La versione del gioco dal 30/09/2026 sta nel pannello. */}
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 text-xs text-chalk-muted">
            {labels.sortBy}
            <select value={sort} onChange={(e) => setSort(toSortKey(e.target.value))} className={selectCls}>
              <option value="new">{labels.sortNewest}</option>
              {labels.sortTrending ? <option value="trending">{labels.sortTrending}</option> : null}
              <option value="rated">{labels.sortRated}</option>
              {labels.sortSaved ? <option value="saved">{labels.sortSaved}</option> : null}
            </select>
          </label>
          {/* perché in "Di tendenza" mancano i mazzi vecchi (20/12/2026) */}
          {sort === "trending" && trendingPatches && labels.trendingRecent ? <span className="basis-full text-right text-xs text-chalk-muted">{labels.trendingRecent}</span> : null}
        </div>
        <div className="flex gap-1 rounded-lg border border-felt-line bg-felt-deep p-1">
          <button type="button" onClick={() => setView("blocks")} className={viewBtn(view === "blocks")} aria-pressed={view === "blocks"}>
            {labels.viewBlocks}
          </button>
          <button type="button" onClick={() => setView("list")} className={viewBtn(view === "list")} aria-pressed={view === "list"}>
            {labels.viewList}
          </button>
        </div>
      </div>

      {list.length === 0 && !showInvite ? (
        <p className="card-night p-6 text-pale-muted">{labels.noResults}</p>
      ) : view === "blocks" ? (
        /* Blocchi: la Leggendaria in grande accanto al mazzo, le dodici carte in griglia. */
        <ul className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {showInvite ? inviteBlock : null}
          {list.map((d) => (
            <li key={d.slug} className="card-night p-4 sm:p-5">
              <div className="flex gap-4">
                <div className="w-[140px] shrink-0">
                  <Link href={d.href} className="block">
                    {d.legendary && (d.legendary.thumb || d.art) ? (
                      <DeckCardArt
                        card={{ name: d.legendary.name, thumb: d.legendary.thumb, image: d.legendary.image, mana: d.legendary.mana, slug: d.legendary.art ? d.legendary.slug : undefined, type: "unit", art: d.legendary.art, power: d.legendary.power, health: d.legendary.health, ability: d.legendary.ability, alignment: d.legendary.alignment }}
                        size="md"
                        legendary
                        art={d.art}
                      />
                    ) : (
                      <span className="deck-card deck-card-md">
                        <span className="deck-card-initials" aria-hidden="true">
                          {(d.legendary?.name ?? d.name).slice(0, 2).toUpperCase()}
                        </span>
                      </span>
                    )}
                  </Link>
                  {/* Nome della Leggendaria: stella gialla davanti, stesso colore degli altri testi, link alla scheda carta */}
                  {d.legendary ? (
                    <p className="mt-1 text-center text-[11px] leading-tight text-pale">
                      <span className="legendary-star" aria-hidden="true">
                        ★
                      </span>
                      {d.legendary.href ? (
                        <Link href={d.legendary.href} className="hover:text-mint hover:underline">
                          {d.legendary.name}
                        </Link>
                      ) : (
                        d.legendary.name
                      )}
                      <span className="sr-only"> ({labels.legendary})</span>
                    </p>
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">{tags(d)}</div>
                  <Link href={d.href} className="t-item mt-2 block leading-tight hover:text-mint">
                    {d.name}
                  </Link>
                  {/* chi l'ha pubblicato subito sotto il nome, con foto e link al profilo (20/12/2026) */}
                  <div className="mt-2 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1.5">
                    <span className="flex min-w-0 max-w-full items-center gap-2">
                      <PublisherAvatar src={d.publisherAvatar} name={d.publisher} size={28} />
                      {publisherName(d, "min-w-0 break-words text-sm font-bold leading-tight text-chalk")}
                    </span>
                    {publisherExtras(d)}
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-pale-muted">{d.tagline}</p>
                  <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-pale-muted">
                    {/* Quando è stato costruito e con quale versione del gioco: un mazzo di tre patch fa vale
                        un'altra cosa, e chi legge deve poterlo capire senza aprire la scheda. */}
                    {/* Un mazzo con le carte cambiate dopo la pubblicazione mostra la data dell'aggiornamento, quella
                        dell'ordine "Più recenti" (09/11/2026): la patch accanto si ricava già da lì. */}
                    {d.cardsUpdatedLabel && labels.updatedOn ? (
                      <span>
                        {labels.updatedOn} <time dateTime={d.cardsUpdated}>{d.cardsUpdatedLabel}</time>
                      </span>
                    ) : d.createdLabel ? (
                      <span>
                        {labels.createdOn} <time dateTime={d.created}>{d.createdLabel}</time>
                      </span>
                    ) : null}
                    {d.patchLabel ? (
                      <span className="stat-pill bg-night-3 text-[11px] text-pale">
                        {labels.patch} {d.patchLabel}
                      </span>
                    ) : null}
                    {d.code ? <CopyCode code={d.code} labels={labels} statsSlug={d.statsSlug} /> : null}
                  </p>
                </div>
              </div>
              {/* voto senza aprire il mazzo (20/12/2026): a tutta larghezza, così sul telefono le stelle stanno in riga */}
              {quickVote(d) ? <div className="mt-3">{quickVote(d)}</div> : null}
              <Link href={d.href} className="mt-3 flex flex-wrap gap-1.5 border-t border-sky pt-4">
                {d.cardArt.map((c, i) => (
                  <DeckCardArt key={`${c.name}-${i}`} card={c} size="sm" shared={peekShares.get(c)} />
                ))}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        /* Lista: una riga per mazzo, con tutte le carte in fila. */
        <ul className="flex flex-col gap-2">
          {showInvite ? inviteRow : null}
          {list.map((d, i) => (
            <li key={d.slug} className="card-night flex flex-wrap items-center gap-x-4 gap-y-3 p-3 sm:flex-nowrap">
              <span className="w-6 shrink-0 text-right font-mono text-sm text-chalk-muted">{i + 1}.</span>
              <div className="min-w-0 basis-56 sm:shrink-0">
                <Link href={d.href} className="t-item block truncate text-base leading-tight hover:text-mint">
                  {d.name}
                </Link>
                {/* chi l'ha pubblicato sotto il nome anche qui, con foto e link al profilo (20/12/2026) */}
                <span className="mt-1 flex min-w-0 items-center gap-1.5">
                  <PublisherAvatar src={d.publisherAvatar} name={d.publisher} size={20} />
                  {publisherName(d, "min-w-0 truncate text-sm font-bold text-chalk")}
                </span>
                <span className="mt-1 flex flex-wrap items-center gap-1.5">{tags(d)}</span>
                {quickVote(d) ? <div className="mt-1">{quickVote(d)}</div> : null}
              </div>
              {/* Le tredici carte in fila; a schermo stretto vanno a capo. Niente overflow: taglierebbe
                  l'anteprima che si apre sopra la carta. */}
              <Link href={d.href} className="flex min-w-0 flex-1 flex-wrap gap-1">
                {d.legendary ? <DeckCardArt card={{ name: d.legendary.name, thumb: d.legendary.thumb, image: d.legendary.image, mana: d.legendary.mana }} size="xs" legendary art={d.art} /> : null}
                {d.cardArt.map((c, k) => (
                  <DeckCardArt key={`${c.name}-${k}`} card={c} size="xs" shared={peekShares.get(c)} />
                ))}
              </Link>
              {/* va a capo invece di allargare la riga (a 375 px il nome dell'autore con tag, LIVE e canali non ci sta) */}
              <span className="flex min-w-0 max-w-full flex-wrap items-center gap-x-2 gap-y-1 text-xs text-pale-muted sm:max-w-md sm:shrink-0">
                {publisherExtras(d, "icon")}
                {d.cardsUpdatedLabel && labels.updatedOn ? (
                  <time dateTime={d.cardsUpdated} title={labels.updatedOn}>
                    {d.cardsUpdatedLabel}
                  </time>
                ) : d.createdLabel ? (
                  <time dateTime={d.created}>{d.createdLabel}</time>
                ) : null}
                {d.patchLabel ? <span className="stat-pill bg-night-3 text-[11px] text-pale">{d.patchLabel}</span> : null}
                {d.code ? <CopyCode code={d.code} labels={labels} statsSlug={d.statsSlug} /> : null}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
