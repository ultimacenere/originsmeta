import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { readFileSync } from "node:fs";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const { EXTRA_IDS, cardLinkId, cleanDeckLinkName, deckCardImagePath, deckLinkPath, decodeDeckLink, encodeDeckLink }: typeof import("./deckLink") = await import("./deckLink.ts");

const woo = JSON.parse(readFileSync(new URL("./data/woo-cards.json", import.meta.url), "utf8")) as { cards: { slug: string; key?: string; type: string; legendary?: boolean }[] };
const cards = [...woo.cards.filter((c) => c.type !== "token"), ...Object.keys(EXTRA_IDS).map((slug) => ({ slug, type: "unit", legendary: slug === "phantom-of-the-opera", key: undefined }))];
const idOf = (slug: string) => cardLinkId(cards.find((c) => c.slug === slug) ?? { slug });
const byId = new Map(cards.map((c) => [cardLinkId(c), c]));
const cardOf = (id: number) => byId.get(id);

describe("link corto del mazzo", () => {
  test("ogni carta ha un numero, e nessuno si ripete", () => {
    const ids = cards.map((c) => cardLinkId(c));
    assert.ok(ids.every((n) => n !== null && n > 0 && n < 1295), "carte senza numero");
    assert.equal(new Set(ids).size, new Set(cards.map((c) => c.slug)).size);
  });
  test("andata e ritorno, anche con posti vuoti", () => {
    const base = cards.filter((c) => !c.legendary).slice(0, 12).map((c) => c.slug);
    const code = encodeDeckLink({ legendary: "merlin", cards: base }, idOf);
    assert.equal(code?.length, 27);
    assert.deepEqual(decodeDeckLink(code!, cardOf), { next: false, legendary: "merlin", cards: base });
    const half = encodeDeckLink({ legendary: null, cards: base.slice(0, 3) }, idOf, true);
    assert.deepEqual(decodeDeckLink(half!, cardOf), { next: true, legendary: null, cards: base.slice(0, 3) });
  });
  test("mazzo vuoto o carta inserita a mano: niente codice corto", () => {
    assert.equal(encodeDeckLink({ legendary: null, cards: [] }, idOf), null);
    assert.equal(encodeDeckLink({ legendary: "merlin", cards: ["custom:x"] }, idOf), null);
  });
  test("codici scritti male", () => {
    for (const bad of ["", "a", "c" + "01".repeat(13), "a" + "zz".repeat(13), "a" + "01".repeat(12), "../x"]) assert.equal(decodeDeckLink(bad, cardOf), null);
  });
  test("il nome passa solo come testo semplice", () => {
    assert.equal(cleanDeckLinkName("  Legion   <b>aggro</b> "), "Legion b aggro /b");
    assert.equal(cleanDeckLinkName("vai su evil.com"), "");
    assert.equal(cleanDeckLinkName("https://x"), "");
    assert.equal(cleanDeckLinkName("Колода v. 2"), "Колода v. 2");
    assert.equal(cleanDeckLinkName("@everyone [x](y)"), "everyone x (y)");
    assert.ok(cleanDeckLinkName("a".repeat(90)).length <= 40);
    assert.equal(deckLinkPath("abc", "Più forte"), "/m/abc?n=Pi%C3%B9%20forte");
    assert.equal(deckCardImagePath("abc", "", "png"), "/api/deck-card-image/abc?f=png&v=1");
  });
});
