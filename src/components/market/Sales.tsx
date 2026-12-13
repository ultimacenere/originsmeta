import type { Metadata } from "next";
import Link from "@/components/IntentLink";
import { href, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/page";
import { dropHreflang } from "@/lib/community/deckQuality";
import { marketEntries } from "@/lib/market/entries";
import { fxFor, iconUrl } from "@/lib/market/market";
import { loadMarketBoard } from "@/lib/market/queries";
import { attachSales, marketSummary, soldSince, type BookSide, type MarketSummary } from "@/lib/market/sales";
import { loadDepthBoard, loadSalesOverview, type ItemSales } from "@/lib/market/salesQueries";
import type { MarketEntry } from "@/lib/market/filters";
import { fillMarket, marketLabels } from "@/lib/marketLabels";
import { marketSalesLabels } from "@/lib/marketSalesLabels";
import { JsonLd, breadcrumbs } from "@/components/JsonLd";
import { PageNotes } from "@/components/PageNotes";
import { CurrencySwitch, MarketMoney } from "./currency";
import { ReadAgo } from "./ReadAgo";
import { SalesChart } from "./SalesChart";
import { RowThumb, ViewArea } from "./view";

/**
 * Vendite e ordini di acquisto del Mercato (13/12/2026, Pierluigi: "parti con vendite e ordini di acquisto"): il riepilogo
 * in testa alla vetrina, la pagina /market/sales (grafico, ultime vendite, più venduti) e il riquadro nella scheda di ogni
 * pezzo. Solo Origins; finché il database non ha le tabelle o le letture sono a metà, niente totali parziali.
 */

type Fx = { day: string; usdPerEur: number }[];
const latestRate = (fx: Fx) => (fx.length ? fx[fx.length - 1].usdPerEur : null);
const dayOf = (t: number) => new Date(t).toISOString().slice(0, 10);
const int = (n: number, locale: Locale) => new Intl.NumberFormat(locale).format(n);
/** L'ora in cui la pagina è stata scritta (ISR): gli intervalli del grafico si contano da qui, uguali nel server e nel browser. */
const pageNow = () => Date.now();

/** Quattro numeri in fila: venduti e spesi in 24 ore, valore in vendita, valore degli ordini di acquisto. */
export function SalesStrip({ locale, summary, usdPerEur, link = false }: { locale: Locale; summary: MarketSummary; usdPerEur: number | null; link?: boolean }) {
  const s = marketSalesLabels[locale].strip;
  const money = (cents: number) => <MarketMoney cents={cents} usdPerEur={usdPerEur} locale={locale} />;
  const cells: [React.ReactNode, string][] = [
    [int(summary.sold24, locale), s.sold24],
    [money(summary.value24), s.value24],
    [money(summary.sellValue), fillMarket(s.offers, { n: int(summary.listings, locale) })],
    [money(summary.buyValue), fillMarket(s.orders, { n: int(summary.wanted, locale) })],
  ];
  return (
    <section aria-label={s.label} className="mt-6">
      <dl className="mkt-strip">
        {cells.map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {link ? (
        <Link href={href(locale, "/market/sales")} className="link-mint mt-3 inline-block text-sm">
          {s.all}
        </Link>
      ) : null}
    </section>
  );
}

function Thumb({ entry }: { entry: MarketEntry | undefined }) {
  const src = entry ? (entry.art ?? (entry.icon ? iconUrl(entry.icon, 200) : entry.fallback)) : null;
  return <RowThumb src={src} />;
}

function SaleName({ entry, hash, locale }: { entry: MarketEntry | undefined; hash: string; locale: Locale }) {
  return (
    <span className="min-w-0 flex-1">
      {entry ? (
        <Link href={href(locale, `/market/${entry.slug}`)} prefetch={false} className="mkt-name hover:underline">
          {entry.title}
        </Link>
      ) : (
        <span className="mkt-name">{hash}</span>
      )}
      {entry?.tags.length ? <span className="block text-xs text-pale-muted">{entry.tags.join(" · ")}</span> : null}
    </span>
  );
}

export async function marketSalesMeta(locale: Locale): Promise<Metadata> {
  const m = marketSalesLabels[locale].meta;
  const indexable = Boolean((await loadSalesOverview())?.latest.length);
  const meta = pageMeta(locale, "/market/sales", m.title, m.description, undefined, { noindex: !indexable });
  return indexable ? meta : dropHreflang(meta);
}

export async function MarketSalesPage({ locale }: { locale: Locale }) {
  const L = marketSalesLabels[locale];
  const l = marketLabels[locale];
  const [overview, depth, board] = await Promise.all([loadSalesOverview(), loadDepthBoard(), loadMarketBoard("origins")]);
  const fx = board?.fx ?? [];
  const usdPerEur = latestRate(fx);
  const fxMap = new Map(fx.map((f) => [f.day, f.usdPerEur]));
  const entries = attachSales(marketEntries(board?.items ?? [], "origins", locale), depth ?? []);
  const byHash = new Map(entries.map((e) => [e.hash, e]));
  const summary = depth && board ? marketSummary(depth, board.items) : null;
  const top = entries
    .filter((e) => (e.sold7d ?? 0) > 0)
    .sort((a, b) => (b.sold7d ?? 0) - (a.sold7d ?? 0) || a.title.localeCompare(b.title, locale))
    .slice(0, 10);
  // totali e grafico solo a giro completo: con metà dei pezzi letti direbbero meno del vero
  const ready = summary && overview?.latest.length ? { summary, overview } : null;
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "OriginsMeta", path: href(locale) },
            { name: l.h1, path: href(locale, "/market") },
            { name: L.h1, path: href(locale, "/market/sales") },
          ]),
        ]}
      />
      {/* al suo posto si vede il listino */}
      <h1 className="sr-only">{L.h1}</h1>
      {ready ? (
        <div className="flex justify-end">
          <CurrencySwitch locale={locale} label={l.currency.label} />
        </div>
      ) : null}
      {ready ? (
        <>
          <SalesStrip locale={locale} summary={ready.summary} usdPerEur={usdPerEur} />
          <section aria-labelledby="sales-chart" className="mt-8">
            <SalesChart
              hours={ready.overview.hours}
              days={ready.overview.days}
              fx={fx}
              usdPerEur={usdPerEur}
              now={pageNow()}
              locale={locale}
              labels={L.chart}
              ranges={l.item.ranges}
              title={
                <h2 id="sales-chart" className="t-section">
                  {L.chart.title}
                </h2>
              }
            />
          </section>
          <ViewArea start="table" className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2">
            <section aria-labelledby="sales-latest" className="min-w-0">
              <h2 id="sales-latest" className="t-section">
                {L.latest.title}
              </h2>
              <ul className="mkt-sales-list mt-3">
                {ready.overview.latest.slice(0, 30).map((s) => (
                  <li key={`${s.hash}-${s.t}`}>
                    <Thumb entry={byHash.get(s.hash)} />
                    <span className="mkt-row">
                      <SaleName entry={byHash.get(s.hash)} hash={s.hash} locale={locale} />
                      <span className="mkt-row-end">
                        <span className="block font-mono font-extrabold text-chalk">
                          <MarketMoney cents={s.price} usdPerEur={fxFor(dayOf(s.t), fxMap, usdPerEur)} locale={locale} />
                        </span>
                        <span className="block text-xs text-pale-muted">
                          {s.n > 1 ? `${fillMarket(L.latest.pieces, { n: int(s.n, locale) })} · ` : null}
                          <ReadAgo iso={new Date(s.t).toISOString()} locale={locale} utcLabel={l.status.utc} plain />
                        </span>
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="sales-top" className="min-w-0">
              <h2 id="sales-top" className="t-section">
                {L.top.title}
              </h2>
              <ol className="mkt-sales-list mt-3">
                {top.map((e) => (
                  <li key={e.slug}>
                    <Thumb entry={e} />
                    <span className="mkt-row">
                      <SaleName entry={e} hash={e.hash} locale={locale} />
                      <span className="mkt-row-end">
                        <span className="block font-mono font-extrabold text-chalk">{fillMarket(L.top.row, { n: int(e.sold7d ?? 0, locale) })}</span>
                        <span className="block text-xs text-pale-muted">
                          <MarketMoney cents={e.price} usdPerEur={usdPerEur} locale={locale} empty={l.board.noOffers} />
                        </span>
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          </ViewArea>
        </>
      ) : (
        <p className="mt-4 max-w-3xl text-pale">{L.soon}</p>
      )}
      <PageNotes>
        <section aria-labelledby="sales-notes" className="max-w-3xl">
          <h2 id="sales-notes" className="t-section">
            {l.notes.title}
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-pale">
            {[...L.notes, l.notes.points[1]].map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      </PageNotes>
    </div>
  );
}

function Book({ title, side, empty, labels, locale, usdPerEur }: { title: string; side: BookSide; empty: string; labels: { price: string; qty: string; more: string }; locale: Locale; usdPerEur: number | null }) {
  return (
    <div>
      <h3 className="t-item">{title}</h3>
      {side.rows.length ? (
        <table className="mkt-sales-table mt-2">
          <thead>
            <tr>
              <th scope="col">{labels.price}</th>
              <th scope="col">{labels.qty}</th>
            </tr>
          </thead>
          <tbody>
            {side.rows.map(([price, n]) => (
              <tr key={price}>
                <th scope="row">
                  <MarketMoney cents={price} usdPerEur={usdPerEur} locale={locale} />
                </th>
                <td>{int(n, locale)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="mt-2 text-sm text-pale-muted">{empty}</p>
      )}
      {side.more > 0 ? <p className="mt-1 text-sm text-pale-muted">{fillMarket(labels.more, { n: int(side.more, locale) })}</p> : null}
    </div>
  );
}

/** Vendite e ordini di acquisto nella scheda di un pezzo. */
export function ItemSalesSection({ locale, sales, fx, now }: { locale: Locale; sales: ItemSales; fx: Fx; now: number }) {
  const L = marketSalesLabels[locale];
  const l = marketLabels[locale];
  const usdPerEur = latestRate(fx);
  const fxMap = new Map(fx.map((f) => [f.day, f.usdPerEur]));
  const last = sales.lines[sales.lines.length - 1];
  const d7 = soldSince(sales.lines, now - 7 * 86_400_000);
  const d30 = soldSince(sales.lines, now - 30 * 86_400_000);
  const [readBefore, readAfter = ""] = L.item.readAt.split("{when}");
  return (
    <section aria-labelledby="item-sales" className="mt-10">
      <h2 id="item-sales" className="t-section">
        {L.item.title}
      </h2>
      {last ? (
        <>
          <dl className="mkt-strip mt-3">
            <div>
              <dt>
                {L.item.last} · <ReadAgo iso={new Date(last.t).toISOString()} locale={locale} utcLabel={l.status.utc} plain />
              </dt>
              <dd>
                <MarketMoney cents={last.price} usdPerEur={fxFor(dayOf(last.t), fxMap, usdPerEur)} locale={locale} />
              </dd>
            </div>
            {d30.median !== null ? (
              <div>
                <dt>{L.item.median}</dt>
                <dd>
                  <MarketMoney cents={d30.median} usdPerEur={usdPerEur} locale={locale} />
                </dd>
              </div>
            ) : null}
            <div>
              <dt>{L.item.sold7}</dt>
              <dd>{int(d7.n, locale)}</dd>
            </div>
            <div>
              <dt>{L.item.sold30}</dt>
              <dd>{int(d30.n, locale)}</dd>
            </div>
          </dl>
          <div className="mt-5">
            <SalesChart hours={sales.hours} days={sales.days} fx={fx} usdPerEur={usdPerEur} now={now} locale={locale} labels={L.chart} ranges={l.item.ranges} first="30d" title={<h3 className="t-item">{L.chart.title}</h3>} />
          </div>
        </>
      ) : sales.salesAt ? (
        <p className="mt-3 text-pale">{L.item.none}</p>
      ) : null}
      {sales.bookAt ? (
        <>
          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <Book title={L.item.buys} side={sales.buys} empty={L.item.noBuys} labels={L.item} locale={locale} usdPerEur={usdPerEur} />
            <Book title={L.item.sells} side={sales.sells} empty={L.item.noSells} labels={L.item} locale={locale} usdPerEur={usdPerEur} />
          </div>
          <p className="mt-4 text-sm text-pale-muted">
            {readBefore}
            <ReadAgo iso={sales.bookAt} locale={locale} utcLabel={l.status.utc} plain />
            {readAfter}
          </p>
        </>
      ) : null}
    </section>
  );
}
