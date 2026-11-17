/**
 * Lo stato dello schermo della v0.9 sul PC (Tracker V2.0, 17/11/2026; lettore puro in src/lib/tracker/streamState.ts):
 * `StreamOverlay\state.json` nelle cartelle dei dati del gioco, letto ogni `POLL_MS` (la guida di Koin: "about once a
 * second"). Il gioco lo sostituisce intero, quindi si legge tutto; una lettura rifiutata un istante (lo scambio dei file
 * su Windows) non è un errore: si riprova al giro dopo. Un documento è nuovo quando cambiano `seq` o `utc`.
 */
import fs from "node:fs";
import path from "node:path";
import { liveZones, readStreamDoc, type StreamDoc } from "../../../src/lib/tracker/streamState";

export const POLL_MS = 1000;

export class StreamStateWatcher {
  private timer: ReturnType<typeof setInterval> | null = null;
  private doc: StreamDoc | null = null;
  private changedAt = 0;
  private readonly dataDirs: string[];
  private readonly now: () => number;
  private readonly onChange: () => void;

  constructor(dataDirs: string[], onChange: () => void = () => {}, now: () => number = Date.now) {
    this.dataDirs = dataDirs;
    this.onChange = onChange;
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

  tick() {
    let best: { file: string; mtime: number } | null = null;
    for (const d of this.dataDirs) {
      const file = path.join(d, "StreamOverlay", "state.json");
      try {
        const st = fs.statSync(file);
        if (!best || st.mtimeMs > best.mtime) best = { file, mtime: st.mtimeMs };
      } catch {
        // niente file in questa cartella
      }
    }
    if (!best) return;
    let doc: StreamDoc | null = null;
    try {
      doc = readStreamDoc(JSON.parse(fs.readFileSync(best.file, "utf8")) as unknown);
    } catch {
      return; // scambio del file in corso o documento a metà: al giro dopo
    }
    if (!doc) return;
    const changed = !this.doc || doc.seq !== this.doc.seq || doc.utc !== this.doc.utc;
    this.doc = doc;
    if (changed) {
      this.changedAt = this.now();
      this.onChange();
    }
  }

  /** Le zone da mandare adesso, o null (fra due partite, tabellone nascosto, gioco fermo). */
  zones(opts: { hideHand?: boolean } = {}) {
    return liveZones(this.doc, this.changedAt, this.now(), opts);
  }
}
