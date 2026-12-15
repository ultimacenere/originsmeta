import type { DeckState } from "./deckrules";

/**
 * Il link corto di un mazzo del deck builder (15/12/2026): originsmeta.com/m/<codice>?n=<nome>. A differenza di
 * `#OM1…`, che resta nel browser, questo lo legge il server: Discord e gli altri mostrano l'immagine con le carte
 * (/api/deck-card-image/<codice>) e chi lo apre arriva nel deck builder con il mazzo già dentro. I link `#OM1…` di prima
 * continuano a funzionare.
 *
 * Il codice: una lettera di versione più 13 carte (Leggendaria, poi le dodici) da due caratteri in base 36; "zz" = posto
 * vuoto. Il numero di una carta è quello della sua chiave del gioco (C00064_MB → 64), che non cambia mai: un link
 * condiviso oggi si legge anche fra un anno. Le carte che non hanno ancora una chiave ce l'hanno in `EXTRA_IDS`:
 * elenco a sola aggiunta, i numeri non si riusano e non si tolgono nemmeno quando la chiave arriva.
 *
 * Versione "a" = valori del gioco; "b" = valori della patch annunciata e non ancora uscita (upcomingPatch.ts): quando la
 * patch esce le due dicono la stessa cosa.
 *
 * Funzioni pure, senza import a runtime: le usano il browser e il server (test in deckLink.test.ts).
 */
export const EXTRA_IDS: Readonly<Record<string, number>> = {
  "phantom-of-the-opera": 1201,
  "phantoms-mask": 1202,
  "blue-knight": 1203,
};

export const DECK_LINK_NAME_MAX = 40;
const EMPTY = "zz";
const SLOTS = 13;
const CODE_RE = /^[ab](?:[0-9a-z]{2}){13}$/;

type IdCard = { slug: string; key?: string };

/** Il numero stabile di una carta; null se non ne ha uno (carte inserite a mano). */
export function cardLinkId(card: IdCard): number | null {
  const extra = EXTRA_IDS[card.slug];
  if (extra !== undefined) return extra;
  const m = /^C(\d{5})/.exec(card.key ?? "");
  const n = m ? Number(m[1]) : 0;
  return n > 0 && n < 1200 ? n : null;
}

export type DeckLink = { next: boolean; legendary: string | null; cards: string[] };

/** Il codice corto del mazzo; null se è vuoto o ha una carta senza numero (allora vale il link `#OM1…`). */
export function encodeDeckLink(deck: Pick<DeckState, "legendary" | "cards">, idOf: (slug: string) => number | null | undefined, next = false): string | null {
  if (!deck.legendary && !deck.cards.length) return null;
  const slots = [deck.legendary, ...deck.cards.slice(0, SLOTS - 1)];
  let out = next ? "b" : "a";
  for (let i = 0; i < SLOTS; i++) {
    const slug = slots[i];
    if (!slug) {
      out += EMPTY;
      continue;
    }
    const id = idOf(slug);
    if (!id) return null;
    out += id.toString(36).padStart(2, "0");
  }
  return out;
}

/** Legge un codice corto; null se è scritto male o non contiene nessuna carta conosciuta. */
export function decodeDeckLink(code: string, cardOf: (id: number) => { slug: string; legendary?: boolean } | undefined): DeckLink | null {
  if (!CODE_RE.test(code)) return null;
  let legendary: string | null = null;
  const cards: string[] = [];
  for (let i = 0; i < SLOTS; i++) {
    const part = code.slice(1 + i * 2, 3 + i * 2);
    if (part === EMPTY) continue;
    const card = cardOf(parseInt(part, 36));
    if (!card) continue;
    if (card.legendary) legendary ??= card.slug;
    else if (!cards.includes(card.slug) && cards.length < SLOTS - 1) cards.push(card.slug);
  }
  return legendary || cards.length ? { next: code[0] === "b", legendary, cards } : null;
}

/**
 * Il nome del mazzo nel link. Finisce nell'anteprima su Discord e nell'immagine, quindi passa solo testo semplice: niente
 * indirizzi, menzioni o markdown scritti da altri sotto il nome del sito.
 */
export function cleanDeckLinkName(raw: string | null | undefined): string {
  const name = String(raw ?? "")
    .normalize("NFC")
    .replace(/[^\p{L}\p{N}\p{M} '’.,:;!?&+()/#-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, DECK_LINK_NAME_MAX)
    .trim();
  return /https?:|www\.|\/\/|[\p{L}\p{N}]\.[\p{L}]{2,}/iu.test(name) ? "" : name;
}

const nameQuery = (name: string) => {
  const n = cleanDeckLinkName(name);
  return n ? `n=${encodeURIComponent(n)}` : "";
};

/** /m/<codice>?n=<nome> */
export function deckLinkPath(code: string, name = ""): string {
  const q = nameQuery(name);
  return `/m/${code}${q ? `?${q}` : ""}`;
}

/** Versione del disegno: si alza quando cambia l'immagine, così chi ha in cache quella di prima chiede la nuova. */
export const DECK_IMAGE_REV = 1;
export type DeckCardImageFormat = "jpg" | "png" | "big";

/** L'indirizzo dell'immagine: "jpg" per le anteprime dei link, "png" per gli appunti, "big" da scaricare (1920×1008). */
export function deckCardImagePath(code: string, name = "", format: DeckCardImageFormat = "jpg", data = ""): string {
  const q = [nameQuery(name), format === "jpg" ? "" : `f=${format}`, `v=${DECK_IMAGE_REV}${data ? `-${data}` : ""}`].filter(Boolean).join("&");
  return `/api/deck-card-image/${code}?${q}`;
}
