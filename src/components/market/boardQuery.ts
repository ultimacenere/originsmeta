"use client";

import { useMemo, useSyncExternalStore } from "react";
import { filtersToQuery, parseFilters, type BoardFilters } from "@/lib/market/filters";
import { parseListFilters, withListFilters, type ListFilters } from "@/lib/market/listFilters";
import { viewOf, withView } from "@/lib/market/view";

/**
 * I filtri del tabellone nell'indirizzo (09/12/2026, fase 1): la query string è l'unico posto dove stanno, così un
 * tabellone filtrato si condivide con un link e il tasto Indietro del browser non si perde. Le pagine restano ISR: il
 * server disegna il tabellone senza filtri, il browser legge l'indirizzo dopo l'idratazione. Lo leggono la vetrina e il
 * selettore delle fonti nella barra del Mercato; si scrive con `history.replaceState` (Next lo sincronizza con il suo
 * router senza ricaricare la pagina) più un evento, perché tutti i componenti si aggiornino insieme.
 */

const EVENT = "om-market-query";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("popstate", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("popstate", cb);
  };
}

const useSearch = () =>
  useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );

function write(qs: string) {
  window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
  window.dispatchEvent(new Event(EVENT));
}

export function useBoardFilters(): BoardFilters {
  const search = useSearch();
  return useMemo(() => parseFilters(new URLSearchParams(search)), [search]);
}

export function setBoardFilters(next: BoardFilters) {
  // la vista (schede o tabella, view.tsx) sta nello stesso indirizzo e non è un filtro: resta com'è
  write(withView(filtersToQuery(next), viewOf(window.location.search)));
}

/** I filtri di «In vendita» e «Vendite» (16/12/2026), nello stesso modo: restano dopo un ricaricamento della pagina. */
export function useListFilters(types: readonly { id: string }[]): [ListFilters, (patch: Partial<ListFilters>) => void] {
  const search = useSearch();
  const ids = types.map((t) => t.id).join(",");
  const f = useMemo(() => parseListFilters(search, ids.split(",")), [search, ids]);
  return [f, (patch) => write(withListFilters(window.location.search, { ...parseListFilters(window.location.search, ids.split(",")), ...patch }))];
}
