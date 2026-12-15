import type { Metadata } from "next";
import Link from "@/components/IntentLink";
import { formatDate, href, siteUrl } from "@/lib/i18n";
import { pageMeta, resolveLocale, type LocaleParams } from "@/lib/page";
import { RULES } from "@/lib/deckrules";
import { cardsVerified, latestPatch, newCards, patches } from "@/lib/data/cards";
import { fill } from "@/lib/tournament/types";
import { builderLabels, builderPool } from "@/lib/builderLabels";
import { builderExtras } from "@/lib/builderExtras";
import { arrivingGroup } from "@/lib/builderPatch";
import { DeckBuilder } from "@/components/DeckBuilder";
import { PageNotes } from "@/components/PageNotes";
import { contactEmail } from "@/components/Footer";
import { JsonLd, breadcrumbs, webApplication } from "@/components/JsonLd";
import { deckBuilderApp } from "@/lib/entityLabels";
import { deckVersionLabels } from "@/lib/deckVersionLabels";
import { deckSetLabels } from "@/lib/deckSetLabels";
import { THEORY_PATH, theoryCards } from "@/lib/theoryCraft";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return pageMeta(locale, "/deck-builder", dict.builder.title, dict.builder.description);
}

export default async function DeckBuilderPage({ params }: { params: LocaleParams }) {
  const { locale, dict: d } = await resolveLocale(params);
  const pool = builderPool(locale, d, { announced: true });
  const b = d.builder;
  // carte entrate nel gioco con l'ultima patch e non ancora verificate (cards.ts, `newCards`): la nota sui dati le conta
  const arrivedWithPatch = newCards.filter((c) => c.since === latestPatch).length;
  const path = href(locale, "/deck-builder");
  // Dati strutturati (Ondata 2: TOOL-05, COMP-11, GEO-13): lo strumento gratuito del sito, con le regole vere del mazzo
  // e di Conquest (RULES, la stessa regola della Crimson Cup) e solo le funzioni che il builder ha davvero.
  const app = deckBuilderApp(locale);
  return (
    <div className="mx-auto max-w-[1880px] px-4 pt-4 pb-12 sm:px-6">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "OriginsMeta", path: href(locale) },
            { name: d.decks.title, path: href(locale, "/decks") },
            { name: b.title, path },
          ]),
          webApplication({ locale, path, name: b.title, description: app.description, features: app.features }),
        ]}
      />
      <DeckBuilder
        // Accanto al titolo solo il collegamento ai mazzi della community (Pierluigi, 29/09/2026: "tranne il tasto mazzi della
        // community, tutto il resto a piè del deck builder"): introduzione, dati delle carte e regole stanno sotto
        heading={
          <>
            <h1 className="t-page">{b.title}</h1>
            <Link href={href(locale, "/decks")} className="link-mint text-sm font-semibold">
              {d.decks.title}
            </Link>
          </>
        }
        pool={pool}
        extras={builderExtras(locale, { announced: true, formats: true })}
        locale={locale}
        contactEmail={contactEmail}
        shareBase={`${siteUrl}${path}`}
        publishHref={href(locale, "/decks/publish")}
        labels={builderLabels(d)}
        updateLabels={deckVersionLabels[locale].builder}
        setPublish={{ href: href(locale, "/decks/tournament/publish"), label: deckSetLabels[locale].builder.publish, hint: deckSetLabels[locale].builder.hint }}
        // un mazzo con carte non ancora nel gioco (link, ?draft, ?update) si apre nel Theory craft (29/10/2026); quelle in
        // arrivo con la patch annunciata invece restano qui, con i valori nuovi (15/12/2026)
        theoryRedirect={{ href: href(locale, THEORY_PATH), slugs: theoryCards.filter((c) => !arrivingGroup(c.slug)).map((c) => c.slug) }}
      />

      {/* I testi della pagina, a piè del deck builder (29/09/2026) */}
      <PageNotes>
        <p className="max-w-3xl text-chalk-muted">{b.intro}</p>

        {/* Disclaimer sui dati (richiesta di Pierluigi del 22/09/2026): a che versione del gioco sono aggiornate le carte */}
        <p className="felt-panel-mint mt-5 flex max-w-4xl flex-wrap items-baseline gap-x-3 gap-y-1 p-4 text-sm text-chalk">
          <span className="kicker text-mint">{b.dataKicker}</span>
          <span>
            {/* Se l'ultima patch è uscita dopo la verifica sul gioco (la 0.7 del 29/09/2026 rispetto al 22/09), la nota non
                può dire che è stata verificata: dice che i suoi cambi vengono dalle patch notes. */}
            {/* Dal 05/11/2026: se la patch ha portato nel gioco carte non ancora verificate (le otto di Dr. Frank, `newCards`),
                la nota lo dice e le conta. */}
            {fill(patches[latestPatch].date > cardsVerified.date ? (arrivedWithPatch ? b.dataNoticeNew : b.dataNoticePatch) : b.dataNotice, {
              date: formatDate(locale, cardsVerified.date),
              count: String(cardsVerified.count),
              patchDate: formatDate(locale, patches[latestPatch].date),
              n: String(arrivedWithPatch),
            })}
          </span>
          {patches[latestPatch].news ? (
            <Link href={href(locale, `/news/${patches[latestPatch].news}`)} className="font-bold text-mint hover:underline">
              {d.tier.readPatchNotes} →
            </Link>
          ) : null}
        </p>

        {/* Gerarchia dei titoli: H1 della pagina, H2 per le regole e per le due colonne del builder (Il tuo mazzo,
            Carte), H3 dentro il mazzo. Prima le regole erano un occhiello da 11,8 px sotto H3 da 18 px. */}
        <section aria-labelledby="deck-rules-title" className="felt-panel mt-4 max-w-4xl p-4 sm:p-5">
          <h2 id="deck-rules-title" className="t-section">
            {b.rulesTitle}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-chalk">
            {b.rules.map((r) => (
              <li key={r}>• {r}</li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-chalk-muted">{b.rulesSource}</p>
        </section>
        <p className="mt-6 text-xs text-chalk-muted">
          {RULES.deckSize} = {RULES.legendarySlots} + {RULES.distinctCards} × {RULES.copiesPerCard} · {d.common.notAffiliated}
        </p>
      </PageNotes>
    </div>
  );
}
