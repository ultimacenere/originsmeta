// PROVA A SECCO del blocco "02/12/2026: PAREGGIO, DOPPIA SCONFITTA E QUOTA D'ISCRIZIONE" (richiesta di Dogma): esegue
// supabase/schema.sql in UNA transazione, crea utenti finti (email @dryrun.originsmeta.invalid, solo dentro la
// transazione) e prova:
//   1) svizzera da 8: pareggio imposto dallo staff (solo lui, vittorie uguali), doppia sconfitta (i due escono, 0 punti),
//      classifica del database = classifica del sito, turno dopo senza i due, correzioni, chiusura;
//   2) eliminazione diretta da 8: niente pareggio; doppia sconfitta con chi aspetta che passa con un bye, il vuoto che va
//      avanti, la finale vinta a tavolino e il torneo chiuso;
//   3) doppia eliminazione da 8 (un tabellone, 2 qualificati per lato, senza fase finale): doppia sconfitta nei vincenti,
//      nessuna partita bloccata, qualificazione chiusa;
//   4) gironi da 8 (2 da 4, passano 2): pareggio e doppia sconfitta, partite che diventano pronte, classifica uguale;
//   5) quota d'iscrizione e link PayPal (vincoli uguali a src/lib/tournament/entryFee.ts) e "pagato" segnato dallo staff.
// Alla fine fa SEMPRE rollback: sul database non resta nulla.
// Uso, dalla radice del repo: node scripts/draw-dry-run.mjs
//      node scripts/draw-dry-run.mjs --no-schema → prova le funzioni GIÀ nel database (a migrazione fatta), senza
//      applicare lo schema: niente tabelle bloccate, si può lanciare con il sito acceso.
// ATTENZIONE: senza --no-schema lo schema si applica dentro la transazione, che tiene bloccate le tabelle fino al
// rollback: per tutta la durata il SITO NON RISPONDE. Sul database vero lanciarla senza tornei in corso e senza altri
// comandi in parallelo (pochi secondi su PGlite). Legge .env.local della cartella corrente, altrimenti quello del
// checkout principale.
import { existsSync, readFileSync } from "node:fs";
import pg from "pg";
import { schemaProblems, splitSchema } from "./schema-guard.mjs";
import { compareStanding, standings } from "../src/lib/tournament/formats.ts";
import { PAYPAL_URL_RE, cleanPayPal } from "../src/lib/tournament/entryFee.ts";

const NO_SCHEMA = process.argv.includes("--no-schema");
const sql = readFileSync("supabase/schema.sql", "utf8");
const problems = schemaProblems(sql);
if (problems.length) {
  console.error("schema.sql rifiutato da schema-guard:", problems);
  process.exit(1);
}
const env = Object.fromEntries(
  readFileSync(existsSync(".env.local") ? ".env.local" : "C:/Users/User/Desktop/originsmeta/.env.local", "utf8")
    .split(/\r?\n/)
    .filter((l) => l && !l.startsWith("#") && l.includes("="))
    .map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()]),
);
const db = new pg.Client({ host: env.SUPABASE_DB_HOST, port: Number(env.SUPABASE_DB_PORT || 5432), user: env.SUPABASE_DB_USER, password: env.SUPABASE_DB_PASSWORD, database: "postgres", ssl: env.SUPABASE_DB_SSL === "off" ? false : { rejectUnauthorized: false }, connectionTimeoutMillis: 15000 });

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
const one = async (text, params) => (await attempt(text, params)).rows?.[0];
const rows = async (text, params) => (await attempt(text, params)).rows ?? [];
/** null = anonimo, "postgres" = proprietario (niente RLS), altrimenti un utente con l'accesso fatto */
async function as(uid) {
  await db.query("reset role");
  const id = uid && uid !== "postgres" ? uid : "";
  await db.query(`select set_config('request.jwt.claims', $1, true), set_config('request.jwt.claim.sub', $2, true)`, [id ? JSON.stringify({ sub: id, role: "authenticated" }) : "", id]);
  if (uid === "postgres") return;
  await db.query(`set local role ${id ? "authenticated" : "anon"}`);
}
const DOMAIN = "dryrun.originsmeta.invalid";
async function mkUsers(prefix, n) {
  await as("postgres");
  await db.query(
    `insert into auth.users (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
       created_at, updated_at, confirmation_token, recovery_token, email_change_token_new, email_change, phone_change, phone_change_token,
       email_change_token_current, reauthentication_token, is_sso_user, is_anonymous)
     select gen_random_uuid(), '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', $1 || lpad(g::text, 3, '0') || '@${DOMAIN}', '', now(),
       '{"provider":"email","providers":["email"]}'::jsonb, jsonb_build_object('user_name', 'zzdry-' || $1 || g), now(), now(), '', '', '', '', '', '', '', '', false, false
       from generate_series(0, $2 - 1) g`,
    [prefix, n],
  );
  return (await db.query(`select u.id from auth.users u join public.profiles p on p.id = u.id where u.email like $1 order by u.email`, [`${prefix}___@${DOMAIN}`])).rows.map((r) => r.id);
}
const b64url = (s) => Buffer.from(s, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const om = (leg, i) => `OM1.${b64url(JSON.stringify({ n: `Deck ${i}`, l: leg, c: Array.from({ length: 12 }, (_, k) => `card-${k}`), x: [] }))}`;
const single = (i) => JSON.stringify([om("merlin", i)]);

async function bulkJoin(tid, ids) {
  await as("postgres");
  await db.query(`insert into public.tournament_players (tournament_id, user_id, status, decks_submitted) select $1, x, 'registered', true from unnest($2::uuid[]) x`, [tid, ids]);
  await db.query(`insert into public.tournament_decks (tournament_id, user_id, codes) select $1, x, $3::jsonb from unnest($2::uuid[]) x`, [tid, ids, single(0)]);
}
async function mkTournament(slug, organizer, cols) {
  await as(organizer);
  const keys = Object.keys(cols);
  const r = await attempt(
    `insert into public.tournaments (slug, organizer, name, starts_at, ${keys.join(", ")}) values ($1, $2, $3, now() + interval '1 day', ${keys.map((_, i) => `$${i + 4}`).join(", ")})`,
    [slug, organizer, `Prova ${slug}`, ...Object.values(cols)],
  );
  if (r.error) throw new Error(`${slug}: ${r.error}`);
  await as("postgres");
  return (await one(`select id from public.tournaments where slug = $1`, [slug])).id;
}
const matchesOf = async (tid) => {
  await as("postgres");
  return (await db.query(`select * from public.tournament_matches where tournament_id = $1 order by round, position`, [tid])).rows;
};
const statusOf = async (tid, uid) => {
  await as("postgres");
  return (await one(`select status from public.tournament_players where tournament_id = $1 and user_id = $2`, [tid, uid]))?.status;
};
const droppedOf = async (tid) => (await db.query(`select user_id from public.tournament_players where tournament_id = $1 and status = 'dropped'`, [tid])).rows.map((r) => r.user_id);
/** Chiude come lo staff tutte le partite aperte con i due giocatori (vince player_a, 2-0 o 1-0), finché ce ne sono. */
async function closeAll(tid, organizer, only = () => true) {
  for (let pass = 0; pass < 40; pass++) {
    const open = (await matchesOf(tid)).filter((m) => m.player_a && m.player_b && ["pending", "reported", "disputed"].includes(m.status) && only(m));
    if (!open.length) return;
    await as(organizer);
    for (const m of open) {
      await as("postgres");
      const need = (await one(`select public.tm_need($1, $2) as n`, [tid, m.round]))?.n ?? 1;
      await as(organizer);
      const r = await attempt(`select public.set_match_result($1, $2, 0, false)`, [m.id, need]);
      if (r.error) throw new Error(`chiusura ${m.round}/${m.position}: ${r.error}`);
    }
  }
}
async function sameStandings(tid, label) {
  await as(null);
  const dbRows = await rows(`select * from public.tournament_standings($1)`, [tid]);
  const ms = await matchesOf(tid);
  const ts = standings(ms, { dropped: await droppedOf(tid) }).sort(compareStanding);
  const norm = (r) => [r.user_id, r.grp ?? null, Number(r.rank), Number(r.points), Number(r.wins), Number(r.losses), Number(r.byes), Number(r.mw), Number(r.gw), Number(r.omw), Number(r.ogw), Boolean(r.dropped)].join(";");
  const a = dbRows.map(norm);
  const b = ts.map(norm);
  const diff = a.findIndex((x, i) => x !== b[i]);
  check(`${label}: classifica del database = classifica del sito (${a.length} righe)`, a.length > 0 && a.length === b.length && diff === -1, diff >= 0 ? `riga ${diff}: db ${a[diff]} / sito ${b[diff]}` : "");
  return ts;
}

await db.connect();
await db.query("begin");
try {
  for (const part of NO_SCHEMA ? [] : splitSchema(sql)) {
    const r = await attempt(part.sql);
    check(`schema: ${part.name.slice(0, 70)}`, !r.error, r.error ?? "");
  }
  const there = await one(`select to_regproc('public.set_match_draw') is not null as ok`);
  if (!there?.ok || failures) {
    await db.query("rollback");
    await db.end();
    console.log(failures ? `\nLo schema non si applica: ${failures} controlli NON passati (rollback fatto). Non migrare.` : "\nIl database non ha il blocco 02/12/2026: niente da provare (rollback fatto).");
    process.exit(failures ? 1 : 0);
  }
  if (!NO_SCHEMA) {
    const again = await attempt(sql.slice(sql.indexOf("-- ===== 02/12/2026: PAREGGIO, DOPPIA SCONFITTA")));
    check("il blocco si rilancia una seconda volta senza errori (idempotente)", !again.error, err(again));
  }

  const [O] = await mkUsers("do", 1);
  const [J] = await mkUsers("dj", 1);
  const P = await mkUsers("dp", 8);

  /* ---------- 1) svizzera da 8, al meglio delle 3 ---------- */
  const T1 = await mkTournament("zzdry-draw-swiss", O, { size: 8, format: "swiss", swiss_rounds: 3, best_of: 3, deck_mode: "free" });
  await as(O);
  check("add_judge", !(await attempt(`select public.add_judge($1, 'zzdry-dj0')`, [T1])).error);
  await bulkJoin(T1, P);
  await as(O);
  check("avvio della svizzera", !(await attempt(`select public.start_tournament($1, $2::uuid[])`, [T1, P])).error);
  let ms = (await matchesOf(T1)).filter((m) => m.round === 1 && m.player_b);
  check("turno 1: quattro partite", ms.length === 4);
  const [m0, m1] = ms;
  await as(m0.player_a);
  check("un giocatore non mette il pareggio", /forbidden/.test(err(await attempt(`select public.set_match_draw($1, 1)`, [m0.id]))));
  check("un giocatore non mette la doppia sconfitta", /forbidden/.test(err(await attempt(`select public.set_match_double_loss($1)`, [m0.id]))));
  await as(null);
  check("l'anonimo non chiama le funzioni", /permission denied/.test(err(await attempt(`select public.set_match_draw($1, 0)`, [m0.id]))));
  await as(O);
  check("pareggio con troppe vittorie (2-2 al meglio delle 3) rifiutato", /bad_score/.test(err(await attempt(`select public.set_match_draw($1, 2)`, [m0.id]))));
  check("l'arbitro… prima: l'organizzatore mette il pareggio 1-1", !(await attempt(`select public.set_match_draw($1, 1)`, [m0.id])).error);
  let r0 = (await matchesOf(T1)).find((m) => m.id === m0.id);
  check("pareggio: confermata, senza vincitore, 1-1, segno 'draw'", r0.status === "confirmed" && r0.winner === null && r0.score_a === 1 && r0.score_b === 1 && r0.note === "draw");
  await as(J);
  check("l'arbitro mette la doppia sconfitta", !(await attempt(`select public.set_match_double_loss($1)`, [m1.id])).error);
  const r1 = (await matchesOf(T1)).find((m) => m.id === m1.id);
  check("doppia sconfitta: confermata, senza vincitore, 0-0, segno 'double_loss'", r1.status === "confirmed" && r1.winner === null && r1.score_a === 0 && r1.score_b === 0 && r1.note === "double_loss");
  check("i due della doppia sconfitta escono dal torneo", (await statusOf(T1, m1.player_a)) === "dropped" && (await statusOf(T1, m1.player_b)) === "dropped");
  await as(J);
  check("doppia sconfitta su una partita già chiusa: rifiutata", /already_confirmed/.test(err(await attempt(`select public.set_match_double_loss($1)`, [m1.id]))));
  await closeAll(T1, O);
  let st = await sameStandings(T1, "svizzera, turno 1");
  const pts = new Map(st.map((r) => [r.user_id, r]));
  check("pareggio: 1 punto a testa, 0 vittorie, 0 sconfitte", [m0.player_a, m0.player_b].every((u) => pts.get(u)?.points === 1 && pts.get(u)?.wins === 0 && pts.get(u)?.losses === 0 && pts.get(u)?.draws === 1));
  check("doppia sconfitta: 0 punti e una sconfitta a testa, ritirati", [m1.player_a, m1.player_b].every((u) => pts.get(u)?.points === 0 && pts.get(u)?.losses === 1 && pts.get(u)?.dropped));
  check("pareggio: % di vittorie 1/3 (33,3%)", Math.abs(pts.get(m0.player_a).mw - 0.333333) < 1e-6);
  await as(O);
  const n2 = await one(`select public.swiss_next_round($1) as r`, [T1]);
  check("turno 2 generato", n2?.r === 2);
  ms = (await matchesOf(T1)).filter((m) => m.round === 2);
  check("turno 2: tre partite, nessuno dei due ritirati", ms.length === 3 && ms.every((m) => ![m1.player_a, m1.player_b].includes(m.player_a) && ![m1.player_a, m1.player_b].includes(m.player_b)));
  // i due del pareggio (1 punto) stanno fra i 3 punti e gli 0: nessuno dei due gioca contro uno a 3 punti se c'è un altro a 1? qui basta l'ordine
  check("turno 2: chi ha 3 punti gioca con chi ha 3 punti", ms.some((m) => pts.get(m.player_a)?.points === 3 && pts.get(m.player_b)?.points === 3));
  await as(O);
  check("correzione del pareggio del turno 1 dopo il turno 2: diventa una vittoria", !(await attempt(`select public.set_match_result($1, 2, 1, false)`, [m0.id])).error);
  r0 = (await matchesOf(T1)).find((m) => m.id === m0.id);
  check("correzione: vincitore, segno 'draw' tolto", r0.winner === r0.player_a && r0.note === null);
  await as(O);
  check("di nuovo pareggio 0-0", !(await attempt(`select public.set_match_draw($1, 0)`, [m0.id])).error);
  await as(O);
  check("correzione della doppia sconfitta in svizzera: i due tornano in gara", !(await attempt(`select public.set_match_result($1, 2, 0, true)`, [m1.id])).error && (await statusOf(T1, m1.player_a)) === "registered" && (await statusOf(T1, m1.player_b)) === "registered");
  await closeAll(T1, O);
  await sameStandings(T1, "svizzera, turno 2");
  await as(O);
  check("turno 3", (await one(`select public.swiss_next_round($1) as r`, [T1]))?.r === 3);
  ms = (await matchesOf(T1)).filter((m) => m.round === 3 && m.player_b);
  await as(O);
  check("pareggio nel turno 3", !(await attempt(`select public.set_match_draw($1, 1)`, [ms[0].id])).error);
  await closeAll(T1, O);
  await sameStandings(T1, "svizzera, turno 3");
  await as(O);
  check("svizzera senza Top chiusa", !(await attempt(`select public.finish_tournament($1, null)`, [T1])).error);

  /* ---------- 2) eliminazione diretta da 8, partita secca ---------- */
  const T2 = await mkTournament("zzdry-draw-se", O, { size: 8, best_of: 1, deck_mode: "free" });
  await bulkJoin(T2, P);
  await as(O);
  check("avvio dell'eliminazione diretta", !(await attempt(`select public.start_tournament($1, $2::uuid[])`, [T2, P])).error);
  let se = await matchesOf(T2);
  const at = (r, p) => se.find((m) => m.round === r && m.position === p);
  await as(O);
  check("niente pareggio nell'eliminazione diretta", /draw_not_allowed/.test(err(await attempt(`select public.set_match_draw($1, 0)`, [at(1, 0).id]))));
  check("doppia sconfitta nella partita 1 del primo turno", !(await attempt(`select public.set_match_double_loss($1)`, [at(1, 0).id])).error);
  se = await matchesOf(T2);
  check("la semifinale aspetta: lato vuoto, ancora da giocare", at(2, 0).player_a === null && at(2, 0).status === "pending");
  await as(O);
  check("doppia sconfitta corretta finché la semifinale non parte: i due tornano", !(await attempt(`select public.set_match_result($1, 1, 0, false)`, [at(1, 0).id])).error && (await statusOf(T2, at(1, 0).player_a)) === "registered");
  se = await matchesOf(T2);
  check("…e il vincitore arriva in semifinale", at(2, 0).player_a === at(1, 0).player_a);
  // di nuovo: la partita è chiusa, quindi doppia sconfitta sull'altra del lato
  await as(O);
  check("doppia sconfitta nella partita 2 del primo turno", !(await attempt(`select public.set_match_double_loss($1)`, [at(1, 1).id])).error);
  se = await matchesOf(T2);
  const semi0 = at(2, 0);
  check("chi aspettava in semifinale passa con un bye", semi0.status === "bye" && semi0.winner === at(1, 0).player_a);
  check("…e arriva in finale", at(3, 0).player_a === at(1, 0).player_a);
  await as(O);
  check("la doppia sconfitta non si corregge più (la partita dopo è chiusa)", /next_match_started/.test(err(await attempt(`select public.set_match_result($1, 1, 0, false)`, [at(1, 1).id]))));
  check("doppia sconfitta nella partita 3", !(await attempt(`select public.set_match_double_loss($1)`, [at(1, 2).id])).error);
  check("doppia sconfitta nella partita 4", !(await attempt(`select public.set_match_double_loss($1)`, [at(1, 3).id])).error);
  se = await matchesOf(T2);
  check("semifinale 2 vuota: bye senza vincitore", at(2, 1).status === "bye" && at(2, 1).winner === null && !at(2, 1).player_a && !at(2, 1).player_b);
  check("la finale diventa un bye: vince chi c'è", at(3, 0).status === "bye" && at(3, 0).winner === at(1, 0).player_a);
  check("nessuna partita bloccata", se.every((m) => m.status !== "pending"));
  await as(O);
  check("il torneo si chiude", !(await attempt(`select public.finish_tournament($1, null)`, [T2])).error);

  // finale con doppia sconfitta: il torneo si chiude senza campione
  const T2b = await mkTournament("zzdry-draw-se4", O, { size: 4, best_of: 1, deck_mode: "free" });
  await bulkJoin(T2b, P.slice(0, 4));
  await as(O);
  await attempt(`select public.start_tournament($1, $2::uuid[])`, [T2b, P.slice(0, 4)]);
  await closeAll(T2b, O, (m) => m.round === 1);
  const fin = (await matchesOf(T2b)).find((m) => m.round === 2);
  await as(O);
  check("doppia sconfitta in finale", !(await attempt(`select public.set_match_double_loss($1)`, [fin.id])).error);
  check("finale con doppia sconfitta: il torneo si chiude senza campione", !(await attempt(`select public.finish_tournament($1, null)`, [T2b])).error);

  /* ---------- 3) doppia eliminazione da 8, un tabellone, 2 qualificati per lato, senza fase finale ---------- */
  const T3 = await mkTournament("zzdry-draw-de", O, { size: 8, format: "double_elim", de_pools: 1, de_qualify: 2, de_qualifier: true, best_of: 1, deck_mode: "free" });
  await bulkJoin(T3, P);
  await as(O);
  const s3 = await attempt(`select public.start_tournament($1, $2::uuid[])`, [T3, P]);
  check("avvio della doppia eliminazione", !s3.error, err(s3));
  let de = await matchesOf(T3);
  const up1 = de.filter((m) => m.stage === "upper" && m.round === 1).sort((a, b) => a.position - b.position);
  await as(O);
  check("niente pareggio nella doppia eliminazione", /draw_not_allowed/.test(err(await attempt(`select public.set_match_draw($1, 0)`, [up1[0].id]))));
  check("doppia sconfitta nei vincenti, turno 1", !(await attempt(`select public.set_match_double_loss($1)`, [up1[0].id])).error);
  await closeAll(T3, O, (m) => m.stage === "upper" && m.round === 1);
  de = await matchesOf(T3);
  const up2 = de.find((m) => m.stage === "upper" && m.round === 2 && m.position === 0);
  check("vincenti turno 2: chi aspettava passa con un bye", up2.status === "bye" && up2.winner === up1[1].player_a);
  await closeAll(T3, O);
  de = await matchesOf(T3);
  check("doppia eliminazione: nessuna partita bloccata", de.every((m) => m.status !== "pending"), de.filter((m) => m.status === "pending").map((m) => `${m.stage} ${m.round}/${m.position}`).join(", "));
  check("i due della doppia sconfitta non compaiono più", de.every((m) => m.id === up1[0].id || (![up1[0].player_a, up1[0].player_b].includes(m.player_a) && ![up1[0].player_a, up1[0].player_b].includes(m.player_b))));
  await as(O);
  check("qualificazione chiusa", !(await attempt(`select public.finish_tournament($1, null)`, [T3])).error);

  /* ---------- 4) gironi da 8: 2 gironi da 4, passano 2 ---------- */
  const T4 = await mkTournament("zzdry-draw-groups", O, { size: 8, format: "groups", group_size: 4, group_advance: 2, group_seeding: "snake", best_of: 3, deck_mode: "free" });
  await bulkJoin(T4, P);
  await as(O);
  const s4 = await attempt(`select public.start_tournament($1, $2::uuid[])`, [T4, P]);
  check("avvio dei gironi", !s4.error, err(s4));
  let gm = (await matchesOf(T4)).filter((m) => m.stage === "group");
  const g0 = gm.filter((m) => m.grp === 0 && m.round === 1);
  await as(O);
  check("pareggio nel girone", !(await attempt(`select public.set_match_draw($1, 1)`, [g0[0].id])).error);
  gm = (await matchesOf(T4)).filter((m) => m.stage === "group");
  const nextOf = (uid) => gm.filter((m) => m.status === "pending" && (m.player_a === uid || m.player_b === uid)).sort((a, b) => a.round - b.round)[0];
  // la prossima del giocatore è pronta solo se anche l'avversario ha finito il turno prima: basta che il pareggio non blocchi
  await as(O);
  check("doppia sconfitta nel girone", !(await attempt(`select public.set_match_double_loss($1)`, [g0[1].id])).error);
  gm = (await matchesOf(T4)).filter((m) => m.stage === "group");
  const out = [g0[1].player_a, g0[1].player_b];
  check("le altre partite dei due le vincono gli avversari a tavolino", gm.filter((m) => m.id !== g0[1].id && (out.includes(m.player_a) || out.includes(m.player_b))).every((m) => m.status === "confirmed" && m.note === "drop" && !out.includes(m.winner)));
  check("dopo pareggio e doppia sconfitta le partite del turno 2 del girone sono pronte", gm.filter((m) => m.grp === 0 && m.round === 2 && m.status === "pending").every((m) => m.ready_at !== null));
  void nextOf;
  await as(O);
  check("la doppia sconfitta nel girone non si corregge", /double_loss_final/.test(err(await attempt(`select public.set_match_result($1, 2, 0, false)`, [g0[1].id]))));
  await closeAll(T4, O, (m) => m.stage === "group");
  await sameStandings(T4, "gironi");
  await as(O);
  const fs4 = await attempt(`select public.start_final_stage($1) as n`, [T4]);
  check("fase finale dai gironi, senza i ritirati", !fs4.error && (await matchesOf(T4)).filter((m) => !m.stage).every((m) => !out.includes(m.player_a) && !out.includes(m.player_b)), err(fs4));
  await as(O);
  const finalStage = (await matchesOf(T4)).find((m) => !m.stage && m.player_a && m.player_b && m.status === "pending");
  await as(O);
  check("niente pareggio nella fase finale", /draw_not_allowed/.test(err(await attempt(`select public.set_match_draw($1, 0)`, [finalStage.id]))));
  const firstGroup = (await matchesOf(T4)).find((m) => m.stage === "group" && m.winner);
  await as(O);
  check("niente pareggio nei gironi dopo l'avvio della fase finale", /next_match_started/.test(err(await attempt(`select public.set_match_draw($1, 0)`, [firstGroup.id]))));

  /* ---------- 5) quota d'iscrizione, PayPal e pagato ---------- */
  const T5 = await mkTournament("zzdry-fee", O, { size: 8, deck_mode: "free", entry_fee: "5 €", paypal_url: "https://paypal.me/zzdry" });
  check("torneo con quota e link paypal.me", Boolean(T5));
  await as(O);
  check("link PayPal senza quota rifiutato", /tournaments_paypal_url_check/.test(err(await attempt(`update public.tournaments set entry_fee = null where id = $1`, [T5]))));
  check("link fuori da PayPal rifiutato", /tournaments_paypal_url_check/.test(err(await attempt(`update public.tournaments set paypal_url = 'https://paypa1.me/x' where id = $1`, [T5]))));
  check("link in http rifiutato", /tournaments_paypal_url_check/.test(err(await attempt(`update public.tournaments set paypal_url = 'http://paypal.me/x' where id = $1`, [T5]))));
  check("quota con < > rifiutata", /tournaments_entry_fee_check/.test(err(await attempt(`update public.tournaments set entry_fee = '<b>5</b>' where id = $1`, [T5]))));
  check("quota troppo lunga rifiutata", /tournaments_entry_fee_check/.test(err(await attempt(`update public.tournaments set entry_fee = repeat('x', 61) where id = $1`, [T5]))));
  check("l'organizzatore cambia quota e link (paypal.com/paypalme)", !(await attempt(`update public.tournaments set entry_fee = '10 USD', paypal_url = 'https://www.paypal.com/paypalme/zzdry/10USD' where id = $1`, [T5])).error);
  await as(null);
  check("l'anonimo legge quota e link di un torneo pubblico", (await one(`select entry_fee, paypal_url from public.tournaments where id = $1`, [T5]))?.entry_fee === "10 USD");
  // link del sito = vincolo del database, su un elenco di indirizzi
  const samples = ["paypal.me/nome", "https://paypal.me/nome/5EUR", "https://www.paypal.com/donate/?hosted_button_id=ABC123", "https://www.paypal.com/ncp/payment/XYZ", "https://py.pl/abc", "https://paypal.me/", "https://evil.com/paypal.me", "https://paypal.me.evil.com/x", "https://paypal.me/a b", "javascript:alert(1)", "https://paypal.me/x#frag", "https://user:pw@paypal.me/x", "https://paypal.me:444/x", "HTTPS://PayPal.Me/Nome"];
  let same = 0;
  for (const s of samples) {
    const c = cleanPayPal(s);
    if (!c.ok || !c.value) {
      same++;
      continue;
    }
    await as("postgres");
    const okDb = (await one(`select $1 ~ '^https://(www\\.)?(paypal\\.me|paypal\\.com|py\\.pl)/[A-Za-z0-9._~%/?&=+-]+$' as ok`, [c.value]))?.ok;
    if (okDb && PAYPAL_URL_RE.test(c.value)) same++;
    else console.log("   diverso:", s, c.value, okDb);
  }
  check(`cleanPayPal del sito dà solo link che il database accetta (${samples.length} casi)`, same === samples.length);
  await bulkJoin(T5, P.slice(0, 2));
  await as(P[0]);
  check("un giocatore non segna i pagamenti", /forbidden/.test(err(await attempt(`select public.tournament_set_paid($1, $2, true)`, [T5, P[0]]))));
  await as(J);
  check("l'arbitro di un altro torneo non segna i pagamenti", /forbidden/.test(err(await attempt(`select public.tournament_set_paid($1, $2, true)`, [T5, P[0]]))));
  await as(O);
  check("l'organizzatore segna «pagato»", !(await attempt(`select public.tournament_set_paid($1, $2, true)`, [T5, P[0]])).error);
  check("…due volte senza errori", !(await attempt(`select public.tournament_set_paid($1, $2, true)`, [T5, P[0]])).error);
  check("non si segna chi non è iscritto", /not_registered/.test(err(await attempt(`select public.tournament_set_paid($1, $2, true)`, [T5, P[5]]))));
  check("l'organizzatore legge i pagamenti", (await rows(`select user_id from public.tournament_payments where tournament_id = $1`, [T5])).length === 1);
  await as(P[0]);
  check("il giocatore vede il suo pagamento", (await rows(`select user_id from public.tournament_payments where tournament_id = $1`, [T5])).length === 1);
  await as(P[1]);
  check("un altro giocatore non lo vede", (await rows(`select user_id from public.tournament_payments where tournament_id = $1`, [T5])).length === 0);
  check("nessuno scrive la tabella direttamente", /permission denied/.test(err(await attempt(`insert into public.tournament_payments (tournament_id, user_id) values ($1, $2)`, [T5, P[1]]))));
  await as(null);
  check("l'anonimo non legge i pagamenti", /permission denied/.test(err(await attempt(`select * from public.tournament_payments`))));
  await as(O);
  check("l'organizzatore toglie «pagato»", !(await attempt(`select public.tournament_set_paid($1, $2, false)`, [T5, P[0]])).error && (await rows(`select 1 from public.tournament_payments where tournament_id = $1`, [T5])).length === 0);
} finally {
  await db.query("rollback");
  await db.end();
}
console.log(failures ? `\n${failures} controlli NON passati, ${passed} passati (rollback fatto: il database non è cambiato)` : `\nTutti i ${passed} controlli passati (rollback fatto: il database non è cambiato).${NO_SCHEMA ? "" : " Si può lanciare node scripts/db-migrate.mjs"}`);
process.exit(failures ? 1 : 0);
