"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "@/components/IntentLink";
import { convertCents, formatMoney } from "@/lib/market/market";
import { heatOf, squarify } from "@/lib/market/overview";
import { useMarketCurrency } from "./currency";
import "./market.css";

/** Quanti riquadri. */
const MAP_PIECES = { small: 16, wide: 48 } as const;

export type MapPiece = { href: string | null; title: string; tag: string; cents: number; pct: number | null };

/**
 * Dove vanno i soldi (14/12/2026, panoramica): un riquadro per pezzo, area = spesa di 7 giorni, colore = variazione del
 * prezzo in 24 ore, con segno e percentuale scritti (mai il solo colore). Nei riquadri piccoli resta la riga in alto, che
 * racconta quello sotto il dito o col fuoco. L'altezza è fissa, così la misura vera della larghezza non sposta la pagina.
 */
export function MoneyMap({ id, title, hint, legend, aria, pieces: all, more, usdPerEur, locale }: { id: string; title: string; hint: string; legend: { down: string; flat: string; up: string }; aria: string; pieces: MapPiece[]; more: string; usdPerEur: number | null; locale: string }) {
  const currency = useMarketCurrency(locale);
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1180, h: 420 });
  const [at, setAt] = useState<number | null>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // gli altri pezzi stanno nella riga sotto: in un riquadro solo dominavano la mappa, e sul telefono i piccoli non si leggono
  const limit = size.w < 640 ? MAP_PIECES.small : MAP_PIECES.wide;
  const pieces = useMemo(() => all.slice(0, limit), [all, limit]);
  const rest = all.slice(limit);
  const rects = useMemo(() => squarify(pieces.map((p) => p.cents), size.w, size.h), [pieces, size]);
  const money = (c: number) => formatMoney(convertCents(c, currency, usdPerEur) ?? c, currency, locale);
  const pct = (p: number | null) => (p === null ? "" : new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0, signDisplay: "exceptZero" }).format(p / 100));
  const words = (p: MapPiece) => [p.title, p.tag, money(p.cents), pct(p.pct)].filter(Boolean).join(" · ");
  return (
    <section aria-labelledby={id} className="min-w-0">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h2 id={id} className="t-item">
            {title}
          </h2>
          <p className="mt-1 text-sm text-pale-muted" aria-live="polite">
            {at !== null && pieces[at] ? <span className="text-chalk">{words(pieces[at])}</span> : hint}
          </p>
        </div>
        <ul className="flex gap-4 text-sm text-pale">
          {(["down", "flat", "up"] as const).map((k) => (
            <li key={k} className="flex items-center gap-1.5">
              <i className={`mkt-heat-key is-${k === "flat" ? k : `${k}2`}`} aria-hidden="true" />
              {legend[k]}
            </li>
          ))}
        </ul>
      </div>
      <div ref={box} className="mkt-map" role="list" aria-label={aria} onPointerLeave={() => setAt(null)}>
        {pieces.map((p, i) => {
          const r = rects[i];
          if (!r) return null;
          const style = { left: `${(r.x / size.w) * 100}%`, top: `${(r.y / size.h) * 100}%`, width: `${(r.w / size.w) * 100}%`, height: `${(r.h / size.h) * 100}%` };
          const inside = r.w >= 62 && r.h >= 40;
          const body = (
            <span className={`mkt-tile is-${heatOf(p.pct)}`}>
              {inside ? (
                <>
                  <b>{p.title}</b>
                  {r.h >= 78 && p.tag ? <span className="mkt-tile-tag">{p.tag}</span> : null}
                  {p.pct !== null ? <span>{pct(p.pct)}</span> : null}
                  {r.h >= 92 && r.w >= 74 ? <span>{money(p.cents)}</span> : null}
                </>
              ) : null}
            </span>
          );
          const on = { onPointerEnter: () => setAt(i), onFocus: () => setAt(i), onBlur: () => setAt(null) };
          return (
            <div key={p.href ?? `x${i}`} role="listitem" style={style}>
              {p.href ? (
                <Link href={p.href} prefetch={false} aria-label={words(p)} {...on}>
                  {body}
                </Link>
              ) : (
                <div aria-label={words(p)} role="img" {...on}>
                  {body}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {rest.length ? <p className="mt-2 text-sm text-pale-muted">{more.replace("{n}", new Intl.NumberFormat(locale).format(rest.length)).replace("{v}", money(rest.reduce((s, p) => s + p.cents, 0)))}</p> : null}
    </section>
  );
}
