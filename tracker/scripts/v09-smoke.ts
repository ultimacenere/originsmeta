/**
 * Prova del Tracker 2.0 con il gioco vero (03/12/2026): legge la cartella dei dati di Origins TCG con lo stesso codice
 * dell'app (companionFiles.ts, matchlog.ts, streamState.ts) e dice se la versione 0.9 scrive quello che serve.
 *
 *   node --import ./scripts/ts-hooks.mjs scripts/v09-smoke.ts            solo lettura, rapporto
 *   node --import ./scripts/ts-hooks.mjs scripts/v09-smoke.ts --write    prima accende CompanionFiles.ini (come l'app)
 *   ... --json <file>                                                    scrive anche il rapporto in JSON
 *
 * Uscita 0 se tutto torna: gioco 0.9 o più, registro e stato accesi in Player.log, l'ultima partita del registro letta
 * fino alla fine (esito, mazzo da 13 carte, giocate dei due lati), state.json con la forma della guida. Uscita 1 con
 * l'elenco di quello che manca. Non manda niente al sito, non stampa nomi né codici di giocatori.
 * Usata dalla procedura di rilascio di docs/tracker.md ("Rilascio del Tracker 2.0 in autonomia").
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { companionStatus, companionStatusIn, gameDataDirs, readPlayerLogTail, writeCompanion } from "../src/main/companionFiles";
import { PRODUCTS } from "../src/main/paths";
import { matchLogQueue, readMatchLog, splitLines, trackedFromLog } from "../../src/lib/tracker/matchlog";
import { readStreamDoc } from "../../src/lib/tracker/streamState";

const args = process.argv.slice(2);
const jsonOut = args.includes("--json") ? args[args.indexOf("--json") + 1] : null;
const GAME_DIR = process.env.ORIGINS_GAME_DIR ?? "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Origins TCG";

/** La versione del gioco installato (bundleVersion in globalgamemanagers, l'unica stringa x.y.z del file). */
export function gameVersion(dir = GAME_DIR): string | null {
  try {
    const s = fs.readFileSync(path.join(dir, "OriginsTCG_Data", "globalgamemanagers")).toString("latin1");
    const all = [...new Set([...s.matchAll(/(?<![0-9.])\d+\.\d+\.\d+(?![0-9.])/g)].map((m) => m[0]))];
    return all.find((v) => v.startsWith("0.") || v.startsWith("1.")) ?? null;
  } catch {
    return null;
  }
}
const atLeast09 = (v: string | null) => {
  if (!v) return false;
  const [a, b] = v.split(".").map(Number);
  return a > 0 || b >= 9;
};

const problems: string[] = [];
const report: Record<string, unknown> = {};
const version = gameVersion();
report.gameVersion = version;
if (!atLeast09(version)) problems.push(`gioco alla versione ${version ?? "sconosciuta"}, non 0.9`);

const dir = gameDataDirs(os.homedir(), PRODUCTS).find((d) => fs.existsSync(d));
if (!dir) {
  problems.push("cartella dei dati del gioco non trovata");
} else {
  if (args.includes("--write")) report.companionWritten = writeCompanion(dir, true);
  report.companionFile = fs.existsSync(path.join(dir, "CompanionFiles.ini"));
  // Player.log della build 402 non ha più le righe "Match log on": l'app ripiega sulle ore dei file (companionStatusIn)
  report.playerLog = companionStatus(readPlayerLogTail(dir));
  const status = companionStatusIn(dir);
  report.companionStatus = status;
  if (status.matchLog !== "on") problems.push(`registro della partita: ${status.matchLog ?? "né righe in Player.log né file scritti in questa sessione"}`);
  if (status.streamOverlay !== "on") problems.push(`stato per l'overlay: ${status.streamOverlay ?? "né righe in Player.log né file scritti in questa sessione"}`);

  // l'ultima partita del registro
  const logDir = path.join(dir, "MatchLog");
  let file: string | null = null;
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(logDir, "latest.json"), "utf8")) as { file?: unknown };
    if (typeof raw.file === "string" && /^[\w.-]+\.jsonl$/.test(raw.file)) file = path.join(logDir, raw.file);
  } catch {
    file = null;
  }
  if (!file || !fs.existsSync(file)) {
    problems.push("nessuna partita nel registro (MatchLog/latest.json)");
  } else {
    const { events } = splitLines("", fs.readFileSync(file, "utf8") + "\n");
    const s = readMatchLog(events);
    const mine = s.plays.filter((p) => p.me).length;
    const theirs = s.plays.length - mine;
    const summary = {
      events: events.length,
      version: s.version,
      queue: s.queue,
      registeredAs: matchLogQueue(s.queue),
      deckCards: s.deck?.cards.length ?? 0,
      rounds: s.round,
      plays: { mine, theirs },
      oppLegendary: Boolean(s.oppLegendary),
      locations: s.locations.filter(Boolean).map((l) => ({ key: l!.key, named: Boolean(l!.name), text: Boolean(l!.text) })),
      towers: s.towers,
      graveyard: s.graveyard.map((g) => g.length),
      end: s.end ? { outcome: s.end.outcome, reason: s.end.reason, round: s.end.round } : null,
    };
    report.lastMatch = summary;
    if (!s.end) problems.push("l'ultima partita del registro non ha la fine");
    if (summary.deckCards !== 13) problems.push(`mazzo dal registro: ${summary.deckCards} carte invece di 13`);
    if (mine === 0) problems.push("nessuna mia giocata letta dal registro");
    if (theirs === 0) problems.push("nessuna giocata dell'avversario letta dal registro");
    // la Leggendaria avversaria si conosce solo se l'avversario la gioca: una partita finita prima (resa) non la ha
    const oppPlayedLegendary = events.some((e) => (e.t === "place" || e.t === "reveal") && e.seat !== 0 && /_MC(_|$)/.test(String((e.card as { key?: unknown } | undefined)?.key ?? "")));
    if (oppPlayedLegendary && !s.oppLegendary) problems.push("Leggendaria dell'avversario giocata ma non letta");
    const tracked = await trackedFromLog(s, "smoke-test");
    report.trackedForSite = tracked ? { result: tracked.result, queue: tracked.queue, turns: tracked.turns, plays: tracked.plays?.length ?? 0 } : null;
    // allenamento, boss, tutorial e amichevoli non si registrano: lì null è giusto
    if (summary.registeredAs !== null && !tracked) problems.push("partita di una coda registrata ma trackedFromLog dà null");
  }

  // lo stato per l'overlay e l'estensione Twitch
  const stateFile = path.join(dir, "StreamOverlay", "state.json");
  if (!fs.existsSync(stateFile)) {
    problems.push("StreamOverlay/state.json non c'è");
  } else {
    try {
      const doc = readStreamDoc(JSON.parse(fs.readFileSync(stateFile, "utf8")));
      report.streamState = doc ? { hidden: doc.hidden, match: Boolean(doc.match), zones: doc.zones.length, locs: doc.locs.length, aspect: doc.aspect } : null;
      if (!doc) problems.push("state.json non ha la forma attesa");
    } catch {
      problems.push("state.json non si legge (JSON a metà?)");
    }
  }
}

report.problems = problems;
report.ok = problems.length === 0;
console.log(JSON.stringify(report, null, 2));
if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(report, null, 2));
process.exit(problems.length ? 1 : 0);
