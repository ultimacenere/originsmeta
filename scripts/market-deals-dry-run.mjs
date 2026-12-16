// PROVA A SECCO del blocco "16/12/2026: OFFERTE SOTTO LA MEDIA" sul database vero: applica SOLO quel blocco di
// supabase/schema.sql in una transazione, crea un avviso «sotto la media» di prova per un profilo, lo fa scattare e alla fine fa
// SEMPRE rollback: sul database non resta nulla e nessuno riceve niente. Pochi secondi; fino al rollback aspetta solo chi legge
// o scrive public.market_alerts e market_alert_events.
// Con --apply, e solo se tutti i controlli passano, dopo il rollback applica davvero quel blocco e basta.
// Uso, dalla radice del repo: node scripts/market-deals-dry-run.mjs [--apply]
import { createHash, randomBytes } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import pg from "pg";
import { schemaProblems } from "./schema-guard.mjs";

const MARKER = "-- ===== 16/12/2026: OFFERTE SOTTO LA MEDIA =====";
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
  await db.query(block);
  check("riapplicato senza errori", true);
  // un segreto del cron di prova, solo in questa transazione
  const key = randomBytes(24).toString("hex");
  await db.query("insert into public.notify_keys (name, key_hash) values ('live', $1) on conflict (name) do update set key_hash = excluded.key_hash", [createHash("sha256").update(key).digest("hex")]);
  const me = (await db.query("select p.id from public.profiles p where not exists (select 1 from public.market_alerts a where a.user_id = p.id) order by p.created_at limit 1")).rows[0].id;
  const [piece, other] = (await db.query("select x.* from (select distinct on (card) hash_name, slug, card, name, count(*) over (partition by card) as n from public.market_items where source = 'origins' and card is not null order by card, hash_name) x order by x.n desc, x.card limit 2")).rows;
  const sister = (await db.query("select hash_name, slug from public.market_items where source = 'origins' and card = $1 and hash_name <> $2 limit 1", [piece.card, piece.hash_name])).rows[0];
  const insert = (kind, threshold, o = {}) =>
    attempt(
      "insert into public.market_alerts (user_id, game, scope, hash_name, slug, card, name, source, kind, threshold, direction, currency, cooldown_minutes, lang) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, 'EUR', 60, 'it') returning id",
      [me, o.game ?? "origins", o.scope ?? "item", piece.hash_name, piece.slug, piece.card, piece.name, o.source ?? "steam", kind, threshold, o.direction ?? "down"],
    );
  const refused = async (name, ...args) => check(name, /market_alerts_(threshold|kind)_check/.test((await insert(...args)).error));
  await refused("soglia sotto il 5% rifiutata", "avg", 4);
  await refused("soglia con i decimali rifiutata", "avg", 7.5);
  await refused("verso sbagliato rifiutato", "avg", 5, { direction: "up" });
  await refused("fonte diversa da Steam rifiutata", "avg", 5, { source: "any" });
  check("gli avvisi di prima si creano ancora", (await insert("pct", 10)).rows.length === 1);
  const item = (await insert("avg", 5)).rows[0]?.id;
  const card = (await insert("avg", 5, { scope: "card" })).rows[0]?.id;
  check("avviso «sotto la media» creato", Boolean(item && card));
  const due = async (k = key) => attempt("select id, created_at from public.market_deals_due($1)", [k]);
  const fire = (id, hash, price, average, grade, k = key) => attempt("select public.market_deal_fire($1, $2, $3, $4, $5, $6) as r", [k, id, hash, price, average, grade]);
  check("fra quelli da controllare ci sono solo loro", (await due()).rows.filter((r) => [item, card].includes(r.id)).length === 2);
  check("con il segreto sbagliato niente", /forbidden/.test((await due("x".repeat(40))).error) && /forbidden/.test((await fire(item, piece.hash_name, 77, 100, "9", "x".repeat(40))).error));
  check("un'altra carta non lo fa scattare", (await fire(item, other.hash_name, 77, 100, "9")).rows[0]?.r === null);
  if (sister) check("un altro pezzo della carta fa scattare solo quello sulla carta", (await fire(item, sister.hash_name, 77, 100, null)).rows[0]?.r === null && Boolean((await fire(card, sister.hash_name, 77, 100, null)).rows[0]?.r));
  check("un prezzo sopra la media è rifiutato", /invalid/.test((await fire(item, piece.hash_name, 100, 100, "9")).error));
  const fired = await fire(item, piece.hash_name, 77, 100, "9.5");
  check("scatta", Boolean(fired.rows[0]?.r?.notification), fired.error);
  const note = (await db.query("select n.kind, n.target, e.price, e.baseline, e.below_average, e.grade from public.notifications n join public.market_alert_events e on e.notification_id = n.id where n.id = $1", [fired.rows[0].r.notification])).rows[0];
  check("nella busta c'è il pezzo, il prezzo, la media e il grado", note.kind === "price_alert" && note.target === "/market/" + piece.slug && note.price === 77 && note.baseline === 100 && note.below_average && note.grade === "9.5", note);
  check("in pausa non scatta di nuovo", (await fire(item, piece.hash_name, 60, 100, "9.5")).rows[0]?.r === null && !(await due()).rows.some((r) => r.id === item));
  await db.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ sub: me, role: "authenticated" })]);
  await db.query("set local role authenticated");
  const mine = await attempt("select below_average, grade from public.market_alert_events where alert_id = $1", [item]);
  check("chi riceve l'avviso legge il suo scatto", mine.rows.length === 1, mine.error);
  await db.query("set local role anon");
  const hidden = await attempt("select * from public.market_alert_events limit 1");
  check("gli altri no", /permission denied/.test(hidden.error), hidden.error);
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
  const t = await db.query("select to_regprocedure('public.market_deal_fire(text,bigint,text,integer,integer,text)') is not null as ok");
  console.log(t.rows[0].ok ? "\nMIGRAZIONE FATTA: si possono creare gli avvisi «sotto la media»." : "\nMigrazione non riuscita.");
  await db.end();
  process.exit(t.rows[0].ok ? 0 : 1);
}
await db.end();
console.log(failures ? `\n${failures} controlli falliti (rollback fatto, database invariato)` : "\nTutto a posto (rollback fatto, database invariato)");
process.exit(failures ? 1 : 0);
