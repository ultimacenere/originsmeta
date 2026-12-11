import type { Metadata } from "next";
import Link from "@/components/IntentLink";
import { href, siteUrl } from "@/lib/i18n";
import { pageMeta, resolveLocale, type LocaleParams } from "@/lib/page";
import { getCard, patchLabel } from "@/lib/data/cards";
import { countByTag, locationTagLabels, locationTags, locationsByName, locationsPatch, locationsVerified } from "@/lib/data/locations";
import { locationNews } from "@/lib/locationNews";
import { LocationExplorer, type ExplorerLocation } from "@/components/LocationExplorer";
import { JsonLd, breadcrumbs, collectionPage, videoGameId } from "@/components/JsonLd";
import { AdSlot } from "@/components/ads/AdSlot";
import { adsLabels } from "@/lib/adsLabels";

/*
  I Luoghi (23/09/2026). Pagina statica come il database carte: i dati stanno in src/lib/data/locations.ts e non
  vengono da Supabase. L'elenco è esplorabile nel browser (ricerca e filtri, `LocationExplorer`), ma parte già
  scritto nell'HTML, quindi i motori di ricerca lo leggono tutto.
*/

/** Una volta al giorno: il segnalino NEW dei luoghi si spegne da solo (locationNews.ts). */
export const revalidate = 86400;

/** Il filtro dei luoghi entrati con la patch dell'elenco (`since` di locations.ts). */
const FRESH = "fresh";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return pageMeta(locale, "/locations", dict.locations.title, dict.locations.description);
}

export default async function LocationsPage({ params }: { params: LocaleParams }) {
  const { locale, dict: d } = await resolveLocale(params);
  const t = d.locations;
  const counts = countByTag();
  // eslint-disable-next-line react-hooks/purity -- pagina generata sul server, una volta al giorno
  const now = Date.now();

  const list: ExplorerLocation[] = locationsByName.map((l) => ({
    slug: l.slug,
    name: l.name,
    effect: l.effect[locale],
    effectEn: locale !== "en" && l.effect.en !== l.effect[locale] ? l.effect.en : undefined,
    news: locationNews(l, locale, now),
    tags: l.since ? [FRESH, ...l.tags] : l.tags,
    cards: (l.cards ?? []).flatMap((slug) => {
      const card = getCard(slug);
      return card ? [{ slug, name: card.name, href: href(locale, `/cards/${slug}`) }] : [];
    }),
  }));

  // i luoghi dell'ultima patch per primi fra i filtri (11/12/2026)
  const fresh = list.filter((l) => l.tags.includes(FRESH)).length;
  const tags = [
    ...(fresh ? [{ id: FRESH, label: t.fresh.replace("{patch}", patchLabel(locationsPatch, locale)), count: fresh, fresh: true }] : []),
    ...locationTags.filter((id) => counts[id] > 0).map((id) => ({ id: id as string, label: locationTagLabels[id][locale], count: counts[id] })),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "OriginsMeta", path: href(locale) },
            { name: t.title, path: href(locale, "/locations") },
          ]),
          collectionPage({
            locale,
            path: href(locale, "/locations"),
            name: t.title,
            description: t.description,
            // le voci dell'elenco sono i luoghi stessi, ognuno con la sua ancora
            items: locationsByName.map((l) => ({ name: l.name, path: `${href(locale, "/locations")}#${l.slug}` })),
            about: videoGameId,
          }),
        ]}
      />
      <p className="kicker text-mint">{d.nav.cards}</p>
      {/* H1 con il nome del gioco e il numero dei luoghi, dai dati (piano SEO del 25/09/2026: prima era solo "Locations") */}
      <h1 className="t-page mt-2">{t.headline.replace("{n}", String(locationsByName.length))}</h1>
      <p className="mt-4 max-w-3xl text-chalk-muted">{t.intro.replace("{n}", String(locationsByName.length))}</p>

      {/* Come funzionano, in tre righe: chi arriva da una ricerca deve capirlo senza aprire la guida */}
      <div className="card-night mt-6 grid max-w-4xl grid-cols-1 gap-4 p-5 sm:grid-cols-3">
        {t.facts.map((f) => (
          <p key={f} className="text-sm text-pale">
            {f}
          </p>
        ))}
      </div>

      <AdSlot slot="top" shape="banner" label={adsLabels[locale].label} />
      <div className="mt-8">
        <LocationExplorer
          locations={list}
          tags={tags}
          labels={{
            search: t.search,
            searchPlaceholder: t.searchPlaceholder,
            all: d.common.all,
            results: t.results,
            noResults: t.noResults,
            related: t.related,
            clear: t.clear,
          }}
        />
      </div>

      <div className="felt-panel mt-10 max-w-4xl p-5 text-sm text-chalk-muted">
        <p>
          {t.source.replace("{patch}", patchLabel(locationsPatch, locale))}{" "}
          {locationsVerified ? t.verified.replace("{n}", String(locationsVerified.count)) : t.notVerified}
        </p>
        {/* 0.9 dell'08/12/2026: cinque effetti nuovi, Training Dojo fuori dai pool, i luoghi nuovi */}
        <p className="mt-3">{t.update09}</p>
        {/* Patch 0.7 del 29/09/2026: i luoghi hanno una rarità, ma le patch notes non dicono quale; va qui e non fra i fatti (griglia a tre) */}
        <p className="mt-3">{t.rarity}</p>
        <p className="mt-3">
          <Link href={href(locale, "/guides/origins-tcg-locations")} className="link-mint font-bold">
            {t.guideCta} →
          </Link>
        </p>
      </div>

      <p className="mt-6 text-xs text-chalk-muted">
        {d.common.notAffiliated} <span className="sr-only">{siteUrl}</span>
      </p>
    </div>
  );
}
