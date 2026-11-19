/**
 * Il Deck tracker dal registro della partita della v0.9 (Tracker V2.0, 17/11/2026): lo stato di
 * src/lib/tracker/matchlog.ts nella stessa forma della partita letta dallo scanner (`ScannedMatch` di reconstruct.ts),
 * così pannelli, OBS ed estensione Twitch non cambiano. Funzione pura, test in fromMatchLog.test.ts.
 *
 * Dal registro, esatti: round, mie pescate, giocate dei due lati, Leggendaria dell'avversario, mana, carte rimaste
 * nel suo mazzo, cimiteri (anche quello dell'avversario). Non c'è la vita degli eroi a segmenti dello scanner (il
 * registro dà la vita delle tre torri) né il verso del combattimento: restano vuoti.
 */
import type { MatchLogState } from "../../../src/lib/tracker/matchlog";
import { isLegendaryKey } from "../../../src/lib/tracker/replay";
import type { ScannedMatch } from "./reconstruct";

/** Carte di un mazzo: 1 Leggendaria + 12 × 2 (deckTracker.ts). */
const DECK_SIZE = 25;

export function scanFromLog(s: MatchLogState, nowMs: number): ScannedMatch {
  const me = s.localSeat;
  const opp = me === 0 ? 1 : 0;
  const drawn: Record<string, number> = {};
  for (const c of s.drawn) drawn[c.base] = (drawn[c.base] ?? 0) + 1;
  const mana = (seat: 0 | 1) => {
    const cur = s.mana?.[seat] ?? null;
    const max = s.maxMana?.[seat] ?? null;
    return cur === null || max === null ? null : { current: cur, max };
  };
  const oppDeckLeft = s.deckLeft?.[opp] ?? null;
  // corsie come lo scanner: 1–3, 0 = nessuna (magie); nel registro sono 0–2 o null
  const plays = s.plays.map((p) => ({ turn: p.turn, me: p.me, card: p.card, lane: p.lane === null ? 0 : p.lane + 1 }));
  const start = s.startedAt ? Date.parse(s.startedAt) : NaN;
  const end = s.end?.utc ? Date.parse(s.end.utc) : NaN;
  return {
    startMs: Number.isFinite(start) ? start : nowMs,
    endMs: Number.isFinite(end) ? end : nowMs,
    myLegendary: s.deck?.cards.find(isLegendaryKey) ?? null,
    oppLegendary: s.oppLegendary,
    turns: s.round || null,
    plays,
    opponentCards: [...new Set(s.plays.filter((p) => !p.me).map((p) => p.card))],
    complete: true,
    result: s.end?.outcome === "Win" ? "W" : s.end?.outcome === "Loss" ? "L" : null,
    resultAt: Number.isFinite(end) ? end : null,
    drawn,
    life: { me: null, opp: null },
    mana: { me: mana(me), opp: mana(opp) },
    direction: null,
    oppDrawn: oppDeckLeft === null ? null : Math.max(0, DECK_SIZE - oppDeckLeft),
    // le carte prese al mulligan non hanno un `draw`: il conto del mazzo lo dà il gioco (19/11/2026)
    deckLeft: s.deckLeft?.[me] ?? null,
    graveyard: { me: [...s.graveyard[me]], opp: [...s.graveyard[opp]] },
  };
}
