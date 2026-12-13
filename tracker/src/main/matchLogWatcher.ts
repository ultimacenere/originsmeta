/**
 * Il registro della partita della v0.9 sul PC (Tracker V2.0, 17/11/2026; lettore puro in src/lib/tracker/matchlog.ts).
 *
 * Ogni `POLL_MS` legge `MatchLog\latest.json` nelle cartelle dei dati del gioco (il gioco completo e il playtest): il
 * nome del file della partita corrente. Se cambia si riparte da capo; se no si leggono solo i byte nuovi del .jsonl
 * (aperto in sola lettura, mai bloccato: il gioco lo tiene aperto in scrittura). Ogni riga aggiorna lo stato.
 *
 * Eventi:
 * - "state" (MatchLogState): lo stato è cambiato (per il Deck tracker dal vivo);
 * - "ended" (MatchLogState): la partita è finita. Si aspetta la riga `result` (VP e rank) fino a `RESULT_WAIT_MS`, poi
 *   si manda lo stesso: la guida dice che una partita senza schermata dei risultati ha solo `end`. Una volta per file.
 *
 * Il nome del file viene da latest.json, ma si accetta solo un nome semplice che finisce in .jsonl, nella cartella
 * MatchLog (niente percorsi). Nessun nome, codice dell'avversario o altro esce da qui: lo stato non li contiene.
 */
import { EventEmitter } from "node:events";
import fs from "node:fs";
import path from "node:path";
import { applyEvent, emptyLogState, splitLines, type MatchLogState } from "../../../src/lib/tracker/matchlog";

export const POLL_MS = 1000;
export const RESULT_WAIT_MS = 8000;
const FILE_RE = /^[\w.-]+\.jsonl$/;
const MAX_READ = 1024 * 1024;

type Current = { dir: string; file: string; offset: number; carry: string; state: MatchLogState; endedAt: number | null; sent: boolean };

export class MatchLogWatcher extends EventEmitter {
  private timer: ReturnType<typeof setInterval> | null = null;
  private cur: Current | null = null;
  /** I file già mandati come partite finite (in questa sessione dell'app; dopo un riavvio li scarta lo storico). */
  private done = new Set<string>();
  /** Ultima volta che un registro è cambiato (ms): l'app sa che il gioco scrive i file. */
  lastWrite = 0;

  private readonly dataDirs: string[];
  private readonly now: () => number;

  constructor(dataDirs: string[], now: () => number = Date.now) {
    super();
    this.dataDirs = dataDirs;
    this.now = now;
  }

  start() {
    if (this.timer) return;
    this.tick();
    this.timer = setInterval(() => this.tick(), POLL_MS);
  }

  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  get state(): MatchLogState | null {
    return this.cur?.state ?? null;
  }

  /** Il registro della partita in corso, se c'è e il gioco l'ha scritto da poco. */
  inMatch(maxIdleMs = 15 * 60_000): boolean {
    return Boolean(this.cur && !this.cur.state.end && this.now() - this.lastWrite < maxIdleMs);
  }

  /** Il file indicato da latest.json più recente fra le cartelle del gioco. */
  private latest(): { dir: string; file: string; mtime: number } | null {
    let best: { dir: string; file: string; mtime: number } | null = null;
    for (const d of this.dataDirs) {
      const dir = path.join(d, "MatchLog");
      try {
        const st = fs.statSync(path.join(dir, "latest.json"));
        const raw = JSON.parse(fs.readFileSync(path.join(dir, "latest.json"), "utf8")) as { file?: unknown };
        const file = typeof raw.file === "string" && FILE_RE.test(raw.file) ? raw.file : null;
        if (file && (!best || st.mtimeMs > best.mtime)) best = { dir, file, mtime: st.mtimeMs };
      } catch {
        // niente latest.json, o scritto a metà: si riprova al giro dopo
      }
    }
    return best;
  }

  tick() {
    const l = this.latest();
    if (!l) return;
    if (!this.cur || this.cur.dir !== l.dir || this.cur.file !== l.file) {
      this.cur = { dir: l.dir, file: l.file, offset: 0, carry: "", state: emptyLogState(), endedAt: null, sent: false };
    }
    const c = this.cur;
    const first = c.offset === 0;
    let chunk = "";
    try {
      const fd = fs.openSync(path.join(c.dir, c.file), "r");
      try {
        const size = fs.fstatSync(fd).size;
        if (size < c.offset) {
          // file più corto di prima: riscritto, si riparte
          c.offset = 0;
          c.carry = "";
          c.state = emptyLogState();
        }
        const len = Math.min(size - c.offset, MAX_READ);
        if (len > 0) {
          const buf = Buffer.alloc(len);
          fs.readSync(fd, buf, 0, len, c.offset);
          // si legge solo fino all'ultimo a capo intero dei byte letti: niente caratteri UTF-8 tagliati a metà
          const cut = buf.lastIndexOf(0x0a);
          const take = cut < 0 ? 0 : cut + 1;
          chunk = buf.subarray(0, take).toString("utf8");
          c.offset += take;
        }
      } finally {
        fs.closeSync(fd);
      }
    } catch {
      return; // file sparito o lettura rifiutata un istante: al giro dopo
    }
    if (chunk) {
      const { events, carry } = splitLines(c.carry, chunk);
      c.carry = carry;
      if (events.length) {
        for (const e of events) c.state = applyEvent(c.state, e);
        // un registro trovato già scritto vale dall'ora del suo ultimo evento: una partita interrotta ieri (gioco chiuso
        // a metà, niente riga `end`) non è "in corso" quando si apre l'app (13/12/2026)
        const at = first ? Date.parse(String((events[events.length - 1] as { utc?: unknown }).utc)) : NaN;
        this.lastWrite = Number.isFinite(at) ? Math.min(at, this.now()) : this.now();
        this.emit("state", c.state);
      }
    }
    if (c.state.end && c.endedAt === null) c.endedAt = this.now();
    if (c.state.end && !c.sent && !this.done.has(c.file) && (c.state.result || this.now() - (c.endedAt ?? 0) >= RESULT_WAIT_MS)) {
      c.sent = true;
      this.done.add(c.file);
      this.emit("ended", c.state);
    }
  }
}
