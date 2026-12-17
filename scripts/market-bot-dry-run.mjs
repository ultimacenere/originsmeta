// PROVA A SECCO dei blocchi "17/12/2026: BOT DEGLI ANNUNCI" e "DA QUANDO PUO ESSERE IN VENDITA" sul database vero: applica SOLO quelli, in
// una transazione, attiva due canali di prova, simula un annuncio nuovo e alla fine fa SEMPRE rollback: sul database non resta nulla
// e su Discord non parte niente. Pochi secondi; fino al rollback aspetta solo chi scrive public.market_grades.
// Con --apply, e solo se tutti i controlli passano, dopo il rollback applica davvero quel blocco e basta.
// Uso, dalla radice del repo: node scripts/market-bot-dry-run.mjs [--apply]
import { existsSync, readFileSync } from "node:fs";
import pg from "pg";
import { schemaProblems } from "./schema-guard.mjs";

const MARKER = "-- ===== 17/12/2026: BOT DEGLI ANNUNCI =====";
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
const SINCE = "-- ===== 17/12/2026: DA QUANDO PUO ESSERE IN VENDITA =====";
if (sql.indexOf(SINCE) < start) {
  console.error(`Manca il blocco "${SINCE}" in supabase/schema.sql.`);
  process.exit(1);
}
const nextBlock = sql.indexOf("\n-- ===== ", sql.indexOf(SINCE) + SINCE.length);
const block = sql.slice(start, nextBlock < 0 ? undefined : nextBlock);

const envFile = existsSync(".env.local") ? ".env.local" : "C:/Users/User/Desktop/originsmeta/.env.local";
const env = Object.fromEntries(
  readFileSync(envFile, "utf8")
    .split(/\r?\n/)
    .filter((l) => l && !l.startsWith("#") && l.includes("="))
    .map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()]),
);
const key = env.CRON_SECRET ?? "";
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
  // il raccoglitore scrive di continuo: se salvasse fra i due confronti sembrerebbe un errore nostro
  await db.query("lock table public.market_grades, public.market_depth in share row exclusive mode");
  const shape = async () => (await db.query("select md5(string_agg(source || hash_name || (select string_agg(concat_ws(',', o ->> 0, o ->> 1, o ->> 2, o ->> 3), ';' order by n) from jsonb_array_elements(offers) with ordinality as e(o, n)), '|' order by source, hash_name)) as g, (select md5(string_agg(source || hash_name || (select string_agg(concat_ws(',', o ->> 0, o ->> 1, o ->> 2), ';' order by n) from jsonb_array_elements(sells) with ordinality as e(o, n)), '|' order by source, hash_name)) from public.market_depth where jsonb_typeof(sells) = 'array') as d from public.market_grades where jsonb_typeof(offers) = 'array'")).rows[0];
  const before = await shape();
  await db.query(block);
  await db.query(block); // idempotente
  check("blocchi applicati due volte", true);
  check("prezzi, gradi e ore di prima non cambiano", JSON.stringify(await shape()) === JSON.stringify(before));
  const filled = (await db.query("select count(*) filter (where (o ->> 3)::bigint > extract(epoch from now()) - 86400) as giorno, count(*) filter (where (o ->> 3)::bigint > extract(epoch from now()) - 86400 and jsonb_array_length(o) = 5) as col, count(*) filter (where jsonb_array_length(o) = 5 and (o ->> 4)::bigint > (o ->> 3)::bigint) as storti from public.market_grades, jsonb_array_elements(offers) as o")).rows[0];
  console.log("     ultime 24 ore:", filled.giorno, "annunci di carte, con il limite:", filled.col);
  check("il limite non viene mai dopo l'ora", Number(filled.storti) === 0);
  const set = (target, grades, max) => attempt("select public.market_feed_set($1, 'discord', $2, 'prova', 'it', $3, $4, false, 'prova') as r", [key, target, grades, max]);
  check("il segreto del cron vale", (await set("100000000000000001", ["1"], null)).rows[0]?.r?.active === true);
  check("con il segreto sbagliato niente", /forbidden/.test((await attempt("select public.market_feed_claim($1, 'discord')", ["x".repeat(40)])).error));
  await set("100000000000000002", null, 50);
  // a bot acceso ci sono già carte seguite e annunci: qui si parte da zero, e il rollback li rimette
  await db.query("delete from public.market_new_listings");
  await db.query("delete from public.market_watch");
  const card = (await db.query("select g.hash_name, g.offers, i.listings, i.price from public.market_grades g join public.market_items i using (source, hash_name) where g.source = 'origins' and g.read = g.total and jsonb_array_length(g.offers) between 1 and 20 order by g.full_at desc limit 1")).rows[0];
  const diff = (n) => attempt("select * from public.market_watch_diff($1, 'origins', $2)", [key, JSON.stringify([[card.hash_name, n, card.price]])]);
  check("una carta mai seguita si legge senza annunciare", (await diff(card.listings)).rows[0]?.warm === true);
  const ingest = (offers) =>
    attempt("select public.market_ingest_offers($1, 'origins', $2, null)", [key, JSON.stringify([{ hash_name: card.hash_name, currency: "USD", total: offers.length, complete: true, offers }])]);
  const old = card.offers.map((o) => o.slice(0, 3));
  const saved = await ingest(old);
  check("lettura intera salvata", !saved.error, saved.error);
  const done = await attempt("select public.market_watch_done($1, 'origins', $2) as r", [key, card.hash_name]);
  check("da adesso la carta è seguita", done.rows[0]?.r === true, done.error);
  check("cresciuta: da leggere subito", (await diff(card.listings + 1)).rows[0]?.warm === false);
  await db.query("update public.market_watch set dirty = false, seen_at = now() - interval '1 hour'");
  check("dopo un'ora di pausa, niente di cambiato: non si rilegge", (await diff(card.listings + 1)).rows.length === 0);
  await db.query("update public.market_watch set seen_at = now() - interval '1 hour'");
  check("dopo un'ora di pausa è cresciuta: si leggono solo le nuove", (await diff(card.listings + 2)).rows[0]?.warm === false);
  const page = await attempt("select public.market_watch_page($1, 'origins', $2, 'USD', $3) as r", [key, card.hash_name, JSON.stringify([...old, ["99999999999999999", "1", 40], ["99999999999999998", "1", 90]])]);
  check("due annunci nuovi, quelli di prima no", page.rows[0]?.r === 2, page);
  const again = await ingest([...old, ["99999999999999999", "1", 40], ["99999999999999998", "1", 90], ["99999999999999997", "9", 45]]);
  const times = (await db.query("select o ->> 0 as id, jsonb_array_length(o) as n, (o ->> 3)::bigint - (o ->> 4)::bigint as gap from public.market_grades, jsonb_array_elements(offers) as o where source = 'origins' and hash_name = $1", [card.hash_name])).rows;
  check("gli annunci nuovi hanno il limite", times.filter((t) => t.id.startsWith("9999999999999999") && t.n === 5 && Number(t.gap) >= 0).length === 3, times);
  check("il trigger ne aggiunge uno solo", !again.error && Number((await db.query("select count(*) as n from public.market_new_listings")).rows[0].n) === 3, again.error);
  const claimed = (await attempt("select target, cents from public.market_feed_claim($1, 'discord') where target like '10000000000000000_' order by target, cents", [key])).rows.map((r) => `${r.target.slice(-1)}:${r.cents}`);
  check("ogni canale riceve i suoi", claimed.join(" ") === "1:40 1:90 2:40 2:45", claimed);
  check("una volta sola", (await attempt("select * from public.market_feed_claim($1, 'discord')", [key])).rows.length === 0);
  await db.query("set local role anon");
  for (const t of ["market_feeds", "market_new_listings", "market_watch", "market_watch_runs"]) check(`${t} chiusa al browser`, /permission denied/.test((await attempt(`select * from public.${t} limit 1`)).error));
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
  const t = await db.query("select to_regprocedure('public.market_feed_claim(text,text)') is not null as ok");
  console.log(t.rows[0].ok ? "\nMIGRAZIONE FATTA: il bot può registrare i canali." : "\nMigrazione non riuscita.");
  await db.end();
  process.exit(t.rows[0].ok ? 0 : 1);
}
await db.end();
console.log(failures ? `\n${failures} controlli falliti (rollback fatto, database invariato)` : "\nTutto a posto (rollback fatto, database invariato)");
process.exit(failures ? 1 : 0);
