/**
 * Tracker dei prezzi del mercato di Steam (17/10/2026, Pierluigi: "il tool che risulterà un gamechanger è un tracker dei
 * prezzi delle carte in tempo reale, quindi vedere l'andamento di ogni singola variante e singolo oggetto"). Funzioni
 * pure, senza import a runtime (`node --test src/lib/market/market.test.ts`): le usano il raccoglitore del cron
 * (collect.ts), le letture (queries.ts), le pagine /market e il grafico nel browser.
 *
 * Come funziona: Steam non dà lo storico dei prezzi senza un accesso (market/pricehistory risponde 400), quindi lo
 * storico lo costruisce il sito. A ogni giro del cron /api/cron/market si leggono le pagine pubbliche della
 * ricerca del mercato (`searchUrl`, 30 oggetti per pagina, solo dollari: prezzo più basso in vendita e numero di offerte) e il
 * database tiene una riga per oggetto, una per ora (30 giorni) e una per giorno (per sempre): blocco MERCATO di
 * supabase/schema.sql. Gli euro si calcolano con il cambio BCE del giorno, e le pagine lo dicono.
 *
 * Fonti (`MARKET_SOURCES`): `origins`, il mercato di Origins TCG (chiuso il 17/10/2026; dalla 0.8 del 27/10/2026 le carte
 * collezionabili si possono scambiare, ma il 28/10 la ricerca di Steam per l'appid 4429430 non trova nessuna offerta e il
 * gioco non è ancora nell'elenco dei giochi del mercato: le pagine dicono "in arrivo" finché non c'è un oggetto), e `standin`, la controfigura con cui si prova il motore prima del giorno 1, mostrata solo
 * su /market/demo: dal 18/10/2026 la collezione Dreams & Nightmares di Counter-Strike 2 (Pierluigi: "il gioco che hai
 * scelto è un po' morto, prova con Counter-Strike, che dovrebbe essere il punto di riferimento per il CEO di Koin Games";
 * prima gli oggetti di Steam di Hades). 182 oggetti, un giro in circa 50 secondi, e le stesse dimensioni che avranno le
 * carte di Origins: rarità (Covert, Classified…), usura come la gradazione (Factory New → Battle-Scarred), StatTrak e
 * Souvenir come varianti, la cassa (la più scambiata di Steam) come busta.
 */

export type MarketSourceId = "origins" | "standin";
export type MarketKind = "card" | "pack" | "other";
export type MarketCurrency = "EUR" | "USD";
export const MARKET_CURRENCIES: readonly MarketCurrency[] = ["EUR", "USD"];

export type MarketSource = {
  id: MarketSourceId;
  appid: number;
  /** filtri della ricerca di Steam: categoria del filtro → tag (`filters` della ricerca del nuovo mercato) */
  filters: Record<string, string[]>;
  /** l'appid dell'indirizzo della scheda su Steam (per la controfigura è 753, la comunità di Steam) */
  listingAppid: number;
  /** icone degli oggetti sulle pagine: Origins (illustrazioni delle carte, contenuto) e, dal 18/10/2026, la controfigura CS2 */
  icons: boolean;
};

export const MARKET_SOURCES: Record<MarketSourceId, MarketSource> = {
  origins: { id: "origins", appid: 4429430, filters: {}, listingAppid: 4429430, icons: true },
  // Counter-Strike 2, collezione Dreams & Nightmares (tag del filtro "Collection"); con le immagini delle skin dal
  // 18/10/2026 (Pierluigi: "servono per la demo con Koin")
  standin: { id: "standin", appid: 730, filters: { ItemSet: ["set_community_30"] }, listingAppid: 730, icons: true },
};
export const MARKET_SOURCE_IDS = Object.keys(MARKET_SOURCES) as MarketSourceId[];

/**
 * Il giro del mercato su GitHub Actions avviato dal cron di Vercel (18/10/2026): Steam risponde 429 ai server di Vercel,
 * mentre GitHub non garantisce i giri programmati frequenti (ieri ne partiva uno ogni 2 ore circa). Ogni 10 minuti Vercel,
 * che è puntuale, chiama l'API di GitHub e avvia il lavoro .github/workflows/market-collect.yml sul branch main.
 */
export const MARKET_WORKFLOW = { repo: "ultimacenere/originsmeta", file: "market-collect.yml", ref: "main" } as const;

/** La richiesta all'API di GitHub che avvia il giro (workflow_dispatch): risponde 204 se l'ha accettata. */
export function workflowDispatchRequest(token: string): { url: string; init: { method: "POST"; headers: Record<string, string>; body: string } } {
  return {
    url: `https://api.github.com/repos/${MARKET_WORKFLOW.repo}/actions/workflows/${MARKET_WORKFLOW.file}/dispatches`,
    init: {
      method: "POST",
      headers: {
        accept: "application/vnd.github+json",
        authorization: `Bearer ${token}`,
        "x-github-api-version": "2022-11-28",
        "content-type": "application/json",
        "user-agent": "originsmeta-market-dispatch",
      },
      body: JSON.stringify({ ref: MARKET_WORKFLOW.ref }),
    },
  };
}

/**
 * Oggetti per pagina della ricerca del mercato. Senza `count` Steam ne dà 30; con `count` fino a 100 (provato il 17/12/2026 anche da
 * indirizzi nuovi): tutti i 141 pezzi di Origins in 2 richieste invece di 5. Mai più di INGEST_MAX_ITEMS: una pagina = un salvataggio.
 */
export const STEAM_PAGE_SIZE = 100;
/** Pausa fra due pagine dello stesso giro: Steam risponde 429 a chi va troppo veloce. */
export const STEAM_PAGE_GAP_MS = 2500;
/** Tetto di oggetti per chiamata di market_ingest (lo stesso controllo è nell'SQL). */
export const INGEST_MAX_ITEMS = 100;
/** Prezzo massimo accettato, in centesimi (1 milione di dollari), uguale al vincolo dell'SQL. */
export const PRICE_MAX = 100_000_000;
/** Ogni quanto gira il cron (vercel.json): le pagine dicono "controlliamo ogni 10 minuti". */
export const MARKET_CRON_MINUTES = 10;

/**
 * La ricerca del mercato di Steam (25/11/2026). Fra il 24 e il 25/11/2026 Steam ha rifatto il mercato (pagine nuove fatte
 * sul server) e market/search/render risponde 404 a tutti: la pagina /market/search ora carica i risultati con una
 * "query action", GET /market/actions?q=Search&qp=[{…}] con l'intestazione `x-valve-request-type: queryAction`
 * (`STEAM_SEARCH_HEADERS`), letta nel codice della pagina di Steam. Ordine per nome dalla A (sort 1, direction 1).
 */
export function searchUrl(source: MarketSource, start: number): string {
  const query: Record<string, unknown> = { appid: source.appid, start: Math.max(0, Math.floor(start)), sort: 1, direction: 1, count: STEAM_PAGE_SIZE };
  if (Object.keys(source.filters).length) query.filters = source.filters;
  return `https://steamcommunity.com/market/actions?q=Search&qp=${encodeURIComponent(JSON.stringify([query]))}`;
}

/**
 * Vendite e libro degli ordini di un oggetto (13/12/2026), dalle stesse pagine pubbliche del mercato: le vendite ora per
 * ora con tutto il passato (`QueryPriceHistory`) e chi compra e chi vende adesso (`orderbook`). Steam blocca l'indirizzo
 * (429) dopo qualche centinaio di richieste in un'ora, e con lui il giro dei prezzi: quindi pochi oggetti a giro, uno alla
 * volta, i meno aggiornati per primi (`market_depth_queue`).
 */
export function salesUrl(source: MarketSource, hashName: string): string {
  return `https://steamcommunity.com/market/actions?q=QueryPriceHistory&qp=${encodeURIComponent(JSON.stringify([source.appid, hashName]))}`;
}
export function bookUrl(source: MarketSource, hashName: string): string {
  return `https://steamcommunity.com/market/orderbook?q=Load&qp=${encodeURIComponent(JSON.stringify([source.appid, hashName]))}`;
}
/**
 * Richieste per giro a vendite e ordini e pausa fra due richieste. Dal 17/12/2026 un oggetto ne costa una, la sua pagina
 * (`itemPageUrl`), e non due: i circa 150 oggetti si rileggono ogni ora e mezza, i cambiati prima.
 */
export const DEPTH_REQUESTS_PER_RUN = 16;
export const DEPTH_GAP_MS = 11_500;
/** Vendite mandate al massimo per oggetto (le più recenti), uguale al tetto dell'SQL. */
export const DEPTH_SALES_MAX = 5000;

/** Valute di Steam che sappiamo leggere (il prezzo arriva nella valuta del posto da cui si chiede). */
const STEAM_CURRENCY: Readonly<Record<number, MarketCurrency>> = { 1: "USD", 3: "EUR" };

/** Vendite di un oggetto: [secondi dell'ora, prezzo mediano in centesimi, quante]. */
export type SalesRead = { currency: MarketCurrency; sales: [number, number, number][] };
/** Libro degli ordini: [centesimi, pezzi] dal prezzo migliore; i totali contano i pezzi. */
export type BookRead = { currency: MarketCurrency; buys: [number, number][]; sells: [number, number][]; buy_orders: number; sell_orders: number };

/** Risposta di `salesUrl`; null se non è quella attesa o la valuta non la sappiamo leggere. `price_median` è in unità intere (4.77 = 4,77 €). */
export function parseSales(json: unknown): SalesRead | null {
  const d = (json as { data?: { ecurrency?: unknown; prices?: unknown } } | null)?.data;
  const currency = STEAM_CURRENCY[Number(d?.ecurrency)];
  if (!d || !currency || !Array.isArray(d.prices)) return null;
  const sales: [number, number, number][] = [];
  for (const p of d.prices as { time?: unknown; price_median?: unknown; purchases?: unknown }[]) {
    const t = Number(p?.time);
    const cents = Math.round(Number(p?.price_median) * 10_000) / 100;
    const n = Number(p?.purchases);
    if (!Number.isInteger(t) || t <= 0 || !Number.isFinite(cents) || cents < 0 || cents > PRICE_MAX || !Number.isInteger(n) || n <= 0) continue;
    sales.push([t, cents, n]);
  }
  return { currency, sales: sales.sort((a, b) => a[0] - b[0]).slice(-DEPTH_SALES_MAX) };
}

/** Risposta di `bookUrl`, `{ data: { success, data: { … } } }` (due livelli): gli elenchi compatti sono [prezzo, pezzi, prezzo, pezzi, …] in centesimi. */
export function parseBook(json: unknown): BookRead | null {
  const d = (json as { data?: { data?: Record<string, unknown> } } | null)?.data?.data;
  const currency = STEAM_CURRENCY[Number(d?.eCurrency)];
  if (!d || !currency || !Array.isArray(d.rgCompactBuyOrders) || !Array.isArray(d.rgCompactSellOrders)) return null;
  const pairs = (flat: unknown[]): [number, number][] => {
    const out: [number, number][] = [];
    for (let i = 0; i + 1 < flat.length; i += 2) {
      const [price, n] = [Number(flat[i]), Number(flat[i + 1])];
      if (Number.isInteger(price) && price >= 0 && price <= PRICE_MAX && Number.isInteger(n) && n > 0) out.push([price, n]);
    }
    return out;
  };
  const buys = pairs(d.rgCompactBuyOrders).sort((a, b) => b[0] - a[0]);
  const sells = pairs(d.rgCompactSellOrders).sort((a, b) => a[0] - b[0]);
  return { currency, buys, sells, buy_orders: Math.max(0, intOr(d.cBuyOrders, 0)), sell_orders: Math.max(0, intOr(d.cSellOrders, 0)) };
}

/**
 * La pagina pubblica di un oggetto (17/12/2026): dentro, già pronti per il browser (`valve-ssr-data`), ci sono le vendite, il
 * libro degli ordini e, se Steam non è "occupato" su quella carta, anche le prime 20 offerte con il grado. Una richiesta
 * invece di tre, e le prime due ci sono sempre.
 */
export function itemPageUrl(source: MarketSource, hashName: string): string {
  return `https://steamcommunity.com/market/listings/${source.appid}/${encodeURIComponent(hashName)}`;
}
/** Quello che c'è nella pagina di `hashName`; ogni parte è null se manca, tutto null se la pagina non è quella attesa. */
export function parseItemPage(html: unknown, hashName: string): { sales: SalesRead | null; book: BookRead | null; listings: ListingsPage | null } {
  const none = { sales: null, book: null, listings: null };
  if (typeof html !== "string") return none;
  const id = html.indexOf('id="valve-ssr-data"');
  const from = id < 0 ? -1 : html.indexOf(">", id) + 1;
  const to = from <= 0 ? -1 : html.indexOf("</script>", from);
  if (to < 0) return none;
  try {
    const ssr = JSON.parse(html.slice(from, to)) as { renderContext?: { queryData?: string } };
    const { queries } = JSON.parse(ssr.renderContext?.queryData ?? "{}") as { queries?: { queryKey?: unknown[]; state?: { data?: unknown } }[] };
    const find = (test: (key: unknown[]) => boolean) => queries?.find((q) => Array.isArray(q.queryKey) && test(q.queryKey))?.state?.data;
    const market = (what: string) => find((k) => k[0] === "market" && k[1] === what && k[3] === hashName);
    const offers = find((k) => k[0] === "market_item_search" && (k[1] as { strItemName?: unknown } | null)?.strItemName === hashName) as { pages?: unknown[] } | undefined;
    return { sales: parseSales({ data: market("pricehistory") }), book: parseBook({ data: { data: market("orderbook") } }), listings: parseListings({ data: offers?.pages?.[0] }) };
  } catch {
    return none;
  }
}

/**
 * Prezzi per grado (13/12/2026): le carte da collezione ("…_unique") hanno un grado che sta nella singola copia, quindi il
 * prezzo più basso di Steam li mescola tutti. Le offerte una per una, 20 a pagina dalla meno cara, dicono il grado.
 */
export function listingsUrl(source: MarketSource, hashName: string, start = 0): string {
  return `https://steamcommunity.com/market/actions?q=QueryListingsForItem&qp=${encodeURIComponent(JSON.stringify([{ appid: source.appid, strItemName: hashName, start }]))}`;
}
export const LISTINGS_PAGE = 20;
/**
 * Richieste di offerte per giro, tentativi compresi: circa metà delle volte Steam risponde "occupato" (eResult 10, visto il
 * 13/12/2026), e lo resta per qualche decina di secondi su quella carta: si passa alla prossima e ci si torna a fine giro (17/12). Le carte sono circa 56, con 124 pagine: dal 13/12 sera si leggono
 * prima quelle che il giro dei prezzi dice cambiate e, se il resto è recente, solo le 20 offerte meno care
 * (`market_offers_queue`). Su Supabase 16 richieste, dal PC 10 (lì tutto sta in un giro di otto minuti).
 */
export const GRADE_REQUESTS_PER_RUN = 10;
export const GRADE_REQUESTS_SUPABASE = 16;
/** Offerte salvate al massimo per carta, uguale al tetto dell'SQL. */
export const OFFERS_MAX = 3000;
/** Gradi dal più alto: S (premi dei tornei), 10E = Enhanced 10, poi 10, 9.5 … 1; "-" = offerta senza grado. Uguale all'SQL. */
export const GRADE_RE = /^(S|10E|10|[1-9](\.5)?|-)$/;

/**
 * "grade: Grade 10 Enhanced" → "10E"; "-" se la copia non ha un grado, null se c'è ma non lo sappiamo leggere. Due forme: quella
 * di prima, in un tag con title="grade", e dal 20/12/2026 il testo semplice "Grade: Grade 8" (type "bbcode"). Steam è passato
 * alla seconda alle 15:04 UTC del 20/12 e da allora ogni copia arrivava senza grado: «In vendita» diceva "grado non ancora letto"
 * e i bot di Discord e Telegram, che mandano solo i gradi scelti, non hanno più mandato niente.
 */
export function gradeOf(descriptions: unknown): string | null {
  if (!Array.isArray(descriptions)) return "-";
  for (const d of descriptions as { value?: unknown }[]) {
    if (typeof d?.value !== "string" || !(d.value.includes('title="grade"') || /^\s*grade\s*:/i.test(d.value))) continue;
    const m = /grade:\s*Grade\s+([0-9.]+|S)(\s+Enhanced)?\s*(?:<|$)/i.exec(d.value);
    const grade = m ? `${m[1].toUpperCase()}${m[2] ? "E" : ""}` : "";
    return GRADE_RE.test(grade) ? grade : null;
  }
  return "-";
}

/** Una pagina di offerte: prezzo che paga chi compra, commissioni comprese, in centesimi. */
export type ListingsPage = { currency: MarketCurrency; total: number; more: boolean; seen: number; rows: { id: string; grade: string | null; cents: number }[] };

/** Risposta di `listingsUrl`; null se non è quella attesa (anche eResult 10, Steam occupato) o se le valute sono miste. */
export function parseListings(json: unknown): ListingsPage | null {
  const d = (json as { data?: Record<string, unknown> } | null)?.data;
  if (!d || d.eResult !== 1 || !Array.isArray(d.listings) || typeof d.total_count !== "number") return null;
  const rows: ListingsPage["rows"] = [];
  let currency: MarketCurrency | null = null;
  for (const l of d.listings as Record<string, unknown>[]) {
    const c = STEAM_CURRENCY[Number(l?.eCurrency)];
    if (!c || (currency && currency !== c)) return null;
    currency = c;
    const cents = Number(l.unPrice) + Number(l.unFee);
    if (typeof l.listingid !== "string" || !Number.isInteger(cents) || cents <= 0 || cents > PRICE_MAX) continue;
    rows.push({ id: l.listingid, grade: gradeOf((l.description as { descriptions?: unknown } | undefined)?.descriptions), cents });
  }
  return { currency: currency ?? "USD", total: Math.max(0, intOr(d.total_count, 0)), more: d.more === true, seen: d.listings.length, rows };
}

/** Le offerte come le vuole market_ingest_offers: [id, grado, centesimi], dalla meno cara; grado "?" se non lo sappiamo leggere. */
export function offerRows(rows: ListingsPage["rows"]): [string, string, number][] {
  const byId = new Map(rows.map((r) => [r.id, r]));
  return [...byId.values()]
    .sort((x, y) => x.cents - y.cents)
    .slice(0, OFFERS_MAX)
    .map((r) => [r.id, r.grade ?? "?", r.cents]);
}

/** Per ordinare i gradi: S sopra tutti, poi Enhanced 10, 10 … 1, in fondo le copie senza grado. */
export function gradeRank(grade: string): number {
  return grade === "S" ? 12 : grade === "10E" ? 11 : grade === "-" ? 0 : Number(grade);
}

/**
 * Senza `x-valve-request-type` /market/actions risponde con la pagina HTML invece che con il JSON.
 * MAI `accept: application/json`: dal 17/12/2026 Steam risponde 429 a ogni richiesta che lo dice, da qualsiasi indirizzo
 * (20 ricerche alternate dallo stesso proxy: 5 su 5 rifiutate con quell'intestazione, 5 su 5 passate senza; lo stesso per
 * copie, order book, vendite e pagina dell'oggetto). Era la causa delle pause "Steam in pausa" di quel giorno, non gli indirizzi.
 */
export const STEAM_SEARCH_HEADERS: Readonly<Record<string, string>> = { "x-valve-request-type": "queryAction", accept: "*/*" };

/** "$1,234.56" → 123456 centesimi; null se il testo non è un prezzo in dollari. */
export function parseUsdCents(text: unknown): number | null {
  if (typeof text !== "string") return null;
  const m = /^\s*\$\s*(\d{1,3}(?:,\d{3})*|\d+)(?:\.(\d{2}))?\s*(?:USD)?\s*$/.exec(text);
  if (!m) return null;
  const cents = Number(m[1].replace(/,/g, "")) * 100 + Number(m[2] ?? 0);
  return Number.isSafeInteger(cents) ? cents : null;
}

/** La scheda dell'oggetto sul mercato di Steam (per il tasto "Vedi su Steam"). */
export function listingUrl(source: MarketSource, hashName: string): string {
  return `https://steamcommunity.com/market/listings/${source.listingAppid}/${encodeURIComponent(hashName)}`;
}

/** Icona di un oggetto dal CDN di Steam (passa da /_next/image: images.remotePatterns in next.config.ts). */
export function iconUrl(icon: string, size = 256): string {
  return `https://community.fastly.steamstatic.com/economy/image/${icon}/${size}fx${size}f`;
}

/** Un oggetto come lo dà una pagina di Steam, già ripulito. */
export type RawMarketItem = {
  hash_name: string;
  name: string;
  type: string;
  icon: string | null;
  name_color: string | null;
  /** centesimi di dollaro; null senza offerte */
  price: number | null;
  listings: number;
};

const cleanText = (v: unknown, max: number): string =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f​-‏‪-‮⁦-⁩﻿]/g, "").replace(/\s+/g, " ").trim().slice(0, max) : "";

const intOr = (v: unknown, fallback: number): number => (typeof v === "number" && Number.isFinite(v) ? Math.floor(v) : fallback);

/** Una pagina della ricerca letta: `seen` sono le righe date da Steam (per il cursore), `grouped` quelle saltate. */
export type SearchPage = { total: number; items: RawMarketItem[]; seen: number; grouped: number };

/**
 * Una pagina della ricerca del mercato (`{ data: { total_count, results } }` di /market/actions, dal 25/11/2026).
 * Restituisce null se la risposta non è quella attesa o se i prezzi non sono in dollari (lo storico è in centesimi di
 * dollaro: meglio un giro fallito che prezzi in un'altra valuta). Prezzo = `strMinSellSubtotal`, il prezzo più basso
 * che paga chi compra, commissioni comprese (28/11/2026, dai conti della ricerca: per Dracula Top 32 820,65 $ =
 * 713,61 $ al venditore + `unSteamFee` 35,68 $, il 5%, + `unPublisherFee` 71,36 $, il 10% del gioco; fino al 28/11
 * questo commento diceva "senza commissioni"), lo stesso numero che dava `sell_price` di market/search/render (controllato il 25/11 sulla cassa
 * Dreams & Nightmares: 70 l'ultimo giro vecchio, $0.69 il nuovo). Le righe raggruppate (`market_bucket_group_id`: per
 * CS2 Steam unisce usura e StatTrak di una skin in una riga sola, con le offerte di tutto il gruppo e il nome di una
 * variante) si saltano, perché attribuirebbero a una variante i numeri del gruppo; gli oggetti di Origins non sono
 * raggruppati. Gli oggetti senza nome o con numeri fuori scala si scartano.
 */
/**
 * Una pagina fatta solo di righe raggruppate (dal 25/11/2026 è così per la controfigura CS2, cassa compresa): niente da
 * salvare, e mandarla a market_ingest a fine giro azzererebbe prezzi e offerte di tutti gli oggetti della fonte, che su
 * Steam ci sono ancora. Il raccoglitore salta il giro di quella fonte e i dati restano quelli dell'ultimo giro riuscito.
 */
export function groupedOnly(page: SearchPage): boolean {
  return page.items.length === 0 && page.grouped > 0;
}

/**
 * Una pagina vuota che non è la fine del giro (16/12/2026): alle 00:18 Steam ha risposto "0 oggetti" alla pagina da 90, il
 * giro si è chiuso lì e i 49 pezzi non ancora letti sono rimasti senza prezzo fino al giro dopo. Con un totale a zero, o con
 * righe che mancano prima del totale, non si salva niente: il cursore resta dov'è e i prezzi sono quelli dell'ultimo giro
 * riuscito. Vuota e oltre il totale, invece, è davvero la fine (il mercato si è accorciato mentre si leggeva).
 */
export function emptyAnswer(start: number, page: SearchPage): boolean {
  return page.seen === 0 && (page.total === 0 || start < page.total);
}

/**
 * Un giro con molti meno pezzi del precedente non toglie prezzi (16/12/2026). `emptyAnswer` ferma le pagine vuote; queste due
 * fermano le risposte piene a metà: un totale sceso di colpo di oltre un quinto, o un giro finito che non ha visto oltre un
 * quinto dei pezzi con un prezzo. Se nessun giro finisce da `SWEEP_PATIENCE_MS` il mercato si è ristretto davvero e si accetta.
 */
export const SWEEP_MIN_SHARE = 0.8;
export const SWEEP_PATIENCE_MS = 6 * 3600_000;
/** Quante volte si richiede una pagina che non torna, e dopo quanto. */
export const PAGE_RETRIES = 2;
export const PAGE_RETRY_MS = 10_000;

/** Lo stato del giro com'è in market_sources (`total` = quanti pezzi diceva Steam nell'ultima pagina salvata). */
export type SweepState = { total: number | null; sweep_started_at: string | null; last_sweep_at: string | null };

const patienceOver = (state: SweepState | null, now: number) => !state?.last_sweep_at || now - Date.parse(state.last_sweep_at) > SWEEP_PATIENCE_MS;

/** Il mercato si è ristretto troppo in una volta per crederci? */
export function shrunkAnswer(page: Pick<SearchPage, "total">, state: SweepState | null, now: number): boolean {
  return page.total < (state?.total ?? 0) * SWEEP_MIN_SHARE && !patienceOver(state, now);
}

/**
 * Il giro è finito: i pezzi non visti si possono segnare senza offerte? `priced` = i pezzi con un prezzo nel database,
 * `lastPage` = i nomi della pagina ancora da salvare, `start` = da dove comincia quella pagina (0 = tutto il giro è lei).
 */
export function sweepTrusted(priced: readonly { hash_name: string; last_seen: string }[], lastPage: readonly string[], start: number, state: SweepState | null, now: number): boolean {
  const started = start > 0 && state?.sweep_started_at ? Date.parse(state.sweep_started_at) : Infinity;
  const fresh = new Set(lastPage);
  const missing = priced.filter((it) => !fresh.has(it.hash_name) && Date.parse(it.last_seen) < started).length;
  return missing <= priced.length * (1 - SWEEP_MIN_SHARE) || patienceOver(state, now);
}

export function parseSearchPage(json: unknown): SearchPage | null {
  if (!json || typeof json !== "object") return null;
  const data = (json as { data?: unknown }).data;
  if (!data || typeof data !== "object") return null;
  const j = data as { total_count?: unknown; results?: unknown };
  if (typeof j.total_count !== "number" || !Array.isArray(j.results)) return null;
  const total = Math.max(0, intOr(j.total_count, 0));
  const items: RawMarketItem[] = [];
  let grouped = 0;
  for (const r of j.results) {
    if (!r || typeof r !== "object") continue;
    const row = r as Record<string, unknown>;
    if (row.eCurrency !== undefined && row.eCurrency !== 1) return null;
    const desc = (row.asset_description && typeof row.asset_description === "object" ? row.asset_description : {}) as Record<string, unknown>;
    if (typeof desc.market_bucket_group_id === "string" && desc.market_bucket_group_id !== "") {
      grouped += 1;
      continue;
    }
    const hash = cleanText(row.strHash ?? desc.market_hash_name, 300);
    const name = cleanText(desc.market_name ?? desc.name ?? hash, 300);
    if (!hash || !name) continue;
    const listings = intOr(row.cSellOrders, 0);
    if (listings < 0 || listings > PRICE_MAX) continue;
    const cents = parseUsdCents(row.strMinSellSubtotal);
    const price = listings > 0 && cents !== null && cents <= PRICE_MAX ? cents : null;
    const icon = typeof desc.icon_url === "string" && /^[A-Za-z0-9_-]{1,1000}$/.test(desc.icon_url) ? desc.icon_url : null;
    const color = typeof desc.name_color === "string" && /^[0-9a-fA-F]{6}$/.test(desc.name_color) ? desc.name_color.toLowerCase() : null;
    items.push({ hash_name: hash, name, type: cleanText(desc.type, 200), icon, name_color: color, price, listings });
  }
  return { total, items, seen: j.results.length, grouped };
}

/** Slug stabile dal nome dell'oggetto su Steam ("demo" è riservato a /market/demo). */
export function marketSlug(hashName: string): string {
  const base = hashName
    // marchi e simboli via prima della normalizzazione (NFKD fa di ™ "TM": "stattraktm-ak-47")
    .replace(/[™®©]/g, "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100)
    .replace(/-+$/g, "");
  if (!base) return `item-${hashCode(hashName)}`;
  return base === "demo" ? "demo-item" : base;
}

/** Impronta corta e stabile di un testo (per gli slug senza lettere, come le emoticon ":zag:"). */
export function hashCode(text: string): string {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

/** Che cosa è un oggetto: carta (con la carta del nostro database e la variante), busta o altro. */
export type MarketClass = { kind: MarketKind; card: string | null; variant: string | null };

/** Le carte del database, per riconoscere un oggetto di Origins (nome e slug bastano). */
export type MarketCardRef = { slug: string; name: string };

/** Nome di una skin di CS2: prefisso (StatTrak™, Souvenir, ★), arma | skin, usura fra parentesi. */
const CS2_NAME = /^((?:★ )?(?:StatTrak™ |Souvenir )?)(.+?)(?: \((Factory New|Minimal Wear|Field-Tested|Well-Worn|Battle-Scarred)\))?$/;

const PACK_RE =/\b(pack|booster|box|case|capsule|bundle|crate|chest|bustina|busta)\b/i;

/**
 * Classifica un oggetto. Controfigura (CS2): le casse ("Container") sono buste; le skin sono "carte" con la variante
 * scritta nel nome di Steam, StatTrak™ o Souvenir più l'usura ("StatTrak™ AK-47 | Nightwish (Field-Tested)" →
 * variante "StatTrak™ · Field-Tested"). Origins: il formato dei nomi lo
 * vedremo con la prima offerta (il 28/10/2026, il giorno dopo la 0.8, ancora nessuna; sul Discord ufficiale il team ha
 * scritto che le prime carte arrivano "in the next couple days"); fino ad allora un oggetto il cui nome contiene il nome di una carta del database è quella carta
 * (il nome più lungo vince: "Baby Bear" prima di "Bear"), e la variante è il resto del nome; buste e confezioni sono
 * "pack" (dal tipo di Steam, o dal nome se non c'è una carta). Da rivedere con i nomi veri (fase 2).
 */
export function classifyItem(source: MarketSourceId, item: Pick<RawMarketItem, "name" | "type">, cards: readonly MarketCardRef[] = []): MarketClass {
  if (source === "standin") {
    if (/\bcontainer\b/i.test(item.type)) return { kind: "pack", card: null, variant: null };
    const m = CS2_NAME.exec(item.name);
    if (!m || !/\|/.test(m[2])) return { kind: "other", card: null, variant: null };
    const variant = [m[1]?.trim(), m[3]].filter(Boolean).join(" · ");
    return { kind: "card", card: null, variant: variant || null };
  }
  // il tipo di Steam che dice "busta" vince; nel nome conta solo se non c'è una carta (Jack-in-the-Box è una carta)
  if (PACK_RE.test(item.type)) return { kind: "pack", card: null, variant: null };
  const lower = item.name.toLowerCase();
  let best: MarketCardRef | null = null;
  for (const c of cards) {
    const n = c.name.toLowerCase();
    if (!n) continue;
    const at = lower.indexOf(n);
    if (at < 0) continue;
    const before = at === 0 || !/[a-z0-9]/.test(lower[at - 1]);
    const after = at + n.length === lower.length || !/[a-z0-9]/.test(lower[at + n.length]);
    if (before && after && (!best || n.length > best.name.length)) best = c;
  }
  if (!best) return { kind: PACK_RE.test(item.name) ? "pack" : "other", card: null, variant: null };
  const at = lower.indexOf(best.name.toLowerCase());
  const rest = (item.name.slice(0, at) + " " + item.name.slice(at + best.name.length))
    .replace(/[()[\]|·•,–—-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120);
  return { kind: "card", card: best.slug, variant: rest || null };
}

/** Una riga per market_ingest (stessi vincoli del blocco MERCATO). */
export type IngestRow = RawMarketItem & MarketClass & { slug: string };

export function ingestRows(source: MarketSourceId, items: readonly RawMarketItem[], cards: readonly MarketCardRef[] = []): IngestRow[] {
  return items.slice(0, INGEST_MAX_ITEMS).map((it) => ({ ...it, ...classifyItem(source, it, cards), slug: marketSlug(it.hash_name) }));
}

/** Dove riprendere dopo una pagina e se il giro è finito (pagine in ordine di nome; `got` = righe date da Steam). */
export function nextCursor(start: number, total: number, got: number): { next: number; done: boolean } {
  const next = start + Math.max(got, 0);
  if (got <= 0 || next >= total) return { next: 0, done: true };
  return { next, done: false };
}

/** Il cambio di riferimento BCE (dollari per un euro) dal file eurofxref-daily.xml; null se manca o è fuori scala. */
export function parseEcbUsd(xml: string): { day: string; usdPerEur: number } | null {
  const rate = /currency=['"]USD['"]\s+rate=['"]([0-9.]+)['"]/.exec(xml);
  const day = /time=['"](\d{4}-\d{2}-\d{2})['"]/.exec(xml);
  const n = rate ? Number(rate[1]) : NaN;
  if (!day || !Number.isFinite(n) || n < 0.2 || n > 5) return null;
  return { day: day[1], usdPerEur: n };
}

/** Centesimi di dollaro nella valuta scelta (gli euro con il cambio del giorno). */
export function convertCents(usdCents: number, currency: MarketCurrency, usdPerEur: number | null): number | null {
  if (currency === "USD") return usdCents;
  if (!usdPerEur || usdPerEur <= 0) return null;
  return usdCents / usdPerEur;
}

export function formatMoney(cents: number | null, currency: MarketCurrency, locale: string): string {
  if (cents === null || !Number.isFinite(cents)) return "—";
  // simbolo corto ($, €) in ogni lingua: "0,64 USD" in italiano sarebbe più lungo e diverso dal resto
  return new Intl.NumberFormat(locale, { style: "currency", currency, currencyDisplay: "narrowSymbol", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(cents / 100);
}

/** Variazione percentuale fra due prezzi (null se manca il prezzo di prima o quello di adesso). */
export function changePct(now: number | null, before: number | null): number | null {
  if (now === null || before === null || before <= 0) return null;
  return ((now - before) / before) * 100;
}

/** La valuta di partenza per lingua: dollari sulle pagine inglesi, euro sulle altre. */
export function defaultCurrency(locale: string): MarketCurrency {
  // il portoghese è quello del Brasile, dove il riferimento è il dollaro (Steam lì vende in real, che il mercato non ha)
  // e il russo: il mercato non ha il rublo, il dollaro è il riferimento più vicino (20/10/2026); lo stesso per il cinese (04/11/2026)
  return locale === "en" || locale === "pt" || locale === "ru" || locale === "zh-cn" ? "USD" : "EUR";
}

/** Una riga del tabellone (funzione market_board). */
export type BoardItem = {
  hash_name: string;
  slug: string;
  name: string;
  item_type: string;
  kind: MarketKind;
  card: string | null;
  variant: string | null;
  icon: string | null;
  name_color: string | null;
  price: number | null;
  listings: number;
  first_seen: string;
  last_seen: string;
  price_24h: number | null;
  price_7d: number | null;
  price_30d: number | null;
  /** il prezzo più basso al controllo prima di questo (13/12/2026); null se non era in vendita o se la colonna non c'è ancora */
  price_prev?: number | null;
  /** quando il prezzo più basso è cambiato l'ultima volta; null se non lo sappiamo */
  price_at?: string | null;
  /**
   * L'ultimo prezzo più basso visto in vendita e l'ora (o il giorno) in cui l'abbiamo visto (03/11/2026, Pierluigi: la Top
   * 32 di Dracula diceva solo "Nessuna offerta" mentre la scheda aveva lo storico): serve quando oggi non c'è nessuna
   * offerta, per dire a che prezzo era l'oggetto l'ultima volta. Non è il prezzo di una vendita.
   */
  last_price: number | null;
  last_price_at: string | null;
};

const KINDS: readonly MarketKind[] = ["card", "pack", "other"];
const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v)) ? Number(v) : null);
const str = (v: unknown): string | null => (typeof v === "string" ? v : v instanceof Date && !Number.isNaN(v.getTime()) ? v.toISOString() : null);

/** Righe di market_board ricontrollate (quelle sporche si scartano). */
/** Com'è andato il prezzo più basso rispetto al controllo di prima; null se uno dei due manca. */
export type Tick = "up" | "down" | "same";
export const tickOf = (now: number | null, before: number | null | undefined): Tick | null => (now === null || before === null || before === undefined ? null : now > before ? "up" : now < before ? "down" : "same");

export function boardRows(rows: unknown): BoardItem[] {
  if (!Array.isArray(rows)) return [];
  const out: BoardItem[] = [];
  for (const r of rows) {
    if (!r || typeof r !== "object") continue;
    const x = r as Record<string, unknown>;
    const hash = str(x.hash_name);
    const slug = str(x.slug);
    const name = str(x.name);
    const kind = KINDS.includes(x.kind as MarketKind) ? (x.kind as MarketKind) : null;
    if (!hash || !slug || !name || !kind) continue;
    out.push({
      hash_name: hash,
      slug,
      name,
      item_type: str(x.item_type) ?? "",
      kind,
      card: str(x.card),
      variant: str(x.variant),
      icon: str(x.icon),
      name_color: str(x.name_color),
      price: num(x.price),
      listings: num(x.listings) ?? 0,
      first_seen: str(x.first_seen) ?? "",
      last_seen: str(x.last_seen) ?? "",
      price_24h: num(x.price_24h),
      price_7d: num(x.price_7d),
      price_30d: num(x.price_30d),
      price_prev: num(x.price_prev),
      price_at: str(x.price_at),
      // null finché il database non ha la market_board del 03/11/2026 (le due colonne in più)
      last_price: num(x.last_price),
      last_price_at: str(x.last_price_at),
    });
  }
  return out;
}

/** Un punto dello storico: ora (o giorno, a mezzogiorno UTC) e prezzi in centesimi di dollaro. */
export type PricePoint = { t: string; low: number; high: number; close: number; listings: number };

export type MarketRange = "24h" | "7d" | "30d" | "all";
export const MARKET_RANGES: readonly MarketRange[] = ["24h", "7d", "30d", "all"];
const RANGE_MS: Record<Exclude<MarketRange, "all">, number> = { "24h": 24 * 3600_000, "7d": 7 * 24 * 3600_000, "30d": 30 * 24 * 3600_000 };

/** Righe orarie o giornaliere ricontrollate e in ordine di tempo. */
export function pricePoints(rows: unknown, timeKey: "hour" | "day"): PricePoint[] {
  if (!Array.isArray(rows)) return [];
  const out: PricePoint[] = [];
  for (const r of rows) {
    if (!r || typeof r !== "object") continue;
    const x = r as Record<string, unknown>;
    const raw = str(x[timeKey]);
    const close = num(x.close);
    if (!raw || close === null) continue;
    const t = timeKey === "day" && /^\d{4}-\d{2}-\d{2}$/.test(raw) ? `${raw}T12:00:00.000Z` : raw;
    if (Number.isNaN(Date.parse(t))) continue;
    out.push({ t: new Date(t).toISOString(), low: num(x.low) ?? close, high: num(x.high) ?? close, close, listings: num(x.listings) ?? 0 });
  }
  return out.sort((a, b) => a.t.localeCompare(b.t));
}

/**
 * I punti di un intervallo del grafico: 24 ore, 7 e 30 giorni dallo storico orario (quello che c'è), "tutto" dal
 * giornaliero. Se lo storico orario non copre l'intervallo si usa quello che c'è: niente punti inventati.
 */
export function rangePoints(range: MarketRange, hourly: readonly PricePoint[], daily: readonly PricePoint[], now: number): { points: PricePoint[]; byDay: boolean } {
  if (range === "all") return daily.length >= 2 || hourly.length === 0 ? { points: [...daily], byDay: true } : { points: [...hourly], byDay: false };
  const from = now - RANGE_MS[range];
  const h = hourly.filter((p) => Date.parse(p.t) >= from);
  if (range === "30d" && h.length < 2) return { points: daily.filter((p) => Date.parse(p.t) >= from), byDay: true };
  return { points: h, byDay: false };
}

/**
 * I prezzi di 24 ore, 7 e 30 giorni fa dallo storico di un oggetto, con le regole di market_board: l'ultima ora che
 * comincia almeno 24 ore prima dell'ora in corso, l'ultimo giorno almeno 7 (o 30) giorni prima di oggi (UTC).
 */
export function pastPrices(hourly: readonly PricePoint[], daily: readonly PricePoint[], now: number): Pick<BoardItem, "price_24h" | "price_7d" | "price_30d"> {
  const hourNow = Math.floor(now / 3600_000) * 3600_000;
  const lastBefore = (points: readonly PricePoint[], limit: number) => {
    let best: PricePoint | null = null;
    for (const p of points) if (Date.parse(p.t) <= limit && (!best || p.t > best.t)) best = p;
    return best?.close ?? null;
  };
  const today = Date.parse(new Date(now).toISOString().slice(0, 10) + "T12:00:00.000Z");
  return {
    price_24h: lastBefore(hourly, hourNow - 24 * 3600_000),
    price_7d: lastBefore(daily, today - 7 * 24 * 3600_000),
    price_30d: lastBefore(daily, today - 30 * 24 * 3600_000),
  };
}

/** L'ultimo prezzo visto dallo storico di un oggetto, con le regole di market_board: l'ora più recente, se no il giorno. */
export function lastPrice(hourly: readonly PricePoint[], daily: readonly PricePoint[]): Pick<BoardItem, "last_price" | "last_price_at"> {
  const p = hourly.length ? hourly[hourly.length - 1] : daily.length ? daily[daily.length - 1] : null;
  return { last_price: p?.close ?? null, last_price_at: p?.t ?? null };
}

/** Un cambio per giorno (YYYY-MM-DD → dollari per euro), con il giorno noto più vicino prima per i giorni senza. */
export function fxFor(day: string, fx: ReadonlyMap<string, number>, fallback: number | null): number | null {
  if (fx.has(day)) return fx.get(day)!;
  let best: string | null = null;
  for (const d of fx.keys()) if (d <= day && (!best || d > best)) best = d;
  return best ? fx.get(best)! : fallback;
}

/** Geometria del grafico: punti in pixel e tacche dell'asse dei prezzi (tre o quattro valori tondi). */
export type ChartGeometry = { xs: number[]; ys: number[]; min: number; max: number; ticks: number[] };

export function chartGeometry(values: readonly number[], times: readonly number[], width: number, height: number, pad = { top: 12, right: 8, bottom: 8, left: 8 }): ChartGeometry | null {
  if (values.length === 0 || values.length !== times.length) return null;
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) {
    const d = Math.max(1, Math.abs(min) * 0.05);
    min -= d;
    max += d;
  }
  const ticks = niceTicks(min, max, 4);
  min = Math.min(min, ticks[0]);
  max = Math.max(max, ticks[ticks.length - 1]);
  const t0 = Math.min(...times);
  const t1 = Math.max(...times);
  const w = width - pad.left - pad.right;
  const h = height - pad.top - pad.bottom;
  const xs = times.map((t) => pad.left + (t1 === t0 ? w / 2 : ((t - t0) / (t1 - t0)) * w));
  const ys = values.map((v) => pad.top + (1 - (v - min) / (max - min)) * h);
  return { xs, ys, min, max, ticks };
}

/** Valori tondi fra min e max (1, 2, 2,5 o 5 per una potenza di dieci), mai sotto il centesimo intero: i valori sono centesimi. */
export function niceTicks(min: number, max: number, count = 4): number[] {
  const span = max - min;
  if (!(span > 0)) return [min];
  const raw = span / Math.max(1, count - 1);
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw && s >= 1 && Number.isInteger(s)) ?? Math.max(1, Math.ceil(10 * pow));
  const start = Math.floor(min / step) * step;
  const out: number[] = [];
  for (let v = start; out.length < 8; v += step) {
    out.push(Math.round(v * 1e6) / 1e6);
    if (v >= max) break;
  }
  return out;
}

/** Fra le righe del tabellone, le variazioni più grandi in 24 ore (su e giù), solo con un prezzo di prima. */
export function movers(items: readonly BoardItem[], n = 3): { up: BoardItem[]; down: BoardItem[] } {
  const withChange = items
    .map((it) => ({ it, c: changePct(it.price, it.price_24h) }))
    .filter((x): x is { it: BoardItem; c: number } => x.c !== null && x.c !== 0);
  const up = withChange.filter((x) => x.c > 0).sort((a, b) => b.c - a.c).slice(0, n).map((x) => x.it);
  const down = withChange.filter((x) => x.c < 0).sort((a, b) => a.c - b.c).slice(0, n).map((x) => x.it);
  return { up, down };
}

export type MarketSortKey = "name" | "price" | "listings" | "change";
export type MarketSortDir = "asc" | "desc";
export const MARKET_SORT_KEYS: readonly MarketSortKey[] = ["name", "price", "listings", "change"];

/** Il verso di partenza di un ordinamento: il nome dalla A alla Z, i numeri dal più alto. */
export function defaultSortDir(key: MarketSortKey): MarketSortDir {
  return key === "name" ? "asc" : "desc";
}

/**
 * Ordina le righe del tabellone (18/10/2026, Pierluigi: "metti gli ordinamenti per prezzo, dalla A alla Z, per
 * offerte"). Nei due versi; senza prezzo (o senza variazione) sempre in fondo; a pari valore il nome. Non cambia `items`.
 */
export function sortBoard(items: readonly BoardItem[], key: MarketSortKey, dir: MarketSortDir, locale: string): BoardItem[] {
  const sign = dir === "asc" ? 1 : -1;
  const byName = (a: BoardItem, c: BoardItem) => a.name.localeCompare(c.name, locale) || a.hash_name.localeCompare(c.hash_name);
  const value = (it: BoardItem): number | null => (key === "price" ? it.price : key === "listings" ? it.listings : key === "change" ? changePct(it.price, it.price_24h) : null);
  return [...items].sort((a, c) => {
    if (key === "name") return sign * byName(a, c);
    const va = value(a);
    const vc = value(c);
    if (va === null || vc === null) return va === vc ? byName(a, c) : va === null ? 1 : -1;
    return sign * (va - vc) || byName(a, c);
  });
}

/**
 * La famiglia di un oggetto, per le pile della vetrina (28/11/2026) e per "gli altri pezzi" della scheda: per Origins la
 * carta del database (tutti i pezzi di Dracula insieme), per la controfigura CS2 la skin senza usura né StatTrak/Souvenir
 * (tutte le versioni di "AK-47 | Nightwish" insieme); le buste e gli oggetti non riconosciuti stanno da soli.
 */
export function familyOf(source: MarketSourceId, item: Pick<BoardItem, "card" | "name" | "kind">): string {
  if (item.kind !== "card") return `${item.kind}:${item.name}`;
  if (source === "origins") return item.card ? `card:${item.card}` : `card:${item.name}`;
  const m = CS2_NAME.exec(item.name);
  return `card:${m && m[2].includes("|") ? m[2] : item.name}`;
}

/**
 * Collezione, livello e rarità di un pezzo di Origins dal nome di Steam (28/11/2026), con le parole di Steam. Due forme:
 * - premi e promo: "<Carta> <Collezione> | <Livello>_<rarità>" ("Dracula Crimson Cup Tournament Card | Top 32_unique" →
 *   Crimson Cup, Top 32, Unique);
 * - dalla 0.9 (09/12/2026) le carte del set: "<Carta> | <Set> | #<numero> | <Livello>[ | <Edizione>]_<rarità>"
 *   ("Golden Egg | Myths & Legends | #022 | Prestige I_unique" → Myths & Legends, Prestige I). Se il livello è il premio
 *   di un torneo ("Harvest Bowl-Top 16") la collezione è il torneo e il livello il piazzamento; l'edizione ("Alpha
 *   Edition") resta nel livello, perché è un pezzo diverso con un altro prezzo. Fino al 13/12/2026 questa forma non era
 *   riconosciuta e la pagina scriveva "Myths & Legends" al posto del livello.
 * Senza le parti riconosciute restituisce null e la pagina usa la variante.
 */
export function piecePartsOf(hashName: string, cardName: string | null): { set: string | null; tier: string | null; rarity: string | null } {
  const m = /^(.*?)(?:_([a-z]+))?$/.exec(hashName.trim());
  const base = (m?.[1] ?? hashName).trim();
  const rarity = m?.[2] ? m[2].charAt(0).toUpperCase() + m[2].slice(1) : null;
  const parts = base.split(" | ").map((x) => x.trim());
  if (parts.length >= 3 && /^#\d+$/.test(parts[2])) {
    const [grade = null, ...edition] = parts.slice(3);
    const prize = grade ? /^(.+?)\s*-\s*top\s*(\d+)$/i.exec(grade) : null;
    const tier = [prize ? `Top ${prize[2]}` : grade, ...edition].filter(Boolean).join(" · ");
    return { set: prize ? prize[1] : parts[1] || null, tier: tier || null, rarity };
  }
  const [left, tier] = parts;
  let set: string | null = left ?? null;
  if (set && cardName && set.toLowerCase().startsWith(cardName.toLowerCase() + " ")) set = set.slice(cardName.length).trim();
  else if (set && cardName && set.toLowerCase() === cardName.toLowerCase()) set = null;
  if (set) set = set.replace(/\s+Tournament Card$/i, "").trim() || null;
  return { set, tier: tier || null, rarity };
}

/**
 * I gruppi della vetrina di Origins (13/12/2026), nell'ordine in cui si vedono: carte premio, carte Prestige dal livello più
 * alto, illustrazioni alternative, altre carte, poi capsule, buste e oggetti. I nomi nelle otto lingue sono in
 * src/lib/marketGroupLabels.ts.
 */
export const PIECE_GROUPS = ["prize", "prestige-4", "prestige-3", "prestige-2", "prestige-1", "alt", "card", "capsule", "pack", "commander", "card-back", "avatar", "sticker", "text", "title", "other"] as const;
export type PieceGroup = (typeof PIECE_GROUPS)[number];
/** Gruppi di carte: gli altri sono oggetti (anche quando nel nome c'è una carta: "Fall 2026 Dracula | Avatar"). */
export const CARD_GROUPS: readonly PieceGroup[] = ["prize", "prestige-4", "prestige-3", "prestige-2", "prestige-1", "alt", "card"];

const TYPE_GROUPS: Record<string, PieceGroup> = { capsule: "capsule", commander: "commander", "card back": "card-back", avatar: "avatar", "sticker emote": "sticker", "text emote": "text", title: "title" };

/** Il gruppo di un pezzo di Origins, dal tipo che scrive Steam ("Card", "Card Back"…) e, per le carte, dal nome. */
export function pieceGroupOf(item: Pick<BoardItem, "hash_name" | "item_type" | "kind">): PieceGroup {
  const type = item.item_type.trim().toLowerCase();
  if (TYPE_GROUPS[type]) return TYPE_GROUPS[type];
  if (item.kind === "pack") return "pack";
  if (item.kind !== "card") return "other";
  const name = item.hash_name.replace(/_[a-z]+$/, "");
  if (/\btournament card\b|\btop \d+\b/i.test(name)) return "prize";
  const level = /\| Prestige (IV|III|II|I)(?= \||$)/.exec(name)?.[1];
  if (level) return `prestige-${{ I: 1, II: 2, III: 3, IV: 4 }[level as "I" | "II" | "III" | "IV"]}` as PieceGroup;
  return /\| Alternate Art\b/i.test(name) ? "alt" : "card";
}

/** Oltre questi minuti senza letture i prezzi sono in ritardo: tre giri saltati (uno ogni MARKET_CRON_MINUTES) e un margine. */
export const MARKET_STALE_MINUTES = 35;

export function isStaleRead(readAt: number, now: number): boolean {
  return now - readAt > MARKET_STALE_MINUTES * 60_000;
}

/** Il tempo passato per Intl.RelativeTimeFormat: minuti fino a un'ora, ore fino a due giorni, poi giorni (mai nel futuro). */
export function agoParts(at: number, now: number): { value: number; unit: "minute" | "hour" | "day" } {
  const min = Math.max(0, Math.floor((now - at) / 60_000));
  if (min < 60) return { value: -min, unit: "minute" };
  if (min < 48 * 60) return { value: -Math.floor(min / 60), unit: "hour" };
  return { value: -Math.floor(min / 1440), unit: "day" };
}

/**
 * Che cosa fa il giro di riserva di GitHub (market-collect.mjs --backup, 13/12/2026): con una lettura recente del PC
 * niente ("skip"), altrimenti legge lui ("run"). Serve perché Steam risponde quasi sempre 429 ai server di GitHub: prima il
 * lavoro finiva verde lo stesso dopo tre secondi e i buchi del PC (6 ore il 9/12, 4 il 4/12, 2 l'11/12) non li vedeva nessuno.
 */
export function backupPlan(lastPageAt: string | null | undefined, now: number): "skip" | "run" {
  const at = lastPageAt ? Date.parse(lastPageAt) : NaN;
  return Number.isFinite(at) && !isStaleRead(at, now) ? "skip" : "run";
}

/**
 * Il PC si ferma se i prezzi li ha già letti qualcun altro (13/12/2026: la funzione di Supabase, cinque minuti prima di lui).
 * La sua ultima lettura ha sempre quasi dieci minuti, quella di Supabase cinque: sotto gli otto non è la sua.
 */
export function readElsewhere(lastPageAt: string | null | undefined, now: number): boolean {
  const at = lastPageAt ? Date.parse(lastPageAt) : NaN;
  return Number.isFinite(at) && now - at < 8 * 60_000;
}

/** Le due metà del giro che il cron di Vercel chiede alla funzione di Supabase, a cinque minuti l'una dall'altra. */
export type MarketRunPart = "prices" | "grades";

/** La richiesta alla funzione market-collect di Supabase: risponde 202 e lavora dopo. Il segreto lo controlla il database. */
export function marketRunRequest(supabaseUrl: string, publishableKey: string, secret: string, part: MarketRunPart): { url: string; init: { method: "POST"; headers: Record<string, string> } } {
  return {
    url: `${supabaseUrl}/functions/v1/market-collect?part=${part}`,
    // sempre da Francoforte: Steam dà i prezzi in euro e un indirizzo solo tiene il conto delle richieste
    init: { method: "POST", headers: { apikey: publishableKey, authorization: `Bearer ${publishableKey}`, "x-cron-key": secret, "x-region": "eu-central-1" } },
  };
}

/** Testo per la ricerca della vetrina (28/11/2026): minuscole, senza accenti né segni (™ ® ©), spazi semplici. */
export function searchText(s: string): string {
  return s
    .replace(/[™®©]/g, "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** Il nome del gruppo di un oggetto nel tabellone: la carta (Origins), il nome (controfigura), o l'oggetto stesso. */
export function groupKey(item: Pick<BoardItem, "card" | "name" | "kind">): string {
  return item.card ?? (item.kind === "card" ? item.name : `${item.kind}:${item.name}`);
}
