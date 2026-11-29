import { href, type Locale } from "./i18n";

/**
 * Le pagine dell'area account (29/11/2026, rework della parte privata: "tutto chiaro leggibile e a prova di deficiente").
 * Una barra di schede uguale in cima a tutte (AccountTabs): Il mio profilo (/account, il riepilogo con mazzi, creazioni e
 * tornei), I miei numeri (/account/stats, l'Analytics personale), Pagina pubblica (/account/profile), Messaggi,
 * Tracker (solo l'app) e Twitch (estensione, !deck e overlay). Le pagine nuove stanno anche nel matcher di src/proxy.ts.
 *
 * Le sezioni che hanno cambiato pagina tengono i link di prima con un rimando nel browser (AccountHashRedirect): le mappe
 * qui sotto, controllate da accountPages.test.ts.
 */

export const ACCOUNT_TABS = [
  { id: "profile", path: "/account" },
  { id: "stats", path: "/account/stats" },
  { id: "public", path: "/account/profile" },
  { id: "messages", path: "/account/messages" },
  { id: "tracker", path: "/account/tracker" },
  { id: "twitch", path: "/account/twitch" },
] as const;
export type AccountTab = (typeof ACCOUNT_TABS)[number]["id"];

/** Le pagine private nuove del 29/11/2026: vanno nel matcher del proxy (rinnovo della sessione e rimando all'accesso). */
export const ACCOUNT_NEW_PATHS = ["/account/stats", "/account/twitch"] as const;

/** Ancore di /account che stanno in un'altra pagina: dal 01/10/2026 il profilo pubblico, dal 29/11/2026 numeri e strumenti. */
export const ACCOUNT_MOVED: Readonly<Record<string, string>> = {
  "#profile": "/account/profile#profile",
  "#avatar": "/account/profile#avatar",
  "#showcase": "/account/profile#showcase",
  "#showcase-stats": "/account/profile#showcase-stats",
  "#stats": "/account/stats#deck-stats",
  "#comic-stats": "/account/stats#comic-stats",
  "#stream-tools": "/account/twitch#stream-tools",
  "#tracker": "/account/tracker",
};

/** Ancore di /account/tracker che dal 29/11/2026 stanno in Twitch e in I miei numeri (l'estensione già su Twitch porta qui). */
export const TRACKER_MOVED: Readonly<Record<string, string>> = {
  "#twitch": "/account/twitch",
  "#stats": "/account/stats",
};

/** La stessa mappa con gli indirizzi nella lingua della pagina. */
export function movesIn(locale: Locale, map: Readonly<Record<string, string>>): Record<string, string> {
  return Object.fromEntries(Object.entries(map).map(([hash, path]) => [hash, href(locale, path)]));
}
