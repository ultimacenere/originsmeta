import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/IntentLink";
import { href } from "@/lib/i18n";
import { pageMeta, resolveLocale, type LocaleParams } from "@/lib/page";
import { activeCards, getCard } from "@/lib/data/cards";
import { getLocation } from "@/lib/data/locations";
import { locationSlugOfKey } from "@/lib/data/locationKeys";
import { requireAnalyticsAccess } from "@/lib/community/analyticsAccess";
import { dropHreflang } from "@/lib/community/deckQuality";
import { analyticsSectionsLabels } from "@/lib/analyticsSectionsLabels";
import { analyticsMatchLabels } from "@/lib/analyticsMatchLabels";
import { loadMatchStats, loadSections, type SearchParams } from "@/lib/community/analyticsSections";
import { byPrudent } from "@/lib/tracker/sections";
import { fmtInt, pct, shortName } from "@/lib/tracker/snapshot";
import { locationNews } from "@/lib/locationNews";
import { Band, Head, SecHead, fill, rich } from "@/components/analytics/sections/parts";
import { LocationBoard, type BoardLocation } from "@/components/analytics/sections/locations/LocationBoard";
import "@/components/analytics/sections/locations/locations.css";

/*
  Sezione «Luoghi» di Analytics (posti vuoti dal 27/11/2026, riempita l'11/12/2026: Pierluigi, "Riempile di dati"): per
  ogni luogo quanto esce, quali Leggendarie rendono sopra e sotto il loro solito (contate a due lati, sulle stesse
  partite con i luoghi registrati) e quali carte vincono giocate nella sua corsia; poi dove si rompe la prima barriera.
  Un luogo che il sito non conosce (locationKeys.ts) non si mostra. Mai il numero di giocatori.
*/

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  await requireAnalyticsAccess();
  const L = analyticsMatchLabels[locale].locations;
  return dropHreflang(pageMeta(locale, "/analytics/locations", `${L.title} · Analytics`, L.description, undefined, { noindex: true }));
}

/** Partite minime per dire che una Leggendaria o una carta su un luogo va meglio o peggio. */
const MIN_GAMES = 5;

export default async function LocationsPage({ params, searchParams }: { params: LocaleParams; searchParams: SearchParams }) {
  const { locale } = await resolveLocale(params);
  await requireAnalyticsAccess();
  const C = analyticsSectionsLabels[locale].common;
  const L = analyticsMatchLabels[locale].locations;
  const sez = await loadSections(searchParams);
  const stats = sez ? await loadMatchStats(sez.cur.patch) : null;
  const P = (r: number) => pct(r, locale, 0);
  const games = (v: number) => (v === 1 ? C.gamesOne : fill(C.games, { n: fmtInt(v, locale) }));
  const name = (slug: string) => getCard(slug)?.name ?? slug;

  const list = (stats?.locations ?? []).flatMap((l) => {
    const loc = getLocation(locationSlugOfKey[l.key] ?? "");
    return loc ? [{ ...l, loc, legs: l.legendaries.map((x) => ({ ...x, delta: x.here.r - x.usual.r })) }] : [];
  });
  const all = (
    <p className="mt-6">
      <Link href={href(locale, "/locations")} className="link-mint font-bold">
        {L.linkText}
      </Link>
    </p>
  );

  if (!stats || !list.length)
    return (
      <Band top tone="stage">
        <SecHead as="h1" title={L.title} brief={[sez ? L.waiting : C.unavailable]} />
        {all}
      </Band>
    );

  /* le cose da sapere: gli scarti più grandi fra quelli con almeno 20 partite */
  const brief: ReactNode[] = [];
  const pairs = list.flatMap((l) => l.legs.filter((x) => x.here.games >= 20).map((x) => ({ ...x, loc: l.loc.name }))).sort((a, b) => b.delta - a.delta);
  const best = pairs[0];
  const worst = pairs[pairs.length - 1];
  if (best && best.delta > 0) brief.push(rich(L.best, { leg: name(best.slug), name: best.loc, p: P(best.here.r), usual: P(best.usual.r) }));
  if (worst && worst.delta < 0) brief.push(rich(L.worst, { leg: name(worst.slug), name: worst.loc, p: P(worst.here.r), usual: P(worst.usual.r) }));
  const fb = stats.totals?.firstBreak;
  if (fb && fb.games >= 20) brief.push(rich(L.breaker, { p: P(fb.r) }));
  if (stats.totals) brief.push(rich(L.base, { games: games(stats.totals.games) }));

  // eslint-disable-next-line react-hooks/purity -- pagina resa sul server a ogni richiesta
  const now = Date.now();
  const board: BoardLocation[] = list.map((l) => ({
    slug: l.loc.slug,
    name: l.loc.name,
    effect: l.loc.effect[locale],
    share: fill(L.inGames, { p: P(l.share) }),
    href: `${href(locale, "/locations")}#${l.loc.slug}`,
    news: locationNews(l.loc, locale, now),
    legs: l.legs.map((x) => ({
      slug: x.slug,
      name: name(x.slug),
      art: getCard(x.slug)?.art ?? null,
      // sotto MIN_GAMES partite il confronto col solito non si fa: restano il numero e le partite
      delta: x.here.games >= MIN_GAMES ? Math.round(x.delta * 100) : null,
      n: x.here.games,
      // netto solo quando l'intervallo del luogo non contiene il solito
      sure: x.here.lo > x.usual.r || x.here.hi < x.usual.r,
      text: fill(L.here, { p: P(x.here.r), usual: P(x.usual.r) }),
      games: games(x.here.games),
    })),
    cards: l.cards
      .filter((c) => c.games >= MIN_GAMES)
      .sort(byPrudent)
      .slice(0, 3)
      .map((c) => ({ slug: c.slug, name: name(c.slug), href: href(locale, `/cards/${c.slug}`), wr: P(c.r), games: games(c.games) })),
  }));
  // tutte le Leggendarie, anche quelle ancora senza partite: fino all'11/12 il menu elencava solo quelle con 5 partite su un luogo
  const legendaries = activeCards
    .filter((c) => c.legendary)
    .map((c) => ({ slug: c.slug, name: c.name, short: shortName(c.name), src: c.image, thumb: c.thumb }))
    .sort((a, b) => a.name.localeCompare(b.name, "en"));

  const breaks = list
    .filter((l) => l.firstBroken !== null && l.games >= MIN_GAMES)
    .sort((a, b) => (b.firstBroken ?? 0) - (a.firstBroken ?? 0))
    .slice(0, 10);

  return (
    <>
      <Band top tone="stage">
        <SecHead as="h1" title={L.title} brief={brief} />
        <LocationBoard
          locations={board}
          legendaries={legendaries}
          labels={{ pick: L.pick, pickAll: L.pickAll, pickHint: L.pickHint, noLeg: L.noLeg, search: L.search, none: L.none, better: L.better, worse: L.worse, cards: L.cards, showAll: fill(L.showAll, { n: board.length }) }}
        />
        {all}
      </Band>
      {breaks.length ? (
        <Band tone="deep">
          <Head title={L.breakTitle} lead={L.breakLead} />
          <ol className="lc-breaks">
            {breaks.map((l) => (
              <li key={l.key}>
                <span className="font-display font-semibold text-chalk">{l.loc.name}</span>
                <span className="lc-break-bar" aria-hidden="true">
                  <i style={{ width: `${(l.firstBroken ?? 0) * 100}%` }} />
                </span>
                <span className="text-sm text-pale">{rich(L.first, { p: P(l.firstBroken ?? 0) })}</span>
              </li>
            ))}
          </ol>
        </Band>
      ) : null}
    </>
  );
}
