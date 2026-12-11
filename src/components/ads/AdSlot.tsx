"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { IN_CONTENT_OPTIONS, IN_CONTENT_SLOTS, adsAllowedPath, adsEnabled, slotSizes, type InContentSlot, type SlotShape } from "@/lib/ads/nitro";
import { createAd } from "@/lib/ads/nitroClient";

/**
 * Uno spazio pubblicitario nel testo (Nitro, 14/11/2026): la scritta "Pubblicità" sopra e l'altezza già riservata, così
 * la pagina non salta quando l'annuncio arriva. C'è solo con gli annunci accesi e sulle pagine che li ammettono; quando
 * si cambia pagina React toglie il contenitore e Nitro libera lo spazio da solo. `n` distingue più spazi dello stesso
 * posto; `shape` è il riquadro o la fascia bassa (SLOT_SIZES).
 */
export function AdSlot({ slot, label, n, shape = "box", className = "" }: { slot: InContentSlot; label: string; n?: number; shape?: SlotShape; className?: string }) {
  const pathname = usePathname();
  const on = adsEnabled() && adsAllowedPath(pathname);
  const id = n === undefined ? IN_CONTENT_SLOTS[slot] : `${IN_CONTENT_SLOTS[slot]}-${n}`;
  const box = useRef<HTMLDivElement>(null);
  // una richiesta per contenitore: React in sviluppo esegue gli effetti due volte, il ref resta lo stesso
  const requested = useRef(false);

  useEffect(() => {
    if (!on || requested.current || !box.current) return;
    const sizes = slotSizes(shape, box.current.clientWidth);
    if (!sizes.length) return;
    requested.current = true;
    createAd(id, { ...IN_CONTENT_OPTIONS, sizes });
  }, [on, id, shape]);

  if (!on) return null;
  return (
    <aside aria-label={label} className={`ad-slot ${shape === "banner" ? "is-banner" : ""} ${className}`}>
      <p className="ad-slot-label">{label}</p>
      <div ref={box} id={id} className="ad-slot-box" />
    </aside>
  );
}

/** Lo spazio in fondo alle pagine, prima del piede: sta nel layout, quindi vale per tutte (11/12/2026). */
export function PageEndAd({ label }: { label: string }) {
  const pathname = usePathname();
  // la chiave cambia con la pagina: ogni pagina ha il suo annuncio
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
      <AdSlot key={pathname} slot="end" label={label} />
    </div>
  );
}
