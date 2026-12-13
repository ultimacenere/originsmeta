// PROVA A SECCO del blocco "13/12/2026: PREZZO DEL CONTROLLO PRECEDENTE" sul database vero: applica SOLO quel blocco di
// supabase/schema.sql in una transazione, finge un controllo nuovo su un pezzo vero, guarda che il prezzo di prima resti
// scritto e che ogni annuncio abbia la sua ora, e alla fine fa SEMPRE rollback: sul database non resta nulla. Pochi secondi; fino al rollback aspetta solo chi
// legge o scrive public.market_items, market_depth e market_grades.
// Con --apply, e solo se tutti i controlli passano, dopo il rollback applica davvero quel blocco e basta: pochi secondi,
// senza rifare tutto lo schema (che terrebbe bloccate le tabelle del sito).
// Uso, dalla radice del repo: node scripts/market-prev-dry-run.mjs [--apply]
import { existsSync, readFileSync } from "node:fs";
import pg from "pg";
import { schemaProblems } from "./schema-guard.mjs";

const MARKER = "-- ===== 13/12/2026: PREZZO DEL CONTROLLO PRECEDENTE =====";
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
  const one = (await db.query("select hash_name, price from public.market_items where source = 'origins' and price is not null order by hash_name limit 1")).rows[0];
  const read = async () => (await db.query("select price, price_prev from public.market_items where source = 'origins' and hash_name = $1", [one.hash_name])).rows[0];
  const visit = (price, minutes) => db.query("update public.market_items set price = $2, last_seen = now() + make_interval(mins => $3) where source = 'origins' and hash_name = $1", [one.hash_name, price, minutes]);
  await visit(one.price + 5, 10);
  let r = await read();
  check("controllo nuovo: resta scritto il prezzo di prima", r.price === one.price + 5 && r.price_prev === one.price, r);
  await visit(one.price + 5, 11);
  r = await read();
  check("riletto nello stesso giro: non conta", r.price_prev === one.price, r);
  await visit(one.price + 5, 20);
  r = await read();
  check("controllo dopo senza novità: uguale", r.price_prev === one.price + 5, r);
  const when = (await db.query("select price_at is not null as ok from public.market_items where source = 'origins' and hash_name = $1", [one.hash_name])).rows[0];
  check("prezzo cambiato: resta scritto quando", when.ok);
  // quando è comparso ogni annuncio
  const left = (await db.query("select count(*)::int as n from public.market_depth where book_at is not null and jsonb_array_length(sells) > 0 and sells -> 0 -> 2 is null")).rows[0].n;
  check("ogni prezzo del libro ha la sua ora", left === 0, left);
  const nulls = (await db.query("select count(*)::int as n from public.market_grades where offers::text like '%null]%'")).rows[0].n;
  check("ogni annuncio di una carta ha la sua ora", nulls === 0, nulls);
  const dep = (await db.query("select hash_name, sells from public.market_depth where source = 'origins' and jsonb_array_length(sells) between 1 and 30 order by hash_name limit 1")).rows[0];
  const book = [...dep.sells.map(([p, n]) => [p, n]), [99999999, 1]];
  await db.query("update public.market_depth set sells = $2::jsonb, book_at = now() where source = 'origins' and hash_name = $1", [dep.hash_name, JSON.stringify(book)]);
  const got = (await db.query("select sells from public.market_depth where source = 'origins' and hash_name = $1", [dep.hash_name])).rows[0].sells;
  check("un prezzo nuovo ha l'ora di adesso, gli altri tengono la loro", got.at(-1)[2] > 0 && dep.sells.every((x, i) => got[i][2] === x[2]), got);
  await db.query("set local role anon");
  const seen = await attempt("select price_prev from public.market_items where source = 'origins' limit 1");
  check("il sito lo legge", seen.rows.length === 1, seen.error);
  const write = await attempt("update public.market_items set price_prev = 1 where hash_name = $1", [one.hash_name]);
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
  const t = await db.query("select exists (select 1 from pg_trigger where tgname = 'market_items_prev' and tgrelid = 'public.market_items'::regclass) as ok");
  console.log(t.rows[0].ok ? "\nMIGRAZIONE FATTA: il prezzo del controllo precedente e l'ora di ogni annuncio si salvano dal prossimo giro." : "\nMigrazione non riuscita.");
  await db.end();
  process.exit(t.rows[0].ok ? 0 : 1);
}
await db.end();
console.log(failures ? `\n${failures} controlli falliti (rollback fatto, database invariato)` : "\nTutto a posto (rollback fatto, database invariato)");
process.exit(failures ? 1 : 0);
