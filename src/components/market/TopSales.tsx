"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "@/components/IntentLink";
import { MARKET_RANGES, convertCents, type MarketRange } from "@/lib/market/market";
import { fillMarket } from "@/lib/marketLabels";
import type { MarketOverviewLabels } from "@/lib/marketOverviewLabels";
import { useMounted } from "@/lib/useMounted";
import { MarketMoney, useMarketCurrency } from "./currency";
import type { PulsePiece } from "./MarketPulse";
import "./market.css";

/** `rate`: dollari per euro del giorno della vendita. */
export type TopSale = PulsePiece & { t: number; price: number; n: number; rate: number | null };

/**
 * Le vendite al prezzo più alto (24/12/2026, richiesta di Tim di Koin: "top sales of the day/week/month/all time"). Steam dà
 * per ogni ora quante copie e il prezzo mediano: con una copia sola è il prezzo di quella vendita, con di più la riga lo
 * dice. Il grado della copia venduta Steam non lo dice, quindi non c'è. Le vendite di più di un mese prima della prima
 * lettura sono raggruppate per giorno: l'ora si scrive solo nelle ultime 24 ore.
 */
export function TopSales({ sales, first, locale, labels: L, ranges, period }: { sales: Record<MarketRange, TopSale[]>; first: string; locale: string; labels: MarketOverviewLabels["top"]; ranges: Record<MarketRange, string>; period: string }) {
  const [range, setRange] = useState<MarketRange>("24h");
  const mounted = useMounted();
  const currency = useMarketCurrency(locale);
  const when = (t: number) =>
    range === "24h"
      ? new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", ...(mounted ? {} : { timeZone: "UTC" }) }).format(new Date(t))
      : new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", ...(range === "all" ? { year: "numeric" } : {}), timeZone: "UTC" }).format(new Date(t));
  // ogni vendita ha il cambio del suo giorno: due prezzi vicini in dollari possono scambiarsi di posto in euro
  const worth = (s: TopSale) => convertCents(s.price, currency, s.rate) ?? s.price;
  const rows = [...sales[range]].sort((a, b) => worth(b) - worth(a) || b.t - a.t);
  return (
    <section aria-labelledby="ov-top">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <h2 id="ov-top" className="t-item">
          {L.title}
        </h2>
        <div role="group" aria-label={period} className="flex flex-wrap gap-1.5">
          {MARKET_RANGES.map((r) => (
            <button key={r} type="button" onClick={() => setRange(r)} aria-pressed={range === r} className={`btn btn-choice px-3 py-1 text-xs ${range === r ? "is-on" : ""}`}>
              {ranges[r]}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-1 text-sm text-pale">
        {L.about} {range === "all" ? first : null}
      </p>
      {rows.length ? (
        <ol className="mkt-offers is-table mkt-top mt-2">
          {rows.map((s, i) => (
            <li key={`${s.href}-${s.t}`}>
              <span className="mkt-top-rank" aria-hidden="true">
                {i + 1}
              </span>
              <span className="mkt-thumb">{s.image ? <Image src={s.image} alt="" fill sizes="44px" /> : null}</span>
              <span className="mkt-row">
                <span className="min-w-0 flex-1">
                  <Link href={s.href} prefetch={false} className="mkt-name hover:underline">
                    {s.title}
                  </Link>
                  <span className="block truncate text-xs text-pale-muted">{s.tag}</span>
                </span>
                <span className="mkt-row-end">
                  <b className="font-mono text-chalk">
                    <MarketMoney cents={s.price} usdPerEur={s.rate} locale={locale} />
                  </b>
                  <span className="block text-xs text-pale">
                    {when(s.t)}
                    {s.n > 1 ? <span className="block">{fillMarket(L.many, { n: String(s.n) })}</span> : null}
                  </span>
                </span>
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-2 text-sm text-pale-muted">{L.none}</p>
      )}
    </section>
  );
}
