/**
 * Scanner dello schermo (10/10/2026; regole in ../shared/frames.ts, riconoscitore in ../shared/recognize.ts e
 * reconstruct.ts, guida in docs/tracker.md "Scanner dello schermo"). Acceso di default dalla 0.3.0 (10/10/2026,
 * Pierluigi), si spegne e si riaccende dall'app senza riavviarla (`start`/`stop`, preferenza in scan.json di main.ts);
 * `--frames` (`npm run frames`) salva anche i fotogrammi, per la taratura.
 *
 * La finestra nascosta legge ogni fotogramma cambiato e manda qui solo il risultato (`ScanFrame`: carte dei 18 spazi,
 * Leggendarie della schermata VS, mana massimo), che resta in memoria per `KEEP_MS`; quando il tracker chiude una
 * partita, `scanFor` ne ricostruisce giocate e carte dell'avversario (main.ts, `applyScan`).
 *
 * Bot (14/10/2026): nella schermata VS la finestra nascosta manda anche il ritaglio del nome dell'avversario; qui lo legge
 * l'OCR di Windows (ocr.ts) e resta solo se è un bot (`VersusName`, shared/botNames.ts), mai il nome: `botMatch` dice
 * a main.ts di non registrare la partita.
 *
 * Classificata (22/10/2026): nella schermata VS la finestra nascosta manda anche il ritaglio della zona sopra il mio
 * ritratto; qui lo legge l'OCR e resta solo "c'era una lega sì o no" (`LeagueRead`), mai la lega: `rankedMatch` dà a
 * main.ts la coda della partita (src/lib/tracker/queue.ts).
 *
 * Modalità cattura:
 * Ogni `POLL_MS` cerca la finestra del gioco per titolo esatto; quando c'è, una finestra nascosta la riprende (sola
 * lettura dello schermo, come OBS: niente processo del gioco) e manda qui un JPEG ogni `FRAME_MS`, solo se lo schermo
 * è cambiato. I fotogrammi vanno in `<dati dell'app>\frames\<sessione>\`, accanto a `events.jsonl` (inizio e fine
 * della ripresa, mazzo scelto, partite registrate dal tracker) che serve a etichettarli. **Restano sul PC**: contengono
 * anche i nomi dei giocatori e niente di questa cartella va al sito.
 *
 * Per le prove senza il gioco: ORIGINSMETA_FRAMES_WINDOW=<titolo esatto di un'altra finestra>.
 */
import { BrowserWindow, desktopCapturer, ipcMain, screen, session, type IpcMainEvent, type IpcMainInvokeEvent } from "electron";
import fs from "node:fs";
import path from "node:path";
import { frameFileName, isJpegFrame, MAX_SESSION_BYTES, pickGameWindow, sessionDirName } from "../shared/frames";
import { botMatch, isBotName, leagueMatch, SAME_VERSUS_MS, VERSUS_LOOKBACK_MS, type LeagueRead, type VersusName } from "../shared/botNames";
import { isLeagueText } from "../../../src/lib/tracker/queue";
import { readNameText } from "./ocr";
import { findGamePid } from "./gameProcess";
import { bannerAfterPlay, lastActivity, readScanFrame, reconstruct, resultAround, scanFor, splitMatches, type CardInfo, type ScanFrame, type ScannedMatch } from "../shared/reconstruct";

/** La partita resta "dal vivo" nel pannello del mazzo fino a 10 minuti dopo l'ultimo fotogramma con il mana letto. */
export const LIVE_MS = 10 * 60_000;
/** Si gioca ancora se il mana si è letto negli ultimi 30 secondi. */
export const IN_MATCH_MS = 30_000;

export const POLL_MS = 5000;
/** tasklist che non risponde per tante volte di fila (bloccato da un antivirus?): si cerca la finestra come prima. */
const TASKLIST_MAX_FAILURES = 3;
/** Giri con il gioco aperto ma non ripreso in cui si cerca la finestra a ogni giro, poi ogni tre (vedi `pollOnce`). */
const FAST_MISSES = 6;
const PARTITION = "frames";
const TEST_WINDOW = process.env.ORIGINSMETA_FRAMES_WINDOW || null;

export type FramesStatus = { capturing: boolean; frames: number; bytes: number; dir: string; full: boolean; scanned: number };

/** I fotogrammi letti restano in memoria un'ora (una partita dura 10–15 minuti), al massimo `KEEP_FRAMES`. */
export const KEEP_MS = 60 * 60_000;
export const KEEP_FRAMES = 20_000;

export class FrameRecorder {
  private readonly root: string;
  private readonly startedAt = Date.now();
  private dir: string | null = null;
  private win: BrowserWindow | null = null;
  private sourceId: string | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private frames = 0;
  private bytes = 0;
  private full = false;
  private onChange: () => void;
  private readonly save: boolean;
  private readonly cards: CardInfo;
  private scans: ScanFrame[] = [];
  /** Le schermate VS lette: ora e bot sì o no, mai il nome (14/10/2026). */
  private versus: VersusName[] = [];
  /** Le leghe lette sopra il mio ritratto nella schermata VS: ora e lega sì o no, mai quale (22/10/2026). */
  private leagues: LeagueRead[] = [];

  /** `save`: modalità cattura (anche i JPEG e `events.jsonl` sul PC). */
  private onScan: (f: ScanFrame) => void;
  private liveCache: { at: number; value: { scan: ScannedMatch; inMatch: boolean } | null } | null = null;

  constructor(userData: string, opts: { save: boolean; cards: CardInfo; onScan?: (f: ScanFrame) => void }, onChange: () => void = () => {}) {
    this.onScan = opts.onScan ?? (() => {});
    this.root = path.join(userData, "frames");
    // fino alla 0.5.0 i ritagli per l'OCR passavano un attimo da questa cartella (ocr.ts): dalla 0.5.1 non serve più
    fs.rm(path.join(userData, "ocr"), { recursive: true, force: true }, () => {});
    this.save = opts.save;
    this.cards = opts.cards;
    this.onChange = onChange;
  }

  get status(): FramesStatus {
    return { capturing: Boolean(this.sourceId), frames: this.frames, bytes: this.bytes, dir: this.dir ?? this.root, full: this.full, scanned: this.scans.length };
  }

  /** La partita letta dallo schermo che corrisponde a una partita finita a `endedAtMs` (ora del PC). */
  /**
   * La partita di adesso per il pannello del mazzo: l'ultima della memoria, se il suo mana si è letto da poco. Ricalcolata
   * al massimo una volta al secondo (le letture arrivano due volte al secondo).
   */
  live(now = Date.now()): { scan: ScannedMatch; inMatch: boolean } | null {
    if (this.liveCache && now - this.liveCache.at < 1000) return this.liveCache.value;
    const pieces = splitMatches(this.scans);
    const piece = pieces[pieces.length - 1];
    // l'ultimo mana o, nei round finali col mana coperto, il tabellone con carte (13/10/2026, `lastActivity`)
    const last = piece ? lastActivity(piece) : null;
    const value = piece && last !== null && now - last <= LIVE_MS ? { scan: reconstruct(piece, this.cards), inMatch: now - last <= IN_MATCH_MS } : null;
    this.liveCache = { at: now, value };
    return value;
  }

/**
   * Le carte lette adesso nei 18 spazi del tabellone (14/10/2026, per le zone dell'estensione Twitch): l'ultimo
   * fotogramma col tabellone (mana letto) degli ultimi 3 secondi; null fuori partita o senza letture.
   */
  board(now = Date.now()): (string | null)[] | null {
    for (let i = this.scans.length - 1; i >= 0; i--) {
      const f = this.scans[i];
      if (now - f.ms > 3000) return null;
      if (f.maxMana !== null) return [...f.board];
    }
    return null;
  }

  /** Le carte in mano adesso con la loro posizione (14/10/2026, per l'estensione Twitch), come `board`. */
  hand(now = Date.now()): [string, number][] | null {
    for (let i = this.scans.length - 1; i >= 0; i--) {
      const f = this.scans[i];
      if (now - f.ms > 3000) return null;
      if (f.maxMana !== null) return f.hand && f.handX ? f.hand.map((k, j) => [k, f.handX![j]] as [string, number]) : null;
    }
    return null;
  }

  /** La partita finita a `endedAtMs` (ora del PC) era contro un bot (nome letto nella sua schermata VS)? */
  botMatch(endedAtMs: number): boolean {
    return Number.isFinite(endedAtMs) && botMatch(this.versus, endedAtMs);
  }

  /** La partita finita a `endedAtMs` (ora del PC) era una classificata (lega sopra il mio ritratto nella sua schermata VS)? */
  rankedMatch(endedAtMs: number): boolean {
    return Number.isFinite(endedAtMs) && leagueMatch(this.leagues, endedAtMs);
  }

  matchFor(endedAtMs: number): ScannedMatch | null {
    return Number.isFinite(endedAtMs) ? scanFor(this.scans, endedAtMs, this.cards) : null;
  }

  /** L'esito dello stendardo intorno a quell'ora, anche senza una partita ricostruita (vedi `resultAround`). */
  resultNear(atMs: number) {
    return resultAround(this.scans, atMs);
  }

  /** Lo stendardo a quell'ora chiude una partita vista (vedi `bannerAfterPlay`, 29/11/2026). */
  playedBefore(atMs: number): boolean {
    return Number.isFinite(atMs) && bannerAfterPlay(this.scans, atMs);
  }

  private ready = false;

  /** Lo scanner sta guardando (acceso), anche se il gioco non è aperto. */
  get running(): boolean {
    return this.timer !== null;
  }

  start(): void {
    if (this.timer) return;
    if (!this.ready) {
      // una volta sola: i gestori restano anche quando lo scanner si spegne e si riaccende
      this.ready = true;
      const ses = session.fromPartition(PARTITION);
      // la ripresa dello schermo la chiede solo la finestra nascosta di questo modulo
      ses.setPermissionRequestHandler((wc, perm, cb) => cb(perm === "media" && wc === this.win?.webContents));
      ses.setPermissionCheckHandler((wc, perm) => perm === "media" && wc === this.win?.webContents);
      ipcMain.handle("frames:save", (e, data: unknown) => this.saveFrame(e, data));
      ipcMain.on("frames:ended", (e) => this.ended(e));
      ipcMain.on("frames:scan", (e, raw: unknown) => this.scan(e, raw));
      ipcMain.on("frames:name", (e, raw: unknown) => void this.name(e, raw));
      ipcMain.on("frames:league", (e, raw: unknown) => void this.league(e, raw));
    }
    void this.poll();
    this.timer = setInterval(() => void this.poll(), POLL_MS);
    this.onChange();
  }

  /** Spegne la ripresa e dimentica le letture in memoria (spento vuol dire spento). */
  stop(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.release("stop");
    if (this.win && !this.win.isDestroyed()) this.win.destroy();
    this.win = null;
    this.gamePid = null;
    this.misses = 0;
    this.gameClosed = false;
    this.scans = [];
    this.versus = [];
    this.leagues = [];
    this.liveCache = null;
    this.onChange();
  }

  /** Una riga di `events.jsonl` (partite, mazzo scelto): solo mentre si riprende o se la sessione è già aperta. */
  event(kind: string, data: Record<string, unknown> = {}): void {
    if (!this.dir) return;
    try {
      fs.appendFileSync(path.join(this.dir, "events.jsonl"), JSON.stringify({ t: kind, at: new Date().toISOString(), ms: Date.now() - this.startedAt, ...data }) + "\n");
    } catch {
      // non essenziale
    }
  }

  private sessionDir(): string {
    if (!this.dir) {
      this.dir = path.join(this.root, sessionDirName(new Date(this.startedAt)));
      fs.mkdirSync(this.dir, { recursive: true });
    }
    return this.dir;
  }

  /** Il PID del gioco che si sta riprendendo (19/11/2026, `findGamePid`). */
  private gamePid: number | null = null;
  /** Errori di fila di tasklist: dopo `TASKLIST_MAX_FAILURES` si torna a cercare la finestra come prima. */
  private tasklistFailures = 0;
  /** Giri di fila con il gioco aperto ma senza ripresa. */
  private misses = 0;
  /** L'ultimo tasklist non ha trovato il gioco; `skipNext` salta un giro su due finché resta chiuso. */
  private gameClosed = false;
  private skipNext = false;
  private polling = false;

  private async poll() {
    if (this.full || !this.timer || this.polling) return;
    this.polling = true;
    try {
      await this.pollOnce();
    } finally {
      this.polling = false;
    }
  }

  private async pollOnce() {
    // 19/11/2026: prima un tasklist (34 ms di CPU, nessun handle lasciato aperto), poi getSources solo se il gioco è
    // aperto e non lo si sta già riprendendo (gameProcess.ts: getSources costa ~360 ms e lascia due handle a chiamata)
    if (!TEST_WINDOW && this.tasklistFailures < TASKLIST_MAX_FAILURES) {
      // a gioco chiuso un controllo ogni due giri (10 secondi, come l'attesa del gioco di startup.ts)
      if (this.gameClosed && (this.skipNext = !this.skipNext)) return;
      const pid = await findGamePid();
      this.gameClosed = pid === null;
      if (!this.timer) return;
      if (pid === undefined) {
        this.tasklistFailures++;
        return;
      }
      this.tasklistFailures = 0;
      if (pid === null) {
        this.gamePid = null;
        this.misses = 0;
        return this.release("window-gone");
      }
      if (this.sourceId && pid === this.gamePid) {
        this.misses = 0;
        return;
      }
      if (this.sourceId) this.release("window-changed");
      this.gamePid = pid;
      // gioco aperto ma finestra non ripresa (ridotto a icona, schermata di caricamento): dopo `FAST_MISSES` giri si
      // cerca la finestra ogni tre giri (15 secondi) invece che a ogni giro
      this.misses++;
      if (this.misses > FAST_MISSES && this.misses % 3 !== 0) return;
    }
    let game: { id: string; name: string } | null = null;
    try {
      // senza miniature: Electron non riprende le altre finestre per elencarle
      const sources = await desktopCapturer.getSources({ types: ["window"], thumbnailSize: { width: 0, height: 0 } });
      game = pickGameWindow(sources.map((s) => ({ id: s.id, name: s.name })), TEST_WINDOW ? [TEST_WINDOW] : undefined);
    } catch {
      return;
    }
    if (!game) return this.release("window-gone");
    if (game.id === this.sourceId) return;
    this.release("window-changed");
    this.sourceId = game.id;
    if (this.save) this.sessionDir();
    this.event("start", { window: game.name });
    const win = this.window();
    // misure in pixel veri: la ripresa a schermo intero è grande come uno di questi (11/10/2026, finestre)
    const screens = screen.getAllDisplays().map((d) => [Math.round(d.size.width * d.scaleFactor), Math.round(d.size.height * d.scaleFactor)] as [number, number]);
    const opts = { save: this.save, screens };
    if (win.webContents.isLoading()) win.webContents.once("did-finish-load", () => this.sourceId && win.webContents.send("frames:start", this.sourceId, opts));
    else win.webContents.send("frames:start", game.id, opts);
    this.onChange();
  }

  private release(reason: string) {
    if (!this.sourceId) return;
    this.sourceId = null;
    if (this.win && !this.win.isDestroyed()) this.win.webContents.send("frames:stop");
    this.event("stop", { reason });
    this.onChange();
  }

  private window(): BrowserWindow {
    if (this.win && !this.win.isDestroyed()) return this.win;
    this.win = new BrowserWindow({
      show: false,
      width: 320,
      height: 180,
      webPreferences: {
        partition: PARTITION,
        preload: path.join(__dirname, "frames-preload.js"),
        contextIsolation: true,
        sandbox: true,
        nodeIntegration: false,
        // la ripresa continua anche con la finestra nascosta
        backgroundThrottling: false,
      },
    });
    this.win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    this.win.webContents.on("will-navigate", (e) => e.preventDefault());
    // 19/11/2026: se il processo della finestra nascosta muore (memoria finita, crash della GPU, antivirus) lo scanner
    // restava fermo in silenzio fino al riavvio dell'app (`poll` vedeva la stessa finestra del gioco e non faceva niente).
    // Ora la finestra si butta e al giro dopo se ne fa una nuova.
    const win = this.win;
    win.webContents.on("render-process-gone", () => {
      if (this.win !== win) return;
      this.win = null;
      this.sourceId = null;
      this.gamePid = null;
      this.event("stop", { reason: "renderer-gone" });
      this.onChange();
      if (!win.isDestroyed()) win.destroy();
    });
    void this.win.loadFile(path.join(__dirname, "frames", "frames.html"));
    return this.win;
  }

  private fromFrames(e: IpcMainInvokeEvent | IpcMainEvent): boolean {
    return Boolean(e.senderFrame?.url.startsWith("file://")) && Boolean(this.win) && e.sender === this.win?.webContents;
  }

  private scan(e: IpcMainEvent, raw: unknown) {
    if (!this.fromFrames(e) || !this.sourceId) return;
    const now = Date.now();
    const f = readScanFrame(raw, now);
    if (!f) return;
    this.scans.push(f);
    this.onScan(f);
    // modalità cattura: anche le letture sul PC, accanto ai fotogrammi, per confrontarle con quelle di scan-frames.mjs
    if (this.save && this.dir) {
      try {
        fs.appendFileSync(path.join(this.dir, "scan.jsonl"), JSON.stringify({ ...f, ms: f.ms - this.startedAt }) + "\n");
      } catch {
        // non essenziale
      }
    }
    const old = this.scans.findIndex((x) => x.ms >= now - KEEP_MS);
    if (old > 0) this.scans.splice(0, old);
    if (this.scans.length > KEEP_FRAMES) this.scans.splice(0, this.scans.length - KEEP_FRAMES);
  }

  /**
   * Il nome dell'avversario della schermata VS: si legge con l'OCR e si tiene solo se è un bot. Anche una lettura non
   * riuscita conta come "non bot": così una partita contro una persona non prende l'esito della schermata VS di prima.
   */
  private async name(e: IpcMainEvent, raw: unknown) {
    if (!this.fromFrames(e) || !this.sourceId) return;
    const png = raw instanceof Uint8Array ? raw : raw instanceof ArrayBuffer ? new Uint8Array(raw) : null;
    if (!png) return;
    const ms = Date.now();
    const text = await readNameText(png);
    const bot = text !== null && isBotName(text);
    this.versus = [...this.versus.filter((v) => v.ms >= ms - VERSUS_LOOKBACK_MS), { ms, bot }];
    if (bot) this.event("versus", { bot: true });
  }

  /**
   * La zona sopra il mio ritratto nella schermata VS: si legge con l'OCR e resta solo se c'era una lega (classificata).
   * Dopo un "sì" gli altri ritagli della stessa schermata non si leggono più; una lettura non riuscita conta come "no".
   */
  private async league(e: IpcMainEvent, raw: unknown) {
    if (!this.fromFrames(e) || !this.sourceId) return;
    const png = raw instanceof Uint8Array ? raw : raw instanceof ArrayBuffer ? new Uint8Array(raw) : null;
    if (!png) return;
    const ms = Date.now();
    if (this.leagues.some((r) => r.league && ms - r.ms <= SAME_VERSUS_MS)) return;
    const text = await readNameText(png);
    const league = isLeagueText(text);
    this.leagues = [...this.leagues.filter((r) => r.ms >= ms - VERSUS_LOOKBACK_MS), { ms, league }];
    if (league) this.event("versus", { ranked: true });
  }

  private saveFrame(e: IpcMainInvokeEvent, data: unknown): boolean {
    if (!this.save || !this.fromFrames(e) || !this.sourceId || this.full) return false;
    const bytes = data instanceof Uint8Array ? data : data instanceof ArrayBuffer ? new Uint8Array(data) : null;
    if (!bytes || !isJpegFrame(bytes)) return false;
    if (this.bytes + bytes.length > MAX_SESSION_BYTES) {
      this.full = true;
      this.release("full");
      return false;
    }
    try {
      fs.writeFileSync(path.join(this.sessionDir(), frameFileName(Date.now() - this.startedAt)), bytes);
    } catch {
      return false;
    }
    this.frames++;
    this.bytes += bytes.length;
    if (this.frames % 20 === 1) this.onChange();
    return true;
  }

  /** La ripresa si è chiusa da sola (gioco chiuso o finestra ridotta a icona): al prossimo giro si riprova. */
  private ended(e: IpcMainEvent) {
    if (!this.fromFrames(e)) return;
    this.release("stream-ended");
  }
}
