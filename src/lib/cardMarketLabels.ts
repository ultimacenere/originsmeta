import type { Locale } from "./i18n";

/**
 * Testi della sezione «prezzi» nelle schede carta e del tasto verso il Mercato in /cards (14/12/2026). Lo shop è nostro
 * e si dice; si dice anche che gli acquisti non sono ancora aperti: quando aprono, si cambia `shopNote` nelle otto lingue.
 */
export type CardMarketLabels = {
  /** {name} = la carta */
  title: string;
  /** il prezzo sta arrivando o non è in vendita */
  none: string;
  /** {price} = l'offerta più bassa dello shop */
  shop: string;
  shopNote: string;
  all: string;
  /** tasto in /cards */
  prices: string;
};

const NB = String.fromCharCode(160);

export const cardMarketLabels: Record<Locale, CardMarketLabels> = {
  en: {
    title: "{name}: price on the Steam Market",
    none: "not on sale",
    shop: "From {price} on OmniMeta Shop",
    shopNote: "OmniMeta Shop is a site of our network. Buying isn't open yet, but you can already make an offer.",
    all: "All Origins TCG card prices",
    prices: "Card prices",
  },
  it: {
    title: "{name}: prezzo sul Mercato di Steam",
    none: "non in vendita",
    shop: "Da {price} su OmniMeta Shop",
    shopNote: "OmniMeta Shop è un sito del nostro network. Gli acquisti non sono ancora aperti, ma puoi già fare un'offerta.",
    all: "Tutti i prezzi delle carte di Origins TCG",
    prices: "Prezzi delle carte",
  },
  es: {
    title: "{name}: precio en el Mercado de Steam",
    none: "no está a la venta",
    shop: "Desde {price} en OmniMeta Shop",
    shopNote: "OmniMeta Shop es un sitio de nuestra red. Las compras aún no están abiertas, pero ya puedes hacer una oferta.",
    all: "Todos los precios de las cartas de Origins TCG",
    prices: "Precios de las cartas",
  },
  fr: {
    title: `{name}${NB}: prix sur le Marché Steam`,
    none: "pas en vente",
    shop: "Dès {price} sur OmniMeta Shop",
    shopNote: "OmniMeta Shop est un site de notre réseau. Les achats ne sont pas encore ouverts, mais vous pouvez déjà faire une offre.",
    all: "Tous les prix des cartes d'Origins TCG",
    prices: "Prix des cartes",
  },
  pt: {
    title: "{name}: preço no Mercado da Steam",
    none: "não está à venda",
    shop: "A partir de {price} na OmniMeta Shop",
    shopNote: "A OmniMeta Shop é um site da nossa rede. As compras ainda não abriram, mas você já pode fazer uma oferta.",
    all: "Todos os preços das cartas de Origins TCG",
    prices: "Preços das cartas",
  },
  de: {
    title: "{name}: Preis auf dem Steam-Communitymarkt",
    none: "nicht im Verkauf",
    shop: "Ab {price} bei OmniMeta Shop",
    shopNote: "OmniMeta Shop ist eine Seite unseres Netzwerks. Kaufen geht noch nicht, aber du kannst schon ein Angebot machen.",
    all: "Alle Kartenpreise von Origins TCG",
    prices: "Kartenpreise",
  },
  ru: {
    title: "{name}: цена на Торговой площадке Steam",
    none: "нет в продаже",
    shop: "От {price} в OmniMeta Shop",
    shopNote: "OmniMeta Shop — сайт нашей сети. Покупки ещё не открыты, но вы уже можете сделать предложение цены.",
    all: "Все цены на карты Origins TCG",
    prices: "Цены на карты",
  },
  "zh-cn": {
    title: "{name}：Steam 社区市场价格",
    none: "暂无在售",
    shop: "OmniMeta Shop 起价 {price}",
    shopNote: "OmniMeta Shop 是我们网络旗下的网站。购买功能尚未开放，但你已经可以出价。",
    all: "所有 Origins TCG 卡牌价格",
    prices: "卡牌价格",
  },
};
