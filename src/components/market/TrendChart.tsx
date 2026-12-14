"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { niceTicks } from "@/lib/market/market";
import { useMounted } from "@/lib/useMounted";
import "./market.css";

export type TrendSeries = { id: string; label: string; aria: string; daily: boolean; points: { t: number; v: number }[] };

/**
 * Una misura nel tempo (14/12/2026, panoramica): una linea sola, quindi niente legenda; in alto l'ultimo valore o quello
 * sotto il dito o scelto con le frecce, gli stessi numeri nella tabella richiudibile. `pct`: variazioni in percentuale,
 * con la linea dello zero; altrimenti quantità.
 */
export function TrendChart({ id, title, series, pct = false, locale, labels }: { id: string; title: string; series: TrendSeries[]; pct?: boolean; locale: string; labels: { table: string; time: string; value: string } }) {
  const mounted = useMounted();
  const [pick, setPick] = useState(series[0].id);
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
  const s = series.find((x) => x.id === pick) ?? series[0];
  const { points } = s;

  const zone = s.daily || !mounted ? { timeZone: "UTC" } : {};
  const day = (t: number) => new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", ...zone }).format(new Date(t));
  const when = (t: number) => (s.daily ? day(t) : new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", ...zone }).format(new Date(t)));
  const num = (v: number, digits = 0) => (pct ? new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: digits, signDisplay: "exceptZero" }).format(v / 100) : new Intl.NumberFormat(locale).format(Math.round(v)));

  const H = 190;
  const pad = { top: 10, right: 10, bottom: 24, left: 52 };
  const { ticks, x, y, marks } = useMemo(() => {
    const values = points.map((p) => p.v);
    const ticks = niceTicks(Math.min(0, ...values), Math.max(0, ...values), 4);
    const [lo, hi] = [Math.min(ticks[0], ...values), Math.max(ticks[ticks.length - 1], ...values)];
    const [t0, t1] = [points[0].t, points[points.length - 1].t];
    const x = (t: number) => 52 + ((t - t0) / (t1 - t0 || 1)) * (width - 62);
    const y = (v: number) => 166 - ((v - lo) / (hi - lo || 1)) * 156;
    // una data sotto l'asse per giorno, diradate quando non ci stanno
    const days = new Map<string, number>();
    for (const p of points) {
      const k = new Date(p.t).toISOString().slice(0, 10);
      if (!days.has(k)) days.set(k, p.t);
    }
    const all = [...days.values()];
    const every = Math.max(1, Math.ceil(all.length / Math.max(1, Math.floor((width - 62) / 64))));
    return { ticks, x, y, marks: all.filter((_, i) => (all.length - 1 - i) % every === 0) };
  }, [points, width]);
  const i = at !== null && points[at] ? at : points.length - 1;
  const now = points[i];
  const line = points.map((p, k) => `${k ? "L" : "M"}${x(p.t).toFixed(1)},${y(p.v).toFixed(1)}`).join("");
  const zero = y(0);
  const near = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * width;
    setAt(points.reduce((best, p, k) => (Math.abs(x(p.t) - px) < Math.abs(x(points[best].t) - px) ? k : best), 0));
  };

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h2 id={id} className="t-item">
          {title}
        </h2>
        {series.length > 1 ? (
          <div role="group" aria-label={title} className="flex gap-1.5">
            {series.map((x) => (
              <button
                key={x.id}
                type="button"
                onClick={() => {
                  setPick(x.id);
                  setAt(null);
                }}
                aria-pressed={x.id === s.id}
                className={`btn btn-choice px-3 py-1 text-xs ${x.id === s.id ? "is-on" : ""}`}
              >
                {x.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <p className="mt-2 font-mono text-sm text-chalk" aria-live="polite">
        {when(now.t)} · <b>{num(now.v, 1)}</b>
      </p>
      <div ref={box} className="mt-1">
        <svg
          viewBox={`0 0 ${width} ${H}`}
          width={width}
          height={H}
          role="img"
          tabIndex={0}
          aria-label={s.aria}
          className="mkt-bars"
          onPointerMove={near}
          onPointerDown={near}
          onPointerLeave={() => setAt(null)}
          onBlur={() => setAt(null)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            setAt(Math.max(0, Math.min(points.length - 1, i + (e.key === "ArrowLeft" ? -1 : 1))));
          }}
        >
          {ticks.map((v) => (
            <g key={v}>
              <line x1={pad.left} x2={width - pad.right} y1={y(v)} y2={y(v)} stroke={v === 0 ? "var(--color-felt-line)" : "var(--color-night-3)"} strokeWidth={v === 0 ? 2 : 1} />
              <text x={pad.left - 8} y={y(v)} textAnchor="end" dominantBaseline="middle" fontSize={11.5} fill="var(--color-chalk-muted)" className="font-mono">
                {num(v)}
              </text>
            </g>
          ))}
          {marks.map((t) => (
            <text key={t} x={Math.min(width - 24, Math.max(pad.left + 14, x(t)))} y={H - 6} textAnchor="middle" fontSize={11} fill="var(--color-chalk-muted)">
              {day(t)}
            </text>
          ))}
          <path d={`${line}L${x(points[points.length - 1].t)},${zero}L${x(points[0].t)},${zero}Z`} fill="var(--color-sky)" opacity={0.14} />
          <path d={line} fill="none" stroke="var(--color-sky)" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
          {at !== null ? <line x1={x(now.t)} x2={x(now.t)} y1={pad.top} y2={H - pad.bottom} stroke="var(--color-chalk-muted)" strokeWidth={1} /> : null}
          <circle cx={x(now.t)} cy={y(now.v)} r={4.5} fill="var(--color-sky)" stroke="var(--color-felt)" strokeWidth={2} />
        </svg>
      </div>
      <details className="mt-2 text-sm">
        <summary className="cursor-pointer text-pale-muted">{labels.table}</summary>
        <div className="max-h-64 overflow-auto" tabIndex={0}>
          <table className="mkt-sales-table mt-2">
            <thead>
              <tr>
                <th scope="col">{labels.time}</th>
                <th scope="col">{labels.value}</th>
              </tr>
            </thead>
            <tbody>
              {[...points].reverse().map((p) => (
                <tr key={p.t}>
                  <th scope="row">{when(p.t)}</th>
                  <td>{num(p.v, 1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
