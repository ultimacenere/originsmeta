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
 * indirizzi e file. Il sito in cui ci si trova è `CURRENT_SITE`: nella tendina non c'è (`otherSites`), alla sua home
 * porta la casetta. Lo stesso menu va su tutti i siti fan, ognuno nel suo repository, con la stessa lista e il
 * proprio `CURRENT_SITE`.
 *
 * Accanto al logo c'è una casetta che porta alla home (01/12/2026, Pierluigi: "di fianco ad ogni logo un iconcina casetta
 * che cliccando riporta alla home del sito, cosi non si deve sempre aprire la tendina, questo vale per tutti i siti").
 *
 * OmniMeta Shop non è nella tendina (01/12/2026, Pierluigi: "rimuovere dalla tendina il market che verrà collegato solo
 * ad originsmeta attraverso la voce del menu Market"): lo shop si raggiunge dalla voce Market del menu di OriginsMeta
 * (Header.tsx), la tendina tiene solo i siti fan. Quando un sito cambia logo si ricopia il file **con un nome nuovo**
 * (per esempio con il commit nel nome): /media/ ha un giorno di cache nel browser, e con lo stesso nome chi è già passato
 * vedrebbe il vecchio (successo con lo shop l'1/12).
 */
export type SiteId = "originsmeta" | "forevermeta" | "guildrunmeta" | "d5meta";

export type Site = {
  id: SiteId;
  /** nome del sito, uguale in tutte le lingue: alt del logo */
  name: string;
  /** indirizzo della home, senza la barra finale; per il sito attuale il componente usa la home nella lingua della pagina */
  url: string;
  /** lingue del sito: il link porta a `<url>/<lingua>` quando la lingua della pagina c'è, altrimenti alla home (che sceglie da sé) */
  locales: readonly string[];
  /** logo intero (la scritta) in public/, con le misure del file: si disegna alto `LOGO_HEIGHT` */
  logo: { src: string; width: number; height: number };
};

/** altezza dei loghi nella tendina, in px */
export const LOGO_HEIGHT = 36;

export const CURRENT_SITE: SiteId = "originsmeta";

/**
 * Tutti i siti fan del network online, nello stesso ordine su ogni sito (01/12/2026, Pierluigi: "collega sempre nel menu a
 * tendina anche gli altri siti, e il menu a tendina va su tutti i siti del network, tutti connessi tra di loro"). Fuori,
 * finché non aprono: DeadlockMeta (deadlockmeta.me parcheggiato, repository solo locale) e l'hub OmniMeta (omnimeta.me
 * non ancora online). I loghi sono copie dei file dei loro repository (`src/brand/logo.svg` di ForeverMeta, GuildrunMeta e
 * rifatti a graffiti l'1/12/2026; D5Meta dal commit 6349e0e, il logo «metal»):
 * quando un sito cambia logo si ricopia il file.
 */
export const SITES: readonly Site[] = [
  {
    id: "originsmeta",
    name: "OriginsMeta",
    url: "https://originsmeta.com",
    locales: ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"],
    // lo stesso file del logo dell'header (Wordmark.tsx), rapporto 3,25:1
    logo: { src: "/media/logo-originsmeta.webp", width: 640, height: 197 },
  },
  {
    id: "forevermeta",
    name: "ForeverMeta",
    url: "https://forevermeta.me",
    locales: ["en", "it", "es"],
    logo: { src: "/media/sites/forevermeta-logo.svg", width: 870, height: 199 },
  },
  {
    id: "guildrunmeta",
    name: "GuildrunMeta",
    url: "https://guildrunmeta.com",
    locales: ["en", "it", "es"],
    logo: { src: "/media/sites/guildrunmeta-logo.svg", width: 811, height: 205 },
  },
  {
    id: "d5meta",
    name: "D5Meta",
    url: "https://d5meta.me",
    locales: ["en", "it", "es", "fr"],
    logo: { src: "/media/sites/d5meta-logo-6349e0e.svg", width: 500, height: 196 },
  },
];

/**
 * I siti della tendina: tutti tranne quello in cui ci si trova (01/12/2026, Pierluigi: "aggiungendo il tasto della casina,
 * non serve avere nel menu a tendina il sito su cui si è in quel momento cosi risparmiamo un po di spazio").
 */
export function otherSites(current: SiteId = CURRENT_SITE): Site[] {
  return SITES.filter((s) => s.id !== current);
}

/** Dove porta la voce di un altro sito: la sua home nella lingua della pagina, se ce l'ha. */
export function siteHref(site: Site, locale: string): string {
  return site.locales.includes(locale) ? `${site.url}/${locale}` : site.url;
}

export type SiteSwitcherLabels = {
  /** nome della tendina per i lettori di schermo */
  menu: string;
  /** dopo il nome del sito, sul tasto del logo: "OriginsMeta, cambia sito" */
  switch: string;
  /** la casetta accanto al logo, che porta alla home */
  home: string;
};

export const siteSwitcherLabels: Record<Locale, SiteSwitcherLabels> = {
  en: { menu: "Our sites", switch: "switch site", home: "Home" },
  it: { menu: "I nostri siti", switch: "cambia sito", home: "Home" },
  es: { menu: "Nuestros sitios", switch: "cambiar de sitio", home: "Inicio" },
  fr: { menu: "Nos sites", switch: "changer de site", home: "Accueil" },
  pt: { menu: "Nossos sites", switch: "trocar de site", home: "Início" },
  de: { menu: "Unsere Seiten", switch: "Seite wechseln", home: "Startseite" },
  ru: { menu: "Наши сайты", switch: "сменить сайт", home: "Главная" },
  "zh-cn": { menu: "我们的网站", switch: "切换网站", home: "首页" },
};
