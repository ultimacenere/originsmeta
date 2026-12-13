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
// Per ultimi i prezzi per grado delle carte da collezione: poche pagine di offerte a giro, oltre il tempo di --budget (circa
// due minuti in più, dentro gli 8 minuti del PC).
// Senza --backup esce con 0 anche se Steam limita (lo scrive): il giro dopo riprende dal cursore.
// Dal 25/11/2026 Steam risponde 429 anche ai server di GitHub: ogni 10 minuti parte anche dal PC di Pierluigi
// (scripts/market-pc-run.mjs, attività pianificata "OriginsMeta Mercato"); GitHub Actions è la riserva oraria.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { DEPTH_GAP_MS, DEPTH_ITEMS_PER_RUN, GRADE_REQUESTS_PER_RUN, LISTINGS_PAGE, gradeSummary, listingsUrl, parseListings, MARKET_SOURCE_IDS, backupPlan, readElsewhere, bookUrl, parseBook, parseSales, salesUrl, MARKET_SOURCES, STEAM_PAGE_GAP_MS, STEAM_SEARCH_HEADERS, groupedOnly, ingestRows, nextCursor, parseEcbUsd, parseSearchPage, searchUrl } from "../src/lib/market/market.ts";

const RETRY_429_MS = 45_000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Un giro del raccoglitore. `parts`: "prices" (prezzi e offerte di tutte le fonti), "depth" (vendite e ordini), "grades"
 * (prezzi per grado). Vendite e gradi partono solo se i prezzi dello stesso giro sono andati bene; chiesti da soli partono
 * comunque. Non esce e non legge file: lo usano lo script qui sotto e la funzione di Supabase.
 * @param {{ secret: string, supabaseUrl: string, supabaseKey: string, cardRefs: { slug: string, name: string }[], budgetMs: number, backup?: boolean, parts?: string[] }} options
 */
export async function collectMarket({ secret, supabaseUrl, supabaseKey, cardRefs, budgetMs, backup = false, parts = ["prices", "depth", "grades"] }) {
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

  for (const id of parts.includes("prices") ? MARKET_SOURCE_IDS : []) {
    if (rateLimited || Date.now() > deadline) break;
    const source = MARKET_SOURCES[id];
    const cur = await rest(`market_sources?select=cursor_start&id=eq.${id}`);
    if (!cur.ok) {
      console.error(`[${id}] lettura del cursore: ${cur.status} ${JSON.stringify(cur.body)}`);
      failed = true;
      continue;
    }
    let start = cur.body?.[0]?.cursor_start ?? 0;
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
      const rows = ingestRows(id, page.items, id === "origins" ? cardRefs : []);
      const { next, done } = nextCursor(start, page.total, page.seen);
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
      if (done) {
        console.log(`[${id}] giro finito: ${pages} pagine, ${saved} oggetti salvati, ${page.total} sul mercato`);
        break;
      }
      start = next;
      await sleep(STEAM_PAGE_GAP_MS);
    }
    if (pages && Date.now() >= deadline) console.log(`[${id}] tempo finito: ${pages} pagine, ${saved} oggetti; riprendo dal cursore ${start}`);
    await sleep(STEAM_PAGE_GAP_MS);
  }

  /** Una richiesta a Steam: il JSON, "stop" se limita o è occupato, null se la risposta non va. */
  async function steamJson(url) {
    try {
      const res = await fetch(url, { headers: STEAM_SEARCH_HEADERS, signal: AbortSignal.timeout(20_000) });
      if (res.status === 429) return "stop";
      return res.ok ? await res.json() : null;
    } catch {
      return null;
    }
  }

  /** Vendite e ordini (13/12/2026). Un errore qui non fa fallire il giro: i prezzi sono già salvati. */
  async function depthPass() {
    const source = MARKET_SOURCES.origins;
    const queue = await rest("rpc/market_depth_queue", { method: "POST", body: JSON.stringify({ p_source: source.id, p_limit: DEPTH_ITEMS_PER_RUN }) });
    if (!queue.ok) {
      console.warn(queue.status === 404 ? "[vendite] funzioni non ancora nel database: salto" : `[vendite] coda: ${queue.status} ${JSON.stringify(queue.body)}`);
      return true;
    }
    let saved = 0;
    let stopped = false;
    for (const { hash_name } of queue.body ?? []) {
      // due richieste con le loro pause più il salvataggio: se non ci stanno nel tempo, al prossimo giro
      if (stopped || Date.now() + 2 * DEPTH_GAP_MS > deadline) break;
      await sleep(DEPTH_GAP_MS);
      const salesJson = await steamJson(salesUrl(source, hash_name));
      let bookJson = null;
      if (salesJson === "stop") stopped = true;
      else {
        await sleep(DEPTH_GAP_MS);
        bookJson = await steamJson(bookUrl(source, hash_name));
        if (bookJson === "stop") stopped = true;
      }
      const sales = stopped && salesJson === "stop" ? null : parseSales(salesJson);
      const book = bookJson === "stop" ? null : parseBook(bookJson);
      if (stopped && !sales && !book) break;
      // mai in silenzio: il 13/12 gli ordini restavano vuoti perché la forma della risposta non era quella attesa
      if (!stopped && (!sales || !book)) console.warn(`[vendite] ${hash_name}: non letti ${[!sales && "vendite", !book && "ordini"].filter(Boolean).join(" e ")}`);
      if (sales && book && sales.currency !== book.currency) {
        console.warn(`[vendite] ${hash_name}: valute diverse, salto`);
        continue;
      }
      const item = { hash_name, currency: (sales ?? book)?.currency ?? "USD", sales: sales?.sales ?? null, book: book ? { buys: book.buys, sells: book.sells, buy_orders: book.buy_orders, sell_orders: book.sell_orders } : null };
      const r = await rest("rpc/market_ingest_depth", { method: "POST", body: JSON.stringify({ p_key: secret, p_source: source.id, p_items: [item], p_usd_per_eur: fx }) });
      if (!r.ok) {
        console.warn(`[vendite] market_ingest_depth: ${r.status} ${JSON.stringify(r.body)}`);
        break;
      }
      saved += Number(r.body) || 0;
    }
    console.log(`[vendite] ${saved} oggetti letti${stopped ? ", fermato da Steam (429)" : ""}`);
    return !stopped;
  }

  /** Una lettura completa della carta fatta da meno di un giorno: meglio quella di una nuova fermata a metà. */
  async function hasFullGrades(source, hashName) {
    const r = await rest(`market_grades?select=total,read,read_at&source=eq.${source.id}&hash_name=eq.${encodeURIComponent(hashName)}`);
    const old = r.ok ? r.body?.[0] : null;
    return Boolean(old?.read_at && old.read >= old.total && Date.now() - Date.parse(old.read_at) < 86_400_000);
  }

  /**
   * Prezzi per grado (13/12/2026): tutte le pagine di offerte di una carta, poi il più basso di ogni grado. Steam risponde
   * spesso "occupato" (eResult 10): si richiede la stessa pagina finché ci sono richieste. Una carta fermata a metà si salva
   * con le sole offerte meno care (la pagina lo dice), a meno che ce ne sia una completa di oggi.
   */
  async function gradesPass() {
    const source = MARKET_SOURCES.origins;
    const queue = await rest("rpc/market_grades_queue", { method: "POST", body: JSON.stringify({ p_source: source.id, p_limit: GRADE_REQUESTS_PER_RUN }) });
    if (!queue.ok) {
      console.warn(queue.status === 404 ? "[gradi] funzioni non ancora nel database: salto" : `[gradi] coda: ${queue.status} ${JSON.stringify(queue.body)}`);
      return;
    }
    let left = GRADE_REQUESTS_PER_RUN;
    let saved = 0;
    let busy = 0;
    let first = true;
    for (const { hash_name, listings } of queue.body ?? []) {
      if (left <= 0) break;
      // una carta si legge tutta nello stesso giro, due richieste a pagina in media: se non ci sta, prima una più corta
      if (!first && Math.ceil(listings / LISTINGS_PAGE) * 2 > left) continue;
      first = false;
      const rows = [];
      let start = 0;
      let total = 0;
      let currency = null;
      let complete = false;
      while (left > 0 && !complete) {
        await sleep(DEPTH_GAP_MS);
        left -= 1;
        const json = await steamJson(listingsUrl(source, hash_name, start));
        if (json === "stop") {
          console.log(`[gradi] ${saved} carte lette, fermato da Steam (429)`);
          return;
        }
        const page = parseListings(json);
        if (!page) {
          busy += 1;
          continue;
        }
        if (page.rows.length) {
          if (currency && page.currency !== currency) break;
          currency = page.currency;
        }
        rows.push(...page.rows);
        total = page.total;
        start += page.seen;
        complete = !page.more || page.seen === 0;
      }
      const unknown = rows.filter((r) => r.grade === null).length;
      if (unknown) console.warn(`[gradi] ${hash_name}: ${unknown} offerte con un grado che non so leggere`);
      const ok = complete || (rows.length > 0 && !(await hasFullGrades(source, hash_name)));
      const read = complete ? total : Math.min(total, new Set(rows.map((r) => r.id)).size);
      const item = { hash_name, currency: currency ?? "USD", total, read, grades: ok ? gradeSummary(rows) : null };
      const r = await rest("rpc/market_ingest_grades", { method: "POST", body: JSON.stringify({ p_key: secret, p_source: source.id, p_items: [item], p_usd_per_eur: fx }) });
      if (!r.ok) {
        console.warn(`[gradi] market_ingest_grades: ${r.status} ${JSON.stringify(r.body)}`);
        break;
      }
      if (ok) saved += Number(r.body) || 0;
    }
    console.log(`[gradi] ${saved} carte lette${busy ? `, Steam occupato ${busy} volte` : ""}`);
  }
  if (!backup && !rateLimited && !failed && (originsPages > 0 || !parts.includes("prices"))) {
    try {
      if (!parts.includes("depth") || (await depthPass())) if (parts.includes("grades")) await gradesPass();
    } catch (error) {
      console.warn(`[vendite e gradi] ${error instanceof Error ? error.message : error}`);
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
