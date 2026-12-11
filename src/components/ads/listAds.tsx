import type { ReactNode } from "react";
import { adsEnabled } from "@/lib/ads/nitro";
import { AdSlot } from "./AdSlot";

/**
 * Gli annunci dentro un elenco lungo (11/12/2026): il primo dopo `first` voci, poi uno ogni `every`, al massimo `max`.
 * `items` sono i `<li>` già scritti; nelle griglie l'annuncio prende la riga intera e l'elenco ha `grid-flow-dense`, così
 * non lascia buchi. Mai in fondo all'elenco: lì c'è già lo spazio di fine pagina.
 */
export function withListAds(items: ReactNode[], { label, first, every, max = 8 }: { label: string; first: number; every: number; max?: number }): ReactNode[] {
  if (!adsEnabled()) return items;
  const out: ReactNode[] = [];
  let n = 0;
  items.forEach((item, i) => {
    if (n < max && i >= first && (i - first) % every === 0) {
      n += 1;
      out.push(
        <li key={`ad-${n}`} className="col-span-full min-w-0">
          <AdSlot slot="list" n={n} label={label} />
        </li>,
      );
    }
    out.push(item);
  });
  return out;
}
