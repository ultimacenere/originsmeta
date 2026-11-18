/**
 * La cartella dell'app si può scrivere? (19/11/2026, analisi del Tracker su Windows.) Lo script dell'aggiornamento copia
 * i file nuovi con robocopy sopra quelli vecchi: in una cartella senza scrittura (C:\Program Files senza permessi di
 * amministratore, Accesso controllato alle cartelle, disco in sola lettura) la copia fallisce con "Accesso negato", lo
 * script riapre la versione vecchia e 30 secondi dopo l'app riscarica lo zip (159 MB) e si richiude: di continuo
 * (prova dello script del 18/11/2026). Con questa prova prima del download l'aggiornamento non parte proprio.
 *
 * Si crea e si cancella un file vuoto con un nome unico: niente di più.
 */
import fs from "node:fs";
import path from "node:path";

export function writableDir(dir: string, io: Pick<typeof fs, "writeFileSync" | "rmSync"> = fs): boolean {
  const probe = path.join(dir, `.originsmeta-update-test-${process.pid}-${Date.now()}`);
  try {
    io.writeFileSync(probe, "");
  } catch {
    return false;
  }
  try {
    io.rmSync(probe, { force: true });
  } catch {
    // scrivere si può: il file vuoto rimasto non dà fastidio
  }
  return true;
}
