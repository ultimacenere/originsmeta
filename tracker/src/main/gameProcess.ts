/**
 * Il gioco è aperto? (19/11/2026, analisi del Tracker su Windows.) Un solo `tasklist` filtrato sul nome, con il percorso
 * intero di System32 (come lo script dell'aggiornamento: un tasklist.exe di un'altra cartella del PATH non prende il
 * posto di quello vero).
 *
 * Perché non `desktopCapturer.getSources`: in Electron 44.4.5 ogni chiamata costa circa 360 ms di CPU al processo
 * principale e lascia aperti un handle Section e uno Mutant che non si chiudono più (prova isolata del 19/11/2026). Lo
 * scanner lo chiamava ogni 5 secondi anche a gioco chiuso: sul PC di Pierluigi, dopo 5,6 giorni, 191.000 handle e 6,4 GB
 * di memoria impegnata nel processo principale. Ora getSources si chiama solo con il gioco aperto e non ancora ripreso.
 *
 * Risultato: il PID del gioco, null se non è aperto, undefined se tasklist non ha risposto (bloccato o assente).
 */
import { execFile } from "node:child_process";
import path from "node:path";
import { GAME_TASKLIST_ARGS, gamePid } from "./startup";

export const TASKLIST = path.join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tasklist.exe");

export function findGamePid(): Promise<number | null | undefined> {
  return new Promise((resolve) => {
    execFile(TASKLIST, [...GAME_TASKLIST_ARGS], { windowsHide: true, timeout: 15_000, maxBuffer: 256 * 1024 }, (err, out) => {
      resolve(err ? undefined : gamePid(String(out)));
    });
  });
}
