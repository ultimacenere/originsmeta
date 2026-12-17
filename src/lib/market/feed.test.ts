/**
 * Il bot Discord degli annunci (17/12/2026): comandi, permessi, messaggi, firma, testi. `node --test src/lib/market/feed.test.ts`.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync, sign } from "node:crypto";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { BOT_PERMISSIONS, feedCommands, feedMessage, feedRequest, langOfDiscord, settingsText, steamGradeUrl, type FeedListing } from "./feed.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { marketFeedLabels } from "../marketFeedLabels.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { signatureOk } from "../discordBot.ts";

const MANAGE = String(1 << 5);
const body = (over: Record<string, unknown> = {}, options: unknown[] = [], sub = "start") => ({
  type: 2,
  locale: "it",
  guild_locale: "en-US",
  guild_id: "1195444548307001394",
  channel: { id: "1195444548747411478", type: 0 },
  member: { permissions: MANAGE, user: { id: "123456789012345678" } },
  app_permissions: BOT_PERMISSIONS,
  authorizing_integration_owners: { "0": "1195444548307001394" },
  data: { name: "market", options: [{ name: sub, type: 1, options }] },
  ...over,
});
const listing: FeedListing = { title: "Legion of the Dead (Prestige I)", grade: "1", gradeLabel: "Grade 1", cents: 86, eur: 74, pct: 23.4, hash: "Legion & Co_unique", slug: "legion", icon: "https://x/y.png", foundAt: "2026-12-17T00:00:00Z" };

describe("comandi", () => {
  test("start con le scelte di partenza: gradi da collezione, lingua del server", () => {
    const r = feedRequest(body());
    assert.deepEqual(r, { kind: "start", lang: "en", target: "1195444548747411478", place: "1195444548307001394", by: "123456789012345678", grades: ["1", "10", "10E", "S"], maxCents: null, deals: false });
  });
  test("start con le opzioni", () => {
    const r = feedRequest(body({}, [{ name: "grades", value: "all" }, { name: "max_price", value: 2.5 }, { name: "deals_only", value: true }, { name: "language", value: "it" }]));
    assert.ok(r.kind === "start" && r.grades === null && r.maxCents === 250 && r.deals && r.lang === "it");
  });
  test("su un server serve Gestisci server, nei messaggi diretti no", () => {
    const no = feedRequest(body({ member: { permissions: "0", user: { id: "123456789012345678" } } }));
    assert.ok(no.kind === "refuse" && no.why === "notAllowed");
    const dm = feedRequest(body({ guild_id: undefined, member: undefined, app_permissions: "0", user: { id: "123456789012345678" }, authorizing_integration_owners: { "1": "123456789012345678" } }));
    assert.ok(dm.kind === "start" && dm.place === null && dm.lang === "it");
  });
  test("senza permesso di scrivere nel canale lo dice subito", () => {
    for (const over of [{ app_permissions: "0" }, { authorizing_integration_owners: { "1": "123456789012345678" } }, { app_permissions: String(BigInt(BOT_PERMISSIONS) - (BigInt(1) << BigInt(38))), channel: { id: "1307096553374089296", type: 11 } }]) {
      const r = feedRequest(body(over));
      assert.ok(r.kind === "refuse" && r.why === "noPermission", JSON.stringify(over));
    }
    assert.equal(feedRequest(body({ app_permissions: "8" })).kind, "start"); // amministratore
  });
  test("stop e status, richieste rotte", () => {
    assert.equal(feedRequest(body({}, [], "stop")).kind, "stop");
    assert.equal(feedRequest(body({}, [], "status")).kind, "status");
    for (const b of [null, {}, body({ channel: { id: "x" } }), body({ data: { name: "altro" } })]) assert.equal(feedRequest(b).kind, "refuse");
  });
  test("lingue di Discord", () => {
    assert.deepEqual(["en-GB", "es-419", "pt-BR", "zh-CN", "ja", undefined].map(langOfDiscord), ["en", "es", "pt", "zh-cn", "en", "en"]);
  });
  test("limiti di Discord sui comandi", () => {
    const walk = (o: unknown): void => {
      if (Array.isArray(o)) return o.forEach(walk);
      if (!o || typeof o !== "object") return;
      const c = o as Record<string, unknown>;
      if (typeof c.description === "string") for (const t of [c.description, ...Object.values(c.description_localizations as Record<string, string>)]) assert.ok(t.length >= 1 && t.length <= 100, t);
      Object.values(c).forEach(walk);
    };
    walk(feedCommands(marketFeedLabels));
  });
});

describe("messaggi", () => {
  test("un annuncio: prezzo, sconto e due tasti", () => {
    const m = feedMessage([listing], marketFeedLabels.it, "it", "https://originsmeta.com", 4429430);
    assert.equal(m.embeds[0].title, "Legion of the Dead (Prestige I) · Grade 1");
    assert.match(m.embeds[0].description, /0,86.*\$.*0,74.*€/);
    assert.match(m.embeds[0].description, /-23\s?% sulla media/);
    assert.equal(m.components[0].components[0].url, "https://steamcommunity.com/market/listings/4429430/Legion%20%26%20Co_unique?q=Grade%201");
    assert.ok(m.components[0].components[1].url.startsWith("https://originsmeta.com/it/market/legion?"));
    assert.deepEqual(m.allowed_mentions, { parse: [] });
  });
  test("tanti insieme: cinque e la riga con gli altri", () => {
    const m = feedMessage(Array(8).fill(listing), marketFeedLabels.en, "en", "https://originsmeta.com", 4429430);
    assert.deepEqual([m.embeds.length, m.components.length], [5, 5]);
    assert.match(m.content ?? "", /\+3 more/);
    assert.ok(m.components.every((r) => r.components.every((b) => b.label.length <= 80 && b.url.length <= 512)));
  });
  test("annuncio di OmniMeta Shop: testo, nota e tasto dello Shop", () => {
    const shop = "https://omnimeta.shop/card/Legion%20%26%20Co_unique?offer=3f6c1a2e-9b7d-4c1e-8a55-0d2b1c3e4f5a";
    for (const [lang, l] of Object.entries(marketFeedLabels)) {
      const m = feedMessage([{ ...listing, shop }], l, lang as "it", "https://originsmeta.com", 4429430);
      assert.ok(m.embeds[0].description.includes("OmniMeta Shop"), lang);
      assert.ok(m.embeds[0].footer.text.endsWith(l.footerShop), lang);
      assert.deepEqual(m.components[0].components[0], { type: 2, style: 5, label: l.buyShop, url: shop });
      assert.ok(m.components[0].components[1].url.startsWith(`https://originsmeta.com/${lang}/market/legion?`));
    }
    // Steam e Shop insieme: ognuno col suo tasto
    const both = feedMessage([listing, { ...listing, shop }], marketFeedLabels.en, "en", "https://originsmeta.com", 4429430);
    assert.deepEqual(both.components.map((r) => r.components[0].label), ["1. Buy on Steam", "2. Buy on OmniMeta Shop"]);
  });
  test("carta senza grado: pagina non filtrata", () => {
    assert.ok(!steamGradeUrl(1, "A_unique", "-").includes("?"));
    assert.ok(steamGradeUrl(1, "A_unique", "10E").endsWith("Grade%2010%20Enhanced"));
  });
  test("riepilogo delle impostazioni", () => {
    assert.equal(settingsText("x", { grades: ["1", "10E"], max_cents: 250, deals_only: true, active: true }, marketFeedLabels.en, "en"), "x\n• Grades: 1, Enhanced 10\n• Max price: $2.50\n• Only below average");
  });
});

test("testi: stesse chiavi e stessi segnaposto in ogni lingua", () => {
  const holes = (s: string) => [...s.matchAll(/\{\w+\}/g)].map((m) => m[0]).sort();
  for (const [lang, l] of Object.entries(marketFeedLabels)) {
    assert.deepEqual(Object.keys(l).sort(), Object.keys(marketFeedLabels.en).sort(), lang);
    for (const [k, v] of Object.entries(l)) assert.deepEqual(holes(v as string), holes(marketFeedLabels.en[k as keyof typeof marketFeedLabels.en]), `${lang}.${k}`);
  }
});

test("firma di Discord: buona, cambiata, vecchia", () => {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  const hex = publicKey.export({ format: "der", type: "spki" }).subarray(-32).toString("hex");
  const now = Date.now();
  const ts = String(Math.floor(now / 1000));
  const sig = sign(null, Buffer.from(`${ts}{"type":1}`), privateKey).toString("hex");
  assert.equal(signatureOk(hex, sig, ts, '{"type":1}', now), true);
  assert.equal(signatureOk(hex, sig, ts, '{"type":2}', now), false);
  assert.equal(signatureOk(hex, sig, ts, '{"type":1}', now + 600_000), false);
  assert.equal(signatureOk(hex, null, ts, '{"type":1}', now), false);
  assert.equal(signatureOk("zz", sig, ts, '{"type":1}', now), false);
});
