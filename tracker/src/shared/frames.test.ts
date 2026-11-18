/** Test delle regole della modalità cattura dello scanner (frames.ts): `npm test` nella cartella tracker/. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { frameChanged, frameFileName, frameSignature, isJpegFrame, MAX_FRAME_BYTES, PANEL_CELLS, pickGameWindow, SAME_FRAME_DIFF, SIGNATURE_W, sessionDirName, signatureDiff } from "./frames";

test("finestra del gioco: solo un titolo esatto, il gioco completo prima del playtest, mai la demo", () => {
  const sources = [
    { id: "window:1", name: "Origins TCG - Discord" },
    { id: "window:2", name: "OriginsMeta Tracker" },
    { id: "window:3", name: "Origins TCG" },
  ];
  assert.deepEqual(pickGameWindow(sources), { id: "window:3", name: "Origins TCG" });
  assert.equal(pickGameWindow(sources.slice(0, 2)), null, "un titolo che contiene il nome non basta");
  assert.equal(pickGameWindow([{ id: "window:9", name: "Origins TCG Playtest" }, { id: "window:8", name: "Origins TCG" }])?.id, "window:8");
  // la demo non c'è più (28/10/2026): la sua finestra non si riprende
  assert.equal(pickGameWindow([{ id: "window:7", name: "Origins TCG Demo" }]), null);
  assert.equal(pickGameWindow([]), null);
});

test("impronta e differenza: uguali sotto la soglia, un cambio vero sopra", () => {
  const rgba = (gray: number, n = 48 * 27) => Uint8Array.from({ length: n * 4 }, (_, i) => (i % 4 === 3 ? 255 : gray));
  const a = frameSignature(rgba(100));
  assert.equal(a.length, 48 * 27);
  assert.equal(a[0], 100);
  assert.equal(signatureDiff(a, frameSignature(rgba(100))), 0);
  assert.ok(signatureDiff(a, frameSignature(rgba(101))) < SAME_FRAME_DIFF, "rumore di compressione");
  assert.ok(signatureDiff(a, frameSignature(rgba(140))) > SAME_FRAME_DIFF, "carta che entra in campo");
  assert.equal(signatureDiff(null, a), Infinity, "il primo fotogramma si salva sempre");
  assert.equal(signatureDiff(a.slice(1), a), Infinity, "misure diverse");
});

test("nomi di cartelle e file ordinabili", () => {
  assert.equal(sessionDirName(new Date(2026, 9, 10, 9, 5, 7)), "2026-10-10_09-05-07");
  assert.equal(frameFileName(1234.9), "000001234.jpg");
  assert.equal(frameFileName(-5), "000000000.jpg");
  assert.ok(frameFileName(9_000_000) < frameFileName(10_000_000));
});

test("sul disco solo JPEG non troppo grandi", () => {
  assert.equal(isJpegFrame(Uint8Array.from([0xff, 0xd8, 0xff, 0xe0, 0])), true);
  assert.equal(isJpegFrame(Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0])), false, "PNG");
  assert.equal(isJpegFrame(Uint8Array.from([0xff, 0xd8, 0xff])), false, "troppo corto");
  const big = new Uint8Array(MAX_FRAME_BYTES + 1);
  big.set([0xff, 0xd8, 0xff]);
  assert.equal(isJpegFrame(big), false);
});

test("il riquadro delle magie che entra su uno schermo fermo cambia il fotogramma (19/11/2026)", () => {
  const still = new Uint8Array(48 * 27).fill(60);
  // solo l'angolo in alto a sinistra cambia, di 30 livelli: sotto la soglia di tutta l'impronta
  const panel = still.slice();
  for (let y = 4; y < 12; y++) for (let x = 2; x < 9; x++) panel[y * SIGNATURE_W + x] = 90;
  assert.ok(signatureDiff(still, panel) < SAME_FRAME_DIFF, "con la sola impronta intera il fotogramma si scartava");
  assert.equal(frameChanged(still, panel), true);
  // rumore nell'angolo: resta uguale
  const noise = still.slice();
  for (let y = PANEL_CELLS.y0; y < PANEL_CELLS.y1; y++) for (let x = PANEL_CELLS.x0; x < PANEL_CELLS.x1; x++) noise[y * SIGNATURE_W + x] = 62;
  assert.equal(frameChanged(still, noise), false);
  assert.equal(frameChanged(null, still), true);
});
