/**
 * Le chiavi dei luoghi che arrivano dalle partite e che il sito non conosce ancora (11/12/2026):
 *   node scripts/location-keys.mjs [patch]
 * Legge gli stessi aggregati pubblici di /analytics/locations (tracker_stats_match, chiave pubblica) e stampa le chiavi
 * che mancano in src/lib/data/locationKeys.ts. I testi ufficiali di una chiave: `node scripts/game-texts.mjs --luoghi <chiavi>`.
 */
import fs from "node:fs";

const here = (p) => new URL(`../${p}`, import.meta.url);
const env = fs.readFileSync(here("src/lib/supabase/env.ts"), "utf8");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || env.match(/https:\/\/[a-z0-9]+\.supabase\.co/)?.[0];
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || env.match(/sb_publishable_[\w-]+/)?.[0];
const known = new Set(fs.readFileSync(here("src/lib/data/locationKeys.ts"), "utf8").match(/LN[0-9]{4}/g));

const res = await fetch(`${url}/rest/v1/rpc/tracker_stats_match`, {
  method: "POST",
  headers: { apikey: key, "content-type": "application/json" },
  body: JSON.stringify({ p_patch: process.argv[2] || "0.9", p_costs: {} }),
});
if (!res.ok) {
  console.error(`tracker_stats_match: ${res.status} (migrazione non ancora fatta?)`);
  process.exit(1);
}
const rows = (await res.json())?.locations ?? [];
const missing = rows.filter((r) => !known.has(r.key));
console.log(`${rows.length} luoghi nelle partite, ${missing.length} sconosciuti`);
for (const r of missing) console.log(`${r.key}  ${r.games} partite`);
