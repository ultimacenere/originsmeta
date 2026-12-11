"use client";

import { useMemo, useRef, useState } from "react";
import Link from "@/components/IntentLink";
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
import { compareSaved, compareTrending, recentAt } from "@/lib/community/favorites";
import { withListAds } from "./ads/listAds";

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
  /** la scritta "Pubblicità" sopra gli annunci fra i mazzi */
  ad: string;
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

export function DeckExplorer({ decks, labels, invite }: { decks: ExplorerDeck[]; labels: Labels; invite?: ExplorerInvite }) {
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
  }, [decks, legendary, archetype, role, publisher, patch, card, sort]);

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
      {d.rating && d.rating.votes > 0 ? (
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
        <ul className="grid grid-flow-dense grid-cols-1 gap-4 xl:grid-cols-2">
          {showInvite ? inviteBlock : null}
          {withListAds(
list.map((d) => (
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
                  <p className="mt-1 line-clamp-2 text-sm text-pale-muted">{d.tagline}</p>
                  <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-pale-muted">
                    <span>
                      {labels.publishedBy}: <strong className="text-pale">{d.publisher}</strong>
                    </span>
                    {publisherExtras(d)}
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
              <Link href={d.href} className="mt-4 flex flex-wrap gap-1.5 border-t border-sky pt-4">
                {d.cardArt.map((c, i) => (
                  <DeckCardArt key={`${c.name}-${i}`} card={c} size="sm" shared={peekShares.get(c)} />
                ))}
              </Link>
            </li>
          )),
  { label: labels.ad, first: 6, every: 10 },
)}
        </ul>
      ) : (
        /* Lista: una riga per mazzo, con tutte le carte in fila. */
        <ul className="flex flex-col gap-2">
          {showInvite ? inviteRow : null}
          {withListAds(
list.map((d, i) => (
            <li key={d.slug} className="card-night flex flex-wrap items-center gap-x-4 gap-y-3 p-3 sm:flex-nowrap">
              <span className="w-6 shrink-0 text-right font-mono text-sm text-chalk-muted">{i + 1}.</span>
              <span className="min-w-0 basis-56 sm:shrink-0">
                <Link href={d.href} className="t-item block truncate text-base leading-tight hover:text-mint">
                  {d.name}
                </Link>
                <span className="mt-1 flex flex-wrap items-center gap-1.5">{tags(d)}</span>
              </span>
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
                <span className="truncate">{d.publisher}</span>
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
          )),
  { label: labels.ad, first: 10, every: 15 },
)}
        </ul>
      )}
    </div>
  );
}
