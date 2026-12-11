"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { GLOBAL_PLACEMENTS, NITRO_SITE_ID, RAIL_PLACEMENTS, adsEnabled, contentWidth, pageKind, railSizes } from "@/lib/ads/nitro";
import { createAd, loadNitroScript, refreshCcpaLinks, removeAd, retryEmptyAdsOnConsent, setNitroCmpLanguage, syncGaConsentFromNitro } from "@/lib/ads/nitroClient";

/** Altezza dell'anchor in fondo allo schermo: la leggono il piede della pagina e i tasti fissi (globals.css, FeedbackWidget…). */
const ANCHOR_VAR = "--ad-anchor-h";

/** Gli spazi di tutte le pagine già chiesti a Nitro in questa scheda: niente richieste doppie (React in sviluppo esegue gli effetti due volte). */
const requested = new Set<string>();

/** Quanto dell'elemento si vede davvero nello schermo (un anchor che scivola via conta 0). */
function visibleHeight(el: HTMLElement | null): number {
  if (!el || !el.isConnected) return 0;
  const r = el.getBoundingClientRect();
  return Math.max(0, Math.round(Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0)));
}

/**
 * Gli annunci di Nitro su tutto il sito (14/11/2026), nel layout della lingua: carica lo script una volta per scheda,
 * crea gli spazi di tutte le pagine (anchor, video, colonne) solo sulle pagine che li ammettono e li toglie dalle altre,
 * riporta la scelta su Google Analytics fatta nella finestra di Nitro, rimette il link della CCPA dopo ogni cambio di
 * pagina e scrive l'altezza dell'anchor in `--ad-anchor-h`. Si monta solo con gli annunci accesi (`adsEnabled`).
 */
export function NitroAds() {
  const pathname = usePathname();
  const kind = pageKind(pathname);

  // La finestra del consenso nella lingua della pagina (cookie ncmp-lang, 26/11/2026), prima dello script e a ogni cambio
  const locale = pathname.split("/")[1] ?? "";
  useEffect(() => {
    if (adsEnabled()) setNitroCmpLanguage(locale);
  }, [locale]);

  useEffect(() => {
    if (!adsEnabled() || !NITRO_SITE_ID) return;
    loadNitroScript(NITRO_SITE_ID);
    return syncGaConsentFromNitro();
  }, []);

  useEffect(() => {
    if (!adsEnabled()) return;
    for (const p of GLOBAL_PLACEMENTS) {
      if (kind === "content" || (kind === "tool" && p.tools)) {
        if (requested.has(p.id) || document.getElementById(p.id)) continue;
        requested.add(p.id);
        createAd(p.id, p.options);
      } else if (requested.has(p.id)) {
        removeAd(p.id);
        requested.delete(p.id);
      }
    }
    if (!kind) document.documentElement.style.removeProperty(ANCHOR_VAR);
  }, [kind]);

  useEffect(() => (adsEnabled() ? retryEmptyAdsOnConsent() : undefined), []);

  // Le colonne laterali (11/12/2026): le misure che entrano accanto al contenuto di questa pagina, rifatte quando cambia
  // pagina o la finestra cambia larghezza. Un annuncio nuovo solo se le misure sono diverse da quelle di prima.
  const rails = useRef("");
  useEffect(() => {
    if (!adsEnabled()) return;
    const place = () => {
      const fit = (video: boolean) => (kind ? railSizes(document.documentElement.clientWidth, window.innerHeight, contentWidth(pathname), video) : []);
      const sizes = { left: fit(false), right: fit(kind === "content") };
      // sotto la testata, il calendario e, in home, lo slider
      const top = Math.round((document.getElementById("main")?.getBoundingClientRect().top ?? 0) + window.scrollY);
      const key = JSON.stringify([sizes, top]);
      if (key === rails.current) return;
      rails.current = key;
      const footer = document.querySelector("body > footer")?.clientHeight ?? 0;
      for (const p of RAIL_PLACEMENTS) {
        removeAd(p.id);
        const own = p.id === "om-rail-left" ? sizes.left : sizes.right;
        if (own.length) createAd(p.id, { ...p.options, sizes: own, railOffsetTop: top + 10, railOffsetBottom: footer + 24 });
      }
    };
    let timer = window.setTimeout(place, 0);
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(place, 500);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, [kind, pathname]);

  useEffect(() => {
    if (adsEnabled()) refreshCcpaLinks();
  }, [pathname]);

  useEffect(() => {
    if (!adsEnabled()) return;
    const root = document.documentElement;
    let observer: ResizeObserver | null = null;
    let observed: string | null = null;
    const measure = (id: string) => {
      const h = visibleHeight(document.getElementById(id));
      if (h > 0) root.style.setProperty(ANCHOR_VAR, `${h}px`);
      else root.style.removeProperty(ANCHOR_VAR);
    };
    // nitroAds.anchorVisibility: l'anchor compare o sparisce (anche quando lo si chiude); detail.id = id dello spazio
    const onVisibility = (e: Event) => {
      const id = (e as CustomEvent<{ id?: string }>).detail?.id;
      if (!id) return;
      requestAnimationFrame(() => measure(id));
      const el = document.getElementById(id);
      if (el && observed !== id && typeof ResizeObserver !== "undefined") {
        observer?.disconnect();
        observer = new ResizeObserver(() => measure(id));
        observer.observe(el);
        observed = id;
      }
    };
    document.addEventListener("nitroAds.anchorVisibility", onVisibility);
    return () => {
      document.removeEventListener("nitroAds.anchorVisibility", onVisibility);
      observer?.disconnect();
      root.style.removeProperty(ANCHOR_VAR);
    };
  }, []);

  return null;
}
