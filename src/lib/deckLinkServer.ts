import "server-only";
import { announcedPatch, linkCards, type LinkCard } from "@/lib/builderPatch";
import { cardLinkId, cleanDeckLinkName, decodeDeckLink } from "@/lib/deckLink";

/** Un link corto letto dal server: le carte con i loro valori, in ordine di costo. Null se il codice non vale. */
export type ReadDeckLink = { code: string; next: boolean; name: string; legendary: LinkCard | null; cards: LinkCard[] };

const tables = new Map<boolean, Map<number, LinkCard>>();
function table(next: boolean): Map<number, LinkCard> {
  let t = tables.get(next);
  if (!t) {
    t = new Map(linkCards(next).flatMap((c) => { const id = cardLinkId(c); return id ? [[id, c] as const] : []; }));
    tables.set(next, t);
  }
  return t;
}

export function readDeckLink(rawCode: string, rawName: string | null): ReadDeckLink | null {
  const code = rawCode.trim().toLowerCase();
  const next = code[0] === "b" && Boolean(announcedPatch);
  const byId = table(next);
  const deck = decodeDeckLink(code, (id) => byId.get(id));
  if (!deck) return null;
  const bySlug = new Map([...byId.values()].map((c) => [c.slug, c]));
  const cards = deck.cards
    .map((s) => bySlug.get(s)!)
    .sort((a, b) => (a.mana ?? 99) - (b.mana ?? 99) || a.name.localeCompare(b.name));
  return { code, next, name: cleanDeckLinkName(rawName), legendary: deck.legendary ? bySlug.get(deck.legendary)! : null, cards };
}

export { deckImageData } from "@/lib/builderExtras";
