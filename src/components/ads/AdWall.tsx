"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";
import { wallAllowedPath } from "@/lib/ads/nitro";
import { detectAdblock } from "@/lib/ads/adblockClient";
import type { AdWallLabels } from "@/lib/adWallLabels";

/**
 * La finestra per chi blocca gli annunci (11/12/2026, Pierluigi: "se non tolgono l'ad blocker il sito non lo vedono"): a
 * tutto schermo, non si chiude, resta solo "L'ho disattivato, ricarica". Si accende con ADBLOCK_WALL (adblock.ts), solo
 * dopo una prova nel browser, quindi nell'HTML che leggono i motori di ricerca non c'è. Mai nelle pagine senza annunci né
 * nella scheda di un torneo (`wallAllowedPath`): chi gioca deve poter fare il check-in e mettere il risultato.
 */
export function AdWall({ labels }: { labels: AdWallLabels }) {
  const pathname = usePathname();
  const [blocked, setBlocked] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  const show = blocked && wallAllowedPath(pathname);

  useEffect(() => {
    let live = true;
    const start = () => void detectAdblock().then((b) => live && setBlocked(b));
    // a pagina caricata, per non rubare rete al contenuto
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      live = false;
      window.removeEventListener("load", start);
    };
  }, []);

  useEffect(() => {
    if (!show) return;
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    trackEvent("adblock_wall_view", {});
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, [show]);

  if (!show) return null;
  return (
    <dialog
      ref={ref}
      data-nosnippet=""
      aria-labelledby="om-notice-title"
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto border-0 bg-felt-deep p-4 text-pale backdrop:bg-felt-deep sm:p-6"
      onCancel={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if (e.key === "Escape") e.preventDefault();
      }}
      // il secondo Esc di Chrome chiude comunque la finestra: si riapre
      onClose={(e) => e.currentTarget.showModal()}
    >
      <div className="flex min-h-full items-center justify-center">
        <div className="card-night w-full max-w-xl p-6 sm:p-8">
          <h2 id="om-notice-title" className="t-section">
            {labels.title}
          </h2>
          <p className="mt-3 text-pale">{labels.text}</p>
          <ol className="mt-5 list-decimal space-y-2 pl-5 text-pale">
            {labels.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <button
            type="button"
            className="btn btn-primary mt-6 w-full justify-center"
            onClick={() => {
              trackEvent("adblock_wall_reload", {});
              window.location.reload();
            }}
          >
            {labels.reload}
          </button>
          <p className="mt-4 text-sm text-pale-muted">
            {labels.other}{" "}
            <a href="mailto:staff@originsmeta.com" className="link-mint">
              staff@originsmeta.com
            </a>
          </p>
        </div>
      </div>
    </dialog>
  );
}
