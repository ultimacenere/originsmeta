import type { Metadata } from "next";
import Link from "@/components/IntentLink";
import { redirect } from "next/navigation";
import { formatDate, href } from "@/lib/i18n";
import { pageMeta, resolveLocale, type LocaleParams } from "@/lib/page";
import { archetypeLabels } from "@/lib/data/decks";
import { getCard, latestPatch, patchAt, patchLabel, patchOrder } from "@/lib/data/cards";
import { deckCardsDate, deckOutdated, deckUpdateHref } from "@/lib/community/deckVersions";
import { deckVersionLabels } from "@/lib/deckVersionLabels";
import { fillLabel } from "@/lib/community/deckQuality";
import { encodeOmCode } from "@/lib/deckcode";
import { currentUser } from "@/lib/supabase/server";
import { listSavedDecks, listUserDecks, publishedDeckLimit } from "@/lib/community/queries";
import { removeFavorite } from "@/lib/community/favoriteActions";
import { favoriteLabels } from "@/lib/favoriteLabels";
import { countEntries, listUserTierLists } from "@/lib/community/tierlists";
import { deleteTierList, setTierListStatus } from "@/lib/community/tierActions";
import { deleteDeck, setDeckStatus } from "@/lib/community/actions";
import type { CommunityDeck, Profile } from "@/lib/community/types";
import { listUserTournaments } from "@/lib/tournament/queries";
import { deleteTournament } from "@/lib/tournament/actions";
import { readTrackerDevices } from "@/lib/community/trackerQueries";
import { Avatar, SignOutButton } from "@/components/AccountMenu";
import { FollowingSection } from "@/components/follow/FollowingSection";
import { TournamentCard } from "@/components/TournamentCard";
import { ConfirmButton } from "@/components/ConfirmButton";
import { AccountDeckSets } from "@/components/AccountDeckSets";
import { AccountHashRedirect } from "@/components/AccountHashRedirect";
import { Suspense } from "react";
import { AccountGuides } from "@/components/guides/AccountGuides";
import { AccountComics } from "@/components/comics/AccountComics";
import { TRACKER_ACCOUNT_LINK_PUBLIC } from "@/lib/trackerLabels";
import { canPublishComics, canPublishGuides, canSeeAnalytics, isShowcaseBadge, shownBadge } from "@/lib/community/badges";
import { badgePill, badgeStyle } from "@/lib/cardArt";
import { forCreatorsLabels } from "@/lib/forCreatorsLabels";
import { ForCreatorsCallout } from "@/components/creators/ForCreatorsCallout";
import { SteamAccountSection } from "@/components/SteamAccountSection";
import { parseSteamOutcome } from "@/lib/steam/link";
import { isSteamAccountEmail } from "@/lib/steam/account";
import { steamLabels } from "@/lib/steamLabels";
import { steamLoginOn } from "@/lib/supabase/admin";
import { accountLabels } from "@/lib/accountLabels";
import { ACCOUNT_MOVED, movesIn } from "@/lib/accountPages";
import { AccountTabs } from "@/components/account/AccountTabs";
import { AccountSteps } from "@/components/account/AccountSteps";

/*
  "Il mio profilo" (/account), rifatto il 29/11/2026 (Pierluigi: "voglio un rework della sezione privata dei profili
  utenti, voglio tutto chiaro leggibile e a prova di deficiente"). Prima era una colonna di quattordici sezioni senza
  indice, con statistiche, strumenti per le dirette e Tracker in mezzo ai mazzi. Ora:
  - le schede dell'area account in cima (Il mio profilo, I miei numeri, Pagina pubblica, Messaggi, Tracker, Twitch);
  - chi sei, con i tasti verso la pagina pubblica, e "Per cominciare": le cose che mancano, una riga e un tasto ciascuna
    (sparisce quando è tutto fatto);
  - l'indice fisso con i numeri, poi le sezioni nell'ordine dell'indice: mazzi, mazzi torneo, privati, salvati, tier
    list, guide, fumetti, tornei, chi segui, Steam;
  - statistiche dei mazzi e dei fumetti in «I miei numeri», !deck e overlay in Twitch: le vecchie ancore portano lì
    (ACCOUNT_MOVED di src/lib/accountPages.ts).
*/
export const dynamic = "force-dynamic";

/** Bottone "Elimina": .btn-danger del design system (rosso "bad", 5,2:1 sul blu notte; cornice da 2 px come gli altri). */
const deleteBtn = "btn btn-danger text-xs";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return { ...pageMeta(locale, "/account", dict.community.account.title, accountLabels[locale].home.intro), robots: { index: false, follow: false } };
}

/** Nome della Leggendaria del mazzo, anche quando è una carta fuori dal nostro database. */
function legendaryName(deck: CommunityDeck): string {
  const leg = deck.legendary ? getCard(deck.legendary) : undefined;
  return leg?.name ?? deck.custom_cards.find((x) => x.slug === deck.legendary)?.name ?? deck.legendary ?? "—";
}

export default async function AccountPage({ params, searchParams }: { params: LocaleParams; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { locale, dict: d } = await resolveLocale(params);
  // esito del collegamento con Steam appena fatto (?steam=, dalla rotta di ritorno o da "Scollega Steam")
  const steamOutcome = parseSteamOutcome((await searchParams).steam);
  const c = d.community;
  const H = accountLabels[locale].home;
  const { supabase, user } = await currentUser();
  if (!supabase) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p className="card-night p-6 text-pale-muted">{c.account.disabled}</p>
      </div>
    );
  }
  if (!user) redirect(`${href(locale, "/login")}?next=${encodeURIComponent(href(locale, "/account"))}`);

  // Profilo e liste in una sola attesa (17/10/2026, "fastidioso delay"); i PC del Tracker per "Per cominciare" (29/11/2026)
  const [{ data: profileRow }, allDecks, tournaments, tierLists, deckLimit, saved, devices] = await Promise.all([
    supabase.from("profiles").select("username, display_name, avatar_url, role, badge, created_at, bio").eq("id", user.id).maybeSingle(),
    listUserDecks(supabase, user.id),
    listUserTournaments(supabase, user.id),
    listUserTierLists(supabase, user.id),
    publishedDeckLimit(supabase, user.id),
    // mazzi salvati con "Salva" (30/09/2026); null senza la migrazione: la sezione non c'è
    listSavedDecks(supabase, user.id),
    readTrackerDevices(supabase),
  ]);
  const profile = (profileRow as (Profile & { role: string; badge: string | null; created_at: string; bio: string | null }) | null) ?? null;
  // il tracker: a tutti quando si apre (TRACKER_ACCOUNT_LINK_PUBLIC = ANALYTICS_PUBLIC); in prova dal 10/10/2026 solo i ruoli ammessi
  const showTracker = TRACKER_ACCOUNT_LINK_PUBLIC || canSeeAnalytics(profile?.badge, profile?.role);
  const name = profile?.display_name || profile?.username || user.email?.split("@")[0] || "player";
  // il ruolo con vetrina (Creator, Autore, Pro, Staff) accende il riquadro verso la pagina per i creator; null per gli altri
  const creatorRole = isShowcaseBadge(profile?.badge) ? shownBadge(profile?.badge) : null;
  const FC = forCreatorsLabels[locale].entry;
  const FL = favoriteLabels[locale];
  // I mazzi privati ("Salva privato" del deck builder, stato 'draft') hanno la loro sezione: niente voti né scheda pubblica.
  const decks = allDecks.filter((deck) => deck.status !== "draft");
  const drafts = allDecks.filter((deck) => deck.status === "draft");
  const x = d.tournaments;
  const tournamentCount = tournaments.organized.length + tournaments.playing.length + tournaments.invited.length;
  const guides = canPublishGuides(profile?.badge, profile?.role);
  const comics = canPublishComics(profile?.badge, profile?.role);

  // "Per cominciare": solo le cose che mancano; quando non manca niente il riquadro non c'è
  const start = [
    ...(decks.length === 0 ? [{ text: H.start.deck.text, cta: H.start.deck.cta, to: href(locale, "/deck-builder"), primary: true }] : []),
    ...(showTracker && devices.status === "ok" && devices.data.length === 0 ? [{ text: H.start.tracker.text, cta: H.start.tracker.cta, to: href(locale, "/account/tracker"), primary: false }] : []),
    ...(!profile?.avatar_url || !profile?.bio ? [{ text: H.start.photo.text, cta: H.start.photo.cta, to: href(locale, "/account/profile"), primary: false }] : []),
    ...(tierLists.length === 0 ? [{ text: H.start.tierList.text, cta: H.start.tierList.cta, to: href(locale, "/tier-list/create"), primary: false }] : []),
  ];

  const index: { id: string; label: string; n?: number }[] = [
    { id: "decks", label: H.sections.decks, n: decks.length },
    { id: "tournament-decks", label: H.sections.sets },
    { id: "private", label: H.sections.private, n: drafts.length },
    ...(saved ? [{ id: "saved", label: H.sections.saved, n: saved.length }] : []),
    { id: "tierlists", label: H.sections.tierLists, n: tierLists.length },
    ...(guides ? [{ id: "guides", label: H.sections.guides }] : []),
    ...(comics ? [{ id: "comics", label: H.sections.comics }] : []),
    { id: "tournaments", label: H.sections.tournaments, n: tournamentCount },
    { id: "following", label: H.sections.following },
    { id: "steam", label: H.sections.steam },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <AccountTabs locale={locale} active="profile" />
      <AccountHashRedirect moves={movesIn(locale, ACCOUNT_MOVED)} />
      <h1 className="t-page">{c.account.title}</h1>
      <p className="mt-4 max-w-2xl text-chalk-muted">{H.intro}</p>

      {/* Strumenti per i creator (12/11/2026): in cima, prima della scheda del profilo, solo per chi ha un ruolo con vetrina */}
      {creatorRole ? (
        <ForCreatorsCallout
          locale={locale}
          placement="account"
          title={FC.account.title}
          text={FC.account.text}
          cta={FC.cta}
          pill={<span className={`${badgePill} ${badgeStyle[creatorRole]}`}>{c.badges[creatorRole]}</span>}
          className="mt-8"
        />
      ) : null}

      {/* chi sei: la pagina pubblica si può mandare in giro, questa resta privata */}
      <section className={`card-night flex flex-wrap items-center gap-4 p-5 sm:p-6 ${creatorRole ? "mt-4" : "mt-8"}`} aria-label={name}>
        <Avatar profile={profile} name={name} size={56} />
        <div className="min-w-0 flex-1 basis-56">
          <p className="t-item">{name}</p>
          <p className="break-all font-mono text-xs text-pale-muted">
            {profile?.username ? `@${profile.username} · ` : ""}
            {/* account nato con Steam: l'indirizzo tecnico (steam-…@steam.originsmeta.local) non si mostra */}
            {isSteamAccountEmail(user.email) ? steamLabels[locale].accountLabel : user.email}
            {profile?.role === "admin" ? ` · ${c.account.role}: admin` : ""}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {profile?.username ? (
            <Link href={href(locale, `/u/${profile.username}`)} className="btn btn-ink text-xs">
              {H.viewPublic}
            </Link>
          ) : null}
          <Link href={href(locale, "/account/profile")} prefetch={false} className="btn btn-ink text-xs">
            {H.editPublic}
          </Link>
          <SignOutButton locale={locale} label={d.nav.logout} className="btn btn-ghost text-xs" />
        </div>
      </section>

      {start.length ? (
        <section className="mt-8" aria-labelledby="start-title">
          <h2 id="start-title" className="t-section">
            {H.start.title}
          </h2>
          <AccountSteps
            className="mt-4"
            steps={start.map((s) => ({
              text: s.text,
              action: (
                <Link href={s.to} prefetch={false} className={`btn ${s.primary ? "btn-primary" : "btn-ink"} text-xs`}>
                  {s.cta}
                </Link>
              ),
            }))}
          />
        </section>
      ) : null}

      <nav aria-label={H.index} className="acc-index">
        <span className="acc-index-label">{H.index}</span>
        {index.map((j) => (
          <a key={j.id} href={`#${j.id}`}>
            {j.label}
            {typeof j.n === "number" ? <b>{j.n}</b> : null}
          </a>
        ))}
      </nav>

      <section id="decks" className="mt-10 scroll-mt-32">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="t-section">{c.account.myDecks}</h2>
          <Link href={href(locale, "/deck-builder")} className="btn btn-primary text-xs">
            {H.newDeck}
          </Link>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-chalk-muted">{H.decksLead}</p>
        {/* Quanti mazzi pubblicati si possono avere (23/09/2026; ruoli del 27/09/2026): 5 per la community, 20 per l'Autore,
            senza tetto per Creator, Pro e Staff. Scritto qui, non solo nell'errore al momento di pubblicare. */}
        <p className="mt-1 font-mono text-xs text-pale-muted">
          {Number.isFinite(deckLimit.cap)
            ? c.account.deckQuota.replace("{used}", String(deckLimit.used)).replace("{cap}", String(deckLimit.cap))
            : c.account.deckQuotaUnlimited.replace("{used}", String(deckLimit.used))}
        </p>
        {decks.length === 0 ? (
          <p className="acc-empty">
            <span>{c.account.noDecks}</span>
            <Link href={href(locale, "/deck-builder")} className="btn btn-ink text-xs">
              {c.account.noDecksCta}
            </Link>
          </p>
        ) : (
          <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {decks.map((deck) => {
              const viewHref = href(locale, `/decks/community/${deck.slug}`);
              // "Aggiorna alla versione …" (pacchetto VERSIONI, 30/09/2026): mazzi fermi a una patch di prima, con la migrazione
              const patch = patchAt(deckCardsDate(deck));
              const updateHref =
                typeof deck.version === "number" && deck.status !== "draft" && deckOutdated(patch, patchOrder)
                  ? deckUpdateHref(locale, deck.slug, deck.code_om ?? encodeOmCode({ name: deck.name, legendary: deck.legendary, cards: deck.cards, customCards: deck.custom_cards }))
                  : null;
              return (
                <li key={deck.id} className="card-night flex flex-col p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`stat-pill text-[11px] font-semibold uppercase ${deck.status === "published" ? "bg-mint text-ink" : "bg-night-3 text-pale"}`}>{c.status[deck.status]}</span>
                    <span className="stat-pill bg-sky text-ink">{archetypeLabels[deck.archetype]?.[locale] ?? deck.archetype}</span>
                    <span className="stat-pill bg-gold text-ink">★ {legendaryName(deck)}</span>
                  </div>
                  <p className="t-item mt-3 leading-tight">{deck.name}</p>
                  <p className="mt-1 font-mono text-xs text-pale-muted">
                    {deck.rating?.votes ? `★ ${deck.rating.avg.toFixed(1)} · ${deck.rating.votes} ${deck.rating.votes === 1 ? c.vote : c.votes}` : c.noVotes} · {d.common.updated} {formatDate(locale, deck.updated_at.slice(0, 10))}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {deck.status === "published" ? (
                      <Link href={viewHref} className="btn btn-ink text-xs">
                        {c.account.view}
                      </Link>
                    ) : null}
                    <Link href={`${viewHref}/edit`} className="btn btn-ink text-xs">
                      {c.edit}
                    </Link>
                    {updateHref ? (
                      <Link href={updateHref} className="btn btn-primary text-xs">
                        {fillLabel(deckVersionLabels[locale].edit.updateTo, { patch: patchLabel(latestPatch, locale) })}
                      </Link>
                    ) : null}
                    <form action={setDeckStatus}>
                      <input type="hidden" name="id" value={deck.id} />
                      <input type="hidden" name="locale" value={locale} />
                      <input type="hidden" name="status" value={deck.status === "published" ? "hidden" : "published"} />
                      <button type="submit" className="btn btn-ink text-xs">
                        {deck.status === "published" ? c.hide : c.unhide}
                      </button>
                    </form>
                    {/* l'unico tasto rosso, in fondo alla riga, con la conferma */}
                    <form action={deleteDeck} className="ml-auto">
                      <input type="hidden" name="id" value={deck.id} />
                      <input type="hidden" name="locale" value={locale} />
                      <ConfirmButton label={c.delete} confirm={c.confirmDelete} className={deleteBtn} />
                    </form>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* I tuoi mazzi torneo (04/10/2026): tre mazzi Conquest con una guida; ancora #tournament-decks */}
      <Suspense fallback={null}>
        <AccountDeckSets locale={locale} supabase={supabase} userId={user.id} dict={d} />
      </Suspense>

      {/* Mazzi privati: "Salva privato" del deck builder (21/09/2026). Il salvataggio porta qui (#private). */}
      <section id="private" className="mt-12 scroll-mt-32">
        <h2 className="t-section">{c.account.privateTitle}</h2>
        <p className="mt-2 max-w-2xl text-sm text-chalk-muted">{c.account.privateIntro}</p>
        {drafts.length === 0 ? (
          <p className="acc-empty">{c.account.noPrivate}</p>
        ) : (
          <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {drafts.map((deck) => {
              const code = deck.code_om ?? encodeOmCode({ name: deck.name, legendary: deck.legendary, cards: deck.cards, customCards: deck.custom_cards });
              return (
                <li key={deck.id} className="card-night flex flex-col p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="stat-pill bg-night-3 text-[11px] font-semibold uppercase text-pale">{c.account.privateBadge}</span>
                    <span className="stat-pill bg-gold text-ink">★ {legendaryName(deck)}</span>
                  </div>
                  <p className="t-item mt-3 leading-tight">{deck.name}</p>
                  <p className="mt-1 font-mono text-xs text-pale-muted">
                    {d.common.updated} {formatDate(locale, deck.updated_at.slice(0, 10))}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {/* navigazione completa: il modulo di pubblicazione e il builder leggono il mazzo dall'indirizzo */}
                    <a href={`${href(locale, "/decks/publish")}?deck=${encodeURIComponent(code)}&draft=${deck.id}`} className="btn btn-primary text-xs">
                      {c.account.publish}
                    </a>
                    {/* ?draft: "Salva privato" nel builder aggiorna questo mazzo invece di crearne un altro */}
                    <a href={`${href(locale, "/deck-builder")}?draft=${deck.id}#${code}`} className="btn btn-ink text-xs">
                      {c.openInBuilder}
                    </a>
                    <form action={deleteDeck} className="ml-auto">
                      <input type="hidden" name="id" value={deck.id} />
                      <input type="hidden" name="locale" value={locale} />
                      <input type="hidden" name="back" value="private" />
                      <ConfirmButton label={c.delete} confirm={c.account.confirmDeletePrivate} className={deleteBtn} />
                    </form>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Mazzi salvati con "Salva" (blocco PREFERITI E TENDENZA, 30/09/2026): visibili solo a chi li ha salvati */}
      {saved ? (
        <section id="saved" className="mt-12 scroll-mt-32">
          <h2 className="t-section">{FL.account.title}</h2>
          <p className="mt-2 max-w-2xl text-sm text-chalk-muted">{FL.account.hint}</p>
          {saved.length === 0 ? (
            <p className="acc-empty">{FL.account.empty}</p>
          ) : (
            <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {saved.map((s) => {
                const live = s.deck && s.deck.status === "published" ? s.deck : null;
                const leg = live?.legendary ? getCard(live.legendary) : undefined;
                return (
                  <li key={s.deck_id} className="card-night flex flex-wrap items-center gap-3 p-4">
                    <div className="min-w-0 flex-1 basis-48">
                      {live ? (
                        <Link href={href(locale, `/decks/community/${live.slug}`)} className="t-item leading-tight hover:text-mint hover:underline">
                          {live.name}
                        </Link>
                      ) : (
                        <p className="text-sm text-pale-muted">{FL.account.unpublished}</p>
                      )}
                      <p className="mt-1 font-mono text-xs text-pale-muted">
                        {leg ? `★ ${leg.name} · ` : ""}
                        {formatDate(locale, s.created_at.slice(0, 10))}
                      </p>
                    </div>
                    <form action={removeFavorite}>
                      <input type="hidden" name="deck" value={s.deck_id} />
                      <input type="hidden" name="locale" value={locale} />
                      <button type="submit" className="btn btn-ghost text-xs">
                        {FL.account.remove}
                      </button>
                    </form>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      ) : null}

      {/* Le mie tier list (23/09/2026): una per scheda; salvarne un'altra dallo strumento sostituisce questa */}
      <section id="tierlists" className="mt-12 scroll-mt-32">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="t-section">{c.account.myTierLists}</h2>
          <Link href={href(locale, "/tier-list/create")} className="btn btn-primary text-xs">
            {c.account.newTierList}
          </Link>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-chalk-muted">{c.account.tierListsIntro}</p>
        {tierLists.length === 0 ? (
          <p className="acc-empty">{c.account.noTierLists}</p>
        ) : (
          <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {tierLists.map((tl) => (
              <li key={tl.id} className="card-night flex flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="stat-pill bg-sky text-[11px] font-semibold uppercase text-ink">
                    {tl.kind === "legendaries" ? d.tierMaker.tabLegendaries : d.tierMaker.tabCards}
                  </span>
                  {tl.status === "hidden" ? <span className="stat-pill bg-night-3 text-[11px] font-semibold uppercase text-pale">{c.status.hidden}</span> : null}
                </div>
                <p className="t-item mt-3 leading-tight">{tl.title || d.tierMaker.h1}</p>
                <p className="mt-1 font-mono text-xs text-pale-muted">
                  {countEntries(tl.entries)} {c.account.rankedCards} · {d.common.updated} {formatDate(locale, tl.updated_at.slice(0, 10))}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {/* il codice TL1 nell'hash riapre esattamente questa lista nello strumento */}
                  <a href={`${href(locale, "/tier-list/create")}#${tl.code}`} className="btn btn-primary text-xs">
                    {c.account.openTierList}
                  </a>
                  <form action={setTierListStatus}>
                    <input type="hidden" name="id" value={tl.id} />
                    <input type="hidden" name="locale" value={locale} />
                    <input type="hidden" name="status" value={tl.status === "hidden" ? "published" : "hidden"} />
                    <button type="submit" className="btn btn-ink text-xs">
                      {tl.status === "hidden" ? c.unhide : c.hide}
                    </button>
                  </form>
                  <form action={deleteTierList} className="ml-auto">
                    <input type="hidden" name="id" value={tl.id} />
                    <input type="hidden" name="locale" value={locale} />
                    <ConfirmButton label={c.delete} confirm={c.account.confirmDeleteTierList} className={deleteBtn} />
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Le mie guide (pacchetto GUIDE, 27/09/2026): solo per chi pubblica guide o ne ha già; ancora #guides */}
      <Suspense fallback={null}>
        <AccountGuides locale={locale} supabase={supabase} userId={user.id} />
      </Suspense>
      {/* I miei fumetti (pacchetto FUMETTI, 29/09/2026): solo per chi pubblica fumetti o ne ha già; ancora #comics.
          Le loro statistiche stanno in «I miei numeri» (/account/stats#comic-stats). */}
      <Suspense fallback={null}>
        <AccountComics locale={locale} supabase={supabase} userId={user.id} />
      </Suspense>

      {/* Tournament Organizer: tornei organizzati, giocati e inviti */}
      <section id="tournaments" className="mt-12 scroll-mt-32">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="t-section">{x.account.title}</h2>
          <Link href={href(locale, "/tournaments/new")} className="btn btn-primary text-xs">
            {x.account.newCta}
          </Link>
        </div>
        {tournaments.invited.length ? (
          <>
            <h3 className="mt-5 t-item text-gold">{x.account.invited}</h3>
            <ul className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
              {tournaments.invited.map((t) => (
                <li key={t.id}>
                  <TournamentCard t={t} locale={locale} dict={d} compact />
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {tournamentCount === 0 ? (
          <p className="acc-empty">{x.account.none}</p>
        ) : (
          <>
            {tournaments.organized.length ? (
              <>
                <h3 className="mt-5 t-item text-pale">{x.account.organized}</h3>
                <ul className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {tournaments.organized.map((t) => (
                    <li key={t.id} className="flex flex-col gap-2">
                      <TournamentCard t={t} locale={locale} dict={d} compact />
                      {t.status === "open" ? (
                        <form action={deleteTournament} className="self-end">
                          <input type="hidden" name="id" value={t.id} />
                          <input type="hidden" name="locale" value={locale} />
                          <ConfirmButton label={x.account.delete} confirm={x.account.confirmDelete} className={deleteBtn} />
                        </form>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            {tournaments.playing.length ? (
              <>
                <h3 className="mt-6 t-item text-pale">{x.account.playing}</h3>
                <ul className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {tournaments.playing.map((t) => (
                    <li key={t.id}>
                      <TournamentCard t={t} locale={locale} dict={d} compact />
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </>
        )}
      </section>

      {/* Chi segui (pacchetto SEGUI, 27/09/2026): profili seguiti e "Smetti di seguire"; ancora #following */}
      <Suspense fallback={null}>
        <FollowingSection locale={locale} supabase={supabase} userId={user.id} />
      </Suspense>

      {/* Account Steam (09/11/2026): collegamento e scollegamento, ancora #steam. In fondo: è un'impostazione dell'account. */}
      <Suspense fallback={null}>
        <SteamAccountSection supabase={supabase} locale={locale} outcome={steamOutcome} loginOn={steamLoginOn()} />
      </Suspense>
    </div>
  );
}
