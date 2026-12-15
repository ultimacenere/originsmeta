import "server-only";
import { cache } from "react";
import { getCard, getCardByKey, patchOrder } from "@/lib/data/cards";
import { readTrackerPatch } from "@/lib/community/trackerStatsQueries";
import { cardsOfLegendary, toSecPatch, type SecList, type SecPatch } from "@/lib/tracker/sections";

/**
 * Che cosa si gioca con ogni Leggendaria, per il deck builder (15/12/2026). Dai numeri del Tracker escono due cose
 * diverse: `playedWith` ha solo un ordine (carte e liste, nessun numero) e può vederlo chiunque; `legendaryStats` ha
 * quota e win rate ed è riservato a chi ha l'accesso, come Analytics (src/lib/membersOnly.ts).
 *
 * Nei primi giorni di una patch una Leggendaria può non avere ancora partite: vale la patch prima, senza le carte uscite
 * dal gioco.
 */
const ENOUGH_LEGENDARY = 10;
const ENOUGH_CARD = 10;
const RANKED = 24;

const slugOf = (key: string) => getCardByKey(key.replace(/_V\d+$/, ""))?.slug ?? null;
const inGame = (slug: string) => getCard(slug)?.status === "active";

const recentPatches = cache(async (): Promise<SecPatch[]> => {
  const ids = patchOrder.slice(-2).reverse();
  const read = await Promise.all(ids.map((p) => readTrackerPatch(p)));
  return read.flatMap((d, i) => (d && d.overview.games > 0 ? [toSecPatch(ids[i], d, slugOf)] : []));
});

const gamesWith = (lists: readonly SecList[], legendary: string) => lists.reduce((n, l) => (l.legendary === legendary ? n + l.games : n), 0);

async function patchFor(legendary: string): Promise<SecPatch | null> {
  return (await recentPatches()).find((p) => gamesWith(p.lists, legendary) >= ENOUGH_LEGENDARY) ?? null;
}

export type PlayedWith = { order: string[]; rank: Record<string, string[]>; lists: Record<string, string[][]> };

export async function playedWith(): Promise<PlayedWith> {
  const patches = await recentPatches();
  const legendaries = [...new Set(patches.flatMap((p) => p.lists.map((l) => l.legendary)))].filter(inGame);
  const out: PlayedWith = { order: [], rank: {}, lists: {} };
  const seen: { slug: string; games: number }[] = [];
  for (const slug of legendaries) {
    const p = await patchFor(slug);
    if (!p) continue;
    seen.push({ slug, games: gamesWith(patches[0].lists, slug) });
    out.rank[slug] = cardsOfLegendary(p.lists, slug)
      .cards.filter((c) => inGame(c.slug))
      .slice(0, RANKED)
      .map((c) => c.slug);
    out.lists[slug] = p.lists
      .filter((l) => l.legendary === slug && l.cards.length === 12 && l.cards.every(inGame))
      .sort((a, b) => b.games - a.games)
      .slice(0, 3)
      .map((l) => l.cards);
  }
  out.order = seen.sort((a, b) => b.games - a.games).map((l) => l.slug);
  return out;
}

export type LegendaryStats = { cards: Record<string, { share: number; win: number | null }>; lists: (number | null)[] };

/** Quota e win rate delle carte con una Leggendaria, e il win rate delle liste esatte chieste. Percentuali, mai conteggi. */
export async function legendaryStats(legendary: string | null, decks: { legendary: string; cards: string[] }[]): Promise<LegendaryStats> {
  const pct = (r: number) => Math.round(r * 1000) / 10;
  const p = legendary ? await patchFor(legendary) : null;
  const cards = p && legendary ? cardsOfLegendary(p.lists, legendary).cards : [];
  const lists = await Promise.all(
    decks.map(async (d) => {
      const at = await patchFor(d.legendary);
      const key = [...d.cards].sort().join();
      const l = at?.lists.find((x) => x.legendary === d.legendary && x.cards.join() === key);
      return l && l.games >= ENOUGH_CARD ? pct(l.r) : null;
    }),
  );
  return { cards: Object.fromEntries(cards.map((c) => [c.slug, { share: pct(c.share), win: c.with.games >= ENOUGH_CARD ? pct(c.with.r) : null }])), lists };
}
