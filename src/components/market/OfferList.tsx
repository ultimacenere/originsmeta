"use client";

import { useRouter } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import Link from "@/components/IntentLink";
import { gradeName } from "@/lib/market/grades";
import { convertCents, formatMoney, gradeRank, searchText, type Tick } from "@/lib/market/market";
import { OFFER_SORTS, offerStats, offerTick, sortOffers, type OfferSort } from "@/lib/market/offers";
import { fillMarket } from "@/lib/marketLabels";
import type { MarketOfferLabels } from "@/lib/marketOfferLabels";
import { CurrencySwitch, MarketMoney, useMarketCurrency } from "./currency";
import { PriceTick } from "./PriceTick";
import { ReadAgo } from "./ReadAgo";
import { RowThumb, useMarketView } from "./view";
import "./market.css";

/**
 * L'elenco degli annunci (13/12/2026): una riga ciascuno, fitte, con ricerca, tipo, grado, prezzo massimo e ordine. Tutto è
 * già nella pagina (ISR; righe fitte di partenza, o schede con l'interruttore di view.tsx), il browser non chiama né Steam né il database; a scheda visibile la pagina si rilegge da sola.
 */

export type OfferPiece = { slug: string; title: string; tags: string[]; type: string; image: string | null; steam: string; haystack: string; low: number; tick: Tick | null };
/** [posizione in `pieces`, grado, centesimi di dollaro, pezzi, secondi della prima volta che l'abbiamo visto] */
export type OfferRow = [number, string | null, number, number, number | null];

const FIRST = 120;
const STEP = 120;
/** Ogni quanto la pagina aperta chiede i dati nuovi: un po' più dell'ISR, meno di un giro del raccoglitore. */
const REFRESH_MS = 150_000;

export function OfferList({ pieces, rows, types, usdPerEur, locale, base, labels: L, grades, currencyLabel, utcLabel, read }: { pieces: OfferPiece[]; rows: OfferRow[]; types: { id: string; label: string }[]; usdPerEur: number | null; locale: string; base: string; labels: MarketOfferLabels; grades: { grade: string; none: string }; currencyLabel: string; utcLabel: string; read: { at: string; label: string } | null }) {
  const router = useRouter();
  const view = useMarketView("table");
  const currency = useMarketCurrency(locale);
  const [q, setQ] = useState("");
  const [type, setType] = useState<string | null>(null);
  const [grade, setGrade] = useState("");
  const [max, setMax] = useState("");
  const [sort, setSort] = useState<OfferSort>("new");
  const [limit, setLimit] = useState(FIRST);
  const text = useDeferredValue(q);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") router.refresh();
    }, REFRESH_MS);
    return () => window.clearInterval(id);
  }, [router]);

  const all = useMemo(() => rows.map(([i, g, cents, n, seen]) => ({ piece: pieces[i], title: pieces[i].title, grade: g, cents, n, seen })), [rows, pieces]);
  const gradeList = useMemo(() => [...new Set(all.flatMap((r) => (r.grade ? [r.grade] : [])))].sort((a, b) => gradeRank(b) - gradeRank(a)), [all]);
  const cap = max.trim() === "" ? null : Number(max.replace(",", "."));
  const shown = useMemo(() => {
    const words = searchText(text).split(" ").filter(Boolean);
    const top = cap !== null && Number.isFinite(cap) && cap >= 0 ? Math.round(cap * 100) : null;
    return sortOffers(
      all.filter((r) => (type === null || r.piece.type === type) && (grade === "" || r.grade === grade) && words.every((w) => r.piece.haystack.includes(w)) && (top === null || Math.round(convertCents(r.cents, currency, usdPerEur) ?? Infinity) <= top)),
      sort,
      locale,
    );
  }, [all, text, type, grade, cap, currency, usdPerEur, sort, locale]);
  const stats = offerStats(shown);
  const filtered = q !== "" || type !== null || grade !== "" || max !== "";
  const int = (n: number) => new Intl.NumberFormat(locale).format(n);
  const money = (cents: number) => formatMoney(convertCents(cents, currency, usdPerEur), currency, locale);
  const [before, after = ""] = L.found.split("{when}");
  // un filtro nuovo riparte dalle prime righe
  const pick = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setLimit(FIRST);
  };
  const chip = (id: string | null, label: string) => (
    <button key={id ?? "all"} type="button" aria-pressed={type === id} onClick={() => pick(setType)(id)} className={`btn btn-choice px-3 py-1 text-xs ${type === id ? "is-on" : ""}`}>
      {label}
    </button>
  );

  return (
    <div>
      <div className="mkt-tools">
        <label className="mkt-search lg:mr-auto lg:max-w-md">
          <span className="sr-only">{L.search}</span>
          <input type="search" value={q} onChange={(e) => pick(setQ)(e.target.value)} placeholder={L.search} />
        </label>
        {gradeList.length ? (
          <select className="mkt-select" aria-label={L.gradeLabel} value={grade} onChange={(e) => pick(setGrade)(e.target.value)}>
            <option value="">{L.anyGrade}</option>
            {gradeList.map((g) => (
              <option key={g} value={g}>
                {gradeName(g, grades)}
              </option>
            ))}
          </select>
        ) : null}
        <label className="flex items-center gap-1.5 text-sm text-pale">
          <span>
            {L.max} {currency === "EUR" ? "€" : "$"}
          </span>
          <input className="mkt-input mkt-max" inputMode="decimal" value={max} onChange={(e) => pick(setMax)(e.target.value)} />
        </label>
        <select className="mkt-select" aria-label={L.sort} value={sort} onChange={(e) => pick(setSort)(e.target.value as OfferSort)}>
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
        {types.map((t) => chip(t.id, t.label))}
      </div>

      <dl className="mkt-sum mt-4" aria-label={L.strip.label} aria-live="polite">
        {(
          [
            [int(stats.n), L.strip.n],
            [<MarketMoney key="low" cents={stats.low} usdPerEur={usdPerEur} locale={locale} />, L.strip.low],
            [<MarketMoney key="median" cents={stats.median} usdPerEur={usdPerEur} locale={locale} />, L.strip.median],
          ] as [React.ReactNode, string][]
        ).map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        {read ? (
          <div className="is-read">
            <dt>{read.label}</dt>
            <dd>
              <ReadAgo iso={read.at} locale={locale} utcLabel={utcLabel} />
            </dd>
          </div>
        ) : null}
      </dl>

      {shown.length ? (
        <ul className={`mkt-offers mkt-view is-${view} ${view === "cards" ? "mt-5" : ""}`}>
          {shown.slice(0, limit).map((r, i) => (
            <li key={`${r.piece.slug}-${r.grade}-${r.cents}-${r.seen}-${i}`}>
              <RowThumb src={r.piece.image} />
              <span className="mkt-row">
                <span className="min-w-0 flex-1">
                  <Link href={`${base}/${r.piece.slug}`} prefetch={false} className="mkt-name hover:underline">
                    {r.title}
                  </Link>
                  <span className="block truncate text-xs text-pale-muted">
                    {r.grade ? (
                      <span className={`mkt-grade ${r.grade === "S" || r.grade === "10E" ? "is-top" : ""}`} title={gradeName(r.grade, grades)}>
                        <span className="sr-only">{gradeName(r.grade, grades)}</span>
                        <span aria-hidden="true">{r.grade}</span>
                      </span>
                    ) : null}
                    {[...r.piece.tags, ...(r.n > 1 ? [fillMarket(L.pieces, { n: int(r.n) })] : [])].join(" · ")}
                  </span>
                </span>
                <span className="mkt-offer-end">
                  {r.seen ? (
                    <span className="text-xs text-pale-muted">
                      {before}
                      <ReadAgo iso={new Date(r.seen * 1000).toISOString()} locale={locale} utcLabel={utcLabel} plain />
                      {after}
                    </span>
                  ) : null}
                  <a href={r.piece.steam} target="_blank" rel="nofollow noopener noreferrer" className="mkt-offer-price" aria-label={fillMarket(L.steam, { name: r.title, price: money(r.cents) })}>
                    {money(r.cents)}
                    <PriceTick tick={offerTick(r.cents, r.piece.low, r.piece.tick)} labels={L.tick} />
                  </a>
                </span>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-5 text-pale">{L.none}</p>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        {shown.length > limit ? (
          <button type="button" className="btn btn-ghost px-4 py-2 text-sm" onClick={() => setLimit((n) => n + STEP)}>
            {fillMarket(L.more, { n: int(shown.length - limit) })}
          </button>
        ) : null}
        {filtered ? (
          <button
            type="button"
            className="btn btn-ghost px-4 py-2 text-sm"
            onClick={() => {
              setQ("");
              setType(null);
              setGrade("");
              pick(setMax)("");
            }}
          >
            {L.reset}
          </button>
        ) : null}
      </div>
    </div>
  );
}
