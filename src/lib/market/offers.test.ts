/**
 * Tutti gli annunci del Mercato insieme (13/12/2026): `node --test src/lib/market/offers.test.ts` (in `npm test`). Righe del
 * database, annunci di adesso ricavati dal giro dei prezzi, ordine e riepilogo, testi nelle otto lingue, blocco SQL.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, test } from "node:test";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { OFFERS_MAX, tickOf } from "./market.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { OFFER_BANDS, OFFER_SORTS, bookOffers, gradedOffers, liveOffers, lowGrades, offerBand, offerStats, offerTick, seenGap, seenSpan, sortOffers, surelySince } from "./offers.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { marketOfferLabels } from "../marketOfferLabels.ts";

const AT = "2026-12-13T20:00:00+00:00";
const T = Date.parse(AT);
const it = (hash_name: string, price: number | null, listings = price === null ? 0 : 5) => ({ hash_name, price, listings });

describe("righe del database", () => {
  test("carte: grado, data in millisecondi; senza grado o illeggibile = null; sporche e mai lette fuori", () => {
    const m = gradedOffers([{ hash_name: "a", read_at: AT, offers: [["1", "10E", 900, 1_797_000_000], ["2", "-", 50, null], ["3", "?", 60, null], ["4", "8", "x", null], null] }, { hash_name: "b", read_at: AT, offers: null }, null]);
    assert.deepEqual([...m.keys()], ["a"]);
    assert.deepEqual(m.get("a"), {
      at: T,
      offers: [
        { grade: "10E", cents: 900, n: 1, seen: 1_797_000_000_000 },
        { grade: null, cents: 50, n: 1, seen: null },
        { grade: null, cents: 60, n: 1, seen: null },
      ],
    });
    assert.equal(gradedOffers("x").size, 0);
  });
  test("altri oggetti: una riga per prezzo, prezzi uguali uniti", () => {
    assert.deepEqual(bookOffers([{ hash_name: "e", book_at: AT, sells: [[8, 2], [8, 1], [9, 4], [0, 1]] }]).get("e")?.offers.map((o) => [o.cents, o.n]), [[8, 3], [9, 4]]);
  });
});

describe("annunci di adesso", () => {
  const graded = gradedOffers([{ hash_name: "a", read_at: AT, offers: [["1", "8", 100, null], ["2", "9", 200, null]] }]);
  const book = bookOffers([{ hash_name: "e", book_at: AT, sells: [[10, 3]] }, { hash_name: "a", book_at: AT, sells: [[1, 1]] }]);
  const live = (items: ReturnType<typeof it>[], at: number | null = T + 600_000) => liveOffers(items, graded, book, at).map((o) => [o.hash, o.grade, o.cents, o.n, o.seen]);
  test("prezzo uguale, con il margine del cambio: restano come letti, le carte con il grado", () => {
    assert.deepEqual(live([it("a", 102), it("e", 10)]), [["a", "8", 100, 1, null], ["a", "9", 200, 1, null], ["e", null, 10, 3, null]]);
  });
  test("prezzo salito: quello più basso è stato venduto", () => assert.deepEqual(live([it("a", 200)]), [["a", "9", 200, 1, null]]));
  test("prezzo sceso: in testa quello nuovo; senza l'ora del cambio, c'era già all'ultimo giro", () => assert.deepEqual(live([it("a", 60)])[0], ["a", null, 60, 1, -T - 600_000]));
  test("prezzo fra due annunci letti: via il primo, dentro il nuovo", () => assert.deepEqual(live([it("a", 150)]), [["a", null, 150, 1, -T - 600_000], ["a", "9", 200, 1, null]]));
  test("annunci letti dopo il giro dei prezzi: valgono loro", () => assert.equal(live([it("a", 60)], T - 1)[0][2], 100));
  test("senza offerte niente righe; mai letto: solo il prezzo più basso, già lì all'ultimo giro", () => assert.deepEqual(live([it("a", null), it("z", 7)]), [["z", null, 7, 1, -T - 600_000]]));
});

describe("quando è comparso", () => {
  const H = 3_600_000;
  test("altri oggetti: l'ora del prezzo; due prezzi uniti tengono la più recente; un'ora negativa = c'era già", () => {
    const m = bookOffers([{ hash_name: "e", book_at: AT, sells: [[8, 1, -100], [8, 2, 50], [9, 1, -70], [10, 1]] }]).get("e")!;
    assert.deepEqual(m.offers.map((o) => [o.cents, o.n, o.seen]), [[8, 3, 50_000], [9, 1, -70_000], [10, 1, null]]);
  });
  test("prezzo nuovo visto dal giro: l'ora in cui è cambiato, non quella dell'ultimo giro", () => {
    const book = bookOffers([{ hash_name: "e", book_at: AT, sells: [[10, 3, 1]] }]);
    const at = new Date(T + 120_000).toISOString();
    assert.equal(liveOffers([{ ...it("e", 7), price_at: at }], new Map(), book, T + 600_000)[0].seen, T + 120_000);
  });
  test("fasce: ultima ora, 6 ore, 24 ore, di più, c'era già", () => {
    assert.deepEqual([...OFFER_BANDS], [1, 6, 24]);
    assert.deepEqual([T, T - H + 1, T - H, T - 6 * H, T - 24 * H, -T, null].map((s) => offerBand(s, T)), [0, 0, 1, 2, 3, 4, 4]);
  });
  test("dal più recente: prima chi ha un'ora precisa, poi chi c'era già, in fondo chi non si sa", () => {
    const r = [null, -T, T - H, -(T - H), T].map((seen, i) => ({ title: "x", cents: i, seen, n: 1 }));
    assert.deepEqual(sortOffers(r, "new", "it").map((x) => x.cents), [4, 2, 1, 3, 0]);
    const bands = sortOffers(r, "new", "it").map((x) => offerBand(x.seen, T));
    assert.deepEqual(bands, [...bands].sort());
  });
});

describe("da quando può essere in vendita", () => {
  const MIN = 60_000;
  const span = (ageMin: number, gap: number | null) => seenSpan(T - ageMin * MIN, gap, T);
  test("il limite arriva da tutte e due le fonti, solo accanto a un'ora di ritrovamento", () => {
    const g = gradedOffers([{ hash_name: "a", read_at: AT, offers: [["1", "8", 1, 7200, 3600], ["2", "8", 2, 7200], ["3", "8", 3, -7200, 3600], ["4", "8", 4, 3600, 7200]] }]).get("a")!;
    assert.deepEqual(g.offers.map(seenGap), [60, null, null, null]);
    const b = bookOffers([{ hash_name: "e", book_at: AT, sells: [[8, 1, 100, 40], [8, 2, 7200, 3600], [9, 1, 7200]] }]).get("e")!;
    assert.deepEqual(b.offers.map((o) => [o.n, seenGap(o)]), [[3, 60], [1, null]]);
  });
  test("prezzo nuovo visto dal giro: al giro prima non c'era", () => {
    const [o] = liveOffers([{ ...it("z", 7), price_at: AT }], new Map(), new Map(), T + 600_000);
    assert.equal(seenGap(o), 10);
  });
  test("i minuti solo quando li sappiamo: tre Bullseye trovate dopo tre ore sono «ultime 3 h», non «5 minuti fa»", () => {
    assert.deepEqual(span(5, 2), { kind: "at" });
    assert.deepEqual(span(5, 175), { kind: "within", n: 3, unit: "h" });
    assert.deepEqual(span(5, 31), { kind: "within", n: 40, unit: "min" });
    assert.deepEqual(span(200, 175), { kind: "between", a: 3, b: 7 });
    assert.deepEqual(span(60, 45), { kind: "between", a: 1, b: 2 });
    assert.deepEqual(span(1200, 175), { kind: "at" }, "dopo venti ore tre ore non contano");
    assert.deepEqual(span(5, null), { kind: "found" });
    assert.deepEqual(span(-1, 175), { kind: "within", n: 3, unit: "h" }, "orologio indietro");
  });
  test("dal più recente: una riga «ultime 3 h» non passa davanti a una messa due minuti fa", () => {
    const now = 1_797_000_000;
    const rows = [[60, 175], [120, 2], [2400, 2], [30, null]].map(([ago, gap], i) => ({ cents: i, title: "x", seen: surelySince(now - ago!, gap) }));
    assert.deepEqual(sortOffers(rows, "new", "it").map((x) => x.cents), [3, 1, 2, 0]);
    assert.equal(offerBand(rows[0].seen! * 1000, now * 1000), 1, "trovata adesso ma forse di tre ore fa: non è dell'ultima ora");
    assert.equal(surelySince(null, null), null);
    assert.equal(surelySince(-5, null), -5, "c'era già");
  });
  test("blocco DA QUANDO PUO ESSERE IN VENDITA: una volta, dopo market-watch e il cambio, nessun permesso nuovo", () => {
    const sql = fs.readFileSync(new URL("../../../supabase/schema.sql", import.meta.url), "utf8").replaceAll("\r\n", "\n");
    const title = "-- ===== 17/12/2026: DA QUANDO PUO ESSERE IN VENDITA =====";
    assert.equal(sql.split(title).length, 2);
    assert.ok(sql.indexOf(title) > sql.indexOf("-- ===== 17/12/2026: BOT DEGLI ANNUNCI =====") && sql.indexOf(title) > sql.indexOf("-- ===== 17/12/2026: CAMBIO DI STEAM ====="));
    const rest = sql.slice(sql.indexOf(title));
    const next = rest.indexOf("\n-- ===== ", 10);
    const block = next < 0 ? rest : rest.slice(0, next);
    assert.doesNotMatch(block, /^\s*(grant|revoke)|security definer/im);
    // i trigger dello stesso momento partono in ordine alfabetico
    assert.ok("market_grades_seen" < "market_grades_since" && "market_depth_seen" < "market_depth_since");
  });
});

describe("ordine e riepilogo", () => {
  const rows = [{ title: "Bea", cents: 30, seen: null, n: 1 }, { title: "Ada", cents: 50, seen: 2, n: 1 }, { title: "Cid", cents: 10, seen: null, n: 4 }, { title: "Ada", cents: 20, seen: 9, n: 1 }];
  const by = (s: (typeof OFFER_SORTS)[number]) => sortOffers(rows, s, "it").map((r) => r.cents);
  test("più recenti prima, poi dal meno caro", () => assert.deepEqual(by("new"), [20, 50, 10, 30]));
  test("prezzo e nome", () => assert.deepEqual([by("low"), by("high"), by("name")], [[10, 20, 30, 50], [50, 30, 20, 10], [20, 50, 30, 10]]));
  test("il prezzo di mezzo conta i pezzi", () => {
    assert.deepEqual(offerStats(rows), { n: 7, low: 10, median: 10 });
    assert.deepEqual(offerStats([]), { n: 0, low: null, median: null });
  });
});

describe("testi e SQL", () => {
  const flat = (o: unknown, p = ""): [string, string][] => (typeof o === "string" ? [[p, o]] : Object.entries(o as object).flatMap(([k, v]) => flat(v, `${p}.${k}`)));
  const ph = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
  test("otto lingue con le stesse chiavi, gli stessi segnaposto e le misure per Google", () => {
    assert.deepEqual(Object.keys(marketOfferLabels).sort(), ["de", "en", "es", "fr", "it", "pt", "ru", "zh-cn"]);
    const en = flat(marketOfferLabels.en);
    for (const [locale, l] of Object.entries(marketOfferLabels)) {
      assert.deepEqual(flat(l).map(([k, v]) => [k, ph(v)]), en.map(([k, v]) => [k, ph(v)]), locale);
      assert.ok(l.meta.title.includes("Origins TCG") && l.meta.title.length <= 60, locale);
      assert.ok(l.meta.description.length >= 120 && l.meta.description.length <= 158, `${locale} ${l.meta.description.length}`);
    }
    const fr = flat(marketOfferLabels.fr).map(([, v]) => v).join("\n");
    assert.doesNotMatch(fr, / [:;?!]/);
    assert.doesNotMatch(fr, /[A-Za-zÀ-ÿ)}][:;?!]/);
  });
  test("blocco ANNUNCI: una volta, dopo i prezzi per grado, scrive solo la funzione con il segreto, stesso tetto del codice", () => {
    const sql = fs.readFileSync(new URL("../../../supabase/schema.sql", import.meta.url), "utf8");
    const title = "-- ===== 13/12/2026: ANNUNCI DEL MERCATO =====";
    assert.equal(sql.split(title).length, 2);
    assert.ok(sql.indexOf(title) > sql.indexOf("-- ===== 13/12/2026: PREZZI PER GRADO DEL MERCATO ====="));
    const rest = sql.slice(sql.indexOf(title));
    const next = rest.indexOf("\n-- ===== ", 10);
    const block = next < 0 ? rest : rest.slice(0, next);
    assert.ok(block.includes(`jsonb_array_length(v_it -> 'offers') > ${OFFERS_MAX}`));
    assert.match(block, /if not public\.notify_key_ok\(p_key\) then raise exception 'forbidden'/);
    assert.doesNotMatch(block, /grant (insert|update|delete|all)/i);
    assert.equal(block.split("security definer").length, 2);
  });
  test("il segno accanto al prezzo: si muove solo l'offerta più bassa del pezzo", () => {
    assert.deepEqual([tickOf(5, 4), tickOf(4, 5), tickOf(5, 5), tickOf(null, 5), tickOf(5, null), tickOf(5, undefined)], ["up", "down", "same", null, null, null]);
    assert.deepEqual([offerTick(30, 30, "down"), offerTick(90, 30, "down"), offerTick(30, 30, null), offerTick(90, 30, null)], ["down", "same", null, null]);
  });
  test("blocco PREZZO DEL CONTROLLO PRECEDENTE: una volta, dopo la tabella dei pezzi, nessun permesso nuovo", () => {
    const sql = fs.readFileSync(new URL("../../../supabase/schema.sql", import.meta.url), "utf8");
    const title = "-- ===== 13/12/2026: PREZZO DEL CONTROLLO PRECEDENTE =====";
    assert.equal(sql.split(title).length, 2);
    const rest = sql.slice(sql.indexOf(title));
    const next = rest.indexOf("\n-- ===== ", 10);
    const block = next < 0 ? rest : rest.slice(0, next);
    assert.doesNotMatch(block, /^\s*(grant|revoke)|security definer/im);
    assert.match(block, /before update of last_seen on public\.market_items/);
  });
});

test("grado dell'offerta più bassa, quello del Tabellone: «?» se la carta non è ancora letta, niente per gli altri oggetti", () => {
  const o = (hash: string, grade: string | null, cents: number) => ({ hash, grade, cents, n: 1, seen: null });
  assert.deepEqual([...lowGrades([o("a_unique", "9", 200), o("a_unique", "3.5", 100), o("b_unique", null, 50), o("b_unique", "10", 60), o("c_unique", null, 40), o("c_unique", "8", 40), o("Emote", null, 5)])], [["a_unique", "3.5"], ["b_unique", "?"], ["c_unique", "8"]]);
});
