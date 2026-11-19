/**
 * Test del registro della partita della v0.9 (Tracker V2.0, 17/11/2026): `node --test src/lib/tracker/matchlog.test.ts`.
 * La partita qui sotto è scritta da zero con la forma della guida di Koin (schema 1) e delle righe in più della build 400
 * (`place`, mana e torri in `phase`): nessun file di Koin nel repository (gli esempi sono riservati). Se la cartella
 * degli esempi veri c'è (OM_V09_SAMPLES, sul PC dello staff), un test li legge anche tutti.
 */
import * as nodeModule from "node:module";
import fs from "node:fs";
import path from "node:path";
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
const U: typeof import("./upload") = await import("./upload.ts");

const card = (id: number, base: string) => ({ id, key: `${base}_V00000`, base, name: "x" });
const deck = ["C00046_MC", "C00162_SB", "C00199_MB", "C00002_MB", "C00155_MB", "C00021_MB", "C00131_MB", "C00074_MB", "C00125_MB", "C00013_SB", "C00126_MB", "C00015_SB", "C00108_SB"];
const lines = [
  {
    t: "match", utc: "2026-11-16T10:00:00Z", schemaVersion: 1, game: "OriginsTCG", version: "0.9.0", build: 400, logId: "aaaaaaaa-0000-4000-8000-000000000001",
    queue: "Ranked", rules: "Standard", arena: "01_Arena", localSeat: 0,
    players: [
      { seat: 0, name: "Io", rank: "Recruit III", commander: { key: "H0010_V00000", name: "Red Riding Hood" }, deck: { name: "", cardBack: null, cards: [...deck.map((b) => ({ key: `${b}_V00000`, base: b, name: "x", grade: null })), { key: "Tower_V00000", base: "Tower", name: "Tower", grade: null }] } },
      { seat: 1, name: "0123456789abcdef", rank: "Recruit III", commander: { key: "H0006_V00000", name: "Boots" }, deck: null },
    ],
  },
  { t: "phase", utc: "2026-11-16T10:00:05Z", round: 0, phase: "mulligan", hand: [4, 4], deck: [21, 21], mana: null, maxMana: null, towers: [[20, 20, 20], [20, 20, 20]] },
  { t: "draw", utc: "2026-11-16T10:00:06Z", seat: 0, card: { id: 1, key: "C00199_MB_V00000" } },
  { t: "phase", utc: "2026-11-16T10:00:10Z", round: 1, phase: "placement", hand: [5, 5], deck: [20, 20], mana: [1, 1], maxMana: [1, 1], towers: [[20, 20, 20], [20, 20, 20]] },
  { t: "place", utc: "2026-11-16T10:00:12Z", seat: 0, card: card(1, "C00199_MB"), pos: { location: 0, side: 0, space: 0 } },
  { t: "location", utc: "2026-11-16T10:00:13Z", index: 0, key: "LN0159" },
  { t: "phase", utc: "2026-11-16T10:00:20Z", round: 1, phase: "reveal", hand: [4, 4], deck: [20, 20], mana: null, maxMana: null, towers: [[20, 20, 20], [20, 20, 20]] },
  { t: "reveal", utc: "2026-11-16T10:00:21Z", seat: 0, card: card(1, "C00199_MB"), pos: { location: 0, side: 0, space: 0 } },
  { t: "reveal", utc: "2026-11-16T10:00:22Z", seat: 1, card: card(40, "C00191_MB"), pos: { location: 2, side: 1, space: 0 } },
  { t: "summon", utc: "2026-11-16T10:00:23Z", seat: 0, card: card(7, "C00304_MB"), pos: { location: 1, side: 0, space: 1 }, from: "created" },
  { t: "damage", utc: "2026-11-16T10:00:24Z", source: 40, target: 1, amount: 3 },
  { t: "kill", utc: "2026-11-16T10:00:25Z", seat: 0, card: 1 },
  { t: "kill", utc: "2026-11-16T10:00:25Z", seat: 0, card: 7 },
  { t: "unknown_future_event", utc: "2026-11-16T10:00:26Z", foo: 1 },
  { t: "phase", utc: "2026-11-16T10:01:00Z", round: 2, phase: "placement", hand: [5, 5], deck: [19, 19], mana: [2, 2], maxMana: [2, 2], towers: [[17, 20, 20], [20, 20, 20]] },
  { t: "summon", utc: "2026-11-16T10:01:05Z", seat: 0, card: card(1, "C00199_MB"), pos: { location: 0, side: 0, space: 1 }, from: "graveyard" },
  { t: "reveal", utc: "2026-11-16T10:01:10Z", seat: 1, card: card(41, "C00118_MC"), pos: { location: 1, side: 1, space: 0 } },
  { t: "kill", utc: "2026-11-16T10:01:12Z", seat: 1, card: 41 },
  { t: "end", utc: "2026-11-16T10:06:00Z", outcome: "Win", reason: "Normal", round: 9, durationS: 360 },
  { t: "result", utc: "2026-11-16T10:06:05Z", outcome: "Win", vp: { before: 0, after: 10 }, rank: { before: "Recruit III", after: "Recruit III" }, tier: { before: "Recruit", after: "Recruit" }, prestigeXp: { before: 9, after: 67 }, prestigeLevel: { before: 11, after: 11 } },
];
const text = lines.map((l) => JSON.stringify(l)).join("\n") + "\n";

describe("righe del registro", () => {
  test("una riga a metà resta per la lettura dopo; righe rotte saltate", () => {
    const a = L.splitLines("", '{"t":"phase","utc":null}\n{"t":"dra');
    assert.equal(a.events.length, 1);
    assert.equal(a.carry, '{"t":"dra');
    const b = L.splitLines(a.carry, 'w","utc":"x"}\nnon json\n');
    assert.deepEqual(b.events.map((e) => e.t), ["draw"]);
    assert.equal(b.carry, "");
  });
});

describe("stato della partita", () => {
  const s = L.readMatchLog(L.splitLines("", text).events);
  test("mazzo senza la torre, rank, round, mana, torri, luoghi", () => {
    assert.deepEqual(s.deck?.cards, deck);
    assert.equal(s.deck?.name, null, "nome vuoto (bug della build 400) = null");
    assert.equal(s.rank, "Recruit III");
    assert.deepEqual(s.mana, [2, 2]);
    assert.deepEqual(s.towers, [[17, 20, 20], [20, 20, 20]]);
    assert.deepEqual(s.locations[0], { key: "LN0159", name: null, text: "" });
  });
  test("giocate per round dalle rivelazioni; le carte create non sono giocate", () => {
    assert.deepEqual(s.plays, [
      { turn: 1, me: true, card: "C00199_MB", lane: 0 },
      { turn: 1, me: false, card: "C00191_MB", lane: 2 },
      { turn: 2, me: false, card: "C00118_MC", lane: 1 },
    ]);
    assert.equal(s.oppLegendary, "C00118_MC");
  });
  test("cimiteri: i personaggi morti, anche creati; quello tornato dal cimitero esce", () => {
    assert.deepEqual(s.graveyard, [["C00304_MB"], ["C00118_MC"]]);
  });
  test("mulligan: le carte rimandate nel mazzo non contano più come pescate; quelle dell'avversario si ignorano", () => {
    const base = L.readMatchLog(lines.slice(0, 2) as never);
    const drawn = L.readMatchLog(
      [
        { t: "draw", utc: null, seat: 0, card: { id: 1, key: "C00199_MB_V00000" } },
        { t: "draw", utc: null, seat: 0, card: { id: 2, key: "C00002_MB_V00000" } },
        { t: "draw", utc: null, seat: 0, card: { id: 3, key: "C00155_MB_V00000" } },
      ],
      base,
    );
    const after = L.readMatchLog(
      [
        { t: "mulligan", utc: null, seat: 1, cards: [{ id: 3, key: "C00155_MB_V00000" }] },
        { t: "mulligan", utc: null, seat: 0, cards: [{ id: 2, key: "C00002_MB_V00000" }, { id: 9, key: null }] },
        { t: "draw", utc: null, seat: 0, card: { id: 4, key: "C00021_MB_V00000" } },
      ],
      drawn,
    );
    assert.deepEqual(after.drawn.map((c) => c.id), [1, 3, 4]);
  });
  test("il nome dell'avversario non entra nello stato", () => {
    assert.ok(!JSON.stringify(s).includes("0123456789abcdef"));
  });
});

describe("testo delle location", () => {
  test("rich text di Unity: icone di forza e salute come nelle carte, niente tag", () => {
    const d = "The first character you play here gets <b><color=#ffc829>+3</color></b><sprite name=power>/<b><color=red>+3</color></b><sprite name=health>.";
    assert.equal(L.unityRichText(d), "The first character you play here gets +3⚔️/+3❤️.");
    assert.equal(L.unityRichText("Evil characters here have <b>Deathtouch</b>."), "Evil characters here have Deathtouch.");
    assert.equal(L.unityRichText("<sprite name=unknown>ok <script>x"), "ok x");
    assert.equal(L.unityRichText(null), "");
  });
  test("l'evento con nome e descrizione (registro del 17/11)", () => {
    const ev = L.splitLines("", JSON.stringify({ t: "location", utc: "u", index: 2, key: "LN0163", name: "Poison Grounds", description: "Evil characters here have <b>Deathtouch</b>." }) + "\n").events;
    const s = L.readMatchLog(ev);
    assert.deepEqual(s.locations[2], { key: "LN0163", name: "Poison Grounds", text: "Evil characters here have Deathtouch." });
  });
});

describe("partita registrata", () => {
  test("classificata vinta, con la stessa forma di sempre e pronta per il sito", async () => {
    const s = L.readMatchLog(L.splitLines("", text).events);
    const m = await L.trackedFromLog(s, "account");
    assert.ok(m);
    assert.equal(m.result, "W");
    assert.equal(m.queue, "ranked");
    assert.equal(m.deck.legendary, "C00046_MC");
    assert.equal(m.turns, 9);
    assert.equal(m.endedAt, "2026-11-16T10:06:00Z");
    const up = U.toUpload(m, Date.parse("2026-11-17T00:00:00Z"));
    assert.ok(U.isUpload(up), "il sito la accetta");
    assert.deepEqual(up.oppPlayed, ["C00191_MB", "C00118_MC"]);
  });
  test("non si registrano: senza fine, interrotte, code dei bot e amichevoli", async () => {
    const ev = L.splitLines("", text).events;
    assert.equal(await L.trackedFromLog(L.readMatchLog(ev.filter((e) => e.t !== "end")), "a"), null);
    const abort = ev.map((e) => (e.t === "end" ? { ...e, outcome: null, reason: "Abort" } : e));
    assert.equal(await L.trackedFromLog(L.readMatchLog(abort), "a"), null);
    for (const q of ["Practice", "Boss", "Tutorial", "Room", "None", "SomethingNew"]) {
      const other = ev.map((e) => (e.t === "match" ? { ...e, queue: q } : e));
      assert.equal(await L.trackedFromLog(L.readMatchLog(other), "a"), null, q);
    }
    const casual = ev.map((e) => (e.t === "match" ? { ...e, queue: "Casual" } : e));
    assert.equal((await L.trackedFromLog(L.readMatchLog(casual), "a"))?.queue, "normal");
  });
  test("impronta diversa per account diversi, uguale per la stessa partita", async () => {
    const s = L.readMatchLog(L.splitLines("", text).events);
    const a = await L.trackedFromLog(s, "a");
    const b = await L.trackedFromLog(s, "b");
    const a2 = await L.trackedFromLog(s, "a");
    assert.notEqual(a?.id, b?.id);
    assert.equal(a?.id, a2?.id);
  });
});

const SAMPLES = process.env.OM_V09_SAMPLES;
describe("esempi veri della build 400 (solo sul PC dello staff)", { skip: !SAMPLES || !fs.existsSync(SAMPLES) }, () => {
  test("ogni registro si legge, finisce e dà una partita valida o nessuna", async () => {
    const files = fs.readdirSync(SAMPLES as string).filter((f) => f.endsWith(".jsonl"));
    assert.ok(files.length > 0);
    for (const f of files) {
      const s = L.readMatchLog(L.splitLines("", fs.readFileSync(path.join(SAMPLES as string, f), "utf8")).events);
      assert.ok(L.logEnded(s), f);
      assert.equal(s.deck?.cards.length, 13, f);
      for (const l of s.locations) if (l) assert.ok(!/[<>]/.test(l.text), `${f}: tag rimasto nel testo di ${l.key}`);
      const m = await L.trackedFromLog(s, "staff");
      if (m) assert.ok(U.isUpload(U.toUpload(m)), f);
    }
  });
});
