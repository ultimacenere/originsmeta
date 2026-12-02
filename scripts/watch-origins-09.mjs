/**
 * Aspetta l'uscita della versione 0.9 di Origins TCG sul PC (03/12/2026, Tracker 2.0): Steam aggiorna il gioco da solo e
 * questo script se ne accorge leggendo la versione del gioco installato (bundleVersion in globalgamemanagers) e lo stato
 * dell'aggiornamento di Steam (appmanifest_4429430.acf: StateFlags 4 = installato e fermo). Esce con 0 quando il gioco è
 * alla 0.9 o più e Steam ha finito; intanto scrive una riga ogni ora in watch-origins-09.log nella cartella indicata.
 *
 *   node scripts/watch-origins-09.mjs [--from 2026-12-08T00:00:00+01:00] [--every 300] [--log <cartella>] [--once]
 *
 * Pierluigi, 03/12: "parti a controllare dall 8 dicembre adesso è un po presto". Procedura dopo l'uscita: docs/tracker.md,
 * "Rilascio del Tracker 2.0 in autonomia".
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const opt = (name, def) => (args.includes(name) ? args[args.indexOf(name) + 1] : def);
const FROM = Date.parse(opt("--from", "2026-12-08T00:00:00+01:00"));
const EVERY = Number(opt("--every", "300")) * 1000;
const LOG_DIR = opt("--log", null);
const STEAM = process.env.STEAM_DIR ?? "C:\\Program Files (x86)\\Steam";
const MANIFEST = path.join(STEAM, "steamapps", "appmanifest_4429430.acf");
const GGM = path.join(STEAM, "steamapps", "common", "Origins TCG", "OriginsTCG_Data", "globalgamemanagers");

function version() {
  try {
    const s = fs.readFileSync(GGM).toString("latin1");
    return [...new Set([...s.matchAll(/(?<![0-9.])\d+\.\d+\.\d+(?![0-9.])/g)].map((m) => m[0]))].find((v) => /^[01]\./.test(v)) ?? null;
  } catch {
    return null;
  }
}
function steamIdle() {
  try {
    const m = fs.readFileSync(MANIFEST, "utf8");
    const flags = Number(/"StateFlags"\s+"(\d+)"/.exec(m)?.[1]);
    const build = /"buildid"\s+"(\d+)"/.exec(m)?.[1] ?? null;
    return { idle: flags === 4, build };
  } catch {
    return { idle: false, build: null };
  }
}
const atLeast09 = (v) => {
  if (!v) return false;
  const [a, b] = v.split(".").map(Number);
  return a > 0 || b >= 9;
};
function log(line) {
  const text = `${new Date().toISOString()} ${line}`;
  console.log(text);
  if (LOG_DIR) fs.appendFileSync(path.join(LOG_DIR, "watch-origins-09.log"), text + "\n");
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

log(`attesa della 0.9: controllo dal ${new Date(FROM).toISOString()} ogni ${EVERY / 1000} s; ora ${version() ?? "?"}`);
let lastBeat = 0;
for (;;) {
  const now = Date.now();
  if (now >= FROM || args.includes("--once")) {
    const v = version();
    const s = steamIdle();
    if (atLeast09(v) && s.idle) {
      log(`USCITA: gioco alla versione ${v} (build ${s.build}), Steam ha finito l'aggiornamento`);
      process.exit(0);
    }
    if (now - lastBeat >= 3600_000) {
      log(`ancora ${v ?? "?"} (build ${s.build ?? "?"}, Steam ${s.idle ? "fermo" : "al lavoro"})`);
      lastBeat = now;
    }
    if (args.includes("--once")) process.exit(2);
  }
  await sleep(now < FROM ? Math.min(EVERY * 6, FROM - now) : EVERY);
}
