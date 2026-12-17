/**
 * Chi legge il Mercato e quando (13/12/2026): funzione di Supabase avviata da Vercel, PC di riserva. `node --test src/lib/market/run.test.ts`.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { DEPTH_GAP_MS, DEPTH_REQUESTS_PER_RUN, GRADE_REQUESTS_SUPABASE, marketRunRequest, readElsewhere } from "./market.ts";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

describe("letture senza PC", () => {
  test("il PC si ferma solo se ha letto qualcun altro", () => {
    const now = Date.parse("2026-12-13T17:13:25Z");
    assert.equal(readElsewhere("2026-12-13T17:08:20Z", now), true); // Supabase, cinque minuti prima
    assert.equal(readElsewhere("2026-12-13T17:03:40Z", now), false); // il suo giro precedente
    assert.equal(readElsewhere("2026-12-13T16:00:00Z", now), false);
    assert.equal(readElsewhere(null, now), false);
  });

  test("la richiesta alla funzione porta il segreto solo nella sua intestazione", () => {
    const { url, init } = marketRunRequest("https://x.supabase.co", "sb_publishable_x", "s".repeat(40), "grades");
    assert.equal(url, "https://x.supabase.co/functions/v1/market-collect?part=grades");
    assert.equal(init.headers["x-cron-key"], "s".repeat(40));
    assert.ok(!url.includes("sss") && !init.headers.authorization.includes("sss"));
  });

  test("ogni metà sta nei 400 secondi di Supabase e finisce prima che parta l'altra", () => {
    assert.ok(40 + (DEPTH_REQUESTS_PER_RUN * DEPTH_GAP_MS) / 1000 < 300);
    // un secondo e mezzo a richiesta oltre alla pausa
    assert.ok((GRADE_REQUESTS_SUPABASE * (DEPTH_GAP_MS + 1500)) / 1000 < 300);
    // in tutto: 6 richieste per i prezzi, quelle per vendite e ordini (una a pezzo dal 17/12), poi le offerte, sei giri l'ora
    assert.ok((6 + DEPTH_REQUESTS_PER_RUN + GRADE_REQUESTS_SUPABASE) * 6 <= 230);
    const crons = JSON.parse(read("../../../vercel.json")).crons as { path: string; schedule: string }[];
    assert.equal(crons.find((c) => c.path === "/api/cron/market-run?part=prices")?.schedule, "8-58/10 * * * *");
    assert.equal(crons.find((c) => c.path === "/api/cron/market-run?part=grades")?.schedule, "3-53/10 * * * *");
  });

  test("la funzione usa lo stesso progetto e la stessa chiave pubblica del sito, e nessun segreto", () => {
    const fn = read("../../../supabase/functions/market-collect/index.ts");
    const env = read("../supabase/env.ts");
    assert.ok(fn.includes(env.match(/https:\/\/[a-z0-9]+\.supabase\.co/)![0]));
    assert.ok(fn.includes(env.match(/sb_publishable_[A-Za-z0-9_-]+/)![0]));
    assert.ok(!/sb_secret_|service_role|CRON_SECRET\s*=/.test(fn));
  });
});
