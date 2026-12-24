import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import Link from "@/components/IntentLink";
import { href, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/page";
import { patchLabel, patchOrder, patches } from "@/lib/data/cards";
import { dropHreflang } from "@/lib/community/deckQuality";
import { marketEntries } from "@/lib/market/entries";
import { BASE_SET, type MarketEntry } from "@/lib/market/filters";
import { MARKET_RANGES, fxFor, iconUrl, type MarketRange } from "@/lib/market/market";
import { liveOffers } from "@/lib/market/offers";
import { bidShare, breadth, daysOfStock, gradeSpread, groupRows, lastSalesDays, priceBands, spendShare } from "@/lib/market/overview";
import { loadMarketPulse } from "@/lib/market/overviewQueries";
import { loadMarketBoard } from "@/lib/market/queries";
import { marketSummary } from "@/lib/market/sales";
import { loadDepthBoard, loadOfferReads, loadSalesOverview } from "@/lib/market/salesQueries";
import { TAPE_MIN_CENTS } from "@/lib/market/tape";
import { marketGradeLabels } from "@/lib/marketGradeLabels";
import { marketGroupLabels } from "@/lib/marketGroupLabels";
import { fillMarket, marketLabels } from "@/lib/marketLabels";
import { marketOverviewLabels } from "@/lib/marketOverviewLabels";
import { marketSalesLabels } from "@/lib/marketSalesLabels";
import { JsonLd, breadcrumbs } from "@/components/JsonLd";
import { PageNotes } from "@/components/PageNotes";
import { Change } from "./Change";
import { GradeBadge } from "./GradeBadge";
import { MarketMoney } from "./currency";
import { MarketPulse, type PulsePiece } from "./MarketPulse";
import { MoneyMap, type MapPiece } from "./MoneyMap";
import { PriceBands } from "./PriceBands";
import { ReadAgo } from "./ReadAgo";
import { TopSales, type TopSale } from "./TopSales";
import "./market.css";

/**
 * La panoramica del Mercato, /market/overview (14/12/2026, Pierluigi: "riusciamo a creare un overview dashboard del market?
 * con tutti i dati possibili e anche i trend principali?"): il riquadro con le sei misure nel tempo (MarketPulse), le vendite
 * più alte (TopSales, 24/12/2026), i trend,
 * dove vanno i soldi, chi sale e chi scende, i totali per tipo, prezzo e grado. Solo dati già raccolti
 * per le altre pagine; finché il giro è a metà niente totali parziali. I conti stanno in src/lib/market/overview.ts.
 */

const LIST_ROWS = 8;
const pageNow = () => Date.now();

export async function marketOverviewMeta(locale: Locale): Promise<Metadata> {
  const m = marketOverviewLabels[locale].meta;
  const indexable = (await loadMarketPulse()).stock["24h"].points.length > 1;
  const meta = pageMeta(locale, "/market/overview", m.title, m.description, undefined, { noindex: !indexable });
  return indexable ? meta : dropHreflang(meta);
}

export async function MarketOverviewPage({ locale }: { locale: Locale }) {
  const L = marketOverviewLabels[locale];
  const l = marketLabels[locale];
  const chart = marketSalesLabels[locale].chart;
  const [board, depth, sales, reads, pulse] = await Promise.all([loadMarketBoard("origins"), loadDepthBoard(), loadSalesOverview(), loadOfferReads(), loadMarketPulse()]);
  const now = pageNow();
  const items = board?.items ?? [];
  const fx = board?.fx ?? [];
  const usdPerEur = fx.length ? fx[fx.length - 1].usdPerEur : null;
  const summary = depth && board ? marketSummary(depth, items) : null;
  const head = (
    <>
      <JsonLd
        data={[
          breadcrumbs([
            { name: "OriginsMeta", path: href(locale) },
            { name: l.h1, path: href(locale, "/market") },
            { name: L.h1, path: href(locale, "/market/overview") },
          ]),
        ]}
      />
      <h1 className="sr-only">{L.h1}</h1>
    </>
  );
  if (!summary || !depth || !sales || pulse.stock["24h"].points.length < 2)
    return (
      <div className="px-4 py-5 sm:px-6 2xl:px-10">
        {head}
        <p className="mt-4 max-w-3xl text-pale">{L.soon}</p>
      </div>
    );

  const int = (n: number) => new Intl.NumberFormat(locale).format(Math.round(n));
  const pct = (n: number, signed = true) => new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0, signDisplay: signed ? "exceptZero" : "never" }).format(n / 100);
  const dayName = (t: number) => new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(t));
  // «dall'8», «l'11»: in italiano l'articolo si elide davanti a 8 e 11
  const say = (text: string, v: Record<string, string>) => {
    const s = fillMarket(text, v);
    return locale === "it" ? s.replace(/\bdal (?=(?:8|11) )/g, "dall'").replace(/\bil (?=(?:8|11) )/g, "l'") : s;
  };

  const entries = marketEntries(items, "origins", locale);
  const byHash = new Map(entries.map((e) => [e.hash, e]));
  const deep = new Map(depth.map((d) => [d.hash, d]));
  const readAt = board?.status?.lastPageAt ?? null;
  const offers = liveOffers(items, reads.graded, reads.book, readAt ? Date.parse(readAt) : null);
  const image = (e: MarketEntry) => e.art ?? (e.icon ? iconUrl(e.icon, 200) : e.fallback);
  const tag = (e: MarketEntry) => e.tags.map((t) => t.replace(BASE_SET, "")).join(" · ");
  const change = (e: MarketEntry) => (e.listings > 0 && e.price !== null && e.price24h ? (e.price / e.price24h - 1) * 100 : null);

  // ---------- trend ----------
  const day24 = breadth(entries);
  const days = lastSalesDays(sales.days, now);
  const focus = spendShare(depth);
  const bid = bidShare(entries, depth);
  const stock = daysOfStock(summary.listings, depth.reduce((s, d) => s + d.sold7, 0));
  const grades = gradeSpread(offers);
  const best = grades.find((g) => g.times !== null);
  const times = (x: number) => `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(x)}×`;
  const tone = (n: number) => (n <= -0.5 ? "mkt-down" : n >= 0.5 ? "mkt-up" : undefined);
  const soldMove = days ? (days.day.n / days.before.n - 1) * 100 : 0;
  const facts: { id: string; value: ReactNode; text: string }[] = [
    ...(day24
      ? [
          {
            id: "breadth",
            value: (
              <>
                <span className="mkt-down">▼ {int(day24.down)}</span> <span className="mkt-up ml-2">▲ {int(day24.up)}</span>
              </>
            ),
            text: fillMarket(L.facts.breadth, { n: int(day24.flat) }),
          },
        ]
      : []),
    ...(days ? [{ id: "sales", value: pct(soldMove), text: say(L.facts.sales, { day: dayName(days.day.t), a: int(days.day.n), b: int(days.before.n) }) }] : []),
    ...(focus !== null ? [{ id: "focus", value: pct(focus, false), text: L.facts.focus }] : []),
    ...(bid !== null ? [{ id: "bid", value: pct(bid, false), text: L.facts.bid }] : []),
    ...(stock !== null ? [{ id: "stock", value: int(stock), text: L.facts.stock }] : []),
    ...(best ? [{ id: "grade", value: times(best.times!), text: fillMarket(L.facts.grade, { g: best.grade }) }] : []),
  ];

  // ---------- il riquadro in cima ----------
  const moving = new Set([...Object.values(pulse.stock), ...Object.values(pulse.sales)].flatMap((x) => Object.values(x.moves).flatMap((list) => list.map((m) => m.hash))));
  const pulsePieces: Record<string, PulsePiece> = Object.fromEntries(
    [...moving].flatMap((hash) => {
      const e = byHash.get(hash);
      return e ? [[hash, { href: href(locale, `/market/${e.slug}`), title: e.title, tag: tag(e), image: image(e) ?? null }]] : [];
    }),
  );
  const firstSale = Math.min(...sales.days.map((d) => d.t), now);
  const patchDays = patchOrder.flatMap((id) => {
    const t = Date.parse(patches[id].at ?? patches[id].date);
    return t >= firstSale ? [{ t, label: patches[id].label ? patchLabel(id, locale) : fillMarket(L.pulse.patch, { n: id }) }] : [];
  });
  const strip = marketSalesLabels[locale].strip;

  // ---------- vendite più alte ----------
  const fxMap = new Map(fx.map((f) => [f.day, f.usdPerEur]));
  const top = Object.fromEntries(
    MARKET_RANGES.map((r) => [
      r,
      pulse.top[r].flatMap((s): TopSale[] => {
        const e = byHash.get(s.hash);
        const rate = fxFor(new Date(s.t).toISOString().slice(0, 10), fxMap, usdPerEur);
        return e ? [{ href: href(locale, `/market/${e.slug}`), title: e.title, tag: tag(e), image: image(e) ?? null, t: s.t, price: s.price, n: s.n, rate }] : [];
      }),
    ]),
  ) as Record<MarketRange, TopSale[]>;
  const firstDay = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(firstSale));

  // ---------- mappa ----------
  const spent = depth.filter((d) => d.value7 > 0).sort((a, b) => b.value7 - a.value7);
  const pieces: MapPiece[] = spent.map((d) => {
    const e = byHash.get(d.hash);
    return { href: e ? href(locale, `/market/${e.slug}`) : null, title: e?.title ?? d.hash, tag: e ? tag(e) : "", cents: d.value7, pct: e ? change(e) : null };
  });

  // ---------- elenchi ----------
  const moved = entries.flatMap((e) => {
    const p = change(e);
    return p !== null && Math.abs(e.price! - e.price24h!) >= TAPE_MIN_CENTS ? [{ e, p }] : [];
  });
  const money = (cents: number | null) => <MarketMoney cents={cents} usdPerEur={usdPerEur} locale={locale} empty={l.board.noOffers} />;
  const moveEnd = (e: MarketEntry) => (
    <>
      <Change now={e.price} before={e.price24h} locale={locale} />
      <span className="block text-sm text-pale">{money(e.price)}</span>
    </>
  );
  const sold = marketSalesLabels[locale].top.row;
  const lists: { id: string; title: string; rows: { e: MarketEntry; end: ReactNode }[] }[] = [
    { id: "down", title: L.lists.down, rows: moved.filter((m) => m.p < 0).sort((a, b) => a.p - b.p).map(({ e }) => ({ e, end: moveEnd(e) })) },
    { id: "up", title: L.lists.up, rows: moved.filter((m) => m.p > 0).sort((a, b) => b.p - a.p).map(({ e }) => ({ e, end: moveEnd(e) })) },
    {
      id: "earn",
      title: L.lists.earn,
      rows: spent.flatMap((d) => {
        const e = byHash.get(d.hash);
        return e ? [{ e, end: <><b className="font-mono text-chalk">{money(d.value7)}</b><span className="block text-sm text-pale">{fillMarket(sold, { n: int(d.sold7) })}</span></> }] : [];
      }),
    },
    {
      id: "want",
      title: L.lists.want,
      rows: [...entries]
        .filter((e) => (deep.get(e.hash)?.buyOrders ?? 0) > 0)
        .sort((a, b) => deep.get(b.hash)!.buyOrders - deep.get(a.hash)!.buyOrders)
        .map((e) => ({ e, end: <><b className="font-mono text-chalk">{fillMarket(L.lists.wanted, { n: int(deep.get(e.hash)!.buyOrders) })}</b><span className="block text-sm text-pale">{money(e.price)}</span></> })),
    },
  ];

  const groups = groupRows(entries, depth);
  const topSpent = Math.max(...groups.map((g) => g.value7), 1);
  const topGrade = Math.max(...grades.map((g) => g.n), 1);
  const gradeLabels = marketGradeLabels[locale];

  return (
    <div className="mkt-ov px-4 py-5 sm:px-6 2xl:px-10">
      {head}
      <MarketPulse
        pulse={pulse}
        hours={sales.hours}
        days={sales.days}
        fx={fx}
        usdPerEur={usdPerEur}
        now={now}
        pieces={pulsePieces}
        patches={patchDays}
        locale={locale}
        labels={L.pulse}
        ranges={l.item.ranges}
        data={{ table: chart.table, time: chart.time, empty: chart.empty }}
      >
        <p className="mkt-pulse-foot">
          <span>
            <b>{money(summary.sellValue)}</b> {fillMarket(strip.offers, { n: int(summary.listings) })}
          </span>
          <span>
            <b>{money(summary.buyValue)}</b> {fillMarket(strip.orders, { n: int(summary.wanted) })}
          </span>
          {readAt ? (
            <span className="is-read">
              {l.showcase.lastRead}: <ReadAgo iso={readAt} locale={locale} utcLabel={l.status.utc} />
            </span>
          ) : null}
        </p>
      </MarketPulse>

      <TopSales sales={top} first={say(L.top.since, { day: firstDay })} locale={locale} labels={L.top} ranges={l.item.ranges} period={chart.time} />

      <section aria-labelledby="ov-facts">
        <h2 id="ov-facts" className="t-item">
          {L.facts.title}
        </h2>
        <ul className="mkt-ov-facts">
          {facts.map((f) => (
            <li key={f.id}>
              <b>{f.value}</b>
              <span>{f.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <MoneyMap id="ov-map" title={L.map.title} hint={L.map.hint} legend={L.map} aria={L.map.aria} pieces={pieces} more={L.map.more} usdPerEur={usdPerEur} locale={locale} />

      <div className="mkt-ov-lists">
        {lists.map((x) => (
          <section key={x.id} aria-labelledby={`ov-${x.id}`} className="min-w-0">
            <h2 id={`ov-${x.id}`} className="t-item">
              {x.title}
            </h2>
            {x.rows.length ? (
              <ol className="mkt-offers is-table mt-2">
                {x.rows.slice(0, LIST_ROWS).map(({ e, end }) => (
                  <li key={e.slug}>
                    <span className="mkt-thumb">{image(e) ? <Image src={image(e)!} alt="" fill sizes="44px" /> : null}</span>
                    <span className="mkt-row">
                      <span className="min-w-0 flex-1">
                        <Link href={href(locale, `/market/${e.slug}`)} prefetch={false} className="mkt-name hover:underline">
                          {e.title}
                        </Link>
                        <span className="block truncate text-xs text-pale-muted">{tag(e)}</span>
                      </span>
                      <span className="mkt-row-end">{end}</span>
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-2 text-sm text-pale-muted">{L.lists.none}</p>
            )}
          </section>
        ))}
      </div>

      <div className="mkt-ov-split">
        <section aria-labelledby="ov-types" className="min-w-0">
          <h2 id="ov-types" className="t-item">
            {L.types.title}
          </h2>
          <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-labelledby="ov-types">
            <table className="mkt-sales-table mkt-ov-table">
              <thead>
                <tr>
                  {[L.types.type, L.types.spent, L.types.sold, L.types.sell, L.types.listings, L.types.pieces, L.types.change].map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {groups.map((g) => (
                  <tr key={g.group}>
                    <th scope="row">{marketGroupLabels[locale].names[g.group]}</th>
                    <td className="is-bar">
                      <i style={{ width: `${(g.value7 / topSpent) * 100}%` }} aria-hidden="true" />
                      {money(g.value7)}
                    </td>
                    <td>{int(g.sold7)}</td>
                    <td>{money(g.sellValue)}</td>
                    <td>{int(g.listings)}</td>
                    <td>{int(g.pieces)}</td>
                    <td>{g.change === null ? "—" : <span className={tone(g.change)}>{pct(g.change)}</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section aria-labelledby="ov-bands" className="min-w-0">
          <h2 id="ov-bands" className="t-item">
            {L.bands.title}
          </h2>
          <PriceBands counts={{ USD: priceBands(offers, "USD", usdPerEur), EUR: priceBands(offers, "EUR", usdPerEur) }} labels={L.bands} locale={locale} />
        </section>
        {grades.length ? (
          <section aria-labelledby="ov-grades" className="min-w-0">
            <h2 id="ov-grades" className="t-item">
              {L.grades.title}
            </h2>
            <table className="mkt-sales-table mkt-ov-table is-tight mt-2">
              <thead>
                <tr>
                  {[L.grades.grade, L.grades.listings, L.grades.times].map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {grades.map((g) => (
                  <tr key={g.grade}>
                    <th scope="row">
                      <GradeBadge grade={g.grade} labels={gradeLabels} />
                    </th>
                    <td className="is-bar">
                      <i style={{ width: `${(g.n / topGrade) * 100}%` }} aria-hidden="true" />
                      {int(g.n)}
                    </td>
                    <td>{g.times === null ? "—" : times(g.times)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ) : null}
      </div>

      <PageNotes>
        <section aria-labelledby="ov-notes" className="max-w-3xl">
          <h2 id="ov-notes" className="t-section">
            {l.notes.title}
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-pale">
            {[...L.notes, ...marketSalesLabels[locale].notes, l.notes.points[1]].map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      </PageNotes>
    </div>
  );
}
