/**
 * Una partita finta della v0.9, scritta dal vivo come la scriverebbe il gioco (Tracker V2.0, demo del 19/11/2026): il
 * registro della partita (`MatchLog\<file>.jsonl` + `latest.json`), la riga di Player.log che dice "Match log on" e lo
 * stato dello schermo (`StreamOverlay\state.json`). Serve a far vedere l'app, il Deck tracker, i pannelli e OBS senza
 * il gioco (la v0.9 esce a dicembre).
 *
 * Tutto è scritto da zero con la forma della guida pubblica del registro (schema 1): nessun file di Koin, nessun nome o
 * codice di un giocatore vero. Mazzo: quello dei maialini del test del registro; avversario: Robin Hood.
 *
 *   node scripts/demo-match.mjs <cartella dati del gioco finta> [--speed 1] [--result Win|Loss] [--loop]
 *
 * e l'app con ORIGINSMETA_TRACKER_GAMEDATA=<la stessa cartella> (vedi README, "Demo senza il gioco"). `--speed 2` va al
 * doppio; `--loop` ricomincia una partita nuova 20 secondi dopo la fine.
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const root = args.find((a) => !a.startsWith("--"));
if (!root) {
  console.error("uso: node scripts/demo-match.mjs <cartella dati del gioco finta> [--speed 1] [--result Win|Loss] [--loop]");
  process.exit(1);
}
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};
const SPEED = Math.max(0.1, Number(opt("speed", "1")) || 1);
const RESULT = opt("result", "Win") === "Loss" ? "Loss" : "Win";
const LOOP = args.includes("--loop");

const logDir = path.join(root, "MatchLog");
const overlayDir = path.join(root, "StreamOverlay");
fs.mkdirSync(logDir, { recursive: true });
fs.mkdirSync(overlayDir, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms / SPEED));
const nowIso = () => new Date().toISOString();

const MY_DECK = ["C00046_MC", "C00162_SB", "C00199_MB", "C00002_MB", "C00155_MB", "C00021_MB", "C00131_MB", "C00074_MB", "C00125_MB", "C00013_SB", "C00126_MB", "C00015_SB", "C00108_SB"];
const LOCATIONS = [
  { key: "LN9001", name: "Sherwood Forest", description: "Summon a Merry Man at a random location every turn." },
  { key: "LN9002", name: "Wonderland", description: "Reverse the attack order." },
  { key: "LN9003", name: "Amplifying Amphitheatre", description: "<b>ALL</b> damage here is doubled." },
];

/**
 * Il copione: per round, le mie carte (pescate, piazzate, rivelate) e quelle dell'avversario, morti e torri. Le carte
 * hanno un id per partita, come nel registro.
 */
const SCRIPT = [
  { me: ["C00199_MB"], opp: ["C00191_MB"], kills: [], towers: [[20, 20, 20], [20, 20, 20]] },
  { me: ["C00002_MB"], opp: ["C00013_SB"], kills: [["me", "C00199_MB"]], towers: [[20, 18, 20], [20, 20, 20]] },
  { me: ["C00155_MB", "C00013_SB"], opp: ["C00074_MB"], kills: [["opp", "C00191_MB"]], towers: [[20, 18, 20], [17, 20, 20]] },
  { me: ["C00021_MB"], opp: ["C00015_SB", "C00143_MB"], kills: [], towers: [[16, 18, 20], [17, 20, 18]] },
  { me: ["C00131_MB"], opp: ["C00065_MC"], kills: [["me", "C00002_MB"]], towers: [[16, 14, 20], [12, 20, 18]] },
  { me: ["C00046_MC"], opp: ["C00108_SB"], kills: [["opp", "C00074_MB"], ["opp", "C00143_MB"]], towers: [[16, 14, 15], [8, 15, 18]] },
  { me: ["C00162_SB", "C00125_MB"], opp: ["C00125_MB"], kills: [["opp", "C00065_MC"]], towers: [[13, 14, 15], [3, 9, 18]] },
  { me: ["C00126_MB", "C00015_SB"], opp: ["C00013_SB"], kills: [], towers: [[13, 10, 15], [0, 4, 14]] },
];

let seqState = 0;
function writeState(match, cards, locs, hidden = false) {
  seqState++;
  const doc = {
    schemaVersion: 1,
    game: "OriginsTCG",
    seq: seqState,
    utc: nowIso(),
    aspect: 16 / 9,
    hidden,
    match,
    cards,
    locations: locs,
  };
  const tmp = path.join(overlayDir, "state.json.tmp");
  fs.writeFileSync(tmp, JSON.stringify(doc));
  fs.renameSync(tmp, path.join(overlayDir, "state.json"));
}

async function playOne(n) {
  const logId = `demo0000-0000-4000-8000-${String(Date.now()).slice(-12).padStart(12, "0")}`;
  const file = `${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}_${logId.slice(0, 8)}.jsonl`;
  const full = path.join(logDir, file);
  fs.writeFileSync(full, "");
  fs.writeFileSync(path.join(logDir, "latest.json"), JSON.stringify({ file, logId }));
  fs.appendFileSync(path.join(root, "Player.log"), `[MatchLogRecorder] Match log on: ${file}\n[StreamOverlayFeed] Stream overlay feed on\n`);
  const emit = (e) => fs.appendFileSync(full, JSON.stringify({ ...e, utc: nowIso() }) + "\n");

  let nextId = 1;
  const ids = { me: new Map(), opp: new Map() };
  const idFor = (side, base) => {
    const list = ids[side].get(base) ?? [];
    const id = nextId++;
    ids[side].set(base, [...list, id]);
    return id;
  };
  const lastId = (side, base) => (ids[side].get(base) ?? []).slice(-1)[0];
  const card = (id, base) => ({ id, key: `${base}_V00000`, base, name: base });

  emit({
    t: "match",
    schemaVersion: 1,
    game: "OriginsTCG",
    version: "0.9.0",
    build: 0,
    logId,
    queue: "Ranked",
    rules: "Standard",
    arena: "01_Arena",
    localSeat: 0,
    players: [
      { seat: 0, name: "demo", rank: "Knight II", commander: { key: "H0006_V00000", name: "Boots" }, deck: { name: "Pigs Aggro", cardBack: null, cards: MY_DECK.map((b) => ({ key: `${b}_V00000`, base: b, name: b, grade: null })) } },
      { seat: 1, name: "0000000000000000", rank: "Knight II", commander: { key: "H0002_V00000", name: "Robin Hood" }, deck: null },
    ],
  });
  console.log(`partita ${n}: ${file}`);
  const hand = [4, 4];
  const deckLeft = [21, 21];
  emit({ t: "phase", round: 0, phase: "mulligan", hand, deck: deckLeft, mana: null, maxMana: null, towers: [[20, 20, 20], [20, 20, 20]] });
  await sleep(2500);

  const board = { me: [], opp: [] };
  const locs = [];
  for (let r = 0; r < SCRIPT.length; r++) {
    const round = r + 1;
    const step = SCRIPT[r];
    const prevTowers = r ? SCRIPT[r - 1].towers : [[20, 20, 20], [20, 20, 20]];
    // pesca e piazzamento
    deckLeft[0]--;
    deckLeft[1]--;
    for (const base of step.me) emit({ t: "draw", seat: 0, card: { id: idFor("me", base), key: `${base}_V00000` } });
    emit({ t: "phase", round, phase: "placement", hand: [5, 5], deck: [...deckLeft], mana: [round, round], maxMana: [round, round], towers: prevTowers });
    if (round <= 3) {
      locs.push({ key: LOCATIONS[r].key, lane: r, rect: [0.18 + r * 0.24, 0.42, 0.16, 0.05] });
      emit({ t: "location", index: r, key: LOCATIONS[r].key, name: LOCATIONS[r].name, description: LOCATIONS[r].description });
    }
    writeState({ id: logId, round, phase: "placement" }, cardsOnScreen(board, step.me), locs);
    await sleep(3000);
    step.me.forEach((base, i) => emit({ t: "place", seat: 0, card: card(lastId("me", base), base), pos: base.endsWith("_SB") ? null : { location: (r + i) % 3, side: 0, space: i } }));
    await sleep(3500);
    // rivelazione
    emit({ t: "phase", round, phase: "reveal", hand: [4, 4], deck: [...deckLeft], mana: null, maxMana: null, towers: prevTowers });
    for (const base of step.me) {
      const spell = base.endsWith("_SB");
      emit({ t: "reveal", seat: 0, card: card(lastId("me", base), base), pos: spell ? null : { location: r % 3, side: 0, space: 0 } });
      if (!spell) board.me.push(base);
      writeState({ id: logId, round, phase: "reveal" }, cardsOnScreen(board, []), locs);
      await sleep(1600);
    }
    for (const base of step.opp) {
      const spell = base.endsWith("_SB");
      const id = idFor("opp", base);
      emit({ t: "reveal", seat: 1, card: card(id, base), pos: spell ? null : { location: (r + 1) % 3, side: 1, space: 0 } });
      if (!spell) board.opp.push(base);
      writeState({ id: logId, round, phase: "reveal" }, cardsOnScreen(board, []), locs);
      await sleep(1600);
    }
    for (const [side, base] of step.kills) {
      emit({ t: "kill", seat: side === "me" ? 0 : 1, card: lastId(side, base) });
      board[side] = board[side].filter((b, i) => i !== board[side].lastIndexOf(base));
    }
    emit({ t: "phase", round, phase: "combat", hand: [4, 4], deck: [...deckLeft], mana: null, maxMana: null, towers: step.towers });
    writeState({ id: logId, round, phase: "combat" }, cardsOnScreen(board, []), locs);
    await sleep(2500);
  }
  const rounds = SCRIPT.length;
  emit({ t: "end", outcome: RESULT, reason: "Normal", round: rounds, durationS: Math.round(90 * rounds / SPEED) });
  await sleep(1500);
  emit({ t: "result", outcome: RESULT, vp: { before: 40, after: RESULT === "Win" ? 50 : 32 }, rank: { before: "Knight II", after: "Knight II" }, tier: { before: "Knight", after: "Knight" } });
  writeState(null, [], []);
  console.log(`partita ${n} finita: ${RESULT}`);
}

/** Le carte a schermo per state.json: tabellone dei due lati in tre corsie, la mia mano in basso. */
function cardsOnScreen(board, inHand) {
  const out = [];
  const lane = (i) => 0.2 + (i % 3) * 0.24;
  board.me.forEach((b, i) => out.push({ key: `${b}_V00000`, side: "player", zone: "board", rect: [lane(i), 0.55 + Math.floor(i / 3) * 0.1, 0.07, 0.12] }));
  board.opp.forEach((b, i) => out.push({ key: `${b}_V00000`, side: "opponent", zone: "board", rect: [lane(i), 0.22 + Math.floor(i / 3) * 0.1, 0.07, 0.12] }));
  inHand.forEach((b, i) => out.push({ key: `${b}_V00000`, side: "player", zone: "hand", rect: [0.36 + i * 0.07, 0.86, 0.07, 0.12] }));
  return out;
}

let n = 1;
for (;;) {
  await playOne(n++);
  if (!LOOP) break;
  await sleep(20_000);
}
