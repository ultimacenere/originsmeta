"use client";

import Image from "next/image";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "@/components/IntentLink";
import { MARKET_RANGES, convertCents, formatMoney, niceTicks, type MarketRange } from "@/lib/market/market";
import { PULSE_METRICS, type MarketPulse as Pulse, type PulseMetric, type PulseMove } from "@/lib/market/overview";
import { salesBars, valueIn, type SalesPoint } from "@/lib/market/sales";
import type { MarketOverviewLabels } from "@/lib/marketOverviewLabels";
import { useMounted } from "@/lib/useMounted";
import { useMarketCurrency } from "./currency";
import "./market.css";

export type PulsePiece = { href: string; title: string; tag: string; image: string | null };
type Point = { t: number; v: number };
type Series = { points: Point[]; bars: boolean; hourly: boolean; now: number | null; change: number | null; moves: PulseMove[] };

const isSales = (m: PulseMetric): m is "spent" | "sold" | "avg" => m === "spent" || m === "sold" || m === "avg";
const PAD = { top: 22, right: 12, bottom: 26, left: 60 };

/**
 * Il primo riquadro della panoramica (14/12/2026, Pierluigi: "a seconda di cosa selezioni ti fa vedere un grafico nel
 * tempo", "anche più di tre, cerchiamo di renderlo migliore"): sei misure da toccare, ognuna con il numero, di quanto è
 * cambiata nel periodo e la sua curva piccola; sotto, il grafico grande di quella scelta con le patch del gioco segnate, e
 * di fianco i pezzi che l'hanno mossa. Una misura per volta, quindi un asse solo. Quantità che si sommano (vendite) a
 * barre da zero; livelli (valore, prezzo, offerte) a linea, con l'asse stretto sui valori.
 */
export function MarketPulse({
  pulse,
  hours,
  days,
  fx,
  usdPerEur,
  now,
  pieces,
  patches,
  locale,
  labels,
  ranges,
  data,
  children,
}: {
  pulse: Pulse;
  hours: SalesPoint[];
  days: SalesPoint[];
  fx: { day: string; usdPerEur: number }[];
  usdPerEur: number | null;
  now: number;
  pieces: Record<string, PulsePiece>;
  patches: { t: number; label: string }[];
  locale: string;
  labels: MarketOverviewLabels["pulse"];
  ranges: Record<MarketRange, string>;
  data: { table: string; time: string; empty: string };
  children?: ReactNode;
}) {
  const currency = useMarketCurrency(locale);
  const mounted = useMounted();
  const uid = useId();
  const [metric, setMetric] = useState<PulseMetric>("value");
  const [range, setRange] = useState<MarketRange>("24h");
  const [at, setAt] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(420);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(Math.max(260, Math.round(el.clientWidth))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const all = useMemo(() => {
    const fxMap = new Map(fx.map((f) => [f.day, f.usdPerEur]));
    const { bars, step } = salesBars(range, hours, days, now);
    const money = bars.map((b) => valueIn(b, currency, fxMap, usdPerEur));
    const total = { n: bars.reduce((s, b) => s + b.n, 0), v: money.reduce((s, v) => s + v, 0) };
    const side = pulse.sales[range === "all" ? "30d" : range];
    const stock = pulse.stock[range];
    const sales = (m: "spent" | "sold" | "avg", v: (i: number) => number, sum: number | null): Series => ({
      points: bars.map((b, i) => ({ t: b.t, v: v(i) })),
      bars: true,
      hourly: step === "hour",
      now: sum,
      change: range === "all" ? null : (side.change?.[m] ?? null),
      moves: side.moves[m],
    });
    const level = (m: "value" | "typical" | "listings", v: (p: (typeof stock.points)[number]) => number): Series => {
      const points = stock.points.map((p) => ({ t: p.t, v: v(p) }));
      const [a, b] = [points[0]?.v ?? 0, points[points.length - 1]?.v ?? null];
      return { points, bars: false, hourly: range === "24h", now: b, change: m !== "typical" && a > 0 && b !== null ? (b / a - 1) * 100 : null, moves: stock.moves[m] };
    };
    return {
      value: level("value", (p) => convertCents(p.value, currency, usdPerEur) ?? p.value),
      typical: level("typical", (p) => p.pct),
      listings: level("listings", (p) => p.listings),
      spent: sales("spent", (i) => money[i], total.v),
      sold: sales("sold", (i) => bars[i].n, total.n),
      avg: sales("avg", (i) => (bars[i].n ? money[i] / bars[i].n : 0), total.n ? total.v / total.n : null),
    } satisfies Record<PulseMetric, Series>;
  }, [pulse, range, hours, days, fx, usdPerEur, now, currency]);

  // ---------- numeri ----------
  const pct = (v: number, digits = 0) => new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: digits, signDisplay: "exceptZero" }).format(v / 100);
  const int = (v: number, signed = false) => new Intl.NumberFormat(locale, { signDisplay: signed ? "exceptZero" : "auto" }).format(Math.round(v));
  const money = (v: number, signed = false) => {
    const digits = Math.abs(v) >= 10_000 ? 0 : 2;
    return new Intl.NumberFormat(locale, { style: "currency", currency, currencyDisplay: "narrowSymbol", minimumFractionDigits: digits, maximumFractionDigits: digits, signDisplay: signed ? "exceptZero" : "auto" }).format(v / 100);
  };
  const say = (m: PulseMetric, v: number | null, digits = 0) => (v === null ? "—" : m === "typical" ? pct(v, digits) : m === "listings" || m === "sold" ? int(v) : money(v));
  const sayMove = (m: PulseMetric, v: number) => {
    if (m === "typical") return pct(v);
    if (m === "listings") return int(v, true);
    if (m === "sold") return int(v);
    const c = convertCents(v, currency, usdPerEur) ?? v;
    return m === "value" ? money(c, true) : formatMoney(c, currency, locale);
  };
  // più offerte non è né bene né male: il colore resta ai prezzi e alle vendite
  const tone = (m: PulseMetric, v: number) => (m === "listings" || Math.abs(v) < 0.5 ? "" : v > 0 ? "mkt-up" : "mkt-down");
  const arrow = (v: number) => (Math.abs(v) < 0.5 ? "＝" : v > 0 ? "▲" : "▼");
  const plain = (v: number) => new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0, signDisplay: "never" }).format(v / 100);

  // ---------- grafico ----------
  const s = all[metric];
  const H = width < 560 ? 230 : 300;
  const base = H - PAD.bottom;
  const g = useMemo(() => {
    const { points, bars } = s;
    const values = points.map((p) => p.v);
    const [min, max] = [bars ? 0 : Math.min(...values), Math.max(...values, bars ? 0 : -Infinity)];
    // una linea piatta vuole comunque un po' di asse
    const room = !bars && max - min < 4 ? 2 : 0;
    const ticks = points.length > 1 && (bars ? max > 0 : true) ? niceTicks(Math.floor(min - room), Math.ceil(max + room), 5) : [0];
    const [lo, hi] = [ticks[0], Math.max(ticks[ticks.length - 1], max)];
    const y = (v: number) => base - ((v - lo) / (hi - lo || 1)) * (base - PAD.top);
    const inner = width - PAD.left - PAD.right;
    const slot = inner / Math.max(1, points.length);
    const [t0, t1] = [points[0]?.t ?? 0, points[points.length - 1]?.t ?? 1];
    const x = (t: number, i: number) => (bars ? PAD.left + slot * (i + 0.5) : PAD.left + ((t - t0) / (t1 - t0 || 1)) * inner);
    // sotto l'asse: le ore contate dall'ultima, oppure una data per giorno, diradate quando non ci stanno
    const spots = s.hourly || bars ? points.map((p, i) => ({ t: p.t, i })) : points.flatMap((p, i) => (i && new Date(points[i - 1].t).toISOString().slice(0, 10) === new Date(p.t).toISOString().slice(0, 10) ? [] : [{ t: p.t, i }]));
    const every = Math.max(1, Math.ceil(spots.length / Math.max(1, Math.floor(inner / 76))));
    return { ticks, y, x, slot, t0, t1, marks: spots.filter((_, i) => (spots.length - 1 - i) % every === 0) };
  }, [s, width, base]);

  const zone = mounted && (s.hourly || !s.bars) && range !== "all" ? {} : { timeZone: "UTC" };
  const day = (t: number) => new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", ...zone }).format(new Date(t));
  const hour = (t: number) => new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", ...zone }).format(new Date(t));
  const when = (t: number) => (s.hourly || (!s.bars && range !== "all") ? `${day(t)}, ${hour(t)}` : day(t));

  const ready = s.points.length > 1 && (!s.bars || s.points.some((p) => p.v > 0));
  const picked = at !== null ? s.points[at] : undefined;
  const last = s.points.length - 1;
  const line = s.points.map((p, i) => `${i ? "L" : "M"}${g.x(p.t, i).toFixed(1)},${g.y(p.v).toFixed(1)}`).join("");
  const bar = (p: Point, i: number) => {
    const w = Math.max(2, Math.min(72, g.slot * 0.78));
    const h = Math.max(1.5, base - g.y(p.v));
    const x = g.x(p.t, i) - w / 2;
    const r = Math.min(4, w / 2, h);
    return `M${x},${base} V${base - h + r} Q${x},${base - h} ${x + r},${base - h} H${x + w - r} Q${x + w},${base - h} ${x + w},${base - h + r} V${base} Z`;
  };
  const near = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * width;
    setAt(s.points.reduce((best, p, k) => (Math.abs(g.x(p.t, k) - px) < Math.abs(g.x(s.points[best].t, best) - px) ? k : best), 0));
  };
  const size = s.points.length > 1 ? s.points[1].t - s.points[0].t : 0;
  const flags = patches.flatMap((p) => {
    if (!s.bars) return p.t >= g.t0 && p.t <= g.t1 ? [{ ...p, x: g.x(p.t, 0) }] : [];
    const i = s.points.findIndex((b) => p.t >= b.t && p.t < b.t + size);
    return i < 0 ? [] : [{ ...p, x: g.x(p.t, i) }];
  });
  const axis = (v: number) =>
    metric === "typical" ? pct(v) : metric === "listings" || metric === "sold" ? int(v) : new Intl.NumberFormat(locale, { style: "currency", currency, currencyDisplay: "narrowSymbol", maximumFractionDigits: (g.ticks[1] - g.ticks[0]) % 100 ? 2 : 0, minimumFractionDigits: 0 }).format(v / 100);

  return (
    <div className="mkt-pulse">
      <div role="group" aria-label={labels.measure} className="mkt-pulse-tabs">
        {PULSE_METRICS.map((m) => {
          const x = all[m];
          const worth = m === "typical" ? x.now : null;
          return (
            <button
              key={m}
              type="button"
              aria-pressed={m === metric}
              onClick={() => {
                setMetric(m);
                setAt(null);
              }}
            >
              <span className="mkt-pulse-name">{labels.names[m]}</span>
              <b className={worth !== null ? tone(m, worth) : undefined}>{say(m, x.now)}</b>
              <span className={`mkt-pulse-move ${x.change !== null ? tone(m, x.change) : ""}`}>{x.change !== null ? `${arrow(x.change)} ${plain(x.change)}` : ranges[range]}</span>
              <Spark points={x.points} bars={x.bars} />
            </button>
          );
        })}
      </div>

      <div className="mkt-pulse-body">
        <div className="min-w-0">
          <p className="mkt-pulse-about">
            {labels.about[metric]}
            {isSales(metric) && s.change !== null ? ` ${labels.versus}` : ""}
          </p>
          <div className="mkt-pulse-head">
            <p className="mkt-pulse-read" aria-live="polite">
              {picked ? when(picked.t) : s.bars ? ranges[range] : ready ? when(s.points[last].t) : ranges[range]} · <b>{say(metric, picked ? picked.v : s.now, 1)}</b>
            </p>
            <div role="group" aria-label={data.time} className="flex flex-wrap gap-1.5">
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
          <div ref={box} style={{ minHeight: H }}>
            {ready ? (
              <svg
                viewBox={`0 0 ${width} ${H}`}
                width={width}
                height={H}
                role="img"
                tabIndex={0}
                aria-label={`${labels.names[metric]}, ${ranges[range]}`}
                className="mkt-bars"
                onPointerMove={near}
                onPointerDown={near}
                onPointerLeave={() => setAt(null)}
                onBlur={() => setAt(null)}
                onKeyDown={(e) => {
                  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                  e.preventDefault();
                  setAt((i) => Math.max(0, Math.min(last, (i ?? (s.bars ? last + 1 : last)) + (e.key === "ArrowLeft" ? -1 : 1))));
                }}
              >
                <defs>
                  <linearGradient id={`${uid}-g`} x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="var(--color-sky)" stopOpacity={0.32} />
                    <stop offset="1" stopColor="var(--color-sky)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                {g.ticks.map((v) => (
                  <g key={v}>
                    <line x1={PAD.left} x2={width - PAD.right} y1={g.y(v)} y2={g.y(v)} stroke="color-mix(in srgb, var(--color-pale) 22%, transparent)" strokeWidth={1} />
                    <text x={PAD.left - 8} y={g.y(v)} textAnchor="end" dominantBaseline="middle" fontSize={12} fill="var(--color-pale)" className="font-mono">
                      {axis(v)}
                    </text>
                  </g>
                ))}
                {g.marks.map((m) => (
                  <text key={m.t} x={Math.min(width - 22, Math.max(PAD.left + 16, g.x(m.t, m.i)))} y={H - 7} textAnchor="middle" fontSize={12} fill="var(--color-pale)">
                    {s.hourly ? hour(m.t) : day(m.t)}
                  </text>
                ))}
                {flags.map((f) => (
                  <g key={f.label}>
                    <line x1={f.x} x2={f.x} y1={PAD.top - 4} y2={base} stroke="var(--color-gold)" strokeWidth={1.5} strokeDasharray="4 4" />
                    <text x={f.x + (f.x > width - 110 ? -6 : 6)} y={12} textAnchor={f.x > width - 110 ? "end" : "start"} fontSize={12} fontWeight={700} fill="var(--color-gold)">
                      {f.label}
                    </text>
                  </g>
                ))}
                {s.bars ? (
                  s.points.map((p, i) => (p.v > 0 ? <path key={p.t} d={bar(p, i)} fill={at === i ? "var(--postit-label)" : "var(--color-sky)"} /> : null))
                ) : (
                  <>
                    <path d={`${line}L${g.x(s.points[last].t, last)},${base}L${g.x(s.points[0].t, 0)},${base}Z`} fill={`url(#${uid}-g)`} />
                    <path d={line} fill="none" stroke="var(--color-sky)" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
                    {picked ? <line x1={g.x(picked.t, at!)} x2={g.x(picked.t, at!)} y1={PAD.top} y2={base} stroke="var(--color-pale)" strokeWidth={1} /> : null}
                    <circle cx={g.x((picked ?? s.points[last]).t, at ?? last)} cy={g.y((picked ?? s.points[last]).v)} r={5} fill="var(--color-sky)" stroke="var(--color-night)" strokeWidth={2} />
                  </>
                )}
              </svg>
            ) : (
              <p className="py-16 text-center text-pale">{data.empty}</p>
            )}
          </div>
          {ready ? (
            <details className="mt-1 text-sm">
              <summary className="cursor-pointer text-pale">{data.table}</summary>
              <div className="max-h-64 overflow-auto" tabIndex={0}>
                <table className="mkt-sales-table mt-2">
                  <thead>
                    <tr>
                      <th scope="col">{data.time}</th>
                      <th scope="col">{labels.names[metric]}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...s.points].reverse().map((p) => (
                      <tr key={p.t}>
                        <th scope="row">{when(p.t)}</th>
                        <td>{say(metric, p.v, 1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          ) : null}
        </div>

        {s.moves.length ? (
          <div className="mkt-pulse-side">
            <h2 className="t-panel">
              {metric === "avg" ? labels.dear : isSales(metric) ? labels.made : labels.moved}, {ranges[isSales(metric) && range === "all" ? "30d" : range]}
            </h2>
            <ol>
              {s.moves.map((m) => {
                const p = pieces[m.hash];
                return p ? (
                  <li key={m.hash}>
                    <span className="mkt-thumb">{p.image ? <Image src={p.image} alt="" fill sizes="44px" /> : null}</span>
                    <span className="min-w-0 flex-1">
                      <Link href={p.href} prefetch={false} className="mkt-name hover:underline">
                        {p.title}
                      </Link>
                      <span className="block truncate text-xs text-pale">{p.tag}</span>
                    </span>
                    <b className={isSales(metric) ? undefined : tone(metric, m.v)}>{sayMove(metric, m.v)}</b>
                  </li>
                ) : null;
              })}
            </ol>
          </div>
        ) : null}
      </div>
      {children}
    </div>
  );
}

/** La curva piccola dentro il tasto: solo la forma, i numeri stanno accanto. */
function Spark({ points, bars }: { points: Point[]; bars: boolean }) {
  if (points.length < 2) return null;
  const values = points.map((p) => p.v);
  const [lo, hi] = [bars ? 0 : Math.min(...values), Math.max(...values)];
  const y = (v: number) => 26 - ((v - lo) / (hi - lo || 1)) * 22;
  const [t0, t1] = [points[0].t, points[points.length - 1].t];
  return (
    <svg className="mkt-spark" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true">
      {bars ? (
        points.map((p, i) => <rect key={p.t} x={(i * 100) / points.length} width={Math.max(0.5, 100 / points.length - 1)} y={y(p.v)} height={26 - y(p.v)} />)
      ) : (
        <path d={points.map((p, i) => `${i ? "L" : "M"}${(((p.t - t0) / (t1 - t0 || 1)) * 100).toFixed(1)},${y(p.v).toFixed(1)}`).join("")} vectorEffect="non-scaling-stroke" />
      )}
    </svg>
  );
}
