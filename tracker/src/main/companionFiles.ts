/**
 * I file per i programmi di supporto di Origins TCG (Tracker V2.0, 17/11/2026; guide di Koin "Match Log" e "Stream
 * Overlay Feed", schema 1, dalla v0.9 del gioco): il registro della partita (`MatchLog\*.jsonl`) e lo stato dello
 * schermo per l'overlay (`StreamOverlay\state.json`) si accendono con `CompanionFiles.ini` nella cartella dei dati del
 * gioco. Il gioco non crea, non cambia e non cancella quel file; un programma può crearlo per il suo utente.
 *
 * Qui solo funzioni pure, con i test in companionFiles.test.ts:
 * - `withCompanion`: il testo del file con `enabled = true` (o false) nelle sezioni [MatchLog] e [StreamOverlay], senza
 *   toccare commenti, altre sezioni o altre chiavi. Il gioco accende solo con `true` (maiuscole libere).
 * - `companionStatus`: lo stato dalle righe che il gioco scrive in Player.log all'inizio di ogni partita
 *   ("[MatchLogRecorder] Match log on: …"). Nessuna riga = gioco che non scrive i file (0.8) o funzione spenta da Koin.
 *
 * Il file si legge e si scrive dal processo principale (main.ts), solo con l'interruttore dell'app acceso.
 */
import fs from "node:fs";
import path from "node:path";

export const COMPANION_FILE = "CompanionFiles.ini";
export const COMPANION_SECTIONS = ["MatchLog", "StreamOverlay"] as const;
export type CompanionSection = (typeof COMPANION_SECTIONS)[number];

const HEADER = "; Origins TCG companion files";
const sectionRe = /^\s*\[([^\]]+)\]\s*$/;
const enabledRe = /^(\s*)enabled\s*=.*$/i;

/** Il testo di CompanionFiles.ini con `enabled` messo a `on` nelle sezioni chieste; il resto resta com'è. */
export function withCompanion(text: string | null, on: boolean, sections: readonly CompanionSection[] = COMPANION_SECTIONS): string {
  const eol = text && text.includes("\r\n") ? "\r\n" : "\n";
  const lines = text ? text.replace(/\r\n/g, "\n").split("\n") : [HEADER];
  if (lines.length && lines[lines.length - 1] === "") lines.pop();
  const value = `enabled = ${on ? "true" : "false"}`;
  for (const name of sections) {
    const start = lines.findIndex((l) => sectionRe.exec(l)?.[1].trim().toLowerCase() === name.toLowerCase());
    if (start < 0) {
      if (lines.length && lines[lines.length - 1].trim() !== "") lines.push("");
      lines.push(`[${name}]`, value);
      continue;
    }
    let end = start + 1;
    while (end < lines.length && !sectionRe.test(lines[end])) end++;
    const at = lines.slice(start + 1, end).findIndex((l) => enabledRe.test(l));
    if (at >= 0) lines[start + 1 + at] = lines[start + 1 + at].replace(enabledRe, `$1${value}`);
    else lines.splice(start + 1, 0, value);
  }
  return lines.join(eol) + eol;
}

/** Una sezione è accesa per il gioco? Solo `enabled = true`, come lo legge il gioco (guida di Koin). */
export function companionOn(text: string | null, name: CompanionSection): boolean {
  if (!text) return false;
  let inside = false;
  let on = false;
  for (const line of text.replace(/\r\n/g, "\n").split("\n")) {
    const s = sectionRe.exec(line);
    if (s) {
      inside = s[1].trim().toLowerCase() === name.toLowerCase();
      continue;
    }
    const m = inside ? /^\s*enabled\s*=\s*(.*?)\s*$/i.exec(line) : null;
    if (m) on = m[1].toLowerCase() === "true";
  }
  return on;
}

export type CompanionState = "on" | "off" | null;

/**
 * Lo stato dei due file secondo il gioco, dall'ultima riga che ne parla in Player.log: "on", "off" o null (nessuna
 * riga: il gioco non li scrive, come la 0.8, oppure Koin li ha spenti).
 */
export function companionStatus(playerLog: string): { matchLog: CompanionState; streamOverlay: CompanionState } {
  const last = (tag: string, what: string): CompanionState => {
    const re = new RegExp(`\\[${tag}\\] ${what} (on|off)\\b`, "gi");
    let found: CompanionState = null;
    for (const m of playerLog.matchAll(re)) found = m[1].toLowerCase() === "on" ? "on" : "off";
    return found;
  };
  return { matchLog: last("MatchLogRecorder", "Match log"), streamOverlay: last("StreamOverlayFeed", "Stream overlay feed") };
}

/**
 * Riserva quando Player.log tace (09/12/2026): la build 402 della 0.9 scrive registro e stato senza la riga
 * "[MatchLogRecorder] Match log on" in Player.log (partita vera di Pierluigi delle 8:26, Player.log della stessa sessione
 * senza la riga). Un file scritto dopo la fine della sessione precedente del gioco (l'ora di Player-prev.log, che il
 * gioco crea rinominando il Player.log vecchio all'avvio) è stato scritto in questa sessione: quindi è acceso. Senza
 * Player-prev.log (primo avvio) basta che il file ci sia. Tempi in millisecondi, null = file assente.
 */
export function companionFromFiles(t: { prevLog: number | null; matchLog: number | null; streamState: number | null }): {
  matchLog: CompanionState;
  streamOverlay: CompanionState;
} {
  const on = (at: number | null): CompanionState => (at !== null && (t.prevLog === null || at > t.prevLog) ? "on" : null);
  return { matchLog: on(t.matchLog), streamOverlay: on(t.streamState) };
}

/** Lo stato dei due file: le righe di Player.log se ci sono, altrimenti la riserva dalle ore dei file. */
export function companionStatusIn(dir: string): { matchLog: CompanionState; streamOverlay: CompanionState } {
  const st = companionStatus(readPlayerLogTail(dir));
  if (st.matchLog || st.streamOverlay) return st;
  const at = (...p: string[]) => {
    try {
      return fs.statSync(path.join(dir, ...p)).mtimeMs;
    } catch {
      return null;
    }
  };
  return companionFromFiles({ prevLog: at("Player-prev.log"), matchLog: at("MatchLog", "latest.json"), streamState: at("StreamOverlay", "state.json") });
}

/* ---------- file system (processo principale) ---------- */

/**
 * Le cartelle dei dati del gioco: il gioco completo e il playtest (paths.ts), la prima che esiste per prima. Per le prove
 * e la demo (scripts/demo-match.mjs): ORIGINSMETA_TRACKER_GAMEDATA (cartelle separate da `;`), così l'app non scrive
 * CompanionFiles.ini nella cartella vera del gioco.
 */
export function gameDataDirs(home: string, products: readonly string[], env: Record<string, string | undefined> = process.env): string[] {
  const fake = env.ORIGINSMETA_TRACKER_GAMEDATA?.split(path.delimiter).filter(Boolean);
  if (fake?.length) return fake;
  return products.map((p) => path.join(home, "AppData", "LocalLow", "Koin Games", p));
}

/** Accende o spegne le due sezioni nel CompanionFiles.ini della cartella; false se la cartella non c'è o non si scrive. */
export function writeCompanion(dir: string, on: boolean): boolean {
  if (!fs.existsSync(dir)) return false;
  const file = path.join(dir, COMPANION_FILE);
  let current: string | null = null;
  try {
    current = fs.readFileSync(file, "utf8");
  } catch {
    current = null;
  }
  // spento e senza file: niente da scrivere
  if (!on && current === null) return true;
  const next = withCompanion(current, on);
  if (next === current) return true;
  try {
    fs.writeFileSync(file, next, "utf8");
    return true;
  } catch {
    return false;
  }
}

/** L'ultima parte di Player.log (il gioco lo riscrive a ogni avvio): bastano le righe dell'inizio dell'ultima partita. */
export function readPlayerLogTail(dir: string, maxBytes = 512 * 1024): string {
  const file = path.join(dir, "Player.log");
  try {
    const fd = fs.openSync(file, "r");
    try {
      const size = fs.fstatSync(fd).size;
      const len = Math.min(size, maxBytes);
      const buf = Buffer.alloc(len);
      fs.readSync(fd, buf, 0, len, size - len);
      return buf.toString("utf8");
    } finally {
      fs.closeSync(fd);
    }
  } catch {
    return "";
  }
}
