// Il motore unico del Mercato sul PC (17/12/2026, consulenza sul lettore di Steam). Fino a oggi dal PC partivano due attività
// che non si parlavano: "OriginsMeta Mercato" ogni 10 minuti (prezzi, vendite, gradi: scripts/market-collect.mjs) e
// "OriginsMeta Annunci" ogni minuto (il lettore veloce: src/lib/market/watch.ts). Sullo stesso indirizzo, ognuna con le sue pause,
// insieme superavano il limite di Steam: 429 alle 08:14, 08:19 e 08:31 del 17/12, e con il 429 si fermavano anche i prezzi.
// Qui girano insieme in un processo solo, e ogni richiesta a Steam passa da una porta unica (src/lib/market/gateway.ts):
// un ritmo per tutti, lo sguardo del lettore veloce per primo, pausa automatica e ritmo più basso dopo un 429, stato salvato in un
// file così un riavvio non riparte a tutta velocità durante una pausa.
// Dal 17/12 pomeriggio (Pierluigi: "Sì, regioni Supabase") la porta ha più uscite: il PC e le regioni della funzione steam-relay
// (src/lib/market/relay.ts), ognuna un indirizzo diverso per Steam con il suo ritmo e la sua pausa. All'avvio si chiede a ogni
// regione da quale indirizzo esce e si tiene una regione per indirizzo; se la funzione non risponde resta il solo PC.
// Le regioni sono indirizzi AWS e Steam li frena in blocco (17/12, 429 anche alla prima richiesta): partono spente (--relays all
// per riprovarle). L'uscita che conta è il proxy residenziale (src/lib/market/proxyFetch.ts): con STEAM_PROXY_URL in secret.env
// (indirizzo http del proxy con utente e password, mai nel repository) il motore aggiunge l'uscita "proxy", a rotazione, che fa le ricerche
// (sguardo e prezzi; con STEAM_PROXY_LANES=all anche order book e copie, solo se il proxy esce da un paese in euro o dollari),
// e porta lo sguardo a uno ogni 10 secondi e il giro dei prezzi a uno ogni 3 minuti.
//
// Uso: CRON_SECRET=… node scripts/market-engine.mjs [--minutes 55] [--state <file.json>] [--rate 6] [--max-rate 10]
//        [--relays all|none|<regione,regione>] [--relay-rate 2] [--proxy-rate 8] [--prices-every 10] [--no-watch] [--no-collect] [--force] [--dry-run]
// --relays: le regioni di Supabase da usare come uscite in più (tutte quelle di RELAY_REGIONS se manca). --relay-rate: il loro
//   ritmo di partenza, richieste al minuto ciascuna.
// --minutes: quanto resta acceso (poi esce, e chi lo lancia lo riavvia con il codice aggiornato).
// --prices-every: minuti fra due giri dei prezzi; vendite e gradi seguono i prezzi. Sotto i 3 minuti il segno ▲▼ delle pagine
//   (market_items.price_prev, aggiornato solo se fra due controlli passano più di 2 minuti) cambierebbe significato: non scendere.
// --force: legge anche se Supabase ha appena letto. --dry-run: niente messaggi su Discord e Telegram.
// Un solo motore alla volta: un secondo esce subito (file <state>.lock con il numero del processo).
// Niente process.exit: su Windows, con una richiesta appena chiusa, Node si fermava con un errore interno (UV_HANDLE_CLOSING).
import { readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createGateway, gatewaySummary, STEAM_LANES } from "../src/lib/market/gateway.ts";
import { parseProxyUrl, proxyFetch, proxyLabel } from "../src/lib/market/proxyFetch.ts";
import { distinctExits, RELAY_REGIONS, relayFetch, relayLanes, relayProbe, SEARCH_LANES } from "../src/lib/market/relay.ts";
import { MARKET_SOURCES, readElsewhere } from "../src/lib/market/market.ts";
import { watchMarket } from "../src/lib/market/watch.ts";
import { cardRefsOf, collectMarket } from "./market-collect.mjs";

const FEED_PATH = "/api/cron/market-feed";
const SITE = "https://originsmeta.com";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const stamp = () => new Date().toISOString().slice(11, 19);
const say = (line) => process.stdout.write(`${stamp()} ${line}\n`);

function arg(args, name, fallback) {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : fallback;
}

/** true se il processo `pid` è vivo. */
function alive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error?.code === "EPERM";
  }
}

function readJson(file) {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return null;
  }
}

/** L'indirizzo IPv4 con cui il PC esce (Steam non ha IPv6), senza toccare Steam; null se non si sa. */
async function pcIp(fetch) {
  try {
    const text = await (await fetch("https://1.1.1.1/cdn-cgi/trace", { signal: AbortSignal.timeout(10_000) })).text();
    return /^ip=(.+)$/m.exec(text)?.[1] ?? null;
  } catch {
    return null;
  }
}

/** Scrive in un file accanto e poi lo rinomina: un'interruzione a metà non lascia un file rotto. */
function writeJson(file, value) {
  const tmp = `${file}.tmp`;
  writeFileSync(tmp, JSON.stringify(value));
  renameSync(tmp, file);
}

async function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const args = process.argv.slice(2);
  const secret = (process.env.CRON_SECRET ?? "").trim();
  if (secret.length < 32) {
    console.error("Manca CRON_SECRET (almeno 32 caratteri): lo stesso di Vercel.");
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

  const minutes = Number(arg(args, "--minutes", "55"));
  const pricesEvery = Math.max(3, Number(arg(args, "--prices-every", process.env.STEAM_PROXY_URL ? "3" : "10"))) * 60_000;
  const stateFile = path.resolve(arg(args, "--state", path.join(root, ".market-engine-state.json")));
  const lockFile = `${stateFile}.lock`;
  const dry = args.includes("--dry-run");
  const force = args.includes("--force");
  const watchOn = !args.includes("--no-watch");
  const collectOn = !args.includes("--no-collect");

  // un solo motore alla volta sullo stesso indirizzo: due raddoppierebbero le richieste
  const other = Number(readJson(lockFile)?.pid);
  if (other !== process.pid && alive(other)) {
    say(`motore già acceso (processo ${other}): esco`);
    return;
  }
  writeJson(lockFile, { pid: process.pid, at: new Date().toISOString() });

  const nativeFetch = globalThis.fetch.bind(globalThis);
  const saved = readJson(stateFile);

  // le uscite: il PC e una regione per indirizzo, mai quello del PC
  const relayArg = arg(args, "--relays", "none");
  const wanted = relayArg === "none" ? [] : relayArg === "all" ? RELAY_REGIONS.map((r) => r.region) : relayArg.split(",").map((r) => r.trim()).filter(Boolean);
  const relayCfg = { supabaseUrl, publishableKey: supabaseKey, secret, fetch: nativeFetch };
  const [myIp, ...probes] = await Promise.all([pcIp(nativeFetch), ...wanted.map((r) => relayProbe(relayCfg, r))]);
  const relays = distinctExits(probes, myIp);
  const relayRate = Number(arg(args, "--relay-rate", "2"));
  const proxy = parseProxyUrl(process.env.STEAM_PROXY_URL);
  if (process.env.STEAM_PROXY_URL && !proxy) say("STEAM_PROXY_URL scritto male (serve http, utente, password, host e porta): proxy spento");
  const proxyRate = Number(arg(args, "--proxy-rate", process.env.STEAM_PROXY_RATE || "8"));
  const exits = [
    // con il proxy su tutte le corsie (fissato in un paese in dollari) le pagine da 20 del lettore le fa solo lui: dal PC
    // arrivano in euro, e le pagine di una carta devono essere tutte nella stessa valuta
    { id: "pc", fetch: nativeFetch, ...(proxy && process.env.STEAM_PROXY_LANES === "all" ? { lanes: STEAM_LANES.filter((l) => l !== "read") } : {}) },
    ...(proxy ? [{ id: "proxy", fetch: proxyFetch(proxy), ratePerMin: proxyRate, rotating: true, lanes: process.env.STEAM_PROXY_LANES === "all" ? undefined : SEARCH_LANES }] : []),
    ...relays.map((r) => ({ id: r.region, fetch: relayFetch(relayCfg, r.region), ratePerMin: relayRate, lanes: relayLanes(r.region) })),
  ];
  if (proxy) say(`uscita proxy: ${proxyLabel(proxy)}, ${proxyRate} richieste al minuto`);
  if (wanted.length) say(`uscite: pc + ${relays.length} regioni su ${wanted.length} (${relays.map((r) => r.region).join(", ") || "la funzione steam-relay non risponde"})`);

  const gateway = createGateway({
    exits,
    fetch: nativeFetch,
    now: Date.now,
    sleep,
    ratePerMin: Number(arg(args, "--rate", "6")),
    maxRatePerMin: Number(arg(args, "--max-rate", "10")),
    state: saved,
    onState: (s) => {
      try {
        writeJson(stateFile, s);
      } catch (error) {
        say(`stato non salvato: ${error instanceof Error ? error.message : error}`);
      }
    },
    log: say,
  });
  // il giro dei prezzi usa il fetch globale: le sue richieste a Steam passano dalla porta, con la priorità più bassa
  globalThis.fetch = gateway.fetcher("bulk");

  const end = Date.now() + minutes * 60_000;
  let stopping = false;
  const stop = () => {
    stopping = true;
  };
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
  const going = () => !stopping && Date.now() < end;
  const ratePerMin = Object.values(gateway.state().exits).reduce((n, e) => n + e.rate, 0);
  say(`motore acceso per ${minutes} minuti, ${exits.length} uscite verso Steam, ${Math.round(ratePerMin * 10) / 10} richieste al minuto in tutto${gateway.paused() ? " (tutte in pausa)" : ""}`);

  const headers = { apikey: supabaseKey, authorization: `Bearer ${supabaseKey}`, "content-type": "application/json" };
  const rpc = async (name, body) => {
    const res = await nativeFetch(`${supabaseUrl}/rest/v1/rpc/${name}`, { method: "POST", headers, body: JSON.stringify({ p_key: secret, ...body }), signal: AbortSignal.timeout(15_000) });
    const text = await res.text();
    if (!res.ok) throw new Error(`${name}: ${res.status} ${text.slice(0, 200)}`);
    return text ? JSON.parse(text) : null;
  };
  const known = async (hash) => {
    const res = await nativeFetch(`${supabaseUrl}/rest/v1/market_grades?select=offers&source=eq.origins&hash_name=eq.${encodeURIComponent(hash)}`, { headers, signal: AbortSignal.timeout(15_000) });
    if (!res.ok) throw new Error(`market_grades: ${res.status}`);
    return (await res.json())[0]?.offers ?? null;
  };
  const deliver = async () => {
    if (dry) return;
    try {
      const res = await nativeFetch(`${SITE}${FEED_PATH}`, { headers: { authorization: `Bearer ${secret}` }, signal: AbortSignal.timeout(20_000) });
      if (!res.ok) say(`invio degli annunci: ${res.status}`);
      await res.body?.cancel();
    } catch (error) {
      say(`invio degli annunci: ${error instanceof Error ? error.message : error}`);
    }
  };

  // il 429 di un'uscita non deve fermare il lettore finché ne resta una libera per lo sguardo (17/12: Steam frena gli indirizzi
  // dei datacenter anche alla prima richiesta, e il 429 di tre regioni metteva in pausa il lettore nel database, PC compreso).
  // Una lettura di copie diventa "occupato" (la carta si riprova dopo), uno sguardo una risposta vuota (si guarda al giro dopo).
  const watchGate = gateway.fetcher("watch");
  const watchFetch = async (url, init) => {
    const res = await watchGate(url, init);
    // con il proxy un 429 non arriva mai al lettore: nel database allungherebbe la pausa fino a un'ora (21/12, lettore fermo
    // dalle 17:58); la porta si ferma da sola e lo sguardo dopo riprova
    if (res.status !== 429 || (gateway.paused("look") && !proxy)) return res;
    if (String(url).includes("q=Search&")) return new Response("", { status: 503, statusText: "exits busy" });
    return Response.json({ data: { eResult: 10, listings: [] } });
  };

  /** Il lettore veloce, un minuto alla volta: il database dice se si può partire (pausa dopo un 429, un altro lettore acceso). */
  async function watchLoop() {
    while (going()) {
      const t0 = Date.now();
      try {
        if (gateway.paused("look")) say("lettore veloce: Steam in pausa");
        else if ((await rpc("market_watch_start", { p_source: "origins" })) !== true) say("lettore veloce: in pausa o già acceso altrove");
        else {
          await watchMarket({
            source: MARKET_SOURCES.origins,
            fetch: watchFetch,
            rpc,
            known,
            deliver,
            sleep,
            now: Date.now,
            log: (line) => say(`annunci: ${line}`),
            // il ritmo lo tiene la porta: qui nessuna pausa in più, e un tetto alle letture del minuto che cresce con le uscite
            gapMs: 0,
            maxReads: Math.min(24, 8 * gateway.exitsFor("copies")),
            everyMs: proxy ? 10_000 : undefined,
          });
        }
      } catch (error) {
        say(`lettore veloce: ${error instanceof Error ? error.message : error}`);
      }
      const next = t0 + 60_000;
      while (going() && Date.now() < next) await sleep(Math.min(1_000, next - Date.now()));
    }
  }

  /** Prezzi, poi vendite e gradi, come market-collect.mjs, con le richieste a Steam in coda dietro al lettore veloce. */
  async function collectLoop() {
    const cardRefs = cardRefsOf(JSON.parse(readFileSync(path.join(root, "src/lib/data/woo-cards.json"), "utf8")));
    while (going()) {
      const t0 = Date.now();
      // vendite e gradi durano qualche minuto: si parte solo se c'è il tempo di finirli
      if (end - t0 < 6 * 60_000) break;
      try {
        let at = null;
        if (!force) {
          const res = await nativeFetch(`${supabaseUrl}/rest/v1/market_sources?select=last_page_at&id=eq.origins`, { headers, signal: AbortSignal.timeout(15_000) });
          at = res.ok ? ((await res.json())?.[0]?.last_page_at ?? null) : null;
        }
        if (gateway.paused("prices")) say("prezzi: Steam in pausa, salto il giro");
        else if (readElsewhere(at, Date.now())) say(`prezzi: Supabase ha letto alle ${String(at).slice(11, 16)} UTC, salto il giro`);
        else {
          const r = await collectMarket({ secret, supabaseUrl, supabaseKey, cardRefs, budgetMs: 5 * 60_000, sources: ["origins"] });
          say(`prezzi: ${r.originsPages} pagine${r.rateLimited ? ", fermato da Steam (429)" : ""}${r.failed ? ", con errori" : ""}`);
        }
      } catch (error) {
        say(`prezzi: ${error instanceof Error ? error.message : error}`);
      }
      say(gatewaySummary(gateway));
      const next = t0 + pricesEvery;
      while (going() && Date.now() < next) await sleep(Math.min(1_000, next - Date.now()));
    }
  }

  // il giro dei prezzi scrive sulla console con console.log/warn: si tiene, con l'ora davanti
  const plain = { log: console.log, warn: console.warn, error: console.error };
  for (const k of ["log", "warn", "error"]) console[k] = (...a) => plain[k](`${stamp()}`, ...a);

  await Promise.all([watchOn ? watchLoop() : null, collectOn ? collectLoop() : null]);
  Object.assign(console, plain);
  say(`motore spento. ${gatewaySummary(gateway)}`);
  if (Number(readJson(lockFile)?.pid) === process.pid) rmSync(lockFile, { force: true });
  process.off("SIGINT", stop);
  process.off("SIGTERM", stop);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
