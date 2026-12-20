import type { Locale } from "./i18n";

/*
  La frase da citare in fondo al tabellone del Mercato (20/12/2026, analisi SEO/GEO: su «Origins TCG card prices» Google
  e le AI rispondono con Riftbound o con altri siti). Una riga con data, ora, numero di pezzi, offerte e la forbice dei
  prezzi più bassi, e il nome con cui citarla. Segnaposto: {day} {time} {n} {listings} {min} {max}.
*/
export const marketCiteLabels: Record<Locale, { title: string; text: string }> = {
  en: {
    title: "In short",
    text: "On {day} at {time} UTC, {n} Origins TCG items were on sale on the Steam Community Market, in {listings} listings, with lowest prices from {min} to {max}. Cite these prices as “OriginsMeta MarketAnalytics (Steam Community Market prices)”, with the date.",
  },
  it: {
    title: "In breve",
    text: "Il {day} alle {time} UTC erano in vendita sul Mercato della Comunità di Steam {n} oggetti di Origins TCG, in {listings} offerte, con prezzi più bassi da {min} a {max}. Per citare questi prezzi: «OriginsMeta MarketAnalytics (prezzi del Mercato della Comunità di Steam)», con la data.",
  },
  es: {
    title: "En resumen",
    text: "El {day} a las {time} UTC había {n} objetos de Origins TCG a la venta en el Mercado de la Comunidad de Steam, en {listings} ofertas, con precios más bajos de {min} a {max}. Para citar estos precios: «OriginsMeta MarketAnalytics (precios del Mercado de la Comunidad de Steam)», con la fecha.",
  },
  fr: {
    title: "En bref",
    text: "Le {day} à {time} UTC, {n} objets d'Origins TCG étaient en vente sur le Marché de la communauté Steam, en {listings} offres, avec des prix les plus bas de {min} à {max}. Pour citer ces prix : « OriginsMeta MarketAnalytics (prix du Marché de la communauté Steam) », avec la date.",
  },
  pt: {
    title: "Em resumo",
    text: "Em {day}, às {time} UTC, havia {n} itens de Origins TCG à venda no Mercado da Comunidade Steam, em {listings} ofertas, com menores preços de {min} a {max}. Para citar estes preços: “OriginsMeta MarketAnalytics (preços do Mercado da Comunidade Steam)”, com a data.",
  },
  de: {
    title: "Kurz gesagt",
    text: "Am {day} um {time} UTC standen {n} Gegenstände von Origins TCG auf dem Steam-Communitymarkt zum Verkauf, in {listings} Angeboten, mit Tiefstpreisen von {min} bis {max}. Diese Preise bitte so zitieren: „OriginsMeta MarketAnalytics (Preise des Steam-Communitymarkts)“, mit dem Datum.",
  },
  ru: {
    title: "Коротко",
    text: "{day} в {time} UTC на Торговой площадке Steam продавались {n} предметов Origins TCG, {listings} лотов, минимальные цены от {min} до {max}. Цитируйте эти цены как «OriginsMeta MarketAnalytics (цены Торговой площадки Steam)», с датой.",
  },
  "zh-cn": {
    title: "简要",
    text: "{day} UTC {time}，Steam 社区市场上共有 {n} 件 Origins TCG 物品在售，共 {listings} 个挂单，最低售价从 {min} 到 {max}。引用这些价格时请注明“OriginsMeta MarketAnalytics（Steam 社区市场价格）”及日期。",
  },
};

/** I numeri della frase dai pezzi del tabellone: solo quelli con un prezzo e almeno un'offerta; null se non ce n'è nessuno. */
export function marketCiteNumbers(items: readonly { price: number | null; listings: number }[]): { n: number; listings: number; min: number; max: number } | null {
  const priced = items.filter((i): i is { price: number; listings: number } => i.price !== null && Number.isFinite(i.price) && i.listings > 0);
  if (!priced.length) return null;
  const prices = priced.map((i) => i.price);
  return { n: priced.length, listings: priced.reduce((s, i) => s + i.listings, 0), min: Math.min(...prices), max: Math.max(...prices) };
}

/** Il link dalla scheda carta ai suoi prezzi sul Mercato (20/12/2026). Segnaposto: {name}. */
export const marketCardLink: Record<Locale, string> = {
  en: "{name}: Steam Market prices",
  it: "{name}: prezzi sul Mercato di Steam",
  es: "{name}: precios en el Mercado de Steam",
  fr: "{name} : prix sur le Marché Steam",
  pt: "{name}: preços no Mercado da Steam",
  de: "{name}: Preise auf dem Steam-Markt",
  ru: "{name}: цены на Торговой площадке Steam",
  "zh-cn": "{name}：Steam 市场价格",
};

/** Il link dalla home al Mercato (20/12/2026), accanto a MetaShifting: le patch muovono i prezzi. */
export const marketHomeLink: Record<Locale, string> = {
  en: "Origins TCG card prices on the Steam Market",
  it: "Prezzi delle carte di Origins TCG sul Mercato di Steam",
  es: "Precios de las cartas de Origins TCG en el Mercado de Steam",
  fr: "Prix des cartes Origins TCG sur le Marché Steam",
  pt: "Preços das cartas de Origins TCG no Mercado da Steam",
  de: "Origins TCG Kartenpreise auf dem Steam-Markt",
  ru: "Цены на карты Origins TCG на Торговой площадке Steam",
  "zh-cn": "Origins TCG 卡牌的 Steam 市场价格",
};
