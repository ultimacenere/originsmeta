import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/IntentLink";
import { notFound } from "next/navigation";
import { formatDate, href, locales } from "@/lib/i18n";
import { defaultOgImage, pageMeta, resolveLocale } from "@/lib/page";
import { imageSizeOf } from "@/lib/imageSize";
import { getGuide, guideSlugs, type Guide } from "@/lib/content/guides";
import { authorOfGuide } from "@/lib/data/authors";
import { getCard } from "@/lib/data/cards";
import { getDeck, archetypeLabels } from "@/lib/data/decks";
import { encodeOmCode } from "@/lib/deckcode";
import { AdSlot } from "@/components/ads/AdSlot";
import { adsLabels } from "@/lib/adsLabels";
import { RULES } from "@/lib/deckrules";
import { GuideBody, GuideVideoList } from "@/components/GuideVideos";
import { guideVideoLayout, guideVideosLd } from "@/lib/videos";
import { CardChip, CardChipList } from "@/components/CardChip";
import { CardMentionEdges } from "@/components/CardMentionEdges";
import { GuideNewsLinks } from "@/components/NewsLinks";
import { JsonLd, breadcrumbs, organizationId, personRef, videoGameId } from "@/components/JsonLd";
import { events } from "@/lib/data/events";
import { entityLabels } from "@/lib/entityLabels";
import { eventNode } from "@/lib/jsonld/events";
import { siteUrl } from "@/lib/i18n";
import { ctaLabel, kickstarterLabels } from "@/lib/kickstarterLabels";
import { kickstarterLive, kickstarterPromoActive } from "@/lib/kickstarter";
import { KickstarterButton } from "@/components/KickstarterButton";
import { KickstarterPromos } from "@/components/KickstarterPromos";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return locales.flatMap((locale) => guideSlugs.map((slug) => ({ locale, slug })));
}

/**
 * Data di prima pubblicazione: `updated` cambia a ogni revisione, quindi da solo riscriverebbe anche
 * datePublished. `published` lo mette `getGuides` (guides.ts, tabella `publishedOn`), uguale in ogni lingua;
 * `updated` in spagnolo non va prima del 25/09/2026 (`modifiedIn`, la stessa regola delle news).
 */
function guidePublished(g: Guide): string {
  return g.published ?? g.updated;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const { locale } = await resolveLocale(params);
  const g = getGuide(locale, slug);
  if (!g) return {};
  // Titolo per i motori di ricerca: `metaTitle` quando c'è, altrimenti il titolo della guida. Il
  // marchio non si scrive qui: lo aggiunge `pageMeta`, che è l'unico posto dove il titolo si compone.
  const title = g.metaTitle ?? g.title;
  return pageMeta(locale, `/guides/${g.slug}`, title, g.excerpt, g.image, {
    type: "article",
    published: guidePublished(g),
    modified: g.updated,
    imageAlt: g.title,
    // Le copertine non hanno tutte la stessa misura (1600×900, 1600×1042, 1200×675): si legge dal file.
    imageSize: imageSizeOf(g.image),
  });
}

export default async function GuidePage({ params }: { params: Params }) {
  const { slug } = await params;
  const { locale, dict: d } = await resolveLocale(params);
  const g = getGuide(locale, slug);
  if (!g) notFound();
  const relatedDecks = (g.tags?.decks ?? []).map((s) => getDeck(s)).filter((x) => x !== undefined);
  const relatedCommunity = g.tags?.communityDecks ?? [];
  const relatedCards = g.tags?.cards ?? [];

  // Guide ai mazzi: il mazzo di cui parla la guida è il primo collegato (community prima, poi editoriale).
  // Il tasto per aprirlo sta subito sotto la copertina (riunione del 21/09/2026: in fondo non lo trovava nessuno).
  const primaryDeck =
    g.category !== "decks"
      ? undefined
      : relatedCommunity[0]
        ? { name: relatedCommunity[0].name, path: `/decks/community/${relatedCommunity[0].slug}` }
        : relatedDecks[0]
          ? { name: relatedDecks[0].name, path: `/decks/${relatedDecks[0].slug}` }
          : undefined;

  // Lista del mazzo in fila prima del testo: dato statico della guida (`deckList`), niente Supabase.
  // Si tengono solo le carte che il database conosce; la Leggendaria si riconosce dal dato, non dalla posizione.
  const listCards = (g.deckList ?? []).map((s) => getCard(s)).filter((c) => c !== undefined);
  const deckLegendary = listCards.find((c) => c.legendary);
  const deckCards = listCards.filter((c) => c !== deckLegendary);
  // Stesso formato dei link di condivisione del deck builder (`#OM1.…`): la lista si apre già caricata.
  const builderHref =
    deckLegendary && deckCards.length
      ? `${href(locale, "/deck-builder")}#${encodeOmCode({ name: primaryDeck?.name ?? "", legendary: deckLegendary.slug, cards: deckCards.map((c) => c.slug), customCards: [] })}`
      : undefined;

  // Chi firma la guida lo decide `authorOfGuide` (src/lib/data/authors.ts) e nessun altro: la firma
  // in fondo alla pagina, il nodo Article qui sotto e le pagine autore devono dire la stessa cosa.
  const author = authorOfGuide(g);
  const authorPath = href(locale, `/authors/${author.slug}`);
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.excerpt,
    inLanguage: locale,
    datePublished: guidePublished(g),
    dateModified: g.updated,
    image: g.image ? `${siteUrl}${g.image}` : `${siteUrl}${defaultOgImage}`,
    // Un articolo lo firma una persona, non l'organizzazione: è il segnale E-E-A-T che Google cerca.
    // La Person unica dell'autore (`personRef`: @id uguale in ogni lingua, con nome e pagina autore nella lingua): la
    // stessa della pagina autore e delle news, così i dati strutturati parlano di una persona sola (Ondata 2, TOOL-09).
    author: personRef(author, authorPath),
    publisher: { "@id": organizationId },
    mainEntityOfPage: `${siteUrl}${href(locale, `/guides/${g.slug}`)}`,
    about: { "@id": videoGameId },
    // video della guida: VideoObject solo con titolo, miniatura e data di caricamento veri (src/lib/videos.ts)
    ...guideVideosLd(g.videos, siteUrl),
  };
  // Dove vanno i video della guida nella lingua della pagina: in cima, in fondo o prima di un titolo (26/09/2026)
  const media = guideVideoLayout(g.body, g.videos, locale);
  // Gli eventi del calendario che hanno questa guida (`guide` in events.ts): gli stessi nodi Event di /tournaments, con
  // lo stesso @id (Ondata 2, GEO-09). Oggi la guida steam-next-fest-2026: Crimson Cup e classificata al Next Fest.
  const eventLd = events.filter((e) => e.guide === g.slug && e.ld).map((e) => eventNode(e, locale));
  const faqLd = g.faq?.length
    ? { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }
    : null;
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      {faqLd ? <JsonLd data={faqLd} /> : null}
      {eventLd.length ? <JsonLd data={eventLd} /> : null}
      <JsonLd data={[article, breadcrumbs([{ name: "OriginsMeta", path: href(locale) }, { name: d.guides.title, path: href(locale, "/guides") }, { name: g.title, path: href(locale, `/guides/${g.slug}`) }])]} />
      {/* Una volta per pagina: tiene dentro la finestra le anteprime delle carte (lista del mazzo, nomi di carta nel
          testo, carte collegate in fondo). */}
      <CardMentionEdges />
      <p className="text-sm">
        <Link href={href(locale, "/guides")} className="text-chalk-muted hover:text-chalk">
          ← {d.common.backTo} {d.guides.title}
        </Link>
      </p>
      <header className="mt-6">
        <p className="kicker text-mint">
          {d.guides.categories[g.category]} · {g.readTime} {d.guides.readTime} · {d.common.updated} {formatDate(locale, g.updated)}
        </p>
        <h1 className="t-page mt-3 leading-tight">{g.title}</h1>
        <p className="mt-4 text-lg text-chalk-muted">{g.excerpt}</p>
      </header>
      {g.image ? (
        <div className="hero-art mt-8">
          <Image src={g.image} alt="" width={1600} height={900} sizes="(max-width: 768px) 92vw, 720px" className="w-full" priority />
        </div>
      ) : null}

      {/* Guida al Kickstarter (26/10/2026): la campagna con il link referral e la landing, subito sotto la copertina; sparisce a campagna chiusa (14/12/2026) */}
      {g.slug === "origins-tcg-kickstarter" && kickstarterPromoActive(new Date()) ? (
        <section className="card-night mt-6 p-5 sm:p-6" aria-labelledby="guide-ks">
          <h2 id="guide-ks" className="t-item">
            {kickstarterLabels[locale].guide.title}
          </h2>
          <p className="mt-2 text-pale">{kickstarterLabels[locale].guide.text}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
            <KickstarterButton placement="guide">{ctaLabel(kickstarterLabels[locale], kickstarterLive(new Date()))}</KickstarterButton>
            <Link href={href(locale, "/kickstarter")} className="link-mint text-sm font-bold" data-om-event="kickstarter_landing_open" data-om-placement="guide">
              {kickstarterLabels[locale].guide.landing} →
            </Link>
          </div>
          <p className="mt-3 text-xs text-pale-muted">{kickstarterLabels[locale].disclosure}</p>
        </section>
      ) : null}

      {primaryDeck ? (
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
          <Link href={href(locale, primaryDeck.path)} className="btn btn-primary">
            {d.common.openDeck} →
          </Link>
          {builderHref ? (
            <Link href={builderHref} className="btn btn-ghost">
              {d.guides.tryInBuilder}
            </Link>
          ) : null}
          <p className="min-w-0 basis-full text-sm text-pale-muted">
            <span className="font-display font-bold text-sky">{primaryDeck.name}</span> · {d.guides.deckButtonNote}
          </p>
        </div>
      ) : null}

      <GuideVideoList items={media.top} title={g.title} locale={locale} className="mt-8" />

      {deckLegendary && deckCards.length ? (
        <section className="card-night mt-8 p-5 sm:p-6" aria-labelledby="guide-deck">
          {/* L'anteprima al passaggio del mouse sulle carte la porta CardChip (CardMentionEdges in cima la corregge ai bordi). */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 id="guide-deck" className="t-section">
              {d.guides.deckListTitle}
            </h2>
            <p className="font-mono text-xs text-pale-muted">{d.guides.deckListNote}</p>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)]">
            {/* `[&>*]:w-full`: CardChip è avvolto in un contenitore inline (serve all'anteprima), qui deve riempire la colonna. */}
            <div className="min-w-0 [&>*]:w-full">
              {/* Stella gialla davanti, stesso colore dell'altra etichetta (regola del 22/09/2026) */}
              <p className="kicker mb-2 text-pale-muted">
                <span className="legendary-star" aria-hidden="true">
                  ★
                </span>
                {d.common.legendary}
              </p>
              <CardChip slug={deckLegendary.slug} locale={locale} />
            </div>
            <div className="min-w-0">
              <p className="kicker mb-2 text-pale-muted">
                {d.common.deckCards} · {deckCards.length} × {RULES.copiesPerCard}
              </p>
              <ul className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
                {deckCards.map((c) => (
                  <li key={c.slug} className="min-w-0 [&>*]:w-full">
                    <CardChip slug={c.slug} locale={locale} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <article className="card-night mt-8 p-6 sm:p-10">
        <GuideBody
          segments={media.segments}
          end={media.end}
          title={g.title}
          locale={locale}
          // guida al Kickstarter: le immagini delle promo Alpha alla fine della loro sezione (30/10/2026)
          insert={g.slug === "origins-tcg-kickstarter" ? { anchor: kickstarterLabels[locale].promos.guideAnchor, node: <KickstarterPromos locale={locale} variant="guide" /> } : undefined}
        />
        {g.faq?.length ? (
          <section className="mt-8 border-t border-sky pt-6" aria-labelledby="guide-faq">
            <h2 id="guide-faq" className="t-section">
              {d.guides.faqTitle}
            </h2>
            <dl className="mt-4 space-y-4">
              {g.faq.map((f) => (
                <div key={f.q}>
                  <dt className="t-item">{f.q}</dt>
                  <dd className="mt-1 text-pale-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
        <p className="mt-8 border-t border-sky pt-4 text-sm text-pale-muted">
          {d.authors.writtenBy}{" "}
          <Link href={authorPath} className="font-bold text-mint hover:underline">
            {author.name}
          </Link>
          {/* l'indice degli autori dalla firma in fondo (Ondata 2, TOOL-09: l'hub riceveva link quasi solo dalle pagine autore) */}
          {" · "}
          <Link href={href(locale, "/authors")} className="hover:text-chalk hover:underline">
            {entityLabels[locale].author.allAuthors}
          </Link>
        </p>
        <p className="mt-2 text-xs text-pale-muted">{d.common.notAffiliated}</p>
      </article>

      {/* Spazio pubblicitario di Nitro dopo la guida (14/11/2026): solo con gli annunci accesi, src/lib/ads/nitro.ts */}
      <AdSlot slot="guide" label={adsLabels[locale].label} />

      {relatedDecks.length || relatedCommunity.length || relatedCards.length ? (
        <section className="mt-10">
          <h2 className="t-section">{d.guides.related}</h2>
          {relatedDecks.length ? (
            <ul className="mt-4 flex flex-wrap gap-2">
              {relatedDecks.map((deck) => (
                <li key={deck.slug}>
                  <Link href={href(locale, `/decks/${deck.slug}`)} className="btn btn-ink text-xs">
                    {deck.name} <span className="font-mono font-normal text-pale-muted">{archetypeLabels[deck.archetype][locale]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
          {relatedCommunity.length ? (
            <ul className="mt-4 flex flex-wrap gap-2">
              {relatedCommunity.map((deck) => (
                <li key={deck.slug}>
                  <Link href={href(locale, `/decks/community/${deck.slug}`)} className="btn btn-ink text-xs">
                    {deck.name} <span className="font-mono font-normal text-pale-muted">{d.community.kicker}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
          {relatedCards.length ? (
            <div className="mt-4">
              <CardChipList slugs={relatedCards} locale={locale} />
            </div>
          ) : null}
        </section>
      ) : null}

      {/* News che citano questa guida (campo `guides` delle news), dalla più recente: senza news non rende nulla */}
      <GuideNewsLinks guideSlug={g.slug} locale={locale} />
    </div>
  );
}
