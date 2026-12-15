import type { BuilderCard, CardValues, DeckState } from "./deckrules";

/**
 * I conti del deck builder nuovo (15/12/2026): valori con o senza la patch annunciata, curva, medie, differenze fra due
 * mazzi, bozze del browser. Funzioni pure, provate da builderTools.test.ts.
 */
export const CURVE_MAX = 10;
export const DRAFTS_MAX = 30;

/** La carta come si vede nel builder: i valori scelti (gioco di oggi o patch annunciata) e quelli di prima, se cambiano. */
export type ViewCard = BuilderCard & { was?: CardValues; note?: string; costChanged?: boolean; statsChanged?: boolean };

export function viewCard(c: BuilderCard, next: boolean): ViewCard {
  const to = next ? c.next : undefined;
  const was: CardValues | undefined = to ? { mana: c.mana, power: c.power, health: c.health } : next ? undefined : c.prev;
  if (!to && !was) return c;
  const now: CardValues = to ? { mana: to.mana, power: to.power, health: to.health } : { mana: c.mana, power: c.power, health: c.health };
  return {
    ...c,
    ...now,
    was,
    note: to?.note,
    costChanged: was?.mana !== undefined && was.mana !== now.mana,
    statsChanged: c.type === "unit" && ((was?.power !== undefined && was.power !== now.power) || (was?.health !== undefined && was.health !== now.health)),
  };
}

export const isChanged = (c: ViewCard) => Boolean(c.costChanged || c.statsChanged || c.note);
/** Si può giocare con i valori scelti? Le carte in arrivo solo con quelli della patch annunciata. */
export const isPlayable = (c: BuilderCard, next: boolean) => next || !c.arriving;

type Lookup = (slug: string) => BuilderCard | undefined;
type Deck = Pick<DeckState, "legendary" | "cards">;

export const deckSlugs = (d: Deck): string[] => [...(d.legendary ? [d.legendary] : []), ...d.cards];

export type DeckSummary = { curve: number[]; average: number; units: number; spells: number; low: number };

/** Copie per costo (0…9, 10 o più), costo medio, unità e magie fra le carte base, copie fino a 2 mana. */
export function deckSummary(d: Deck, lookup: Lookup): DeckSummary {
  const curve = Array<number>(CURVE_MAX + 1).fill(0);
  let copies = 0;
  let total = 0;
  let units = 0;
  let spells = 0;
  for (const slug of deckSlugs(d)) {
    const c = lookup(slug);
    if (!c) continue;
    const base = slug !== d.legendary;
    if (base) {
      if (c.type === "spell") spells++;
      else units++;
    }
    if (typeof c.mana !== "number") continue;
    const n = base ? 2 : 1;
    curve[Math.min(CURVE_MAX, c.mana)] += n;
    copies += n;
    total += n * c.mana;
  }
  return { curve, average: copies ? total / copies : 0, units, spells, low: curve[0] + curve[1] + curve[2] };
}

export type DeckDiff = { onlyA: string[]; common: string[]; onlyB: string[] };
export function deckDiff(a: Deck, b: Deck): DeckDiff {
  const A = deckSlugs(a);
  const B = deckSlugs(b);
  return { onlyA: A.filter((s) => !B.includes(s)), common: A.filter((s) => B.includes(s)), onlyB: B.filter((s) => !A.includes(s)) };
}

/** Bozza del browser: il mazzo nel suo codice OM1 (come i link) e quando è stata salvata. */
export type Draft = { code: string; at: number };

export function parseDrafts(raw: string | null): Draft[] {
  try {
    const list = JSON.parse(raw ?? "[]") as unknown;
    if (!Array.isArray(list)) return [];
    return list.filter((x): x is Draft => Boolean(x) && typeof x.code === "string" && typeof x.at === "number").slice(0, DRAFTS_MAX);
  } catch {
    return [];
  }
}

/** Mette una bozza in cima; lo stesso mazzo con lo stesso nome non si ripete, le più vecchie oltre il tetto escono. */
export function addDraft(list: readonly Draft[], code: string, at: number): Draft[] {
  return [{ code, at }, ...list.filter((d) => d.code !== code)].slice(0, DRAFTS_MAX);
}
