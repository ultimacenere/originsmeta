import type { Metadata } from "next";
import Link from "@/components/IntentLink";
import { notFound } from "next/navigation";
import { getDictionary, href, siteUrl, type Dictionary } from "@/lib/i18n";
import { pageMeta, pageTitleWith, resolveLocale } from "@/lib/page";
import { TOURNAMENT_SELECT } from "@/lib/tournament/queries";
import { loadTournamentView } from "@/lib/tournament/pageData";
import { currentMatchOf, isStagedFormat } from "@/lib/tournament/formats";
import { formatMatchName, formatView } from "@/lib/tournament/formatView";
import { formatLabels } from "@/lib/tournament/formatLabels";
import { drawFeeLabels } from "@/lib/tournament/drawFeeLabels";
import { FormatStandings } from "@/components/FormatStandings";
import { FormatRounds } from "@/components/FormatRounds";
import { roundLabel } from "@/lib/tournament/bracket";
import { bestOfSummary, fill, totalRounds, tournamentInviteLink, tournamentShortLink, type TournamentMatch, type TournamentPlayer } from "@/lib/tournament/types";
import { seatPlan, submittedPlayerIds, waitlistPosition } from "@/lib/tournament/rules";
import { banRate, holdRound, planOf, podOf } from "@/lib/tournament/stages";
import { stageLabels } from "@/lib/tournament/stageLabels";
import { stageMatchName } from "@/lib/tournament/stageNames";
import { MatchReadyWatcher, type WatchedMatch } from "@/components/MatchReadyWatcher";
import { Bracket } from "@/components/Bracket";
import { StagedBracket } from "@/components/StagedBracket";
import { DeQualified, DoubleElimBracket, dePanelOf } from "@/components/DoubleElimBracket";
import { doubleElimLabels } from "@/lib/tournament/doubleElimLabels";
import { deQualifiers } from "@/lib/tournament/doubleElim";
import { authorHandle, authorName } from "@/lib/community/util";
import { badgePill, badgeStyle } from "@/lib/cardArt";
import { shownBadge } from "@/lib/community/badges";
import { decodeOmCode } from "@/lib/deckcode";
import { getCard } from "@/lib/data/cards";
import { Avatar } from "@/components/AccountMenu";
import { CopyButton } from "@/components/CopyButton";
import { DiscordButton } from "@/components/DiscordButton";
import { JoinTournament } from "@/components/JoinTournament";
import { LocalTime } from "@/components/LocalTime";
import { TournamentCard } from "@/components/TournamentCard";
import { CardMentions } from "@/components/CardMentions";
import { CardMentionEdges } from "@/components/CardMentionEdges";
import { CardChip } from "@/components/CardChip";
import { FREE_OFFER_CURRENCY, JsonLd, breadcrumbs, memberRef, personRef, videoGameId } from "@/components/JsonLd";
import { authorByUsername } from "@/lib/data/authorsCore";
import { AnnouncementBoard } from "@/components/announcements/AnnouncementBoard";
import type { AnnouncementTarget } from "@/components/announcements/AnnouncementControls";
import { HARVEST_BOWL, isHarvestTournament } from "@/lib/harvestBowl";
import { harvestBowlLabels } from "@/lib/harvestBowlLabels";

type Params = Promise<{ locale: string; slug: string }>;
type Search = Promise<Record<string, string | string[] | undefined>>;

/**
 * Scheda del torneo, renderizzata sul server a ogni richiesta con la sessione di chi guarda: le policy RLS
 * mostrano i tornei privati solo a organizzatore, admin, iscritti e invitati (per gli altri: 404). I tornei
 * pubblici restano indicizzabili; quelli privati sono noindex.
 *
 * Dati (27/11/2026): per un torneo pubblico la parte uguale per tutti arriva dalla cache dei dati (15 secondi, rinnovata
 * dalle Server Action) e con la sessione si leggono solo la riga, le partite e il codice d'invito di chi guarda; un
 * torneo privato si legge tutto con la sessione, come prima. Tutto in src/lib/tournament/pageData.ts, una volta per
 * richiesta anche con generateMetadata.
 *
 * In cima (21/09/2026): dopo la creazione (?new=1, solo per l'organizzatore) il pannello "Torneo creato" con il
 * link da incollare su Discord e un messaggio pronto (UX-9); a torneo in corso, per chi gioca ed è ancora in
 * gara, il banner "Il tabellone è partito" con il link alla sua partita (UX-8). Il link breve /t/<tag> è sempre
 * visibile in chiaro con il tasto Copia.
 */
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const { locale, dict } = await resolveLocale(params);
  const t = (await loadTournamentView(slug))?.t;
  if (!t) return {};
  const meta = pageMeta(locale, `/tournaments/${t.slug}`, pageTitleWith(t.name, dict.tournaments.kicker), t.description || dict.tournaments.sectionIntro, t.cover_url ?? undefined);
  return t.visibility === "private" ? { ...meta, robots: { index: false, follow: false } } : meta;
}

function PlayerRow({ p, dict }: { p: TournamentPlayer; dict: Awaited<ReturnType<typeof resolveLocale>>["dict"] }) {
  const name = authorName(p.profile);
  const badge = shownBadge(p.profile?.badge);
  return (
    <li className="flex items-center gap-2 rounded-lg border border-sky bg-night-2/60 px-3 py-2 text-sm">
      <Avatar profile={p.profile} name={name} size={24} />
      <span className={`min-w-0 truncate ${p.status === "registered" || p.status === "waitlist" ? "text-pale" : "text-pale-muted line-through"}`}>{name}</span>
      {badge ? <span className={`${badgePill} ${badgeStyle[badge]} !px-2 !py-0.5 !text-[10px]`}>{dict.community.badges[badge]}</span> : null}
      {p.checked_in_at ? <span className="ml-auto font-mono text-[10px] uppercase text-good">{dict.tournaments.checkin.pill}</span> : null}
      {p.decks_submitted ? <span className={`${p.checked_in_at ? "" : "ml-auto "}font-mono text-[11px] text-good`}>✓</span> : null}
    </li>
  );
}

/** Nome del turno ("Semifinali", "Turno dei 16"…) dalla dimensione del tabellone; se i dati sono strani, "Turno N". */
function roundName(x: Dictionary["tournaments"], round: number, matches: TournamentMatch[]): string {
  const size = matches.filter((m) => m.round === 1).length * 2;
  try {
    const l = roundLabel(round, size);
    return typeof l === "string" ? x.rounds[l] : fill(x.rounds.of, { n: l.of });
  } catch {
    return fill(x.match.round, { n: round });
  }
}

export default async function TournamentPage({ params, searchParams }: { params: Params; searchParams: Search }) {
  const { slug } = await params;
  const sp = await searchParams;
  const { locale, dict: d } = await resolveLocale(params);
  const x = d.tournaments;
  const view = await loadTournamentView(slug);
  if (!view) notFound();
  // iscritti, partite, liste visibili, arbitri, opzioni, ban e annunci: in cache per i tornei pubblici (pageData.ts),
  // con le righe di chi guarda e il codice d'invito letti con la sua sessione
  const { t, players, matches, others, decks, inviteCode, judges, stages, banStats, fo, announcements, fee, client, user } = view;
  // 02/12/2026: quota d'iscrizione con il PayPal dell'organizzatore (solo il link: il pagamento non passa dal sito)
  const ffl = drawFeeLabels[locale].fee;

  const staged = isStagedFormat(t.format);
  const sl = stageLabels[locale];
  const fl = formatLabels[locale];
  const dl = doubleElimLabels[locale];
  // svizzera e gironi (09/11/2026): fasi, Top o fase finale, pausa e semifinalisti dalle partite con la fase
  const fv = staged ? formatView({ ...t, ...stages, ...(fo ?? {}) }, matches) : null;
  const bplan = planOf(fv ? fv.bracket : matches, fv ? null : stages.top_cut);
  const holdFrom = fv ? fv.holdFrom : holdRound(stages, bplan);
  // prima dell'avvio il tabellone non c'è: la struttura si legge dai posti massimi
  const cut = !staged && stages.top_cut && stages.top_cut < t.size ? stages.top_cut : null;
  const inviteLink = inviteCode ? tournamentInviteLink(siteUrl, t.tag, inviteCode) : null;
  const active = players.filter((p) => p.status === "registered");
  const waitlist = players.filter((p) => p.status === "waitlist");
  const registeredIds = active.map((p) => p.user_id);
  const submittedIds = submittedPlayerIds(players);
  const nameOf = new Map(players.map((p) => [p.user_id, authorName(p.profile)]));
  const organizer = authorName(t.profile);
  const handle = authorHandle(t.profile);
  const badge = shownBadge(t.profile?.badge);
  const path = href(locale, `/tournaments/${t.slug}`);
  const pageUrl = `${siteUrl}${path}`;
  const shortLink = tournamentShortLink(siteUrl, t.tag);
  const viewer = user?.id ?? null;
  // staff: organizzatore e admin leggono il codice d'invito (policy), gli arbitri sono nella loro tabella (05/10/2026)
  const isStaff = Boolean(viewer && (inviteCode || judges.some((j) => j.user_id === viewer)));
  // Annunci (19/11/2026): quelli rivolti a questo torneo; lo staff scrive a questo torneo e, per l'Harvest Bowl, anche agli
  // altri tornei dell'evento di cui è staff (stessa funzione delle policy). Per chi non è staff: una lettura in più.
  const harvest = isHarvestTournament(t);
  const siblings =
    isStaff && harvest
      ? ((await client.from("tournaments").select(TOURNAMENT_SELECT).like("slug", `${HARVEST_BOWL.tournamentPrefix}%`).neq("status", "cancelled").order("starts_at", { ascending: true }).limit(10)).data ?? []) as unknown as { id: string; slug: string; name: string; status: string; profile: { username: string | null } | null }[]
      : [];
  const siblingRows = siblings.filter((s) => s.id !== t.id && isHarvestTournament(s));
  const siblingStaff = await Promise.all(siblingRows.map(async (s) => (await client.rpc("is_tournament_staff", { tid: s.id })).data === true));
  const announcementTargets: AnnouncementTarget[] | null = isStaff
    ? [{ id: t.id, slug: t.slug, name: t.name, checked: true }, ...siblingRows.filter((_, i) => siblingStaff[i]).map((s) => ({ id: s.id, slug: s.slug, name: s.name, checked: s.status !== "finished" }))]
    : null;
  const announcementTournaments = [{ id: t.id, slug: t.slug, name: t.name }, ...siblingRows.map((s) => ({ id: s.id, slug: s.slug, name: s.name }))];
  const rounds = totalRounds(matches);
  // con le liste segrete, a torneo in corso, la sezione mostra solo i semifinalisti: la policy dà anche le proprie liste
  // a chi gioca e tutte allo staff, che qui devono vedere quello che vedono tutti
  const top4 = fv ? fv.top4 : new Set(matches.filter((m) => m.round >= rounds - 1).flatMap((m) => [m.player_a, m.player_b]).filter((u): u is string => Boolean(u)));
  const shownDecks = t.status === "running" && t.hidden_decklists ? decks.filter((row) => top4.has(row.user_id)) : decks;

  // Banner "il tabellone è partito" (UX-8): la partita del turno più alto di chi guarda, se è ancora da giocare.
  // Chi ha perso (ultima partita confermata) o ha vinto la finale non vede il banner.
  const myMatch = viewer && t.status === "running" && registeredIds.includes(viewer) ? (staged ? currentMatchOf(matches, viewer) : [...matches].filter((m) => m.player_a === viewer || m.player_b === viewer).sort((a, b) => b.round - a.round)[0]) : undefined;
  const liveMatch = myMatch && (myMatch.status === "pending" || myMatch.status === "reported" || myMatch.status === "disputed") ? myMatch : undefined;
  // 05/10/2026: il riquadro "la tua partita è pronta" si aggiorna da solo nel browser (MatchReadyWatcher)
  const watched: WatchedMatch | null = myMatch ? { id: myMatch.id, round: myMatch.round, player_a: myMatch.player_a, player_b: myMatch.player_b, status: myMatch.status, ready_at: myMatch.ready_at, seen_a: myMatch.seen_a, seen_b: myMatch.seen_b } : null;
  // con la fase finale (08/11/2026) il nome del turno dice anche il bracket di chi guarda: "Bracket C · Turno 2"
  const myPod = bplan.topRound !== null ? podOf(matches, bplan, viewer) : null;
  const roundNames = Object.fromEntries(
    Array.from({ length: rounds }, (_, i) => {
      const r = i + 1;
      if (fv) {
        const mm = matches.find((m) => m.round === r && (m.player_a === viewer || m.player_b === viewer)) ?? matches.find((m) => m.round === r);
        return [r, mm ? formatMatchName(locale, x, t.format, fv, mm) : fill(x.match.round, { n: r })];
      }
      if (bplan.topRound === null) return [r, roundName(x, r, matches)];
      const pos = myPod !== null && r < bplan.topRound ? myPod * (bplan.podSize / 2 ** r) : 0;
      return [r, stageMatchName(locale, x, bplan, r, pos)];
    }),
  );
  // check-in e lista d'attesa di chi guarda
  const me = viewer ? players.find((p) => p.user_id === viewer) : undefined;
  const plan = t.checkin ? seatPlan(players, t.size) : null;
  const checkinInfo =
    t.checkin && t.status === "open"
      ? {
          locale,
          startsAt: t.starts_at,
          status: me?.status === "registered" || me?.status === "waitlist" ? me.status : null,
          checkedIn: Boolean(me?.checked_in_at),
          waitlistPosition: viewer ? waitlistPosition(players, viewer) : null,
          free: plan?.free ?? 0,
          queuePosition: viewer && plan ? plan.waitlistQueue.indexOf(viewer) + 1 || null : null,
        }
      : null;

  // Pannello "Torneo creato" (UX-9): solo per l'organizzatore appena arrivato dalla creazione. Per un torneo
  // privato il link da condividere è quello d'invito (il link breve porterebbe a un 404 chi non è invitato).
  const cp = x.createdPanel;
  const shareLink = t.visibility === "private" ? inviteLink : shortLink;
  const justCreated = sp.new === "1" && viewer !== null && viewer === t.organizer && Boolean(shareLink);
  let readyMessage = "";
  if (justCreated && shareLink) {
    // messaggio nella lingua dei testi del torneo; la data nel formato <t:…:F> di Discord, che ogni lettore vede nel suo fuso
    const td = getDictionary(t.lang).tournaments;
    const unix = Math.floor(new Date(t.starts_at).getTime() / 1000);
    readyMessage = fill(td.createdPanel.message, {
      name: t.name,
      format: `${td.formats[t.format]} · ${td.deckModes[t.deck_mode]} · ${bestOfSummary(td, t.best_of, t.final_best_of)}`,
      slots: t.size,
      date: `<t:${unix}:F>`,
      link: shareLink,
    });
  }

  // Dati strutturati (Ondata 2, GEO-09): un Event solo per i tornei pubblici (i privati sono noindex e visibili solo a
  // chi è invitato). L'`@id` è legato al link breve /t/<tag>, uguale in ogni lingua; iscriversi è gratis, qui sulla
  // scheda. L'organizzatore è la persona che l'ha creato, una sola nel grafo: per un autore del sito la Person della sua
  // pagina autore (`personRef`), per un iscritto quella del suo profilo /u (`memberRef`), le stesse della firma dei
  // mazzi; senza nome utente resta il solo nome.
  const username = t.profile?.username;
  const editorial = authorByUsername(username);
  const organizerLd = editorial
    ? personRef(editorial, href(locale, `/authors/${editorial.slug}`))
    : username
      ? memberRef({ username, name: organizer }, href(locale, `/u/${username}`))
      : { "@type": "Person", name: organizer };
  const event: Record<string, unknown> | null =
    t.visibility === "public"
      ? {
          "@context": "https://schema.org",
          "@type": "Event",
          "@id": `${shortLink}#event`,
          name: t.name,
          description: (t.description || x.sectionIntro).slice(0, 300),
          startDate: t.starts_at,
          eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
          eventStatus: t.status === "cancelled" ? "https://schema.org/EventCancelled" : "https://schema.org/EventScheduled",
          location: { "@type": "VirtualLocation", url: pageUrl },
          organizer: organizerLd,
          url: pageUrl,
          inLanguage: t.lang,
          image: t.cover_url ? (t.cover_url.startsWith("/") ? `${siteUrl}${t.cover_url}` : t.cover_url) : `${siteUrl}/media/og.jpg`,
          // con la quota (testo libero dell'organizzatore) niente Offer: il prezzo non è un numero che conosciamo
          ...(fee ? { isAccessibleForFree: false } : { isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: FREE_OFFER_CURRENCY, url: pageUrl } }),
          maximumAttendeeCapacity: t.size,
          about: { "@id": videoGameId },
        }
      : null;
  const crumbs = breadcrumbs([{ name: "OriginsMeta", path: href(locale) }, { name: d.events.title, path: href(locale, "/tournaments") }, { name: t.name, path }]);

  // a torneo partito il tabellone viene subito dopo l'iscrizione (06/11/2026): sotto i 76 iscritti, sul telefono, stava 5.000 px più giù
  const bracketFirst = t.status !== "open" && matches.length > 0;
  // ancora #bracket: la usano i messaggi Discord del tabellone (src/lib/tournament/notify.ts)
  const bracketSection = (
    <section id="bracket" className="mt-8 scroll-mt-24">
      <h2 className="t-section">{x.bracket}</h2>
      {t.status === "open" || !matches.length ? (
        <p className="mt-2 text-sm text-pale-muted">{t.checkin ? x.checkin.bracketSoon : x.bracketSoon}</p>
      ) : (
        <div className="mt-3">
          {/* le partite sono link alla stanza: le proprie per chi gioca, tutte per organizzatore e admin (chi legge il codice d'invito);
              con la fase finale (08/11/2026) una scheda per bracket e una per la Top */}
          {fv ? (
            <>
              {/* 09/11/2026: classifica turno per turno, turni, poi la Top o la fase finale */}
              {fv.champion ? <p className="mb-3 rounded-lg border-2 border-gold bg-gold/10 p-3 font-semibold text-gold">★ {fill(fl.champion, { name: nameOf.get(fv.champion) ?? "?" })}</p> : null}
              {fv.bracket.length ? (
                <div className="mb-6">
                  <h3 className="t-item">{t.format === "swiss" ? fill(sl.top, { n: fv.cut ?? 0 }) : t.format === "double_elim" ? fill(dl.final, { n: fv.cut ?? 0 }) : fl.finalStage}</h3>
                  {holdFrom !== null ? <p className="mt-1 text-sm text-gold">{t.format === "swiss" || t.format === "double_elim" ? fill(sl.holdStatus, { n: fv.cut ?? 0 }) : fl.finalHold}</p> : null}
                  <div className="mt-2">
                    <Bracket matches={fv.bracket} names={nameOf} dict={d} open={{ linkBase: `${path}/match/`, viewer, all: isStaff }} />
                  </div>
                </div>
              ) : t.format === "swiss" && fv.cut ? (
                <p className="mb-3 text-sm text-pale-muted">{fill(fl.topSoon, { n: fv.cut })}</p>
              ) : t.format === "groups" ? (
                <p className="mb-3 text-sm text-pale-muted">{fl.finalSoon}</p>
              ) : t.format === "double_elim" && fv.qualifier ? (
                /* qualificazione senza fase finale (11/11/2026): a torneo finito il risultato sono i qualificati */
                t.status === "finished" && fv.de ? (
                  <p className="mb-3 rounded-lg border-2 border-gold bg-gold/10 p-3 font-semibold text-gold">★ {fill(dl.finished, { done: deQualifiers(fv.de, matches).length })}</p>
                ) : null
              ) : t.format === "double_elim" ? (
                <p className="mb-3 text-sm text-pale-muted">{fill(dl.finalSoon, { n: fv.cut ?? 0 })}</p>
              ) : null}
              {t.format === "double_elim" && fv.qualifier && fv.de ? <DeQualified matches={matches} plan={fv.de} names={nameOf} labels={dl} viewer={viewer} /> : null}
              {/* 10/11/2026: la qualificazione a doppia eliminazione, una scheda alla volta (?b=A-w) */}
              {t.format === "double_elim" && fv.de ? (
                <DoubleElimBracket
                  matches={matches}
                  plan={fv.de}
                  names={nameOf}
                  dict={d}
                  labels={dl}
                  panel={dePanelOf(typeof sp.b === "string" ? sp.b : undefined, fv.de, matches, viewer)}
                  hrefFor={(id) => `${path}?b=${id}#bracket`}
                  open={{ linkBase: `${path}/match/`, viewer, all: isStaff }}
                />
              ) : null}
              {t.format !== "double_elim" ? (
              <>
              <h3 className="t-item">{fl.standingsTitle}</h3>
              <FormatStandings
                matches={matches.map((m) => ({ round: m.round, position: m.position, player_a: m.player_a, player_b: m.player_b, winner: m.winner, score_a: m.score_a, score_b: m.score_b, status: m.status, stage: m.stage ?? null, grp: m.grp ?? null, note: m.note ?? null }))}
                names={Object.fromEntries(nameOf)}
                players={players
                  .filter((p) => p.status === "registered" || p.status === "dropped")
                  .filter((p) => matches.some((m) => (m.stage === "swiss" || m.stage === "group") && (m.player_a === p.user_id || m.player_b === p.user_id)))
                  .map((p) => ({ user_id: p.user_id, grp: matches.find((m) => m.stage === "group" && (m.player_a === p.user_id || m.player_b === p.user_id))?.grp ?? null }))}
                dropped={players.filter((p) => p.status === "dropped").map((p) => p.user_id)}
                rounds={fv.stageRounds}
                qualify={fv.open === 0 ? fv.qualify : null}
                groups={t.format === "groups"}
                viewer={viewer}
                locale={locale}
                labels={fl}
              />
              <h3 className="t-item mt-6">{fl.roundsTitle}</h3>
              <FormatRounds matches={matches} names={nameOf} total={t.format === "swiss" ? fv.plannedRounds : 0} groups={t.format === "groups"} dict={d} labels={fl} open={{ linkBase: `${path}/match/`, viewer, all: isStaff }} />
              </>
              ) : null}
            </>
          ) : bplan.topRound !== null ? (
            <StagedBracket matches={matches} plan={bplan} names={nameOf} dict={d} locale={locale} open={{ linkBase: `${path}/match/`, viewer, all: isStaff }} holdFrom={holdFrom} />
          ) : (
            <Bracket matches={matches} names={nameOf} dict={d} open={{ linkBase: `${path}/match/`, viewer, all: isStaff }} />
          )}
        </div>
      )}
    </section>
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <JsonLd data={event ? [event, crumbs] : [crumbs]} />
      <p className="text-sm">
        <Link href={href(locale, "/tournaments")} className="text-chalk-muted hover:text-chalk">
          ← {d.common.backTo} {d.events.title}
        </Link>
      </p>

      {justCreated && shareLink ? (
        <section className="card-night mt-6 p-5 sm:p-6" aria-label={cp.kicker}>
          <p className="kicker text-mint">✓ {cp.kicker}</p>
          {/* titolo come paragrafo: l'H1 della pagina è il nome del torneo, più sotto */}
          <p className="t-section mt-1">{cp.title}</p>
          <p className="mt-2 max-w-3xl text-sm text-pale-muted">{t.visibility === "private" ? cp.introPrivate : cp.intro}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <code className="max-w-full break-all rounded-lg border-2 border-sky bg-night px-3 py-2 font-mono text-sm text-chalk">{shareLink}</code>
            <CopyButton text={shareLink} label={cp.copyLink} copied={x.copied} className="btn btn-primary text-xs" />
          </div>
          <label className="mt-5 block">
            <span className="kicker text-mint">{cp.messageLabel}</span>
            <textarea readOnly defaultValue={readyMessage} rows={5} className="mt-1 w-full rounded-lg border border-sky bg-night px-3 py-2 font-mono text-xs text-pale" />
          </label>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <CopyButton text={readyMessage} label={cp.copyMessage} copied={x.copied} className="btn btn-ink text-xs" />
            <span className="text-xs text-pale-muted">{cp.dateHint}</span>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-sky/40 pt-4 text-sm">
            <Link href={`${path}/manage`} className="link-mint font-semibold">
              {x.manageCta} →
            </Link>
            <Link href={path} className="text-chalk-muted hover:text-chalk">
              {cp.close}
            </Link>
          </div>
        </section>
      ) : null}

      {viewer && t.status === "running" && registeredIds.includes(viewer) ? (
        <MatchReadyWatcher tournamentId={t.id} viewerId={viewer} initial={watched} names={Object.fromEntries(nameOf)} roundNames={roundNames} matchHrefBase={`${path}/match/`} noShowMinutes={t.no_show_minutes} labels={x} holdRound={holdFrom} holdText={fill(sl.holdBanner, { n: fv ? (fv.cut ?? 0) : (bplan.topCut ?? 0) })} current={t.format === "groups"} />
      ) : null}

      <article className="card-night mt-6 overflow-hidden">
        <div className="relative aspect-[16/6] w-full bg-night-2">
          {t.cover_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={t.cover_url} alt="" className="h-full w-full object-cover" />
          ) : null}
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="stat-pill bg-night-3 text-[11px] font-semibold uppercase text-pale">{x.statuses[t.status]}</span>
            {t.visibility === "private" ? <span className="stat-pill bg-gold text-[11px] font-bold uppercase text-ink">{x.privatePill}</span> : null}
          </div>
          <span className="stat-pill absolute right-4 top-4 bg-mint text-sm font-bold text-ink">{t.tag}</span>
        </div>

        <div className="p-6 sm:p-8">
          <p className="kicker text-mint">{x.kicker}</p>
          <h1 className="t-page mt-2">{t.name}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-pale-muted">
            <Avatar profile={t.profile} name={organizer} size={32} />
            <span>
              {x.organizedBy} <strong className="text-pale">{organizer}</strong>
              {handle ? <span className="font-mono text-xs"> {handle}</span> : null}
            </span>
            {badge ? <span className={`${badgePill} ${badgeStyle[badge]}`}>{d.community.badges[badge]}</span> : null}
          </p>
          {judges.length ? (
            <p className="mt-2 text-sm text-pale-muted">
              {x.judges}: <span className="text-pale">{judges.map((j) => authorName(j.profile)).join(", ")}</span>
            </p>
          ) : null}
          {harvest ? (
            <p className="mt-3 text-sm">
              <Link href={href(locale, HARVEST_BOWL.path)} className="link-mint font-bold">
                {harvestBowlLabels[locale].eventLink} →
              </Link>
            </p>
          ) : null}

          {/* Bacheca degli annunci (19/11/2026): in alto, perché nei giorni del torneo è quello che si viene a leggere;
              per chi non è staff non compare finché non c'è un annuncio */}
          <div className="mt-5">
            <AnnouncementBoard locale={locale} result={announcements} tournaments={announcementTournaments} staff={announcementTargets} showFor={isStaff} hideWhenEmpty headingLevel={2} />
          </div>

          <div className="mt-5 flex flex-wrap gap-2 text-sm">
            <span className="stat-pill border-2 border-sky text-pale">
              {x.startsAt}: <LocalTime iso={t.starts_at} locale={locale} utcLabel={x.utc} />
            </span>
            <span className="stat-pill bg-night-3 text-pale">{x.formats[t.format]}</span>
            <span className="stat-pill bg-night-3 text-pale">{x.deckModes[t.deck_mode]}</span>
            <span className="stat-pill bg-night-3 text-pale">{bestOfSummary(x, t.best_of, t.final_best_of)}</span>
            {cut ? <span className="stat-pill border-2 border-mint font-semibold text-pale">{fill(sl.structurePill, { pods: cut, top: cut })}</span> : null}
            {cut && stages.top_cut_hold ? <span className="stat-pill bg-night-3 text-pale">{fill(sl.holdPill, { n: cut })}</span> : null}
            {t.format === "swiss" && fo?.swiss_rounds ? <span className="stat-pill border-2 border-mint font-semibold text-pale">{fill(fl.swissPill, { n: fo.swiss_rounds })}</span> : null}
            {t.format === "swiss" && stages.top_cut ? <span className="stat-pill bg-night-3 text-pale">{fill(fl.topPill, { n: stages.top_cut })}</span> : null}
            {t.format === "groups" && fo?.group_size ? <span className="stat-pill border-2 border-mint font-semibold text-pale">{fill(fl.groupsPill, { n: fo.group_size, k: fo.group_advance ?? 1 })}</span> : null}
            {t.format === "swiss" && stages.top_cut_hold && stages.top_cut ? <span className="stat-pill bg-night-3 text-pale">{fill(sl.holdPill, { n: stages.top_cut })}</span> : null}
            {t.format === "groups" && stages.top_cut_hold ? <span className="stat-pill bg-night-3 text-pale">{sl.formHold}</span> : null}
            {t.format === "double_elim" && fo?.de_pools && fo.de_qualify ? <span className="stat-pill border-2 border-mint font-semibold text-pale">{fo.de_pools === 1 ? fill(dl.pillOne, { n: fo.de_qualify }) : fill(dl.pill, { pools: fo.de_pools, n: fo.de_qualify })}</span> : null}
            {t.format === "double_elim" && fo?.de_qualifier && fo.de_pools && fo.de_qualify ? <span className="stat-pill border-2 border-gold font-semibold text-pale">{fill(dl.qualifierPill, { cut: fo.de_pools * fo.de_qualify * 2 })}</span> : null}
            {t.format === "double_elim" && !fo?.de_qualifier && stages.top_cut_hold && fo?.de_pools && fo.de_qualify ? <span className="stat-pill bg-night-3 text-pale">{fill(sl.holdPill, { n: fo.de_pools * fo.de_qualify * 2 })}</span> : null}
            {fo?.sideboard ? <span className="stat-pill bg-night-3 text-pale">{fill(fl.sideboardPill, { n: fo.sideboard })}</span> : null}
            {stages.deck_ban ? <span className="stat-pill bg-night-3 text-pale">{sl.banPill}</span> : null}
            {t.checkin ? <span className="stat-pill bg-night-3 text-pale">{x.checkin.pillRequired}</span> : null}
            {t.hidden_decklists ? <span className="stat-pill bg-night-3 text-pale">{x.hiddenPill}</span> : null}
            {t.no_show_minutes ? <span className="stat-pill bg-night-3 text-pale">{fill(x.noShowPill, { n: t.no_show_minutes })}</span> : null}
            <span className="stat-pill border-2 border-sky font-mono text-pale">
              {active.length} {x.of} {t.size} {x.players}
            </span>
            {waitlist.length ? <span className="stat-pill border-2 border-gold font-mono text-pale">{fill(x.checkin.waitlistCount, { n: waitlist.length })}</span> : null}
          </div>
          {cut ? <p className="mt-2 text-sm text-pale">{fill(sl.structureRule, { pods: cut, size: bplan.topRound !== null ? bplan.podSize : t.size / cut, top: cut })}</p> : null}
          {cut && stages.top_cut_hold ? <p className="mt-1 text-sm text-pale-muted">{fill(sl.holdRule, { n: cut })}</p> : null}
          {t.deck_mode === "conquest" ? <p className="mt-2 text-sm text-pale-muted">{fill(x.conquestRule, { n: t.conquest_decks, min: t.conquest_min_different })}</p> : null}
          {t.format === "swiss" ? <p className="mt-2 text-sm text-pale">{fl.swissRule}</p> : null}
          {t.format === "swiss" ? <p className="mt-1 text-sm text-pale-muted">{stages.top_cut ? fill(fl.swissTopRule, { n: stages.top_cut }) : fl.swissNoTopRule}</p> : null}
          {t.format === "groups" && fo?.group_size ? <p className="mt-2 text-sm text-pale">{fill(fl.groupsRule, { n: fo.group_size, k: fo.group_advance ?? 1 })}</p> : null}
          {t.format === "swiss" && stages.top_cut_hold && stages.top_cut ? <p className="mt-1 text-sm text-pale-muted">{fill(sl.holdRule, { n: stages.top_cut })}</p> : null}
          {/* 11/11/2026: con un solo tabellone niente "da ogni tabellone"; una qualificazione senza fase finale dice che finisce con i qualificati */}
          {t.format === "double_elim" && fo?.de_pools && fo.de_qualify ? (
            <p className="mt-2 text-sm text-pale">
              {fill(fo.de_qualifier ? (fo.de_pools === 1 ? dl.qualifierRuleOne : dl.qualifierRule) : fo.de_pools === 1 ? dl.ruleOne : dl.rule, { pools: fo.de_pools, n: fo.de_qualify, cut: fo.de_pools * fo.de_qualify * 2 })}
            </p>
          ) : null}
          {t.format === "double_elim" && fo?.de_qualifier && fo.de_pools && fo.de_qualify ? <p className="mt-1 text-sm text-pale-muted">{fill(dl.qualifierNote, { cut: fo.de_pools * fo.de_qualify * 2 })}</p> : null}
          {t.format === "double_elim" && !fo?.de_qualifier && stages.top_cut_hold && fo?.de_pools && fo.de_qualify ? <p className="mt-1 text-sm text-pale-muted">{fill(sl.holdRule, { n: fo.de_pools * fo.de_qualify * 2 })}</p> : null}
          {fo?.sideboard ? <p className="mt-1 text-sm text-pale-muted">{fill(fl.sideboardRule, { n: fo.sideboard })}</p> : null}
          {stages.deck_ban ? <p className="mt-1 text-sm text-pale-muted">{sl.banRule}</p> : null}
          {t.checkin ? <p className="mt-1 text-sm text-pale-muted">{x.checkin.rule}</p> : null}
          {t.hidden_decklists ? <p className="mt-1 text-sm text-pale-muted">{x.hiddenRule}</p> : null}
          {t.no_show_minutes ? <p className="mt-1 text-sm text-pale-muted">{fill(x.noShowRule, { n: t.no_show_minutes })}</p> : null}

          {/* Link breve sempre in chiaro (UX-9): è quello da incollare su Discord */}
          <div className="mt-5 rounded-lg border-2 border-sky bg-night-2/70 p-3">
            <p className="kicker text-mint">{x.shortLinkLabel}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <code className="max-w-full break-all rounded bg-night px-2 py-1 font-mono text-sm text-chalk">{shortLink}</code>
              <CopyButton text={shortLink} label={x.copyLink} copied={x.copied} className="btn btn-ink text-xs" />
              <CopyButton text={t.tag} label={`${x.copyTag} ${t.tag}`} copied={x.copied} className="btn btn-ghost text-xs" />
            </div>
            <p className="mt-2 text-xs text-pale-muted">{x.shortLinkHint}</p>
          </div>
          {t.discord_url ? (
            <div className="mt-3">
              <DiscordButton href={t.discord_url} size="sm">
                {x.discord}
              </DiscordButton>
            </div>
          ) : null}
          {t.visibility === "private" ? (
            <div className="mt-3 rounded-lg border-2 border-gold bg-gold/10 p-3 text-sm text-pale">
              <p className="font-semibold text-gold">{x.privatePill}</p>
              <p className="mt-1 text-xs text-pale-muted">{x.privateHint}</p>
              {inviteLink ? (
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <code className="max-w-full break-all rounded bg-night px-2 py-1 font-mono text-xs text-pale">{inviteLink}</code>
                  <CopyButton text={inviteLink} label={x.manage.copyInvite} copied={x.copied} className="btn btn-gold text-xs" />
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Quota d'iscrizione (02/12/2026): il pagamento va all'organizzatore, OriginsMeta non incassa e non ne risponde */}
          {fee ? (
            <div id="entry-fee" className="mt-3 scroll-mt-24 rounded-lg border-2 border-gold bg-gold/10 p-3 text-sm text-pale">
              <p className="font-semibold text-gold">
                {ffl.pageTitle}: <span className="text-chalk">{fee.entry_fee}</span>
              </p>
              {fee.paypal_url ? (
                <a href={fee.paypal_url} target="_blank" rel="noopener noreferrer nofollow ugc" className="btn btn-gold mt-2 text-xs">
                  {ffl.pay}
                </a>
              ) : null}
              <p className="mt-2 text-xs text-pale-muted">{fill(ffl.disclaimer, { name: organizer })}</p>
            </div>
          ) : null}

          {/* #join: ci porta il popup di un torneo (TournamentPromo, 05/11/2026) */}
          <div id="join" className="mt-6 scroll-mt-24 rounded-xl border-2 border-sky bg-night-2/80 p-5">
            <JoinTournament
              id={t.id}
              slug={t.slug}
              status={t.status}
              players={active.length}
              size={t.size}
              registeredIds={registeredIds}
              submittedIds={submittedIds}
              organizerId={t.organizer}
              viewerId={viewer}
              loginHref={`${href(locale, "/login")}?next=${encodeURIComponent(path)}`}
              deckHref={`${path}/deck`}
              manageHref={`${path}/manage`}
              isStaff={isStaff}
              checkin={checkinInfo}
              canWithdraw={Boolean(liveMatch)}
              matches={(staged ? (myMatch ? [myMatch] : []) : matches).map((m) => ({ id: m.id, round: m.round, a: m.player_a, b: m.player_b }))}
              matchHrefBase={`${path}/match/`}
              labels={x}
            />
          </div>

          {bracketFirst ? bracketSection : null}

          {t.description ? (
            <section className="mt-8">
              <h2 className="kicker text-mint">{x.about}</h2>
              <p className="mt-2 whitespace-pre-line text-pale">
                <CardMentions text={t.description} locale={locale} dict={d} id="tm-about" />
              </p>
            </section>
          ) : null}
          {t.rules ? (
            <section className="mt-6">
              <h2 className="kicker text-mint">{x.rules}</h2>
              <p className="mt-2 whitespace-pre-line text-sm text-pale">
                <CardMentions text={t.rules} locale={locale} dict={d} id="tm-rules" />
              </p>
            </section>
          ) : null}

          <section className="mt-8">
            <h2 className="t-section">
              {x.registered} <span className="font-mono text-sm font-normal text-pale-muted">{active.length}/{t.size}</span>
            </h2>
            {players.length ? (
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {players
                  .filter((p) => p.status !== "waitlist")
                  .map((p) => (
                    <PlayerRow key={p.user_id} p={p} dict={d} />
                  ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-pale-muted">{x.noPlayers}</p>
            )}
            {waitlist.length ? (
              <>
                <h3 className="mt-5 kicker text-gold">
                  {x.checkin.waitlistTitle} <span className="font-mono text-pale-muted">{waitlist.length}</span>
                </h3>
                <ol className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {waitlist.map((p) => (
                    <PlayerRow key={p.user_id} p={p} dict={d} />
                  ))}
                </ol>
              </>
            ) : null}
          </section>

          {bracketFirst ? null : bracketSection}

          <section className="mt-8">
            <h2 className="t-section">{t.status === "running" && t.hidden_decklists ? x.top4Decklists : x.decklists}</h2>
            {shownDecks.length ? (
              <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {shownDecks.map((row) => (
                  <li key={row.user_id} className="rounded-lg border-2 border-sky bg-night-2/70 p-3">
                    <p className="t-item text-base">{nameOf.get(row.user_id) ?? "?"}</p>
                    <ul className="mt-2 flex flex-col gap-2">
                      {row.codes.map((code, i) => {
                        const deck = decodeOmCode(code);
                        const leg = deck?.legendary ? getCard(deck.legendary) : undefined;
                        return (
                          <li key={i} className="flex flex-wrap items-center gap-2">
                            {leg ? <CardChip slug={leg.slug} locale={locale} /> : null}
                            <Link href={`${href(locale, "/deck-builder")}#${code}`} className="btn btn-ink text-xs">
                              {d.community.openInBuilder}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-pale-muted">{t.hidden_decklists ? x.hiddenRule : x.decklistsHidden}</p>
            )}
          </section>

          {banStats.length ? (
            <section className="mt-8">
              <h2 className="t-section">{sl.banStatsTitle}</h2>
              <p className="mt-1 text-sm text-pale-muted">{sl.banStatsHint}</p>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {banStats.slice(0, 12).map((b) => (
                  <li key={b.legendary} className="flex items-center gap-3 rounded-lg border-2 border-sky bg-night-2/70 px-3 py-2">
                    {getCard(b.legendary) ? <CardChip slug={b.legendary} locale={locale} /> : <span className="text-pale">{b.legendary}</span>}
                    <span className="ml-auto font-mono text-sm text-pale">{Math.round(banRate(b) * 100)}%</span>
                    <span className="font-mono text-[11px] text-pale-muted">{fill(sl.banStatsRow, { bans: b.bans, chances: b.chances })}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {t.report ? (
            <section className="mt-8 rounded-xl border-2 border-gold bg-gold/10 p-5">
              <h2 className="kicker text-gold">{x.report}</h2>
              <p className="mt-2 whitespace-pre-line text-pale">
                <CardMentions text={t.report} locale={locale} dict={d} id="tm-report" />
              </p>
            </section>
          ) : null}
          <CardMentionEdges />
        </div>
      </article>

      {others.filter((o) => o.id !== t.id).length ? (
        <section className="mt-10">
          <h2 className="t-section">{x.others}</h2>
          <ul className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {others
              .filter((o) => o.id !== t.id)
              .slice(0, 6)
              .map((o) => (
                <li key={o.id}>
                  <TournamentCard t={o} locale={locale} dict={d} compact />
                </li>
              ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
