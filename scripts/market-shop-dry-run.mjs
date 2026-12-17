// PROVA A SECCO del blocco "17/12/2026: ANNUNCI DELLO SHOP" sul database vero: applica SOLO quello, in una transazione, salva
// quattro annunci finti dello Shop, attiva due canali di prova e alla fine fa SEMPRE rollback: sul database non resta nulla e su
// Discord non parte niente. Pochi secondi; fino al rollback aspetta solo chi scrive public.market_new_listings (il lettore veloce).
// Con --apply, e solo se tutti i controlli passano, dopo il rollback applica davvero quel blocco e basta.
// Uso, dalla radice del repo: node scripts/market-shop-dry-run.mjs [--apply]
import { existsSync, readFileSync } from "node:fs";
import pg from "pg";
import { schemaProblems } from "./schema-guard.mjs";

const MARKER = "-- ===== 17/12/2026: ANNUNCI DELLO SHOP =====";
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

const now = Math.floor(Date.now() / 1000);
const id = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const url = (n) => `https://omnimeta.shop/card/Prova_unique?offer=${id(n)}`;

await db.connect();
try {
  await db.query("begin");
  await db.query("set local lock_timeout = '10s'");
  const steamBefore = (await db.query("select count(*) as n, coalesce(max(id), 0) as top from public.market_new_listings")).rows[0];
  await db.query(block);
  await db.query(block); // idempotente
  check("blocco applicato due volte", true);
  const steamAfter = (await db.query("select count(*) as n, count(*) filter (where store = 'steam' and url is null) as steam from public.market_new_listings")).rows[0];
  check("gli annunci di Steam restano com'erano", steamAfter.n === steamBefore.n && steamAfter.steam === steamBefore.n, { steamBefore, steamAfter });
  const fx = (await db.query("select usd_per_eur from public.market_fx order by day desc limit 1")).rows[0]?.usd_per_eur;
  check("c'è un cambio BCE per gli euro", fx > 0, fx);

  const set = (target, grades) => attempt("select public.market_feed_set($1, 'discord', $2, 'prova', 'it', $3, null, false, 'prova') as r", [key, target, grades]);
  check("canale di prova con i gradi 1 e 10", (await set("100000000000000011", ["1", "10"])).rows[0]?.r?.active === true);
  await set("100000000000000012", null);
  const rows = [
    [id(1), "Prova_unique", "10", 1000, "EUR", url(1), now - 30], // nuovo, in euro
    [id(2), "Prova_unique", "1", 250, "USD", url(2), now - 60], // nuovo, in dollari
    [id(3), "Prova_unique", "-", 500, "USD", url(3), now - 3 * 86400], // vecchio di tre giorni: si salva, non si manda
    [id(4), "Prova_unique", "9.5", 500, "USD", url(4), now - 8 * 86400], // oltre i 7 giorni: niente
    ["non-un-uuid", "Prova_unique", "1", 500, "USD", url(5), now], // id sporco
    [id(6), "Prova_unique", "1", 500, "USD", "javascript:alert(1)", now], // indirizzo sporco
  ];
  const ingest = (r) => attempt("select public.market_shop_ingest($1, 'origins', $2) as n", [key, JSON.stringify(r)]);
  const first = await ingest(rows);
  check("tre annunci salvati, gli altri scartati", first.rows[0]?.n === 3, first);
  check("una seconda volta nessuno", (await ingest(rows)).rows[0]?.n === 0);
  check("con il segreto sbagliato niente", /forbidden/.test((await attempt("select public.market_shop_ingest($1, 'origins', '[]')", ["x".repeat(40)])).error));
  const euro = (await db.query("select cents from public.market_new_listings where listing_id = $1", [id(1)])).rows[0]?.cents;
  check("gli euro diventano dollari col cambio BCE", euro === Math.round(1000 * Number(fx)), { euro, fx });
  check("un id di Steam fatto di lettere resta rifiutato", /market_new_listings_store_ok/.test((await attempt("insert into public.market_new_listings (source, hash_name, listing_id, grade, cents) values ('origins', 'x', 'abc', '1', 5)")).error));
  check("un annuncio dello Shop senza indirizzo è rifiutato", /market_new_listings_store_ok/.test((await attempt("insert into public.market_new_listings (source, store, hash_name, listing_id, grade, cents) values ('origins', 'shop', 'x', $1, '1', 5)", [id(9)])).error));

  const taken = (await attempt("select target, store, grade, url from public.market_feed_take($1, 'discord') where target like '10000000000000001_' order by target, listing", [key])).rows;
  const mine = taken.filter((r) => r.store === "shop").map((r) => `${r.target.slice(-1)}:${r.grade}`).sort();
  check("ogni canale riceve quelli dei suoi gradi, il vecchio no", mine.join(" ") === "1:1 1:10 2:1 2:10", taken);
  check("con l'indirizzo dell'offerta", taken.filter((r) => r.store === "shop").every((r) => r.url?.startsWith("https://omnimeta.shop/")));
  check("una volta sola, anche con la funzione di prima", (await attempt("select * from public.market_feed_claim($1, 'discord') where target like '10000000000000001_'", [key])).rows.length === 0);
  await db.query("set local role anon");
  check("market_new_listings chiusa al browser", /permission denied/.test((await attempt("select * from public.market_new_listings limit 1")).error));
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
  const t = await db.query("select to_regprocedure('public.market_feed_take(text,text)') is not null and to_regprocedure('public.market_shop_ingest(text,text,jsonb)') is not null as ok");
  console.log(t.rows[0].ok ? "\nMIGRAZIONE FATTA: gli annunci dello Shop entrano nel feed." : "\nMigrazione non riuscita.");
  await db.end();
  process.exit(t.rows[0].ok ? 0 : 1);
}
await db.end();
console.log(failures ? `\n${failures} controlli falliti (rollback fatto, database invariato)` : "\nTutto a posto (rollback fatto, database invariato)");
process.exit(failures ? 1 : 0);
