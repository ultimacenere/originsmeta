import type { Locale } from "./i18n";
import { patches, patchLabel, type PatchId } from "./data/cards";
import type { GameLocation } from "./data/locations";

/**
 * Il segnalino NEW dei luoghi (11/12/2026, Pierluigi: "vorrei sui luoghi della 0.9 o su quelli modificati da patch e
 * bilanciamenti dei segnalini NEW"). Lo prende un luogo entrato (`since`) o cambiato (`changed`) con una patch, per
 * LOCATION_NEW_DAYS giorni dalla data della patch; poi si spegne da solo (/locations si rigenera una volta al giorno).
 */
export const LOCATION_NEW_DAYS = 30;

const word: Record<Locale, string> = { en: "New", it: "Nuovo", es: "Nueva", fr: "Nouveau", pt: "Novo", de: "Neu", ru: "Новая", "zh-cn": "新" };
const changedWord: Record<Locale, string> = { en: "Changed", it: "Cambiato", es: "Cambiada", fr: "Modifié", pt: "Alterado", de: "Geändert", ru: "Изменена", "zh-cn": "已改动" };

export type LocationNews = { label: string; tip: string };

/** La patch che ha portato o cambiato il luogo, se è ancora una novità. */
export function locationNewsPatch(l: Pick<GameLocation, "since" | "changed">, now: number): { patch: PatchId; kind: "new" | "changed" } | null {
  const recent = (p: PatchId | undefined) => p !== undefined && now < Date.parse(patches[p].date) + LOCATION_NEW_DAYS * 86_400_000;
  if (recent(l.since)) return { patch: l.since!, kind: "new" };
  if (recent(l.changed)) return { patch: l.changed!, kind: "changed" };
  return null;
}

/** Il segnalino nella lingua: la parola e, al passaggio del mouse, se il luogo è nuovo o cambiato e con quale patch. */
export function locationNews(l: Pick<GameLocation, "since" | "changed">, locale: Locale, now: number): LocationNews | undefined {
  const n = locationNewsPatch(l, now);
  return n ? { label: word[locale], tip: `${n.kind === "new" ? word[locale] : changedWord[locale]}: ${patchLabel(n.patch, locale)}` } : undefined;
}
