/**
 * «I miei numeri» (29/11/2026): `node --test src/lib/tracker/myDecks.test.ts`.
 * Un hook di risoluzione aggiunge `.ts` agli import, come in sections.test.ts.
 */
import * as nodeModule from "node:module";
import { describe, test } from "node:test";
import assert from "node:assert/strict";

type Resolved = { url: string; format?: string | null; shortCircuit?: boolean };
type ResolveHook = (specifier: string, context: object, next: (specifier: string, context?: object) => Resolved) => Resolved;
const { registerHooks } = nodeModule as unknown as { registerHooks: (hooks: { resolve: ResolveHook }) => void };
registerHooks({
  resolve(specifier, context, next) {
    if (/^\.\.?\//.test(specifier) && !/\.(?:[cm]?[jt]sx?|json)$/.test(specifier)) {
      try {
        return next(`${specifier}.ts`, context);
      } catch {
        // non è un modulo .ts
      }
    }
    return next(specifier, context);
  },
});

// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const mod: typeof import("./myDecks") = await import("./myDecks.ts");
// @ts-expect-error TS5097
const secMod: typeof import("./sections") = await import("./sections.ts");
const { myDeckRows, deckReport, mySummary, bestAndHardest, listOpponents, patchesWithGames, publicRowsOf, publicSummary, keyOfList } = mod;
const { num } = secMod;

type OwnMatch = import("./personal").OwnMatch;

/* Carte finte: chiavi del gioco Cnnnnn_XX, slug in minuscolo. La Leggendaria è L (chiave C00001_LL). */
const KEYS: Record<string, string> = { leg: "C00001_LL", leg2: "C00002_LL" };
for (let i = 1; i <= 20; i++) KEYS[`c${i}`] = `C${String(100 + i).padStart(5, "0")}_AA`;
const SLUGS = Object.fromEntries(Object.entries(KEYS).map(([s, k]) => [k, s]));
const keyOf = (s: string) => KEYS[s];
const slugOf = (k: string) => SLUGS[k] ?? null;
const twelve = (from = 1) => Array.from({ length: 12 }, (_, i) => `c${from + i}`);
const listOf = (legendary: string, cards: string[]) => keyOfList([legendary, ...cards].map((s) => KEYS[s]));

let n = 0;
function match(over: Partial<OwnMatch>): OwnMatch {
  n++;
  return {
    id: n.toString(16).padStart(32, "0"),
    ended_at: `2026-11-2${(n % 9) + 0}T10:00:00.000Z`,
    created_at: `2026-11-2${(n % 9) + 0}T10:00:00.000Z`,
    result: "W",
    patch: "ea-1123",
    deck_name: null,
    deck_legendary: KEYS.leg,
    deck_list: listOf("leg", twelve()),
    opponent_legendary: KEYS.leg2,
    turns: 8,
    ...over,
  };
}

describe("myDeckRows", () => {
  const site = [
    { id: "1", slug: "pubblicato", name: "Il mio mazzo", status: "published" as const, legendary: "leg", cards: twelve(), updated_at: "2026-11-20T10:00:00Z" },
    { id: "2", slug: "privato", name: "Prova privata", status: "draft" as const, legendary: "leg", cards: twelve(2), updated_at: "2026-11-21T10:00:00Z" },
    // carta scritta a mano: non si può guardare
    { id: "3", slug: "a-mano", name: "A mano", status: "published" as const, legendary: "leg", cards: [...twelve().slice(0, 11), "inventata"], updated_at: "2026-11-22T10:00:00Z" },
    // incompleto
    { id: "4", slug: "corto", name: "Corto", status: "draft" as const, legendary: "leg", cards: twelve().slice(0, 9), updated_at: "2026-11-22T10:00:00Z" },
  ];
  const matches = [
    match({ result: "W" }),
    match({ result: "L" }),
    match({ result: "W", deck_name: "Nome nel gioco" }),
    // una lista giocata che non è sul sito
    match({ result: "W", deck_list: listOf("leg", twelve(5)), deck_name: "Solo giocato" }),
    // un'altra patch: non conta
    match({ result: "W", patch: "ea-1117" }),
    // senza esito: non conta nel risultato
    match({ result: null }),
  ];

  test("unisce sito e Tracker sulla stessa lista e conta solo la patch scelta", () => {
    const { rows, skipped } = myDeckRows({ matches, patch: "ea-1123", siteDecks: site, keyOf, slugOf });
    assert.equal(skipped, 2);
    const main = rows.find((r) => r.slug === "pubblicato");
    assert.ok(main);
    assert.deepEqual(main.sources, ["published", "played"]);
    assert.equal(main.name, "Il mio mazzo");
    assert.deepEqual(main.mine, { games: 3, wins: 2, losses: 1 });
    // la prima riga è la più giocata
    assert.equal(rows[0].key, main.key);
  });

  test("una lista solo giocata prende il nome dal gioco e le carte dalle chiavi", () => {
    const { rows } = myDeckRows({ matches, patch: "ea-1123", siteDecks: site, keyOf, slugOf });
    const only = rows.find((r) => r.sources.length === 1 && r.sources[0] === "played");
    assert.ok(only);
    assert.equal(only.name, "Solo giocato");
    assert.equal(only.legendary, "leg");
    assert.deepEqual([...only.cards].sort(), [...twelve(5)].sort());
    assert.equal(only.slug, null);
  });

  test("un mazzo privato senza partite resta, in fondo", () => {
    const { rows } = myDeckRows({ matches, patch: "ea-1123", siteDecks: site, keyOf, slugOf });
    const priv = rows.find((r) => r.sources.includes("private"));
    assert.ok(priv);
    assert.equal(priv.mine.games, 0);
    assert.equal(rows.at(-1)?.key, priv.key);
  });

  test("una carta che il sito non conosce in una lista giocata la fa saltare", () => {
    const strange = match({ deck_list: keyOfList([KEYS.leg, ...twelve().slice(0, 11).map((s) => KEYS[s]), "C09999_ZZ"]) });
    const { rows } = myDeckRows({ matches: [strange], patch: "ea-1123", siteDecks: [], keyOf, slugOf });
    assert.equal(rows.length, 0);
  });
});

describe("deckReport", () => {
  const deck = { legendary: "leg", cards: twelve() };
  // la lista esatta, una vicina migliore (c1 → c13), una vicina peggiore (c2 → c14), una lontana
  const near = [...twelve().filter((c) => c !== "c1"), "c13"];
  const worse = [...twelve().filter((c) => c !== "c2"), "c14"];
  const far = twelve(9);
  const sec = {
    patch: "ea-1123",
    games: 1000,
    wins: 600,
    matchedGames: 400,
    legendaries: [{ slug: "leg", ...num(210, 400), share: 0.3 }],
    matchups: [
      { a: "leg", b: "leg2", ...num(60, 100) },
      { a: "leg", b: "leg3", ...num(30, 100) },
      { a: "leg", b: "leg", ...num(50, 100) },
    ],
    lists: [
      { legendary: "leg", cards: [...deck.cards].sort(), ...num(50, 100) },
      { legendary: "leg", cards: [...near].sort(), ...num(150, 200) },
      { legendary: "leg", cards: [...worse].sort(), ...num(40, 100) },
      { legendary: "leg", cards: [...far].sort(), ...num(30, 60) },
      { legendary: "leg2", cards: twelve().sort(), ...num(10, 10) },
    ],
    cards: [{ slug: "c3", deck: null, deckShare: 0, played: null, avgTurn: 2.5 }],
    archetypes: [],
  };

  test("lista esatta e Leggendaria", () => {
    const r = deckReport(sec, deck);
    assert.equal(r.exact?.games, 100);
    assert.equal(r.exact?.wins, 50);
    assert.equal(r.legendary?.games, 400);
    assert.equal(r.legendaryLists?.games, 460);
  });

  test("carta per carta: quota, con e senza, freccia solo se netta", () => {
    const r = deckReport(sec, deck);
    const c1 = r.cards.find((c) => c.slug === "c1");
    assert.ok(c1);
    // c1 è nella lista esatta, nella peggiore e nella lontana? la lontana parte da c9: no. 100 + 100 = 200 su 460
    assert.equal(c1.share, 200 / 460);
    assert.equal(c1.with?.games, 200);
    assert.equal(c1.without?.games, 260);
    // senza c1 (la vicina migliore e la lontana) si vince di più, e la differenza è netta
    assert.equal(c1.verdict, "down");
    const c3 = r.cards.find((c) => c.slug === "c3");
    assert.equal(c3?.avgTurn, 2.5);
    // c3 è in tutte e quattro le liste di leg tranne nessuna? la lontana (c9..c20) non ha c3
    assert.ok(c3?.without);
  });

  test("«Togli X, metti Y» solo dalle liste vicine che vanno meglio", () => {
    const r = deckReport(sec, deck);
    assert.equal(r.nearCount, 2);
    assert.equal(r.swaps.length, 1);
    assert.deepEqual(r.swaps[0].out, ["c1"]);
    assert.deepEqual(r.swaps[0].in, ["c13"]);
    assert.equal(r.swaps[0].clear, true);
  });

  test("scontri: lo specchio non conta, migliori sopra il 50% e peggiori sotto", () => {
    const r = deckReport(sec, deck);
    assert.deepEqual(
      r.best.map((m) => m.b),
      ["leg2"],
    );
    assert.deepEqual(
      r.worst.map((m) => m.b),
      ["leg3"],
    );
  });

  test("senza partite della Leggendaria: niente numeri, niente scambi", () => {
    const r = deckReport({ ...sec, lists: [], legendaries: [], matchups: [] }, deck);
    assert.equal(r.exact, null);
    assert.equal(r.legendaryLists, null);
    assert.equal(r.swaps.length, 0);
    assert.ok(r.cards.every((c) => c.with === null && c.verdict === null));
  });
});

describe("totali personali", () => {
  const ms = [
    ...Array.from({ length: 6 }, (_, i) => match({ result: i < 5 ? "W" : "L", deck_legendary: KEYS.leg, opponent_legendary: KEYS.leg2 })),
    ...Array.from({ length: 5 }, (_, i) => match({ result: i < 1 ? "W" : "L", deck_legendary: KEYS.leg2, opponent_legendary: "C00003_LL" })),
    match({ result: null }),
    match({ result: "W", patch: "0.7" }),
  ];

  test("mySummary conta la patch e lascia fuori le partite senza esito", () => {
    const s = mySummary(ms, "ea-1123");
    assert.equal(s.games, 11);
    assert.equal(s.wins, 6);
    assert.equal(s.unknown, 1);
    assert.equal(s.legendaries[0].legendary, KEYS.leg);
    assert.equal(mySummary(ms, null).games, 12);
  });

  test("bestAndHardest vuole almeno 5 partite", () => {
    const { best, hardest } = bestAndHardest(mySummary(ms, "ea-1123"));
    assert.equal(best?.legendary, KEYS.leg);
    assert.equal(hardest?.legendary, "C00003_LL");
    assert.deepEqual(bestAndHardest(mySummary(ms, "ea-1123"), 50), { best: null, hardest: null });
  });

  test("listOpponents guarda solo la lista scelta", () => {
    const key = listOf("leg", twelve());
    const opp = listOpponents([match({ result: "W" }), match({ result: "L", deck_list: listOf("leg", twelve(3)) })], "ea-1123", key);
    assert.deepEqual(opp, [{ legendary: KEYS.leg2, games: 1, wins: 1, losses: 0 }]);
  });

  test("patchesWithGames segue l'ordine delle patch", () => {
    assert.deepEqual(patchesWithGames(ms, ["0.7", "ea-1104", "ea-1123"]), ["0.7", "ea-1123"]);
  });
});

describe("numeri pubblici", () => {
  const ms = [
    match({ result: "W", deck_legendary: KEYS.leg }),
    match({ result: "L", deck_legendary: KEYS.leg }),
    match({ result: "W", deck_legendary: KEYS.leg2 }),
    match({ result: "W", deck_legendary: null }),
    match({ result: null }),
    match({ result: "W", patch: "0.7", deck_legendary: KEYS.leg }),
    match({ result: "W", patch: "sconosciuta", deck_legendary: KEYS.leg }),
  ];

  test("publicRowsOf ha la forma di profile_tracker_public", () => {
    const rows = publicRowsOf(ms);
    assert.deepEqual(rows.find((r) => r.patch === "ea-1123" && r.legendary === KEYS.leg), { patch: "ea-1123", legendary: KEYS.leg, games: 2, wins: 1 });
    // senza esito: fuori
    assert.equal(
      rows.reduce((s, r) => s + r.games, 0),
      6,
    );
  });

  test("publicSummary: patch dalla più recente, Leggendarie dalla più giocata, totale con tutte", () => {
    const s = publicSummary(publicRowsOf(ms), ["0.7", "ea-1104", "ea-1123"]);
    assert.deepEqual(
      s.patches.map((p) => p.patch),
      ["ea-1123", "0.7"],
    );
    assert.equal(s.patches[0].games, 4);
    assert.equal(s.patches[0].legendaries[0].legendary, KEYS.leg);
    // la patch che il sito non conosce resta solo nel totale
    assert.deepEqual(s.total, { games: 6, wins: 5 });
  });

  test("publicSummary scarta righe impossibili", () => {
    const s = publicSummary(
      [
        { patch: "ea-1123", legendary: KEYS.leg, games: 3, wins: 5 },
        { patch: "ea-1123", legendary: KEYS.leg, games: -1, wins: 0 },
      ],
      ["ea-1123"],
    );
    assert.deepEqual(s, { patches: [], total: { games: 0, wins: 0 } });
  });
});
