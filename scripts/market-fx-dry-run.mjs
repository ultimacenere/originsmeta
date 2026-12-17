// PROVA A SECCO del blocco "17/12/2026: CAMBIO DI STEAM" sul database vero: applica SOLO quel blocco di supabase/schema.sql in
// una transazione, finge su un oggetto di prova due letture a cavallo del cambio di Steam, conta gli annunci che perdono l'ora
// sbagliata e alla fine fa SEMPRE rollback: sul database non resta nulla. Pochi secondi; fino al rollback aspetta solo chi legge o
// scrive public.market_depth.
// Con --apply, e solo se tutti i controlli passano, dopo il rollback applica davvero quel blocco e basta.
// Uso, dalla radice del repo: node scripts/market-fx-dry-run.mjs [--apply]
import { existsSync, readFileSync } from "node:fs";
import pg from "pg";
import { schemaProblems } from "./schema-guard.mjs";

const MARKER = "-- ===== 17/12/2026: CAMBIO DI STEAM =====";
const sql = readFileSync("supabase/schema.sql", "utf8");
const problems = schemaProblems(sql);
if (problems.length) {
  console.error("schema.sql rifiutato da schema-guard:", problems);
  process.exit(1);
}
const start = sql.indexOf(MARKER);
if (start < 0) {
  console.error(`Manca il blocco "${MARKER}" in supabase/schema.sql.`);
  process.exit(1);
}
const nextBlock = sql.indexOf("\n-- ===== ", start + MARKER.length);
const block = sql.slice(start, nextBlock < 0 ? undefined : nextBlock);

const envFile = existsSync(".env.local") ? ".env.local" : "C:/Users/User/Desktop/originsmeta/.env.local";
const env = Object.fromEntries(
  readFileSync(envFile, "utf8")
    .split(/\r?\n/)
    .filter((l) => l && !l.startsWith("#") && l.includes("="))
    .map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()]),
);
const db = new pg.Client({
  host: env.SUPABASE_DB_HOST,
  port: Number(env.SUPABASE_DB_PORT || 5432),
  user: env.SUPABASE_DB_USER,
  password: env.SUPABASE_DB_PASSWORD,
  database: "postgres",
  ssl: env.SUPABASE_DB_SSL === "off" ? false : { rejectUnauthorized: false },
  connectionTimeoutMillis: 15000,
});
let failures = 0;
const check = (name, ok, detail = "") => {
  if (!ok) failures++;
  console.log(`${ok ? "ok  " : "NO  "} ${name}${!ok && detail !== "" ? ` — ${JSON.stringify(detail)}` : ""}`);
};
const withTime = "select count(*)::int as n from public.market_depth d cross join lateral jsonb_array_elements(d.sells) as e(v) where jsonb_typeof(d.sells) = 'array' and (e.v ->> 2)::bigint > 0";

await db.connect();
try {
  await db.query("begin");
  await db.query("set local lock_timeout = '10s'");
  await db.query("set local statement_timeout = '60s'");
  const before = (await db.query(withTime)).rows[0].n;
  await db.query(block);
  const after = (await db.query(withTime)).rows[0].n;
  check("blocco applicato", true);
  await db.query(block);
  check("riapplicato: non cambia altro", (await db.query(withTime)).rows[0].n === after);
  console.log(`     annunci con un'ora: ${before} prima, ${after} dopo (${before - after} erano già in vendita)`);
  const hash = (await db.query("select hash_name from public.market_depth where source = 'origins' and book_at is not null order by hash_name limit 1")).rows[0].hash_name;
  const read = async (sells, at) => {
    await db.query("update public.market_depth set sells = $2, book_at = $3 where source = 'origins' and hash_name = $1", [hash, JSON.stringify(sells), at]);
    return (await db.query("select sells from public.market_depth where source = 'origins' and hash_name = $1", [hash])).rows[0].sells.map((s) => s[2]);
  };
  const sec = (iso) => Date.parse(iso) / 1000;
  await read([], "2026-12-16T10:00:00Z");
  const t0 = sec("2026-12-16T11:00:00Z");
  check("prima lettura dopo il vuoto: tutti trovati allora", (await read([[100, 1], [200, 2], [500, 1]], "2026-12-16T11:00:00Z")).every((s) => s === t0));
  const day = await read([[100, 1], [200, 2], [499, 1]], "2026-12-16T13:00:00Z");
  check("di giorno un prezzo cambiato da solo è un annuncio nuovo", day[0] === t0 && day[2] === sec("2026-12-16T13:00:00Z"), day);
  await read([[100, 1], [200, 2], [499, 1]], "2026-12-16T21:00:00Z");
  const night = await read([[100, 1], [200, 1], [201, 1], [350, 1], [502, 1]], "2026-12-16T23:00:00Z");
  check("a cavallo del cambio di Steam gli annunci restano gli stessi", night[0] === t0 && night[1] === t0 && night[2] === t0 && night[4] === day[2], night);
  check("quello davvero nuovo si riconosce", night[3] === sec("2026-12-16T23:00:00Z"), night);
  check("la coda delle carte risponde", (await db.query("select * from public.market_offers_queue('origins', 50)")).rows.every((r) => r.hash_name.endsWith("_unique") && r.listings > 0));
} catch (e) {
  failures++;
  console.error("ERRORE:", e.message);
} finally {
  await db.query("rollback").catch(() => {});
}
if (process.argv.includes("--apply") && !failures) {
  await db.query("begin");
  await db.query("set local lock_timeout = '10s'");
  await db.query(block);
  await db.query("notify pgrst, 'reload schema'");
  await db.query("commit");
  const t = await db.query("select pg_get_functiondef('public.market_depth_seen()'::regprocedure) like '%America/New_York%' as ok");
  console.log(t.rows[0].ok ? "\nMIGRAZIONE FATTA: gli annunci vecchi non sembrano più nuovi quando cambia il cambio." : "\nMigrazione non riuscita.");
  await db.end();
  process.exit(t.rows[0].ok ? 0 : 1);
}
await db.end();
console.log(failures ? `\n${failures} controlli falliti (rollback fatto, database invariato)` : "\nTutto a posto (rollback fatto, database invariato)");
process.exit(failures ? 1 : 0);
