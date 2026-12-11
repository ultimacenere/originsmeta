/**
 * Pubblicità con Nitro (NitroPay, la rete pubblicitaria di Overwolf), 14/11/2026. Nitro ha approvato originsmeta.com e
 * Pierluigi ha deciso di partire subito ("dobbiamo partire subito per coprire i costi"). Qui stanno l'interruttore, gli
 * indirizzi, le pagine con gli annunci e gli spazi; i componenti in src/components/ads/, i testi in src/lib/adsLabels.ts.
 * Procedura e condizioni di Nitro nella KB (`_nitro_onboarding_2026-11-14.md`), istruzioni nel README ("Pubblicità con
 * Nitro"). Niente import a runtime: lo legge anche `nitro.test.ts`.
 */

/**
 * L'id del sito nel pannello di Nitro (lo script è `s.nitropay.com/ads-<id>.js`), che arriva con l'accesso al pannello.
 * `null` = annunci spenti: niente script, niente spazi, niente /ads.txt, banner dei cookie, piede e informativa come prima.
 * Lo stesso valore va in `NITRO_SITE_ID` di next.config.ts (il redirect di /ads.txt): il test li confronta.
 */
export const NITRO_SITE_ID: string | null = "2882";

/**
 * L'id del consenso personalizzato per Google Analytics nella CMP di Nitro: è l'Internal ID del pannello (Sites › il sito
 * › "(EU) Custom Consents", Internal ID `ga`, Name "Google Analytics Consent", creato il 26/11/2026; guida "Support for
 * Google Analytics and Consent Mode"). La CMP lo usa come chiave: `__tcfapi('hasCustomConsent', 2, cb, 'ga')` e il cookie
 * `ncmp-cc` contengono la stringa, non un numero (letto nel codice della CMP, gpp-*.min.js, 26/11). Con l'id, dove vale
 * il GDPR c'è solo la finestra di Nitro e GA4 segue la casella `ga`; con `null` lì si vedono la finestra di Nitro e il
 * nostro banner, che resta quello di GA4.
 */
export const NITRO_GA_CONSENT_ID: string | null = "ga";

/**
 * La lingua della finestra del consenso di Nitro. La CMP sceglie da sola la lingua del browser; il cookie `ncmp-lang` ha
 * la precedenza, e lo scriviamo con la lingua della pagina (nitroClient.ts). Le traduzioni di Nitro per russo e cinese
 * sono vuote (s.nitropay.com/cmp/ru.json e zh.json = `{}`, 26/11/2026): lì l'inglese.
 */
export const NITRO_CMP_LANG: Record<string, string> = {
  en: "en",
  it: "it",
  es: "es",
  fr: "fr",
  pt: "pt",
  de: "de",
  ru: "en",
  "zh-cn": "en",
};

/** Forma dell'id del sito (cifre e lettere, come nei nomi dei file di Nitro): un valore diverso tiene gli annunci spenti. */
export const NITRO_SITE_ID_RE = /^[0-9a-z][0-9a-z-]{0,63}$/i;

export function adsEnabled(id: string | null = NITRO_SITE_ID): boolean {
  return id !== null && NITRO_SITE_ID_RE.test(id);
}

/** Lo script degli annunci, unico per dominio (guida di onboarding di Nitro, passo 1). Porta con sé la CMP per l'UE. */
export function nitroScriptUrl(id: string): string {
  return `https://s.nitropay.com/ads-${id}.js`;
}

/** Il file ads.txt che tiene aggiornato Nitro: /ads.txt ci porta con un 301 (next.config.ts, guida "Setting up your ads.txt file"). */
export function nitroAdsTxtUrl(id: string): string {
  return `https://api.nitropay.com/v1/ads-${id}.txt`;
}

/**
 * Gli host della produzione: lì gli annunci sono veri. Sulle anteprime di Vercel e in locale lo script parte con
 * `data-demo="true"` (annunci finti), come chiede Nitro per la prova su staging prima della revisione del loro team.
 */
export const PRODUCTION_HOSTS = ["originsmeta.com", "www.originsmeta.com"] as const;

export function nitroDemo(hostname: string): boolean {
  return !(PRODUCTION_HOSTS as readonly string[]).includes(hostname.toLowerCase());
}

/**
 * Le sezioni con gli annunci: dall'11/12/2026 quasi tutto il sito (Pierluigi: "oggi devono entrare i soldi delle
 * pubblicità"). Le pagine da leggere hanno tutti gli spazi, gli strumenti quelli che non coprono i comandi (niente video
 * flottante: `pageKind`). "" è la home. Una cartella nuova in src/app/[locale] va scritta qui o in NO_AD_SECTIONS: il test
 * le confronta.
 */
export const AD_SECTIONS = [
  "",
  "about",
  "analytics",
  "authors",
  "cards",
  "creators",
  "deck-builder",
  "decks",
  "draft",
  "events",
  "faq",
  "for-creators",
  "guides",
  "kickstarter",
  "live",
  "locations",
  "market",
  // Analytics e Mercato senza l'accesso: l'indirizzo è il loro, la pagina servita è questa (src/proxy.ts)
  "members-only",
  "metashifting",
  "news",
  "theory-craft",
  "tier-list",
  "tournaments",
  "tracker",
  "tracker-2",
  "twitch",
  "u",
] as const;

/** Senza annunci: account e accesso, pagine legali, la pagina interna dello stile. Gli overlay stanno fuori da [locale]. */
export const NO_AD_SECTIONS = ["account", "login", "privacy", "style", "terms"] as const;

/** Sezioni che sono strumenti, per intero: niente video flottante sopra i comandi. */
const TOOL_SECTIONS = ["deck-builder", "draft", "events", "live", "market"] as const;

/** Pezzi del percorso che sono moduli o strumenti dentro una sezione da leggere (modifica, pubblicazione…). */
export const TOOL_SEGMENTS = ["new", "edit", "publish", "submit", "create"] as const;

/** Pagine di regia degli eventi, usate da caster e mod mentre si va in onda: niente annunci. */
const STAFF_SEGMENTS = ["regia", "mod", "board"] as const;

/** Lingue del sito, scritte per esteso come nel matcher di src/proxy.ts (il test le confronta con `locales`). */
const LOCALE_PREFIX = /^\/(en|it|es|fr|pt|de|ru|zh-cn)(?:\/(.*))?$/;

/** I pezzi del percorso dopo la lingua; null se la lingua non c'è. */
function pathParts(pathname: string): string[] | null {
  const path = pathname.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  const m = LOCALE_PREFIX.exec(path);
  return m ? (m[2] ?? "").split("/").filter(Boolean) : null;
}

const has = (list: readonly string[], v: string) => list.includes(v);

/** Che pagina è per gli annunci: "content" tutti gli spazi, "tool" senza il video flottante, null nessun annuncio. */
export function pageKind(pathname: string): "content" | "tool" | null {
  const parts = pathParts(pathname);
  if (!parts) return null;
  const section = parts[0] ?? "";
  if (!has(AD_SECTIONS, section)) return null;
  if (section === "events" && parts.some((p) => has(STAFF_SEGMENTS, p))) return null;
  if (has(TOOL_SECTIONS, section) || parts.some((p) => has(TOOL_SEGMENTS, p))) return "tool";
  // la scheda di un torneo: check-in, consegna dei mazzi, stanza partita, gestione
  if (section === "tournaments" && parts.length > 1) return "tool";
  // Theory craft: il deck builder è uno strumento, l'elenco dei mazzi si legge
  if (section === "theory-craft" && parts[1] !== "decks") return "tool";
  return "content";
}

/** Se una pagina (percorso con la lingua, senza query) può mostrare gli annunci. */
export function adsAllowedPath(pathname: string): boolean {
  return pageKind(pathname) !== null;
}

/**
 * Se una pagina può chiudersi con la finestra dell'ad blocker (adblock.ts): tutte quelle con gli annunci tranne la scheda
 * di un torneo e le sue pagine, dove un giocatore in gara deve poter fare il check-in e mettere il risultato.
 */
export function wallAllowedPath(pathname: string): boolean {
  const parts = pathParts(pathname);
  if (!parts || pageKind(pathname) === null) return false;
  return !(parts[0] === "tournaments" && parts.length > 1);
}

/** Quanto è largo al massimo il contenuto di una pagina, in px: i `max-w-*` delle pagine. Serve alle colonne laterali. */
export function contentWidth(pathname: string): number {
  const [section = "", second] = pathParts(pathname) ?? [];
  if (section === "news") return !second ? 896 : second === "comics" ? 1024 : 768;
  if (section === "guides") return second && second !== "community" ? 896 : 1280;
  if (section === "cards") return second ? 1024 : 1280;
  if (section === "decks") return second === "community" ? 1024 : second === "tournament" ? 1152 : 1280;
  if (section === "tournaments") return second ? 1024 : 1280;
  if (section === "faq" || section === "about" || section === "authors") return 896;
  if (section === "creators" || section === "live" || section === "tracker" || section === "tracker-2") return 1024;
  if (section === "kickstarter" || section === "for-creators") return 1152;
  return 1280;
}

/** Altezza dell'header fisso più l'aria sotto: le colonne stanno più in basso. */
export const RAIL_TOP = 76;

/**
 * Le misure che entrano in una colonna laterale senza toccare il contenuto (larghezza e altezza della finestra, in px);
 * [] = niente colonna. Il contenuto ha 24 px di margine interno, la colonna 10 px dal bordo e 14 px d'aria.
 */
export function railSizes(width: number, height: number, content: number, video = false): [number, number][] {
  const room = (width - content) / 2 + 24 - 10 - 14;
  const tall = height - RAIL_TOP >= 610;
  const out: [number, number][] = [];
  if (room >= 300 && tall) out.push([300, 600]);
  if (room >= 160 && tall) out.push([160, 600]);
  if (room >= 300) out.push([300, 250]);
  // a destra, dove c'è anche il video flottante (alto 169 px, sopra l'anchor), solo le misure che restano sopra il video
  return video ? out.filter(([, h]) => RAIL_TOP + 70 + h <= height - 290) : out;
}

/** Opzioni di `nitroAds.createAd` (api-docs.nitropay.com, NitroAdOptions): si incollano quelle del Placement Builder. */
export type NitroAdOptions = Record<string, unknown>;
export type NitroPlacement = { id: string; options: NitroAdOptions };

/**
 * Gli spazi di tutte le pagine con gli annunci, dal layout consigliato da Nitro ("anchor, a rail or two, a video player,
 * and then in-content units spaced out to include 1 per page viewport"): anchor in fondo allo schermo, video flottante
 * (non sugli strumenti) e, dall'11/12/2026, una colonna per lato dove c'è posto (`RAIL_PLACEMENTS`, misure da
 * `railSizes`). Non hanno bisogno di un contenitore nella pagina.
 */
export const GLOBAL_PLACEMENTS: readonly (NitroPlacement & { tools: boolean })[] = [
  // chiudibile, solo per la pagina in cui lo si chiude (anchorPersistClose resta false)
  { id: "om-anchor", tools: true, options: { format: "anchor-v2", anchor: "bottom", anchorClose: true } },
  { id: "om-video", tools: false, options: { format: "floating" } },
];

/** Le colonne laterali: `sizes`, `railOffsetTop` (sotto calendario e slider) e `railOffsetBottom` (il piede) li mette NitroAds.tsx misurando la pagina. */
export const RAIL_PLACEMENTS: readonly NitroPlacement[] = (["right", "left"] as const).map((side) => ({
  id: `om-rail-${side}`,
  // senza whitelist Nitro non cerca collisioni: le misure sono già quelle che ci stanno
  options: { format: "rail", rail: side, railVerticalAlign: "top", railStickyTop: RAIL_TOP, railSpacing: 10 },
}));

/**
 * Gli spazi nel testo (`AdSlot`): al massimo uno per altezza di schermo, caricati quando stanno per entrare nello schermo
 * (`renderVisibleOnly`), come chiede Nitro. Più misure entrano, più inserzionisti fanno offerte: `slotSizes` tiene
 * quelle che stanno nella larghezza vera dello spazio.
 */
export const IN_CONTENT_OPTIONS: NitroAdOptions = { format: "display", renderVisibleOnly: true };

/** "box" è il riquadro fra i contenuti (alto 280 px), "banner" la fascia bassa in cima agli elenchi (100 px). */
export const SLOT_SIZES = {
  box: [
    [970, 250],
    [728, 90],
    [336, 280],
    [300, 250],
  ],
  banner: [
    [970, 90],
    [728, 90],
    [320, 100],
    [320, 50],
  ],
} as const satisfies Record<string, readonly (readonly [number, number])[]>;

export type SlotShape = keyof typeof SLOT_SIZES;

/** Le misure che entrano in uno spazio largo `width` px. */
export function slotSizes(shape: SlotShape, width: number): [number, number][] {
  return SLOT_SIZES[shape].filter(([w]) => w <= width).map(([w, h]) => [w, h]);
}

/**
 * Gli spazi nel testo, uno per posto (con `n` in AdSlot quando ce n'è più d'uno): due spazi sulla stessa pagina non hanno
 * mai lo stesso id, che è anche il nome dello spazio nei rapporti di Nitro.
 */
export const IN_CONTENT_SLOTS = {
  news: "om-news-after-article",
  newsMid: "om-news-mid",
  guide: "om-guide-after-article",
  guideMid: "om-guide-mid",
  card: "om-card-after-details",
  deck: "om-deck-mid",
  list: "om-list-mid",
  top: "om-list-top",
  home: "om-home",
  end: "om-page-end",
} as const;

export type InContentSlot = keyof typeof IN_CONTENT_SLOTS;

/** Quanti spazi al massimo dentro il testo di una news o di una guida (splitMarkdown.ts). */
export const MAX_ARTICLE_ADS = 6;
