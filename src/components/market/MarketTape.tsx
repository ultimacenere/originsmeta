"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "@/components/IntentLink";
import { Marquee } from "@/components/Marquee";
import { MarketMoney } from "./currency";
import "./market.css";

export type TapeItem = { slug: string; href: string; title: string; tag: string; image: string | null; cents: number; pct: number };

/** Pixel al secondo: più svelto del calendario, sono righe corte da leggere al volo. */
const SPEED = 32;

/** Il nastro del listino (MarketTicker.tsx): nome, livello, prezzo più basso e variazione in 24 ore, nella valuta scelta. */
export function MarketTape({
  items,
  usdPerEur,
  locale,
  labels,
  prevLabel,
  nextLabel,
  demo,
}: {
  items: TapeItem[];
  usdPerEur: number | null;
  locale: string;
  labels: { title: string; up: string; down: string };
  prevLabel: string;
  nextLabel: string;
  demo: string;
}) {
  const pathname = usePathname() ?? "";
  const pct = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  // la controfigura è un altro gioco: lì i prezzi di Origins confonderebbero
  if (pathname === demo || pathname.startsWith(`${demo}/`)) return null;
  return (
    <Marquee
      className="mkt-tape"
      ariaLabel={`${labels.title}: ${labels.up}, ${labels.down}`}
      prevLabel={prevLabel}
      nextLabel={nextLabel}
      speed={SPEED}
      watch={items}
      tail={() => null}
      // il periodo in testa a ogni giro: si legge appena si apre la pagina
      list={(key, hidden) => [
        <span key={`quando-${key}`} className="ticker-spacer" aria-hidden="true">
          {labels.title}
        </span>,
        ...items.map((it) => (
          <Link key={`${it.slug}-${key}`} href={it.href} prefetch={false} aria-hidden={hidden ? true : undefined} tabIndex={hidden ? -1 : undefined} className="mkt-tape-item">
            <span className="mkt-tape-art">{it.image ? <Image src={it.image} alt="" fill sizes="34px" /> : null}</span>
            <span className="mkt-tape-name">{it.title}</span>
            {it.tag ? <span className="mkt-tape-tag">{it.tag}</span> : null}
            <span className="mkt-tape-price">
              <MarketMoney cents={it.cents} usdPerEur={usdPerEur} locale={locale} />
            </span>
            <span className={`mkt-tape-move ${it.pct > 0 ? "is-up" : "is-down"}`}>
              <span className="sr-only">{it.pct > 0 ? labels.up : labels.down}</span>
              <span aria-hidden="true">{it.pct > 0 ? "▲" : "▼"}</span> {pct.format(Math.abs(it.pct))}%
            </span>
          </Link>
        )),
      ]}
    />
  );
}
