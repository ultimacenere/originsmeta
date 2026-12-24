/** Panoramica del Mercato (14/12/2026). `node --test src/lib/market/overview.test.ts`. */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { bidShare, breadth, daysOfStock, gradeBand, gradeSpread, groupRows, heatOf, lastSalesDays, marketTrend, median, priceBands, pulseDays, pulseInstants, salesChange, salesMoves, spendShare, squarify, stockMoves, topSales, type HistoryRow } from "./overview.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { marketOverviewLabels } from "../marketOverviewLabels.ts";

const row = (hash: string, t: number, close: number, listings = 1): HistoryRow => ({ hash, t, close, listings });

describe("andamento del pezzo tipico", () => {
  test("mediana", () => {
    assert.equal(median([]), null);
    assert.equal(median([3, 1, 2]), 2);
    assert.equal(median([4, 1, 2, 3]), 2.5);
  });
  test("parte dal primo istante con abbastanza pezzi e non si fa spostare da un pezzo nuovo o assurdo", () => {
    const rows = [
      row("a", 1, 999),
      row("a", 2, 100, 5), row("b", 2, 200), row("c", 2, 50), row("d", 2, 10),
      row("a", 3, 80, 9), row("b", 3, 160), row("c", 3, 40), row("d", 3, 9_000), row("nuovo", 3, 50_000),
    ];
    const t = marketTrend(rows, 4);
    assert.deepEqual(t.map((p) => [p.t, Math.round(p.pct), p.listings, p.value]), [[2, 0, 8, 360], [3, -20, 13, 59_280]]);
    assert.deepEqual(marketTrend(rows, 50), []);
  });
  test("salta un istante letto a metà", () => {
    const full = (t: number, p: number) => ["a", "b", "c", "d"].map((h) => row(h, t, p));
    assert.deepEqual(marketTrend([...full(1, 100), row("a", 2, 10), row("b", 2, 10), ...full(3, 50)], 4).map((p) => p.t), [1, 3]);
  });
  test("gli istanti da leggere: ogni ora, ogni quattro, ogni dodici, fino all'ultimo pieno", () => {
    const now = Date.parse("2026-12-14T13:20:00Z");
    const ends = (r: "24h" | "7d" | "30d") => { const h = pulseInstants(r, now); return [h.length, new Date(h[0]).toISOString(), new Date(h[h.length - 1]).toISOString()]; };
    assert.deepEqual(ends("24h"), [25, "2026-12-13T13:00:00.000Z", "2026-12-14T13:00:00.000Z"]);
    assert.deepEqual(ends("7d"), [43, "2026-12-07T12:00:00.000Z", "2026-12-14T12:00:00.000Z"]);
    assert.deepEqual(ends("30d"), [61, "2026-11-14T12:00:00.000Z", "2026-12-14T12:00:00.000Z"]);
  });
  test("i giorni di «tutto»: dal 9 dicembre a ieri, mai più di 60", () => {
    assert.deepEqual(pulseDays(Date.parse("2026-12-12T01:00:00Z")), ["2026-12-09", "2026-12-10", "2026-12-11"]);
    const year = pulseDays(Date.parse("2027-12-12T01:00:00Z"));
    assert.ok(year.length <= 60 && year.length > 40 && year[year.length - 1] === "2027-12-11", String(year.length));
  });
  test("chi ha mosso il mercato: arrivi e finiti per intero, i centesimi non contano fra i rialzi", () => {
    const m = stockMoves([row("a", 1, 1000, 2), row("fine", 1, 5000, 1), row("cent", 1, 10, 1), row("a", 2, 1500, 9), row("nuovo", 2, 300, 4), row("cent", 2, 30, 1)], 1, 2);
    assert.deepEqual(m.value, [{ hash: "fine", v: -5000 }, { hash: "a", v: 500 }, { hash: "nuovo", v: 300 }, { hash: "cent", v: 20 }]);
    assert.deepEqual(m.typical, [{ hash: "a", v: 50 }]);
    assert.deepEqual(m.listings, [{ hash: "a", v: 7 }, { hash: "nuovo", v: 4 }, { hash: "fine", v: -1 }]);
  });
  test("vendite: chi pesa di più e il confronto con il periodo prima, senza le ultime quattro ore", () => {
    const H = 3_600_000;
    const now = Date.parse("2026-12-14T12:30:00Z");
    const l = (hash: string, ago: number, n: number, price: number) => ({ hash, t: Date.parse("2026-12-14T12:00:00Z") - ago * H, n, price });
    const lines = [l("a", 1, 999, 10), l("a", 10, 50, 100), l("b", 11, 10, 900), l("a", 30, 120, 100)];
    assert.deepEqual(salesMoves(lines, now - 24 * H), { spent: [{ hash: "a", v: 14_990 }, { hash: "b", v: 9000 }], sold: [{ hash: "a", v: 1049 }, { hash: "b", v: 10 }], avg: [{ hash: "b", v: 900 }, { hash: "a", v: 100 }] });
    const c = salesChange(lines, 24, now)!;
    assert.deepEqual([Math.round(c.spent), Math.round(c.sold)], [17, -50]);
    assert.equal(salesChange(lines.slice(0, 3), 24, now), null);
  });
});

describe("vendite più alte", () => {
  test("dal prezzo più alto, a pari prezzo la più recente, la stessa carta può tornare", () => {
    const l = (hash: string, t: number, price: number, n = 1) => ({ hash, t, price, n });
    const lines = [l("a", 1, 900), l("b", 5, 300), l("a", 6, 500), l("c", 7, 300, 4), l("d", 8, 10)];
    assert.deepEqual(topSales(lines).map((x) => [x.hash, x.t]), [["a", 1], ["a", 6], ["c", 7], ["b", 5], ["d", 8]]);
    assert.deepEqual(topSales(lines, 5, 2).map((x) => [x.hash, x.t]), [["a", 6], ["c", 7]]);
    assert.deepEqual(lines.map((x) => x.t), [1, 5, 6, 7, 8], "le righe di partenza restano in ordine");
    assert.deepEqual(topSales([], 0), []);
  });
});

describe("24 ore, spesa, scorte", () => {
  test("saliti, scesi e fermi solo fra i pezzi in vendita", () => {
    const e = (price: number | null, price24h: number | null, listings = 1) => ({ price, price24h, listings });
    assert.deepEqual(breadth([e(110, 100), e(50, 100), e(100, 100), e(90, 100), e(1, 100, 0), e(5, null)]), { up: 1, down: 2, flat: 1, typical: -5 });
    assert.equal(breadth([e(5, null)]), null);
  });
  test("l'ultimo giorno intero di vendite: prima delle 4 UTC ieri non è ancora completo", () => {
    const d = (s: string, n: number) => ({ t: Date.parse(s), n, v: n });
    const days = [d("2026-12-11", 1), d("2026-12-12", 2), d("2026-12-13", 3)];
    assert.equal(lastSalesDays(days, Date.parse("2026-12-14T03:00:00Z"))?.day.n, 2);
    assert.equal(lastSalesDays(days, Date.parse("2026-12-14T05:00:00Z"))?.day.n, 3);
    assert.equal(lastSalesDays(days, Date.parse("2026-12-20T05:00:00Z")), null);
  });
  test("quota della spesa, offerta di chi compra, giorni di scorta", () => {
    assert.equal(spendShare([{ value7: 10 }, { value7: 60 }, { value7: 30 }], 1), 60);
    assert.equal(spendShare([{ value7: 10 }], 10), null);
    const e = (hash: string, price: number) => ({ hash, price, listings: 1 });
    assert.equal(bidShare([e("a", 100), e("b", 200), e("c", 100)], [{ hash: "a", buyPrice: 50 }, { hash: "b", buyPrice: 150 }, { hash: "c", buyPrice: null }]), 62.5);
    assert.equal(daysOfStock(140, 70), 14);
    assert.equal(daysOfStock(140, 0), null);
  });
  test("una riga per tipo, dalla spesa più alta, solo i tipi che ci sono", () => {
    const e = (hash: string, group: "alt" | "pack", listings: number) => ({ hash, group, listings, price: 90, price24h: 100 });
    const d = (hash: string, value7: number) => ({ hash, buyPrice: null, buyOrders: 0, sellValue: 5, buyValue: 0, sold24: 0, value24: 0, sold7: 2, value7, salesAt: null, bookAt: null });
    const rows = groupRows([e("a", "alt", 3), e("b", "alt", 0), e("c", "pack", 1)], [d("a", 10), d("b", 5), d("c", 99)]);
    assert.deepEqual(rows.map((r) => [r.group, r.pieces, r.listings, r.sellValue, r.sold7, r.value7, Math.round(r.change!)]), [["pack", 1, 1, 5, 2, 99, -10], ["alt", 1, 3, 10, 4, 15, -10]]);
  });
});

describe("offerte", () => {
  test("fasce di prezzo nella valuta scelta", () => {
    const offers = [{ cents: 99, n: 2 }, { cents: 100, n: 1 }, { cents: 10_000, n: 3 }];
    assert.deepEqual(priceBands(offers, "USD", 1.25), [2, 1, 0, 0, 0, 0, 3]);
    assert.deepEqual(priceBands(offers, "EUR", 1.25), [3, 0, 0, 0, 0, 3, 0]);
  });
  test("fasce di grado", () => assert.deepEqual(["S", "10E", "10", "9.5", "9", "7", "6.5", "5", "4.5", "1"].map(gradeBand), ["S", "10E", "10", "9–9.5", "9–9.5", "7–7.5", "5–6.5", "5–6.5", "1–4.5", "1–4.5"]));
  test("il rincaro di un grado si misura sulla stessa carta", () => {
    const o = (hash: string, grade: string | null, cents: number) => ({ hash, grade, cents, n: 1, seen: null });
    const offers = ["a", "b", "c", "d", "e"].flatMap((h, i) => [o(h, "9", 100 * (i + 1)), o(h, "S", 300 * (i + 1)), o(h, "-", 1), o(h, null, 1)]);
    assert.deepEqual(gradeSpread([...offers, o("z", "10", 5)]), [{ grade: "S", n: 5, times: 3 }, { grade: "10", n: 1, times: null }, { grade: "9–9.5", n: 5, times: 1 }]);
  });
});

describe("mappa della spesa", () => {
  test("aree giuste, dentro il riquadro, senza sovrapposizioni", () => {
    const v = [50, 30, 20, 12, 8, 5, 5, 2, 1];
    const r = squarify(v, 400, 200);
    const total = v.reduce((a, b) => a + b, 0);
    r.forEach((x, i) => {
      assert.ok(Math.abs(x.w * x.h - (v[i] / total) * 80_000) < 0.01);
      assert.ok(x.x >= -0.01 && x.y >= -0.01 && x.x + x.w <= 400.01 && x.y + x.h <= 200.01);
    });
    for (const [i, a] of r.entries()) for (const b of r.slice(i + 1)) assert.ok(a.x + a.w <= b.x + 0.01 || b.x + b.w <= a.x + 0.01 || a.y + a.h <= b.y + 0.01 || b.y + b.h <= a.y + 0.01);
    assert.deepEqual(squarify([], 10, 10), []);
  });
  test("colori", () => assert.deepEqual([null, 1, -1.9, -5, -15, 3, 40].map(heatOf), ["flat", "flat", "flat", "down1", "down2", "up1", "up2"]));
});

describe("testi nelle otto lingue", () => {
  const keys = (o: unknown, p = ""): string[] => Object.entries(o as object).flatMap(([k, v]) => (typeof v === "string" ? [`${p}${k}`] : keys(v, `${p}${k}.`)));
  const get = (o: unknown, path: string) => path.split(".").reduce<unknown>((x, k) => (x as Record<string, unknown>)[k], o) as string;
  const ph = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
  test("ci sono tutte", () => assert.deepEqual(Object.keys(marketOverviewLabels).sort(), ["de", "en", "es", "fr", "it", "pt", "ru", "zh-cn"]));
  for (const [locale, l] of Object.entries(marketOverviewLabels)) {
    test(`${locale}: chiavi, segnaposto, misure per Google`, () => {
      assert.deepEqual(keys(l), keys(marketOverviewLabels.en));
      for (const k of keys(l)) assert.equal(ph(get(l, k)), ph(get(marketOverviewLabels.en, k)), k);
      const { title, description } = (l as typeof marketOverviewLabels.en).meta;
      assert.ok(title.includes("Origins TCG") && title.length <= 60, `${title.length}`);
      assert.ok(locale === "zh-cn" ? description.length >= 50 : description.length >= 120 && description.length <= 158, `${description.length}: ${description}`);
    });
  }
  test("francese: spazio insecabile prima di : ; ? ! %", () => assert.doesNotMatch(keys(marketOverviewLabels.fr).map((k) => get(marketOverviewLabels.fr, k)).join("\n"), /[ A-Za-zÀ-ÿ)][:;?!%]/));
});
