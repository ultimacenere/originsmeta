// Lanciatore del motore unico del Mercato sul PC di Pierluigi (17/12/2026). Prende il posto delle due attività di prima
// ("OriginsMeta Mercato" ogni 10 minuti con run.mjs e "OriginsMeta Annunci" ogni minuto con watch-run.mjs), che sullo stesso
// indirizzo si facevano bloccare da Steam a vicenda. A ogni avvio:
//   1. aggiorna repo\ all'ultimo main (clone leggero, solo i file che servono: elenco FILES qui sotto);
//   2. lancia repo\scripts\market-engine.mjs per 55 minuti con CRON_SECRET letto da secret.env (mai nel repository);
//      se un motore è già acceso, il nuovo esce subito (file motore-stato.json.lock);
//   3. scrive l'uscita in log\motore-AAAA-MM-GG.log, mentre succede, e tiene 14 giorni di log.
// Il motore esce da solo dopo 55 minuti e l'attività lo rilancia entro un minuto con il codice aggiornato.
// Senza rete o con git in errore usa i file che ha già. Nessuna dipendenza: solo Node e git.
//
// Installazione (copia di questo file in C:\Users\User\originsmeta-market\engine-run.mjs), da PowerShell:
//   $node = (Get-Command node).Source
//   $a = New-ScheduledTaskAction -Execute "$env:WINDIR\System32\conhost.exe" -Argument "--headless `"$node`" `"C:\Users\User\originsmeta-market\engine-run.mjs`""
//   $t = New-ScheduledTaskTrigger -Once -At (Get-Date) -RepetitionInterval (New-TimeSpan -Minutes 1)
//   $s = New-ScheduledTaskSettingsSet -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 70) -StartWhenAvailable
//   Register-ScheduledTask -TaskName "OriginsMeta Motore" -Action $a -Trigger $t -Settings $s
//   Disable-ScheduledTask -TaskName "OriginsMeta Mercato"; Disable-ScheduledTask -TaskName "OriginsMeta Annunci"
// Per tornare indietro: Disable-ScheduledTask "OriginsMeta Motore", Enable-ScheduledTask delle altre due.
import { spawn, spawnSync } from "node:child_process";
import { closeSync, mkdirSync, openSync, readFileSync, readdirSync, rmSync, writeSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const FILES = [
  "scripts/market-collect.mjs",
  "scripts/market-engine.mjs",
  "src/lib/market/market.ts",
  "src/lib/market/watch.ts",
  "src/lib/market/copies.ts",
  "src/lib/market/gateway.ts",
  "src/lib/market/relay.ts",
  "src/lib/market/proxyFetch.ts",
  "src/lib/supabase/env.ts",
  "src/lib/data/woo-cards.json",
];
const MINUTES = 55;

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.join(here, "repo");
const logDir = path.join(here, "log");
mkdirSync(logDir, { recursive: true });
const now = new Date();
const fd = openSync(path.join(logDir, `motore-${now.toISOString().slice(0, 10)}.log`), "a");
const log = (text) => writeSync(fd, `${now.toISOString().slice(11, 19)} ${text}\n`);

// un motore già acceso? Allora niente git né avvio: si esce in silenzio, ogni minuto
const lock = path.join(here, "motore-stato.json.lock");
try {
  const pid = Number(JSON.parse(readFileSync(lock, "utf8")).pid);
  process.kill(pid, 0);
  closeSync(fd);
  process.exitCode = 0;
} catch {
  start();
}

function start() {
  const git = (...args) => spawnSync("git", ["-C", repo, ...args], { encoding: "utf8", timeout: 60_000, windowsHide: true });
  git("sparse-checkout", "set", "--no-cone", ...FILES);
  const fetched = git("fetch", "-q", "--depth", "1", "origin", "main");
  if (fetched.status === 0) {
    const reset = git("reset", "-q", "--hard", "FETCH_HEAD");
    if (reset.status !== 0) log(`git reset: ${(reset.stderr || reset.error?.message || "").trim()}`);
  } else log(`git fetch non riuscito, uso i file che ho: ${(fetched.stderr || fetched.error?.message || "").trim()}`);
  const head = git("log", "--oneline", "-1");
  if (head.status === 0) log(`main: ${head.stdout.trim()}`);

  const env = { ...process.env };
  try {
    for (const line of readFileSync(path.join(here, "secret.env"), "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
      if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  } catch {
    log("manca secret.env (CRON_SECRET=…): motore non acceso");
    closeSync(fd);
    process.exitCode = 1;
    return;
  }

  for (const name of readdirSync(logDir)) {
    const m = name.match(/^(?:motore-)?(\d{4}-\d{2}-\d{2})\.log$/);
    if (m && now - new Date(`${m[1]}T00:00:00Z`) > 14 * 86_400_000) rmSync(path.join(logDir, name), { force: true });
  }

  // l'uscita va nel log mentre succede: un motore acceso per un'ora non si legge solo alla fine
  const child = spawn(process.execPath, [path.join(repo, "scripts", "market-engine.mjs"), "--minutes", String(MINUTES), "--state", path.join(here, "motore-stato.json")], {
    cwd: repo,
    env,
    stdio: ["ignore", fd, fd],
    windowsHide: true,
  });
  child.on("exit", (code) => {
    writeSync(fd, `${new Date().toISOString().slice(11, 19)} motore uscito: ${code}\n`);
    closeSync(fd);
    process.exitCode = code ?? 1;
  });
}
