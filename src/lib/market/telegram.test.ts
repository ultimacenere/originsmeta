/**
 * Il bot Telegram degli annunci (17/12/2026): aggiornamenti, permessi, tasti, messaggi. `node --test src/lib/market/telegram.test.ts`.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { applyChange, settingsMessage, TELEGRAM_PER_MESSAGE, telegramAsk, telegramListings, telegramPlace, telegramTarget, telegramText, type TelegramSettings } from "./telegram.ts";
import type { FeedListing } from "./feed.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { marketFeedLabels } from "../marketFeedLabels.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { telegramSecret, telegramSecretOk } from "../telegramBot.ts";

const BOT = "OriginsMetaBot";
const message = (text: string, over: Record<string, unknown> = {}) => ({ message_id: 7, text, chat: { id: 42, type: "private" }, from: { id: 42, language_code: "it" }, ...over });
const group = { chat: { id: -1001, type: "supergroup" } };
const settings: TelegramSettings = { lang: "it", grades: ["1", "10", "10E", "S"], max_cents: null, deals_only: false, active: true };
const listing: FeedListing = { title: "Legion & <Dead>", grade: "1", gradeLabel: "Grado 1", cents: 86, eur: 74, pct: 23.4, hash: "Legion & Co_unique", slug: "legion", icon: "https://x/y.png", foundAt: "2026-12-17T00:00:00Z" };

describe("aggiornamenti di Telegram", () => {
  test("/start in privato, anche dal link del sito", () => {
    const r = telegramAsk({ message: message("/start site") }, BOT);
    assert.deepEqual(r, { kind: "start", chat: "42", thread: null, user: "42", checkAdmin: false, direct: true, lang: "it", isPrivate: true });
  });
  test("nei gruppi si controlla chi scrive, tranne chi scrive come gruppo", () => {
    const r = telegramAsk({ message: message("/start@originsmetabot 1", group) }, BOT);
    assert.ok(r && r.checkAdmin && r.direct && !r.isPrivate);
    assert.equal(telegramAsk({ message: message("/stop", group) }, BOT)?.direct, false);
    assert.equal(telegramAsk({ message: message("/stop", { ...group, sender_chat: { id: -1001 } }) }, BOT)?.checkAdmin, false);
    assert.equal(telegramAsk({ message: message("/stop", { ...group, sender_chat: { id: -1002 } }) }, BOT)?.checkAdmin, true);
  });
  test("canali: il post basta, un tasto va controllato", () => {
    const chat = { id: -1005, type: "channel" };
    const post = telegramAsk({ channel_post: { message_id: 1, text: "/start", chat } }, BOT);
    assert.ok(post && !post.checkAdmin && post.user === "-1005");
    const press = telegramAsk({ callback_query: { id: "9", data: "g:all", from: { id: 5 }, message: { message_id: 1, chat } } }, BOT);
    assert.ok(press && press.checkAdmin && press.user === "5");
  });
  test("chiacchiere, comandi per altri bot e dati rotti si ignorano", () => {
    for (const u of [null, {}, { message: message("ciao") }, { message: message("/start@AltroBot", group) }, { message: message("/startx") }, { message: { text: "/start", chat: { id: "x" } } }, { callback_query: { id: "1", data: "g:toString", from: { id: 5 }, message: { message_id: 1, chat: { id: 42, type: "private" } } } }]) assert.equal(telegramAsk(u, BOT), null, JSON.stringify(u));
  });
  test("gli argomenti di un gruppo restano separati", () => {
    const r = telegramAsk({ message: message("/status", { ...group, is_topic_message: true, message_thread_id: 12 }) }, BOT)!;
    assert.equal(telegramTarget(r.chat, r.thread), "-1001:12");
    assert.deepEqual(telegramPlace("-1001:12"), { chat_id: -1001, message_thread_id: 12 });
    assert.deepEqual(telegramPlace("42"), { chat_id: 42 });
    // una risposta in un gruppo senza argomenti ha lo stesso campo, ma non è un argomento
    assert.equal(telegramAsk({ message: message("/status", { ...group, message_thread_id: 12 }) }, BOT)?.thread, null);
  });
});

describe("tasti", () => {
  test("ogni tasto torna indietro come una modifica valida, entro 64 byte", () => {
    const m = settingsMessage(marketFeedLabels.it.on, settings, marketFeedLabels.it, "https://t.me/x?startgroup=1");
    const buttons = m.reply_markup.inline_keyboard.flat() as { text: string; callback_data?: string; url?: string }[];
    for (const b of buttons.filter((x) => x.callback_data)) {
      assert.ok(Buffer.byteLength(b.callback_data!) <= 64);
      const r = telegramAsk({ callback_query: { id: "1", data: b.callback_data, from: { id: 42 }, message: { message_id: 1, chat: { id: 42, type: "private" } } } }, BOT);
      assert.ok(r && (r.kind === "stop" || r.change), b.callback_data);
    }
    assert.deepEqual(buttons.filter((b) => b.text.startsWith("✅")).map((b) => b.callback_data), ["g:collector", "p:0", "l:it"]);
  });
  test("le modifiche toccano solo la loro voce", () => {
    assert.deepEqual(applyChange(settings, { grades: "all" }), { ...settings, grades: null });
    assert.deepEqual(applyChange(settings, { max: 500 }), { ...settings, max_cents: 500 });
    assert.deepEqual(applyChange(settings, { deals: true }), { ...settings, deals_only: true });
    assert.deepEqual(applyChange(settings, { lang: "de" }), { ...settings, lang: "de" });
  });
  test("i comandi scritti per Discord diventano quelli di Telegram in tutte le lingue", () => {
    for (const l of Object.values(marketFeedLabels)) for (const s of [l.none, l.paused]) assert.match(telegramText(s), /\/start(?![\w`])/);
    for (const l of Object.values(marketFeedLabels)) assert.ok(!telegramText(l.none + l.paused + l.on).includes("/market"));
  });
});

describe("messaggi", () => {
  test("uno: foto, testo protetto e due tasti, in tutte le lingue", () => {
    for (const [lang, l] of Object.entries(marketFeedLabels)) {
      const m = telegramListings([listing], l, lang as "it", "https://originsmeta.com", 4429430);
      assert.equal(m.photo, "https://x/y.png");
      assert.match(m.text, /^<b>Legion &amp; &lt;Dead&gt; · Grado 1<\/b>/);
      assert.ok(!m.text.includes("**") && m.text.includes("🔥") && m.text.length < 1024);
      const [[buy], [open]] = m.keyboard!.inline_keyboard;
      assert.match(buy.url, /Legion%20%26%20Co_unique\?q=Grade%201$/);
      assert.match(open.url, /utm_source=telegram/);
    }
  });
  test("OmniMeta Shop: testo, nota e tasto dello Shop", () => {
    const shop = "https://omnimeta.shop/card/Legion%20%26%20Co_unique?offer=3f6c1a2e-9b7d-4c1e-8a55-0d2b1c3e4f5a";
    for (const [lang, l] of Object.entries(marketFeedLabels)) {
      const m = telegramListings([{ ...listing, shop }], l, lang as "it", "https://originsmeta.com", 4429430);
      assert.ok(m.text.includes("OmniMeta Shop") && m.text.includes(l.footerShop.replace(/&/g, "&amp;")), lang);
      assert.deepEqual(m.keyboard!.inline_keyboard[0], [{ text: l.buyShop, url: shop }]);
    }
    const mixed = telegramListings([listing, { ...listing, shop }], marketFeedLabels.it, "it", "https://originsmeta.com", 4429430);
    assert.ok(mixed.text.includes(shop.replace(/&/g, "&amp;")) && mixed.text.includes("Compra su Steam") && mixed.text.includes("Compra su OmniMeta Shop"));
    assert.ok(mixed.text.includes(marketFeedLabels.it.footer) && mixed.text.includes(marketFeedLabels.it.footerShop));
  });
  test("tanti: un elenco solo, con il resto in fondo", () => {
    const m = telegramListings(Array.from({ length: 13 }, () => listing), marketFeedLabels.it, "it", "https://originsmeta.com", 4429430);
    assert.equal(m.photo, null);
    assert.equal(m.text.split("\n").filter((x) => x.startsWith("•")).length, TELEGRAM_PER_MESSAGE);
    assert.ok(m.text.includes("+3 ") && m.text.length < 4096);
  });
});

test("la parola del webhook viene dal token", () => {
  const token = "123456:" + "a".repeat(35);
  assert.match(telegramSecret(token), /^[A-Za-z0-9_-]{1,256}$/);
  assert.ok(telegramSecretOk(token, telegramSecret(token)));
  assert.ok(!telegramSecretOk(token, null) && !telegramSecretOk(token, "x"));
});
