import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/IntentLink";
import { href, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/page";
import { dropHreflang } from "@/lib/community/deckQuality";
import { marketEntries } from "@/lib/market/entries";
import { CARD_GROUPS, PIECE_GROUPS, fxFor, iconUrl, searchText, tickOf } from "@/lib/market/market";
import { loadMarketBoard } from "@/lib/market/queries";
import { attachSales, marketSummary, soldSince, type BookSide, type MarketSummary } from "@/lib/market/sales";
import { loadDepthBoard, loadSalesOverview, type ItemSales } from "@/lib/market/salesQueries";
import { BASE_SET, type MarketEntry } from "@/lib/market/filters";
import { fillMarket, marketLabels } from "@/lib/marketLabels";
import { marketGroupLabels } from "@/lib/marketGroupLabels";
import { marketOfferLabels } from "@/lib/marketOfferLabels";
import { marketSalesLabels } from "@/lib/marketSalesLabels";
import { JsonLd, breadcrumbs } from "@/components/JsonLd";
import { PageNotes } from "@/components/PageNotes";
import { MarketMoney } from "./currency";
import { PriceTick } from "./PriceTick";
import { ReadAgo } from "./ReadAgo";
import { SalesChart } from "./SalesChart";
import { SalesList, type SalePiece, type SaleRow } from "./SalesList";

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

/** Le quattro voci del riepilogo del mercato (dentro un `.mkt-sum`): venduti e spesi in 24 ore, valore in vendita, ordini di acquisto. */
export function SummaryCells({ locale, summary, usdPerEur }: { locale: Locale; summary: MarketSummary; usdPerEur: number | null }) {
  const s = marketSalesLabels[locale].strip;
  const money = (cents: number) => <MarketMoney cents={cents} usdPerEur={usdPerEur} locale={locale} />;
  return (
    <>
      <div>
        <dt>{s.sold24}</dt>
        <dd>{int(summary.sold24, locale)}</dd>
      </div>
      <div>
        <dt>{s.value24}</dt>
        <dd>{money(summary.value24)}</dd>
      </div>
      <div>
        <dt>{fillMarket(s.offers, { n: int(summary.listings, locale) })}</dt>
        <dd>{money(summary.sellValue)}</dd>
      </div>
      <div>
        <dt>{fillMarket(s.orders, { n: int(summary.wanted, locale) })}</dt>
        <dd>{money(summary.buyValue)}</dd>
      </div>
    </>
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
  const groups = marketGroupLabels[locale].names;
  const tick = marketOfferLabels[locale].tick;
  const image = (e: MarketEntry) => e.art ?? (e.icon ? iconUrl(e.icon, 200) : e.fallback);
  const tags = (e: MarketEntry) => e.tags.map((t) => t.replace(BASE_SET, ""));
  // i pezzi una volta sola, le vendite come righe corte che li indicano
  const pieces: SalePiece[] = [];
  const index = new Map<string, number>();
  const rows: SaleRow[] = (ready?.overview.latest ?? []).map((s) => {
    if (!index.has(s.hash)) {
      const e = byHash.get(s.hash);
      const group = e?.group ?? "other";
      index.set(s.hash, pieces.length);
      pieces.push({ slug: e?.slug ?? null, title: e?.title ?? s.hash, tags: e ? tags(e) : [], type: CARD_GROUPS.includes(group) ? "cards" : group, image: e ? image(e) : null, haystack: e?.haystack ?? searchText(s.hash) });
    }
    return [index.get(s.hash)!, s.price, s.n, Math.round(s.t / 1000), fxFor(dayOf(s.t), fxMap, usdPerEur)];
  });
  const present = new Set(pieces.map((p) => p.type));
  const types = [{ id: "cards", label: l.board.kinds.card }, ...PIECE_GROUPS.filter((g) => !CARD_GROUPS.includes(g)).map((g) => ({ id: g as string, label: groups[g] }))].filter((t) => present.has(t.id));
  return (
    // a tutta larghezza come «In vendita» (13/12/2026, Pierluigi)
    <div className="px-4 py-5 sm:px-6 2xl:px-10">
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
        <SalesList
          pieces={pieces}
          rows={rows}
          types={types}
          locale={locale}
          base={href(locale, "/market")}
          title={L.latest.title}
          piecesLabel={L.latest.pieces}
          labels={marketOfferLabels[locale]}
          currencyLabel={l.currency.label}
          utcLabel={l.status.utc}
          summary={<SummaryCells locale={locale} summary={ready.summary} usdPerEur={usdPerEur} />}
          aside={
            <>
              <section aria-labelledby="sales-chart" className="min-w-0">
                <SalesChart hours={ready.overview.hours} days={ready.overview.days} fx={fx} usdPerEur={usdPerEur} now={pageNow()} locale={locale} labels={L.chart} ranges={l.item.ranges} id="sales-chart" />
              </section>
              <section aria-labelledby="sales-top" className="min-w-0">
                <h2 id="sales-top" className="t-item">
                  {L.top.title}
                </h2>
                <ol className="mkt-offers is-table mt-2">
                  {top.map((e) => (
                    <li key={e.slug}>
                      <span className="mkt-thumb">{image(e) ? <Image src={image(e)!} alt="" fill sizes="44px" /> : null}</span>
                      <span className="mkt-row">
                        <span className="min-w-0 flex-1">
                          <Link href={href(locale, `/market/${e.slug}`)} prefetch={false} className="mkt-name hover:underline">
                            {e.title}
                          </Link>
                          <span className="block truncate text-xs text-pale-muted">{[...tags(e), fillMarket(L.top.row, { n: int(e.sold7d ?? 0, locale) })].join(" · ")}</span>
                        </span>
                        <span className="mkt-offer-price">
                          <MarketMoney cents={e.price} usdPerEur={usdPerEur} locale={locale} empty={l.board.noOffers} />
                          <PriceTick tick={tickOf(e.price, e.pricePrev)} labels={tick} />
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            </>
          }
        />
      ) : (
        <p className="mt-4 max-w-3xl text-pale">{L.soon}</p>
      )}
      <PageNotes>
        <section aria-labelledby="sales-notes" className="max-w-3xl">
          <h2 id="sales-notes" className="t-section">
            {l.notes.title}
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-pale">
            {[...L.notes, tick.note, l.notes.points[1]].map((p) => (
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
            <SalesChart hours={sales.hours} days={sales.days} fx={fx} usdPerEur={usdPerEur} now={now} locale={locale} labels={L.chart} ranges={l.item.ranges} first="30d" />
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
