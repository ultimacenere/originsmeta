// PROVA A SECCO del blocco "13/12/2026: PREZZI PER GRADO DEL MERCATO" sul database vero: applica SOLO quel blocco di
// supabase/schema.sql in una transazione, salva i prezzi per grado finti di una carta vera, controlla coda, lettura e
// permessi e alla fine fa SEMPRE rollback: sul database non resta nulla. Pochi secondi; il blocco crea tabelle con la chiave
// esterna verso public.market_items, quindi fino al rollback aspetta solo il raccoglitore dei prezzi.
// Con --apply, e solo se tutti i controlli passano, dopo il rollback applica davvero quel blocco e basta: pochi secondi,
// senza rifare tutto lo schema (che terrebbe bloccate le tabelle del sito).
// Serve CRON_SECRET in .env.local. Uso, dalla radice del repo: node scripts/market-grades-dry-run.mjs [--apply]
import { existsSync, readFileSync } from "node:fs";
import pg from "pg";
import { schemaProblems } from "./schema-guard.mjs";

const MARKER = "-- ===== 13/12/2026: PREZZI PER GRADO DEL MERCATO =====";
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
const KEY = (process.env.CRON_SECRET ?? env.CRON_SECRET ?? "").trim();
if (KEY.length < 32) {
  console.error("Manca CRON_SECRET in .env.local (lo stesso di Vercel e di scripts/set-cron-key.mjs).");
  process.exit(1);
}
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
const attempt = async (text, params = []) => {
  await db.query("savepoint t");
  try {
    const r = await db.query(text, params);
    await db.query("release savepoint t");
    return { rows: r.rows, error: "" };
  } catch (e) {
    await db.query("rollback to savepoint t");
    return { rows: [], error: e.message };
  }
};

await db.connect();
try {
  await db.query("begin");
  await db.query("set local lock_timeout = '10s'");
  await db.query("set local statement_timeout = '60s'");
  await db.query(block);
  check("blocco applicato", true);
  await db.query("set local role anon");
  const queue = await attempt("select hash_name, listings from public.market_grades_queue('origins', 3)");
  check("coda delle carte da leggere", queue.rows.length === 3 && queue.rows.every((q) => q.hash_name.endsWith("_unique") && q.listings > 0), queue.error || queue.rows);
  const hash = queue.rows[0]?.hash_name;
  const item = { hash_name: hash, currency: "USD", total: 3, read: 3, grades: [["10E", 900, 1], ["8", 61, 2]] };
  const bad = await attempt("select public.market_ingest_grades('sbagliato', 'origins', $1::jsonb, 1.1)", [JSON.stringify([item])]);
  check("segreto sbagliato rifiutato", /forbidden/.test(bad.error), bad.error);
  const save = (items) => attempt("select public.market_ingest_grades($1, 'origins', $2::jsonb, 1.1) as n", [KEY, JSON.stringify(items)]);
  const first = await save([item, { ...item, grades: [["99", 1, 1]] }]);
  check("carta salvata, quella sporca saltata", first.rows[0]?.n === 1, first.error || first.rows);
  await save([{ ...item, grades: null }]);
  const row = (await attempt("select grades, read_at from public.market_grades where source = 'origins' and hash_name = $1", [hash])).rows[0];
  check("prezzi per grado letti, e tenuti quando Steam non risponde", JSON.stringify(row?.grades) === JSON.stringify(item.grades) && row.read_at, row);
  const write = await attempt("insert into public.market_grades (source, hash_name) values ('origins', $1)", [hash]);
  check("scrittura diretta rifiutata", /permission denied|row-level security/.test(write.error), write.error);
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
  // l'API di Supabase rilegge lo schema subito: senza, le funzioni nuove risponderebbero 404 per un po'
  await db.query("notify pgrst, 'reload schema'");
  await db.query("commit");
  const t = await db.query("select to_regclass('public.market_grades') is not null as ok");
  console.log(t.rows[0].ok ? "\nMIGRAZIONE FATTA: tabelle dei prezzi per grado create." : "\nMigrazione non riuscita.");
  await db.end();
  process.exit(t.rows[0].ok ? 0 : 1);
}
await db.end();
console.log(failures ? `\n${failures} controlli falliti (rollback fatto, database invariato)` : "\nTutto a posto (rollback fatto, database invariato)");
process.exit(failures ? 1 : 0);
