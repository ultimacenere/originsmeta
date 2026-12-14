"use client";

import { formatMoney, type MarketCurrency } from "@/lib/market/market";
import { PRICE_BANDS } from "@/lib/market/overview";
import { useMarketCurrency } from "./currency";
import "./market.css";

/** Le offerte per fascia di prezzo, nella valuta scelta (14/12/2026, panoramica): i due conti arrivano già fatti dal server. */
export function PriceBands({ counts, labels, locale }: { counts: Record<MarketCurrency, number[]>; labels: { under: string; between: string; over: string }; locale: string }) {
  const currency = useMarketCurrency(locale);
  const n = counts[currency];
  const max = Math.max(...n, 1);
  const total = n.reduce((s, x) => s + x, 0) || 1;
  const money = (v: number) => formatMoney(v * 100, currency, locale).replace(/[.,]00(?!\d)/, "");
  const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? "");
  const name = (i: number) => (i === 0 ? fill(labels.under, { n: money(PRICE_BANDS[0]) }) : i === PRICE_BANDS.length ? fill(labels.over, { n: money(PRICE_BANDS[i - 1]) }) : fill(labels.between, { a: money(PRICE_BANDS[i - 1]), b: money(PRICE_BANDS[i]) }));
  return (
    <ul className="mkt-hbars mt-2">
      {n.map((x, i) => (
        <li key={i}>
          <span>{name(i)}</span>
          <i style={{ width: `${(x / max) * 100}%` }} aria-hidden="true" />
          <b>
            {new Intl.NumberFormat(locale).format(x)} <span>({new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 }).format(x / total)})</span>
          </b>
        </li>
      ))}
    </ul>
  );
}
