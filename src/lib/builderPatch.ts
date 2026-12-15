import { cards, getCard, latestPatch, patches, type Card } from "@/lib/data/cards";
import { upcomingPatch, type UpcomingPatch } from "@/lib/data/upcomingPatch";

/**
 * La patch che il deck builder fa vedere accanto a quella in gioco (15/12/2026). Finché è solo annunciata
 * (src/lib/data/upcomingPatch.ts) il builder ha l'interruttore fra i valori di oggi e quelli nuovi; quando entra in
 * cards.ts la riga annunciata si spegne e, per tre settimane, le carte toccate dall'ultima patch mostrano il valore di
 * prima, letto dallo storico (`history`).
 */
export type CardStats = { mana?: number; power?: number; health?: number };

const RECENT_DAYS = 21;

export const announcedPatch: UpcomingPatch | null = upcomingPatch && !Object.values(patches).some((p) => p.news === upcomingPatch?.news) ? upcomingPatch : null;

const arriving = new Map((announcedPatch?.groups ?? []).flatMap((g) => g.cards.map((slug) => [slug, g.title] as const)));
/** Il gruppo con cui una carta arriva con la patch annunciata; undefined se è già nel gioco o non è attesa. */
export const arrivingGroup = (slug: string): string | undefined => (getCard(slug)?.status === "active" ? undefined : arriving.get(slug));
/** Le carte attese che il database del sito non ha ancora. */
export const unknownArrivals = () => (announcedPatch?.unknown ?? []).filter((c) => !getCard(c.slug));

/** L'ultima patch uscita è abbastanza recente da far vedere i valori di prima? */
export function latestIsRecent(now: Date = new Date()): boolean {
  return now.getTime() - Date.parse(`${patches[latestPatch].date}T00:00:00Z`) < RECENT_DAYS * 86_400_000;
}

/** Costo, attacco e vita prima dell'ultima patch; null se non li ha cambiati. */
export function beforeLatest(card: Card): CardStats | null {
  const ch = card.history.find((h) => h.patch === latestPatch && h.from && h.to);
  if (!ch?.from || !ch.to) return null;
  const { from, to } = ch;
  const same = (["mana", "power", "health"] as const).every((k) => from[k] === undefined || to[k] === undefined || from[k] === to[k]);
  return same ? null : { mana: from.mana, power: from.power, health: from.health };
}

/** Le carte di un codice corto (deckLink.ts) con i valori giusti, per il disegno dell'immagine e le anteprime dei link. */
export type LinkCard = { slug: string; name: string; type: "unit" | "spell"; legendary: boolean; key?: string; image?: string; changed: boolean; costChanged: boolean; statsChanged: boolean } & CardStats;

export function linkCards(next: boolean): LinkCard[] {
  const known = cards
    .filter((c) => c.type !== "token")
    .map((c): LinkCard => {
      const to = next ? announcedPatch?.changes[c.slug] : undefined;
      return {
        slug: c.slug,
        name: c.name,
        type: c.type === "spell" ? "spell" : "unit",
        legendary: Boolean(c.legendary),
        key: c.key,
        image: c.image,
        mana: to?.mana ?? c.mana,
        power: to?.power ?? c.power,
        health: to?.health ?? c.health,
        changed: Boolean(to),
        costChanged: (to?.mana ?? c.mana) !== c.mana,
        statsChanged: (to?.power ?? c.power) !== c.power || (to?.health ?? c.health) !== c.health,
      };
    });
  const fresh = unknownArrivals().map((c): LinkCard => ({ slug: c.slug, name: c.name, type: c.type, legendary: Boolean(c.legendary), mana: c.mana, power: c.power, health: c.health, changed: false, costChanged: false, statsChanged: false }));
  return [...known, ...fresh];
}
