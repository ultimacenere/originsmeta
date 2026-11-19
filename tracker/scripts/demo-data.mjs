/**
 * Dati finti per la demo e per gli screenshot dell'app (Tracker V2.0, 19/11/2026): una cartella dati con uno storico di
 * partite plausibile, scritto da zero con carte vere del database del sito (src/cards.json, `npm run cards`). Nessun
 * dato di un giocatore vero: mazzi scelti a sorte con un seme fisso, avversari con la sola Leggendaria e le carte giocate.
 *
 *   node scripts/demo-data.mjs <cartella> [--matches 28] [--seed 7]
 *
 * Poi: ORIGINSMETA_TRACKER_DATA=<cartella> electron . --capture=out/x.png --capture-unlocked (o `npm start` con la
 * stessa variabile). La cartella si può cancellare quando si vuole.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const dir = args.find((a) => !a.startsWith("--"));
if (!dir) {
  console.error("uso: node scripts/demo-data.mjs <cartella> [--matches 28] [--seed 7]");
  process.exit(1);
}
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? Number(args[i + 1]) : def;
};
const N = opt("matches", 28);
let seed = opt("seed", 7) >>> 0 || 7;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const pick = (list) => list[Math.floor(rnd() * list.length)];

const cards = JSON.parse(fs.readFileSync(path.join(root, "src", "cards.json"), "utf8"));
const active = Object.entries(cards).filter(([, c]) => c.a === 1 && c.t !== "token");
const legendaries = active.filter(([, c]) => c.l === 1).map(([k]) => k);
const pool = active.filter(([, c]) => c.l !== 1).map(([k]) => k);

/** I due mazzi del giocatore della demo: quello dei maialini del test del registro e un Robin Hood fatto a sorte. */
const PIGS = ["C00046_MC", "C00162_SB", "C00199_MB", "C00002_MB", "C00155_MB", "C00021_MB", "C00131_MB", "C00074_MB", "C00125_MB", "C00013_SB", "C00126_MB", "C00015_SB", "C00108_SB"];
function randomDeck(legendary) {
  const out = new Set();
  while (out.size < 12) out.add(pick(pool));
  return [legendary, ...out];
}
const MY_DECKS = [
  { name: "Pigs Aggro", cards: PIGS },
  { name: "Sherwood", cards: randomDeck("C00065_MC") },
];

const mana = (k) => cards[k]?.m ?? 1;
function plays(deck, oppLegendary, turns) {
  const out = [];
  const opp = [oppLegendary, ...Array.from({ length: 8 }, () => pick(pool))];
  for (let turn = 1; turn <= turns; turn++) {
    for (const [me, list] of [[true, deck], [false, opp]]) {
      let budget = turn;
      const n = 1 + Math.floor(rnd() * 2);
      for (let i = 0; i < n; i++) {
        const options = list.filter((k) => mana(k) <= budget && (turn >= 4 || !cards[k]?.l));
        if (!options.length) break;
        const card = pick(options);
        budget -= mana(card);
        out.push({ turn, me, card, lane: cards[card]?.t === "spell" ? null : Math.floor(rnd() * 3) });
      }
    }
  }
  return { list: out, oppCards: [...new Set(out.filter((p) => !p.me).map((p) => p.card))] };
}

const now = Date.now();
const lines = [];
let at = now - 40 * 60_000;
for (let i = 0; i < N; i++) {
  const deck = rnd() < 0.62 ? MY_DECKS[0] : MY_DECKS[1];
  const oppLeg = pick(legendaries.filter((k) => k !== deck.cards[0]));
  const turns = 6 + Math.floor(rnd() * 5);
  const p = plays(deck.cards, oppLeg, turns);
  const win = rnd() < (deck === MY_DECKS[0] ? 0.61 : 0.5);
  lines.push({
    v: 2,
    id: (i + 1).toString(16).padStart(32, "0"),
    endedAt: new Date(at).toISOString(),
    result: win ? "W" : "L",
    queue: rnd() < 0.7 ? "ranked" : "normal",
    deck: { name: deck.name, legendary: deck.cards[0], cards: deck.cards, code: null },
    rank: null,
    opponent: { legendary: oppLeg, cards: p.oppCards },
    arena: null,
    locationPool: null,
    turns,
    plays: p.list,
    missed: "",
  });
  at -= (35 + rnd() * 180) * 60_000;
}
fs.mkdirSync(dir, { recursive: true });
// dal più vecchio: lo storico si scrive in ordine di arrivo
fs.writeFileSync(path.join(dir, "matches.jsonl"), lines.reverse().map((l) => JSON.stringify(l)).join("\n") + "\n");
// avviso dello scanner già letto: nella demo non serve (scan.json, main.ts)
if (!fs.existsSync(path.join(dir, "scan.json"))) fs.writeFileSync(path.join(dir, "scan.json"), JSON.stringify({ on: true, noticeSeen: true }));
console.log(`${lines.length} partite finte in ${path.join(dir, "matches.jsonl")}`);
