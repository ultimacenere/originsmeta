/**
 * Annunci sotto la media (deals.ts, 16/12/2026): `node --test src/lib/market/deals.test.ts`.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { averageFor, averagesOf, dealPct, dealToNotify, dealsOf } from "./deals.ts";
import type { Offer } from "./offers.ts";

const NOW = Date.parse("2026-12-16T12:00:00Z");
const CARD = "Dracula | Myths & Legends | #209 | Prestige III_unique";
const EMOTE = "Goldi Cards | Sticker Emote";
const daily = (hash: string, ...rows: [string, number][]) => rows.map(([day, close]) => ({ hash_name: hash, day, close }));
const offer = (o: Partial<Offer>): Offer => ({ hash: EMOTE, grade: null, cents: 100, n: 1, seen: NOW, ...o });

const averages = averagesOf(
  [...daily(EMOTE, ["2026-12-14", 90], ["2026-12-15", 110], ["2026-12-16", 10], ["2026-12-01", 9000]), ...daily("Solo | Avatar", ["2026-12-15", 100])],
  [
    { hash_name: CARD, day: "2026-12-14", grades: [["9", 200, 3], ["10", 1000, 1], ["8", 5000, 1], ["1", 3000, 1]] },
    { hash_name: CARD, day: "2026-12-15", grades: [["9", 400, 3], ["10", 1000, 1], ["8", 5000, 1], ["1", 3000, 1]] },
  ],
  NOW,
);

describe("la media", () => {
  test("sette giorni prima di oggi: oggi e i giorni più vecchi restano fuori", () => {
    assert.equal(averageFor({ hash: EMOTE, grade: null }, averages), 100);
  });
  test("con un giorno solo di storico non c'è", () => {
    assert.equal(averageFor({ hash: "Solo | Avatar", grade: null }, averages), null);
    assert.equal(averageFor({ hash: "Mai visto", grade: null }, averages), null);
  });
  test("per grado, e mai più di un grado migliore; il grado 1 fa storia a sé", () => {
    assert.equal(averageFor({ hash: CARD, grade: "9" }, averages), 300);
    assert.equal(averageFor({ hash: CARD, grade: "8" }, averages), 300);
    assert.equal(averageFor({ hash: CARD, grade: "1" }, averages), 3000);
    assert.equal(averageFor({ hash: CARD, grade: "7" }, averages), null);
  });
});

describe("che cosa si segnala", () => {
  test("da 5% in giù, non per pochi centesimi", () => {
    const at = (cents: number) => dealsOf([offer({ cents })], averages).size;
    assert.deepEqual([at(96), at(95), at(50)], [0, 1, 1]);
    const pennies = averagesOf(daily("Poco | Avatar", ["2026-12-14", 4], ["2026-12-15", 4]), [], NOW);
    assert.equal(dealsOf([offer({ hash: "Poco | Avatar", cents: 2 })], pennies).size, 0);
  });
  test("non se lo stesso pezzo c'è a meno, di grado uguale o migliore", () => {
    const nine = offer({ hash: CARD, grade: "9", cents: 250 });
    assert.equal(dealsOf([nine], averages).has(nine), true);
    assert.equal(dealsOf([nine, offer({ hash: CARD, grade: "10", cents: 240 })], averages).has(nine), false);
    assert.equal(dealsOf([nine, offer({ hash: CARD, grade: "7", cents: 240 })], averages).has(nine), true);
  });
  test("lo scarto scritto: -23% nella lingua", () => {
    const deal = dealsOf([offer({ cents: 77 })], averages).values().next().value!;
    assert.equal(Math.round(deal.pct), 23);
    assert.equal(dealPct(deal.pct, "en"), "-23%");
  });
});

describe("che cosa si notifica", () => {
  const HOUR = 3_600_000;
  const alert = { hashes: new Set([EMOTE]), threshold: 5, since: NOW - HOUR, notified: null as number | null, lastFired: null as number | null };
  const pick = (offers: Offer[], a: Partial<typeof alert> = {}) => dealToNotify(offers, dealsOf(offers, averages), { ...alert, ...a }, NOW)?.offer.cents ?? null;
  test("solo gli annunci comparsi dopo l'avviso: non quelli che c'erano già", () => {
    assert.equal(pick([offer({ cents: 70 })]), 70);
    assert.equal(pick([offer({ cents: 70, seen: NOW - 2 * HOUR })]), null);
    assert.equal(pick([offer({ cents: 70, seen: -NOW })]), null);
    assert.equal(pick([offer({ cents: 70, seen: null })]), null);
  });
  test("solo i pezzi seguiti e da quella soglia", () => {
    assert.equal(pick([offer({ cents: 70 })], { hashes: new Set([CARD]) }), null);
    assert.equal(pick([offer({ cents: 70 })], { threshold: 31 }), null);
    assert.equal(pick([offer({ cents: 70 })], { threshold: 30 }), 70);
  });
  test("lo stesso prezzo già notificato non torna per un giorno", () => {
    assert.equal(pick([offer({ cents: 70 })], { notified: 70, lastFired: NOW - 2 * HOUR }), null);
    assert.equal(pick([offer({ cents: 60 })], { notified: 70, lastFired: NOW - 2 * HOUR }), 60);
    assert.equal(pick([offer({ cents: 70 })], { notified: 70, lastFired: NOW - 25 * HOUR }), 70);
  });
});
