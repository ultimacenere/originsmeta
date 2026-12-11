/**
 * Test dei dettagli delle partite e dei numeri di «La partita» e «Luoghi» (11/12/2026):
 * `node --test src/lib/tracker/details.test.ts`. I registri sono scritti da zero con la forma della 0.9: nessun file di
 * Koin nel repository.
 */
import * as nodeModule from "node:module";
import fs from "node:fs";
import { describe, test } from "node:test";
import assert from "node:assert/strict";

type Resolved = { url: string; format?: string | null; importAttributes?: Record<string, string>; shortCircuit?: boolean };
type ResolveHook = (specifier: string, context: object, next: (specifier: string, context?: object) => Resolved) => Resolved;
const { registerHooks } = nodeModule as unknown as { registerHooks: (hooks: { resolve: ResolveHook }) => void };
const SRC = new URL("../../", import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    const target = specifier.startsWith("@/") ? new URL(specifier.slice(2), SRC).href : specifier;
    if ((/^\.\.?\//.test(target) || target.startsWith("file:")) && !/\.(?:[cm]?[jt]sx?|json)$/.test(target)) {
      try {
        return next(`${target}.ts`, context);
      } catch {
        // non è un modulo .ts
      }
    }
    const resolved = next(target, context);
    return resolved.url.endsWith(".json") ? { ...resolved, importAttributes: { type: "json" } } : resolved;
  },
});

// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const L: typeof import("./matchlog") = await import("./matchlog.ts");
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const D: typeof import("./details") = await import("./details.ts");
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const M: typeof import("./matchStats") = await import("./matchStats.ts");

const ID = "0123456789abcdef0123456789abcdef";
const card = (id: number, base: string) => ({ id, key: `${base}_V00000`, base, name: "x" });
const phase = (round: number, name: string, me: number[], opp: number[]) => ({ t: "phase", utc: null, round, phase: name, hand: [4, 4], deck: [20, 20], mana: [1, 1], maxMana: [1, 1], towers: [me, opp] });
const F = [20, 20, 20];

/** La stessa partita vista dal posto `seat` (0 o 1): chi registra vince, il suo avversario perde la barriera centrale. */
function game(seat: 0 | 1) {
  const opp = seat === 0 ? 1 : 0;
  const t = (round: number, name: string, mine: number[], his: number[]) => (seat === 0 ? phase(round, name, mine, his) : phase(round, name, his, mine));
  return [
    { t: "match", utc: "2026-12-10T10:00:00Z", schemaVersion: 1, game: "OriginsTCG", version: "0.9.0", build: 410, logId: "aaaaaaaa-0000-4000-8000-000000000002", queue: "Ranked", rules: "Standard", arena: "01_Arena", localSeat: seat, players: [{ seat, name: "Io", rank: "Recruit III", deck: null }, { seat: opp, name: "NOMESEGRETO", rank: "Recruit III", deck: null }] },
    t(0, "opening_hand", F, F),
    { t: "draw", utc: null, seat, card: { id: 1, key: "C00199_MB_V00000" } },
    { t: "draw", utc: null, seat, card: { id: 2, key: "C00002_MB_V00000" } },
    { t: "draw", utc: null, seat, card: { id: 3, key: "C00155_MB_V00000" } },
    t(0, "mulligan", F, F),
    { t: "mulligan", utc: null, seat, cards: [{ id: 2, key: "C00002_MB_V00000" }] },
    t(1, "round_begin", F, F),
    { t: "location", utc: null, index: 0, key: "LN0159" },
    { t: "location", utc: null, index: 1, key: "LN0163" },
    t(1, "placement", F, F),
    { t: "reveal", utc: null, seat, card: card(1, "C00199_MB"), pos: { location: 1, side: seat, space: 0 } },
    { t: "reveal", utc: null, seat: opp, card: card(40, "C00191_MB"), pos: { location: 2, side: opp, space: 0 } },
    { t: "summon", utc: null, seat, card: card(7, "C00304_MB"), pos: { location: 1, side: seat, space: 1 }, from: "created" },
    { t: "damage", utc: null, source: 1, target: 900, amount: 20 },
    { t: "kill", utc: null, seat, card: 7 },
    { t: "tower", utc: null, seat: opp },
    t(2, "round_begin", [18, 20, 20], [20, 40, 20]),
    t(3, "round_begin", [18, 20, 20], [20, 35, 20]),
    { t: "end", utc: "2026-12-10T10:06:00Z", outcome: "Win", reason: "Concede", round: 3, durationS: 360 },
  ] as never[];
}

describe("dettagli dal registro", () => {
  for (const seat of [0, 1] as const)
    test(`posto ${seat}: durata, resa, apertura, luoghi, barriere, mulligan, carte`, () => {
      const d = D.detailsFromLog(L.readMatchLog(game(seat)), ID);
      assert.ok(d && D.detailsOk(d));
      assert.deepEqual(d, {
        id: ID,
        seconds: 360,
        conceded: true,
        opener: true,
        locations: ["LN0159", "LN0163", null],
        score: [
          [1, 0, 0],
          [2, 2, 20],
          [3, 2, 25],
        ],
        breaks: [[1, 1, 1]],
        kept: ["C00199_MB", "C00155_MB"],
        back: ["C00002_MB"],
        played: [["C00199_MB", 1]],
        deaths: ["C00304_MB"],
        made: ["C00304_MB"],
        hits: [["C00199_MB", 20]],
      });
      assert.ok(!JSON.stringify(d).includes("NOMESEGRETO"));
    });

  test("partita non finita o interrotta: niente dettagli", () => {
    const g = game(0);
    assert.equal(D.detailsFromLog(L.readMatchLog(g.slice(0, -1)), ID), null);
    assert.equal(D.detailsFromLog(L.readMatchLog([...g.slice(0, -1), { t: "end", utc: null, outcome: "Win", reason: "Abort", round: 3, durationS: 1 } as never]), ID), null);
    assert.equal(D.detailsFromLog(L.readMatchLog(g), "corta"), null);
  });

  test("detailsOk rifiuta campi in più, chiavi e numeri fuori posto", () => {
    const d = D.detailsFromLog(L.readMatchLog(game(0)), ID)!;
    for (const bad of [{ ...d, name: "x" }, { ...d, locations: ["LN0159"] }, { ...d, locations: ["X", null, null] }, { ...d, seconds: -1 }, { ...d, seconds: 7201 }, { ...d, score: [[0, 1, 1]] }, { ...d, breaks: [[1, 2, 0]] }, { ...d, kept: ["io"] }, { ...d, played: [["C00199_MB", 3]] }, { ...d, hits: [["C00199_MB", 2001]] }, { ...d, opener: 1 }, null, []])
      assert.equal(D.detailsOk(bad), false, JSON.stringify(bad)?.slice(0, 80));
  });

  test("gli stessi campi e limiti nel database (tracker_detail_ok)", () => {
    const sql = fs.readFileSync(new URL("../../../supabase/schema.sql", import.meta.url), "utf8");
    const fn = sql.slice(sql.indexOf("function public.tracker_detail_ok"), sql.indexOf("function public.tracker_submit_details"));
    const keys = fn.match(/d - array\[([^\]]+)\]/)![1].match(/'(\w+)'/g)!.map((k) => k.slice(1, -1));
    assert.deepEqual(keys, [...D.DETAIL_KEYS]);
    const l = D.DETAIL_LIMITS;
    for (const piece of [`d -> 'seconds', 0, ${l.seconds})`, `d -> 'score') > ${l.rounds}`, `d -> 'breaks') > ${l.breaks}`, `d -> 'played') > ${l.played}`, `d -> 'hits') > ${l.hits}`, `d -> 'kept', ${l.hand})`, `d -> 'back', ${l.hand})`, `d -> 'deaths', ${l.deaths})`, `d -> 'made', ${l.made})`, `x -> 1, 0, ${l.score})`, `x -> 1, 0, ${l.hit})`])
      assert.ok(fn.includes(piece), piece);
  });
});

describe("numeri delle pagine", () => {
  const slugs: Record<string, string> = { C1: "merlin", C2: "mulan", C3: "unicorn" };
  const slugOf = (k: string) => slugs[k] ?? null;
  const isLeg = (s: string) => s === "merlin" || s === "mulan";
  test("durata, mana e luoghi dalle righe del database", () => {
    const r = M.toMatchStats(
      {
        durations: [{ turns: 5, games: 2 }, { turns: 7, games: 4 }, { turns: 9, games: 2 }],
        rounds: [{ legendary: "C1", turns: 5, games: 2, wins: 2 }, { legendary: "C1", turns: 9, games: 2, wins: 0 }, { legendary: "C2", turns: 7, games: 4, wins: 1 }],
        mana: [{ legendary: "C1", turn: 1, games: 4, mana: 4 }, { legendary: "C2", turn: 1, games: 4, mana: 8 }, { legendary: "C1", turn: 12, games: 1, mana: 5 }],
        totals: [{ games: 10, timed: 5, seconds: 1500, conceded: 2, opener_games: 10, opener_wins: 5, break_games: 8, break_wins: 6 }],
        legs: [{ legendary: "C1", wins: 6, games: 10, timed: 5, seconds: 1500, conceded: 2, first_wins: 3, first_games: 5, second_wins: 3, second_games: 5 }],
        locations: [{ key: "LN0159", games: 4, broken: 2, first_games: 4, first_broken: 1 }],
        loc_legs: [{ key: "LN0159", legendary: "C1", wins: 3, games: 4 }, { key: "LN0159", legendary: "C2", wins: 1, games: 1 }],
        loc_cards: [{ key: "LN0159", card: "C3", wins: 1, games: 2 }, { key: "LN0159", card: "C1", wins: 1, games: 2 }],
      },
      slugOf,
      isLeg,
    );
    assert.deepEqual(r.histogram.map((h) => [h.round, h.share]), [[5, 0.25], [7, 0.5], [9, 0.25]]);
    assert.equal(r.median, 7);
    assert.equal(r.avgRounds, 7);
    const merlin = r.lengths.find((l) => l.slug === "merlin")!;
    assert.equal(merlin.short?.wins, 2);
    assert.equal(merlin.long?.wins, 0);
    assert.deepEqual(r.mana.map((m) => [m.round, m.spent, m.max]), [[1, 1.5, 2], [12, 5, 10]]);
    assert.equal(r.totals?.minutes, 5);
    assert.equal(r.locations[0].share, 0.4);
    assert.equal(r.locations[0].firstBroken, 0.25);
    assert.deepEqual(r.locations[0].legendaries.map((l) => l.slug), ["merlin"], "senza il solito non c'è confronto");
    assert.deepEqual(r.locations[0].cards.map((c) => c.slug), ["unicorn"]);
  });
  test("risposta vuota o rotta: niente numeri, nessun errore", () => {
    for (const raw of [null, {}, [], { rounds: "x", totals: [null] }, { totals: [{ games: 0 }] }]) {
      const r = M.toMatchStats(raw, slugOf, isLeg);
      assert.equal(r.totals, null);
      assert.equal(r.avgRounds, null);
      assert.deepEqual(r.locations, []);
    }
  });
});
