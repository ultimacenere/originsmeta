/**
 * Prezzi per grado del Mercato (13/12/2026): `node --test src/lib/market/grades.test.ts` (in `npm test`). Offerte di Steam
 * nella forma vera letta il 13/12/2026, righe del database, testi nelle otto lingue, blocco SQL uguale al codice.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, test } from "node:test";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { DEPTH_GAP_MS, DEPTH_REQUESTS_PER_RUN, GRADE_RE, GRADE_REQUESTS_PER_RUN, LISTINGS_PAGE, MARKET_SOURCES, gradeOf, listingsUrl, offerRows, parseListings } from "./market.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { attachGrades, gradeName, gradeRows, lowGradeOf, ticketGrades } from "./grades.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { marketGradeLabels } from "../marketGradeLabels.ts";
import type { MarketEntry } from "./filters";

const html = (grade: string) => [
  { type: "text", value: "This item has special properties not displayed here." },
  { type: "html", value: `<br><div id="accessory_info" name="accessory_info"\n\t\ttitle="grade" \n\t\tstyle="border: 2px"><center><img src="x"><br>\n\t\tgrade: ${grade}\n\t\t</center></div>` },
];
const listing = (id: string, grade: string | null, unPrice: number, unFee: number, eCurrency = 3) => ({ listingid: id, unPrice, unFee, eCurrency, description: { descriptions: grade ? html(grade) : [{ type: "text", value: "x" }] } });

describe("offerte di Steam", () => {
  test("indirizzo: un oggetto con appid, nome e partenza", () => {
    assert.deepEqual(JSON.parse(new URL(listingsUrl(MARKET_SOURCES.origins, "A & B_unique", 20)).searchParams.get("qp")!), [{ appid: 4429430, strItemName: "A & B_unique", start: 20 }]);
  });
  test("gradi: numeri, mezzi, Enhanced, S, nessuno; uno sconosciuto è null", () => {
    assert.deepEqual(["Grade 8", "Grade 9.5", "Grade 10", "Grade 10 Enhanced", "Grade S"].map((g) => gradeOf(html(g))), ["8", "9.5", "10", "10E", "S"]);
    // dal 20/12/2026 Steam lo scrive in testo semplice
    const bb = (g: string) => [{ type: "bbcode", value: `Grade: ${g}` }, { type: "bbcode", value: "Id: 69\nPrestige I Mary variant. Art by X." }];
    assert.deepEqual(["Grade 8", "Grade 9.5", "Grade 10", "Grade 10 Enhanced", "Grade S"].map((g) => gradeOf(bb(g))), ["8", "9.5", "10", "10E", "S"]);
    assert.equal(gradeOf(bb("Grade Boh")), null);
    assert.equal(gradeOf([{ type: "bbcode", value: "A card with a high grade: rare" }]), "-");
    assert.equal(gradeOf([{ value: "niente" }]), "-");
    assert.equal(gradeOf(undefined), "-");
    assert.equal(gradeOf(html("Grade Boh")), null);
    assert.equal(gradeOf(html("Grade 11")), null);
  });
  test("prezzo che paga chi compra, dalla meno cara, offerta doppia contata una volta, grado illeggibile \"?\"", () => {
    const json = { data: { eResult: 1, more: true, total_count: 47, listings: [listing("1", "Grade 8", 54, 7), listing("2", "Grade 10", 261, 39), listing("3", "Grade Boh", 60, 8), listing("4", null, 10, 2)] } };
    const p = parseListings(json)!;
    assert.deepEqual([p.currency, p.total, p.more, p.seen], ["EUR", 47, true, 4]);
    assert.deepEqual(offerRows([...p.rows, p.rows[0]]), [["4", "-", 12], ["1", "8", 61], ["3", "?", 68], ["2", "10", 300]]);
  });
  test("Steam occupato, valute miste o sconosciute, forma diversa: null", () => {
    assert.equal(parseListings({ data: { eResult: 10, listings: [], total_count: 0 } }), null);
    assert.equal(parseListings({ data: { eResult: 1, total_count: 2, listings: [listing("1", null, 1, 1), listing("2", null, 1, 1, 1)] } }), null);
    assert.equal(parseListings({ data: { eResult: 1, total_count: 1, listings: [listing("1", null, 1, 1, 18)] } }), null);
    for (const bad of [null, {}, { data: {} }]) assert.equal(parseListings(bad), null);
  });
  test("ritmo: il giro resta negli 8 minuti del PC e sotto le 200 richieste l'ora a Steam", () => {
    assert.equal(LISTINGS_PAGE, 20);
    assert.ok(240 + (GRADE_REQUESTS_PER_RUN * DEPTH_GAP_MS) / 1000 < 7 * 60);
    // 6 richieste per i prezzi, quelle per vendite e ordini, poi i gradi; sei giri l'ora
    assert.ok((6 + DEPTH_REQUESTS_PER_RUN + GRADE_REQUESTS_PER_RUN) * 6 <= 200);
  });
});

describe("pagine", () => {
  const row = { hash_name: "a_unique", grades: [["1", 90, 1], ["10", "300", 2], ["10E", 900, 1], ["boh", 1, 1], ["8", 0, 1], ["S", 5000, 1]], total: 5, read: 5, read_at: "2026-12-13T12:00:00+00:00" };
  test("righe: ordinate dal grado più alto, sporche fuori, mai lette fuori", () => {
    const [r] = gradeRows([row, null, { ...row, read_at: null }, { hash_name: "x" }]);
    assert.deepEqual(r.grades.map((g) => [g.grade, g.price]), [["S", 5000], ["10E", 900], ["10", 300], ["1", 90]]);
    assert.equal(gradeRows([row, { ...row, read_at: null }]).length, 1);
    assert.deepEqual(gradeRows("x"), []);
  });
  test("cartellino: Enhanced 10, 10 e 1; niente gradi se il pezzo non è in vendita o ha solo copie senza grado", () => {
    const e = (hash: string, price: number | null) => ({ hash, price }) as unknown as MarketEntry;
    const rows = gradeRows([row, { ...row, hash_name: "b_unique", grades: [["-", 10, 3]] }]);
    const [a, sold, b, none] = attachGrades([e("a_unique", 90), e("a_unique", null), e("b_unique", 10), e("c", 4)], rows);
    assert.deepEqual(ticketGrades(a).map((g) => g.grade), ["10E", "10", "1"]);
    for (const x of [sold, b, none]) assert.equal(x.grades, null);
    assert.deepEqual(ticketGrades(none), []);
  });
  test("grado della copia più bassa: quello che arriva al prezzo di adesso, niente se l'offerta è nuova", () => {
    const g = [{ grade: "10", price: 180, listings: 1 }, { grade: "8.5", price: 32, listings: 1 }, { grade: "6", price: 32, listings: 1 }, { grade: "5", price: 20, listings: 1 }];
    assert.equal(lowGradeOf(g, 32), "8.5");
    assert.equal(lowGradeOf(g, 20), "5");
    assert.equal(lowGradeOf(g, 15), null);
    assert.equal(lowGradeOf(g, 100), null);
    assert.equal(lowGradeOf(g, null), null);
    assert.equal(lowGradeOf(undefined, 32), null);
  });
});

describe("testi e SQL", () => {
  const ph = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
  test("otto lingue con le stesse chiavi e gli stessi segnaposto", () => {
    assert.deepEqual(Object.keys(marketGradeLabels).sort(), ["de", "en", "es", "fr", "it", "pt", "ru", "zh-cn"]);
    for (const [locale, l] of Object.entries(marketGradeLabels)) {
      assert.deepEqual(Object.keys(l), Object.keys(marketGradeLabels.en), locale);
      for (const [k, v] of Object.entries(l)) assert.equal(ph(v), ph(marketGradeLabels.en[k as keyof typeof l]), `${locale}.${k}`);
    }
    assert.doesNotMatch(Object.values(marketGradeLabels.fr).join("\n"), / [:;?!]/);
    assert.equal(gradeName("10E", marketGradeLabels.it), "Enhanced 10");
    assert.equal(gradeName("9.5", marketGradeLabels.it), "Grado 9.5");
    assert.equal(gradeName("-", marketGradeLabels.it), "Senza grado");
    assert.equal(gradeName("?", marketGradeLabels.it), marketGradeLabels.it.unread);
  });
  test("blocco PREZZI PER GRADO: una volta, dopo le vendite, stessi gradi del codice, scrive solo la funzione con il segreto", () => {
    const sql = fs.readFileSync(new URL("../../../supabase/schema.sql", import.meta.url), "utf8");
    const title = "-- ===== 13/12/2026: PREZZI PER GRADO DEL MERCATO =====";
    assert.equal(sql.split(title).length, 2);
    assert.ok(sql.indexOf(title) > sql.indexOf("-- ===== 13/12/2026: VENDITE E ORDINI DEL MERCATO ====="));
    const rest = sql.slice(sql.indexOf(title));
    const next = rest.indexOf("\n-- ===== ", 10);
    const block = next < 0 ? rest : rest.slice(0, next);
    assert.ok(block.includes(`!~ '${GRADE_RE.source}'`));
    assert.match(block, /if not public\.notify_key_ok\(p_key\) then raise exception 'forbidden'/);
    assert.doesNotMatch(block, /grant (insert|update|delete|all)/i);
    assert.equal(block.split("security definer").length, 2);
    for (const t of ["market_grades", "market_grades_daily"]) assert.match(block, new RegExp(`alter table public\\.${t} enable row level security`));
  });
});
