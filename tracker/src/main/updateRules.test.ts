/** Test delle regole dell'aggiornamento automatico (updateRules.ts): `npm test` nella cartella tracker/. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { COPY_FAILED_FILE, installScript, isNewer, justUpdated, launcherScript, parseVersion, pickRelease, trustedAssetUrl, updateNotice, UPDATE_ASSET } from "./updateRules";

const url = (v: string) => `https://github.com/ultimacenere/originsmeta/releases/download/analytics-v${v}/${UPDATE_ASSET}`;
const release = (v: string, over: Record<string, unknown> = {}, asset: Record<string, unknown> = {}) => ({
  tag_name: `analytics-v${v}`,
  draft: false,
  prerelease: false,
  assets: [{ name: UPDATE_ASSET, size: 158_606_719, state: "uploaded", browser_download_url: url(v), ...asset }],
  ...over,
});

test("versioni: confronto numerico, non alfabetico", () => {
  assert.deepEqual(parseVersion("0.3.10"), [0, 3, 10]);
  assert.equal(parseVersion("v0.3.1"), null);
  assert.equal(isNewer("0.3.10", "0.3.9"), true);
  assert.equal(isNewer("0.3.1", "0.3.1"), false);
  assert.equal(isNewer("0.2.9", "0.3.0"), false);
  assert.equal(isNewer("1.0.0", "0.9.9"), true);
  assert.equal(isNewer("boh", "0.1.0"), false);
});

test("la release giusta: la più nuova dell'app, pubblicata, con lo zip dal nome fisso del nostro repo", () => {
  const list = [release("0.3.0"), release("0.3.2"), release("0.3.1"), release("9.9.9", { draft: true }), release("8.0.0", { prerelease: true }), { tag_name: "sito-v2.0.0", draft: false, prerelease: false, assets: [] }];
  assert.deepEqual(pickRelease(list), { version: "0.3.2", url: url("0.3.2"), size: 158_606_719 });
  assert.equal(pickRelease(null), null);
  assert.equal(pickRelease([release("1.0.0", {}, { name: "altro.zip" })]), null, "zip con un altro nome");
  assert.equal(pickRelease([release("1.0.0", {}, { browser_download_url: "https://evil.example/OriginsMeta-Analytics-win-x64.zip" })]), null, "indirizzo fuori da GitHub");
  assert.equal(pickRelease([release("1.0.0", {}, { browser_download_url: url("0.9.0") })]), null, "zip di un'altra versione");
  assert.equal(pickRelease([release("1.0.0", {}, { state: "starter" })]), null, "caricamento non finito");
  assert.equal(pickRelease([release("1.0.0", {}, { size: 12 })]), null, "dimensione assurda");
  assert.equal(trustedAssetUrl(url("0.3.1"), "0.3.1"), true);
});

test("lanciatore dello script: cmd con la finestra nascosta, percorsi con spazi (11/10/2026 sera)", () => {
  const v = launcherScript("C:\\Users\\Mario Rossi\\AppData\\Local\\Temp\\u\\install.cmd");
  assert.equal(v, 'CreateObject("WScript.Shell").Run "cmd.exe /d /c """"C:\\Users\\Mario Rossi\\AppData\\Local\\Temp\\u\\install.cmd""""", 0, False\r\n');
  assert.ok(!launcherScript('C:\\a"b\\install.cmd').includes('a"b'), "niente virgolette dentro il percorso");
});

test("script di installazione: aspetta l'app, copia, riapre", () => {
  const s = installScript({ pid: 4242, source: "C:\\Temp\\u\\app\\OriginsMeta Analytics-win32-x64", target: "C:\\Giochi\\OriginsMeta", exe: "C:\\Giochi\\OriginsMeta\\OriginsMeta Analytics.exe", log: "C:\\Temp\\u\\install.log" });
  // dalla 0.5.1 (03/11/2026) niente PowerShell: tasklist in un file accanto al log, find, al massimo 60 giri
  assert.ok(!/powershell|wait-process/i.test(s), "niente PowerShell");
  assert.ok(s.includes('"%SystemRoot%\\System32\\tasklist.exe" /FI "PID eq 4242" /FO CSV /NH > "C:\\Temp\\u\\processi.txt"'), "tasklist in un file");
  assert.ok(s.includes('"%SystemRoot%\\System32\\find.exe" ",""4242""," "C:\\Temp\\u\\processi.txt"'), "find sul file");
  assert.match(s, /if errorlevel 1 goto copia\r\n/);
  assert.match(s, /if %n% geq 60 goto copia\r\n/);
  assert.ok(s.indexOf(":copia") < s.indexOf("robocopy"), "copia dopo l'attesa");
  assert.ok(!s.includes("|"), "niente pipe");
  assert.match(s, /robocopy "C:\\Temp\\u\\app\\OriginsMeta Analytics-win32-x64" "C:\\Giochi\\OriginsMeta" \/E/);
  assert.match(s, /start "" "C:\\Giochi\\OriginsMeta\\OriginsMeta Analytics.exe"/);
  // 19/11/2026: copia controllata confrontando app.asar (robocopy esce con 0 anche con "Accesso negato"), segno accanto al log
  assert.ok(s.includes('"%SystemRoot%\\System32\\fc.exe" /b "C:\\Temp\\u\\app\\OriginsMeta Analytics-win32-x64\\resources\\app.asar" "C:\\Giochi\\OriginsMeta\\resources\\app.asar" >nul 2>nul'), "confronto di app.asar");
  assert.ok(s.includes(`if errorlevel 1 echo copia non riuscita > "C:\\Temp\\u\\${COPY_FAILED_FILE}"`), "segno della copia fallita");
  const fc = s.indexOf("fc.exe");
  assert.ok(s.indexOf("robocopy") < fc && fc < s.indexOf("copia non riuscita") && s.indexOf("copia non riuscita") < s.indexOf('start ""'), "controllo fra copia e riapertura");
  assert.ok(s.includes("\r\n"), "fine riga di Windows");
  assert.ok(!installScript({ pid: 1, source: 'a"b', target: "c", exe: "d", log: "e" }).includes('a"b'), "niente virgolette dentro i percorsi");
});

test("avvisi dell'aggiornamento: tre lingue, la versione nel testo, \"aggiornata\" solo dopo un aggiornamento (13/10/2026)", () => {
  for (const lang of ["en", "it", "es"] as const)
    for (const kind of ["found", "close", "done"] as const) {
      const n = updateNotice(lang, kind, "0.4.2");
      assert.ok(n.title && n.content.includes("0.4.2") && !n.content.includes("{v}"), `${lang} ${kind}`);
      // Windows taglia i fumetti lunghi: restano sotto i 200 caratteri
      assert.ok(n.content.length <= 200, `${lang} ${kind} troppo lungo`);
    }
  assert.match(updateNotice("it", "found", "0.4.2").content, /tieni chiuso Origins TCG/);
  assert.equal(justUpdated("0.4.1", "0.4.2"), true);
  assert.equal(justUpdated("0.4.2", "0.4.2"), false);
  assert.equal(justUpdated(null, "0.4.2"), false);
  assert.equal(justUpdated("0.5.0", "0.4.2"), false);
});
