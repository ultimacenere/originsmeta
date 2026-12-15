/**
 * Regole di costruzione del mazzo di Origins TCG (playtest 2026).
 * Fonte: AMA del team Koin Games (recap pubblico): "deck construction is 13 cards, so that's 12 cards and one
 * legendary. And the 12 cards automatically get two copies... only one copy of the legendary" → 25 carte in gioco.
 * Il formato Conquest: più mazzi con Leggendarie diverse. Big Bob's Playtest Battle (post Steam del 25/08/2026)
 * chiedeva "at least 9 cards have to differ from deck to deck"; la Crimson Cup (annuncio del 24/09/2026) chiede
 * "almeno 8 carte uniche fra ogni coppia di mazzi". Da decisione di Pierluigi (analisi del 25/09/2026) il builder e
 * i tornei contano le carte uniche: ogni carta vale una volta a prescindere dalle copie, Leggendaria compresa,
 * quindi con 13 carte per mazzo due mazzi possono averne al massimo 5 in comune.
 */
export const RULES = {
  legendarySlots: 1,
  distinctCards: 12,
  copiesPerCard: 2,
  get deckSize() {
    return this.legendarySlots + this.distinctCards * this.copiesPerCard;
  },
  /** carte uniche minime fra due mazzi (Crimson Cup); i tornei possono sceglierne un altro valore, da 0 a 13 */
  conquestMinDifferent: 8,
  conquestDecks: 3,
} as const;

export type BuilderCard = {
  slug: string;
  name: string;
  type: "unit" | "spell" | "token";
  legendary: boolean;
  mana?: number;
  power?: number;
  health?: number;
  sagaLabel: string;
  key?: string;
  /** miniatura della carta ufficiale (160 px), assente sulle carte che il materiale non copre */
  thumb?: string;
  /** carta ufficiale intera (480 px): l anteprima al passaggio del mouse la mostra a metà pannello */
  image?: string;
  /** sola finestra d illustrazione: nei riquadri piccoli si legge molto meglio della carta intera */
  art?: string;
  /** testo dell abilità nella lingua della pagina e allineamento: servono all anteprima al passaggio del mouse */
  ability?: string;
  /** testo inglese, com'è nel gioco, solo sulle pagine non inglesi: la ricerca del pool trova "draw" anche dove c'è "Pesca" */
  abilityEn?: string;
  alignment?: "good" | "evil" | "neutral";
  alignmentLabel?: string;
  typeLabel?: string;
  /** carta inserita a mano dall'utente, non presente nel database */
  custom?: boolean;
  /** carta che oggi non è nel gioco, solo nel pool del Theory craft (29/10/2026) */
  theory?: boolean;
  /** nomi delle carte create che il testo della carta genera (`createdChain`), mostrati sotto la riga nel deck builder */
  creates?: string[];
  /** numero stabile della carta nei link corti /m/<codice> (deckLink.ts, 15/12/2026) */
  linkId?: number;
  /** valori con la patch annunciata e non ancora uscita (upcomingPatch.ts); assente se la patch non la tocca */
  next?: CardValues & { note?: string };
  /** carta che entra nel gioco con la patch annunciata: il titolo del suo gruppo. Finché non esce non si gioca */
  arriving?: string;
  /** valori prima dell'ultima patch, se li ha cambiati ed è uscita da meno di tre settimane */
  prev?: CardValues;
  /** entrata nel gioco con l'ultima patch, da meno di tre settimane */
  fresh?: boolean;
};

export type CardValues = { mana?: number; power?: number; health?: number };

export type DeckState = {
  name: string;
  legendary: string | null; // slug
  cards: string[]; // slug delle 12 carte base (ognuna vale 2 copie)
  /** carte personalizzate (fuori database) referenziate dagli slug custom:<nome> */
  customCards: BuilderCard[];
};

/** Ordine del pool e delle carte del mazzo: Leggendarie, poi costo, poi nome (le carte senza costo in fondo). */
export const byPoolOrder = (a: BuilderCard, b: BuilderCard) => Number(b.legendary) - Number(a.legendary) || (a.mana ?? 99) - (b.mana ?? 99) || a.name.localeCompare(b.name);

export const emptyDeck = (name = ""): DeckState => ({ name, legendary: null, cards: [], customCards: [] });

export type Issue = { level: "error" | "warn"; code: string };

export function validateDeck(deck: DeckState): Issue[] {
  const issues: Issue[] = [];
  if (!deck.legendary) issues.push({ level: "error", code: "missingLegendary" });
  if (deck.cards.length < RULES.distinctCards) issues.push({ level: "error", code: "tooFewCards" });
  if (deck.cards.length > RULES.distinctCards) issues.push({ level: "error", code: "tooManyCards" });
  if (new Set(deck.cards).size !== deck.cards.length) issues.push({ level: "error", code: "duplicateCard" });
  if (deck.cards.some((s) => s.startsWith("custom:"))) issues.push({ level: "warn", code: "hasCustom" });
  return issues;
}

export function isComplete(deck: DeckState): boolean {
  return validateDeck(deck).every((i) => i.level !== "error");
}

/** Multiset delle carte fisiche di un mazzo: slug -> copie. */
export function physicalCards(deck: DeckState): Map<string, number> {
  const m = new Map<string, number>();
  if (deck.legendary) m.set(deck.legendary, 1);
  for (const s of deck.cards) m.set(s, (m.get(s) ?? 0) + RULES.copiesPerCard);
  return m;
}

/** Carte uniche di A (Leggendaria compresa) che non compaiono in B: ogni carta conta una volta, a prescindere dalle copie. */
export function differentCards(a: DeckState, b: DeckState): number {
  const pb = new Set(physicalCards(b).keys());
  let diff = 0;
  for (const slug of physicalCards(a).keys()) if (!pb.has(slug)) diff++;
  return diff;
}

export function sharedCards(a: DeckState, b: DeckState): string[] {
  const pb = new Set(physicalCards(b).keys());
  return [...physicalCards(a).keys()].filter((s) => pb.has(s));
}

/** Carte base (Leggendaria esclusa) che due mazzi hanno in comune: ogni carta conta una volta. */
export function sharedBaseCards(a: DeckState, b: DeckState): string[] {
  const pb = new Set(b.cards);
  return [...new Set(a.cards)].filter((s) => pb.has(s));
}

/**
 * Carte base al massimo in comune che corrispondono a un minimo di carte uniche diverse (Leggendaria compresa, regola
 * dei tornei): con Leggendarie diverse due mazzi completi hanno 13 - diverse carte base in comune, quindi 8 → 5.
 */
export function maxSharedFor(minDifferent: number): number {
  return Math.max(0, Math.min(RULES.distinctCards, RULES.legendarySlots + RULES.distinctCards - minDifferent));
}

export type ConquestIssue = { code: string; decks?: [number, number]; value?: number };

/**
 * Controllo Conquest del deck builder (13/10/2026, Pierluigi: "carte massime in comune", Leggendarie diverse come regola
 * a parte): al massimo `maxShared` carte base in comune fra due mazzi qualsiasi, `value` = carte in comune.
 * Con Leggendarie diverse equivale a `validateConquest(decks, 13 - maxShared)`, che resta la regola di tornei e mazzi torneo.
 */
export function validateConquestShared(decks: DeckState[], rules: { maxShared: number; distinctLegendaries: boolean }): ConquestIssue[] {
  const issues: ConquestIssue[] = [];
  const legendaries = decks.map((d) => d.legendary).filter(Boolean) as string[];
  if (rules.distinctLegendaries && new Set(legendaries).size !== legendaries.length) issues.push({ code: "duplicateLegendary" });
  for (let i = 0; i < decks.length; i++) {
    for (let j = i + 1; j < decks.length; j++) {
      const shared = sharedBaseCards(decks[i], decks[j]).length;
      if (shared > rules.maxShared) issues.push({ code: "tooSimilar", decks: [i, j], value: shared });
    }
  }
  return issues;
}

export function validateConquest(decks: DeckState[], minDifferent: number = RULES.conquestMinDifferent): ConquestIssue[] {
  const issues: ConquestIssue[] = [];
  const legendaries = decks.map((d) => d.legendary).filter(Boolean) as string[];
  if (new Set(legendaries).size !== legendaries.length) issues.push({ code: "duplicateLegendary" });
  for (let i = 0; i < decks.length; i++) {
    for (let j = i + 1; j < decks.length; j++) {
      const diff = differentCards(decks[i], decks[j]);
      if (diff < minDifferent) issues.push({ code: "tooSimilar", decks: [i, j], value: diff });
    }
  }
  return issues;
}

/** Curva di mana: numero di carte fisiche per costo (0..7, 8 = "8+"). */
export function manaCurve(deck: DeckState, lookup: (slug: string) => BuilderCard | undefined): number[] {
  const curve = new Array(9).fill(0) as number[];
  for (const [slug, n] of physicalCards(deck)) {
    const c = lookup(slug);
    if (!c || c.mana === undefined) continue;
    curve[Math.min(8, Math.max(0, c.mana))] += n;
  }
  return curve;
}
