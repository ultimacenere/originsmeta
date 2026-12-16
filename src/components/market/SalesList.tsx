"use client";

import { Fragment, useDeferredValue, useMemo, useState } from "react";
import Link from "@/components/IntentLink";
import { searchText } from "@/lib/market/market";
import { OFFER_SORTS, sortOffers, type OfferSort } from "@/lib/market/offers";
import { columnBlocks } from "@/lib/market/view";
import { fillMarket } from "@/lib/marketLabels";
import type { MarketOfferLabels } from "@/lib/marketOfferLabels";
import { CurrencySwitch, MarketMoney } from "./currency";
import { ReadAgo } from "./ReadAgo";
import { RowThumb, ViewSwitch, useMarketView, type ViewLabels } from "./view";
import "./market.css";

/**
 * La pagina Vendite nello stile di «In vendita» (13/12/2026, Pierluigi): ricerca, tipi, riepilogo su una riga e le ultime
 * vendite in righe fitte; di fianco (sotto i 1280 px sopra) il grafico e i più venduti, che il server passa già pronti.
 */

export type SalePiece = { slug: string | null; title: string; tags: string[]; type: string; image: string | null; haystack: string };
/** [posizione in `pieces`, centesimi di dollaro, pezzi, ora (secondi), dollari per euro di quel giorno] */
export type SaleRow = [number, number, number, number, number | null];

export function SalesList({
  pieces,
  rows,
  types,
  locale,
  base,
  title,
  piecesLabel,
  summary,
  aside,
  labels: L,
  currencyLabel,
  utcLabel,
  viewLabels,
}: {
  pieces: SalePiece[];
  rows: SaleRow[];
  types: { id: string; label: string }[];
  locale: string;
  base: string;
  title: string;
  piecesLabel: string;
  summary: React.ReactNode;
  aside: React.ReactNode;
  labels: MarketOfferLabels;
  currencyLabel: string;
  utcLabel: string;
  viewLabels: ViewLabels;
}) {
  const view = useMarketView("table");
  const [q, setQ] = useState("");
  const [type, setType] = useState<string | null>(null);
  const [sort, setSort] = useState<OfferSort>("new");
  const text = useDeferredValue(q);
  const shown = useMemo(() => {
    const words = searchText(text).split(" ").filter(Boolean);
    const all = rows.map(([i, cents, n, seen, rate]) => ({ i, piece: pieces[i], title: pieces[i].title, cents, n, seen, rate }));
    return sortOffers(
      all.filter((r) => (type === null || r.piece.type === type) && words.every((w) => r.piece.haystack.includes(w))),
      sort,
      locale,
    );
  }, [rows, pieces, text, type, sort, locale]);
  const int = (n: number) => new Intl.NumberFormat(locale).format(n);
  const chip = (id: string | null, label: string) => (
    <button type="button" aria-pressed={type === id} onClick={() => setType(id)} className={`btn btn-choice px-3 py-1 text-xs ${type === id ? "is-on" : ""}`}>
      {label}
    </button>
  );
  return (
    <div>
      <div className="mkt-tools">
        <label className="mkt-search lg:max-w-md">
          <span className="sr-only">{L.search}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={L.search} />
        </label>
        <ViewSwitch labels={viewLabels} />
        <select className="mkt-select" aria-label={L.sort} value={sort} onChange={(e) => setSort(e.target.value as OfferSort)}>
          {OFFER_SORTS.map((s) => (
            <option key={s} value={s}>
              {L.sorts[s]}
            </option>
          ))}
        </select>
        <CurrencySwitch locale={locale} label={currencyLabel} />
      </div>
      <div className="mkt-jump mt-3" role="group" aria-label={L.type}>
        {chip(null, L.all)}
        {types.map((t) => (
          <Fragment key={t.id}>{chip(t.id, t.label)}</Fragment>
        ))}
      </div>
      <dl className="mkt-sum is-wide mt-4">{summary}</dl>
      <div className="mkt-sales-body">
        <section aria-labelledby="sales-latest" className="min-w-0">
          <h2 id="sales-latest" className="t-item">
            {title}
          </h2>
          {shown.length ? (
            (view === "cards" ? [shown] : columnBlocks(shown)).map((block, b) => (
            <ul key={b} className={`mkt-offers mkt-view is-${view} mt-2`}>
              {block.map((r) => (
                <li key={`${r.i}-${r.seen}`}>
                  <RowThumb src={r.piece.image} />
                  <span className="mkt-row">
                    <span className="min-w-0 flex-1">
                      {r.piece.slug ? (
                        <Link href={`${base}/${r.piece.slug}`} prefetch={false} className="mkt-name hover:underline">
                          {r.title}
                        </Link>
                      ) : (
                        <span className="mkt-name">{r.title}</span>
                      )}
                      <span className="block truncate text-xs text-pale-muted">{[...r.piece.tags, ...(r.n > 1 ? [fillMarket(piecesLabel, { n: int(r.n) })] : [])].join(" · ")}</span>
                    </span>
                    <span className="mkt-offer-end is-stack">
                      <span className="text-xs text-pale-muted">
                        <ReadAgo iso={new Date(r.seen * 1000).toISOString()} locale={locale} utcLabel={utcLabel} plain />
                      </span>
                      <span className="mkt-offer-price">
                        <MarketMoney cents={r.cents} usdPerEur={r.rate} locale={locale} />
                      </span>
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            ))
          ) : (
            <p className="mt-3 text-pale">{L.none}</p>
          )}
        </section>
        <div className="mkt-sales-aside">{aside}</div>
      </div>
    </div>
  );
}
