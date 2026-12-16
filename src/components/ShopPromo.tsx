"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { CONSENT_EVENT, PREFERENCES_EVENT, getConsent, type Consent } from "@/lib/consent";
import { trackEvent } from "@/lib/analytics";
import { isBusy, otherPanelOpen, setPanelOpen } from "@/lib/autoOpen";
import { promoQuietPath } from "@/lib/tournamentPromo";
import { SHOP_PROMO_DELAY_MS, SHOP_PROMO_NO_CONSENT_MS, SHOP_PROMO_SEEN_KEY, type ShopPromoText } from "@/lib/shopPromo";

/** Nome del popup fra i riquadri che si aprono da soli (src/lib/autoOpen.ts). */
const PANEL_ID = "shop-promo";

type CloseMethod = "close" | "later" | "esc" | "backdrop";

/** Anche con lo storage bloccato il popup non si riapre a ogni pagina della scheda. */
let seenInTab = false;

function seen(id: string): boolean {
  if (seenInTab) return true;
  try {
    return localStorage.getItem(SHOP_PROMO_SEEN_KEY) === id;
  } catch {
    return false;
  }
}

function markSeen(id: string) {
  seenInTab = true;
  try {
    localStorage.setItem(SHOP_PROMO_SEEN_KEY, id);
  } catch {
    /* storage non disponibile: resta il ricordo della scheda */
  }
}

/* Consenso cookie come "store esterno", come nel popup del torneo: sul server e nell'idratazione vale UNKNOWN. */
const UNKNOWN = "unknown" as const;
function subscribeConsent(cb: () => void) {
  window.addEventListener(CONSENT_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CONSENT_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
const consentOnServer = (): typeof UNKNOWN => UNKNOWN;

/**
 * Popup "Il Market è aperto!!" verso omnimeta.shop (16/12/2026): testi e regole in src/lib/shopPromo.ts. Stessa cornice e
 * stessa accessibilità del popup di un torneo (TournamentPromo.tsx): <dialog> modale nativo, Esc, tasto Indietro, clic
 * fuori; al centro da 640 px con la grafica dello shop, sotto un foglio dal basso senza.
 */
export function ShopPromoDialog({ id, href, text }: { id: string; href: string; text: ShopPromoText }) {
  const quiet = promoQuietPath(usePathname() ?? "");

  const consent = useSyncExternalStore<Consent | null | typeof UNKNOWN>(subscribeConsent, getConsent, consentOnServer);
  const [bannerReopened, setBannerReopened] = useState(false);
  const [decidedInTab, setDecidedInTab] = useState(false);
  // nessuna richiesta di consenso a schermo, pur senza una scelta salvata: vedi l'effetto qui sotto
  const [noConsentUi, setNoConsentUi] = useState(false);
  const bannerOpen = consent === UNKNOWN || bannerReopened || (consent === null && !decidedInTab && !noConsentUi);

  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const downOnBackdrop = useRef(false);
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const pitchId = `${baseId}-pitch`;

  useEffect(() => {
    const reopened = () => setBannerReopened(true);
    const decided = () => {
      setBannerReopened(false);
      setDecidedInTab(true);
    };
    window.addEventListener(PREFERENCES_EVENT, reopened);
    window.addEventListener(CONSENT_EVENT, decided);
    return () => {
      window.removeEventListener(PREFERENCES_EVENT, reopened);
      window.removeEventListener(CONSENT_EVENT, decided);
    };
  }, []);

  // Senza una scelta sui cookie si aspetta, ma solo se qualcuno la sta chiedendo: con Nitro il nostro banner può non
  // comparire e la loro finestra nemmeno, e il popup non si aprirebbe mai ("chiunque entri nel sito"). Dopo
  // SHOP_PROMO_NO_CONSENT_MS si guarda se c'è a schermo il nostro banner o la finestra di Nitro (`cmpuishown`); se non c'è
  // nessuna delle due si va avanti, altrimenti si ricontrolla.
  useEffect(() => {
    if (consent !== null || decidedInTab || noConsentUi) return;
    let nitroShown = false;
    let listening = false;
    const listen = () => {
      const tcf = window.__tcfapi;
      if (listening || typeof tcf !== "function") return;
      listening = true;
      tcf("addEventListener", 2, (data, success) => {
        if (success && data) nitroShown = data.eventStatus === "cmpuishown";
      });
    };
    let timer = 0;
    const check = () => {
      listen();
      if (nitroShown || document.querySelector('[aria-labelledby="cookie-title"]')) timer = window.setTimeout(check, SHOP_PROMO_DELAY_MS);
      else setNoConsentUi(true);
    };
    const early = window.setTimeout(listen, SHOP_PROMO_NO_CONSENT_MS / 2);
    timer = window.setTimeout(check, SHOP_PROMO_NO_CONSENT_MS);
    return () => {
      window.clearTimeout(early);
      window.clearTimeout(timer);
    };
  }, [consent, decidedInTab, noConsentUi]);

  useEffect(() => {
    if (open || quiet || bannerOpen || seen(id)) return;
    let timer = 0;
    const tryOpen = () => {
      if (seen(id)) return;
      if (document.hidden || isBusy() || otherPanelOpen(PANEL_ID)) {
        timer = window.setTimeout(tryOpen, SHOP_PROMO_DELAY_MS);
        return;
      }
      setOpen(true);
    };
    timer = window.setTimeout(tryOpen, SHOP_PROMO_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [open, quiet, bannerOpen, id]);

  useEffect(() => {
    if (!open) return;
    setPanelOpen(PANEL_ID, true);
    const d = dialogRef.current;
    if (d && !d.open) {
      try {
        d.showModal();
      } catch {
        /* già aperto o non collegato */
      }
    }
    trackEvent("shop_promo_view", { promo: id });
    return () => setPanelOpen(PANEL_ID, false);
  }, [open, id]);

  if (!open) return null;

  const finish = (method?: CloseMethod) => {
    markSeen(id);
    if (method) trackEvent("shop_promo_close", { promo: id, method });
    const d = dialogRef.current;
    if (d?.open) d.close();
    setOpen(false);
  };

  return (
    <dialog
      ref={dialogRef}
      className="promo-dialog"
      aria-labelledby={titleId}
      aria-describedby={pitchId}
      onCancel={(e) => {
        e.preventDefault();
        finish("esc");
      }}
      onClose={() => {
        markSeen(id);
        setOpen(false);
      }}
      onPointerDown={(e) => {
        downOnBackdrop.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && downOnBackdrop.current) finish("backdrop");
      }}
    >
      <div className="card-night promo-card relative">
        <button type="button" className="promo-close" onClick={() => finish("close")} aria-label={text.close}>
          <span aria-hidden="true">×</span>
        </button>
        {/* la grafica dello shop sta nella metà destra dell'immagine (la sinistra è lo spazio del testo della slide) */}
        <div className="promo-cover aspect-[2/1] overflow-hidden">
          <Image src="/media/omnimeta-shop-slide.webp" width={1920} height={960} sizes="56rem" alt="" className="absolute top-1/2 left-0 h-auto w-[190%] max-w-none -translate-x-[48%] -translate-y-[44%]" />
        </div>
        <div className="p-6 text-center sm:p-7">
          <h2 id={titleId} className="t-page px-8">
            {text.title}
          </h2>
          <p id={pitchId} className="mt-3 text-base text-pale">
            {text.pitch}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
            <a
              href={href}
              target="_blank"
              rel="noopener"
              className="btn btn-primary min-w-0 flex-1 basis-48"
              onClick={() => {
                trackEvent("shop_click", { placement: "popup" });
                finish();
              }}
            >
              {text.cta} →
            </a>
            <button type="button" className="btn btn-ghost flex-none justify-center text-center max-sm:w-full" onClick={() => finish("later")}>
              {text.later}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
