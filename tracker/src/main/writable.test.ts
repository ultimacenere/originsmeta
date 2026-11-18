/** Test della prova di scrittura della cartella dell'app prima di un aggiornamento (writable.ts, 19/11/2026). */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { writableDir } from "./writable";

describe("cartella dell'app scrivibile", () => {
  test("una cartella temporanea si scrive e il file di prova non resta", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "om-writable-"));
    try {
      assert.equal(writableDir(dir), true);
      assert.deepEqual(fs.readdirSync(dir), []);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  test("una cartella che non c'è non si scrive", () => {
    assert.equal(writableDir(path.join(os.tmpdir(), "om-writable-non-esiste", "x")), false);
  });

  test("accesso negato in scrittura: falso, senza eccezioni", () => {
    const io = {
      writeFileSync: () => {
        throw Object.assign(new Error("EPERM"), { code: "EPERM" });
      },
      rmSync: () => {},
    } as unknown as Pick<typeof fs, "writeFileSync" | "rmSync">;
    assert.equal(writableDir("C:\\Program Files\\OriginsMeta Tracker", io), false);
  });

  test("scrittura riuscita ma cancellazione rifiutata: vero (si può aggiornare)", () => {
    const io = {
      writeFileSync: () => {},
      rmSync: () => {
        throw new Error("EBUSY");
      },
    } as unknown as Pick<typeof fs, "writeFileSync" | "rmSync">;
    assert.equal(writableDir("D:\\Giochi\\Tracker", io), true);
  });
});
