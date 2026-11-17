import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { companionOn, companionStatus, withCompanion } from "./companionFiles";

describe("CompanionFiles.ini", () => {
  test("file nuovo: le due sezioni accese", () => {
    const t = withCompanion(null, true);
    assert.ok(companionOn(t, "MatchLog"));
    assert.ok(companionOn(t, "StreamOverlay"));
    assert.ok(t.startsWith("; Origins TCG companion files"));
  });
  test("tiene commenti, altre sezioni e altre chiavi; cambia solo enabled", () => {
    const before = "; mio\r\n[Other]\r\nx = 1\r\n[MatchLog]\r\nenabled = yes\r\nfoo = bar\r\n";
    const t = withCompanion(before, true);
    assert.equal(t, "; mio\r\n[Other]\r\nx = 1\r\n[MatchLog]\r\nenabled = true\r\nfoo = bar\r\n\r\n[StreamOverlay]\r\nenabled = true\r\n");
    assert.ok(companionOn(t, "MatchLog"));
  });
  test("spegnere scrive false e lascia il resto", () => {
    const t = withCompanion(withCompanion(null, true), false);
    assert.equal(companionOn(t, "MatchLog"), false);
    assert.equal(companionOn(t, "StreamOverlay"), false);
    assert.match(t, /\[MatchLog\]/);
  });
  test("come il gioco: solo true accende, maiuscole libere", () => {
    assert.equal(companionOn("[MatchLog]\nenabled = TRUE\n", "MatchLog"), true);
    assert.equal(companionOn("[MatchLog]\nenabled = 1\n", "MatchLog"), false);
    assert.equal(companionOn("[StreamOverlay]\nenabled = true\n", "MatchLog"), false);
    assert.equal(companionOn(null, "MatchLog"), false);
  });
  test("riscrivere un file già a posto non lo cambia", () => {
    const t = withCompanion(null, true);
    assert.equal(withCompanion(t, true), t);
  });
});

describe("stato da Player.log", () => {
  test("l'ultima riga vince; nessuna riga = null", () => {
    const log = [
      "[MatchLogRecorder] Match log off: CompanionFiles.ini does not turn on [MatchLog].",
      "altro",
      "[MatchLogRecorder] Match log on: turned on by CompanionFiles.ini.",
      "[StreamOverlayFeed] Stream overlay feed off: CompanionFiles.ini does not turn on [StreamOverlay].",
    ].join("\n");
    assert.deepEqual(companionStatus(log), { matchLog: "on", streamOverlay: "off" });
    assert.deepEqual(companionStatus("niente"), { matchLog: null, streamOverlay: null });
  });
});
