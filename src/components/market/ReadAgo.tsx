"use client";

import { useEffect, useState } from "react";
import { useMounted } from "@/lib/useMounted";
import { agoParts, isStaleRead } from "@/lib/market/market";

/**
 * Da quanto tempo sono stati letti i prezzi ("4 minuti fa"), riscritto ogni 30 secondi. Prima la pagina scriveva data e
 * ora nel fuso di chi guarda, senza dirlo: il 13/12/2026 le 14:33 UTC lette da New York erano "9:33 AM" e sembravano
 * cinque ore di ritardo. Nell'HTML resta l'ora UTC con l'etichetta (uguale per tutti, niente differenze di
 * idratazione); data e ora locali complete, con il fuso, stanno nel title. Oltre `MARKET_STALE_MINUTES` è in giallo
 * (con `plain` mai: è l'ora di una vendita, non di una lettura in ritardo).
 */
export function ReadAgo({ iso, locale, utcLabel, plain = false }: { iso: string; locale: string; utcLabel: string; plain?: boolean }) {
  const mounted = useMounted();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const utc = `${new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }).format(d)} ${utcLabel}`;
  if (!mounted) return <time dateTime={iso}>{utc}</time>;
  const { value, unit } = agoParts(d.getTime(), now);
  const local = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZoneName: "short" }).format(d);
  return (
    <time dateTime={iso} title={`${local} · ${utc}`} className={!plain && isStaleRead(d.getTime(), now) ? "text-gold" : undefined}>
      {new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(value, unit)}
    </time>
  );
}
