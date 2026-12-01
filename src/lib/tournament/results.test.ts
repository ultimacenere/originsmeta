/**
 * Pareggio, doppia sconfitta e quota d'iscrizione (02/12/2026, results.ts, entryFee.ts, drawFeeLabels.ts): regole uguali
 * al blocco "02/12/2026: PAREGGIO, DOPPIA SCONFITTA E QUOTA D'ISCRIZIONE" di supabase/schema.sql, classifica con i
 * pareggi, doppia sconfitta nella doppia eliminazione e testi nelle otto lingue. `npm test`. La prova sul database vero
 * (o su PGlite) è scripts/draw-dry-run.mjs.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
// TypeScript segnala TS5097 sulle righe seguenti e le ignoriamo apposta, come in src/lib/deckrules.test.ts.
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { DOUBLE_LOSS_NOTE, DRAW_NOTE, RESULT_RPC_ERRORS, drawAllowed, drawGameOptions, isDoubleLoss, isDraw, validDrawGames } from "./results.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { ENTRY_FEE_MAX, PAYPAL_URL_MAX, PAYPAL_URL_RE, cleanEntryFee, cleanPayPal, entryFeeOf } from "./entryFee.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { DRAW_POINTS, WIN_POINTS, standings, type FormatMatch } from "./formats.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { deCreate, deDoubleLoss, deReady, deReport } from "./doubleElim.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { drawFeeLabels } from "./drawFeeLabels.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { formatLabels } from "./formatLabels.ts";

const MARK = "-- ===== 02/12/2026: PAREGGIO, DOPPIA SCONFITTA E QUOTA D'ISCRIZIONE =====";
const schema = readFileSync(new URL("../../../supabase/schema.sql", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const block = schema.slice(schema.indexOf(MARK));
const flat = block.replace(/\s+/g, " ");

describe("regole uguali al database", () => {
  test("il blocco c'è, è in fondo e ridefinisce le funzioni dei risultati", () => {
    assert.ok(schema.includes(MARK));
    for (const fn of ["tm_propagate", "tm_de_propagate", "tm_de_side_void", "tm_standings", "tm_swiss_round", "set_match_result", "finish_tournament"]) {
      assert.ok(schema.lastIndexOf(`create or replace function public.${fn}(`) > schema.indexOf(MARK), `${fn} non è ridefinita nel blocco`);
    }
  });
  test("le funzioni dello staff controllano lo staff e non sono per l'anonimo", () => {
    for (const [fn, sig] of [
      ["set_match_draw", "uuid, int"],
      ["set_match_double_loss", "uuid"],
      ["tournament_set_paid", "uuid, uuid, boolean"],
    ]) {
      const body = block.slice(block.indexOf(`create or replace function public.${fn}(`));
      assert.ok(body.slice(0, 1400).includes("public.is_tournament_staff("), fn);
      assert.ok(block.includes(`revoke all on function public.${fn}(${sig}) from public, anon;`), fn);
      assert.ok(block.includes(`grant execute on function public.${fn}(${sig}) to authenticated;`), fn);
    }
    for (const fn of ["tm_se_feeder_void(uuid, int, int)", "tm_se_settle(uuid)", "tm_undo_double_loss(public.tournament_matches)"]) {
      assert.ok(block.includes(`revoke all on function public.${fn} from public, anon, authenticated;`), fn);
    }
  });
  test("segni e punti come l'SQL", () => {
    assert.equal(DRAW_NOTE, "draw");
    assert.equal(DOUBLE_LOSS_NOTE, "double_loss");
    assert.equal(WIN_POINTS, 3);
    assert.equal(DRAW_POINTS, 1);
    assert.ok(flat.includes("greatest((base.wins * 3 + base.draws)::numeric / (3 * base.played), 0.33)"));
    assert.ok(flat.includes("pct.wins * 3 + pct.draws as points"));
    assert.ok(flat.includes("note = 'draw'"));
    assert.ok(flat.includes("note = 'double_loss'"));
    assert.ok(flat.includes("if m.stage is null or m.stage not in ('swiss', 'group') then raise exception 'draw_not_allowed'"));
    assert.ok(flat.includes("if games is null or games < 0 or games >= need then raise exception 'bad_score'"));
    for (const e of RESULT_RPC_ERRORS) assert.ok(block.includes(`raise exception '${e}'`), e);
  });
  test("quota e link come i vincoli", () => {
    assert.ok(flat.includes(`char_length(entry_fee) between 1 and ${ENTRY_FEE_MAX}`));
    assert.ok(flat.includes(`char_length(paypal_url) <= ${PAYPAL_URL_MAX}`));
    // la regex del database è quella del sito, senza le barre del JavaScript
    const sqlRe = flat.match(/paypal_url ~ '([^']+)'/)?.[1];
    assert.equal(sqlRe, PAYPAL_URL_RE.source.replace(/\\\//g, "/"));
    assert.ok(flat.includes("paypal_url is null or (entry_fee is not null"));
  });
  test("pagamenti: nessuna scrittura diretta, lettura solo dello staff e di sé", () => {
    assert.ok(flat.includes("revoke all on table public.tournament_payments from public, anon, authenticated;"));
    assert.ok(flat.includes("grant select on table public.tournament_payments to authenticated;"));
    assert.ok(flat.includes("using (user_id = auth.uid() or public.is_tournament_staff(tournament_id))"));
  });
});

describe("pareggio e doppia sconfitta", () => {
  const m = (over: Partial<{ status: string; winner: string | null; note: string | null }>) => ({ status: "confirmed", winner: null, note: null, ...over });
  test("riconoscere le righe", () => {
    assert.ok(isDraw(m({ note: "draw" })));
    assert.ok(!isDraw(m({ note: "draw", winner: "a" })));
    assert.ok(!isDraw(m({ note: "draw", status: "pending" })));
    assert.ok(isDoubleLoss(m({ note: "double_loss" })));
    assert.ok(!isDoubleLoss(m({ note: "no_show", winner: "a" })));
  });
  test("pareggio solo in svizzera e nei gironi, con meno vittorie di quelle che servono", () => {
    assert.ok(drawAllowed("swiss") && drawAllowed("group"));
    for (const s of [null, undefined, "upper", "lower", "champion"]) assert.ok(!drawAllowed(s));
    assert.deepEqual(drawGameOptions(1), [0]);
    assert.deepEqual(drawGameOptions(2), [0, 1]);
    assert.deepEqual(drawGameOptions(3), [0, 1, 2]);
    assert.ok(validDrawGames(2, 1) && !validDrawGames(2, 2) && !validDrawGames(2, -1) && !validDrawGames(2, 0.5));
  });
  test("classifica: pareggio 1 punto a testa, doppia sconfitta 0 e una sconfitta, % di vittorie sui punti", () => {
    const ms: FormatMatch[] = [
      { round: 1, position: 0, stage: "swiss", player_a: "a", player_b: "b", winner: null, score_a: 1, score_b: 1, status: "confirmed", note: "draw" },
      { round: 1, position: 1, stage: "swiss", player_a: "c", player_b: "d", winner: null, score_a: 0, score_b: 0, status: "confirmed", note: "double_loss" },
      { round: 2, position: 0, stage: "swiss", player_a: "a", player_b: "e", winner: "a", score_a: 2, score_b: 0, status: "confirmed" },
      // una partita aperta senza vincitore non conta
      { round: 2, position: 1, stage: "swiss", player_a: "b", player_b: "f", winner: null, score_a: null, score_b: null, status: "pending" },
    ];
    const by = Object.fromEntries(standings(ms, { dropped: ["c", "d"] }).map((r) => [r.user_id, r]));
    assert.equal(by.a.points, 4);
    assert.deepEqual([by.a.wins, by.a.draws, by.a.losses, by.a.played], [1, 1, 0, 2]);
    assert.equal(by.a.mw, Math.round((4 / 6) * 1e6) / 1e6);
    assert.equal(by.b.points, 1);
    assert.equal(by.b.mw, 0.333333);
    assert.equal(by.b.played, 1);
    assert.deepEqual([by.c.points, by.c.losses, by.c.draws, by.c.dropped], [0, 1, 0, true]);
    assert.equal(by.c.omw, 0.33); // l'avversario è D, 0 punti: minimo 33%
    assert.equal(by.a.gw, Math.round((3 / 4) * 1e6) / 1e6);
    assert.ok(!by.f);
  });
  test("doppia eliminazione: dopo una doppia sconfitta nessuna partita resta ferma e i due non compaiono più", () => {
    const ids = Array.from({ length: 16 }, (_, i) => `p${i}`);
    const { plan, matches } = deCreate(ids, 1, 2);
    let first = true;
    const out = new Map<string, number>();
    for (let guard = 0; guard < 100; guard++) {
      const ready = deReady(matches);
      if (!ready.length) break;
      for (const x of ready) {
        if (first || x.position % 3 === 0) {
          out.set(x.player_a as string, x.round);
          out.set(x.player_b as string, x.round);
          deDoubleLoss(plan, matches, x);
          first = false;
        } else deReport(plan, matches, x, true);
      }
    }
    assert.ok(matches.every((x: { status: string }) => x.status !== "pending"));
    // il percorso di un giocatore va per turni crescenti (i perdenti hanno i numeri dopo i vincenti): dopo la doppia sconfitta più niente
    const after = (u: string | null, r: number) => Boolean(u && out.has(u) && r > (out.get(u) as number));
    const later = matches.filter((x: { round: number; player_a: string | null; player_b: string | null }) => after(x.player_a, x.round) || after(x.player_b, x.round));
    assert.equal(later.length, 0);
  });
});

describe("quota d'iscrizione e link PayPal", () => {
  test("quota: testo libero, spazi uniti, niente < > né caratteri di controllo", () => {
    assert.deepEqual(cleanEntryFee(""), { ok: true, value: null });
    assert.deepEqual(cleanEntryFee("  5   €  "), { ok: true, value: "5 €" });
    assert.deepEqual(cleanEntryFee("x".repeat(ENTRY_FEE_MAX)), { ok: true, value: "x".repeat(ENTRY_FEE_MAX) });
    assert.equal(cleanEntryFee("x".repeat(ENTRY_FEE_MAX + 1)).ok, false);
    assert.equal(cleanEntryFee("<b>5</b>").ok, false);
    assert.equal(cleanEntryFee("5\u0007").ok, false);
  });
  test("link: solo https verso PayPal, con un percorso", () => {
    const ok = (s: string, want: string) => assert.deepEqual(cleanPayPal(s), { ok: true, value: want }, s);
    ok("paypal.me/nome", "https://paypal.me/nome");
    ok("https://www.paypal.me/nome/5EUR", "https://www.paypal.me/nome/5EUR");
    ok("HTTPS://PayPal.Me/Nome", "https://paypal.me/Nome");
    ok("https://www.paypal.com/paypalme/nome", "https://www.paypal.com/paypalme/nome");
    ok("https://www.paypal.com/donate/?hosted_button_id=ABC123", "https://www.paypal.com/donate/?hosted_button_id=ABC123");
    ok("https://py.pl/abc", "https://py.pl/abc");
    ok("https://paypal.me/nome#x", "https://paypal.me/nome");
    assert.deepEqual(cleanPayPal(""), { ok: true, value: null });
    for (const bad of ["http://paypal.me/nome", "https://paypal.me/", "https://paypal.me", "https://evil.com/paypal.me/x", "https://paypal.me.evil.com/x", "https://paypa1.me/x", "https://user:pw@paypal.me/x", "https://paypal.me:444/x", "javascript:alert(1)", "https://paypal.me/a b", "https://sub.paypal.com/x"]) {
      assert.equal(cleanPayPal(bad).ok, false, bad);
    }
    for (const s of ["paypal.me/nome", "https://www.paypal.com/ncp/payment/XYZ", "https://paypal.me/n%C3%B6me"]) {
      const c = cleanPayPal(s);
      assert.ok(c.ok && c.value && PAYPAL_URL_RE.test(c.value), s);
    }
  });
  test("quota da mostrare", () => {
    assert.equal(entryFeeOf(null), null);
    assert.equal(entryFeeOf({ entry_fee: "  ", paypal_url: "https://paypal.me/x" }), null);
    assert.deepEqual(entryFeeOf({ entry_fee: "5 €", paypal_url: null }), { entry_fee: "5 €", paypal_url: null });
  });
});

describe("testi nelle otto lingue", () => {
  const keys = (o: unknown, p = ""): string[] =>
    Object.entries(o as Record<string, unknown>).flatMap(([k, v]) => (typeof v === "object" && v ? keys(v, `${p}${k}.`) : [`${p}${k}`]));
  const leaf = (o: unknown, path: string) => path.split(".").reduce((x: unknown, k) => (x as Record<string, unknown>)[k], o) as string;
  const holes = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
  test("stesse chiavi e stessi segnaposto dell'inglese, niente testi vuoti", () => {
    assert.deepEqual(Object.keys(drawFeeLabels).sort(), ["de", "en", "es", "fr", "it", "pt", "ru", "zh-cn"]);
    const ref = keys(drawFeeLabels.en);
    for (const [loc, l] of Object.entries(drawFeeLabels)) {
      assert.deepEqual(keys(l), ref, loc);
      for (const k of ref) {
        assert.ok(leaf(l, k).trim(), `${loc}.${k}`);
        assert.equal(holes(leaf(l, k)), holes(leaf(drawFeeLabels.en, k)), `${loc}.${k}`);
      }
    }
  });
  test("ogni errore delle RPC ha il suo testo", () => {
    for (const l of Object.values(drawFeeLabels)) for (const e of [...RESULT_RPC_ERRORS, "resultsOff", "feeOff", "entryFee", "paypal", "paypalNeedsFee"]) assert.ok((l as { errors: Record<string, string> }).errors[e], e);
  });
  test("l'avviso dice in ogni lingua chi incassa: l'organizzatore, mai OriginsMeta", () => {
    for (const [loc, l] of Object.entries(drawFeeLabels)) {
      assert.ok((l as typeof drawFeeLabels.en).fee.disclaimer.includes("OriginsMeta"), loc);
      assert.ok((l as typeof drawFeeLabels.en).fee.disclaimer.includes("{name}"), loc);
    }
  });
  test("francese con lo spazio insecabile prima di : ; ? !", () => {
    const all = keys(drawFeeLabels.fr).map((k) => leaf(drawFeeLabels.fr, k)).join("\n");
    assert.ok(!/ [:;?!]/.test(all), "spazio normale prima della punteggiatura doppia");
    assert.ok(!/[^ \s][;?!]/.test(all.replace(/https?:\S+/g, "")), "punteggiatura doppia senza spazio");
  });
  test("pareggio e doppia sconfitta nella classifica in ogni lingua", () => {
    for (const [loc, l] of Object.entries(formatLabels)) {
      const f = l as typeof formatLabels.en;
      assert.ok(f.drawTag && f.doubleLossTag, loc);
      assert.equal(f.colRecord.split("–").length, 3, loc);
    }
  });
});
