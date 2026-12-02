import type { Metadata } from "next";
import Link from "@/components/IntentLink";
import { href } from "@/lib/i18n";
import { pageMeta, resolveLocale, type LocaleParams } from "@/lib/page";
import { loadTierData } from "@/lib/tierData";
import { usageOrder } from "@/lib/tierstats";
import { tierExplorerLabels, tierSourceState } from "@/lib/tierLabels";
import { TierListHeader, TierSectionNotes, TierSourceLine } from "@/components/TierListHeader";
import { PageNotes } from "@/components/PageNotes";
import { TierExplorer } from "@/components/TierExplorer";
import { CardMentionEdges } from "@/components/CardMentionEdges";
import { JsonLd, breadcrumbs, collectionPage, videoGameId } from "@/components/JsonLd";

/*
  Le più giocate (24/09/2026, decisione di Pierluigi sul nome, §1 punto 32 della KB): in quanti dei mazzi pubblicati
  su OriginsMeta compare ogni Leggendaria e ogni carta base, più gli archetipi dei mazzi. È il contenuto vero che la
  sezione può mostrare prima dei risultati della Crimson Cup, dichiarato per quello che è: popolarità fra i mazzi
  del sito, con il campione (quanti mazzi, da quando a quando), mai un win rate.
  Legge Supabase: ISR come /decks.
*/
export const revalidate = 300;

/** Mazzi per archetipo mostrati prima della tendina "e altri N". */
const ARCH_SHOWN = 3;

function deckLinks(decks: { slug: string; href: string; name: string }[]) {
  return decks.map((dk, i) => (
    <span key={dk.slug}>
      {i > 0 ? " · " : ""}
      <Link href={dk.href} className="hover:text-sky hover:underline">
        {dk.name}
      </Link>
    </span>
  ));
}

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return pageMeta(locale, "/tier-list/most-played", dict.tier.played.title, dict.tier.played.description);
}

export default async function MostPlayedPage({ params }: { params: LocaleParams }) {
  const { locale, dict: d } = await resolveLocale(params);
  const t = d.tier;
  const p = t.played;
  const data = await loadTierData(locale);
  const labels = tierExplorerLabels(d);
  const n = data.decks.length;
  const state = tierSourceState(d, { lists: Math.max(data.lists.legendaries, data.lists.cards), people: data.lists.people, decks: n, cardVotes: data.cardVotes ? data.cardVotes.totals.votes : null });
  const legendaries = data.cards.filter((c) => c.legendary);
  const base = data.cards.filter((c) => !c.legendary);

  // Archetipi dei mazzi pubblicati, dal più frequente
  const byArchetype = new Map<string, typeof data.decks>();
  for (const dk of data.decks) byArchetype.set(dk.archetypeLabel, [...(byArchetype.get(dk.archetypeLabel) ?? []), dk]);
  const archetypes = Array.from(byArchetype, ([label, decks]) => ({ label, decks })).sort((a, b) => b.decks.length - a.decks.length || a.label.localeCompare(b.label));

  const range = data.deckRange ? p.rangeText.replace("{from}", data.deckRange.from).replace("{to}", data.deckRange.to) : "";
  const sections = [
    { id: "decks", label: t.sections.decks.title, count: n },
    { id: "legendaries", label: t.sections.legendaries.title, count: legendaries.length },
    { id: "cards", label: t.sections.cards.title, count: base.length },
  ];
  // ItemList vera (Ondata 2, GEO-10): le carte nell'ordine in cui la pagina le mostra (usageOrder, lo stesso di
  // TierExplorer), tutte le Leggendarie giocate e le prime 20 carte base, quelle visibili prima di "Mostra le altre".
  // I mazzi e gli archetipi restano fuori. Senza mazzi pubblicati restano le ancore delle sezioni.
  const played = n
    ? [...legendaries.filter((c) => c.used > 0).sort(usageOrder), ...base.filter((c) => c.used > 0).sort(usageOrder).slice(0, 20)]
    : [];
  const listItems = played.length
    ? played.map((c) => ({
        name: c.name,
        path: c.href,
        description: `${c.used === 1 ? t.inDecksOne : t.inDecksMany.replace("{n}", String(c.used))} · ${Math.round((c.used / n) * 100)}%`,
      }))
    : sections.map((s) => ({ name: s.label, path: `${href(locale, "/tier-list/most-played")}#${s.id}` }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "OriginsMeta", path: href(locale) },
            { name: t.title, path: href(locale, "/tier-list") },
            { name: p.h1, path: href(locale, "/tier-list/most-played") },
          ]),
          collectionPage({
            locale,
            path: href(locale, "/tier-list/most-played"),
            name: p.title,
            description: p.description,
            items: listItems,
            about: videoGameId,
          }),
        ]}
      />
      <CardMentionEdges />
      {/* Sotto la testata subito il contenuto: introduzione, fonte e misura stanno in fondo (29/09/2026) */}
      <TierListHeader locale={locale} dict={d} current="played" title={p.h1} state={state} sections={n ? sections : undefined} />

      {n === 0 ? (
        <div className="felt-panel-mint mt-8 flex max-w-3xl flex-wrap items-center gap-4 p-6">
          <p className="min-w-0 flex-1 basis-64 text-pale">{p.noDecks}</p>
          <Link href={href(locale, "/deck-builder")} className="btn btn-primary max-sm:w-full">
            {d.decks.inviteCta} →
          </Link>
        </div>
      ) : (
        <>
          <section id="decks" className="mt-8 scroll-mt-32" aria-labelledby="decks-title">
            <h2 id="decks-title" className="t-section">
              {t.sections.decks.title}
            </h2>
            <ol className="mt-4 grid gap-1.5">
              {archetypes.map((a) => (
                <li key={a.label} className="tier-arch">
                  <span className="min-w-0">
                    <span className="block font-bold text-chalk">{a.label}</span>
                    {/* i primi mazzi (dal più votato) e gli altri in una tendina: con tutti i nomi di fila la riga
                        diventava un paragrafo (feedback di ivanitch del 14/11/2026, "full of lines … like a paragraph") */}
                    <span className="block text-xs text-chalk-muted">
                      {deckLinks(a.decks.slice(0, ARCH_SHOWN))}
                    </span>
                    {a.decks.length > ARCH_SHOWN ? (
                      <details className="tier-arch-more text-xs text-chalk-muted">
                        <summary>{labels.moreDecks.replace("{n}", String(a.decks.length - ARCH_SHOWN))}</summary>
                        <span className="block">{deckLinks(a.decks.slice(ARCH_SHOWN))}</span>
                      </details>
                    ) : null}
                  </span>
                  <span className="tier-usage-bar" aria-hidden="true">
                    <span style={{ width: `${Math.round((a.decks.length / n) * 100)}%` }} />
                  </span>
                  <span className="tier-usage-val">
                    {a.decks.length === 1 ? t.inDecksOne : t.inDecksMany.replace("{n}", String(a.decks.length))}
                    <span className="tier-usage-pct"> · {Math.round((a.decks.length / n) * 100)}%</span>
                  </span>
                </li>
              ))}
            </ol>
            <Link href={href(locale, "/decks")} className="tier-more inline-block">
              {t.allDecks.replace("{n}", String(n))} →
            </Link>
          </section>

          <section id="legendaries" className="mt-12 scroll-mt-32" aria-labelledby="legendaries-title">
            <h2 id="legendaries-title" className="t-section">
              {t.sections.legendaries.title}
            </h2>
            <div className="mt-4">
              <TierExplorer locale={locale} id="played-legendaries" mode="usage" source="played" entries={legendaries} deckCount={n} labels={labels} />
            </div>
          </section>

          <section id="cards" className="mt-12 scroll-mt-32" aria-labelledby="cards-title">
            <h2 id="cards-title" className="t-section">
              {t.sections.cards.title}
            </h2>
            <TierExplorer locale={locale} id="played-cards" mode="usage" source="played" entries={base} deckCount={n} labels={labels} filters table />
          </section>
        </>
      )}

      {/* I testi della pagina, dopo il contenuto (Pierluigi, 29/09/2026): prima stavano fra il titolo e le sezioni */}
      <PageNotes>
        <p className="max-w-3xl text-chalk-muted">{p.intro}</p>
        <TierSourceLine
          items={[
            {
              label: t.lineSource,
              text: `${p.sourceText.replace("{n}", String(n)).replace("{range}", range)}${data.deckPatches.length ? ` (${p.patchesText.replace("{patches}", data.deckPatches.join(", "))})` : ""}`,
            },
            { label: t.lineMeasure, text: p.measureText },
          ]}
        />
        {n ? (
          <TierSectionNotes
            items={[
              { title: t.sections.decks.title, text: `${p.archetypesText} ${p.variantsNote}` },
              t.sections.legendaries,
              t.sections.cards,
            ]}
          />
        ) : null}
        {/* Link nel testo verso le due pagine primarie vicine (piano SEO del 25/09/2026): la tier list per "origins tcg
            tier list" e /decks per "origins tcg mazzi", ricerca su cui questa pagina usciva al posto dei mazzi */}
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-chalk-muted">
          <span>
            {t.mainText}{" "}
            <Link href={href(locale, "/tier-list")} className="link-mint font-bold">
              {t.mainAnchor} →
            </Link>
          </span>
          <span>
            {t.decksText}{" "}
            <Link href={href(locale, "/decks")} className="link-mint font-bold">
              {t.decksAnchor} →
            </Link>
          </span>
        </p>
      </PageNotes>
    </div>
  );
}
