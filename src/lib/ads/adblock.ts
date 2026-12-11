/**
 * Chi blocca gli annunci (11/12/2026, Pierluigi: "se usano ad blocker e non ci fanno guadagnare, si butta su un popup che
 * se non tolgono l'ad blocker il sito non lo vedono"). Qui la regola, pura e con test (nitro.test.ts); le prove nel
 * browser stanno in adblockClient.ts, la finestra in src/components/ads/AdWall.tsx, i testi in src/lib/adWallLabels.ts.
 *
 * Il rilevamento parte da quello della guida di Nitro ("Detecting ad-blocking users": la loro immagine 1.gif, tre
 * tentativi), con in più quello che serve a non chiudere il sito a chi non blocca niente:
 *  - robot (Google, Bing, IA, anteprime): mai, si decide prima di ogni prova (`neverWalled`);
 *  - consenso rifiutato: non c'entra, si guarda solo se i file di Nitro arrivano, e quelli arrivano sempre;
 *  - rete lenta o caduta, Nitro giù: il nostro server controlla che Nitro risponda (/api/reach), e la stessa richiesta
 *    prova che la rete del visitatore funziona. Senza quella risposta la finestra non compare.
 */
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import, usata dai test
import { isLikelyBot } from "../community/deckStats.ts";

/** Agenti delle IA che il riconoscitore comune (`isLikelyBot`, nato per i contatori) non nomina: Claude-User, Perplexity-User… */
const AI_AGENT = /(claude|perplexity|mistralai|chatgpt|gemini|cohere|duckassist|google|bing)-?\w*-(user|agent|web)\b|meta-external|cohere-ai|bytespider|diffbot|amazonbot|yandex\w*bot/i;

/** Chi non vede mai la finestra: motori di ricerca, IA, anteprime dei social, browser pilotati. */
export function neverWalled(userAgent: string, webdriver: boolean): boolean {
  return isLikelyBot(userAgent, webdriver) || AI_AGENT.test(userAgent);
}

/** Interruttore unico: `false` toglie la finestra da tutto il sito. */
export const ADBLOCK_WALL = true;

/** Come è arrivato un file di Nitro: `pending` = ancora niente (rete lenta), che non è un blocco. */
export type Fetched = "ok" | "fail" | "pending";

export type AdblockSignals = {
  /** l'immagine di prova di Nitro (tre tentativi) */
  pixel: Fetched;
  /** lo script degli annunci; `stub` = arrivato ma vuoto, com'è quando un blocco lo sostituisce */
  script: Fetched | "stub";
  /** un riquadro con i nomi tipici degli annunci è stato nascosto da un'estensione */
  baitHidden: boolean;
  /** di quante aziende della pubblicità, fra quelle di AUCTION_FILES, il browser non riesce a raggiungere i file */
  auctionsBlocked: number;
};

/**
 * I file di chi compra gli annunci nelle aste di Nitro, per azienda. Certi ad blocker lasciano passare Nitro e fermano
 * questi (visto nel Chrome di Pierluigi l'11/12/2026): le pagine chiedono gli annunci e nessuno li compra.
 */
export const AUCTION_FILES: Readonly<Record<string, readonly string[]>> = {
  google: ["https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", "https://imasdk.googleapis.com/js/sdkloader/ima3.js"],
  amazon: ["https://c.amazon-adsystem.com/aax2/apstag.js"],
  criteo: ["https://static.criteo.net/js/ld/publishertag.js"],
};

/** Due aziende diverse: una sola può essere giù, o irraggiungibile da un Paese (i server di Google in Cina). */
export const AUCTIONS_BLOCKED_MIN = 2;

/** Da approfondire: un file di Nitro non è arrivato come si deve, o le aste sono ferme. */
export function adblockSuspected(s: AdblockSignals): boolean {
  return s.pixel === "fail" || s.script === "fail" || s.script === "stub" || s.auctionsBlocked >= AUCTIONS_BLOCKED_MIN;
}

/** `reach` = il nostro server risponde e dice che Nitro funziona. */
export function adblockDetected(s: AdblockSignals, reach: boolean): boolean {
  if (!reach || !adblockSuspected(s)) return false;
  // Nitro passa ma chi compra gli annunci no: sul sito non si vede niente lo stesso
  if (s.auctionsBlocked >= AUCTIONS_BLOCKED_MIN) return true;
  // Tutti e due i file di Nitro bloccati: basta da solo (Pi-hole, AdGuard DNS e Brave non nascondono il riquadro)
  if (s.pixel === "fail" && s.script === "fail") return true;
  // Uno solo: serve anche l'estensione che nasconde il riquadro
  return s.baitHidden;
}
