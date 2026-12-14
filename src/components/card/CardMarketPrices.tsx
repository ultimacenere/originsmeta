"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/IntentLink";
import { MarketMoney, ShopMoney } from "@/components/market/currency";
import { cheapestShop, type CardPrices } from "@/lib/market/cardPrices";
import type { CardPiece } from "@/lib/market/cardPieces";

/** Una lettura per visita: le altre schede aperte dopo riusano la stessa. */
let shared: Promise<CardPrices | null> | null = null;
function loadPrices(): Promise<CardPrices | null> {
  shared ??= fetch("/api/market/cards")
    .then((r) => (r.ok ? (r.json() as Promise<CardPrices>) : null))
    .catch(() => null)
    .then((v) => {
      // una lettura andata male non si tiene: la prossima scheda riprova
      if (!v) shared = null;
      return v;
    });
  return shared;
}

/**
 * Le versioni di una carta con il prezzo più basso su Steam. I prezzi si chiedono solo quando la sezione sta per entrare
 * nello schermo, così chi legge solo il testo della carta non costa una richiesta. Se non arrivano resta l'elenco dei link.
 */
export function CardMarketPrices({ pieces, base, locale, labels: l }: { pieces: readonly CardPiece[]; base: string; locale: string; labels: { none: string; shop: string; shopNote: string } }) {
  const box = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<CardPrices | null>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let alive = true;
    const io = new IntersectionObserver(
      (seen) => {
        if (!seen.some((s) => s.isIntersecting)) return;
        io.disconnect();
        void loadPrices().then((v) => alive && setData(v));
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => {
      alive = false;
      io.disconnect();
    };
  }, []);

  const offer = data ? cheapestShop(data.prices, pieces.map((p) => p.slug)) : null;
  const [before, after] = l.shop.split("{price}");
  return (
    <div ref={box}>
      <ul className="mt-3 divide-y divide-night-3">
        {pieces.map((p) => {
          const steam = data?.prices[p.slug]?.steam ?? null;
          return (
            <li key={p.slug} className="flex min-h-11 items-center justify-between gap-4 py-2">
              <Link href={`${base}/${p.slug}`} prefetch={false} className="link-mint min-w-0 break-words">
                {p.label}
              </Link>
              <span className="shrink-0 font-bold tabular-nums text-chalk">{!data ? null : steam === null ? <span className="text-sm font-normal text-pale-muted">{l.none}</span> : <MarketMoney cents={steam} usdPerEur={data.usdPerEur} locale={locale} />}</span>
            </li>
          );
        })}
      </ul>
      {offer ? (
        <div className="mt-4">
          <a href={offer.shop.url} target="_blank" rel="noopener" className="btn btn-primary" data-om-event="shop_click" data-om-placement="card">
            <span>
              {before}
              <ShopMoney cents={offer.shop.price} currency={offer.shop.currency} usdPerEur={data!.usdPerEur} locale={locale} />
              {after}
            </span>
          </a>
          <p className="mt-2 text-sm text-pale-muted">{l.shopNote}</p>
        </div>
      ) : null}
    </div>
  );
}
