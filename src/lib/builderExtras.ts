import { announcedPatch } from "@/lib/builderPatch";
import { builderUiLabels, type BuilderUiLabels } from "@/lib/builderUiLabels";
import { latestPatch, patchLabel } from "@/lib/data/cards";
import { events } from "@/lib/data/events";
import type { Locale } from "@/lib/i18n";
import { ANALYTICS_MEMBERS_ONLY } from "@/lib/membersOnly";

/** Quello che il deck builder sa oltre al pool (15/12/2026): testi nuovi, patch in gioco e annunciata, torneo a due mazzi. */
export type BuilderExtras = {
  ui: BuilderUiLabels;
  /** versione dei dati nell'indirizzo dell'immagine (deckLink.ts) */
  imageData: string;
  patchName: string;
  /** solo dove il pool ha le carte annunciate: il giorno previsto, scritto nella lingua */
  announced: { date: string } | null;
  /** torneo ufficiale a due mazzi senza carte in comune: si sceglie fra i formati fino alla sua fine */
  event: { name: string; until: string } | null;
  /** quota e win rate anche senza accesso: solo sulle anteprime, come Analytics */
  statsOpen: boolean;
};

const TWO_DECK_EVENT = "christmas-clash";
/** Senza punti né lettere strane: lo legge anche /api/deck-card-image, e deve dare lo stesso indirizzo. */
export const deckImageData = latestPatch.replace(/[^0-9a-z]/gi, "");

const dayMonth = (locale: Locale, iso: string) => new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`));

export function builderExtras(locale: Locale, { announced = false, formats = false }: { announced?: boolean; formats?: boolean } = {}): BuilderExtras {
  const event = formats ? events.find((e) => e.slug === TWO_DECK_EVENT) : undefined;
  return {
    ui: builderUiLabels[locale],
    imageData: deckImageData,
    patchName: patchLabel(latestPatch, locale),
    announced: announced && announcedPatch ? { date: dayMonth(locale, announcedPatch.date) } : null,
    event: event?.end ? { name: event.title[locale], until: event.end } : null,
    statsOpen: !ANALYTICS_MEMBERS_ONLY,
  };
}
