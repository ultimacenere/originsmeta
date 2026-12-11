/**
 * I dettagli delle partite dal registro della 0.9 sul PC (2.1.0, 11/12/2026; src/lib/tracker/details.ts): `details.jsonl`
 * nella cartella dei dati dell'app, una riga per partita, accanto allo storico. Li manda al sito sync.ts.
 *
 * `backfill` recupera le partite già giocate: rilegge i registri che il gioco ha lasciato in `MatchLog` (sola lettura) e
 * li abbina alle partite dello storico per ora di fine ed esito. Una partita che lo storico non ha resta fuori: i
 * dettagli non aggiungono mai partite.
 */
import fs from "node:fs";
import path from "node:path";
import { detailsFromLog, detailsOk, type MatchDetails } from "../../../src/lib/tracker/details";
import { matchLogQueue, readMatchLog, splitLines, type MatchLogState } from "../../../src/lib/tracker/matchlog";
import type { TrackedMatch } from "../../../src/lib/tracker/match";

const FILE = "details.jsonl";
const LOG_RE = /^[\w.-]+\.jsonl$/;
/** Registri riletti al massimo a ogni avvio, dal più recente, e il peso massimo di uno. */
const MAX_LOGS = 500;
const MAX_LOG_BYTES = 4 * 1024 * 1024;
/** Distanza massima fra la fine nel registro e quella nello storico (lo scanner la segna qualche secondo dopo). */
const SAME_MS = 60_000;

export class DetailStore {
  readonly dir: string;
  private byId = new Map<string, MatchDetails>();

  constructor(dir: string) {
    this.dir = dir;
  }

  load(): void {
    let text = "";
    try {
      text = fs.readFileSync(path.join(this.dir, FILE), "utf8");
    } catch {
      return; // prima volta
    }
    for (const line of text.split(/\r?\n/)) {
      if (!line.trim()) continue;
      try {
        const d = JSON.parse(line) as unknown;
        if (detailsOk(d)) this.byId.set(d.id, d);
      } catch {
        // riga rotta: si salta
      }
    }
  }

  get list(): MatchDetails[] {
    return [...this.byId.values()];
  }

  has(id: string): boolean {
    return this.byId.has(id);
  }

  add(d: MatchDetails | null): boolean {
    if (!d || !detailsOk(d) || this.byId.has(d.id)) return false;
    fs.mkdirSync(this.dir, { recursive: true });
    fs.appendFileSync(path.join(this.dir, FILE), JSON.stringify(d) + "\n");
    this.byId.set(d.id, d);
    return true;
  }
}

/** La partita dello storico che è quella del registro: stesso esito, fine alla stessa ora. */
export function matchOfLog(s: MatchLogState, matches: readonly TrackedMatch[]): TrackedMatch | null {
  const end = s.end?.utc ? Date.parse(s.end.utc) : NaN;
  if (!Number.isFinite(end) || !matchLogQueue(s.queue)) return null;
  const result = s.end?.outcome === "Win" ? "W" : s.end?.outcome === "Loss" ? "L" : null;
  if (!result) return null;
  let best: { m: TrackedMatch; d: number } | null = null;
  for (const m of matches) {
    if (m.result !== result || !m.endedAt) continue;
    const d = Math.abs(Date.parse(m.endedAt) - end);
    if (d <= SAME_MS && (!best || d < best.d)) best = { m, d };
  }
  return best?.m ?? null;
}

/** Legge i registri rimasti sul PC e aggiunge i dettagli che mancano. Restituisce quanti. */
export function backfill(dataDirs: readonly string[], matches: readonly TrackedMatch[], store: DetailStore): number {
  const logs = dataDirs
    .flatMap((d) => {
      const dir = path.join(d, "MatchLog");
      try {
        return fs.readdirSync(dir).filter((f) => LOG_RE.test(f)).map((f) => path.join(dir, f));
      } catch {
        return [];
      }
    })
    .sort((a, b) => path.basename(b).localeCompare(path.basename(a)))
    .slice(0, MAX_LOGS);
  let added = 0;
  for (const file of logs) {
    try {
      if (fs.statSync(file).size > MAX_LOG_BYTES) continue;
      const s = readMatchLog(splitLines("", fs.readFileSync(file, "utf8")).events);
      const m = matchOfLog(s, matches);
      if (m && !store.has(m.id) && store.add(detailsFromLog(s, m.id))) added++;
    } catch {
      // file sparito o illeggibile: si salta
    }
  }
  return added;
}
