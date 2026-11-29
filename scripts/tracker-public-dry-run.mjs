// PROVA A SECCO del blocco "29/11/2026: NUMERI DEL TRACKER IN PUBBLICO" sul database vero (29/11/2026): applica SOLO quel
// blocco di supabase/schema.sql in una transazione (una tabella nuova e tre funzioni, niente su public.profiles), crea
// utenti finti e partite finte solo dentro la transazione (email @dryrun.originsmeta.invalid), prova chi può accendere i
// numeri pubblici, che cosa restituisce profile_tracker_public prima e dopo e che una persona non li accende per un'altra,
// e alla fine fa SEMPRE rollback: sul database non resta nulla. Dura pochi secondi; fino al rollback aspettano solo le
// scritture sulle righe finte (la tabella nuova non la usa ancora nessuno).
// Serve il blocco "30/09/2026: TRACKER" già migrato (tracked_matches).
// Uso, dalla radice del repo (checkout principale aggiornato o worktree): node scripts/tracker-public-dry-run.mjs
// Legge .env.local della cartella corrente, altrimenti quello del checkout principale (i worktree non lo hanno).
import { existsSync, readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import pg from "pg";
import { schemaProblems } from "./schema-guard.mjs";

const MARKER = "-- ===== 29/11/2026: NUMERI DEL TRACKER IN PUBBLICO =====";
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
let passed = 0;
const check = (name, ok, detail = "") => {
  if (!ok) failures++;
  else passed++;
  console.log(`${ok ? "ok  " : "NO  "} ${name}${detail ? ` — ${detail}` : ""}`);
};
async function attempt(text, params = []) {
  await db.query("savepoint t");
  try {
    const r = await db.query(text, params);
    await db.query("release savepoint t");
    return { rows: r.rows };
  } catch (e) {
    await db.query("rollback to savepoint t");
    return { error: e.message };
  }
}
const err = (r) => r.error ?? "";
const val = async (text, params) => {
  const r = await attempt(text, params);
  return r.error ? `ERRORE: ${r.error}` : r.rows?.[0]?.v;
};
/** null = anonimo, "postgres" = proprietario (niente RLS), altrimenti un utente con l'accesso fatto */
async function as(uid) {
  await db.query("reset role");
  const id = uid && uid !== "postgres" ? uid : "";
  await db.query(`select set_config('request.jwt.claims', $1, true), set_config('request.jwt.claim.sub', $2, true)`, [id ? JSON.stringify({ sub: id, role: "authenticated" }) : "", id]);
  if (uid === "postgres") return;
  await db.query(`set local role ${id ? "authenticated" : "anon"}`);
}
async function mkUser(email, meta) {
  const id = randomUUID();
  await db.query(
    `insert into auth.users (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
       created_at, updated_at, confirmation_token, recovery_token, email_change_token_new, email_change, phone_change, phone_change_token,
       email_change_token_current, reauthentication_token, is_sso_user, is_anonymous)
     values ($1, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', $2, '', now(),
       '{"provider":"email","providers":["email"]}'::jsonb, $3::jsonb, now(), now(), '', '', '', '', '', '', '', '', false, false)`,
    [id, email, JSON.stringify(meta)],
  );
  return id;
}
let seq = 0;
async function mkMatch(owner, result, patch, legendary) {
  seq++;
  const id = `ddd${String(seq).padStart(29, "0")}`;
  await db.query(`insert into public.tracked_matches (owner, id, ended_at, result, queue, patch, deck_legendary, opponent_legendary, turns) values ($1, $2, now(), $3, 'normal', $4, $5, 'C00002_LL', 8)`, [
    owner,
    id,
    result,
    patch,
    legendary,
  ]);
}
const rowsOf = async (pid) => {
  const r = await attempt(`select patch, legendary, games, wins from public.profile_tracker_public($1) order by patch, legendary nulls last`, [pid]);
  return r.error ? `ERRORE: ${r.error}` : r.rows;
};

await db.connect();
await db.query("begin");
const t0 = Date.now();
try {
  const there = await db.query(`select to_regclass('public.tracked_matches') is not null as t`);
  check("il blocco TRACKER del 30/09 c'è già (tracked_matches)", there.rows[0].t);
  if (failures) throw new Error("prima va migrato il blocco 30/09/2026: TRACKER");
  const r = await attempt(block);
  check("il blocco NUMERI DEL TRACKER IN PUBBLICO si applica", !r.error, r.error ?? "");
  if (failures) throw new Error("blocco non applicato");
  const again = await attempt(block);
  check("e si riapplica (idempotente)", !again.error, again.error ?? "");

  await as("postgres");
  const A = await mkUser("tp-a@dryrun.originsmeta.invalid", { user_name: "zzdry-tp-a" });
  const B = await mkUser("tp-b@dryrun.originsmeta.invalid", { user_name: "zzdry-tp-b" });
  check("utenti finti creati con il profilo", (await val(`select count(*)::int as v from public.profiles where id = any($1::uuid[])`, [[A, B]])) === 2);
  for (const [res, patch, leg] of [
    ["W", "ea-1123", "C00001_LL"],
    ["W", "ea-1123", "C00001_LL"],
    ["L", "ea-1123", "C00001_LL"],
    ["W", "ea-1117", "C00003_LL"],
    [null, "ea-1123", "C00001_LL"],
    ["W", "ea-1123", null],
  ])
    await mkMatch(A, res, patch, leg);
  await mkMatch(B, "W", "ea-1123", "C00001_LL");

  // permessi
  await as(null);
  check("anon non accende i numeri", /permission denied/.test(err(await attempt(`select public.tracker_public_set(true)`))));
  check("anon non legge tracker_public_mine", /permission denied/.test(err(await attempt(`select public.tracker_public_mine()`))));
  check("anon non legge la tabella", /permission denied/.test(err(await attempt(`select * from public.tracker_public_profiles`))));
  check("anon chiama profile_tracker_public: nessuna riga se non è acceso", JSON.stringify(await rowsOf(A)) === "[]");
  await as(A);
  check("un iscritto non legge la tabella", /permission denied/.test(err(await attempt(`select * from public.tracker_public_profiles`))));
  check("un iscritto non scrive la tabella", /permission denied/.test(err(await attempt(`insert into public.tracker_public_profiles (owner) values ($1)`, [B]))));
  check("A all'inizio: spenti", (await val(`select public.tracker_public_mine() as v`)) === false);

  // accendere
  check("A accende i suoi numeri", (await val(`select public.tracker_public_set(true) as v`)) === true);
  check("A li vede accesi", (await val(`select public.tracker_public_mine() as v`)) === true);
  check("riaccenderli non dà errore", (await val(`select public.tracker_public_set(true) as v`)) === true);
  await as(B);
  check("B non vede accesi i numeri di A (vede i suoi)", (await val(`select public.tracker_public_mine() as v`)) === false);
  await as(null);
  const rows = await rowsOf(A);
  const want = [
    { patch: "ea-1117", legendary: "C00003_LL", games: 1, wins: 1 },
    { patch: "ea-1123", legendary: "C00001_LL", games: 3, wins: 2 },
    { patch: "ea-1123", legendary: null, games: 1, wins: 1 },
  ];
  check("anon legge le somme di A: per patch e Leggendaria, senza la partita senza esito", JSON.stringify(rows) === JSON.stringify(want), JSON.stringify(rows));
  check("anon non legge quelle di B (non acceso)", JSON.stringify(await rowsOf(B)) === "[]");
  const cols = await attempt(`select * from public.profile_tracker_public($1) limit 1`, [A]);
  check("solo quattro colonne: patch, legendary, games, wins", !cols.error && Object.keys(cols.rows[0] ?? {}).join(",") === "patch,legendary,games,wins", err(cols));

  // spegnere
  await as(A);
  check("A spegne i suoi numeri", (await val(`select public.tracker_public_set(false) as v`)) === false);
  await as(null);
  check("spenti: nessuna riga", JSON.stringify(await rowsOf(A)) === "[]");

  // l'account cancellato porta via la scelta
  await as(A);
  await val(`select public.tracker_public_set(true) as v`);
  await as("postgres");
  await db.query(`delete from auth.users where id = $1`, [A]);
  check("cancellato l'account, la riga se ne va", (await val(`select count(*)::int as v from public.tracker_public_profiles where owner = $1`, [A])) === 0);
} catch (e) {
  check("prova completata", false, e.message);
} finally {
  await db.query("rollback").catch(() => {});
  await db.end();
}
console.log(`\n${passed} controlli passati, ${failures} non passati in ${((Date.now() - t0) / 1000).toFixed(1)} s (rollback fatto: il database non è cambiato).`);
console.log(failures ? "NON applicare il blocco finché non passano tutti." : "Si può applicare il blocco (SQL Editor) o lanciare node scripts/db-migrate.mjs");
process.exit(failures ? 1 : 0);
