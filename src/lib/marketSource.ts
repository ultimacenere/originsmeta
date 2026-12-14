import { htmlLang, siteUrl, type Locale } from "./i18n";
import { organizationId, videoGameId, type Json } from "./jsonld/entities";

/**
 * Il Mercato come fonte dei prezzi di Origins TCG (14/12/2026, piano SEO/GEO): la pagina /market era una griglia senza
 * una frase da leggere, quindi Google e gli assistenti AI non avevano un numero da citare né un motivo per citare noi.
 * Qui i testi della sezione «adesso» in fondo a /market (i numeri dell'ultima lettura, scritti per esteso con la data),
 * la riga da citare e il nodo Dataset dei dati strutturati, come src/lib/analyticsSource.ts per i win rate.
 * Mai il numero di venditori né di compratori: solo pezzi, offerte, vendite e prezzi. Test in marketSource.test.ts.
 */

export type MarketSourceLabels = {
  title: string;
  /** {date} e {time}: l'ultima lettura, in UTC */
  read: string;
  /** {pieces} pezzi diversi, {offers} offerte in tutto, {min} il prezzo più basso */
  onSale: string;
  /** {n} vendite, {money} la spesa */
  sold: string;
  /** {name} il pezzo con il prezzo di partenza più alto, {money} */
  top: string;
  /** {name} il pezzo più venduto in 7 giorni, {n} */
  best: string;
  /** {url} l'indirizzo della pagina nella lingua */
  cite: string;
  datasetName: string;
  datasetDescription: string;
  technique: string;
  variables: string[];
};

/** Spazio insecabile al posto di «~»: così la tipografia francese e russa si vede nel codice. */
const nb = (s: string): string => s.replace(/~/g, String.fromCharCode(160));

export const marketSourceLabels: Record<Locale, MarketSourceLabels> = {
  en: {
    title: "The Origins TCG marketplace right now",
    read: "Figures from the Steam Community Market, read on {date} at {time} UTC.",
    onSale: "{pieces} different Origins TCG cards and items are for sale, with {offers} offers in total. Prices start at {min}.",
    sold: "{n} copies were sold in the last 24 hours, for {money} in total.",
    top: "The highest starting price is {name}: {money}.",
    best: "The best seller of the last 7 days is {name}, with {n} copies sold.",
    cite: "Source: OriginsMeta MarketAnalytics, {url}. If you republish the figures, link this page and give the date you read them: they change every few minutes.",
    datasetName: "OriginsMeta MarketAnalytics: Origins TCG card prices",
    datasetDescription: "Prices of Origins TCG (Koin Games) cards and items on the Steam Community Market, recorded by OriginsMeta: lowest price, number of offers, sales, buy orders and price by grade, in US dollars and euros, with the history of each item.",
    technique: "Public pages of the Steam Community Market read every few minutes; euros converted at the European Central Bank reference rate of the day.",
    variables: ["Lowest price", "Number of offers", "Sales", "Buy orders", "Price by grade", "Price history"],
  },
  it: {
    title: "Il mercato di Origins TCG adesso",
    read: "Numeri del Mercato della Comunità di Steam, letti il {date} alle {time} UTC.",
    onSale: "In vendita ci sono {pieces} carte e oggetti diversi di Origins TCG, con {offers} offerte in tutto. I prezzi partono da {min}.",
    sold: "Nelle ultime 24 ore sono state vendute {n} copie, per {money} in tutto.",
    top: "Il prezzo di partenza più alto è quello di {name}: {money}.",
    best: "Il pezzo più venduto degli ultimi 7 giorni è {name}, con {n} copie.",
    cite: "Fonte: OriginsMeta MarketAnalytics, {url}. Se ripubblichi i numeri, linka questa pagina e scrivi la data in cui li hai letti: cambiano ogni pochi minuti.",
    datasetName: "OriginsMeta MarketAnalytics: prezzi delle carte di Origins TCG",
    datasetDescription: "Prezzi delle carte e degli oggetti di Origins TCG (Koin Games) sul Mercato della Comunità di Steam, registrati da OriginsMeta: prezzo più basso, numero di offerte, vendite, ordini di acquisto e prezzo per grado, in dollari e in euro, con lo storico di ogni pezzo.",
    technique: "Pagine pubbliche del Mercato della Comunità di Steam lette ogni pochi minuti; euro convertiti con il cambio di riferimento del giorno della Banca centrale europea.",
    variables: ["Prezzo più basso", "Numero di offerte", "Vendite", "Ordini di acquisto", "Prezzo per grado", "Storico dei prezzi"],
  },
  es: {
    title: "El mercado de Origins TCG ahora mismo",
    read: "Cifras del Mercado de la Comunidad de Steam, leídas el {date} a las {time} UTC.",
    onSale: "Hay a la venta {pieces} cartas y objetos distintos de Origins TCG, con {offers} ofertas en total. Los precios empiezan en {min}.",
    sold: "En las últimas 24 horas se vendieron {n} copias, por {money} en total.",
    top: "El precio de salida más alto es el de {name}: {money}.",
    best: "Lo más vendido de los últimos 7 días es {name}, con {n} copias.",
    cite: "Fuente: OriginsMeta MarketAnalytics, {url}. Si vuelves a publicar las cifras, enlaza esta página e indica la fecha en que las leíste: cambian cada pocos minutos.",
    datasetName: "OriginsMeta MarketAnalytics: precios de las cartas de Origins TCG",
    datasetDescription: "Precios de las cartas y objetos de Origins TCG (Koin Games) en el Mercado de la Comunidad de Steam, registrados por OriginsMeta: precio más bajo, número de ofertas, ventas, órdenes de compra y precio por grado, en dólares y euros, con el historial de cada pieza.",
    technique: "Páginas públicas del Mercado de la Comunidad de Steam leídas cada pocos minutos; euros convertidos con el tipo de cambio de referencia del día del Banco Central Europeo.",
    variables: ["Precio más bajo", "Número de ofertas", "Ventas", "Órdenes de compra", "Precio por grado", "Historial de precios"],
  },
  fr: {
    title: "Le marché d'Origins TCG en ce moment",
    read: "Chiffres du Marché de la communauté Steam, lus le {date} à {time} UTC.",
    onSale: "{pieces} cartes et objets différents d'Origins TCG sont en vente, avec {offers} offres au total. Les prix commencent à {min}.",
    sold: nb("Ces dernières 24~heures, {n} exemplaires ont été vendus, pour {money} au total."),
    top: nb("Le prix de départ le plus élevé est celui de {name}~: {money}."),
    best: nb("La meilleure vente des 7~derniers jours est {name}, avec {n} exemplaires."),
    cite: nb("Source~: OriginsMeta MarketAnalytics, {url}. Si vous republiez ces chiffres, mettez un lien vers cette page et indiquez la date de lecture~: ils changent toutes les quelques minutes."),
    datasetName: nb("OriginsMeta MarketAnalytics~: prix des cartes d'Origins TCG"),
    datasetDescription: nb("Prix des cartes et des objets d'Origins TCG (Koin Games) sur le Marché de la communauté Steam, enregistrés par OriginsMeta~: prix le plus bas, nombre d'offres, ventes, ordres d'achat et prix par grade, en dollars et en euros, avec l'historique de chaque pièce."),
    technique: nb("Pages publiques du Marché de la communauté Steam lues toutes les quelques minutes~; euros convertis au taux de référence du jour de la Banque centrale européenne."),
    variables: ["Prix le plus bas", "Nombre d'offres", "Ventes", "Ordres d'achat", "Prix par grade", "Historique des prix"],
  },
  pt: {
    title: "O mercado de Origins TCG agora",
    read: "Números do Mercado da Comunidade Steam, lidos em {date} às {time} UTC.",
    onSale: "Há {pieces} cartas e itens diferentes de Origins TCG à venda, com {offers} ofertas no total. Os preços começam em {min}.",
    sold: "Nas últimas 24 horas foram vendidas {n} cópias, por {money} no total.",
    top: "O preço inicial mais alto é o de {name}: {money}.",
    best: "O mais vendido dos últimos 7 dias é {name}, com {n} cópias.",
    cite: "Fonte: OriginsMeta MarketAnalytics, {url}. Se você republicar os números, coloque um link para esta página e a data em que os leu: eles mudam a cada poucos minutos.",
    datasetName: "OriginsMeta MarketAnalytics: preços das cartas de Origins TCG",
    datasetDescription: "Preços das cartas e dos itens de Origins TCG (Koin Games) no Mercado da Comunidade Steam, registrados pelo OriginsMeta: menor preço, número de ofertas, vendas, ordens de compra e preço por nota, em dólares e euros, com o histórico de cada peça.",
    technique: "Páginas públicas do Mercado da Comunidade Steam lidas a cada poucos minutos; euros convertidos pela taxa de referência do dia do Banco Central Europeu.",
    variables: ["Menor preço", "Número de ofertas", "Vendas", "Ordens de compra", "Preço por nota", "Histórico de preços"],
  },
  de: {
    title: "Der Markt von Origins TCG gerade jetzt",
    read: "Zahlen vom Steam-Communitymarkt, gelesen am {date} um {time} UTC.",
    onSale: "{pieces} verschiedene Karten und Gegenstände von Origins TCG stehen zum Verkauf, mit insgesamt {offers} Angeboten. Die Preise beginnen bei {min}.",
    sold: "In den letzten 24 Stunden wurden {n} Exemplare für insgesamt {money} verkauft.",
    top: "Den höchsten Einstiegspreis hat {name}: {money}.",
    best: "Am häufigsten verkauft in den letzten 7 Tagen: {name}, {n} Exemplare.",
    cite: "Quelle: OriginsMeta MarketAnalytics, {url}. Wenn du die Zahlen veröffentlichst, verlinke diese Seite und nenne das Datum, an dem du sie gelesen hast: Sie ändern sich alle paar Minuten.",
    datasetName: "OriginsMeta MarketAnalytics: Kartenpreise von Origins TCG",
    datasetDescription: "Preise der Karten und Gegenstände von Origins TCG (Koin Games) auf dem Steam-Communitymarkt, aufgezeichnet von OriginsMeta: Tiefstpreis, Zahl der Angebote, Verkäufe, Kaufaufträge und Preis nach Note, in US-Dollar und Euro, mit dem Verlauf jedes Stücks.",
    technique: "Öffentliche Seiten des Steam-Communitymarkts, alle paar Minuten gelesen; Euro zum Referenzkurs des Tages der Europäischen Zentralbank umgerechnet.",
    variables: ["Tiefstpreis", "Zahl der Angebote", "Verkäufe", "Kaufaufträge", "Preis nach Note", "Preisverlauf"],
  },
  ru: {
    title: "Рынок Origins TCG прямо сейчас",
    read: "Данные Торговой площадки Steam, прочитаны {date} в {time} UTC.",
    onSale: "Разных карт и предметов Origins TCG в продаже: {pieces}, всего лотов: {offers}. Цены начинаются от {min}.",
    sold: nb("За последние 24~часа продано копий: {n}, на общую сумму {money}."),
    top: "Самая высокая начальная цена — у {name}: {money}.",
    best: nb("Чаще всего за последние 7~дней покупали {name}, продано копий: {n}."),
    cite: "Источник: OriginsMeta MarketAnalytics, {url}. Если вы публикуете эти цифры, поставьте ссылку на эту страницу и укажите дату: они меняются каждые несколько минут.",
    datasetName: "OriginsMeta MarketAnalytics: цены на карты Origins TCG",
    datasetDescription: "Цены на карты и предметы Origins TCG (Koin Games) на Торговой площадке Steam, которые записывает OriginsMeta: минимальная цена, число лотов, продажи, заявки на покупку и цена по грейду, в долларах и евро, с историей каждого предмета.",
    technique: "Открытые страницы Торговой площадки Steam, которые мы читаем каждые несколько минут; евро пересчитаны по справочному курсу Европейского центрального банка за день.",
    variables: ["Минимальная цена", "Число лотов", "Продажи", "Заявки на покупку", "Цена по грейду", "История цен"],
  },
  "zh-cn": {
    title: "Origins TCG 市场现况",
    read: "数据来自 Steam 社区市场，读取于 {date} {time}（UTC）。",
    onSale: "目前在售的 Origins TCG 卡牌和物品共 {pieces} 种，合计 {offers} 个报价，最低价 {min}。",
    sold: "过去 24 小时共成交 {n} 件，总额 {money}。",
    top: "起售价最高的是 {name}：{money}。",
    best: "最近 7 天成交最多的是 {name}，共 {n} 件。",
    cite: "来源：OriginsMeta MarketAnalytics，{url}。如果转载这些数据，请链接到本页面，并注明读取日期：数据每隔几分钟就会变化。",
    datasetName: "OriginsMeta MarketAnalytics：Origins TCG 卡牌价格",
    datasetDescription: "OriginsMeta 记录的 Origins TCG（Koin Games）卡牌和物品在 Steam 社区市场上的价格：最低价、报价数量、成交、求购订单和各评级价格，以美元和欧元计价，并附每件物品的历史价格。",
    technique: "每隔几分钟读取 Steam 社区市场的公开页面；欧元按欧洲中央银行当日参考汇率换算。",
    variables: ["最低价", "报价数量", "成交", "求购订单", "各评级价格", "历史价格"],
  },
};

/** Indirizzo assoluto di /market nella lingua. */
export const marketUrl = (locale: Locale): string => `${siteUrl}/${locale}/market`;

type Piece = { slug: string; title: string; price: number | null; sold7d?: number | null };

/**
 * I pezzi da nominare: il prezzo di partenza più alto, il più basso e il più venduto della settimana. Solo pezzi in
 * vendita adesso per i prezzi; null quando il dato manca (vendite non ancora lette, nessun pezzo in vendita).
 */
export function marketHighlights<T extends Piece>(entries: readonly T[]): { top: T | null; min: number | null; best: T | null } {
  const priced = entries.filter((e) => e.price !== null).sort((a, b) => b.price! - a.price! || a.title.localeCompare(b.title));
  const sold = entries.filter((e) => (e.sold7d ?? 0) > 0).sort((a, b) => b.sold7d! - a.sold7d! || a.title.localeCompare(b.title));
  return { top: priced[0] ?? null, min: priced.length ? priced[priced.length - 1].price : null, best: sold[0] ?? null };
}

/**
 * Il nodo Dataset di /market: nome, descrizione, chi lo fa, come si misura, da quando. Gratis e senza account.
 */
export function marketDataset(locale: Locale, modified: string | null): Json {
  const l = marketSourceLabels[locale];
  const url = marketUrl(locale);
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${url}#dataset`,
    name: l.datasetName,
    description: l.datasetDescription,
    url,
    inLanguage: htmlLang[locale],
    creator: { "@id": organizationId },
    publisher: { "@id": organizationId },
    about: { "@id": videoGameId },
    isAccessibleForFree: true,
    measurementTechnique: l.technique,
    variableMeasured: l.variables,
    keywords: ["Origins TCG", "Koin Games", "marketplace", "card prices", "Steam Community Market"],
    ...(modified ? { dateModified: modified.slice(0, 10) } : {}),
  };
}
