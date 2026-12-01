import type { Locale } from "@/lib/i18n";

/**
 * I siti del gruppo nel selettore del logo (01/12/2026, Pierluigi: "vorrei che il logo stesso diventasse un menu a
 * tendina che selezionando si salta da un sito all'altro, al momento però vorrei collegare solo lo shop di omnimeta poi ci
 * aggiungeremo gli altri"). Il logo in alto a sinistra apre una tendina (`SiteSwitcher`) con queste voci, nell'ordine.
 *
 * Per aggiungere un sito (ForeverMeta, GuildrunMeta…) basta una voce in `SITES`: nome, indirizzo, icona in
 * `public/media/sites/` (quadrata, si disegna a 28 px) e la riga di descrizione nelle otto lingue. Il test
 * (`siteSwitcher.test.ts`) controlla lingue, indirizzi e icone. Il sito in cui ci si trova è `CURRENT_SITE`: la sua voce
 * è segnata come attiva e porta alla home nella lingua della pagina. Lo stesso menu andrà sugli altri siti, ognuno nel suo
 * repository, con la stessa lista e il proprio `CURRENT_SITE`.
 *
 * OmniMeta Shop è il mercato fra giocatori delle carte di Origins TCG (sito a parte, repository `omnimeta-shop`), in
 * pubblico sul sito dal 28/11/2026 (slide della home, `shopSlide.ts`). La descrizione non dice che si può già comprare:
 * gli acquisti non sono ancora aperti. Icona: la O menta sul quadrato notte del logo nuovo dello shop (1/12/2026, «scritta a
 * graffiti nello stile di OriginsMeta», commit 7e22704 del repository dello shop: è il suo src/app/icon.svg); quando lo
 * shop cambia icona si ricopia il file.
 */
export type SiteId = "originsmeta" | "omnimeta-shop";

export type Site = {
  id: SiteId;
  /** nome del sito, uguale in tutte le lingue */
  name: string;
  /** indirizzo completo; per il sito attuale è la home e il componente usa quella nella lingua della pagina */
  url: string;
  /** icona quadrata in public/ */
  icon: string;
  /** una riga sotto il nome */
  description: Record<Locale, string>;
};

export const CURRENT_SITE: SiteId = "originsmeta";

export const SITES: readonly Site[] = [
  {
    id: "originsmeta",
    name: "OriginsMeta",
    url: "https://originsmeta.com",
    icon: "/media/sites/originsmeta.svg",
    description: {
      en: "Tier lists, decks and stats for Origins TCG",
      it: "Tier list, mazzi e statistiche di Origins TCG",
      es: "Tier lists, mazos y estadísticas de Origins TCG",
      fr: "Tier lists, decks et statistiques d'Origins TCG",
      pt: "Tier lists, decks e estatísticas de Origins TCG",
      de: "Tierlisten, Decks und Statistiken zu Origins TCG",
      ru: "Тир-листы, колоды и статистика Origins TCG",
      "zh-cn": "Origins TCG 的强度榜、卡组和数据",
    },
  },
  {
    id: "omnimeta-shop",
    name: "OmniMeta Shop",
    url: "https://omnimeta.shop",
    icon: "/media/sites/omnimeta-shop.svg",
    description: {
      en: "The player-to-player card market, with protected payments",
      it: "Il mercato delle carte fra giocatori, con il pagamento protetto",
      es: "El mercado de cartas entre jugadores, con pago protegido",
      fr: "Le marché de cartes entre joueurs, avec paiement protégé",
      pt: "O mercado de cartas entre jogadores, com pagamento protegido",
      de: "Der Kartenmarkt von Spielern für Spieler, mit geschützter Zahlung",
      ru: "Рынок карт между игроками с защищённой оплатой",
      "zh-cn": "玩家之间的卡牌市场，款项托管有保障",
    },
  },
];

export type SiteSwitcherLabels = {
  /** nome della tendina per i lettori di schermo */
  menu: string;
  /** dopo il nome del sito, sul tasto del logo: "OriginsMeta, cambia sito" */
  switch: string;
  /** accanto alla voce del sito in cui ci si trova */
  current: string;
};

export const siteSwitcherLabels: Record<Locale, SiteSwitcherLabels> = {
  en: { menu: "Our sites", switch: "switch site", current: "You are here" },
  it: { menu: "I nostri siti", switch: "cambia sito", current: "Sei qui" },
  es: { menu: "Nuestros sitios", switch: "cambiar de sitio", current: "Estás aquí" },
  fr: { menu: "Nos sites", switch: "changer de site", current: "Vous êtes ici" },
  pt: { menu: "Nossos sites", switch: "trocar de site", current: "Você está aqui" },
  de: { menu: "Unsere Seiten", switch: "Seite wechseln", current: "Du bist hier" },
  ru: { menu: "Наши сайты", switch: "сменить сайт", current: "Вы здесь" },
  "zh-cn": { menu: "我们的网站", switch: "切换网站", current: "当前所在" },
};
