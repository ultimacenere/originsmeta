import type { Locale } from "../i18n";
import type { MarketEntry } from "./filters";

/**
 * Le schede dei pezzi del Mercato nei motori di ricerca (13/12/2026): quali si indicizzano, title e description.
 *
 * Una scheda si apre quando Steam ha registrato almeno `ITEM_INDEX_MIN_SOLD` vendite del pezzo: sotto, la pagina avrebbe
 * un prezzo e un grafico quasi vuoto. Le vendite passate restano nel database, quindi una scheda aperta non si richiude.
 * La stessa regola vale per il noindex della pagina (MarketPages.tsx) e per la sitemap (`readMarket` in sitemapData.ts).
 *
 * Il title dice il pezzo e "prezzo": chi cerca il testo o i mazzi della carta trova la scheda carta (cardTitles.ts), chi
 * ne cerca il prezzo trova questa. Funzioni pure con soli tipi importati, provate in seo.test.ts.
 */
export const ITEM_INDEX_MIN_SOLD = 10;

/** Pezzi venduti in tutto, dalle righe di vendita. */
export const soldTotal = (lines: readonly { n: number }[] | null | undefined): number => (lines ?? []).reduce((s, l) => s + l.n, 0);

export const enoughSales = (lines: readonly { n: number }[] | null | undefined): boolean => soldTotal(lines) >= ITEM_INDEX_MIN_SOLD;

const TITLE_MAX = 60;
const DESC_MAX = 158;
const BRAND = " · Origins TCG";

type Texts = { suffixes: readonly [string, string, string]; description: string; tail: string; end: string };

/** Code del title dalla più completa alla più corta; description con {name}, e `tail` solo quando ci sta. */
const TEXTS: Record<Locale, Texts> = {
  en: { suffixes: [": Steam price and sales", ": Steam price", ": price"], description: "{name}, Origins TCG: current price on the Steam Market, latest sales, buy orders", tail: " and price history in euros and dollars", end: "." },
  it: { suffixes: [": prezzo e vendite su Steam", ": prezzo su Steam", ": prezzo"], description: "{name}, Origins TCG: prezzo di oggi sul Mercato di Steam, ultime vendite, ordini di acquisto", tail: " e storico in euro e dollari", end: "." },
  es: { suffixes: [": precio y ventas en Steam", ": precio en Steam", ": precio"], description: "{name}, Origins TCG: precio actual en el Mercado de Steam, últimas ventas, órdenes de compra", tail: " e historial en euros y dólares", end: "." },
  fr: { suffixes: [" : prix et ventes sur Steam", " : prix sur Steam", " : prix"], description: "{name}, Origins TCG : prix actuel sur le Marché Steam, dernières ventes, ordres d'achat", tail: " et historique en euros et dollars", end: "." },
  pt: { suffixes: [": preço e vendas na Steam", ": preço na Steam", ": preço"], description: "{name}, Origins TCG: preço atual no Mercado da Steam, últimas vendas, ordens de compra", tail: " e histórico em euros e dólares", end: "." },
  de: { suffixes: [": Preis und Verkäufe auf Steam", ": Steam-Preis", ": Preis"], description: "{name}, Origins TCG: aktueller Preis auf dem Steam-Communitymarkt, letzte Verkäufe, Kaufaufträge", tail: " und Preisverlauf in Euro und Dollar", end: "." },
  ru: { suffixes: [": цена и продажи в Steam", ": цена в Steam", ": цена"], description: "{name}, Origins TCG: текущая цена на Торговой площадке Steam, последние продажи, заявки на покупку", tail: " и история цен в евро и долларах", end: "." },
  "zh-cn": { suffixes: ["：Steam 价格与成交", "：Steam 价格", "：价格"], description: "{name}，Origins TCG：Steam 社区市场上的当前价格、最新成交、求购订单", tail: "，以及以欧元和美元计价的历史价格走势", end: "。" },
};

type Named = Pick<MarketEntry, "title" | "set" | "tier" | "group" | "hash">;

const plain = (s: string | null) => (s ?? "").replace(/ · /g, " ").trim();

function shortName(e: Named): string {
  const set = e.group === "prize" ? plain(e.set) : "";
  return [e.title, set, plain(e.tier)].filter(Boolean).join(" ");
}

/**
 * Il nome di un pezzo in una riga: "Baby Bear Prestige I", "Dorothy Harvest Bowl Top 32", "Final Cut Card Back". La
 * collezione si aggiunge solo quando un altro pezzo della stessa carta avrebbe lo stesso nome.
 */
export function pieceName(e: Named, siblings: readonly Named[] = []): string {
  const name = shortName(e);
  if (!e.set || e.group === "prize" || !siblings.some((s) => s.hash !== e.hash && shortName(s) === name)) return name;
  return [e.title, plain(e.set), plain(e.tier)].filter(Boolean).join(" ");
}

/** Title con "Origins TCG" in coda: la coda più completa che sta in 60 caratteri, altrimenti la più corta. */
export function itemTitle(locale: Locale, name: string): string {
  const { suffixes } = TEXTS[locale];
  // "Summer 2026 Origins TCG Demo Avatar" il gioco lo nomina già
  const brand = /origins tcg/i.test(name) ? "" : BRAND;
  const tag = (s: string) => `${name}${s}${brand}`;
  return tag(suffixes.find((s) => tag(s).length <= TITLE_MAX) ?? suffixes[2]);
}

/** Description: per le carte la collezione e il numero accanto al nome, quando ci stanno. */
export function itemDescription(locale: Locale, name: string, e: Pick<MarketEntry, "set" | "hash">): string {
  const t = TEXTS[locale];
  const no = / \| (#\d+)(?: |$)/.exec(e.hash)?.[1];
  const [open, close] = locale === "zh-cn" ? ["（", "）"] : [" (", ")"];
  const full = e.set && no ? `${name}${open}${e.hash.split(" | ")[1]} ${no}${close}` : name;
  const of = (n: string, tail: string) => t.description.replace("{name}", () => n) + tail + t.end;
  return [of(full, t.tail), of(name, t.tail), of(full, "")].find((d) => d.length <= DESC_MAX) ?? of(name, "");
}
