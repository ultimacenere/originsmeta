// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica tape.test.ts)
import { changePct } from "./market.ts";

/**
 * Il listino del Mercato (13/12/2026, Pierluigi: "solo sul market non parla più di eventi ma ci saranno le carte che
 * salgono e scendono di più, come su Bloomberg il Nasdaq"): quali pezzi scorrono nella striscia in cima alle pagine
 * /market. Variazione del prezzo più basso nelle ultime 24 ore, solo pezzi in vendita adesso.
 */

/** Sotto questi centesimi non è una notizia: da 0,08 a 0,09 fa +12%, ma è il gradino minimo di Steam. */
export const TAPE_MIN_CENTS = 5;
/** Quanti pezzi per verso, al massimo. */
export const TAPE_EACH = 12;

type Priced = { price: number | null; price24h: number | null; listings: number };

/** I pezzi che salgono e quelli che scendono di più, alternati (su, giù, su, giù…); finito un verso, il resto dell'altro. */
export function marketTape<T extends Priced>(items: readonly T[], each = TAPE_EACH): { item: T; pct: number }[] {
  const moved = items.flatMap((item) => {
    const pct = item.listings > 0 ? changePct(item.price, item.price24h) : null;
    return pct !== null && Math.abs(item.price! - item.price24h!) >= TAPE_MIN_CENTS ? [{ item, pct }] : [];
  });
  const up = moved.filter((m) => m.pct > 0).sort((a, b) => b.pct - a.pct).slice(0, each);
  const down = moved.filter((m) => m.pct < 0).sort((a, b) => a.pct - b.pct).slice(0, each);
  return Array.from({ length: Math.max(up.length, down.length) }, (_, i) => [up[i], down[i]])
    .flat()
    .filter((m) => m !== undefined);
}
