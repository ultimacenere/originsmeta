/**
 * Test degli avvisi di prezzo del Mercato (alerts.ts, 09/12/2026): `node --test src/lib/market/alerts.test.ts`.
 * - Quando scatta un avviso (evaluateAlert): soglia in percento e in centesimi, verso, pausa, riferimento mancante.
 * - Prezzi per fonte e valuta (Steam in dollari, Shop in euro, "any" = il più basso; avvisi sulla carta).
 * - Che cosa si può salvare (POST e PATCH dell'API), indirizzi push ammessi, testo della notifica push.
 * - Limiti uguali al blocco "09/12/2026: AVVISI DI PREZZO" di supabase/schema.sql; testi in otto lingue; rotte, test e
 *   documentazione al loro posto.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  ABS_MAX,
  AVG_MAX,
  AVG_MIN,
  ALERT_COOLDOWN_MAX,
  ALERT_COOLDOWN_MIN,
  ALERT_COOLDOWNS,
  ALERT_LANGS,
  MARKET_ALERT_MAX,
  PCT_MAX,
  PCT_MIN,
  PUSH_SUBSCRIPTION_MAX,
  alertFromRow,
  alertPath,
  apiAlert,
  buildPriceIndex,
  currentAlertPrice,
  dealPushMessage,
  evaluateAlert,
  isPushEndpoint,
  lowestPrice,
  parseAlertInput,
  parseAlertPatch,
  parsePushSubscription,
  patchClearsBaseline,
  patchNeedsRebase,
  piecePrice,
  pushMessage,
  thresholdOk,
  type MarketAlert,
  // @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
} from "./alerts.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { marketAlertLabels } from "../marketAlertLabels.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { NOTIFICATION_KINDS, isSafeTarget, marketTargetOf, notificationHref } from "../community/notifications.ts";
import { sqlStatements } from "../../../scripts/schema-guard.mjs";

const NOW = Date.parse("2026-12-09T12:00:00Z");

function alert(over: Partial<MarketAlert> = {}): MarketAlert {
  return {
    id: 7,
    game: "origins",
    scope: "item",
    hashName: "Dracula (Alpha) Unique",
    slug: "dracula-alpha-unique",
    card: "dracula",
    name: "Dracula (Alpha) Unique",
    source: "steam",
    kind: "pct",
    threshold: 10,
    direction: "both",
    currency: "USD",
    baseline: 1000,
    baselineAt: "2026-12-01T00:00:00Z",
    cooldownMinutes: 360,
    lang: "it",
    active: true,
    lastFiredAt: null,
    createdAt: "2026-12-01T00:00:00Z",
    updatedAt: "2026-12-01T00:00:00Z",
    ...over,
  };
}

describe("quando scatta un avviso", () => {
  const at = (price: number, source: "steam" | "shop" = "steam") => ({ price, source });
  test("percento: scatta da 10% in su, nei due versi, con 10% esatto compreso", () => {
    assert.equal(evaluateAlert(alert(), at(1100), NOW).action, "fire");
    assert.equal(evaluateAlert(alert(), at(900), NOW).action, "fire");
    assert.deepEqual(evaluateAlert(alert(), at(1099), NOW), { action: "skip", reason: "below" });
    const d = evaluateAlert(alert(), at(850), NOW);
    assert.equal(d.action, "fire");
    if (d.action === "fire") {
      assert.equal(d.direction, "down");
      assert.equal(d.delta, -150);
      assert.equal(d.pct, -15);
    }
    // 3 → 3,3: +10% con i decimali di virgola mobile
    assert.equal(evaluateAlert(alert({ baseline: 30 }), at(33), NOW).action, "fire");
  });
  test("importo: scatta quando la differenza in centesimi arriva alla soglia", () => {
    const a = alert({ kind: "abs", threshold: 50 });
    assert.equal(evaluateAlert(a, at(1050), NOW).action, "fire");
    assert.equal(evaluateAlert(a, at(950), NOW).action, "fire");
    assert.deepEqual(evaluateAlert(a, at(1049), NOW), { action: "skip", reason: "below" });
  });
  test("verso: solo discesa o solo salita", () => {
    assert.deepEqual(evaluateAlert(alert({ direction: "down" }), at(1500), NOW), { action: "skip", reason: "direction" });
    assert.equal(evaluateAlert(alert({ direction: "down" }), at(500), NOW).action, "fire");
    assert.deepEqual(evaluateAlert(alert({ direction: "up" }), at(500), NOW), { action: "skip", reason: "direction" });
    assert.deepEqual(evaluateAlert(alert(), at(1000), NOW), { action: "skip", reason: "unchanged" });
  });
  test("pausa dall'ultimo scatto, avviso in pausa, nessun prezzo", () => {
    const fired = new Date(NOW - 5 * 3600_000).toISOString();
    assert.deepEqual(evaluateAlert(alert({ lastFiredAt: fired }), at(2000), NOW), { action: "skip", reason: "cooldown" });
    assert.equal(evaluateAlert(alert({ lastFiredAt: fired, cooldownMinutes: 60 }), at(2000), NOW).action, "fire");
    assert.equal(evaluateAlert(alert({ lastFiredAt: new Date(NOW - 6 * 3600_000).toISOString() }), at(2000), NOW).action, "fire");
    assert.deepEqual(evaluateAlert(alert({ active: false }), at(2000), NOW), { action: "skip", reason: "inactive" });
    assert.deepEqual(evaluateAlert(alert(), null, NOW), { action: "skip", reason: "no_price" });
  });
  test("senza riferimento (nessuna offerta alla creazione) il primo prezzo diventa il riferimento, senza scatto", () => {
    assert.deepEqual(evaluateAlert(alert({ baseline: null }), at(700, "shop"), NOW), { action: "rebase", price: 700, source: "shop" });
    assert.deepEqual(evaluateAlert(alert({ baseline: 0 }), at(700), NOW), { action: "rebase", price: 700, source: "steam" });
  });
});

describe("prezzi per fonte e valuta", () => {
  const p = { steamUsd: 1250, steamGrade: "9", shop: { currency: "EUR" as const, offers: [{ grade: "9", price: 900 }] } };
  test("Steam in dollari, Shop in euro, cambio BCE (dollari per euro)", () => {
    assert.deepEqual(piecePrice("steam", p, "USD", 1.25), { price: 1250, source: "steam" });
    assert.deepEqual(piecePrice("steam", p, "EUR", 1.25), { price: 1000, source: "steam" });
    assert.deepEqual(piecePrice("shop", p, "EUR", 1.25), { price: 900, source: "shop" });
    assert.deepEqual(piecePrice("shop", p, "USD", 1.25), { price: 1125, source: "shop" });
    assert.equal(piecePrice("steam", p, "EUR", null), null, "senza cambio niente euro da Steam");
  });
  test("any: il più basso, a pari prezzo Steam; una fonte sola se l'altra non c'è", () => {
    assert.deepEqual(piecePrice("any", p, "EUR", 1.25), { price: 900, source: "shop" });
    assert.deepEqual(piecePrice("any", { ...p, steamUsd: 1125 }, "USD", 1.25), { price: 1125, source: "steam" });
    const avatar = { steamUsd: null, steamGrade: null, shop: { currency: "EUR" as const, offers: [{ grade: null, price: 900 }] } };
    assert.deepEqual(piecePrice("any", avatar, "EUR", 1.25), { price: 900, source: "shop" });
    assert.equal(piecePrice("shop", { steamUsd: 100, steamGrade: "9", shop: null }, "USD", 1.25), null);
  });
  test("any: mai un grado al posto di un altro (Frog Prince, 8.5 su Steam e 10E sullo Shop)", () => {
    const frog = { steamUsd: 32, steamGrade: "8.5", shop: { currency: "EUR" as const, offers: [{ grade: "5", price: 10 }, { grade: "10E", price: 4_000 }] } };
    assert.deepEqual(piecePrice("any", frog, "USD", 1.25), { price: 32, source: "steam" });
    assert.deepEqual(piecePrice("shop", frog, "EUR", 1.25), { price: 10, source: "shop" });
    // finite le copie su Steam, l'avviso aspetta invece di saltare a 40 €
    assert.equal(piecePrice("any", { ...frog, steamUsd: null, steamGrade: "?" }, "USD", 1.25), null);
    assert.deepEqual(piecePrice("any", { ...frog, steamGrade: "?", shop: { currency: "EUR", offers: [{ grade: "?", price: 10 }] } }, "USD", 1.25), { price: 32, source: "steam" });
  });
  test("avvisi sulla carta: il pezzo più economico", () => {
    const pieces = [p, { steamUsd: 500, steamGrade: "?", shop: null }, { steamUsd: null, steamGrade: "?", shop: null }];
    assert.deepEqual(lowestPrice("steam", pieces, "USD", 1.25), { price: 500, source: "steam" });
    assert.equal(lowestPrice("shop", [{ steamUsd: 1, steamGrade: "?", shop: null }], "USD", 1.25), null);
  });
  test("indice dal tabellone e dalle quote dello Shop", () => {
    const items = [
      { hash_name: "A Unique", slug: "a-unique", name: "A Unique", card: "a", variant: "Unique", price: 1000 },
      { hash_name: "A Common", slug: "a-common", name: "A Common", card: "a", variant: "Common", price: 200 },
      { hash_name: "Pack", slug: "pack", name: "Pack", card: null, variant: null, price: null },
    ];
    const quotes = [{ hashName: "A Unique", card: null, variant: null, name: "A Unique", priceCents: 600, currency: "EUR" as const, listings: 1, inStock: true, url: "https://omnimeta.shop/c/a", at: "2026-12-09T10:00:00Z", offers: [{ grade: null, priceCents: 600, listings: 1, url: "https://omnimeta.shop/c/a" }] }];
    const index = buildPriceIndex(items, quotes, 1.25);
    assert.deepEqual(currentAlertPrice(alert({ hashName: "A Unique", source: "any", currency: "EUR" }), index), { price: 600, source: "shop" });
    assert.deepEqual(currentAlertPrice(alert({ hashName: "A Unique", scope: "card", card: "a", source: "steam" }), index), { price: 200, source: "steam" });
    assert.equal(currentAlertPrice(alert({ hashName: "Pack" }), index), null);
    assert.equal(currentAlertPrice(alert({ hashName: "Missing" }), index), null);
    // una carta: il grado di Steam viene dai prezzi per grado
    const card = [{ ...items[0], hash_name: "A_unique" }];
    const shop9 = [{ ...quotes[0], hashName: "A_unique", offers: [{ ...quotes[0].offers[0], grade: "9" }] }];
    const any = alert({ hashName: "A_unique", source: "any", currency: "EUR" });
    const read = (grade: string) => [{ hash: "A_unique", grades: [{ grade, price: 1000, listings: 1 }], total: 1, read: 1, readAt: "2026-12-09T10:00:00Z" }];
    assert.deepEqual(currentAlertPrice(any, buildPriceIndex(card, shop9, 1.25, read("9"))), { price: 600, source: "shop" });
    assert.deepEqual(currentAlertPrice(any, buildPriceIndex(card, shop9, 1.25, read("8"))), { price: 800, source: "steam" });
    assert.deepEqual(currentAlertPrice(any, buildPriceIndex(card, shop9, 1.25)), { price: 800, source: "steam" });
  });
});

describe("che cosa si può salvare", () => {
  const defaults = { currency: "EUR" as const, lang: "it" as const };
  test("creazione: valori di partenza e controlli", () => {
    const r = parseAlertInput({ slug: "dracula-alpha-unique", threshold: 10 }, defaults);
    assert.deepEqual(r, { ok: true, value: { game: "origins", slug: "dracula-alpha-unique", scope: "item", source: "any", kind: "pct", threshold: 10, direction: "both", currency: "EUR", cooldownMinutes: 360, lang: "it" } });
    assert.deepEqual(parseAlertInput({ slug: "Dracula", threshold: 10 }, defaults), { ok: false, error: "slug" });
    assert.deepEqual(parseAlertInput({ slug: "x", threshold: 0.2 }, defaults), { ok: false, error: "threshold" });
    assert.deepEqual(parseAlertInput({ slug: "x", kind: "abs", threshold: 12.5 }, defaults), { ok: false, error: "threshold" }, "centesimi interi");
    assert.equal(parseAlertInput({ slug: "x", kind: "abs", threshold: 50 }, defaults).ok, true);
    assert.deepEqual(parseAlertInput({ slug: "x", threshold: 10, source: "ebay" }, defaults), { ok: false, error: "source" });
    assert.deepEqual(parseAlertInput({ slug: "x", threshold: 10, cooldownMinutes: 5 }, defaults), { ok: false, error: "cooldown" });
    assert.deepEqual(parseAlertInput({ slug: "x", threshold: 10, game: "cs2" }, defaults), { ok: false, error: "game" });
    assert.deepEqual(parseAlertInput([], defaults), { ok: false, error: "invalid_body" });
  });
  test("modifica: solo i campi mandati, tipo e soglia insieme", () => {
    const cur = { kind: "pct" as const, threshold: 10 };
    assert.deepEqual(parseAlertPatch({ active: false }, cur), { ok: true, value: { active: false } });
    assert.deepEqual(parseAlertPatch({ threshold: 25 }, cur), { ok: true, value: { threshold: 25 } });
    assert.deepEqual(parseAlertPatch({ kind: "abs" }, cur), { ok: false, error: "threshold" }, "cambiare tipo vuole la soglia nuova");
    assert.deepEqual(parseAlertPatch({ kind: "abs", threshold: 150 }, cur), { ok: true, value: { kind: "abs", threshold: 150 } });
    assert.deepEqual(parseAlertPatch({ threshold: 5000 }, cur), { ok: false, error: "threshold" });
    assert.deepEqual(parseAlertPatch({ active: "no" }, cur), { ok: false, error: "active" });
    assert.ok(patchNeedsRebase({ source: "shop" }, { source: "steam", currency: "EUR" }));
    assert.ok(patchNeedsRebase({ currency: "USD" }, { source: "steam", currency: "EUR" }));
    assert.ok(patchNeedsRebase({ rebase: true }, { source: "steam", currency: "EUR" }));
    assert.ok(!patchNeedsRebase({ threshold: 5, source: "steam" }, { source: "steam", currency: "EUR" }));
  });
  test("soglie: percento con due decimali al massimo, importi interi", () => {
    assert.ok(thresholdOk("pct", 0.5) && thresholdOk("pct", 12.25) && thresholdOk("pct", 1000));
    assert.ok(!thresholdOk("pct", 12.345) && !thresholdOk("pct", 1001) && !thresholdOk("pct", Number.NaN));
    assert.ok(thresholdOk("abs", 1) && !thresholdOk("abs", 0) && !thresholdOk("abs", 1.5));
  });
  test("riga del database", () => {
    const row = { id: 3, game: "origins", scope: "card", hash_name: "A Unique", slug: "a-unique", card: "a", name: "A Unique", source: "any", kind: "abs", threshold: "150.00", direction: "down", currency: "EUR", baseline: 900, baseline_at: "2026-12-09T10:00:00Z", cooldown_minutes: 60, lang: "fr", active: true, last_fired_at: null, created_at: "2026-12-09T10:00:00Z", updated_at: "2026-12-09T10:00:00Z" };
    const a = alertFromRow(row);
    assert.equal(a?.threshold, 150);
    assert.equal(a?.scope, "card");
    assert.equal(alertFromRow({ ...row, source: "ebay" }), null);
    const api = apiAlert(a!, { price: 810, source: "shop" });
    assert.equal(api.change, -10);
    assert.equal(api.path, "/market/a-unique");
    assert.equal(alertPath("standin", "x"), "/market/demo/x");
  });
});

describe("avvisi «sotto la media» (kind avg, 16/12/2026)", () => {
  const defaults = { currency: "EUR" as const, lang: "it" as const };
  test("creazione: Steam, in discesa, da 5%, un'ora di pausa; solo Origins", () => {
    const r = parseAlertInput({ slug: "x", kind: "avg", source: "any", direction: "both" }, defaults);
    assert.deepEqual(r, { ok: true, value: { game: "origins", slug: "x", scope: "item", source: "steam", kind: "avg", threshold: 5, direction: "down", currency: "EUR", cooldownMinutes: 60, lang: "it" } });
    for (const t of [4, 91, 7.5]) assert.deepEqual(parseAlertInput({ slug: "x", kind: "avg", threshold: t }, defaults), { ok: false, error: "threshold" }, String(t));
    assert.deepEqual(parseAlertInput({ slug: "x", kind: "avg", game: "standin" }, defaults), { ok: false, error: "game" });
  });
  test("modifica: fonte e verso non si cambiano, il riferimento si azzera quando lo diventa", () => {
    const avg = { kind: "avg" as const, threshold: 5, game: "origins" as const, source: "steam" as const, currency: "EUR" as const };
    const pct = { kind: "pct" as const, threshold: 10, game: "origins" as const, source: "any" as const, currency: "EUR" as const };
    assert.deepEqual(parseAlertPatch({ source: "shop", direction: "up", rebase: true, threshold: 20 }, avg), { ok: true, value: { threshold: 20 } });
    const to = parseAlertPatch({ kind: "avg", threshold: 5 }, pct);
    assert.deepEqual(to, { ok: true, value: { kind: "avg", threshold: 5, source: "steam", direction: "down" } });
    assert.ok(to.ok && patchClearsBaseline(to.value, pct) && !patchNeedsRebase(to.value, pct));
    assert.ok(patchNeedsRebase({ kind: "pct", threshold: 10 }, avg) && !patchClearsBaseline({ kind: "pct", threshold: 10 }, avg));
    assert.ok(patchClearsBaseline({ currency: "USD" }, avg) && !patchClearsBaseline({ threshold: 9 }, avg));
    assert.deepEqual(parseAlertPatch({ kind: "avg", threshold: 5 }, { ...pct, game: "standin" }), { ok: false, error: "game" });
  });
  test("il giro sul movimento del prezzo non li tocca", () => {
    assert.deepEqual(evaluateAlert(alert({ kind: "avg", threshold: 5, baseline: 1000 }), { price: 100, source: "steam" }, Date.now()), { action: "skip", reason: "average" });
  });
  test("la notifica: pezzo in vendita, prezzo, scarto e media", () => {
    const m = dealPushMessage(marketAlertLabels.it.pushMsg, alert({ currency: "EUR", kind: "avg" }), { name: "Dracula · Prestige III · Grado 9.5", slug: "dracula-iii", price: 600, average: 1582, pct: 62.07 }, "https://originsmeta.com");
    assert.equal(m.title, "Avviso di prezzo: Dracula · Prestige III · Grado 9.5");
    assert.match(m.body, /^In vendita a 6,00\s€, 62% sotto la media \(15,82\s€\)$/);
    assert.equal(m.url, "https://originsmeta.com/it/market/dracula-iii");
  });
  test("le stesse regole nel database, e funzioni solo con il segreto", () => {
    const sql = fs.readFileSync(new URL("../../../supabase/schema.sql", import.meta.url), "utf8");
    const stmts: string[] = sqlStatements(sql.slice(sql.indexOf("-- ===== 16/12/2026: OFFERTE SOTTO LA MEDIA =====")));
    assert.ok(stmts.some((s) => s.includes("market_alerts_threshold_check") && s.includes(`kind = 'avg' and threshold between ${AVG_MIN} and ${AVG_MAX}`)));
    for (const f of ["market_deals_due", "market_deal_fire"]) {
      const body = stmts.find((s) => s.startsWith(`create or replace function public.${f}(`)) ?? "";
      assert.ok(body.includes("if not public.notify_key_ok(p_key) then raise exception 'forbidden'") && body.includes("security definer set search_path = public, pg_temp"), f);
    }
  });
});

describe("notifiche push", () => {
  test("solo i servizi push dei browser, in https", () => {
    for (const ok of [
      "https://fcm.googleapis.com/fcm/send/abc:APA91b",
      "https://updates.push.services.mozilla.com/wpush/v2/gAAAA",
      "https://wns2-par02p.notify.windows.com/w/?token=BQYAAA",
      "https://web.push.apple.com/QGuQyavXutnMH",
    ])
      assert.ok(isPushEndpoint(ok), ok);
    for (const bad of ["http://fcm.googleapis.com/x", "https://localhost/x", "https://169.254.169.254/latest", "https://evil.com/fcm.googleapis.com", "https://fcm.googleapis.com.evil.com/x", "https://user:pw@fcm.googleapis.com/x", "https://fcm.googleapis.com:8443/x", "not a url"])
      assert.ok(!isPushEndpoint(bad), bad);
  });
  test("iscrizione del browser: PushSubscription.toJSON()", () => {
    const body = { endpoint: "https://fcm.googleapis.com/fcm/send/abc", keys: { p256dh: "B".repeat(87), auth: "a".repeat(22) }, userAgent: "Mozilla/5.0\n(test)" };
    const r = parsePushSubscription(body);
    assert.deepEqual(r, { ok: true, value: { kind: "web", endpoint: body.endpoint, p256dh: "B".repeat(87), auth: "a".repeat(22), userAgent: "Mozilla/5.0 (test)" } });
    assert.deepEqual(parsePushSubscription({ ...body, kind: "fcm" }), { ok: false, error: "kind" }, "FCM arriva con l'account di Firebase");
    assert.deepEqual(parsePushSubscription({ ...body, keys: { p256dh: "x", auth: "y" } }), { ok: false, error: "keys" });
    assert.deepEqual(parsePushSubscription({ ...body, endpoint: "https://example.com/push" }), { ok: false, error: "endpoint" });
  });
  test("testo della notifica nella lingua dell'avviso, link alla scheda, una notifica per avviso", () => {
    const m = pushMessage(marketAlertLabels.it.pushMsg, alert({ currency: "EUR" }), { price: 850, baseline: 1000 }, "https://originsmeta.com/");
    assert.equal(m.title, "Avviso di prezzo: Dracula (Alpha) Unique");
    assert.match(m.body, /^Sceso del -15%: 8,50\s€ \(era 10,00\s€\)$/);
    assert.equal(m.url, "https://originsmeta.com/it/market/dracula-alpha-unique");
    assert.equal(m.tag, "om-price-7");
    const up = pushMessage(marketAlertLabels.en.pushMsg, alert({ lang: "en", game: "standin" }), { price: 1200, baseline: 1000 }, "https://originsmeta.com");
    assert.equal(up.body, "Up +20%: $12.00 (was $10.00)");
    assert.equal(up.url, "https://originsmeta.com/en/market/demo/dracula-alpha-unique");
  });
});

describe("avviso nella busta del sito (price_alert)", () => {
  test("tipo fra gli avvisi, link alla scheda del pezzo nella lingua di chi legge", () => {
    assert.ok(NOTIFICATION_KINDS.includes("price_alert"));
    for (const ok of ["/market/dracula-alpha-unique", "/market/demo/ak-47-nightwish-factory-new"]) assert.ok(isSafeTarget(ok), ok);
    for (const bad of ["/market/", "/market/Dracula", "/market/a/b", "/market/demo/", "/market/-x", `/market/${"a".repeat(121)}`]) assert.ok(!isSafeTarget(bad), bad);
    assert.deepEqual(marketTargetOf("/market/demo/x-1"), { game: "standin", slug: "x-1" });
    assert.equal(notificationHref("fr", "/market/dracula-alpha-unique"), "/fr/market/dracula-alpha-unique");
    assert.equal(alertPath("origins", "dracula-alpha-unique"), "/market/dracula-alpha-unique", "lo stesso percorso che scrive market_alert_fire");
  });
});

describe("limiti uguali nel database (blocco 09/12/2026: AVVISI DI PREZZO)", () => {
  const sql = fs.readFileSync(new URL("../../../supabase/schema.sql", import.meta.url), "utf8");
  const block = sql.slice(sql.indexOf("-- ===== 09/12/2026: AVVISI DI PREZZO ====="));
  const stmts: string[] = sqlStatements(block);
  test("il blocco c'è, in fondo allo schema", () => {
    assert.ok(block.length > 1000);
    assert.ok(stmts.some((s) => s.startsWith("create table if not exists public.market_alerts (")));
    assert.ok(stmts.some((s) => s.startsWith("create table if not exists public.push_subscriptions (")));
  });
  test("tetti, soglie, pause e lingue", () => {
    const guard = stmts.find((s) => s.startsWith("create or replace function public.guard_market_alert(")) ?? "";
    assert.ok(guard.includes(`if n >= ${MARKET_ALERT_MAX} then raise exception 'too_many'`), "tetto degli avvisi");
    const sub = stmts.find((s) => s.startsWith("create or replace function public.market_push_subscribe(")) ?? "";
    assert.ok(sub.includes(`offset ${PUSH_SUBSCRIPTION_MAX})`), "tetto degli indirizzi push");
    const table = stmts.find((s) => s.startsWith("create table if not exists public.market_alerts (")) ?? "";
    assert.ok(table.includes(`check (cooldown_minutes between ${ALERT_COOLDOWN_MIN} and ${ALERT_COOLDOWN_MAX})`));
    assert.ok(table.includes(`threshold between ${PCT_MIN} and ${PCT_MAX}`));
    assert.ok(table.includes(`threshold between 1 and ${ABS_MAX}`));
    assert.ok(table.includes(`check (lang in (${ALERT_LANGS.map((l: string) => `'${l}'`).join(", ")}))`));
    for (const c of ALERT_COOLDOWNS) assert.ok(c >= ALERT_COOLDOWN_MIN && c <= ALERT_COOLDOWN_MAX);
  });
  test("ognuno vede e cambia solo i suoi: RLS, grant per colonna, niente chiavi push al client", () => {
    for (const t of ["market_alerts", "market_alert_events", "push_subscriptions"]) assert.ok(stmts.includes(`alter table public.${t} enable row level security`), t);
    assert.ok(stmts.includes("revoke all on public.market_alerts, public.market_alert_events, public.push_subscriptions from anon, authenticated"));
    const grants = stmts.filter((s) => s.startsWith("grant "));
    assert.ok(!grants.some((s) => / to anon\b/.test(s) && /on public\.(market_alerts|market_alert_events|push_subscriptions)\b/.test(s)), "anon non legge né scrive le tabelle");
    const pushRead = grants.find((s) => s.startsWith("grant select") && s.includes("on public.push_subscriptions")) ?? "";
    assert.ok(pushRead && !pushRead.includes("p256dh") && !/\bauth\b/.test(pushRead.replace("authenticated", "")), pushRead);
    const update = grants.find((s) => s.startsWith("grant update") && s.includes("on public.market_alerts")) ?? "";
    for (const c of ["user_id", "last_fired_at", "created_at", "hash_name", "slug"]) assert.ok(!update.includes(c), `update di ${c}`);
    assert.ok(!stmts.some((s) => /\bon public\.profiles\b/.test(s) && /^(grant|revoke)\b/.test(s)), "nessuna grant su profiles");
  });
  test("funzioni del cron solo con il segreto; il tipo price_alert fra gli avvisi", () => {
    for (const f of ["market_alerts_due", "market_alert_rebase", "market_alert_fire", "market_push_targets", "market_push_result"]) {
      const body = stmts.find((s) => s.startsWith(`create or replace function public.${f}(`)) ?? "";
      assert.ok(body.includes("if not public.notify_key_ok(p_key) then raise exception 'forbidden'"), f);
      assert.ok(body.includes("security definer set search_path = public, pg_temp"), f);
    }
    const fire = stmts.find((s) => s.startsWith("create or replace function public.market_alert_fire(")) ?? "";
    assert.ok(fire.includes("'price_alert'") && fire.includes("for update"), "avviso nella busta, riga bloccata");
    assert.ok(stmts.some((s) => s.startsWith("alter table public.notifications add constraint notifications_kind_check") && s.includes("'price_alert'")));
  });
});

describe("testi degli avvisi (marketAlertLabels.ts)", () => {
  const shape = (o: unknown, path = ""): string[] =>
    o && typeof o === "object" ? Object.entries(o as Record<string, unknown>).flatMap(([k, v]) => shape(v, `${path}.${k}`)) : [`${path}=${String(o).match(/\{\w+\}/g)?.join("") ?? ""}`];
  test("tutte e otto le lingue, stesse chiavi e stessi segnaposto, nessun testo vuoto", () => {
    assert.deepEqual(Object.keys(marketAlertLabels).sort(), ["de", "en", "es", "fr", "it", "pt", "ru", "zh-cn"]);
    const en = shape(marketAlertLabels.en);
    for (const [lang, labels] of Object.entries(marketAlertLabels)) {
      assert.deepEqual(shape(labels), en, lang);
      const walk = (o: unknown): void => {
        if (typeof o === "string") assert.ok(o.trim().length > 0, `${lang}: testo vuoto`);
        else if (o && typeof o === "object") Object.values(o).forEach(walk);
      };
      walk(labels);
    }
    assert.deepEqual(Object.keys(marketAlertLabels.en.form.cooldowns).map(Number), [...ALERT_COOLDOWNS]);
  });
  test("francese: spazio insecabile prima di : ; ? !", () => {
    const walk = (o: unknown): void => {
      if (typeof o === "string") assert.doesNotMatch(o, /[^  ][:;?!](\s|$)/, o);
      else if (o && typeof o === "object") Object.values(o).forEach(walk);
    };
    walk(marketAlertLabels.fr);
  });
});

describe("rotte, test e documentazione al loro posto", () => {
  test("rotte dell'API, del cron e della pagina", () => {
    for (const p of [
      "../../app/api/market/alerts/route.ts",
      "../../app/api/market/alerts/[id]/route.ts",
      "../../app/api/market/push-subscriptions/route.ts",
      "../../app/api/cron/market-alerts/route.ts",
      "../../app/[locale]/(market)/market/alerts/page.tsx",
      "../../../public/sw-market.js",
    ])
      assert.ok(fs.existsSync(new URL(p, import.meta.url)), p);
    const vercel = JSON.parse(fs.readFileSync(new URL("../../../vercel.json", import.meta.url), "utf8"));
    assert.ok(vercel.crons.some((c: { path: string }) => c.path === "/api/cron/market-alerts"), "cron degli avvisi");
    const pkg = JSON.parse(fs.readFileSync(new URL("../../../package.json", import.meta.url), "utf8"));
    for (const t of ["src/lib/market/alerts.test.ts", "src/lib/market/webPush.test.ts"]) assert.ok(pkg.scripts.test.includes(t), t);
    assert.ok(!("web-push" in (pkg.dependencies ?? {})), "Web Push con node:crypto, senza dipendenze");
  });
  test("documentazione dell'API", () => {
    const doc = fs.readFileSync(new URL("../../../docs/market-api.md", import.meta.url), "utf8");
    for (const s of ["/api/market/alerts", "/api/market/push-subscriptions", "Bearer", "VAPID_PUBLIC_KEY", "price_alert"]) assert.ok(doc.includes(s), s);
  });
});
