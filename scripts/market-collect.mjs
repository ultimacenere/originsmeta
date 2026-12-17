// Raccoglitore dei prezzi del Mercato di Steam fuori da Vercel (18/10/2026). Steam risponde 429 alle richieste dei
// server di Vercel già alla prima pagina (provato il 18/10: `rateLimited: true` da /api/cron/market), quindi il giro lo
// fa GitHub Actions (.github/workflows/market-collect.yml, ogni 10 minuti) o, se serve, un PC con questo script. Stessa
// logica di src/lib/market/collect.ts e stesso modulo puro (src/lib/market/market.ts): per ogni fonte riprende il giro
// dal cursore di market_sources, legge una pagina della ricerca del mercato (/market/actions dal 25/11/2026) ogni 2,5 secondi e la salva con la funzione
// market_ingest del database, che accetta solo il segreto del cron (CRON_SECRET, lo stesso di Vercel e di
// scripts/set-cron-key.mjs). Indirizzo e chiave pubblica di Supabase da src/lib/supabase/env.ts.
// Dal 13/12/2026 i giri li fa Supabase: la funzione supabase/functions/market-collect usa `collectMarket` di questo file e la
// avvia il cron di Vercel (/api/cron/market-run). Steam le risponde, a Vercel e a GitHub no. Il PC resta la prima riserva: se
// qualcun altro ha letto da meno di otto minuti non fa niente (`--force` per lanciarlo comunque).
// Uso: CRON_SECRET=… node scripts/market-collect.mjs [--budget <secondi>] [--backup | --force]   (Node 24: importa i .ts direttamente)
// --backup (GitHub, 13/12/2026): se il PC ha letto da poco non fa niente; se i prezzi sono in ritardo riprova dopo ogni 429
// fino alla fine del tempo e, se Origins non avanza, esce con 1: il lavoro diventa rosso e GitHub avvisa per email.
// Dopo i prezzi, solo dal PC (13/12/2026): vendite e libro degli ordini di pochi oggetti di Origins, i meno aggiornati per
// primi, una richiesta ogni 11,5 secondi e stop al primo 429 (Steam blocca l'indirizzo, e con lui i prezzi).
// Dal 17/12/2026 vendite, ordini e prime 20 offerte di un oggetto arrivano insieme dalla sua pagina pubblica (itemPageUrl).
// Per ultime le offerte una per una delle carte da collezione, con il loro grado: poche pagine a giro, oltre il tempo di --budget (circa
// due minuti in più, dentro gli 8 minuti del PC).
// Senza --backup esce con 0 anche se Steam limita (lo scrive): il giro dopo riprende dal cursore.
// Dal 25/11/2026 Steam risponde 429 anche ai server di GitHub: ogni 10 minuti parte anche dal PC di Pierluigi
// (scripts/market-pc-run.mjs, attività pianificata "OriginsMeta Mercato"); GitHub Actions è la riserva oraria.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { itemPageUrl, parseItemPage, DEPTH_GAP_MS, DEPTH_REQUESTS_PER_RUN, GRADE_REQUESTS_PER_RUN, LISTINGS_PAGE, listingsUrl, offerRows, parseListings, MARKET_SOURCE_IDS, backupPlan, readElsewhere, bookUrl, parseBook, parseSales, salesUrl, MARKET_SOURCES, STEAM_PAGE_GAP_MS, STEAM_SEARCH_HEADERS, emptyAnswer, groupedOnly, PAGE_RETRIES, PAGE_RETRY_MS, shrunkAnswer, sweepTrusted, ingestRows, nextCursor, parseEcbUsd, parseSearchPage, searchUrl } from "../src/lib/market/market.ts";

const RETRY_429_MS = 45_000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Un giro del raccoglitore. `parts`: "prices" (prezzi e offerte di tutte le fonti), "depth" (vendite e ordini), "grades"
 * (offerte una per una, con i prezzi per grado). Vendite e gradi partono solo se i prezzi dello stesso giro sono andati bene; chiesti da soli partono
 * comunque. Non esce e non legge file: lo usano lo script qui sotto e la funzione di Supabase.
 * `sources`: le fonti dei prezzi (il motore del PC salta la controfigura, che Steam raggruppa e non dà niente da salvare).
 * @param {{ secret: string, supabaseUrl: string, supabaseKey: string, cardRefs: { slug: string, name: string }[], budgetMs: number, backup?: boolean, parts?: string[], gradeRequests?: number, sources?: string[] }} options
 */
export async function collectMarket({ secret, supabaseUrl, supabaseKey, cardRefs, budgetMs, backup = false, parts = ["prices", "depth", "grades"], gradeRequests = GRADE_REQUESTS_PER_RUN, sources = MARKET_SOURCE_IDS }) {
  const headers = { apikey: supabaseKey, authorization: `Bearer ${supabaseKey}`, "content-type": "application/json" };

  async function rest(pathAndQuery, init = {}) {
    const res = await fetch(`${supabaseUrl}/rest/v1/${pathAndQuery}`, { ...init, headers: { ...headers, ...(init.headers ?? {}) }, signal: AbortSignal.timeout(20_000) });
    const text = await res.text();
    return { ok: res.ok, status: res.status, body: text ? JSON.parse(text) : null };
  }

  async function usdPerEur() {
    try {
      const res = await fetch("https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml", { signal: AbortSignal.timeout(10_000) });
      return res.ok ? (parseEcbUsd(await res.text())?.usdPerEur ?? null) : null;
    } catch {
      return null;
    }
  }

  const deadline = Date.now() + budgetMs;
  let originsPages = 0;
  const fx = await usdPerEur();
  console.log(`Cambio BCE: ${fx ?? "non disponibile"}`);
  let rateLimited = false;
  let failed = false;

  for (const id of parts.includes("prices") ? sources : []) {
    if (rateLimited || Date.now() > deadline) break;
    const source = MARKET_SOURCES[id];
    const readState = () => rest(`market_sources?select=cursor_start,total,sweep_started_at,last_sweep_at&id=eq.${id}`);
    const cur = await readState();
    if (!cur.ok) {
      console.error(`[${id}] lettura del cursore: ${cur.status} ${JSON.stringify(cur.body)}`);
      failed = true;
      continue;
    }
    const state = cur.body?.[0] ?? null;
    let start = state?.cursor_start ?? 0;
    let retries = 0;
    let pages = 0;
    let saved = 0;
    while (Date.now() < deadline) {
      let json;
      try {
        const res = await fetch(searchUrl(source, start), { headers: STEAM_SEARCH_HEADERS, signal: AbortSignal.timeout(20_000) });
        if (res.status === 429) {
          if (backup && Date.now() + RETRY_429_MS < deadline) {
            console.warn(`[${id}] Steam 429: riprovo fra ${RETRY_429_MS / 1000} secondi`);
            await sleep(RETRY_429_MS);
            continue;
          }
          rateLimited = true;
          console.warn(`[${id}] Steam 429 (troppe richieste) alla pagina da ${start}: riprendo al prossimo giro`);
          break;
        }
        if (!res.ok) {
          console.error(`[${id}] Steam ${res.status} alla pagina da ${start}`);
          failed = true;
          break;
        }
        json = await res.json();
      } catch (error) {
        console.error(`[${id}] Steam: ${error instanceof Error ? error.message : error}`);
        failed = true;
        break;
      }
      const page = parseSearchPage(json);
      if (!page) {
        console.error(`[${id}] risposta di Steam inattesa`);
        failed = true;
        break;
      }
      if (groupedOnly(page)) {
        console.warn(`[${id}] Steam raggruppa tutte le righe (${page.grouped}): niente da salvare, giro saltato e dati di prima lasciati com'erano`);
        break;
      }
      if (emptyAnswer(start, page) || shrunkAnswer(page, state, Date.now())) {
        const what = `[${id}] Steam dà ${page.seen} righe alla pagina da ${start} e un totale di ${page.total} (era ${state?.total ?? "?"})`;
        if (retries < PAGE_RETRIES && Date.now() + PAGE_RETRY_MS < deadline) {
          retries += 1;
          console.warn(`${what}: la richiedo`);
          await sleep(PAGE_RETRY_MS);
          continue;
        }
        console.warn(`${what}: niente da salvare, riprendo da lì al prossimo giro`);
        break;
      }
      retries = 0;
      const rows = ingestRows(id, page.items, id === "origins" ? cardRefs : []);
      const { next, done: last } = nextCursor(start, page.total, page.seen);
      let done = last;
      if (last) {
        // prima di togliere il prezzo ai pezzi non visti: il giro li ha letti quasi tutti?
        const [now, priced] = await Promise.all([readState(), rest(`market_items?select=hash_name,last_seen&source=eq.${id}&price=not.is.null&limit=1000`)]);
        done = now.ok && priced.ok && sweepTrusted(priced.body ?? [], rows.map((r) => r.hash_name), start, now.body?.[0] ?? null, Date.now());
        if (!done) console.warn(`[${id}] giro incompleto: salvo la pagina e lascio i prezzi dei pezzi non visti`);
      }
      const r = await rest("rpc/market_ingest", {
        method: "POST",
        body: JSON.stringify({ p_key: secret, p_source: id, p_appid: source.appid, p_items: rows, p_next: next, p_total: page.total, p_done: done, p_usd_per_eur: fx }),
      });
      if (!r.ok) {
        console.error(`[${id}] market_ingest: ${r.status} ${JSON.stringify(r.body)}`);
        failed = true;
        break;
      }
      pages += 1;
      if (id === "origins") originsPages += 1;
      if (page.grouped) console.log(`[${id}] ${page.grouped} righe raggruppate da Steam saltate (pagina da ${start})`);
      saved += Number(r.body) || 0;
      if (last) {
        console.log(`[${id}] giro finito: ${pages} pagine, ${saved} oggetti salvati, ${page.total} sul mercato`);
        break;
      }
      start = next;
      await sleep(STEAM_PAGE_GAP_MS);
    }
    if (pages && Date.now() >= deadline) console.log(`[${id}] tempo finito: ${pages} pagine, ${saved} oggetti; riprendo dal cursore ${start}`);
    await sleep(STEAM_PAGE_GAP_MS);
  }

  const source = MARKET_SOURCES.origins;

  /** Una richiesta a Steam dopo la pausa: il JSON (o il testo con `asText`), "stop" se limita, null se la risposta non va. */
  async function steamGet(url, asText = false) {
    await sleep(DEPTH_GAP_MS);
    try {
      const res = await fetch(url, { headers: asText ? { accept: "text/html" } : STEAM_SEARCH_HEADERS, signal: AbortSignal.timeout(20_000) });
      if (res.status === 429) return "stop";
      if (!res.ok) return null;
      return asText ? await res.text() : await res.json();
    } catch {
      return null;
    }
  }

  /** Se la pagina dell'oggetto non è più quella attesa si torna alle richieste separate, fino alla fine del giro. */
  let pageWorks = true;

  /** Vendite, ordini e, se ci sono, le prime offerte di un oggetto. `used`: quante richieste è costato. */
  async function readItem(hash_name) {
    if (pageWorks) {
      const html = await steamGet(itemPageUrl(source, hash_name), true);
      if (html === "stop") return { stopped: true, used: 1 };
      const page = parseItemPage(html, hash_name);
      if (page.sales || page.book || page.listings) return { ...page, stopped: false, used: 1 };
      if (html !== null) {
        pageWorks = false;
        console.warn(`[vendite] ${hash_name}: la pagina non è quella attesa, uso le richieste separate`);
      }
      return { sales: null, book: null, listings: null, stopped: false, used: 1 };
    }
    const salesJson = await steamGet(salesUrl(source, hash_name));
    if (salesJson === "stop") return { stopped: true, used: 1 };
    const bookJson = await steamGet(bookUrl(source, hash_name));
    const stopped = bookJson === "stop";
    return { sales: parseSales(salesJson), book: stopped ? null : parseBook(bookJson), listings: null, stopped, used: 2 };
  }

  /** Salva vendite e ordini; false se il database rifiuta. */
  async function saveDepth(hash_name, { sales, book }) {
    if (sales && book && sales.currency !== book.currency) {
      console.warn(`[vendite] ${hash_name}: valute diverse, salto`);
      return true;
    }
    const item = { hash_name, currency: (sales ?? book)?.currency ?? "USD", sales: sales?.sales ?? null, book: book ? { buys: book.buys, sells: book.sells, buy_orders: book.buy_orders, sell_orders: book.sell_orders } : null };
    const r = await rest("rpc/market_ingest_depth", { method: "POST", body: JSON.stringify({ p_key: secret, p_source: source.id, p_items: [item], p_usd_per_eur: fx }) });
    if (!r.ok) console.warn(`[vendite] market_ingest_depth: ${r.status} ${JSON.stringify(r.body)}`);
    return r.ok;
  }

  /** Salva le offerte di una carta, dalla meno cara; `rows` null = ci abbiamo provato e basta. False se il database rifiuta. */
  async function saveOffers(hash_name, rows, { total = 0, currency = null, complete = false } = {}) {
    const unknown = (rows ?? []).filter((r) => r.grade === null).length;
    if (unknown) console.warn(`[offerte] ${hash_name}: ${unknown} con un grado che non so leggere`);
    const item = { hash_name, currency: currency ?? "USD", total, complete, offers: rows && (complete || rows.length) ? offerRows(rows) : null };
    const r = await rest("rpc/market_ingest_offers", { method: "POST", body: JSON.stringify({ p_key: secret, p_source: source.id, p_items: [item], p_usd_per_eur: fx }) });
    if (!r.ok) console.warn(`[offerte] market_ingest_offers: ${r.status} ${JSON.stringify(r.body)}`);
    return r.ok;
  }
  const isCard = (hash_name) => hash_name.endsWith("_unique");
  const pageState = (page) => ({ total: page.total, currency: page.rows.length ? page.currency : null, complete: !page.more || page.seen === 0 });

  /** Vendite e ordini (13/12/2026). Un errore qui non fa fallire il giro: i prezzi sono già salvati. */
  async function depthPass() {
    const queue = await rest("rpc/market_depth_queue", { method: "POST", body: JSON.stringify({ p_source: source.id, p_limit: DEPTH_REQUESTS_PER_RUN }) });
    if (!queue.ok) {
      console.warn(queue.status === 404 ? "[vendite] funzioni non ancora nel database: salto" : `[vendite] coda: ${queue.status} ${JSON.stringify(queue.body)}`);
      return true;
    }
    let left = DEPTH_REQUESTS_PER_RUN;
    let saved = 0;
    let withOffers = 0;
    let stopped = false;
    for (const { hash_name } of queue.body ?? []) {
      // le richieste con le loro pause più il salvataggio: se non ci stanno nel tempo, al prossimo giro
      if (stopped || left <= 0 || Date.now() + (pageWorks ? 1 : 2) * DEPTH_GAP_MS > deadline) break;
      const read = await readItem(hash_name);
      left -= read.used;
      stopped = read.stopped;
      if (stopped && !read.sales && !read.book) break;
      // mai in silenzio: il 13/12 gli ordini restavano vuoti perché la forma della risposta non era quella attesa
      if (!stopped && (!read.sales || !read.book)) console.warn(`[vendite] ${hash_name}: non letti ${[!read.sales && "vendite", !read.book && "ordini"].filter(Boolean).join(" e ")}`);
      if (!(await saveDepth(hash_name, read))) break;
      saved += 1;
      if (read.listings && isCard(hash_name) && (await saveOffers(hash_name, read.listings.rows, pageState(read.listings)))) withOffers += 1;
    }
    console.log(`[vendite] ${saved} oggetti letti${withOffers ? `, ${withOffers} anche con le offerte` : ""}${stopped ? ", fermato da Steam (429)" : ""}`);
    return !stopped;
  }

  /**
   * Le offerte una per una (13/12/2026), da cui il database ricava i prezzi per grado: tutte le pagine di una carta, o solo la
   * prima se il resto l'abbiamo letto da poco (`quick`). La prima arriva con la pagina della carta, che porta comunque vendite
   * e ordini. Steam è spesso "occupato" (eResult 10) su una carta per qualche decina di secondi: si passa alla prossima e ci si
   * torna a fine giro (17/12/2026; prima si insisteva sulla stessa e si perdeva più di metà delle richieste). Una carta fermata a
   * metà si salva con le sole offerte lette: il database tiene le altre.
   */
  async function offersPass() {
    const queue = await rest("rpc/market_offers_queue", { method: "POST", body: JSON.stringify({ p_source: source.id, p_limit: gradeRequests }) });
    if (!queue.ok) {
      console.warn(queue.status === 404 ? "[offerte] funzioni non ancora nel database: salto" : `[offerte] coda: ${queue.status} ${JSON.stringify(queue.body)}`);
      return;
    }
    let left = gradeRequests;
    let saved = 0;
    let quickOnes = 0;
    let busy = 0;
    let stopped = false;
    const later = [];

    /** Una carta; false se bisogna fermarsi (429 o database). */
    async function readCard({ hash_name, quick }, again) {
      const rows = [];
      let state = { total: 0, currency: null, complete: false };
      let start = 0;
      let tries = 0;
      const add = (page) => {
        rows.push(...page.rows);
        start += page.seen;
        const next = pageState(page);
        state = { ...next, currency: next.currency ?? state.currency };
      };
      if (!again && pageWorks) {
        const read = await readItem(hash_name);
        left -= read.used;
        if (read.stopped) {
          stopped = true;
          return false;
        }
        if ((read.sales || read.book) && !(await saveDepth(hash_name, read))) return false;
        if (read.listings) add(read.listings);
        else {
          busy += 1;
          later.push({ hash_name, quick });
          return true;
        }
      }
      while (left > 0 && !state.complete && !(quick && rows.length)) {
        left -= 1;
        const json = await steamGet(listingsUrl(source, hash_name, start));
        if (json === "stop") {
          stopped = true;
          break;
        }
        const page = parseListings(json);
        if (!page) {
          busy += 1;
          if (!rows.length && !again) {
            later.push({ hash_name, quick });
            return true;
          }
          if (++tries >= 3) break;
          continue;
        }
        if (state.currency && page.rows.length && page.currency !== state.currency) break;
        add(page);
      }
      // fermato prima di leggere qualcosa: la carta resta in testa alla coda
      if (stopped && !rows.length) return false;
      const read = state.complete || rows.length > 0;
      if (!(await saveOffers(hash_name, read ? rows : null, state))) return false;
      if (read) {
        saved += 1;
        if (!state.complete && quick) quickOnes += 1;
      }
      return !stopped;
    }

    let going = true;
    let first = true;
    for (const card of queue.body ?? []) {
      if (left <= 0 || !going) break;
      // una carta si legge tutta nello stesso giro: se le sue pagine non ci stanno, prima una più corta
      if (!first && (card.quick ? 1 : Math.ceil(card.listings / LISTINGS_PAGE)) > left) continue;
      first = false;
      going = await readCard(card, false);
    }
    for (const card of later.splice(0)) {
      if (left <= 0 || !going) break;
      going = await readCard(card, true);
    }
    console.log(`[offerte] ${saved} carte lette${quickOnes ? ` (${quickOnes} solo la prima pagina)` : ""}${busy ? `, Steam occupato ${busy} volte` : ""}${stopped ? ", fermato da Steam (429)" : ""}`);
  }
  if (!backup && !rateLimited && !failed && (originsPages > 0 || !parts.includes("prices"))) {
    try {
      if (!parts.includes("depth") || (await depthPass())) if (parts.includes("grades")) await offersPass();
    } catch (error) {
      console.warn(`[vendite e offerte] ${error instanceof Error ? error.message : error}`);
    }
  }
  return { failed, rateLimited, originsPages };
}

/** Le carte come servono a `ingestRows`, da woo-cards.json. */
export const cardRefsOf = (woo) => (woo.cards ?? woo).map((c) => ({ slug: c.slug, name: c.name }));

/** Quando è stata salvata l'ultima pagina dei prezzi di Origins (null se non si sa). */
async function lastRead(supabaseUrl, supabaseKey) {
  try {
    const res = await fetch(`${supabaseUrl}/rest/v1/market_sources?select=last_page_at&id=eq.origins`, { headers: { apikey: supabaseKey }, signal: AbortSignal.timeout(20_000) });
    return res.ok ? ((await res.json())?.[0]?.last_page_at ?? null) : null;
  } catch {
    return null;
  }
}

// niente process.exit: su Windows, con una richiesta appena chiusa, Node si fermava con un errore interno
async function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const args = process.argv.slice(2);
  const budgetArg = args.indexOf("--budget");
  const backup = args.includes("--backup");
  const secret = (process.env.CRON_SECRET ?? "").trim();
  if (secret.length < 32) {
    console.error("Manca CRON_SECRET (almeno 32 caratteri): lo stesso di Vercel, registrato con scripts/set-cron-key.mjs.");
    process.exitCode = 1;
    return;
  }
  const envTs = readFileSync(path.join(root, "src/lib/supabase/env.ts"), "utf8");
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || envTs.match(/https:\/\/[a-z0-9]+\.supabase\.co/)?.[0];
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || envTs.match(/sb_publishable_[A-Za-z0-9_-]+/)?.[0];
  if (!supabaseUrl || !supabaseKey) {
    console.error("Indirizzo o chiave pubblica di Supabase non trovati in src/lib/supabase/env.ts");
    process.exitCode = 1;
    return;
  }
  const at = args.includes("--force") ? null : await lastRead(supabaseUrl, supabaseKey);
  if (backup) {
    if (backupPlan(at, Date.now()) === "skip") {
      console.log(`Riserva non necessaria: ultima lettura ${at}.`);
      return;
    }
    console.warn(`Prezzi in ritardo (ultima lettura: ${at ?? "mai"}): provo da qui.`);
  } else if (readElsewhere(at, Date.now())) {
    console.log(`Legge già Supabase (ultima lettura ${at}): giro non necessario.`);
    return;
  }
  const cardRefs = cardRefsOf(JSON.parse(readFileSync(path.join(root, "src/lib/data/woo-cards.json"), "utf8")));
  const { failed, rateLimited, originsPages } = await collectMarket({ secret, supabaseUrl, supabaseKey, cardRefs, backup, budgetMs: (budgetArg >= 0 ? Number(args[budgetArg + 1]) : 300) * 1000 });
  if (backup && originsPages === 0) {
    console.error("::error::Prezzi del Mercato fermi: Supabase e il PC non leggono e Steam blocca anche GitHub.");
    process.exitCode = 1;
    return;
  }
  if (failed) {
    process.exitCode = 1;
    return;
  }
  console.log(rateLimited ? "Fermato da Steam (429): nessun errore, il prossimo giro riprende." : "Fatto.");
}

// lanciato a mano, dal PC o da GitHub; importato dalla funzione di Supabase (o da un test) non parte da solo
// (su Supabase il pacchetto è un file solo, che sembrerebbe lanciato a mano: lì c'è Deno)
if (!("Deno" in globalThis) && process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
