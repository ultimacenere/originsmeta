import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/IntentLink";
import { notFound } from "next/navigation";
import { formatDate, getDictionary, href, type Locale } from "@/lib/i18n";
import { pageMeta, pageTitleWith } from "@/lib/page";
import { dropHreflang } from "@/lib/community/deckQuality";
import { activeCards, getCard, patchLabel, patchOrder, patches, sagas, type SagaId } from "@/lib/data/cards";
import { MARKET_CRON_MINUTES, MARKET_SOURCES, STEAM_PAGE_SIZE, formatMoney, iconUrl, listingUrl, tickOf, type MarketSourceId } from "@/lib/market/market";
import { marketCiteLabels, marketCiteNumbers } from "@/lib/marketCiteLabels";
import { loadMarketBoard, loadMarketItem, type MarketStatus } from "@/lib/market/queries";
import { attachShopQuotes, loadMarketSources, loadShopPrices, shopPriceCount } from "@/lib/market/sources";
import { marketEntries } from "@/lib/market/entries";
import { attachSales, marketSummary } from "@/lib/market/sales";
import { loadDepthBoard, loadGrades, loadItemSales, loadOfferReads } from "@/lib/market/salesQueries";
import { enoughSales, itemDescription, itemTitle, pieceName } from "@/lib/market/seo";
import { attachGrades, hasGrades } from "@/lib/market/grades";
import { liveOffers, lowGrades } from "@/lib/market/offers";
import { marketGradeLabels } from "@/lib/marketGradeLabels";
import { marketOfferLabels } from "@/lib/marketOfferLabels";
import { marketSalesLabels } from "@/lib/marketSalesLabels";
import { boardFacets } from "@/lib/market/filters";
import { marketAppLabels } from "@/lib/marketAppLabels";
import { marketAlertLabels } from "@/lib/marketAlertLabels";
import { marketAccess } from "@/lib/market/access";
import { MARKET_PUBLIC } from "@/lib/community/badges";
import { MARKET_MEMBERS_ONLY } from "@/lib/membersOnly";
import { fillMarket, marketLabels } from "@/lib/marketLabels";
import { JsonLd, breadcrumbs } from "@/components/JsonLd";
import { PageNotes } from "@/components/PageNotes";
import { ItemPrices } from "./ItemPrices";
import { AlertButton } from "./AlertButton";
import { SalesChart } from "./SalesChart";
import { ItemStory, type StoryContext, type StoryTwin } from "./ItemStory";
import { ReadAgo } from "./ReadAgo";
import { ItemGradesSection } from "./Grades";
import { ItemBook, ItemSalesStrip, SummaryCells } from "./Sales";
import { marketGroupLabels } from "@/lib/marketGroupLabels";
import { Showcase, type ShowcaseNames } from "./Showcase";

/**
 * Pagine del tracker dei prezzi del mercato di Steam (17/10/2026): la vetrina e la scheda di ogni pezzo, per Origins TCG
 * (/market, /market/<oggetto>) e per la controfigura (/market/demo, /market/demo/<oggetto>: dal 18/10/2026 la
 * collezione Dreams & Nightmares di Counter-Strike 2, per provare il motore). Dal 28/11/2026 (Pierluigi, sulle cinque
 * proposte del Mercato: "vorrei il tool composto dalla vetrina e la scheda che racconta per ogni carta, quindi vetrina
 * principale, con anche una ricerca carta magari, poi cliccando sulla carta si finisce in la scheda che racconta") il
 * tabellone a tabella è diventato la vetrina (Showcase.tsx) e la scheda racconta il pezzo (ItemStory.tsx). ISR
 * (`revalidate` nelle rotte), letture in src/lib/market/queries.ts. Indicizzazione: la vetrina di Origins solo con
 * almeno un oggetto, le schede di Origins solo con abbastanza vendite (13/12/2026, `enoughSales` di market/seo.ts, la
 * stessa regola della sitemap), tutta la controfigura mai (noindex, fuori da hreflang e sitemap).
 */

/** Apertura degli scambi con l'Accesso anticipato, 0.8 (post Steam del 27/10/2026 alle 18:08 UTC, news origins-tcg-early-access-0-8). */
const EARLY_ACCESS_AT = "2026-10-27T18:08:00Z";

const basePath = (source: MarketSourceId) => (source === "standin" ? "/market/demo" : "/market");
const latestFx = (fx: { usdPerEur: number }[]) => (fx.length ? fx[fx.length - 1].usdPerEur : null);

export async function marketBoardMeta(locale: Locale, source: MarketSourceId): Promise<Metadata> {
  const x = marketLabels[locale].meta;
  if (source === "standin") return dropHreflang(pageMeta(locale, basePath(source), x.demoTitle, x.demoDescription, undefined, { noindex: true }));
  // in prova riservata (MARKET_PUBLIC spento) anche il tabellone di Origins è noindex, per tutti
  if (!MARKET_PUBLIC) return dropHreflang(pageMeta(locale, basePath(source), x.title, x.description, undefined, { noindex: true }));
  const board = await loadMarketBoard(source);
  const indexable = Boolean(board?.items.length);
  const meta = pageMeta(locale, basePath(source), x.title, x.description, undefined, { noindex: !indexable });
  return indexable ? meta : dropHreflang(meta);
}

/** I segni sul grafico della scheda: l'apertura degli scambi e le patch di bilanciamento (solo Origins). */
function marketContext(locale: Locale): StoryContext[] {
  const out: StoryContext[] = [{ t: Date.parse(EARLY_ACCESS_AT), label: marketLabels[locale].story.earlyAccess, patch: false }];
  for (const id of patchOrder) {
    const p = patches[id];
    const t = Date.parse(p.at ?? `${p.date}T12:00:00Z`);
    if (Number.isFinite(t)) out.push({ t, label: patchLabel(id, locale), patch: true });
  }
  return out;
}

function StatusLine({ locale, status, live }: { locale: Locale; status: MarketStatus | null; live: boolean }) {
  const s = marketLabels[locale].status;
  const min = { min: MARKET_CRON_MINUTES };
  // con più pagine di quante ne legge un passaggio del cron (circa 30) un giro ne richiede più d'uno: lo si dice
  const rounds = status?.total ? Math.ceil(status.total / (STEAM_PAGE_SIZE * 30)) : 1;
  return (
    <div className="mt-4 max-w-3xl text-sm text-pale">
      <p>{live ? fillMarket(s.live, min) : `${s.closed} ${fillMarket(s.checking, min)}`}</p>
      {live && rounds > 1 ? <p className="mt-1 text-pale-muted">{fillMarket(s.sweep, { min: rounds * MARKET_CRON_MINUTES })}</p> : null}
      <p className="mt-1 text-pale-muted">
        {status?.lastPageAt ? (
          <>
            {s.lastCheck} <ReadAgo iso={status.lastPageAt} locale={locale} utcLabel={s.utc} />
          </>
        ) : (
          s.neverChecked
        )}
      </p>
    </div>
  );
}

/** "Ultima lettura 3 minuti fa", a destra nel riepilogo. */
function ReadCell({ locale, at }: { locale: Locale; at: string | null | undefined }) {
  const l = marketLabels[locale];
  return at ? (
    <div className="is-read">
      <dt>{l.showcase.lastRead}</dt>
      <dd>
        <ReadAgo iso={at} locale={locale} utcLabel={l.status.utc} />
      </dd>
    </div>
  ) : null;
}

/**
 * La frase da citare (20/12/2026, analisi SEO/GEO): data e ora della lettura, pezzi in vendita, offerte e forbice dei
 * prezzi più bassi, nel testo della pagina, perché Google e le AI abbiano un numero datato di Origins TCG da riportare.
 */
function CiteLine({ locale, items, at }: { locale: Locale; items: readonly { price: number | null; listings: number }[]; at: string | null | undefined }) {
  const x = marketCiteNumbers(items);
  if (!x || !at || !Number.isFinite(Date.parse(at))) return null;
  const c = marketCiteLabels[locale];
  const nf = new Intl.NumberFormat(locale);
  const iso = new Date(at).toISOString();
  const text = fillMarket(c.text, {
    day: formatDate(locale, iso.slice(0, 10)),
    time: iso.slice(11, 16),
    n: nf.format(x.n),
    listings: nf.format(x.listings),
    min: formatMoney(x.min, "USD", locale),
    max: formatMoney(x.max, "USD", locale),
  });
  return (
    <section aria-labelledby="market-cite" className="mt-8 max-w-3xl">
      <h2 id="market-cite" className="t-section">
        {c.title}
      </h2>
      <p className="mt-2 text-sm text-pale">{text}</p>
    </section>
  );
}

function Notes({ locale }: { locale: Locale }) {
  const l = marketLabels[locale];
  return (
    <PageNotes>
      <section aria-labelledby="market-notes" className="max-w-3xl">
        <h2 id="market-notes" className="t-section">
          {l.notes.title}
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-pale">
          {[...l.notes.points, marketOfferLabels[locale].tick.note].map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-pale">
          {l.soon.when}{" "}
          <Link href={href(locale, "/news/origins-sets-alpha-edition-grading")} className="link-mint">
            {l.soon.sets}
          </Link>
          {" · "}
          <Link href={href(locale, "/guides/collector-economy")} className="link-mint">
            {l.soon.guide}
          </Link>
        </p>
      </section>
    </PageNotes>
  );
}

function DemoBanner({ locale }: { locale: Locale }) {
  const l = marketLabels[locale];
  return (
    <div className="felt-panel-mint mb-6 flex flex-wrap items-center justify-between gap-3 p-4 text-sm text-pale">
      <p className="min-w-0 flex-1 basis-72">{l.demo.banner}</p>
      <Link href={href(locale, "/market")} className="btn btn-ghost text-xs">
        {l.demo.back}
      </Link>
    </div>
  );
}

/** Pagina per chi non può ancora aprire il Mercato (prova riservata): titolo, lucchetto, due righe. */
function MarketLocked({ locale }: { locale: Locale }) {
  const l = marketLabels[locale];
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="kicker flex items-center gap-2 text-gold">
        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor" stroke="none" />
          <path d="M5.2 7V5.2a2.8 2.8 0 0 1 5.6 0V7" strokeLinecap="round" />
        </svg>
        {l.locked.kicker}
      </p>
      <h1 className="t-page mt-3">{l.h1}</h1>
      <p className="mt-4 text-pale">{l.locked.text}</p>
      <Link href={href(locale)} className="btn btn-ghost mt-6 inline-flex text-xs">
        {l.locked.back}
      </Link>
    </div>
  );
}

export async function MarketBoardPage({ locale, source }: { locale: Locale; source: MarketSourceId }) {
  const l = marketLabels[locale];
  if (!(await marketAccess())) return <MarketLocked locale={locale} />;
  const [sources, depth, grades, reads] = await Promise.all([loadMarketSources(source), source === "origins" ? loadDepthBoard() : null, source === "origins" ? loadGrades() : [], source === "origins" ? loadOfferReads() : null]);
  const board = sources.steam;
  const demo = source === "standin";
  const path = href(locale, basePath(source));
  const items = board?.items ?? [];
  // i pezzi con il prezzo dell'OmniMeta Shop, dove c'è (fase 2, 09/12/2026): il confronto in dollari con l'ultimo cambio
  // il grado della copia più economica, quella del prezzo mostrato (14/12/2026, Pierluigi: "perché nel board non c'è la gradazione?")
  const readAt = board?.status?.lastPageAt;
  const low = reads ? lowGrades(liveOffers(items, reads.graded, new Map(), readAt ? Date.parse(readAt) : null)) : new Map<string, string>();
  const entries = attachGrades(attachSales(attachShopQuotes(marketEntries(items, source, locale), sources.shop.quotes, board ? latestFx(board.fx) : null), depth ?? []), grades).map((e) => ({ ...e, lowGrade: e.price === null ? null : (low.get(e.hash) ?? null) }));
  const summary = depth ? marketSummary(depth, items) : null;
  const facets = boardFacets(entries, locale);
  // le saghe con il loro nome nella lingua della pagina
  facets.sagas = facets.sagas.map((o) => ({ ...o, label: sagas[o.value as SagaId]?.[locale] ?? o.label })).sort((a, b) => a.label.localeCompare(b.label, locale));
  const common = getDictionary(locale).common;
  const names: ShowcaseNames = {
    rarities: { common: common.common, rare: common.rare, epic: common.epic, legendary: common.legendary },
    types: { unit: common.unit, spell: common.spell },
    kinds: demo ? l.board.demoKinds : l.board.kinds,
  };
  const h1 = demo ? l.demoH1 : l.h1;
  const first = items.map((it) => it.first_seen).filter(Boolean).sort()[0];
  return (
    // a tutta larghezza come «In vendita» (13/12/2026, Pierluigi)
    <div className="px-4 py-5 sm:px-6 2xl:px-10">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "OriginsMeta", path: href(locale) },
            ...(demo ? [{ name: l.h1, path: href(locale, "/market") }] : []),
            { name: h1, path },
          ]),
        ]}
      />
      {demo ? <DemoBanner locale={locale} /> : null}
      {/* il titolo lo ha sostituito il listino (13/12/2026, Pierluigi): resta per Google e per i lettori di schermo */}
      <h1 className={demo ? "t-page" : "sr-only"}>{h1}</h1>
      {!board ? (
        <p className="felt-panel-mint mt-6 max-w-3xl p-6 text-pale">{l.status.unavailable}</p>
      ) : items.length ? null : (
        <StatusLine locale={locale} status={board.status} live={false} />
      )}

      {items.length ? (
        <div className={demo ? "mt-6" : ""}>
          <Showcase
            items={entries}
            facets={facets}
            names={names}
            cards={source === "origins" ? activeCards.map((c) => ({ slug: c.slug, name: c.name })) : []}
            shopCount={shopPriceCount(entries)}
            usdPerEur={latestFx(board!.fx)}
            locale={locale}
            groupLabels={marketGroupLabels[locale]}
            labels={{ showcase: l.showcase, board: l.board, currency: l.currency, app: marketAppLabels[locale] }}
            base={path}
            cardBase={href(locale, "/cards")}
            wide={demo}
            soldLabel={marketSalesLabels[locale].ticket}
            tick={marketOfferLabels[locale].tick}
            onSaleLabel={marketOfferLabels[locale].strip.n}
            allLabel={marketOfferLabels[locale].all}
            summary={
              <>
                {summary ? <SummaryCells locale={locale} summary={summary} usdPerEur={latestFx(board!.fx)} /> : null}
                <ReadCell locale={locale} at={board!.status?.lastPageAt} />
              </>
            }
            seen={first ? fillMarket(items.length === 1 ? l.showcase.seenOne : l.showcase.seen, { n: new Intl.NumberFormat(locale).format(items.length), day: formatDate(locale, first.slice(0, 10)) }) : null}
            gradeLabels={{ title: marketGradeLabels[locale].title, grade: marketGradeLabels[locale].grade, none: marketGradeLabels[locale].none, unread: marketGradeLabels[locale].unread }}
            alerts={{ href: href(locale, "/market/alerts"), label: marketAlertLabels[locale].button.label, aria: marketAlertLabels[locale].button.aria, demo }}
          />
        </div>
      ) : !demo ? (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section aria-labelledby="market-soon" className="card-night p-6">
            <h2 id="market-soon" className="t-section">
              {l.soon.title}
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-pale">
              {l.soon.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="market-demo" className="card-night flex flex-col p-6">
            <h2 id="market-demo" className="t-section">
              {l.demoLink.title}
            </h2>
            <p className="mt-3 flex-1 text-pale">{l.demoLink.text}</p>
            <Link href={href(locale, "/market/demo")} className="btn btn-primary mt-4 self-start">
              {l.demoLink.cta}
            </Link>
          </section>
        </div>
      ) : null}

      {source === "origins" && items.length ? <CiteLine locale={locale} items={items} at={board?.status?.lastPageAt} /> : null}
      <Notes locale={locale} />
    </div>
  );
}

export async function marketItemMeta(locale: Locale, source: MarketSourceId, slug: string): Promise<Metadata> {
  if (!(await marketAccess())) notFound();
  const data = await loadMarketItem(source, slug);
  if (!data) notFound();
  const path = `${basePath(source)}/${data.item.slug}`;
  const image = MARKET_SOURCES[source].icons && data.item.icon ? iconUrl(data.item.icon, 512) : undefined;
  if (source !== "origins") {
    const x = marketLabels[locale].meta;
    return dropHreflang(pageMeta(locale, path, pageTitleWith(data.item.name, x.itemSuffix), fillMarket(x.itemDescription, { name: data.item.name }), image, { noindex: true, imageAlt: data.item.name }));
  }
  const indexable = MARKET_PUBLIC && !MARKET_MEMBERS_ONLY && enoughSales((await loadItemSales(data.item.hash_name))?.lines);
  const [self, ...others] = marketEntries([data.item, ...data.siblings.map((s) => s.item)], source, locale);
  const name = pieceName(self, others);
  const meta = pageMeta(locale, path, itemTitle(locale, name), itemDescription(locale, name, self), image, { noindex: !indexable, imageAlt: data.item.name });
  return indexable ? meta : dropHreflang(meta);
}

export async function MarketItemPage({ locale, source, slug }: { locale: Locale; source: MarketSourceId; slug: string }) {
  const l = marketLabels[locale];
  // in prova riservata le schede degli oggetti, per chi non è admin, non esistono
  if (!(await marketAccess())) notFound();
  const [data, shopPrices] = await Promise.all([loadMarketItem(source, slug), loadShopPrices(source)]);
  if (!data) notFound();
  const { item } = data;
  const [sales, allGrades] = source === "origins" ? await Promise.all([loadItemSales(item.hash_name), loadGrades()]) : [null, []];
  // senza offerte adesso, i prezzi per grado letti prima non valgono più
  const grades = item.price !== null ? allGrades.find((g) => g.hash === item.hash_name && hasGrades(g.grades)) : undefined;
  const demo = source === "standin";
  const app = marketAppLabels[locale];
  const board = href(locale, basePath(source));
  const path = `${board}/${item.slug}`;
  const card = source === "origins" && item.card ? getCard(item.card) : undefined;
  const [self, ...others] = attachGrades(attachShopQuotes(marketEntries([item, ...data.siblings.map((s) => s.item)], source, locale), shopPrices.quotes, latestFx(data.fx)), allGrades);
  // il ritaglio nitido, se c'è; se no l'icona originale di Steam (200×200: le misure più grandi aggiungono solo margine)
  const image = self.art ? self.art : self.icon ? iconUrl(self.icon, demo ? 512 : 200) : self.fallback;
  const twins: StoryTwin[] = [
    { slug: self.slug, href: null, title: self.title, tags: self.tags, price: item.price, lastPrice: item.last_price, daily: data.daily, self: true },
    ...others.map((o, i) => ({ slug: o.slug, href: `${board}/${o.slug}`, title: o.title, tags: o.tags, price: o.price, lastPrice: o.lastPrice, daily: data.siblings[i].daily, self: false })),
  ];
  return (
    <div className="px-4 py-3 sm:px-6 2xl:px-10">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "OriginsMeta", path: href(locale) },
            { name: demo ? l.demoH1 : l.h1, path: board },
            { name: demo ? item.name : pieceName(self, others), path },
          ]),
        ]}
      />
      {demo ? <DemoBanner locale={locale} /> : null}
      <Link href={board} className="link-mint text-sm">
        ← {l.story.back}
      </Link>
      <div className="mt-2">
        <ItemStory
          locale={locale}
          labels={{ story: l.story, ranges: l.item.ranges, table: l.item.table, currency: l.currency.label, noOffers: l.board.noOffers }}
          name={item.name}
          family={self.title}
          price={item.price}
          listings={item.listings}
          hourly={data.hourly}
          daily={data.daily}
          readHours={data.readHours}
          fx={data.fx}
          usdPerEur={latestFx(data.fx)}
          now={data.at}
          readAt={data.status?.lastPageAt ?? null}
          context={source === "origins" ? marketContext(locale) : []}
          twins={twins}
          tick={tickOf(item.price, item.price_prev)}
          tickLabels={marketOfferLabels[locale].tick}
          head={
            <div key="head" className="mkt-hero">
              <div className={`mkt-hero-img ${demo ? "is-wide" : ""}`}>
                {image ? <Image src={image} alt={item.name} fill sizes="(min-width: 1024px) 170px, 110px" priority /> : null}
              </div>
              <div className="min-w-0">
                <h1 className="t-page break-words">{self.title}</h1>
                {self.tags.length || self.rarity ? (
                  <div className="mkt-tags mt-2">
                    {self.tags.map((t) => (
                      <span key={t} className="mkt-tag">
                        {t}
                      </span>
                    ))}
                    {self.rarity ? <span className="mkt-tag is-rarity">{self.rarity}</span> : null}
                  </div>
                ) : null}
                <p className="mt-2 break-words text-xs text-pale-muted">{item.name}</p>
                <div className="btn-row flex flex-wrap gap-2 pt-2">
                  <a href={listingUrl(MARKET_SOURCES[source], item.hash_name)} target="_blank" rel="nofollow noopener noreferrer" className="btn btn-ghost text-xs">
                    {l.item.onSteam}
                  </a>
                  {card ? (
                    <Link href={href(locale, `/cards/${card.slug}`)} className="btn btn-ghost text-xs">
                      {l.story.cardPage}
                    </Link>
                  ) : null}
                  <AlertButton alertsHref={href(locale, "/market/alerts")} slug={item.slug} demo={demo} name={self.title} label={marketAlertLabels[locale].button.label} aria={marketAlertLabels[locale].button.aria} />
                </div>
                {shopPrices.quotes.length ? (
                  <ItemPrices
                    entry={self}
                    gradeLabels={marketGradeLabels[locale]}
                    usdPerEur={latestFx(data.fx)}
                    locale={locale}
                    labels={{
                      pricesNow: app.source.pricesNow,
                      steam: app.source.steam,
                      shop: app.source.shop,
                      lowest: app.source.lowest,
                      shopLink: app.source.shopLink,
                      shopNone: app.source.shopNone,
                      steamSame: app.source.steamSame,
                      steamNoSame: app.source.steamNoSame,
                      noOffers: l.board.noOffers,
                      offers: l.showcase.offers,
                      offersOne: l.showcase.offersOne,
                    }}
                  />
                ) : null}
              </div>
            </div>
          }
          grades={grades ? <ItemGradesSection key="grades" locale={locale} data={grades} usdPerEur={latestFx(data.fx)} /> : null}
          strip={sales ? <ItemSalesStrip key="strip" locale={locale} sales={sales} fx={data.fx} now={data.at} /> : null}
          salesChart={
            sales?.lines.length ? (
              <SalesChart
                hours={sales.hours}
                days={sales.days}
                fx={data.fx}
                usdPerEur={latestFx(data.fx)}
                now={data.at}
                locale={locale}
                labels={marketSalesLabels[locale].chart}
                ranges={l.item.ranges}
                id="item-sales"
                compact
                key="sales"
              />
            ) : null
          }
          book={sales?.bookAt ? <ItemBook key="book" locale={locale} sales={sales} fx={data.fx} /> : null}
        />
      </div>

      <Notes locale={locale} />
    </div>
  );
}
