import type { Locale } from "@/lib/i18n";

/**
 * I siti del gruppo nel selettore del logo (01/12/2026, Pierluigi: "vorrei che il logo stesso diventasse un menu a
 * tendina che selezionando si salta da un sito all'altro, al momento però vorrei collegare solo lo shop di omnimeta poi ci
 * aggiungeremo gli altri"). Il logo in alto a sinistra apre una tendina (`SiteSwitcher`) con queste voci, nell'ordine.
 * Nella tendina ci sono **solo i loghi** (stesso giorno, Pierluigi: "voglio solo i loghi senza spiegazioni nella
 * tendina"): niente descrizioni né scritte accanto; il nome del sito lo leggono i lettori di schermo dall'alt.
 *
 * Per aggiungere un sito (ForeverMeta, GuildrunMeta…) basta una voce in `SITES`: nome, indirizzo e logo intero (la
 * scritta, non l'icona quadrata) in `public/media/sites/` con le sue misure. Il test (`siteSwitcher.test.ts`) controlla
 * indirizzi e file. Il sito in cui ci si trova è `CURRENT_SITE`: la sua voce è segnata come attiva e porta alla home
 * nella lingua della pagina. Lo stesso menu andrà sugli altri siti, ognuno nel suo repository, con la stessa lista e il
 * proprio `CURRENT_SITE`.
 *
 * OmniMeta Shop è il mercato fra giocatori delle carte di Origins TCG (sito a parte, repository `omnimeta-shop`), in
 * pubblico sul sito dal 28/11/2026 (slide della home, `shopSlide.ts`). Il suo logo è quello nuovo a graffiti nello stile
 * di OriginsMeta (1/12/2026, Pierluigi: "occhio che sta cambiando il logo di omnimeta shop, prendete quello giusto"):
 * `src/brand/logo.svg` del repository dello shop, scritto da `scripts/make-logo.mjs`; dal commit fab0f55 «OMNI» ha il
 * gradiente in stile Instagram. Quando lo shop cambia logo si ricopia quel file **con un nome nuovo** (il commit dello
 * shop nel nome): /media/ ha un giorno di cache nel browser, e con lo stesso nome chi è già passato vedrebbe il vecchio.
 */
export type SiteId = "originsmeta" | "omnimeta-shop";

export type Site = {
  id: SiteId;
  /** nome del sito, uguale in tutte le lingue: alt del logo */
  name: string;
  /** indirizzo completo; per il sito attuale è la home e il componente usa quella nella lingua della pagina */
  url: string;
  /** logo intero (la scritta) in public/, con le misure del file: si disegna alto `LOGO_HEIGHT` */
  logo: { src: string; width: number; height: number };
};

/** altezza dei loghi nella tendina, in px */
export const LOGO_HEIGHT = 36;

export const CURRENT_SITE: SiteId = "originsmeta";

export const SITES: readonly Site[] = [
  {
    id: "originsmeta",
    name: "OriginsMeta",
    url: "https://originsmeta.com",
    // lo stesso file del logo dell'header (Wordmark.tsx), rapporto 3,25:1
    logo: { src: "/media/logo-originsmeta.webp", width: 640, height: 197 },
  },
  {
    id: "omnimeta-shop",
    name: "OmniMeta Shop",
    url: "https://omnimeta.shop",
    logo: { src: "/media/sites/omnimeta-shop-logo-fab0f55.svg", width: 752, height: 205 },
  },
];

export type SiteSwitcherLabels = {
  /** nome della tendina per i lettori di schermo */
  menu: string;
  /** dopo il nome del sito, sul tasto del logo: "OriginsMeta, cambia sito" */
  switch: string;
};

export const siteSwitcherLabels: Record<Locale, SiteSwitcherLabels> = {
  en: { menu: "Our sites", switch: "switch site" },
  it: { menu: "I nostri siti", switch: "cambia sito" },
  es: { menu: "Nuestros sitios", switch: "cambiar de sitio" },
  fr: { menu: "Nos sites", switch: "changer de site" },
  pt: { menu: "Nossos sites", switch: "trocar de site" },
  de: { menu: "Unsere Seiten", switch: "Seite wechseln" },
  ru: { menu: "Наши сайты", switch: "сменить сайт" },
  "zh-cn": { menu: "我们的网站", switch: "切换网站" },
};
