import type { Metadata } from "next";
import Link from "@/components/IntentLink";
import { href } from "@/lib/i18n";
import { pageMeta, resolveLocale, type LocaleParams } from "@/lib/page";
import { imageSizeOf } from "@/lib/imageSize";
import { analyticsLabels, trackerDownloadHref, trackerInstallHref } from "@/lib/analyticsLabels";
import { TRACKER2_CREATORS_PATH, TRACKER2_IMAGE, TRACKER2_IMAGE_FALLBACK, TRACKER2_PATH, tracker2Labels } from "@/lib/tracker2Labels";
import { TWITCH_SETUP_PATH } from "@/lib/twitchSetup";
import { tracker2SlideLabels } from "@/lib/tracker2Slide";
import Image from "next/image";
import { TrackerDownloadButton } from "@/components/TrackerDownloadButton";
import { JsonLd, breadcrumbs } from "@/components/JsonLd";
import { ANALYTICS_PUBLIC } from "@/lib/community/badges";
import { requireAnalyticsAccess } from "@/lib/community/analyticsAccess";
import { dropHreflang } from "@/lib/community/deckQuality";

/*
  /tracker-2 (03/12/2026): la pagina di OriginsMeta Tracker 2.0, che esce insieme alla versione 0.9 di Origins TCG.
  Pierluigi: "creiamo una pagina dedicata per il tracker 2.0 con le spiegazioni di che cosa fa (senza parlare delle api o
  dei file, non spieghiamo un cazzo che ci copiano subito)". Quindi che cosa fa per chi gioca e per chi trasmette, mai
  come: lo controlla tracker2Labels.test.ts con l'elenco delle parole vietate in otto lingue.

  Corta, da leggere in fretta: titolo con il download (lo stesso tasto di /tracker: la rotta che controlla l'accesso,
  l'indirizzo dello zip non è nella pagina) e la guida all'installazione di /tracker, le novità, la parte per chi
  trasmette (estensione Twitch, /twitch e /for-creators), "Ce l'hai già?", le domande (anche come FAQPage, come guide e
  news) e la dicitura "non affiliato a Koin Games". Grafica con le regole della home del 12/11: niente etichette in
  maiuscolo sopra i titoli, niente freccine nei link, un solo livello di cornice, numeri e note a penna.

  Si comporta come /tracker con ANALYTICS_PUBLIC (oggi acceso: statica e indicizzabile in tutte le lingue; spento, solo i
  ruoli della prova, noindex e fuori da hreflang e sitemap). Testi in src/lib/tracker2Labels.ts.
*/

/** La copertina della 2.0 se c'è già in public/, altrimenti quella del Tracker (la pagina è statica: si legge in build). */
function coverImage(): { src: string; size: { width: number; height: number } | undefined } {
  const size = imageSizeOf(TRACKER2_IMAGE);
  return size ? { src: TRACKER2_IMAGE, size } : { src: TRACKER2_IMAGE_FALLBACK, size: imageSizeOf(TRACKER2_IMAGE_FALLBACK) };
}

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  await requireAnalyticsAccess();
  const L = tracker2Labels[locale];
  const cover = coverImage();
  const meta = pageMeta(locale, TRACKER2_PATH, L.meta.title, L.meta.description, cover.src, {
    imageSize: cover.size,
    imageAlt: L.meta.imageAlt,
    noindex: !ANALYTICS_PUBLIC,
  });
  return ANALYTICS_PUBLIC ? meta : dropHreflang(meta);
}

export default async function Tracker2Page({ params }: { params: LocaleParams }) {
  const { locale } = await resolveLocale(params);
  await requireAnalyticsAccess();
  const L = tracker2Labels[locale];
  const x = analyticsLabels[locale];
  const path = href(locale, TRACKER2_PATH);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: L.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "OriginsMeta", path: href(locale) },
            { name: x.h1, path: href(locale, "/tracker") },
            { name: L.h1, path },
          ]),
          faqLd,
        ]}
      />

      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_340px]">
      <header className="min-w-0 max-w-3xl">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <h1 className="t-page text-sky">{L.h1}</h1>
          <span className="pen-note">{L.penNote}</span>
        </div>
        <p className="mt-4 text-pale">{L.lead}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <TrackerDownloadButton href={trackerDownloadHref(locale)} label={x.download.button} signInLabel={x.download.signIn} placement="tracker2" />
          <Link href={trackerInstallHref(locale)} className="link-mint text-sm font-bold">
            {x.download.guide}
          </Link>
        </div>
        <p className="mt-3 text-sm text-pale-muted">{L.needs}</p>
      </header>
        {/* Tre carte disegnate come le mostra l'app (le carte della slide in home, ritagliate): composizione nostra con le
            illustrazioni di Koin come contenuto. */}
        <Image
          src="/media/tracker-2-cards.webp"
          alt={tracker2SlideLabels[locale].alt}
          width={880}
          height={620}
          sizes="(min-width: 768px) 340px, 90vw"
          className="mx-auto h-auto w-full max-w-sm"
          priority
        />
      </div>

      <section className="mt-12" aria-labelledby="t2-new">
        <h2 id="t2-new" className="t-section">
          {L.news.title}
        </h2>
        <div className="card-night mt-4 p-5 sm:p-6">
          <ul className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
            {L.news.items.map((item) => (
              <li key={item.title} className="min-w-0">
                <h3 className="t-item text-sky">{item.title}</h3>
                <p className="mt-1 text-pale">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 max-w-3xl text-pale">
          {L.news.winrate}{" "}
          <Link href={href(locale, "/analytics")} className="link-mint whitespace-nowrap font-bold">
            {L.news.winrateLink}
          </Link>
        </p>
      </section>

      <section className="mt-12" aria-labelledby="t2-stream">
        <h2 id="t2-stream" className="t-section">
          {L.stream.title}
        </h2>
        <p className="mt-2 max-w-3xl text-pale">{L.stream.lead}</p>
        <div className="card-night mt-4 p-5 sm:p-6">
          <ul className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
            {L.stream.items.map((item) => (
              <li key={item.title} className="min-w-0">
                <h3 className="t-item text-sky">{item.title}</h3>
                <p className="mt-1 text-pale">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          <Link href={href(locale, TWITCH_SETUP_PATH)} className="link-mint font-bold">
            {L.stream.twitchLink}
          </Link>
          <Link href={href(locale, TRACKER2_CREATORS_PATH)} className="link-mint font-bold">
            {L.stream.creatorsLink}
          </Link>
        </p>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="t2-update">
        <h2 id="t2-update" className="t-section">
          {L.update.title}
        </h2>
        <ol className="mt-4 grid gap-4">
          {L.update.items.map((item, i) => (
            <li key={item} className="flex items-start gap-4">
              <span aria-hidden="true" className="pen-num w-8 shrink-0 text-center text-[2.4rem]">
                {i + 1}
              </span>
              <p className="text-pale">{item}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-pale">
          {L.update.newcomer}{" "}
          <Link href={trackerInstallHref(locale)} className="link-mint whitespace-nowrap font-bold">
            {x.download.guide}
          </Link>
        </p>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="t2-faq">
        <h2 id="t2-faq" className="t-section">
          {L.faq.title}
        </h2>
        <dl className="mt-4 grid gap-5">
          {L.faq.items.map((f) => (
            <div key={f.q}>
              <dt className="font-display text-lg font-bold text-chalk">{f.q}</dt>
              <dd className="mt-1 text-pale">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="mt-12 text-sm text-pale-muted">{x.koin.unofficial}</p>
    </div>
  );
}
