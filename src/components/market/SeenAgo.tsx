"use client";

import { useEffect, useState } from "react";
import { seenSpan } from "@/lib/market/offers";
import { fillMarket } from "@/lib/marketLabels";
import type { MarketOfferLabels } from "@/lib/marketOfferLabels";
import { useMounted } from "@/lib/useMounted";
import { ReadAgo } from "./ReadAgo";

/** "c'era già 5 ore fa", "trovata 5 ore fa": il testo con l'ora al posto di {when}. */
export function WordAgo({ text, hideWord = false, ...ago }: { text: string; hideWord?: boolean; iso: string; locale: string; utcLabel: string }) {
  const [before, after = ""] = text.split("{when}");
  return (
    <>
      {hideWord ? <span className="mkt-when-word">{before}</span> : before}
      <ReadAgo {...ago} plain />
      {hideWord ? <span className="mkt-when-word">{after}</span> : after}
    </>
  );
}

/**
 * Da quando un annuncio è in vendita, per quanto ne sappiamo (seenSpan in src/lib/market/offers.ts). "5 minuti fa" solo se è vero:
 * dopo una pausa lunga fra due letture della carta è "ultime 3 h". Nel title le due ore, nel fuso di chi guarda.
 */
export function SeenAgo({ seen, gap, labels: L, locale, utcLabel }: { seen: number; gap: number | null; labels: Pick<MarketOfferLabels, "found" | "time">; locale: string; utcLabel: string }) {
  const mounted = useMounted();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  const span = mounted ? seenSpan(seen, gap, now) : null;
  // «trovata» lo dicono già i titoletti: nella riga fitta serve lo spazio per il nome. Senza limite invece si legge
  if (!span || span.kind === "at" || span.kind === "found") return <WordAgo text={L.found} hideWord={span?.kind !== "found"} iso={new Date(seen).toISOString()} locale={locale} utcLabel={utcLabel} />;
  const int = (n: number) => new Intl.NumberFormat(locale).format(n);
  const at = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  return (
    <time dateTime={new Date(seen).toISOString()} title={fillMarket(L.time.span, { a: at.format(seen - (gap ?? 0) * 60_000), b: at.format(seen) })}>
      {span.kind === "between" ? fillMarket(L.time.between, { a: int(span.a), b: int(span.b) }) : fillMarket(span.unit === "h" ? L.time.within : L.time.withinMin, { n: int(span.n) })}
    </time>
  );
}
