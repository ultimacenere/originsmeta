import { unstable_cache } from "next/cache";
import { marketEntries } from "./entries";
import { CARD_GROUPS, PIECE_GROUPS } from "./market";
import { loadMarketBoard } from "./queries";

/**
 * I pezzi del Mercato di ogni carta, per le schede carta (14/12/2026: nessuna scheda portava al Mercato). Qui solo dati
 * che non cambiano (indirizzo e versione del pezzo): i prezzi li carica il browser da /api/market/cards. Metterli
 * nell'HTML farebbe riscrivere tutte le schede carta (carte × otto lingue) a ogni giro di prezzi, e Vercel fa pagare ogni
 * pagina riscritta con un contenuto diverso. Una lettura sola per tutte le schede, come in community/decksByCard.ts: in
 * build un errore diventa `null` (la scheda esce senza la sezione), a sito acceso si rilancia e l'ISR tiene la pagina
 * di prima.
 */
export type CardPiece = { slug: string; label: string };
type PiecesByCard = Record<string, CardPiece[]>;

/** DA AGGIORNARE (v2…) quando cambia la forma di `CardPiece`: la cache dei dati sopravvive ai deploy. */
const CACHE_KEY = "card-pages-market-v1";
/** Pezzi mostrati al massimo in una scheda: gli altri si trovano nel Mercato. */
export const CARD_PIECES_MAX = 8;

const building = process.env.NEXT_PHASE === "phase-production-build";

async function fetchPieces(): Promise<PiecesByCard | null> {
  const board = await loadMarketBoard("origins");
  if (!board) return null;
  const out: PiecesByCard = {};
  const rank = (g: string | null) => PIECE_GROUPS.indexOf(g as (typeof PIECE_GROUPS)[number]);
  const entries = marketEntries(board.items, "origins", "en")
    .filter((e) => e.card && e.group && CARD_GROUPS.includes(e.group))
    // un ordine che non dipende dai prezzi: se cambiasse a ogni lettura, la pagina si riscriverebbe comunque
    .sort((a, b) => rank(a.group) - rank(b.group) || a.hash.localeCompare(b.hash, "en"));
  for (const e of entries) (out[e.card!] ??= []).push({ slug: e.slug, label: e.tags.join(" · ") || e.name });
  return out;
}

let buildRead: Promise<PiecesByCard | null> | undefined;

const cachedPieces = unstable_cache(
  async () => {
    if (!building) return fetchPieces();
    buildRead ??= fetchPieces();
    return buildRead;
  },
  [CACHE_KEY],
  { revalidate: 3600 },
);

/** I pezzi di una carta, al massimo `CARD_PIECES_MAX`; elenco vuoto se il Mercato non ne ha o non è attivo. */
export async function loadCardPieces(card: string): Promise<CardPiece[]> {
  try {
    return ((await cachedPieces())?.[card] ?? []).slice(0, CARD_PIECES_MAX);
  } catch (e) {
    console.error("[market] pezzi per le schede carta", e instanceof Error ? e.message : e);
    if (!building) throw e;
    return [];
  }
}
