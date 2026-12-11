import type { Metadata } from "next";
import Link from "@/components/IntentLink";
import { notFound } from "next/navigation";
import { formatDate, href, locales, siteUrl, type Dictionary, type Locale } from "@/lib/i18n";
import { cleanDescription, defaultOgImage, DESCRIPTION_MAX, pageMeta, pageTitle, resolveLocale, type PageMetaOptions } from "@/lib/page";
import { deckLead, deckShortTail, deckTitle } from "@/lib/cardTitles";
import { archetypeLabels } from "@/lib/data/decks";
import { ArchetypeIcon } from "@/components/ArchetypeIcon";
import { getCard, latestPatch, patchAt, patchLabel, patchOrder } from "@/lib/data/cards";
import { authors } from "@/lib/data/authors";
import { RULES } from "@/lib/deckrules";
import { encodeOmCode } from "@/lib/deckcode";
import { deckGameCode } from "@/lib/deckGameCode";
import { deckData, deckSideData, relatedPool } from "@/lib/community/deckPageData";
import { FavoriteButton } from "@/components/FavoriteButton";
import { favoriteLabels } from "@/lib/favoriteLabels";
import { deckCardsDate, deckCardsDiff, deckCardsUpdated, deckOutdated, deckUpdateHref, type DeckCards, type DeckVersion } from "@/lib/community/deckVersions";
import { deckVersionLabels } from "@/lib/deckVersionLabels";
import { DeckVersions, type VersionCard, type VersionView } from "@/components/DeckVersions";
import { guideSections, type CommunityDeck } from "@/lib/community/types";
import { normalizeBadge } from "@/lib/community/badges";
import { localizedGuide } from "@/lib/community/deckTranslation";
import { communityPageLabels, deckIndexing, dropHreflang, editorialAuthor, fillLabel, relatedDecks } from "@/lib/community/deckQuality";
import { communityPerson, deckArticle } from "@/lib/jsonld/deck";
import { getGuides } from "@/lib/content/guides";
import { authorHandle, authorName } from "@/lib/community/util";
import { deckResources, deckVideos } from "@/lib/videos";
import { DeckResources, DeckVideos } from "@/components/DeckMedia";
import { CardArt, DeckCardGrid } from "@/components/CardChip";
import { UserMarkdown } from "@/components/UserMarkdown";
import { DeckComments } from "@/components/comments/DeckComments";
import { deckCommentLabels } from "@/lib/deckCommentLabels";
import { stripMarkdown } from "@/lib/userMarkdown";
import { CardMentionEdges } from "@/components/CardMentionEdges";
import { StarRating } from "@/components/StarRating";
import { CopyButton } from "@/components/CopyButton";
import { OwnerActions } from "@/components/OwnerActions";
import { Avatar } from "@/components/AccountMenu";
import { AuthorChannels } from "@/components/AuthorChannels";
import { FollowButton } from "@/components/follow/FollowButton";
import { contactEmail, officialLinks } from "@/components/Footer";
import { NewDeckBanner } from "@/components/NewDeckBanner";
import { DeckCharts } from "@/components/DeckCharts";
import { deckStats } from "@/lib/deckstats";
import { JsonLd, breadcrumbs } from "@/components/JsonLd";
import { DeckStreamTools } from "@/components/stream/StreamTools";
import { deckImageAlt, deckOgImage } from "@/lib/stream";
import { streamLabels } from "@/lib/streamLabels";
import { DeckStatsBeacon } from "@/components/DeckStatsBeacon";
import { DeckArtImage } from "@/components/DeckArtImage";
import { deckArtUrl } from "@/lib/community/deckArt";
import { deckArtLabels } from "@/lib/deckArtLabels";
import { supabaseUrl } from "@/lib/supabase/env";
import { ANALYTICS_PUBLIC, DECK_WINRATE_PUBLIC } from "@/lib/community/badges";
import { deckListKey, percent } from "@/lib/tracker/stats";
import { THEORY_DECKS_PATH, builderPathFor, isTheoryDeck, theorySlugsOf } from "@/lib/theoryCraft";
import { theoryCraftLabels } from "@/lib/theoryCraftLabels";
import { AdSlot } from "@/components/ads/AdSlot";
import { adsLabels } from "@/lib/adsLabels";

type Params = Promise<{ locale: string; slug: string }>;

/** Punti di forza in verde e punti deboli in rosso, su sfondo "lavagna" (richiesta di Davdas, 15/09/2026). */
const sectionStyle: Record<string, { box: string; title: string }> = {
  strengths: { box: "border-good bg-good/10", title: "text-good" },
  weaknesses: { box: "border-bad bg-bad/10", title: "text-bad" },
};

/**
 * Pagine generate alla prima richiesta e rigenerate al massimo ogni 12 ore (dal 14/11/2026, piano costi: prima ogni
 * minuto, la route con più ISR Writes). Modifiche, voti, salvataggi e traduzioni le rigenerano subito, in tutte le
 * lingue: le letture passano da `deckPageData.ts`, che spiega perché e cosa resta indietro fino a 12 ore. Il numero è
 * `DECK_PAGE_REVALIDATE` scritto per esteso: Next vuole qui un valore letterale (test in deckPageData.test.ts).
 * generateStaticParams vuoto + dynamicParams: senza di esso Next renderizzerebbe la pagina a ogni richiesta.
 */
export const revalidate = 43200;
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}

/** Nome della Leggendaria del mazzo, anche quando è una carta fuori dal nostro database. */
function legendaryName(deck: CommunityDeck): string | undefined {
  return (deck.legendary ? getCard(deck.legendary)?.name : undefined) ?? deck.custom_cards.find((x) => x.slug === deck.legendary)?.name;
}

/**
 * Descrizione del mazzo nella lingua della pagina. Prima era un taglio grezzo del testo dell'autore: su /en
 * usciva in italiano, spezzata a metà parola e a volte con un trattino di elenco in testa. Qui la costruiamo
 * dai dati del mazzo: dal 25/09/2026 (Ondata 1 SEO/GEO) la prima frase dice Leggendaria, "Origins TCG", nome,
 * autore e archetipo ("Merlin deck for Origins TCG: Spellcast by …, Control archetype.", `deckLead` in
 * src/lib/cardTitles.ts); il riassunto della guida si aggiunge in coda solo quando si legge nella lingua della
 * pagina: scritto così dall'autore o tradotto dal sito (dal 25/09/2026).
 * La usano sia i metadati sia il JSON-LD, così dicono la stessa cosa.
 */
function deckDescription(deck: CommunityDeck, locale: Locale, dict: Dictionary, max: number = DESCRIPTION_MAX): string {
  const lead = deckLead(
    { name: deck.name, legendary: legendaryName(deck), author: authorName(deck.profile), archetype: archetypeLabels[deck.archetype]?.[locale] ?? deck.archetype },
    locale,
  );
  const view = localizedGuide(deck, locale);
  // il riassunto senza i segni della formattazione (22/10/2026): "**Merlin**" diventa "Merlin"
  const own = view.lang === locale ? cleanDescription(stripMarkdown(view.text.summary), max) : "";
  const text = cleanDescription(own ? `${lead} ${own}` : lead, max);
  // Senza il riassunto (guida in un'altra lingua, traduzione non ancora pronta) restano i soli fatti, una
  // novantina di caratteri: troppo pochi per uno snippet. La coda dice che cosa si trova nella pagina, ma solo
  // intera: prima quella del dizionario, poi quella corta, altrimenti niente ("…deck code on…" non dice nulla).
  if (text.length >= 120) return text;
  const tail = [dict.community.metaTail, deckShortTail[locale]].find((t) => text.length + 1 + t.length <= max);
  return tail ? `${text} ${tail}` : text;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const { locale, dict } = await resolveLocale(params);
  const deck = (await deckData(slug))?.deck;
  if (!deck) return {};
  const star = legendaryName(deck);
  // Immagine social: la lista del mazzo disegnata da /api/deck-image (pacchetto STREAM, 26/09/2026: anteprima quando il
  // link è incollato su Discord o X), 1200×630, con la versione dalla data di modifica. Prima era la copertina della
  // Leggendaria, che resta l'immagine dei dati strutturati (`deckArticle` qui sotto).
  const og = deckOgImage(deck.slug, deck.updated_at, locale);
  const art: PageMetaOptions = {
    imageSize: { width: og.width, height: og.height },
    imageAlt: deckImageAlt(streamLabels[locale].image, { deck: deck.name, legendary: star, author: authorName(deck.profile) }),
  };
  // hreflang solo verso le lingue in cui la guida si legge davvero (originale + traduzioni aggiornate); la versione
  // in una lingua non ancora tradotta resta navigabile ma non si indicizza: sarebbe una pagina nella lingua sbagliata.
  // Dal 25/09/2026 (Ondata 2, RIV-08 e DECKS-02) conta anche la soglia di parole della guida (`indexableLocales` in
  // deckQuality.ts): sotto soglia nessuna lingua si indicizza, lo stesso criterio di sitemap e ItemList di /decks.
  const indexing = deckIndexing(deck, locales, locale);
  // Title con il nome del mazzo in testa ("Spellcast, Merlin deck", "Spellcast, mazzo di Merlin", "Spellcast, mazo de
  // Merlin"), poi il solo nome, poi il nome accorciato: regole e motivo in `deckTitle` (cardTitles.ts). Un nome che dice
  // già "deck"/"mazzo"/"mazo" non ripete la parola ("Spellcast Deck with Merlin"). Il kicker visibile resta nella pagina.
  const meta = pageMeta(locale, `/decks/community/${deck.slug}`, deckTitle(deck.name, star, locale), deckDescription(deck, locale, dict), og.url, {
    ...art,
    languages: indexing.languages,
    noindex: indexing.noindex,
  });
  // Mazzo sotto la soglia: noindex in tutte le lingue e fuori da hreflang. `pageMeta` con un elenco di lingue vuoto le
  // dichiarerebbe tutte (`alternatesFor`), quindi resta la sola canonical, che punta alla pagina stessa (`deckIndexing`
  // e `dropHreflang` in deckQuality.ts, con test).
  return indexing.hreflang ? meta : dropHreflang(meta);
}

export default async function CommunityDeckPage({ params }: { params: Params }) {
  const { slug } = await params;
  const { locale, dict: d } = await resolveLocale(params);
  const c = d.community;
  const data = await deckData(slug);
  if (!data) notFound();
  const deck = data.deck;

  const legendary = deck.legendary ? getCard(deck.legendary) : undefined;
  const customLegendary = !legendary ? deck.custom_cards.find((x) => x.slug === deck.legendary) : undefined;
  // artwork della Leggendaria caricato da un Creator o dallo Staff (29/09/2026): solo se chi ha pubblicato ha ancora il ruolo
  const artUrl = deckArtUrl(deck, supabaseUrl);
  const knownCards = deck.cards.filter((s) => getCard(s));
  const customCards = deck.cards.filter((s) => !getCard(s)).map((s) => deck.custom_cards.find((x) => x.slug === s)?.name ?? s);
  // fino a tre video (YouTube, Twitch) e le risorse dell'autore; il vecchio video_url vale come primo video (videos.ts)
  const videos = deckVideos(deck);
  const path = href(locale, `/decks/community/${deck.slug}`);
  const pageUrl = `${siteUrl}${path}`;
  const author = authorName(deck.profile);
  /** versione del gioco in vigore quando il mazzo è stato creato (dal calendario delle patch, non dichiarata) */
  // Dal 30/09/2026 (pacchetto VERSIONI) la patch è quella dell'ultimo cambio di carte, non della pubblicazione.
  const deckPatch = patchAt(deckCardsDate(deck));
  // ultimo cambio di carte dopo la pubblicazione (09/11/2026): "Aggiornato il …" nel kicker
  const cardsUpdated = deckCardsUpdated(deck);
  const handle = authorHandle(deck.profile);
  const L = communityPageLabels[locale];
  // Tutti i mazzi pubblicati, ridotti a quello che serve qui, in una voce della cache condivisa da tutte le schede (12 ore,
  // `relatedPool` in deckPageData.ts) invece di una query per scheda. Accanto, il win rate del mazzo nelle
  // partite registrate con OriginsMeta Tracker quando qualcuno gioca le sue stesse 13 carte (30/09/2026; tolto dal 02
  // al 10/10/2026, quando la patch 0.7 aveva tolto i replay): null sotto la soglia, prima della migrazione o con un
  // errore (il riquadro è facoltativo). Dall'11/10/2026 per tutti anche con Analytics in prova (`DECK_WINRATE_PUBLIC`, Pierluigi:
  // "voglio che i deck del sito acquisiscano il win rate"), dalla prima partita e solo con la lista identica; i link verso
  // le pagine ancora in prova solo con ANALYTICS_PUBLIC.
  // Mazzo theory craft (29/10/2026): usa carte che oggi non sono nel gioco, quindi niente win rate e niente codice del gioco,
  // briciole verso /theory-craft/decks e "altri mazzi" fra i theory craft.
  const theory = isTheoryDeck(deck);
  const TL = theoryCraftLabels[locale];
  const [published, side] = await Promise.all([relatedPool(), deckSideData()]);
  const listKey = DECK_WINRATE_PUBLIC && !theory ? deckListKey({ legendary: deck.legendary, cards: deck.cards }, (s) => getCard(s)?.key) : null;
  const winrateList = listKey && side.winrates ? side.winrates.lists[listKey] : undefined;
  const winrate = winrateList && side.winrates ? { ...winrateList, patch: side.winrates.patch } : null;
  // Altri mazzi con la stessa Leggendaria, poi altri mazzi (DECKS-11, 25/09/2026): prima erano gli 8 più recenti, e i
  // link seguivano la data invece dell'argomento. Scelta deterministica in `relatedDecks` (deckQuality.ts): i vicini in
  // ordine di pubblicazione, così ogni mazzo riceve link, e prima i mazzi che si indicizzano. Theory craft con theory
  // craft, gli altri con gli altri (`theory` è calcolato con `isTheoryDeck`, come faceva `splitTheory`).
  const related = relatedDecks(
    deck,
    published.filter((x) => x.theory === theory),
  );
  // L'autore editoriale dietro l'account, se authors.ts lo dichiara (nome utente o mazzi: Davdas è luigidavdasragoni).
  const editorial = editorialAuthor(
    authors,
    [deck.slug, ...published.filter((x) => x.owner === deck.owner).map((x) => x.slug)],
    deck.profile?.username,
  );
  // Il builder si apre già caricato dal link (`#OM1.…`, formato interno che l'utente non vede più): se il codice
  // salvato manca lo si ricava dal mazzo, così il tasto c'è sempre.
  const builderHref = `${href(locale, builderPathFor(deck))}#${deck.code_om ?? encodeOmCode({ name: deck.name, legendary: deck.legendary, cards: deck.cards, customCards: deck.custom_cards })}`;
  // Codice del gioco (OTCG2…), l'unico da copiare (note del 22/09/2026): null se una carta non ha l'ID ufficiale.
  const gameCode = await deckGameCode(deck);
  // Versioni delle carte (pacchetto VERSIONI, 30/09/2026): quella in vigore più le precedenti, dalla più recente.
  const VL = deckVersionLabels[locale].deck;
  const version = typeof deck.version === "number" ? deck.version : null;
  const oldVersions = data.versions;
  const versionViews = versionsView(deck, oldVersions, locale);
  // "Salva" (blocco PREFERITI E TENDENZA, 30/09/2026): quante persone l'hanno salvato; null senza la migrazione (niente tasto)
  const favoriteCount = side.favorites ? (side.favorites[deck.id] ?? 0) : null;
  // tasto "Aggiorna alla versione …" per il proprietario, quando il mazzo è fermo a una patch di prima (solo con la migrazione)
  const ownerUpdate =
    version && deckOutdated(deckPatch, patchOrder)
      ? {
          href: deckUpdateHref(locale, deck.slug, deck.code_om ?? encodeOmCode({ name: deck.name, legendary: deck.legendary, cards: deck.cards, customCards: deck.custom_cards })),
          label: fillLabel(deckVersionLabels[locale].edit.updateTo, { patch: patchLabel(latestPatch, locale) }),
        }
      : undefined;
  // La guida nella lingua della pagina: la traduzione del sito quando è aggiornata, altrimenti l'originale.
  const view = localizedGuide(deck, locale);
  const sections = guideSections.filter((k) => view.text[k]);
  // `langNames` e `langFrom` dei dizionari non hanno ancora tutte le lingue del sito (il francese dal 07/10/2026): il
  // codice della lingua fa da ripiego, come già faceva, e il tipo lo dice
  const langNames: Partial<Record<Locale, string>> = c.langNames;
  const langFrom: Partial<Record<Locale, string>> = c.langFrom;
  const langName = langNames[deck.guide.lang] ?? deck.guide.lang;
  // Guide editoriali che trattano questo mazzo (tags.communityDecks in src/lib/content/guides.ts)
  const guides = getGuides(locale).filter((g) => g.tags?.communityDecks?.some((x) => x.slug === deck.slug));

  // Dati strutturati costruiti in src/lib/jsonld/deck.ts (25/09/2026, DECKS-08, DECKS-10, GEO-14): l'autore è la stessa
  // Person del suo profilo /u (un `@id` per tutte le lingue; per un autore editoriale quello della sua pagina autore),
  // la headline è il title della SERP, la Leggendaria e le carte rimandano alle entità delle loro schede. Il voto non si
  // dichiara più come AggregateRating: il perché è nel commento di `deckArticle`.
  const article = deckArticle({
    locale,
    pageUrl,
    headline: pageTitle(deckTitle(deck.name, legendaryName(deck), locale)),
    description: deckDescription(deck, locale, d, 200),
    published: deck.created_at,
    modified: deck.updated_at,
    // `image` è obbligatoria per i rich result: la copertina della Leggendaria, altrimenti l'immagine social del sito.
    image: legendary?.cover ? `${siteUrl}${legendary.cover}` : `${siteUrl}${defaultOgImage}`,
    author: communityPerson({ locale, username: deck.profile?.username, name: author, editorial }),
    legendary: legendary ? { slug: legendary.slug, key: legendary.key, name: legendary.name } : undefined,
    cards: knownCards.flatMap((s) => {
      const card = getCard(s);
      return card ? [{ slug: card.slug, key: card.key, name: card.name }] : [];
    }),
  });
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <JsonLd
        data={[
          article,
          breadcrumbs([
            { name: "OriginsMeta", path: href(locale) },
            { name: theory ? TL.decks.title : d.decks.title, path: href(locale, theory ? THEORY_DECKS_PATH : "/decks") },
            { name: deck.name, path },
          ]),
        ]}
      />
      <p className="text-sm">
        <Link href={href(locale, theory ? THEORY_DECKS_PATH : "/decks")} className="text-chalk-muted hover:text-chalk">
          ← {d.common.backTo} {theory ? TL.decks.title : d.decks.title}
        </Link>
      </p>

      {/* Subito dopo la pubblicazione (?new=1, solo per il proprietario): link da copiare e tasto Discord */}
      <NewDeckBanner
        ownerId={deck.owner}
        url={pageUrl}
        discordHref={officialLinks.discord}
        labels={{ title: c.newDeckTitle, text: c.newDeckText, copyLink: c.copyLink, copied: c.copied, discord: d.common.discord, close: c.newDeckClose }}
      />

      <article className="card-night mt-6 p-6 sm:p-8">
        <div className="flex flex-wrap items-start gap-5">
          {artUrl ? (
            /* l'artwork del creator al posto dell'illustrazione ufficiale, con la didascalia: la carta ufficiale resta nella
               sua scheda, a cui porta il riquadro, e nel tag ★ qui sotto */
            <figure className="w-[120px] shrink-0">
              {legendary ? (
                <Link href={href(locale, `/cards/${legendary.slug}`)} className="block" title={legendary.name}>
                  <DeckArtImage src={artUrl} alt={fillLabel(deckArtLabels[locale].deck.alt, { legendary: legendary.name, author })} mana={legendary.mana} eager className="!h-[168px] !w-[120px] text-2xl" />
                </Link>
              ) : (
                <DeckArtImage src={artUrl} alt={fillLabel(deckArtLabels[locale].deck.alt, { legendary: customLegendary?.name ?? deck.name, author })} eager className="!h-[168px] !w-[120px] text-2xl" />
              )}
              <figcaption className="mt-1 text-center text-[10px] font-semibold uppercase tracking-wider text-pale-muted">{deckArtLabels[locale].deck.caption}</figcaption>
            </figure>
          ) : legendary ? (
            <Link href={href(locale, `/cards/${legendary.slug}`)} className="shrink-0" title={legendary.name}>
              <CardArt card={legendary} full className="!h-[168px] !w-[120px] text-2xl" />
            </Link>
          ) : null}
          <div className="min-w-0 flex-1 basis-64">
            {/* Quando è nato il mazzo e con quale versione del gioco (Pierluigi, 23/09/2026): la versione non la
                dichiara l'autore, si ricava dalla data con `patchAt`, cioè dal calendario delle patch ufficiali.
                L'aggiornamento resta accanto, perché un mazzo ritoccato dopo una patch non è più quello di prima. Dal
                09/11/2026 (Pierluigi: "conta come aggiornamento solo un cambio delle carte") è la data dell'ultimo
                cambio di carte, la stessa dell'ordine "Più recenti" di /decks: guida, nome e video non la spostano
                (`updated_at` resta la dateModified dei dati strutturati). */}
            <p className="kicker text-mint">
              {c.kicker} · {d.common.createdOn} {formatDate(locale, deck.created_at.slice(0, 10))}
              {deckPatch ? ` · ${d.common.patch} ${patchLabel(deckPatch, locale)}` : ""}
              {version && version > 1 ? ` · ${fillLabel(VL.version, { n: String(version) })}` : ""}
              {cardsUpdated && cardsUpdated.slice(0, 10) !== deck.created_at.slice(0, 10) ? ` · ${d.common.updated} ${formatDate(locale, cardsUpdated.slice(0, 10))}` : ""}
            </p>
            <h1 className="t-page mt-2 leading-tight">{deck.name}</h1>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-pale-muted">
              <Avatar profile={deck.profile} name={author} size={32} />
              <span>
                {c.by}{" "}
                {/* il nome porta alla pagina pubblica dell'autore: i suoi mazzi e le sue tier list (23/09/2026) */}
                {deck.profile?.username ? (
                  <Link href={href(locale, `/u/${deck.profile.username}`)} className="font-bold text-pale hover:text-mint hover:underline">
                    {author}
                  </Link>
                ) : (
                  <strong className="text-pale">{author}</strong>
                )}
                {handle ? <span className="font-mono text-xs"> {handle}</span> : null}
              </span>
              {/* ruolo, badge LIVE e canali principali accanto al nome (pacchetto CREATOR, 26/09/2026; ruoli del 27/09) */}
              <AuthorChannels
                ownerId={deck.owner}
                username={deck.profile?.username}
                name={author}
                badge={deck.profile?.badge}
                badgeLabel={c.badges[normalizeBadge(deck.profile?.badge)]}
                locale={locale}
              />
              {/* "Segui" accanto al nome (pacchetto SEGUI, 27/09/2026): solo i ruoli con vetrina, caricato nel browser */}
              <span data-follow-author className="contents">
                <FollowButton profileId={deck.owner} name={author} badge={deck.profile?.badge} locale={locale} placement="deck_page" compact />
              </span>
            </p>
            {/* Il codice del gioco in vista, grande, subito sotto l'autore (Pierluigi, 21/10/2026): è il gesto più
                frequente della scheda. Il tasto in fondo accanto al builder resta; questo si misura con placement
                deck_header e conta lo stesso nelle copie del mazzo (statKindForEvent). */}
            {gameCode.code ? (
              <CopyButton
                text={gameCode.code}
                label={c.copyGameCode}
                copied={c.copied}
                className="btn btn-primary mt-4 px-7 py-3 !text-base"
                event={{ name: "game_code_copy", params: { placement: "deck_header" } }}
              />
            ) : null}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {/* il ruolo sta accanto al nome, in AuthorChannels (pacchetto CREATOR) */}
          {/* pastiglie a fondo pieno con testo ink scuro (prima menta scuro con testo chiaro, 2,3:1) */}
          {deck.profile?.badge === "staff" ? null : <span className="stat-pill bg-mint text-[11px] font-semibold uppercase text-ink">{d.common.community}</span>}
          {theory ? (
            <Link href={href(locale, THEORY_DECKS_PATH)} className="theory-pill self-center !text-[11px] hover:underline">
              {TL.deck.pill}
            </Link>
          ) : null}
          <span className="stat-pill inline-flex items-center gap-1 bg-sky text-ink">
            <ArchetypeIcon id={deck.archetype} size="xs" />
            {d.common.archetype}: {archetypeLabels[deck.archetype]?.[locale] ?? deck.archetype}
          </span>
          {deck.deck_types.map((t) => (
            <span key={t} className="stat-pill bg-night-3 text-pale">
              {c.deckTypes[t as keyof typeof c.deckTypes] ?? t}
            </span>
          ))}
          {/* Tag della Leggendaria: porta alla scheda della carta quando è nel nostro database */}
          {legendary ? (
            <Link href={href(locale, `/cards/${legendary.slug}`)} className="stat-pill bg-gold text-ink hover:underline">
              ★ {legendary.name}
            </Link>
          ) : customLegendary ? (
            <span className="stat-pill bg-gold text-ink">★ {customLegendary.name}</span>
          ) : null}
          {/* lingua dell'autore, e quella della traduzione quando la pagina ne mostra una */}
          <span className="stat-pill bg-night-3 text-pale font-mono">
            {view.translated ? `${deck.guide.lang.toUpperCase()} → ${locale.toUpperCase()}` : deck.guide.lang.toUpperCase()}
          </span>
        </div>

        {theory ? (
          <div className="mt-6 rounded-lg border-2 border-crimson-soft/70 bg-night-3 p-3 text-sm text-pale" role="note">
            <p className="kicker text-crimson-soft">{TL.deck.noticeTitle}</p>
            <p className="mt-1">
              {(() => {
                const [before, after = ""] = TL.deck.noticeText.split("{cards}");
                const slugs = theorySlugsOf(deck);
                return (
                  <>
                    {before}
                    {slugs.map((slug, i) => (
                      <span key={slug}>
                        {i ? ", " : ""}
                        <Link href={href(locale, `/cards/${slug}`)} className="link-mint font-bold">
                          {getCard(slug)?.name ?? slug}
                        </Link>
                      </span>
                    ))}
                    {after}
                  </>
                );
              })()}
            </p>
          </div>
        ) : null}

        {/* La guida di OriginsMeta a questo mazzo, in alto e ben visibile (MQ-13 e DECKS-11, 25/09/2026): la guida porta
            già alla scheda con il tasto principale, e la scheda prima la citava solo in fondo, dopo l'articolo. Le due
            pagine si dividono le ricerche: la scheda il nome del mazzo, la guida "{Leggendaria} deck guide". */}
        {guides.length ? (
          <div className="mt-6 rounded-lg border-2 border-mint bg-mint/10 p-3 text-sm">
            <p className="kicker text-mint">{L.guideCallout}</p>
            <ul className="mt-1 space-y-1">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={href(locale, `/guides/${g.slug}`)} className="font-semibold text-pale underline-offset-2 hover:text-mint hover:underline">
                    {g.title} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Testi della guida: i nomi ufficiali delle carte diventano link con anteprima (richiesta di Davdas) e dal
            22/10/2026 si leggono grassetto, corsivo, elenchi e citazioni (UserMarkdown, src/lib/userMarkdown.ts).
            Dal 25/09/2026 il sito traduce le guide (deckTranslation.ts): la pagina mostra la traduzione nella sua lingua,
            dice che è automatica e porta all'originale, che sta nella versione della pagina nella lingua dell'autore.
            L'originale non si incorpora qui (nemmeno chiuso in un <details>): Google chiede una sola lingua per pagina
            e di evitare le traduzioni affiancate (Search Central, "Managing multi-regional and multilingual sites"). */}
        {view.translated ? (
          <p className="mt-6 rounded-lg border-2 border-sky bg-sky/10 p-3 text-xs text-pale">
            {c.translatedNote.replace("{from}", langFrom[deck.guide.lang] ?? deck.guide.lang)}{" "}
            <Link
              href={href(deck.guide.lang, `/decks/community/${deck.slug}`)}
              hrefLang={deck.guide.lang}
              className="font-semibold text-mint underline-offset-2 hover:underline"
              data-om-event="deck_original_open"
              data-om-guide-lang={deck.guide.lang}
            >
              {c.originalText.replace("{lang}", langName)} →
            </Link>
          </p>
        ) : deck.guide.lang !== locale ? (
          /* guida nella lingua dell'autore: la traduzione automatica non è ancora arrivata (la pagina intanto è noindex) */
          <p className="mt-6 rounded-lg border-2 border-gold bg-gold/10 p-3 text-xs text-pale">{c.guideLangNote.replace("{lang}", langName)}</p>
        ) : null}
        <div className="mt-6 rounded-xl border-2 border-sky bg-night-2/80 p-5">
          <p className="kicker text-mint">{c.summary}</p>
          {/* lang: la lingua del testo mostrato (quella della pagina se tradotto, dell'autore se la traduzione manca) */}
          <UserMarkdown text={view.text.summary} locale={locale} dict={d} lang={view.lang} className="mt-2 text-lg text-pale" />
        </div>

        <div className="mt-6">
          <StarRating
            deckId={deck.id}
            ownerId={deck.owner}
            avg={deck.rating?.avg ?? 0}
            votes={deck.rating?.votes ?? 0}
            path={path}
            version={version}
            loginHref={`${href(locale, "/login")}?next=${encodeURIComponent(path)}`}
            labels={{
              rating: c.rating,
              votes: c.votes,
              vote: c.vote,
              noVotes: c.noVotes,
              yourVote: c.yourVote,
              rate: c.rate,
              loginToVote: c.loginToVote,
              ownDeck: c.ownDeck,
              voted: c.voted,
              voteError: c.voteError,
            }}
          />
        </div>

        <div className="mt-3">
          <FavoriteButton
            deckId={deck.id}
            slug={deck.slug}
            count={favoriteCount}
            loginHref={`${href(locale, "/login")}?next=${encodeURIComponent(path)}`}
            labels={favoriteLabels[locale]}
          />
        </div>

        {/* Win rate nelle partite registrate con OriginsMeta Tracker (30/09/2026, Pierluigi "fai 1 e 2"; riaperto il
            10/10/2026): solo quando la lista esatta del mazzo (le 13 carte) supera la soglia di stats.ts; "prime stime" sotto
            le 100 partite. Altrimenti niente riquadro. Accanto ai win rate, l'app per registrare le proprie partite. */}
        {winrate ? (
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border-2 border-sky bg-night-2/80 p-3 text-sm">
            <div className="min-w-0 flex-1 basis-56">
              <p className="kicker text-mint">{d.tier.winrate.deckBox.title}</p>
              <p className="mt-1 text-pale">
                <span className="font-mono text-lg font-bold text-chalk">{percent(winrate.wins, winrate.games)}%</span>{" "}
                {d.tier.winrate.deckBox.text
                  .replace("{rate}", "")
                  .replace("{games}", winrate.games === 1 ? d.tier.winrate.gamesOne : d.tier.winrate.games.replace("{n}", String(winrate.games)))
                  .replace("{patch}", patchLabel(winrate.patch, locale))
                  .trim()}
              </p>
            </div>
            {ANALYTICS_PUBLIC ? (
            <p className="flex flex-col gap-1 text-xs">
              <Link href={`${href(locale, "/analytics")}#decks`} prefetch={false} className="link-mint font-bold">
                {d.tier.winrate.deckBox.link} →
              </Link>
              <Link href={href(locale, "/tracker")} prefetch={false} className="link-mint">
                {d.tier.winrate.deckBox.app} →
              </Link>
            </p>
            ) : null}
          </div>
        ) : null}

        <OwnerActions
          deckId={deck.id}
          ownerId={deck.owner}
          status={deck.status}
          locale={locale}
          editHref={`${path}/edit`}
          update={ownerUpdate}
          labels={{ edit: c.edit, hide: c.hide, unhide: c.unhide, delete: c.delete, confirmDelete: c.confirmDelete }}
        />

        {/* Video a clic (pacchetto VIDEO, 26/09/2026): prima del clic nessuna richiesta a YouTube o Twitch; l'anteprima
            è la miniatura di YouTube servita dal sito o un riquadro neutro. Niente VideoObject: senza la data di
            caricamento non si dichiara. */}
        <DeckVideos videos={videos} deckName={deck.name} locale={locale} />

        {/* Carte intere che si girano al passaggio del mouse, come nel database /cards (FlipCard, richiesta di
            Pierluigi del 22/09/2026): la Leggendaria per prima, poi le 12 carte per costo, con il mana sempre in vista. */}
        <h2 className="t-section mt-8">{d.common.legendary}</h2>
        {legendary ? (
          <div className="mt-3">
            <DeckCardGrid slugs={[legendary.slug]} locale={locale} />
          </div>
        ) : (
          <p className="mt-2 text-sm text-pale">
            <span className="legendary-star" aria-hidden="true">
              ★
            </span>
            {customLegendary?.name ?? deck.legendary} *<span className="sr-only"> ({d.common.legendary})</span>
          </p>
        )}

        <h2 className="t-section mt-8">
          {d.builder.slots} <span className="font-mono text-sm font-normal text-pale-muted">{RULES.distinctCards} × {RULES.copiesPerCard}</span>
        </h2>
        {knownCards.length ? (
          <div className="mt-3">
            {/* niente "×2" sulle carte (riunione del 23/09/2026): in un mazzo le carte base sono sempre due */}
            <DeckCardGrid slugs={knownCards} locale={locale} />
          </div>
        ) : null}
        {customCards.length ? (
          <div className="mt-3">
            <p className="kicker text-pale-muted">{c.customCards}</p>
            <ul className="mt-1 flex flex-wrap gap-2 text-sm text-pale">
              {customCards.map((n) => (
                <li key={n} className="stat-pill border border-dashed border-sky">
                  {RULES.copiesPerCard}× {n} *
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {versionViews.length > 1 ? <DeckVersions title={VL.title} hint={VL.hint} currentTag={VL.current} versions={versionViews} /> : null}

        <DeckCharts stats={deckStats({ legendary: deck.legendary, cards: deck.cards }, locale)} labels={d.stats} />

        {/* Due tasti soli (note del 22/09/2026): il builder e il codice del gioco, quello che si incolla in Origins.
            Il codice OriginsMeta e "Copia link" non ci sono più. Senza gli ID ufficiali di tutte le carte, al posto
            del secondo tasto c'è una frase (un tasto disabilitato non riceve il focus e da tastiera non si trova). */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {/* misura (src/lib/analytics.ts): gli attributi data-om-* li legge l'ascoltatore dei clic, anche qui nel componente server */}
          <Link href={builderHref} className="btn btn-ink text-xs" data-om-event="deck_open_builder" data-om-placement="deck_page">
            {c.openInBuilder}
          </Link>
          {gameCode.code ? (
            <CopyButton
              text={gameCode.code}
              label={c.copyGameCode}
              copied={c.copied}
              className="btn btn-ink text-xs"
              event={{ name: "game_code_copy", params: { placement: "deck_page" } }}
            />
          ) : (
            <p className="text-xs text-pale-muted">{theory ? TL.deck.gameCode : c.gameCodeMissing}</p>
          )}
        </div>
        {/* Per le dirette (pacchetto STREAM): link breve, comando di chat, overlay per OBS e immagine del mazzo */}
        <DeckStreamTools slug={deck.slug} ownerId={deck.owner} updatedAt={deck.updated_at} locale={locale} site={siteUrl} labels={streamLabels[locale].tools} />

        <AdSlot slot="deck" label={adsLabels[locale].label} className="-mx-6 sm:mx-0" />

        {sections.length ? (
          <>
            <h2 className="t-section mt-10">{c.guide}</h2>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              {sections.map((k) => (
                <section key={k} className={`rounded-lg border-2 p-4 ${sectionStyle[k]?.box ?? "border-sky bg-night-2/70"} ${k === "matchups" || k === "notes" ? "md:col-span-2" : ""}`}>
                  <h3 className={`kicker ${sectionStyle[k]?.title ?? "text-mint"}`}>{c[k]}</h3>
                  <UserMarkdown text={view.text[k] ?? ""} locale={locale} dict={d} lang={view.lang} className="mt-2 text-sm text-pale" />
                </section>
              ))}
            </div>
          </>
        ) : null}
        {/* Risorse dell'autore (più un vecchio link video non riconosciuto, se su un host ammesso): link strutturati,
            mai nel testo della guida (che il sito traduce) */}
        <DeckResources links={deckResources(deck, d.common.video)} locale={locale} />
        <CardMentionEdges />
        {/* statistiche per l'autore (pacchetto STATS): visite, copie del codice, clic e video, solo nel browser */}
        <DeckStatsBeacon slug={deck.slug} />
      </article>

      {/* Commenti (22/10/2026, Pierluigi: "possiamo fare in modo che i mazzi si possano commentare"): li carica il browser
          quando la sezione si avvicina, quindi non entrano nell'HTML della pagina ISR (che resta in una lingua sola) */}
      <DeckComments
        target={{ kind: "deck", id: deck.id }}
        ownerId={deck.owner}
        locale={locale}
        loginHref={`${href(locale, "/login")}?next=${encodeURIComponent(`${path}#comments`)}`}
        placement="deck_page"
        labels={deckCommentLabels[locale]}
        badgeLabels={c.badges}
      />

      {guides.length ? (
        <section className="mt-10">
          <h2 className="t-section">{d.common.relatedGuides}</h2>
          <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link href={href(locale, `/guides/${g.slug}`)} className="card-night card-night-hover block p-5">
                  <p className="kicker text-pale-muted">{d.guides.categories[g.category]}</p>
                  <h3 className="t-item mt-1">{g.title}</h3>
                  <p className="mt-1 text-sm text-pale-muted">{g.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Altri mazzi: prima quelli con la stessa Leggendaria, poi gli altri (DECKS-11). Il titolo del secondo blocco resta
          "Altri mazzi di Origins" quando il primo non c'è. Il nome della Leggendaria può essere testo dell'autore (una
          carta scritta a mano): `fillLabel` non interpreta i `$` di `replace`. */}
      {[
        { key: "same", title: fillLabel(L.sameLegendary, { legendary: legendaryName(deck) ?? deck.legendary ?? "" }), list: related.sameLegendary },
        { key: "others", title: related.sameLegendary.length ? L.moreAfter : c.others, list: related.others },
      ].map((block) =>
        block.list.length ? (
          <section key={block.key} className="mt-10">
            <h2 className="t-section">{block.title}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {block.list.map((x) => (
                <li key={x.slug}>
                  <Link href={href(locale, `/decks/community/${x.slug}`)} className="btn btn-ghost text-xs">
                    {x.name}
                    <span className="font-mono font-normal text-chalk-muted">
                      {x.rating?.votes ? ` ★ ${x.rating.avg.toFixed(1)}` : ""} · {x.author}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null,
      )}

      {/* La segnalazione resta, ma in fondo e in piccolo: non è un'azione da mettere accanto ai due tasti del mazzo */}
      <p className="mt-12 text-right text-xs text-pale-muted">
        <a className="underline underline-offset-2 hover:text-pale" href={`mailto:${contactEmail}?subject=${encodeURIComponent(`Report deck ${deck.slug}`)}&body=${encodeURIComponent(pageUrl)}`}>
          {c.report}
        </a>
      </p>
    </div>
  );
}

/**
 * Le versioni del mazzo pronte per il selettore (pacchetto VERSIONI, 30/09/2026): la versione in vigore e quelle di prima,
 * dalla più recente, con periodo, patch (dalla data delle carte, come la scheda), voti e cambi rispetto alla precedente.
 * Una sola versione: niente selettore.
 */
function versionsView(deck: CommunityDeck, old: readonly DeckVersion[], locale: Locale): VersionView[] {
  if (!old.length || typeof deck.version !== "number") return [];
  const L = deckVersionLabels[locale].deck;
  const customs = [...deck.custom_cards, ...old.flatMap((v) => v.custom_cards ?? [])] as { slug: string; name?: string }[];
  const toCard = (s: string): VersionCard => {
    const card = getCard(s);
    return card ? { name: card.name, href: href(locale, `/cards/${card.slug}`) } : { name: customs.find((x) => x.slug === s)?.name ?? s };
  };
  const day = (iso: string) => formatDate(locale, iso.slice(0, 10));
  const rating = (r: { avg: number; votes: number } | undefined) =>
    !r?.votes ? L.noVotes : fillLabel(r.votes === 1 ? L.oneVote : L.votes, { avg: r.avg.toFixed(1), n: String(r.votes) });
  type Step = DeckCards & { n: number; current: boolean; start: string; end: string | null; code: string; rating?: { avg: number; votes: number } };
  const steps: Step[] = [
    {
      n: deck.version,
      current: true,
      legendary: deck.legendary,
      cards: deck.cards,
      custom_cards: deck.custom_cards,
      start: deckCardsDate(deck),
      end: null,
      code: deck.code_om ?? encodeOmCode({ name: deck.name, legendary: deck.legendary, cards: deck.cards, customCards: deck.custom_cards }),
      rating: deck.rating,
    },
    ...old.map((v) => ({
      n: v.version,
      current: false,
      legendary: v.legendary,
      cards: v.cards,
      custom_cards: v.custom_cards,
      start: v.started_at,
      end: v.ended_at,
      code: v.code_om ?? encodeOmCode({ name: deck.name, legendary: v.legendary, cards: v.cards, customCards: (v.custom_cards ?? []) as CommunityDeck["custom_cards"] }),
      rating: v.rating,
    })),
  ];
  return steps.map((x, i) => {
    const prev = steps[i + 1];
    const patch = patchAt(x.start);
    const diff = prev ? deckCardsDiff(prev, x) : null;
    return {
      n: x.n,
      current: x.current,
      label: patch ? fillLabel(L.option, { n: String(x.n), patch: patchLabel(patch, locale) }) : fillLabel(L.optionNoPatch, { n: String(x.n) }),
      when: x.end ? fillLabel(L.range, { from: day(x.start), to: day(x.end) }) : fillLabel(L.since, { date: day(x.start) }),
      rating: rating(x.rating),
      legendary: x.legendary ? toCard(x.legendary) : null,
      cards: x.cards.map(toCard),
      changes:
        diff && prev
          ? {
              title: fillLabel(L.changes, { n: String(prev.n) }),
              legendary: diff.legendary ? `★ ${diff.legendary.from ? toCard(diff.legendary.from).name : "—"} → ${diff.legendary.to ? toCard(diff.legendary.to).name : "—"}` : null,
              added: diff.added.map(toCard),
              removed: diff.removed.map(toCard),
            }
          : null,
      builderHref: `${href(locale, "/deck-builder")}#${x.code}`,
      builderLabel: fillLabel(L.openInBuilder, { n: String(x.n) }),
    };
  });
}
