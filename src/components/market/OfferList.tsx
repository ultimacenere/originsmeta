"use client";

import { useRouter } from "next/navigation";
import { Fragment, useDeferredValue, useEffect, useMemo, useState } from "react";
import Link from "@/components/IntentLink";
import { gradeName, type GradeLabels } from "@/lib/market/grades";
import { convertCents, formatMoney, gradeRank, searchText, type Tick } from "@/lib/market/market";
import { OFFER_BANDS, OFFER_SORTS, offerBand, offerStats, offerTick, seenExactly, sortOffers, type OfferSort } from "@/lib/market/offers";
import { dealPct } from "@/lib/market/deals";
import { COLUMN_BLOCK, columnBlocks } from "@/lib/market/view";
import { fillMarket } from "@/lib/marketLabels";
import type { MarketOfferLabels } from "@/lib/marketOfferLabels";
import { toggleGrade, type ListFilters } from "@/lib/market/listFilters";
import { AutoCloseDetails } from "@/components/AutoCloseDetails";
import { AlertButton } from "./AlertButton";
import { useListFilters } from "./boardQuery";
import { CurrencySwitch, MarketMoney, useMarketCurrency } from "./currency";
import { GradeBadge } from "./GradeBadge";
import { PriceTick } from "./PriceTick";
import { ReadAgo } from "./ReadAgo";
import { WordAgo } from "./WordAgo";
import { RowThumb, ViewSwitch, useMarketView, type ViewLabels } from "./view";
import "./market.css";

/**
 * L'elenco degli annunci (13/12/2026): una riga ciascuno, fitte, con ricerca, tipo, gradi (anche più d'uno), prezzo massimo
 * e ordine, scritti nell'indirizzo (src/lib/market/listFilters.ts). Tutto è
 * già nella pagina (ISR; righe fitte di partenza, o schede con l'interruttore di view.tsx), il browser non chiama né Steam né il database; a scheda visibile la pagina si rilegge da sola.
 */

export type OfferPiece = { slug: string; title: string; tags: string[]; type: string; image: string | null; steam: string; haystack: string; low: number; tick: Tick | null };
/**
 * [posizione in `pieces`, grado, centesimi di dollaro, pezzi, secondi della prima volta che l'abbiamo visto (negativi: c'era
 * già), media in centesimi se l'annuncio è da segnalare sotto la media (src/lib/market/deals.ts), altrimenti 0, quanti minuti
 * prima di quell'ora può essere stato messo (null: non lo sappiamo), l'offerta su OmniMeta Shop (null: è di Steam)]
 */
export type OfferRow = [number, string | null, number, number, number | null, number, number | null, string | null];

const FIRST = COLUMN_BLOCK;
const STEP = COLUMN_BLOCK * 2;
/** Ogni quanto la pagina aperta chiede i dati nuovi: come l'ISR, perché il lettore veloce trova un annuncio in circa un minuto. */
const REFRESH_MS = 60_000;

/** «−23% sulla media»: la percentuale in una pastiglia, la parola accanto. */
function DealMark({ pct, label, title }: { pct: string; label: string; title: string }) {
  const [before, after = ""] = label.split("{pct}");
  return (
    <span className="mkt-deal" title={title}>
      {before}
      <b>{pct}</b>
      {after}
      <span className="sr-only">. {title}</span>
    </span>
  );
}

export function OfferList({ pieces, rows, types, usdPerEur, locale, base, labels: L, grades, currencyLabel, utcLabel, viewLabels, read, alert }: { pieces: OfferPiece[]; rows: OfferRow[]; types: { id: string; label: string }[]; usdPerEur: number | null; locale: string; base: string; labels: MarketOfferLabels; grades: GradeLabels; currencyLabel: string; utcLabel: string; viewLabels: ViewLabels; read: { at: string; label: string } | null; alert: { href: string; label: string; aria: string } }) {
  const router = useRouter();
  const view = useMarketView("table");
  const currency = useMarketCurrency(locale);
  const [{ q, type, grades: chosen, max, sort, since, deal: under }, set] = useListFilters(types);
  // le fasce si contano dall'ultima lettura, la stessa nel server e nel browser
  const now = read ? Date.parse(read.at) : 0;
  const [limit, setLimit] = useState(FIRST);
  const text = useDeferredValue(q);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") router.refresh();
    }, REFRESH_MS);
    return () => window.clearInterval(id);
  }, [router]);

  const all = useMemo(() => rows.map(([i, g, cents, n, found, average, gap, shop]) => {
    // l'ora solo se è quella vera
    const seen = found !== null && seenExactly(found * 1000, gap, now) ? found : null;
    return { piece: pieces[i], title: pieces[i].title, grade: g, cents, n, seen, average, band: offerBand(seen === null ? null : seen * 1000, now), shop: shop ?? null };
  }), [rows, pieces, now]);
  // un grado scelto resta nell'elenco anche quando la sua ultima offerta sparisce, se no non si potrebbe togliere
  const gradeList = useMemo(() => [...new Set([...chosen, ...all.flatMap((r) => (r.grade && r.grade !== "?" ? [r.grade] : []))])].sort((a, b) => gradeRank(b) - gradeRank(a)), [all, chosen]);
  const cap = max.trim() === "" ? null : Number(max.replace(",", "."));
  const matches = useMemo(() => {
    const words = searchText(text).split(" ").filter(Boolean);
    const top = cap !== null && Number.isFinite(cap) && cap >= 0 ? Math.round(cap * 100) : null;
    return sortOffers(
      all.filter((r) => (type === null || r.piece.type === type) && (!under || r.average > 0) && (since === 0 || r.band < since) && (chosen.length === 0 || (r.grade !== null && chosen.includes(r.grade))) && words.every((w) => r.piece.haystack.includes(w)) && (top === null || Math.round(convertCents(r.cents, currency, usdPerEur) ?? Infinity) <= top)),
      sort,
      locale,
    );
  }, [all, text, type, under, chosen, since, cap, currency, usdPerEur, sort, locale]);
  // dal più recente si vedono solo quelli appena messi; chi cerca una carta o gli affari li vuole tutti
  const onlyNew = sort === "new" && text.trim() === "" && !under;
  const shown = useMemo(() => (onlyNew ? matches.filter((r) => r.seen !== null) : matches), [matches, onlyNew]);
  const stats = offerStats(matches);
  const filtered = under || since !== 0 || q !== "" || type !== null || chosen.length > 0 || max !== "";
  const int = (n: number) => new Intl.NumberFormat(locale).format(n);
  const money = (cents: number) => formatMoney(convertCents(cents, currency, usdPerEur), currency, locale);
  const heads = useMemo(() => {
    const n = new Map<number, number>();
    for (const r of shown) n.set(r.band, (n.get(r.band) ?? 0) + r.n);
    return n;
  }, [shown]);
  // un filtro nuovo riparte dalle prime righe
  const pick = (patch: Partial<ListFilters>) => {
    set(patch);
    setLimit(FIRST);
  };
  const chip = (id: string | null, label: string) => (
    <button key={id ?? "all"} type="button" aria-pressed={type === id} onClick={() => pick({ type: id })} className={`btn btn-choice px-3 py-1 text-xs ${type === id ? "is-on" : ""}`}>
      {label}
    </button>
  );

  return (
    <div>
      <div className="mkt-tools">
        <label className="mkt-search lg:max-w-md">
          <span className="sr-only">{L.search}</span>
          <input type="search" value={q} onChange={(e) => pick({ q: e.target.value })} placeholder={L.search} />
        </label>
        <ViewSwitch labels={viewLabels} />
        {gradeList.length ? (
          <AutoCloseDetails
            className="mkt-pick"
            summaryClassName="mkt-select"
            summary={
              <>
                <span className="sr-only">{L.gradeLabel}: </span>
                {chosen.length ? chosen.slice(0, 2).map((g) => gradeName(g, grades)).join(", ") : L.anyGrade}
                {chosen.length > 2 ? ` +${chosen.length - 2}` : null}
              </>
            }
          >
            <div role="group" aria-label={L.gradeLabel} className="mkt-pick-list drop-fit">
              <button type="button" aria-pressed={chosen.length === 0} onClick={() => pick({ grades: [] })}>
                {L.anyGrade}
              </button>
              {gradeList.map((g) => (
                <label key={g}>
                  <input type="checkbox" checked={chosen.includes(g)} onChange={() => pick({ grades: toggleGrade(chosen, g) })} />
                  {gradeName(g, grades)}
                </label>
              ))}
            </div>
          </AutoCloseDetails>
        ) : null}
        <select className="mkt-select" aria-label={L.time.label} value={since} onChange={(e) => pick({ since: Number(e.target.value) })}>
          <option value={0}>{L.time.any}</option>
          {OFFER_BANDS.map((h, i) => (
            <option key={h} value={i + 1}>
              {[L.time.h1, L.time.h6, L.time.h24][i]}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-1.5 text-sm text-pale">
          <span>
            {L.max} {currency === "EUR" ? "€" : "$"}
          </span>
          <input className="mkt-input mkt-max" inputMode="decimal" value={max} onChange={(e) => pick({ max: e.target.value })} />
        </label>
        <select className="mkt-select" aria-label={L.sort} value={sort} onChange={(e) => pick({ sort: e.target.value as OfferSort })}>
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
        <button type="button" aria-pressed={under} onClick={() => pick({ deal: !under })} className={`btn btn-choice px-3 py-1 text-xs ${under ? "is-on" : ""}`}>
          {L.deal.only}
        </button>
        {types.map((t) => chip(t.id, t.label))}
      </div>

      <dl className="mkt-sum is-wide mt-4" aria-label={L.strip.label} aria-live="polite">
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
        (view === "cards" ? [shown.slice(0, limit)] : columnBlocks(shown.slice(0, limit))).map((block, b) => (
        <ul key={b} className={`mkt-offers mkt-view is-${view} ${view === "cards" ? "mt-5" : ""}`}>
          {block.map((r, k) => {
            const i = b * COLUMN_BLOCK + k;
            return (
            <Fragment key={`${r.piece.slug}-${r.grade}-${r.cents}-${r.seen}-${r.shop ? "shop" : "steam"}-${i}`}>
            {/* dal più recente: un titoletto per fascia, così l'ordine si vede */}
            {sort === "new" && r.band !== shown[i - 1]?.band ? (
              <li className="mkt-band">
                <h2>{L.time.heads[r.band]}</h2>
                <span>{int(heads.get(r.band) ?? 0)}</span>
              </li>
            ) : null}
            <li className={r.average ? "is-deal" : undefined}>
              <RowThumb src={r.piece.image} />
              <span className="mkt-row">
                <span className="min-w-0 flex-1">
                  <Link href={`${base}/${r.piece.slug}`} prefetch={false} className="mkt-name hover:underline">
                    {r.title}
                  </Link>
                  <span className="block truncate text-xs text-pale-muted">
                    <GradeBadge grade={r.grade} labels={grades} />
                    {r.shop ? <span className="mkt-src mkt-src-shop">OmniMeta Shop</span> : null}
                    {[...r.piece.tags, ...(r.n > 1 ? [fillMarket(L.pieces, { n: int(r.n) })] : [])].join(" · ")}
                  </span>
                </span>
                <span className="mkt-offer-end is-stack">
                  {r.seen ? (
                    <span className="text-xs text-pale-muted">
                      {/* «trovata» lo dicono già i titoletti: nella riga fitta serve lo spazio per il nome */}
                      <WordAgo text={L.found} hideWord iso={new Date(r.seen * 1000).toISOString()} locale={locale} utcLabel={utcLabel} />
                    </span>
                  ) : null}
                  <span className="mkt-offer-cost">
                  <a href={r.shop ?? r.piece.steam} target="_blank" rel="nofollow noopener noreferrer" className="mkt-offer-price" aria-label={fillMarket(r.shop ? L.shop : L.steam, { name: r.title, price: money(r.cents) })}>
                    {money(r.cents)}
                    {/* la freccia segue il prezzo più basso di Steam: un annuncio dello Shop non ce l'ha */}
                    {r.shop ? null : <PriceTick tick={offerTick(r.cents, r.piece.low, r.piece.tick)} labels={L.tick} />}
                  </a>
                  {r.average ? <DealMark pct={dealPct((1 - r.cents / r.average) * 100, locale)} label={L.deal.label} title={fillMarket(L.deal.title, { price: money(Math.round(r.average)) })} /> : null}
                  </span>
                </span>
                <AlertButton variant="icon" alertsHref={alert.href} slug={r.piece.slug} name={[r.title, ...r.piece.tags].join(" · ")} label={alert.label} aria={alert.aria} />
              </span>
            </li>
            </Fragment>
            );
          })}
        </ul>
        ))
      ) : (
        <p className="mt-5 text-pale">{L.none}</p>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        {onlyNew && matches.length > shown.length ? (
          <button type="button" className="btn btn-ghost px-4 py-2 text-sm" onClick={() => pick({ sort: "low" })}>
            {fillMarket(L.seeAll, { n: int(stats.n) })}
          </button>
        ) : null}
        {shown.length > limit ? (
          <button type="button" className="btn btn-ghost px-4 py-2 text-sm" onClick={() => setLimit((n) => n + STEP)}>
            {fillMarket(L.more, { n: int(shown.length - limit) })}
          </button>
        ) : null}
        {filtered ? (
          <button
            type="button"
            className="btn btn-ghost px-4 py-2 text-sm"
            onClick={() => pick({ q: "", type: null, grades: [], since: 0, deal: false, max: "" })}
          >
            {L.reset}
          </button>
        ) : null}
      </div>
    </div>
  );
}
