"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MARKET_RANGES, formatMoney, niceTicks, type MarketRange } from "@/lib/market/market";
import { salesBars, valueIn, type SalesPoint } from "@/lib/market/sales";
import { fillMarket } from "@/lib/marketLabels";
import type { MarketSalesLabels } from "@/lib/marketSalesLabels";
import { useMounted } from "@/lib/useMounted";
import { useMarketCurrency } from "./currency";
import "./market.css";

/**
 * Le vendite nel tempo (13/12/2026): una barra per ora nelle ultime 24 ore, per giorno negli altri intervalli; soldi o
 * pezzi, mai insieme (due misure diverse non stanno sullo stesso asse). La riga in alto dice il totale del periodo o la
 * barra sotto il dito o scelta con le frecce; gli stessi numeri stanno nella tabella richiudibile. I giorni sono UTC, come
 * nel database.
 */
export function SalesChart({
  hours,
  days,
  fx,
  usdPerEur,
  now,
  locale,
  labels,
  ranges,
  id,
  first = "7d",
}: {
  hours: SalesPoint[];
  days: SalesPoint[];
  fx: { day: string; usdPerEur: number }[];
  usdPerEur: number | null;
  now: number;
  locale: string;
  labels: MarketSalesLabels["chart"];
  ranges: Record<MarketRange, string>;
  /** nella pagina Vendite: titolo con questa ancora e niente cornice; senza, il riquadro della scheda di un pezzo */
  id?: string;
  first?: MarketRange;
}) {
  const currency = useMarketCurrency(locale);
  const mounted = useMounted();
  const [range, setRange] = useState<MarketRange>(first);
  const [metric, setMetric] = useState<"value" | "pieces">("value");
  const [at, setAt] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(720);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(Math.max(260, Math.round(el.clientWidth))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const fxMap = useMemo(() => new Map(fx.map((f) => [f.day, f.usdPerEur])), [fx]);
  const { bars, step } = useMemo(() => salesBars(range, hours, days, now), [range, hours, days, now]);
  const money = bars.map((b) => valueIn(b, currency, fxMap, usdPerEur));
  const values = metric === "value" ? money : bars.map((b) => b.n);
  const total = { n: bars.reduce((s, b) => s + b.n, 0), v: money.reduce((s, v) => s + v, 0) };

  // le ore nel fuso di chi guarda (dopo l'idratazione); i giorni in UTC, perché sono giorni UTC
  const hourZone = mounted ? {} : { timeZone: "UTC" };
  const when = (t: number) =>
    new Intl.DateTimeFormat(locale, step === "hour" ? { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", ...hourZone } : { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(t));
  const tickLabel = (t: number) => (step === "hour" ? new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", ...hourZone }).format(new Date(t)) : when(t));
  const int = (n: number) => new Intl.NumberFormat(locale).format(n);
  const sold = (n: number) => fillMarket(labels.tip, { n: int(n) });
  const picked = at !== null ? bars[at] : undefined;
  const readout = picked ? `${when(picked.t)} · ${formatMoney(money[at!], currency, locale)} · ${sold(picked.n)}` : `${ranges[range]} · ${formatMoney(total.v, currency, locale)} · ${sold(total.n)}`;

  const H = width < 520 ? 190 : 230;
  const pad = { top: 8, right: 4, bottom: 24, left: 52 };
  const base = H - pad.bottom;
  const max = Math.max(...values, 0);
  const ticks = max > 0 ? niceTicks(0, max, 4) : [0];
  const top = ticks[ticks.length - 1] || 1;
  const y = (v: number) => base - (v / top) * (base - pad.top);
  const slot = (width - pad.left - pad.right) / bars.length;
  const bw = Math.max(2, Math.min(34, slot - 2));
  const every = Math.max(1, Math.ceil(58 / slot));
  const axis = (v: number) =>
    metric === "pieces" ? int(v) : new Intl.NumberFormat(locale, { style: "currency", currency, currencyDisplay: "narrowSymbol", notation: "compact", maximumFractionDigits: (ticks[1] ?? 0) % 100 ? 2 : 0 }).format(v / 100);
  const bar = (i: number) => {
    const h = Math.max(1.5, base - y(values[i]));
    const x = pad.left + slot * i + (slot - bw) / 2;
    const r = Math.min(4, bw / 2, h);
    return `M${x},${base} V${base - h + r} Q${x},${base - h} ${x + r},${base - h} H${x + bw - r} Q${x + bw},${base - h} ${x + bw},${base - h + r} V${base} Z`;
  };
  const pick = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const i = Math.floor((((e.clientX - r.left) / r.width) * width - pad.left) / slot);
    setAt(i >= 0 && i < bars.length ? i : null);
  };

  return (
    <div className={id ? "" : "card-night p-3 sm:p-5"}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        {id ? (
          <h2 id={id} className="t-item">
            {labels.title}
          </h2>
        ) : (
          <h3 className="t-item">{labels.title}</h3>
        )}
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <div role="group" aria-label={labels.metric} className="flex gap-1.5">
            {(["value", "pieces"] as const).map((m) => (
              <button key={m} type="button" onClick={() => setMetric(m)} aria-pressed={metric === m} className={`btn btn-choice px-3 py-1 text-xs ${metric === m ? "is-on" : ""}`}>
                {labels[m]}
              </button>
            ))}
          </div>
          <div role="group" aria-label={labels.title} className="flex flex-wrap gap-1.5">
            {MARKET_RANGES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setRange(r);
                  setAt(null);
                }}
                aria-pressed={range === r}
                className={`btn btn-choice px-3 py-1 text-xs ${range === r ? "is-on" : ""}`}
              >
                {ranges[r]}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 font-mono text-sm text-chalk" aria-live="polite">
        {readout}
      </p>
      <div ref={box} className="mt-2">
        {max > 0 ? (
          <svg
            viewBox={`0 0 ${width} ${H}`}
            width={width}
            height={H}
            role="img"
            tabIndex={0}
            aria-label={fillMarket(labels.aria, { range: ranges[range] })}
            className="mkt-bars"
            onPointerMove={pick}
            onPointerDown={pick}
            onPointerLeave={() => setAt(null)}
            onBlur={() => setAt(null)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
              e.preventDefault();
              setAt((i) => Math.max(0, Math.min(bars.length - 1, (i ?? bars.length) + (e.key === "ArrowLeft" ? -1 : 1))));
            }}
          >
            {ticks.map((v) => (
              <g key={v}>
                <line x1={pad.left} x2={width - pad.right} y1={y(v)} y2={y(v)} stroke="var(--color-night-3)" strokeWidth={1} />
                <text x={pad.left - 8} y={y(v)} textAnchor="end" dominantBaseline="middle" fontSize={11.5} fill="var(--color-chalk-muted)" className="font-mono">
                  {axis(v)}
                </text>
              </g>
            ))}
            {bars.map((b, i) => (values[i] > 0 ? <path key={b.t} d={bar(i)} fill={at === i ? "var(--postit-label)" : "var(--color-sky)"} /> : null))}
            {bars.map((b, i) =>
              (bars.length - 1 - i) % every === 0 ? (
                <text key={`t${b.t}`} x={Math.min(width - 22, pad.left + slot * (i + 0.5))} y={H - 6} textAnchor="middle" fontSize={11} fill="var(--color-chalk-muted)">
                  {tickLabel(b.t)}
                </text>
              ) : null,
            )}
          </svg>
        ) : (
          <p className="py-10 text-center text-sm text-pale-muted">{labels.empty}</p>
        )}
      </div>
      {max > 0 ? (
        <details className="mt-2 text-sm">
          <summary className="cursor-pointer text-pale-muted">{labels.table}</summary>
          <div className="mt-2 max-h-72 overflow-y-auto">
            <table className="mkt-sales-table">
              <thead>
                <tr>
                  <th scope="col">{labels.time}</th>
                  <th scope="col">{labels.sold}</th>
                  <th scope="col">{labels.spent}</th>
                </tr>
              </thead>
              <tbody>
                {bars
                  .map((b, i) => ({ b, v: money[i] }))
                  .filter((x) => x.b.n > 0)
                  .reverse()
                  .map(({ b, v }) => (
                    <tr key={b.t}>
                      <th scope="row">{when(b.t)}</th>
                      <td>{int(b.n)}</td>
                      <td>{formatMoney(v, currency, locale)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </details>
      ) : null}
    </div>
  );
}
