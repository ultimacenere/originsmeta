"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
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

export type ViewLabels = { label: string; cards: string; table: string };

/** Accanto alla ricerca e col gradiente dei tasti principali (14/12/2026, Pierluigi: "che siano ben visibili"). Gli elenchi partono in righe. */
export function ViewSwitch({ labels }: { labels: ViewLabels }) {
  const page = usePathname();
  const view = useMarketView("table");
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
    <div role="group" aria-label={labels.label} className="mkt-viewswitch lg:mr-auto">
      {(["cards", "table"] as const).map((v) => (
        <button key={v} type="button" onClick={() => choose(v)} aria-pressed={view === v}>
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
