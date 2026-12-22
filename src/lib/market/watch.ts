// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo caricano watch.test.ts e la funzione di Supabase)
import { copiesUrl, copyCents, learnRates, parseCopies, type Copy, type Rates } from "./copies.ts";
// @ts-expect-error TS5097: come sopra
import { listingsUrl, offerRows, parseListings, parseSearchPage, STEAM_SEARCH_HEADERS, type ListingsPage, type MarketSource } from "./market.ts";

/**
 * Il lettore veloce degli annunci (17/12/2026): trova una carta appena messa in vendita in circa un minuto invece che al giro dei 10
 * minuti, per i messaggi su Discord. La ricerca di Steam accetta `count` (fino a 100) e `strQuery`: "unique" dà tutte le carte da
 * collezione (56) in una richiesta sola, con numero di offerte e prezzo più basso. Si guarda quella due volte al minuto (Steam la
 * rinnova ogni 60 secondi circa, misurato il 17/12) e quando una carta cresce si leggono subito tutte le sue copie, in una richiesta
 * sola (`copies.ts`). Steam non dice quando un'offerta è stata messa né le ordina per data: nuova = non c'era nell'ultima lettura
 * intera di quella carta. Per questo all'avvio le carte si leggono una volta senza annunciare niente (`warm`), poche al minuto: con
 * dieci letture al minuto Steam ci fermava ogni quarto d'ora (17/12).
 */

/** Uno sguardo ogni 30 secondi, per 55 secondi: il cron lo riavvia ogni minuto. 120 richieste l'ora più quelle delle carte cresciute. */
export const WATCH_EVERY_MS = 30_000;
export const WATCH_BUDGET_MS = 55_000;
/** Pausa fra due letture di offerte. */
export const WATCH_GAP_MS = 700;
/** Letture di offerte al massimo in un minuto, tentativi compresi: Steam risponde "occupato" (eResult 10) circa metà delle volte. */
export const WATCH_MAX_READS = 24;
/** Occupato lo resta per un po' sulla stessa carta: intanto si leggono le altre, e dopo due occupati di fila la riprende lo
 * sguardo dopo (17/12: prima tre in tutto per carta, e i tentativi in più tornavano quasi sempre occupati consumando richieste
 * a Steam). Una lettura buona azzera il conto: una carta a pagine ne chiede più d'una. */
export const WATCH_BUSY_MS = 5_000;
export const WATCH_BUSY_TRIES = 4;
/** Di queste, quante per le carte ancora da conoscere. */
export const WATCH_WARM_READS = 3;

/** Tutte le carte da collezione in una richiesta: il loro nome finisce con "_unique". */
export function watchUrl(source: Pick<MarketSource, "appid">): string {
  return `https://steamcommunity.com/market/actions?q=Search&qp=${encodeURIComponent(JSON.stringify([{ appid: source.appid, start: 0, sort: 1, direction: 1, count: 100, strQuery: "unique" }]))}`;
}

/** [nome, offerte, centesimi], come le vuole market_watch_diff; null se la risposta non è intera (vuota, o righe in meno del totale). */
export function watchRows(json: unknown): [string, number, number | null][] | null {
  const page = parseSearchPage(json);
  if (!page || !page.items.length || page.seen < Math.min(page.total, 100)) return null;
  return page.items.filter((i) => i.hash_name.endsWith("_unique")).map((i) => [i.hash_name, i.listings, i.price]);
}

export type WatchOptions = {
  source: MarketSource;
  fetch: (url: string, init?: RequestInit) => Promise<Response>;
  /** Una funzione del database; lancia se non va. */
  rpc: (name: string, args: Record<string, unknown>) => Promise<unknown>;
  /** Le offerte già salvate di una carta, [[id, grado, centesimi di dollaro, …], …]; null se non si leggono. */
  known: (hash: string) => Promise<[string, string, number, ...unknown[]][] | null>;
  /** Manda i messaggi: si chiama appena c'è un annuncio nuovo. */
  deliver: () => Promise<void>;
  sleep: (ms: number) => Promise<void>;
  now: () => number;
  log: (line: string) => void;
  /** Più piano di WATCH_GAP_MS e WATCH_MAX_READS (dal PC di casa, 17/12: Steam ferma l'indirizzo se si chiede troppo). */
  gapMs?: number;
  maxReads?: number;
  /** Uno sguardo ogni quanti millisecondi (17/12: ogni 10 secondi con il proxy residenziale; di partenza WATCH_EVERY_MS). */
  everyMs?: number;
};
export type WatchResult = { looks: number; grown: number; reads: number; found: number; learned: number; busy: number; paged: number; blocked: boolean };

/** Il cambio di Steam imparato finora: resta fra un minuto e l'altro finché la funzione è viva. */
const steamRates: Rates = new Map();

/** Un minuto di guardia. Al primo 429 si ferma e lo dice al database, che allunga la pausa a ogni nuovo blocco. */
export async function watchMarket({ source, fetch, rpc, known, deliver, sleep, now, log, gapMs = WATCH_GAP_MS, maxReads = WATCH_MAX_READS, everyMs = WATCH_EVERY_MS }: WatchOptions): Promise<WatchResult> {
  const out: WatchResult = { looks: 0, grown: 0, reads: 0, found: 0, learned: 0, busy: 0, paged: 0, blocked: false };
  const start = now();
  const end = start + WATCH_BUDGET_MS;
  let warmLeft = WATCH_WARM_READS;

  const ask = async (url: string): Promise<unknown> => {
    try {
      const res = await fetch(url, { headers: STEAM_SEARCH_HEADERS, signal: AbortSignal.timeout(10_000) });
      if (res.status === 429) {
        out.blocked = true;
        return null;
      }
      return res.ok ? await res.json() : null;
    } catch {
      return null;
    }
  };

  type Rows = ListingsPage["rows"];
  /** `pages`: riserva, 20 offerte alla volta già in dollari, se di una valuta non si sa il cambio. `listings`: quante ne dice lo sguardo. */
  type Reading = { hash: string; warm: boolean; listings: number; pages: boolean; copies: Map<string, Copy>; rows: Map<string, Rows[number]>; currency: ListingsPage["currency"] | null; at: number; skipped: number; others: number; busy: number; next: number; paused?: boolean };

  const retry = (c: Reading): boolean => {
    out.busy += 1;
    c.busy += 1;
    c.next = now() + WATCH_BUSY_MS;
    // l'occupato di Steam dipende dalla carta e dalla lettura (21/12: Big Bad Wolf passava sempre con le copie e mai con le
    // pagine, Reinforcements il contrario): dopo due occupati di fila, se non si è letto ancora niente, si prova l'altra
    if (c.busy % 2 === 0 && c.at === 0 && !c.copies.size && !c.rows.size) c.pages = !c.pages;
    // una carta da conoscere può aspettare lo sguardo dopo
    const stop = c.warm || c.busy >= WATCH_BUSY_TRIES;
    if (stop) c.paused = true;
    return stop;
  };
  /** Gli annunci mai visti di una carta seguita partono subito. */
  const announce = async (c: Reading, currency: string, rows: Rows): Promise<void> => {
    if (c.warm || !rows.length) return;
    const found = Number(await rpc("market_watch_page", { p_source: source.id, p_hash: c.hash, p_currency: currency, p_offers: offerRows(rows) })) || 0;
    out.found += found;
    if (found) await deliver();
  };
  const save = async (c: Reading, currency: string, rows: Rows, total: number): Promise<void> => {
    await rpc("market_ingest_offers", { p_source: source.id, p_items: [{ hash_name: c.hash, currency, total, complete: true, offers: offerRows(rows) }], p_usd_per_eur: null });
    // lo sguardo ne conta di più: la nuova qui non c'è ancora, la carta resta da leggere
    if (!c.warm && total < c.listings) return;
    if ((await rpc("market_watch_done", { p_source: source.id, p_hash: c.hash })) === true && c.warm) out.learned += 1;
  };

  /** Tutte le copie di una carta; true se è finita (o va rifatta allo sguardo dopo: nel database resta `dirty`). */
  const readCopies = async (c: Reading): Promise<boolean> => {
    const page = parseCopies(await ask(copiesUrl(source, c.hash, c.at)), c.hash);
    if (!page) return retry(c);
    c.busy = 0;
    for (const r of page.rows) c.copies.set(r.id, r);
    c.others += page.others;
    c.skipped += page.seen - page.others - page.rows.length;
    c.at += page.seen;
    if (page.more && page.seen > 0) return false;
    if (c.copies.size + c.skipped + c.others < page.total) return true;
    const usd = new Map(((await known(c.hash)) ?? []).map((o) => [o[0], Number(o[2])] as const));
    const copies = [...c.copies.values()];
    learnRates(steamRates, copies, usd);
    const rows = copies.map((r) => ({ id: r.id, grade: r.grade, cents: copyCents(r, steamRates, usd) }));
    if (rows.some((r) => r.cents === null)) {
      out.paged += 1;
      Object.assign(c, { pages: true, at: 0, skipped: 0, busy: 0 });
      return false;
    }
    const priced = rows as Rows;
    const fresh = priced.filter((r) => !usd.has(r.id));
    for (let i = 0; i < fresh.length; i += 200) await announce(c, "USD", fresh.slice(i, i + 200));
    await save(c, "USD", priced, priced.length + c.skipped);
    return true;
  };

  /** Una pagina da 20 offerte; come sopra. */
  const readPage = async (c: Reading): Promise<boolean> => {
    const page = parseListings(await ask(listingsUrl(source, c.hash, c.at)));
    if (!page) return retry(c);
    c.busy = 0;
    if (page.rows.length) {
      if (c.currency && page.currency !== c.currency) return true;
      c.currency = page.currency;
    }
    for (const r of page.rows) c.rows.set(r.id, r);
    c.skipped += page.seen - page.rows.length;
    c.at += page.seen;
    await announce(c, page.currency, page.rows);
    if (page.more && page.seen > 0) return false;
    // una vendita mentre si leggono le pagine le fa scorrere e un'offerta resta fuori: non è una lettura intera, si rifà
    if (c.rows.size + c.skipped < page.total) return true;
    await save(c, c.currency ?? "USD", [...c.rows.values()], page.total);
    return true;
  };

  const readOnce = (c: Reading): Promise<boolean> => {
    out.reads += 1;
    if (c.warm) warmLeft -= 1;
    return c.pages ? readPage(c) : readCopies(c);
  };

  /** Le carte da leggere, fino allo sguardo dopo: su una occupata si torna fra qualche secondo, intanto le altre. */
  /**
   * Le letture a metà restano fra uno sguardo e l'altro (21/12/2026): con il proxy si guarda ogni 10 secondi, e prima ogni sguardo
   * ripartiva da zero; una carta da più pagine, con metà delle risposte occupate, non si finiva mai e la coda restava ferma.
   */
  const ongoing = new Map<string, Reading>();
  const readCards = async (todo: { hash_name: string; warm: boolean }[], listings: ReadonlyMap<string, number>, until: number): Promise<void> => {
    const left: Reading[] = todo.map((c) => {
      const was = ongoing.get(c.hash_name);
      const count = listings.get(c.hash_name) ?? 0;
      if (was && was.warm === c.warm) return Object.assign(was, { listings: Math.max(was.listings, count), paused: false, busy: 0 });
      const fresh: Reading = { hash: c.hash_name, warm: c.warm, listings: count, pages: false, copies: new Map(), rows: new Map(), currency: null, at: 0, skipped: 0, others: 0, busy: 0, next: 0 };
      ongoing.set(c.hash_name, fresh);
      return fresh;
    });
    while (left.length && out.reads < maxReads && !out.blocked) {
      await sleep(gapMs);
      let i = left.findIndex((c) => c.next <= now());
      if (i < 0) {
        i = left.reduce((best, c, n) => (c.next < left[best].next ? n : best), 0);
        if (left[i].next >= until) return;
        await sleep(left[i].next - now());
      }
      if (now() >= until) return;
      if (left[i].warm && warmLeft <= 0) left.splice(i, 1);
      else if (await readOnce(left[i])) {
        // finita (o da rifare da capo): si dimentica; lasciata per gli occupati: si riprende allo sguardo dopo da dove era
        if (!left[i].paused) ongoing.delete(left[i].hash);
        left.splice(i, 1);
      }
    }
  };

  // quelli trovati dal giro normale nell'ultimo minuto
  await deliver();
  for (let look = 0; ; look++) {
    const at = start + look * everyMs;
    if (at >= end) break;
    if (at > now()) await sleep(at - now());
    const rows = watchRows(await ask(watchUrl(source)));
    if (out.blocked) break;
    out.looks += 1;
    if (!rows) continue;
    const until = Math.min(end, at + everyMs);
    const listings = new Map(rows.map((r) => [r[0], r[1]] as const));
    // il database dà una carta da conoscere alla volta: conosciuta quella si chiede la prossima, sullo stesso sguardo
    for (let first = true; ; first = false) {
      const todo = ((await rpc("market_watch_diff", { p_source: source.id, p_rows: rows })) ?? []) as { hash_name: string; warm: boolean }[];
      if (first) out.grown += todo.filter((c) => !c.warm).length;
      const learned = out.learned;
      await readCards(first ? todo : todo.filter((c) => c.warm), listings, until);
      if (out.blocked || out.learned === learned || warmLeft <= 0 || out.reads >= maxReads || now() >= until) break;
    }
    if (out.blocked) break;
  }
  if (out.blocked) await rpc("market_watch_blocked", { p_source: source.id });
  log(`${out.looks} sguardi, ${out.grown} carte cresciute, ${out.reads} letture (${out.busy} occupate, ${out.paged} carte a pagine), ${out.found} annunci nuovi, ${out.learned} carte conosciute${out.blocked ? ", fermato da Steam (429)" : ""}`);
  return out;
}

/** Da Vercel alla funzione market-watch di Supabase, da Francoforte come il giro normale. */
export function watchRunRequest(supabaseUrl: string, publishableKey: string, secret: string): { url: string; init: { method: "POST"; headers: Record<string, string> } } {
  return {
    url: `${supabaseUrl}/functions/v1/market-watch`,
    init: { method: "POST", headers: { apikey: publishableKey, authorization: `Bearer ${publishableKey}`, "x-cron-key": secret, "x-region": "eu-central-1" } },
  };
}
