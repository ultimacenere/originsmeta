"use client";

import Image from "next/image";
import { useEffect, useSyncExternalStore } from "react";
import { parseView, pickView, viewOf, viewWord, withView, type MarketView } from "@/lib/market/view";

/**
 * L'interruttore Schede / Tabella del Mercato (13/12/2026): una scelta sola per tutte le pagine, in localStorage e
 * nell'indirizzo (regole in src/lib/market/view.ts). L'HTML del server ha la vista di partenza della pagina, il browser
 * passa a quella scelta dopo l'idratazione, come per la valuta (currency.tsx).
 */

const KEY = "originsmeta.market.view.v1";
const EVENT = "om-market-view";

function stored(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function subscribe(cb: () => void) {
  const events = [EVENT, "storage", "popstate"];
  for (const e of events) window.addEventListener(e, cb);
  return () => {
    for (const e of events) window.removeEventListener(e, cb);
  };
}

export function useMarketView(start: MarketView): MarketView {
  return useSyncExternalStore(
    subscribe,
    () => pickView(window.location.search, stored(), start),
    () => start,
  );
}

const write = (view: MarketView) => window.history.replaceState(null, "", `${window.location.pathname}?${withView(window.location.search, view)}${window.location.hash}`);

export function ViewSwitch({ start, page, labels, className = "" }: { start: MarketView; page: string; labels: { label: string; cards: string; table: string }; className?: string }) {
  const view = useMarketView(start);
  // chi ha già scelto trova la sua vista anche nell'indirizzo, pronto da condividere
  useEffect(() => {
    const mine = parseView(stored());
    if (mine && !viewOf(window.location.search)) write(mine);
  }, [page]);
  const choose = (v: MarketView) => {
    try {
      window.localStorage.setItem(KEY, viewWord(v));
    } catch {
      /* senza localStorage la scelta resta nell'indirizzo */
    }
    write(v);
    window.dispatchEvent(new Event(EVENT));
  };
  return (
    <div role="group" aria-label={labels.label} className={`flex items-center gap-1.5 ${className}`}>
      {(["cards", "table"] as const).map((v) => (
        <button key={v} type="button" onClick={() => choose(v)} aria-pressed={view === v} className={`btn btn-choice px-3 py-1 text-xs ${view === v ? "is-on" : ""}`}>
          {labels[v]}
        </button>
      ))}
    </div>
  );
}

/** L'immagine di una riga: piccola, e grande quanto la colonna quando l'elenco è in schede. */
export function RowThumb({ src }: { src: string | null }) {
  const cards = useMarketView("table") === "cards";
  return <span className="mkt-thumb">{src ? <Image src={src} alt="" fill sizes={cards ? "(min-width: 640px) 180px, 45vw" : "44px"} /> : null}</span>;
}

/** Attorno a un elenco disegnato dal server: in schede o in righe cambia solo la classe (market.css, `.mkt-view`). */
export function ViewArea({ start, className = "", children }: { start: MarketView; className?: string; children: React.ReactNode }) {
  return <div className={`mkt-view is-${useMarketView(start)} ${className}`}>{children}</div>;
}
