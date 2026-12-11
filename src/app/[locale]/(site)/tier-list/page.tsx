import type { Metadata } from "next";
import Link from "@/components/IntentLink";
import { Fragment } from "react";
import { formatDate, href } from "@/lib/i18n";
import { pageMeta, resolveLocale, type LocaleParams } from "@/lib/page";
import { latestMoves, latestPatch, patchChanges, patchLabel } from "@/lib/data/cards";
import { tierIds, tierList } from "@/lib/data/tierlist";
import { tierTone } from "@/lib/tiercode";
import { deckBrief, pickPreview, type Tier } from "@/lib/tierstats";
import { loadTierData } from "@/lib/tierData";
import { tierExplorerLabels, tierSourceState } from "@/lib/tierLabels";
import { cardVoteLabels } from "@/lib/cardVoteLabels";
import type { TierCardEntry } from "@/lib/tierTypes";
import { TierListHeader, TierSectionNotes, TierSourceLine } from "@/components/TierListHeader";
import { PageNotes } from "@/components/PageNotes";
import { TierExplorer } from "@/components/TierExplorer";
import { TierDeckList } from "@/components/TierDecks";
import { CardMentionEdges } from "@/components/CardMentionEdges";
import { ChangeChip, StatDelta } from "@/components/ChangeChip";
import { CardName, legendaryFirst } from "@/components/CardChip";
import { DiscordButton } from "@/components/DiscordButton";
import { contactEmail, officialLinks } from "@/components/Footer";
import { JsonLd, breadcrumbs, collectionPage, videoGameId } from "@/components/JsonLd";
import { changeLabel } from "@/lib/linkLabels";
import { loadLegendaryReplay } from "@/lib/tierReplay/legendaries";
import { loadCardReplay } from "@/lib/tierReplay/cards";
import { fill, tierReplayLabels } from "@/lib/tierReplayLabels";
import { ReplayStage } from "@/components/tierReplay/ReplayStage";
import { ReplayTable } from "@/components/tierReplay/ReplayTable";
import { buildReplay, dayMonth, fmtInt, fmtPct, type Replay } from "@/components/tierReplay/frames";
import { buildCardReplay } from "@/components/tierReplay/cardFrames";
import { AdSlot } from "@/components/ads/AdSlot";
import { adsLabels } from "@/lib/adsLabels";

/*
  Tier list di OriginsMeta (riprogettazione del 24/09/2026, §1 punto 32 della KB, decisioni di Pierluigi).
  La classifica arriva dai risultati dei tornei ufficiali: fino alla Crimson Cup (19–25 ottobre) le fasce sono
  vuote e la pagina non le finge. Prima occupava la prima schermata con stato, metodo e legenda e poi il 60%
  dell'altezza con il tracker delle patch (ora su /metashifting); adesso, per ogni sezione, una riga di stato e
  subito un contenuto vero: i mazzi più votati, le Leggendarie e le carte più presenti nei mazzi pubblicati, con i
  rimandi a "Le più giocate" e alla community. Quando le fasce ci saranno, le stesse sezioni le mostrano con le
  carte tutte uguali di TierExplorer. I dati arrivano da Supabase: la pagina è in ISR come /decks.
  Dal 29/09/2026 (Pierluigi, per la navigabilità) sotto la testata c'è subito il contenuto: introduzione, In breve,
  fonte e stato e che cosa contiene ogni sezione stanno in fondo (`PageNotes`), prima di "Come classifichiamo".
  Dal 27/11/2026 (Pierluigi ha scelto «Il replay delle patch» fra tre prototipi) Leggendarie e carte base sono un replay:
  le Leggendarie partono dalla tier list pubblicata (tierlist.ts) e la stessa regola segue le patch dopo; le carte base
  hanno la loro regola (media della patch al posto del 50%, cardFrames.ts), approvata da Pierluigi lo stesso giorno.
  Fasce, numeri e metodo stanno nell'HTML del server (primo fotogramma, tabelle, metodo); il browser anima il replay.
*/
export const revalidate = 300;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  // In SERP "tier list and meta" (piano SEO del 25/09/2026: è la pagina primaria di quelle ricerche); l'H1 resta `title`
  return pageMeta(locale, "/tier-list", dict.tier.metaTitle, dict.tier.description);
}

/** Le carte come voci di "In breve" e delle anteprime: contate dai mazzi pubblicati, con la carta accanto per la striscia. */
const usedItems = (cards: TierCardEntry[]) => cards.map((card) => ({ name: card.name, href: card.href, value: card.used, card }));

/**
 * Quante voci mostrano le anteprime a striscia mentre le fasce sono vuote, e fin dove un pari merito sul taglio entra
 * per intero (`pickPreview` in tierstats.ts: stesso ordine e stessa regola dei pari merito di "In breve").
 */
const PREVIEW = { decks: { limit: 4, max: 6 }, legendaries: { limit: 4, max: 8 }, cards: { limit: 8, max: 12 } } as const;

export default async function TierListPage({ params }: { params: LocaleParams }) {
  const { locale, dict: d } = await resolveLocale(params);
  const t = d.tier;
  // i dati della sezione e le partite della scheda "Win rate" (30/09/2026, riaperta il 10/10/2026), in parallelo
  const data = await loadTierData(locale);
  const labels = tierExplorerLabels(d);
  // il replay delle patch (27/11/2026): Leggendarie e carte base, con i dati della tier list già letti qui sopra
  const rl = tierReplayLabels[locale];
  const [legData, cardData] = await Promise.all([loadLegendaryReplay(locale, data), loadCardReplay(locale, data)]);
  const legReplay = buildReplay(legData, rl);
  const cardReplay = buildCardReplay(cardData, rl);
  const firstPatch = legData.patches.find((p) => p.id === legData.officialPatch);
  const legLead = fill(rl.page.legendaryLead, {
    date: legData.officialReadLabel,
    n: fmtInt(locale, legData.officialGames),
    day: firstPatch ? dayMonth(locale, firstPatch.date) : "",
  });
  const cardBases = cardReplay.frames.map((f) => `${f.short} ${fmtPct(locale, f.baseline ?? null)}`).join(rl.listSep);

  // Fasce di OriginsMeta: vuote fino ai risultati della Crimson Cup (tierlist.ts). Una mappa slug → fascia per sezione.
  const officialOf = (id: "decks" | "legendaries" | "cards") => {
    const section = tierList.sections.find((s) => s.id === id);
    const map: Record<string, Tier> = {};
    if (section) for (const tier of tierIds) for (const slug of section.tiers[tier]) map[slug] = tier;
    return map;
  };
  const official = { decks: officialOf("decks"), legendaries: officialOf("legendaries"), cards: officialOf("cards") };
  const ranked = Object.values(official).some((m) => Object.keys(m).length > 0);

  const legendaries = data.cards.filter((c) => c.legendary);
  const base = data.cards.filter((c) => !c.legendary);
  const lists = Math.max(data.lists.legendaries, data.lists.cards);
  const state = tierSourceState(d, {
    lists,
    people: data.lists.people,
    decks: data.decks.length,
    officialUpdated: ranked ? formatDate(locale, tierList.updated) : undefined,
    cardVotes: data.cardVotes ? data.cardVotes.totals.votes : null,
  });
  const voteLabels = cardVoteLabels[locale].page;

  // Le voci di "In breve" e delle anteprime, le stesse: carte contate dai mazzi pubblicati, mazzi col voto pesato
  const legendaryItems = usedItems(legendaries);
  const baseItems = usedItems(base);
  // Mazzi votati: solo quelli con la scheda indicizzabile nella lingua (`indexable`, tierData.ts), gli stessi di "In breve"
  // e della classifica dei migliori mazzi di /decks (Ondata 3): le due pagine danno la stessa risposta
  const ratedItems = data.decks.flatMap((dk) => (dk.rating.votes > 0 && dk.indexable ? [{ name: dk.name, href: dk.href, value: dk.score, rating: dk.rating, deck: dk }] : []));

  // Anteprime mentre le fasce sono vuote: dati veri, dichiarati per quello che sono. Ordine e pari merito come in
  // "In breve" (revisione dell'Ondata 1): prima la striscia ne mostrava quattro, spareggiate per costo, delle sei
  // Leggendarie che la frase sopra dà a pari merito, e i mazzi a pari voto per data invece che per nome.
  const topDecks = pickPreview(ratedItems, PREVIEW.decks).map((x) => x.deck);
  const topCards = pickPreview(baseItems, PREVIEW.cards).map((x) => x.card);

  // In breve (piano SEO/GEO del 25/09/2026, TOOL-03): la risposta subito, in testo, con i dati già caricati qui sopra.
  // Il gioco con Koin Games fra parentesi (le ricerche generiche sono piene di Riftbound: Origins), le Leggendarie e le
  // carte base presenti in più mazzi, i mazzi più votati e la data dell'ultimo mazzo. Voci, regola dei pari merito e
  // frasi sono quelle di /decks, con i nomi linkati alle schede (`deckBrief` in tierstats.ts, revisione dell'Ondata 1).
  const brief = data.deckRange
    ? deckBrief({
        locale,
        t: d.decks.brief,
        decks: data.decks.length,
        lastDate: data.deckRange.to,
        legendaries: legendaryItems,
        cards: baseItems,
        rated: ratedItems,
        inDecks: (n) => (n === 1 ? t.inDecksOne : t.inDecksMany.replace("{n}", String(n))),
        votes: (n) => (n === 1 ? t.explorer.votesOne : t.explorer.votesMany.replace("{n}", String(n))),
      })
    : [];

  // Riquadro dell'ultima patch (l'ancora #tracker resta per i link già pubblicati in news e guide)
  const latest = legendaryFirst(latestMoves(3), (m) => Boolean(m.card.legendary));
  const latestCount = patchChanges().find((g) => g.patch === latestPatch)?.items.length ?? 0;

  const sectionIds = ["decks", "legendaries", "cards"] as const;
  const counts = { decks: data.decks.length, legendaries: legendaries.length, cards: base.length };
  const listed = sectionIds.map((id) => ({ name: t.sections[id].title, path: `${href(locale, "/tier-list")}#${id}` }));

  const liveRankings = [
    { path: "/analytics", label: d.nav.analytics },
    { path: "/tier-list/community", label: t.sourceCommunity },
    { path: "/tier-list/votes", label: t.sourceVotes },
    { path: "/tier-list/most-played", label: t.sourcePlayed },
  ];
  const emptyLine = (
    <p className="tier-empty-line">
      <span className="tier-dots" aria-hidden="true">
        {tierIds.map((tier) => (
          <span key={tier} className={`tier-letter is-small ${tierTone[tier]}`}>
            {tier}
          </span>
        ))}
      </span>
      <span className="min-w-0 flex-1 basis-60">
        {t.officialEmpty}{" "}
        {/* le classifiche già vive (09/11/2026, difesa SEO/GEO): al posto di "in preparazione", i link alle fonti con i numeri */}
        {liveRankings.map((r, i) => (
          <Fragment key={r.path}>
            {i ? " · " : null}
            <Link href={href(locale, r.path)} prefetch={false} className="link-mint font-bold">
              {r.label}
            </Link>
          </Fragment>
        ))}
      </span>
    </p>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "OriginsMeta", path: href(locale) },
            { name: t.title, path: href(locale, "/tier-list") },
          ]),
          collectionPage({ locale, path: href(locale, "/tier-list"), name: t.title, description: t.description, items: listed, about: videoGameId }),
        ]}
      />
      {/* Anteprima delle carte al passaggio del mouse: la tiene dentro la finestra ai bordi. */}
      <CardMentionEdges />
      {/* Sotto la testata subito il contenuto: introduzione, In breve, fonte e stato stanno in fondo (29/09/2026) */}
      <TierListHeader
        locale={locale}
        dict={d}
        current="official"
        title={t.title}
        state={state}
        sections={sectionIds.map((id) => ({ id, label: t.sections[id].title, count: counts[id] }))}
      />

      {/* Mazzi */}
      <section id="decks" className="mt-8 scroll-mt-32" aria-labelledby="decks-title">
        <h2 id="decks-title" className="t-section">
          {t.sections.decks.title}
        </h2>
        {ranked && Object.keys(official.decks).length ? (
          <div className="tier-board mt-4">
            {tierIds.map((tier) => {
              const items = data.decks.filter((dk) => official.decks[dk.slug] === tier);
              return (
                <section key={tier} className="tier-band" aria-labelledby={`decks-band-${tier}`}>
                  <h3 id={`decks-band-${tier}`} className={`tier-band-label ${tierTone[tier]}`}>
                    <span className="tier-band-letter">{tier}</span>
                    <span className="tier-band-mean">{t.tiers[tier]}</span>
                    <span className="tier-band-count">{items.length}</span>
                  </h3>
                  <div className="p-3">{items.length ? <TierDeckList decks={items} dict={d} locale={locale} /> : <p className="tier-band-empty">{t.explorer.emptyTier}</p>}</div>
                </section>
              );
            })}
          </div>
        ) : topDecks.length ? (
          <div className="tier-preview">
            <p className="kicker text-mint">{t.meanwhileDecks}</p>
            <div className="mt-3">
              <TierDeckList decks={topDecks} dict={d} locale={locale} />
            </div>
            <Link href={`${href(locale, "/decks")}#${d.decks.best.anchor}`} className="tier-more inline-block">
              {t.allDecks.replace("{n}", String(data.decks.length))} →
            </Link>
          </div>
        ) : (
          <p className="tier-preview text-pale">
            {t.noDecksYet}{" "}
            <Link href={href(locale, "/deck-builder")} className="link-mint font-bold">
              {d.decks.inviteCta} →
            </Link>
          </p>
        )}
      </section>

      {/* Leggendarie e carte base: il replay delle patch (27/11/2026) */}
      <section id="legendaries" className="mt-12 scroll-mt-32" aria-labelledby="legendaries-title">
        <h2 id="legendaries-title" className="t-section">
          {t.sections.legendaries.title}
        </h2>
        <ReplayHead lead={legLead} replay={legReplay} />
        <div className="mt-4">
          <ReplayStage replay={legReplay} />
        </div>
        <details className="tier-replay-more mt-4">
          <summary className="t-item cursor-pointer">{rl.table.titleLegendary}</summary>
          <ReplayTable replay={legReplay} />
        </details>
      </section>

      <AdSlot slot="list" label={adsLabels[locale].label} />

      <section id="cards" className="mt-12 scroll-mt-32" aria-labelledby="cards-title">
        <h2 id="cards-title" className="t-section">
          {t.sections.cards.title}
        </h2>
        {cardReplay.frames.length ? (
          <>
            <ReplayHead lead={rl.page.cardLead} replay={cardReplay} />
            <div className="mt-4">
              <ReplayStage replay={cardReplay} />
            </div>
            <details className="tier-replay-more mt-4">
              <summary className="t-item cursor-pointer">{rl.table.titleCard}</summary>
              <ReplayTable replay={cardReplay} />
            </details>
            <details className="tier-replay-more mt-3">
              <summary className="t-item cursor-pointer">{rl.page.cardMethodTitle}</summary>
              <div className="tlr-method">
                {rl.page.cardMethod.map((p) => (
                  <p key={p}>{fill(p, { bases: cardBases })}</p>
                ))}
              </div>
            </details>
          </>
        ) : topCards.length ? (
          // il Tracker non ha risposto: le carte base nei mazzi più pubblicati, come prima del replay
          <div className="tier-preview">
            <p className="kicker text-mint">{t.meanwhileCards}</p>
            <TierExplorer locale={locale} id="preview-cards" mode="strip" source="played" entries={topCards} deckCount={data.decks.length} labels={labels} />
            <Link href={`${href(locale, "/tier-list/most-played")}#cards`} className="tier-more inline-block">
              {t.allPlayed} →
            </Link>
          </div>
        ) : null}
      </section>

      {/* Le altre fonti, sempre raggiungibili anche dal fondo della pagina (dal 06/10/2026 anche i voti alle carte) */}
      <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Link href={href(locale, "/tier-list/most-played")} className="tier-go">
          <b>{t.goPlayed.title}</b>
          {t.goPlayed.text.replace("{n}", String(data.decks.length))}
        </Link>
        <Link href={href(locale, "/tier-list/community")} className="tier-go">
          <b>{t.goCommunity.title}</b>
          {t.goCommunity.text}
        </Link>
        <Link href={href(locale, "/tier-list/votes")} className="tier-go">
          <b>{voteLabels.goTitle}</b>
          {voteLabels.goText}
        </Link>
      </div>

      {/* Ultima patch: le tre modifiche più grandi, il resto su /metashifting */}
      <section id="tracker" className="card-night mt-10 scroll-mt-32 p-5" aria-labelledby="tracker-title">
        <h2 id="tracker-title" className="kicker text-mint">
          {t.patchBox.replace("{patch}", patchLabel(latestPatch, locale))}
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {latest.map(({ card, change }) => (
            <li key={`${card.slug}-${change.patch}`}>
              <Link href={href(locale, `/cards/${card.slug}`)} className="flex items-center gap-2 rounded-lg border-2 border-sky px-2.5 py-1.5 text-xs hover:bg-night-3">
                <span className="t-item text-xs">
                  <CardName name={card.name} legendary={card.legendary} legendaryLabel={d.common.legendary} />
                </span>
                <StatDelta from={change.from} to={change.to} />
                <ChangeChip kind={change.kind} label={changeLabel(change.kind, locale, d.common)} />
              </Link>
            </li>
          ))}
        </ul>
        <Link href={href(locale, "/metashifting")} className="btn btn-primary mt-4 text-xs">
          {t.patchBoxLink.replace("{n}", String(latestCount))} →
        </Link>
      </section>

      {/* I testi della pagina, dopo il contenuto (Pierluigi, 29/09/2026): prima stavano fra il titolo e le sezioni */}
      <PageNotes>
        <p className="max-w-3xl text-chalk-muted">{t.intro}</p>
        {brief.length ? (
          <p className="mt-4 max-w-3xl break-words text-sm leading-relaxed text-pale">
            <span className="kicker mr-2 text-mint">{d.news.inBrief}</span>
            {brief.map((part, i) =>
              typeof part === "string" ? (
                <Fragment key={i}>{part}</Fragment>
              ) : (
                <Link key={i} href={part.href} className="link-mint">
                  {part.text}
                </Link>
              ),
            )}
          </p>
        ) : null}
        <TierSourceLine
          items={[
            { label: t.lineSource, text: t.officialSourceText },
            ranked ? { label: d.common.updated, text: formatDate(locale, tierList.updated) } : { label: t.lineStatus, text: t.officialStatusText },
          ]}
        />
        {ranked ? null : <div className="mt-5">{emptyLine}</div>}
        <TierSectionNotes items={sectionIds.map((id) => t.sections[id])} />
      </PageNotes>

      {/* Come classifichiamo: resta a portata, chiuso, in fondo */}
      <details className="card-night mt-6 p-5">
        <summary className="t-item cursor-pointer">{t.methodTitle}</summary>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-pale">
          {t.method.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ol>
        <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {tierIds.map((tier) => (
            <li key={tier} className="flex items-center gap-3">
              <span className={`tier-letter ${tierTone[tier]}`}>{tier}</span>
              <span className="text-chalk-muted">{t.tiers[tier]}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-pale-muted">
          {t.ctaText}{" "}
          <DiscordButton href={officialLinks.discord} size="sm" className="align-middle">
            Discord
          </DiscordButton>{" "}
          · <a className="link-mint" href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </p>
      </details>
    </div>
  );
}

/** Sopra il palco: la frase della sezione, il salto più grosso e chi non si è mai mosso, nell'HTML del server. */
function ReplayHead({ lead, replay }: { lead: string; replay: Replay }) {
  return (
    <>
      <p className="tlr-intro-text">{lead}</p>
      <p className="tlr-headline font-display">{replay.headline}</p>
      {replay.steady ? <p className="tlr-steady">{replay.steady}</p> : null}
    </>
  );
}
