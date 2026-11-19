/**
 * Il pannello del mazzo, "Deck tracker" (10/10/2026, richiesta di Pierluigi: "una seconda dashboard che fa vedere il
 * deck in uso e se possibile aggiornarlo live, come un tracker a tutti gli effetti"). Funzione pura, con i test in
 * deckTracker.test.ts: la usano la finestra accanto al gioco e la sorgente per OBS (overlay.ts).
 *
 * Il mazzo arriva dai file del gioco (watcher.ts, cambia appena il giocatore lo sceglie); durante la partita lo scanner
 * (frames.ts) dice round, carte giocate e carte rivelate dall'avversario e, dall'11/10/2026 (overlay di Davdas), carte
 * pescate, carte rimaste nel mazzo e vita dei due eroi e, dal 05/11/2026, i due cimiteri. Le carte sono ordinate come
 * nella schermata del mazzo del gioco: per costo, poi per nome.
 */
import type { TrackedMatch } from "../../../src/lib/tracker/match";
import type { ScannedMatch } from "../shared/reconstruct";
import type { ActiveDeck, DeckCard, DeckTrackerView } from "../shared/types";
import type { CardLookup } from "./overlay";

/** Copie di una carta base nel mazzo: 1 Leggendaria + 12 carte × 2 = 25 (regole del deck builder del sito). */
export const BASE_COPIES = 2;
/** Carte di un mazzo: 1 Leggendaria + 12 × 2. La Leggendaria si pesca come le altre ("Emerge un eroe": "Pesca la tua carta leggendaria"). */
export const DECK_SIZE = 25;

const sortedKey = (cards: readonly string[]) => [...cards].sort().join(",");

export function deckTrackerView(input: {
  activeDeck: ActiveDeck;
  matches: readonly TrackedMatch[];
  /** la partita letta dallo scanner (in corso o appena finita); null senza scanner o senza partita */
  live: { scan: ScannedMatch; inMatch: boolean } | null;
  scanner: boolean;
  card: CardLookup;
  now?: number;
}): DeckTrackerView {
  const { activeDeck, live, card } = input;
  const played = new Map<string, number>();
  for (const p of live?.scan.plays ?? []) if (p.me) played.set(p.card, (played.get(p.card) ?? 0) + 1);
  const entry = (key: string, copies: number): DeckCard => {
    const c = card(key);
    const p = Math.min(copies, played.get(key) ?? 0);
    const d = Math.min(copies, Math.max(p, live?.scan.drawn?.[key] ?? 0));
    return { key, name: c?.name ?? key, slug: c?.slug ?? null, mana: c?.mana ?? null, spell: c?.type === "spell", legendary: c?.legendary ?? false, copies, played: p, drawn: d };
  };
  const byCost = (a: DeckCard, b: DeckCard) => (a.mana ?? 99) - (b.mana ?? 99) || a.name.localeCompare(b.name);

  let deck: DeckTrackerView["deck"] = null;
  let record: DeckTrackerView["record"] = null;
  if (activeDeck && activeDeck.cards.length) {
    const legendaryKey = activeDeck.legendary ?? activeDeck.cards.find((k) => card(k)?.legendary) ?? null;
    const others = [...new Set(activeDeck.cards.filter((k) => k !== legendaryKey))];
    deck = { name: activeDeck.name, legendary: legendaryKey ? entry(legendaryKey, 1) : null, cards: others.map((k) => entry(k, BASE_COPIES)).sort(byCost) };
    const key = sortedKey(activeDeck.cards);
    const games = input.matches.filter((m) => m.deck.cards.length && sortedKey(m.deck.cards) === key);
    const wins = games.filter((m) => m.result === "W").length;
    const losses = games.filter((m) => m.result === "L").length;
    record = { wins, losses, games: wins + losses };
  }

  const opp = live?.scan;
  /** Un cimitero (05/11/2026): una voce per carta con le copie, nell'ordine in cui ci sono finite. */
  const graveList = (keys: readonly string[]): DeckCard[] => {
    const n = new Map<string, number>();
    for (const k of keys) n.set(k, (n.get(k) ?? 0) + 1);
    return [...n].map(([k, c]) => ({ ...entry(k, 0), copies: c, played: c, drawn: c }));
  };
  return {
    deck,
    record,
    scanner: input.scanner,
    live: opp
      ? {
          inMatch: live.inMatch,
          round: opp.turns,
          // dal registro della v0.9 il numero del gioco (19/11/2026); con lo scanner 25 meno le pescate
          deckLeft: typeof opp.deckLeft === "number" ? opp.deckLeft : deck ? Math.max(0, DECK_SIZE - [...(deck.legendary ? [deck.legendary] : []), ...deck.cards].reduce((n, c) => n + c.drawn, 0)) : null,
          life: opp.life ?? { me: null, opp: null },
          mana: opp.mana ?? { me: null, opp: null },
          direction: opp.direction ?? null,
          opponent: {
            // carte ancora nel suo mazzo, stimate dalla sua mano (12/10/2026, "carte rimanenti" del pannello a L)
            deckLeft: opp.oppDrawn === null || opp.oppDrawn === undefined ? null : Math.max(0, DECK_SIZE - opp.oppDrawn),
            legendary: opp.oppLegendary ? entry(opp.oppLegendary, 1) : null,
            // le carte rivelate dall'avversario, nell'ordine in cui sono comparse, con le copie viste
            seen: [...new Set(opp.plays.filter((p) => !p.me && p.card !== opp.oppLegendary).map((p) => p.card))].map((k) => {
              const e = entry(k, 0);
              const n = opp.plays.filter((p) => !p.me && p.card === k).length;
              return { ...e, copies: n, played: n, drawn: n };
            }),
          },
          graveyard: { me: graveList(opp.graveyard.me), opp: graveList(opp.graveyard.opp) },
        }
      : null,
    updatedAt: new Date(input.now ?? Date.now()).toISOString(),
  };
}
