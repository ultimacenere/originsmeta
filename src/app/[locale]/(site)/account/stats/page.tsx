import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import Link from "@/components/IntentLink";
import { redirect } from "next/navigation";
import { href, type Locale } from "@/lib/i18n";
import { cleanDescription, pageTitle, resolveLocale, type LocaleParams } from "@/lib/page";
import { currentUser } from "@/lib/supabase/server";
import { getCard, getCardByKey, latestPatch, patchLabel, type PatchId } from "@/lib/data/cards";
import { baseKey, decodeGameCode, encodeOmCode } from "@/lib/deckcode";
import { listUserDecks } from "@/lib/community/queries";
import { readOwnMatches, readTrackerDevices } from "@/lib/community/trackerQueries";
import { readTrackerPublicMine } from "@/lib/community/trackerPublic";
import { readTrackerPatch } from "@/lib/community/trackerStatsQueries";
import { SECTION_PATCHES, deckLinks, publishedByList } from "@/lib/community/analyticsSections";
import { isTheoryDeck } from "@/lib/theoryCraft";
import { listKeyOf, num, toSecPatch } from "@/lib/tracker/sections";
import { recentMatches, type OwnMatch } from "@/lib/tracker/personal";
import {
  bestAndHardest,
  deckReport,
  listOpponents,
  mySummary,
  myDeckRows,
  patchesWithGames,
  publicRowsOf,
  publicSummary,
  type DeckShape,
  type MyDeck,
} from "@/lib/tracker/myDecks";
import { fmtInt, pct } from "@/lib/tracker/snapshot";
import { myStatsLabels } from "@/lib/myStatsLabels";
import { trackerLabels } from "@/lib/trackerLabels";
import { trackerInstallHref } from "@/lib/analyticsLabels";
import { accountLabels } from "@/lib/accountLabels";
import { analyticsSectionsLabels } from "@/lib/analyticsSectionsLabels";
import { AccountTabs } from "@/components/account/AccountTabs";
import { AccountSteps } from "@/components/account/AccountSteps";
import { DeckReportView } from "@/components/account/stats/DeckReportView";
import { TrackerPublicToggle } from "@/components/account/stats/TrackerPublicToggle";
import { TrackerTime } from "@/components/tracker/TrackerTime";
import { DeckStatsPanel } from "@/components/DeckStatsPanel";
import { ComicStatsPanel } from "@/components/comics/ComicStatsPanel";
import { CardName } from "@/components/CardChip";
import { Portrait, WrBar, fill, rich } from "@/components/analytics/sections/parts";
import "@/components/analytics/sections/sections.css";
import "@/components/analytics/sections/legendaries/legendaries.css";

/*
  «I miei numeri» (29/11/2026): l'Analytics personale dell'iscritto, nella parte privata del profilo. Nasce dal prototipo
  «Il tuo mazzo» del rework di Analytics (Pierluigi, 27/11/2026: "la versione il tuo mazzo, possiamo integrarla nel
  profilo personale come analytics dei dati dell utente"; "va nella parte privata ma l utente può flexare i suoi dati se
  vuole e renderli pubblici").

  Le sue partite registrate con OriginsMeta Tracker (lette con la sua sessione: la RLS gli dà solo le sue) e i suoi mazzi
  (pubblicati, nascosti, privati e le liste giocate), accanto ai numeri di tutti della patch scelta (`tracker_stats_bundle`,
  solo aggregati): come va, la pagella di un mazzo (carta per carta, «Cosa cambierei», contro chi giocarlo), contro chi
  gioca, le ultime partite, la scelta di mostrare i totali sulla pagina /u e, in fondo, visite e copie dei suoi mazzi e
  dei suoi fumetti (i pannelli che fino al 29/11 stavano in /account). Pagina privata, dinamica, noindex, fuori da sitemap
  e hreflang. Mai il numero di giocatori, mai se l'avversario è un bot o una persona, mai la coda partita per partita.
*/
export const dynamic = "force-dynamic";

type Search = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const L = myStatsLabels[locale].meta;
  return { title: { absolute: pageTitle(L.title) }, description: cleanDescription(L.description), robots: { index: false, follow: false } };
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const slugOf = (key: string) => getCardByKey(baseKey(key))?.slug ?? null;
const keyOf = (slug: string) => getCard(slug)?.key;

/** Un codice del gioco incollato: una Leggendaria e 12 carte diverse che il sito conosce, altrimenti "invalid". */
async function pastedDeck(code: string | undefined): Promise<DeckShape | "invalid" | null> {
  if (!code || !code.trim()) return null;
  const res = await decodeGameCode(code.slice(0, 600));
  if ("error" in res) return "invalid";
  const cards = res.keys.map((k) => getCardByKey(baseKey(k)));
  if (cards.length !== 13 || cards.some((c) => !c)) return "invalid";
  const legs = cards.filter((c) => c!.legendary);
  const others = cards.filter((c) => !c!.legendary).map((c) => c!.slug);
  if (legs.length !== 1 || new Set(others).size !== 12) return "invalid";
  return { legendary: legs[0]!.slug, cards: others };
}

export default async function MyStatsPage({ params, searchParams }: { params: LocaleParams; searchParams: Search }) {
  const { locale, dict: d } = await resolveLocale(params);
  const sp = await searchParams;
  const M = myStatsLabels[locale];
  const T = trackerLabels[locale];
  const S = T.stats;
  const C = analyticsSectionsLabels[locale].common;
  const { supabase, user } = await currentUser();
  if (!supabase) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p className="card-night p-6 text-pale-muted">{d.community.account.disabled}</p>
      </div>
    );
  }
  if (!user) redirect(`${href(locale, "/login")}?next=${encodeURIComponent(href(locale, "/account/stats"))}`);

  const [{ data: profileRow }, matchesRead, devicesRead, siteDecksAll, flag] = await Promise.all([
    supabase.from("profiles").select("username").eq("id", user.id).maybeSingle(),
    readOwnMatches(supabase, user.id),
    readTrackerDevices(supabase),
    listUserDecks(supabase, user.id),
    readTrackerPublicMine(supabase),
  ]);
  const username = (profileRow as { username: string | null } | null)?.username ?? null;
  const own: OwnMatch[] = matchesRead.status === "ok" ? matchesRead.data : [];
  const linked = devicesRead.status === "ok" && devicesRead.data.length > 0;

  // ---------- la patch: quella chiesta, altrimenti l'ultima in cui l'utente ha giocato, altrimenti l'ultima ----------
  const order = SECTION_PATCHES as readonly string[];
  const mine = patchesWithGames(own, order);
  const choices = [...new Set([...mine, latestPatch])].filter((p) => order.includes(p)).sort((a, b) => order.indexOf(b) - order.indexOf(a));
  const want = one(sp.patch);
  const patch = want && choices.includes(want) ? want : (mine.at(-1) ?? latestPatch);
  const patchName = patchLabel(patch as PatchId, locale);
  const raw = await readTrackerPatch(patch as PatchId);
  const sec = raw && raw.overview.games > 0 ? toSecPatch(patch, raw, slugOf) : null;

  // ---------- i mazzi ----------
  const official = siteDecksAll.filter((x) => !isTheoryDeck(x));
  const { rows, skipped } = myDeckRows({ matches: own, patch, siteDecks: official, keyOf, slugOf });
  const skippedAll = skipped + (siteDecksAll.length - official.length);
  const exactOf = new Map((sec?.lists ?? []).map((l) => [listKeyOf(l.legendary, l.cards), l]));
  const pasted = await pastedDeck(one(sp.code));
  const wantDeck = one(sp.deck);
  const picked: MyDeck | null = pasted && pasted !== "invalid" ? null : (rows.find((r) => r.key === wantDeck) ?? rows[0] ?? null);
  const legName = (slug: string) => getCard(slug)?.name ?? slug;
  const deckName = (r: Pick<MyDeck, "name" | "legendary">) => r.name || legName(r.legendary);
  const target = pasted && pasted !== "invalid" ? { shape: pasted, name: M.decks.paste.name, mine: null, key: null, slug: null } : picked ? { shape: { legendary: picked.legendary, cards: picked.cards }, name: deckName(picked), mine: picked.mine, key: picked.key, slug: picked.slug } : null;
  const report = target && sec ? deckReport(sec, target.shape) : null;
  const links = target ? await deckLinks(locale, target.shape.legendary, target.shape.cards, target.name) : null;
  // le varianti di «Cosa cambierei» che sono un mazzo dell'utente o un mazzo pubblicato sul sito (con il link alla scheda)
  const published = report && report.swaps.length ? await publishedByList() : new Map<string, { slug: string; name: string }[]>();
  const knownList = (cards: string[]) => {
    if (!target) return null;
    const key = listKeyOf(target.shape.legendary, cards);
    const ownDeck = rows.find((r) => listKeyOf(r.legendary, r.cards) === key);
    if (ownDeck) return { name: deckName(ownDeck), href: ownDeck.slug ? href(locale, `/decks/community/${ownDeck.slug}`) : null, mine: true };
    const pub = published.get(key)?.[0];
    return pub ? { name: pub.name, href: href(locale, `/decks/community/${pub.slug}`), mine: false } : null;
  };
  const variantHref = (cards: string[]) =>
    target ? `${href(locale, "/deck-builder")}#${encodeOmCode({ name: fill(M.report.swaps.variant, { name: target.name }), legendary: target.shape.legendary, cards, customCards: [] })}` : "#";

  // ---------- i totali ----------
  const summary = mySummary(own, patch);
  const all = mySummary(own, null);
  const { best, hardest } = bestAndHardest(summary);
  const recent = recentMatches(own, 20);
  const games = (n: number) => (n === 1 ? C.gamesOne : fill(C.games, { n: fmtInt(n, locale) }));
  const P = (r: number) => pct(r, locale, 0);
  const keyName = (key: string | null) => (key ? (getCardByKey(baseKey(key))?.name ?? key) : null);
  const pub = publicSummary(publicRowsOf(own), order);

  // indirizzo di questa pagina con patch, mazzo e ancora
  const self = (q: { patch?: string; deck?: string | null; code?: string | null }, hash = "") => {
    const u = new URLSearchParams();
    const pp = q.patch ?? patch;
    if (pp !== (mine.at(-1) ?? latestPatch)) u.set("patch", pp);
    if (q.code) u.set("code", q.code);
    else if (q.deck) u.set("deck", q.deck);
    const s = u.toString();
    return `${href(locale, "/account/stats")}${s ? `?${s}` : ""}${hash}`;
  };

  const brief: ReactNode[] = [];
  if (summary.games) {
    brief.push(rich(M.results.brief, { patch: patchName, games: games(summary.games), wins: fmtInt(summary.wins, locale), wr: P(summary.wins / summary.games) }));
    if (sec && sec.games) brief.push(rich(M.results.briefAvg, { wr: P(sec.wins / sec.games) }));
    if (best) brief.push(rich(M.results.briefBest, { name: keyName(best.legendary) ?? "", wins: fmtInt(best.wins, locale), games: games(best.games) }));
    if (hardest) brief.push(rich(M.results.briefHard, { name: keyName(hardest.legendary) ?? "", wins: fmtInt(hardest.wins, locale), games: games(hardest.games) }));
  } else brief.push(fill(M.results.briefNone, { patch: patchName }));

  const index = [
    { id: "results", label: M.results.title },
    { id: "decks", label: M.decks.title },
    ...(summary.opponents.length ? [{ id: "opponents", label: M.opponents.title }] : []),
    ...(recent.length ? [{ id: "recent", label: M.recent.title }] : []),
    ...(flag.status === "ok" ? [{ id: "public", label: M.flex.title }] : []),
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <AccountTabs locale={locale} active="stats" />
      <h1 className="t-page">{M.h1}</h1>
      <p className="mt-4 max-w-2xl text-chalk-muted">{M.intro}</p>

      {/* ---------- la patch ---------- */}
      <nav aria-label={M.patch} className="mt-6 flex flex-wrap items-center gap-3">
        <span className="text-sm text-pale-muted">{M.patch}</span>
        <span className="acc-patches">
          {choices.map((p) => {
            const n = own.filter((m) => m.patch === p && (m.result === "W" || m.result === "L")).length;
            return (
              <Link key={p} href={self({ patch: p, deck: target?.key ?? null, code: pasted && pasted !== "invalid" ? (one(sp.code) ?? null) : null })} prefetch={false} scroll={false} className={`acc-patch${p === patch ? " is-on" : ""}`} aria-current={p === patch ? "true" : undefined}>
                <b>{patchLabel(p as PatchId, locale)}</b>
                <span>{n ? fill(M.patchMine, { n: fmtInt(n, locale) }) : M.patchNone}</span>
              </Link>
            );
          })}
        </span>
      </nav>

      <nav aria-label={d.community.account.profilePage.jump} className="acc-index">
        <span className="acc-index-label">{d.community.account.profilePage.jump}</span>
        {index.map((j) => (
          <a key={j.id} href={`#${j.id}`}>
            {j.label}
          </a>
        ))}
      </nav>

      {!sec ? <p className="acc-note mt-6">{M.noData}</p> : null}

      {/* ---------- 1. come vai ---------- */}
      <section id="results" className="mt-10 scroll-mt-32" aria-labelledby="results-title">
        <h2 id="results-title" className="t-section">
          {M.results.title}
        </h2>
        {own.length === 0 ? (
          <div className="card-night mt-4 p-5 sm:p-6">
            <p className="t-item">{M.empty.title}</p>
            <p className="mt-2 max-w-2xl text-pale">{M.empty.text}</p>
            <AccountSteps
              className="mt-4"
              steps={[
                {
                  text: M.empty.steps[0],
                  action: (
                    <Link href={trackerInstallHref(locale)} prefetch={false} className="btn btn-ink text-xs">
                      {accountLabels[locale].tracker.stepDownloadCta}
                    </Link>
                  ),
                },
                {
                  text: M.empty.steps[1],
                  action: (
                    <Link href={href(locale, "/account/tracker")} prefetch={false} className="btn btn-primary text-xs">
                      {M.empty.cta}
                    </Link>
                  ),
                },
                { text: M.empty.steps[2] },
              ]}
            />
            {linked ? <p className="sez-note mt-3">{S.empty}</p> : null}
            {rows.length ? <p className="mt-4 text-sm text-pale-muted">{M.empty.decksStill}</p> : null}
          </div>
        ) : (
          <>
            <ul className="sez-brief mt-3">
              {brief.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            {summary.games ? (
              <div className="acc-facts mt-5">
                <div className="acc-fact">
                  <span>{M.results.games}</span>
                  <b className="sez-num">{fmtInt(summary.games, locale)}</b>
                </div>
                <div className="acc-fact">
                  <span>{M.results.record}</span>
                  <b className="sez-num">
                    {fmtInt(summary.wins, locale)}–{fmtInt(summary.losses, locale)}
                  </b>
                </div>
                <div className="acc-fact">
                  <span>{M.results.winRate}</span>
                  <b className="sez-num">{P(summary.wins / summary.games)}</b>
                  {(() => {
                    const n = num(summary.wins, summary.games);
                    return (
                      <>
                        <small>{fill(C.range, { lo: P(n.lo), hi: P(n.hi) })}</small>
                        <WrBar n={n} locale={locale} className="mt-1" />
                      </>
                    );
                  })()}
                </div>
                <div className="acc-fact">
                  <span>{M.results.last}</span>
                  <b className="font-mono text-sm font-bold text-chalk">{summary.lastAt ? <TrackerTime iso={summary.lastAt} locale={locale} /> : "—"}</b>
                </div>
              </div>
            ) : null}
            <p className="sez-note mt-3">
              {all.games ? fill(M.results.allTime, { games: games(all.games), wr: P(all.wins / all.games) }) : null}
              {summary.unknown ? ` ${fill(M.results.unknown, { n: summary.unknown })}` : ""}
            </p>
          </>
        )}
      </section>

      {/* ---------- 2. i tuoi mazzi e la pagella ---------- */}
      <section id="decks" className="mt-12 scroll-mt-32" aria-labelledby="decks-title">
        <h2 id="decks-title" className="t-section">
          {M.decks.title}
        </h2>
        <ul className="sez-brief mt-3">
          <li>{M.decks.brief}</li>
          {sec ? <li>{fill(M.decks.briefData, { patch: patchName })}</li> : null}
        </ul>
        {rows.length ? (
          <DeckRows rows={rows} picked={target?.key ?? null} locale={locale} M={M} games={games} exactOf={exactOf} hrefOf={(r) => self({ deck: r.key }, "#report")} />
        ) : (
          <p className="acc-empty">
            <span>{M.decks.none}</span>
            <Link href={href(locale, "/deck-builder")} prefetch={false} className="btn btn-ink text-xs">
              {d.community.account.noDecksCta}
            </Link>
          </p>
        )}
        {skippedAll ? <p className="sez-note mt-2">{fill(M.decks.skipped, { n: skippedAll })}</p> : null}

        <form method="get" action={href(locale, "/account/stats")} className="mt-5 flex flex-wrap items-end gap-2">
          {patch !== (mine.at(-1) ?? latestPatch) ? <input type="hidden" name="patch" value={patch} /> : null}
          <label className="flex min-w-0 flex-1 basis-64 flex-col gap-1">
            <span className="text-sm font-semibold text-pale">{M.decks.paste.title}</span>
            <input
              name="code"
              type="text"
              inputMode="text"
              autoComplete="off"
              spellCheck={false}
              defaultValue={pasted ? (one(sp.code) ?? "") : ""}
              placeholder={M.decks.paste.placeholder}
              aria-label={M.decks.paste.label}
              className="w-full rounded-xl border-2 border-sky/40 bg-night px-3 py-2 font-mono text-sm text-chalk placeholder:text-pale-muted focus:border-mint focus:outline-none"
            />
          </label>
          <button type="submit" className="btn btn-ink text-xs">
            {M.decks.paste.submit}
          </button>
        </form>
        {pasted === "invalid" ? (
          <p className="mt-2 text-sm text-bad" role="alert">
            {M.decks.paste.invalid}
          </p>
        ) : null}

        <div id="report" className="scroll-mt-32">
          {target && links ? (
            <DeckReportView
              locale={locale}
              patchName={patchName}
              name={target.name}
              deck={target.shape}
              report={report}
              mine={target.mine}
              mineVs={target.key ? listOpponents(own, patch, target.key) : []}
              code={links.code}
              builder={links.builder}
              deckPage={target.slug ? href(locale, `/decks/community/${target.slug}`) : null}
              variantHref={variantHref}
              knownList={knownList}
            />
          ) : null}
        </div>
      </section>

      {/* ---------- 3. contro chi giochi ---------- */}
      {summary.opponents.length ? (
        <section id="opponents" className="mt-12 scroll-mt-32" aria-labelledby="opponents-title">
          <h2 id="opponents-title" className="t-section">
            {M.opponents.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-chalk-muted">{M.opponents.lead}</p>
          <ul className="mt-4 grid gap-2 md:grid-cols-2">
            {summary.opponents.map((o) => {
              const card = getCardByKey(baseKey(o.legendary));
              const n = num(o.wins, o.games);
              return (
                <li key={o.legendary} className="flex items-center gap-3 rounded-xl bg-night-2 px-3 py-2">
                  <Portrait art={card?.art} size={36} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display font-semibold text-chalk">{card ? <CardName name={card.name} legendary={card.legendary} legendaryLabel={d.common.legendary} /> : o.legendary}</span>
                    <WrBar n={n} locale={locale} className="mt-1" />
                  </span>
                  <span className="text-right text-sm text-pale">
                    <span className="sez-num">{P(n.r)}</span>
                    <small className="block text-pale-muted">
                      {o.wins}–{o.losses}
                    </small>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {/* ---------- 4. ultime partite ---------- */}
      {recent.length ? (
        <section id="recent" className="mt-12 scroll-mt-32" aria-labelledby="recent-title">
          <h2 id="recent-title" className="t-section">
            {M.recent.title}
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th scope="col" className="px-3 py-2 text-left text-xs text-chalk-muted">
                    {S.when}
                  </th>
                  <th scope="col" className="px-3 py-2 text-left text-xs text-chalk-muted">
                    {S.result}
                  </th>
                  <th scope="col" className="px-3 py-2 text-left text-xs text-chalk-muted">
                    {S.deck}
                  </th>
                  <th scope="col" className="px-3 py-2 text-left text-xs text-chalk-muted">
                    {S.opponent}
                  </th>
                  <th scope="col" className="px-3 py-2 text-right text-xs text-chalk-muted">
                    {S.rounds}
                  </th>
                </tr>
              </thead>
              <tbody>
                {recent.map((m) => (
                  <tr key={m.id}>
                    <td className="whitespace-nowrap border-t border-night-3 px-3 py-2 font-mono text-xs text-pale-muted">
                      <TrackerTime iso={m.ended_at ?? m.created_at} locale={locale} />
                      {m.patch && order.includes(m.patch) ? <span className="block">{fill(S.patch, { patch: patchLabel(m.patch as PatchId, locale) })}</span> : null}
                    </td>
                    <td className="border-t border-night-3 px-3 py-2">
                      <span
                        className={`inline-grid h-6 w-6 place-items-center rounded-md font-mono text-xs font-bold ${m.result === "W" ? "bg-good text-ink" : m.result === "L" ? "bg-bad text-ink" : "bg-night-3 text-pale"}`}
                        title={m.result === "W" ? S.winLong : m.result === "L" ? S.lossLong : undefined}
                      >
                        {m.result === "W" ? S.win : m.result === "L" ? S.loss : S.unknownResult}
                      </span>
                    </td>
                    <td className="border-t border-night-3 px-3 py-2 text-pale">{m.deck_name ?? keyName(m.deck_legendary) ?? S.unknownDeck}</td>
                    <td className="border-t border-night-3 px-3 py-2 text-pale">{keyName(m.opponent_legendary) ?? "—"}</td>
                    <td className="border-t border-night-3 px-3 py-2 text-right font-mono">{m.turns ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {/* ---------- 5. sulla pagina pubblica (solo dopo la migrazione del blocco NUMERI DEL TRACKER IN PUBBLICO) ---------- */}
      {flag.status === "ok" ? (
        <section id="public" className="mt-12 scroll-mt-32" aria-labelledby="public-title">
          <h2 id="public-title" className="t-section">
            {M.flex.title}
          </h2>
          <div className="card-night mt-4 p-5 sm:p-6">
            <p className="max-w-3xl text-pale">{M.flex.what}</p>
            <TrackerPublicToggle initial={flag.on} labels={M.flex} />
            <div className="mt-6">
              <p className="text-sm font-semibold text-pale">{M.flex.preview}</p>
              {pub.patches.length ? (
                <ul className="mt-2 grid gap-1 text-sm text-pale">
                  {pub.patches.slice(0, 3).map((pp) => (
                    <li key={pp.patch}>
                      <b className="text-chalk">{patchLabel(pp.patch as PatchId, locale)}</b> · {games(pp.games)} · {pp.wins}–{pp.games - pp.wins} · {P(pp.wins / pp.games)}
                      {pp.legendaries.filter((l) => l.legendary).length ? (
                        <span className="text-pale-muted">
                          {" "}
                          ·{" "}
                          {pp.legendaries
                            .filter((l) => l.legendary)
                            .slice(0, 4)
                            .map((l) => `${keyName(l.legendary)} ${P(l.wins / l.games)}`)
                            .join(", ")}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-pale-muted">{M.flex.previewEmpty}</p>
              )}
            </div>
            {username ? (
              <p className="mt-5">
                <Link href={href(locale, `/u/${username}`)} prefetch={false} className="link-mint font-bold">
                  {M.flex.viewPage}
                </Link>
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* ---------- 6. visite e copie dei mazzi e dei fumetti (fino al 29/11/2026 in /account) ---------- */}
      <Suspense fallback={null}>
        <DeckStatsPanel supabase={supabase} userId={user.id} decks={siteDecksAll.filter((x) => x.status !== "draft")} locale={locale} id="deck-stats" title={M.content.title} />
      </Suspense>
      <Suspense fallback={null}>
        <ComicStatsPanel locale={locale} supabase={supabase} userId={user.id} />
      </Suspense>
    </div>
  );
}

/** Le righe di «I tuoi mazzi»: le prime otto in vista, le altre in una tendina. */
function DeckRows({
  rows,
  picked,
  locale,
  M,
  games,
  exactOf,
  hrefOf,
}: {
  rows: MyDeck[];
  picked: string | null;
  locale: Locale;
  M: (typeof myStatsLabels)[Locale];
  games: (n: number) => string;
  exactOf: Map<string, { games: number; wins: number }>;
  hrefOf: (r: MyDeck) => string;
}) {
  const FIRST = 8;
  const P = (r: number) => pct(r, locale, 0);
  const row = (r: MyDeck) => {
    const leg = getCard(r.legendary);
    const all = exactOf.get(listKeyOf(r.legendary, r.cards));
    const on = r.key === picked;
    return (
      <li key={r.key}>
        <Link href={hrefOf(r)} prefetch={false} className={`acc-deck${on ? " is-on" : ""}`} aria-current={on ? "true" : undefined}>
          <Portrait art={leg?.art} size={40} />
          <span className="min-w-0">
            <span className="acc-deck-name truncate">{r.name || leg?.name || r.legendary}</span>
            <span className="acc-deck-meta">
              {r.sources.map((s) => (
                <span key={s} className={`acc-pill${s === "published" ? " is-published" : ""}`}>
                  {M.decks.sources[s]}
                </span>
              ))}
              {leg ? <span>★ {leg.name}</span> : null}
            </span>
          </span>
          <span className="acc-deck-num">
            <span className="block">{r.mine.games ? fill(M.decks.you, { wl: `${r.mine.wins}–${r.mine.losses}`, wr: P(r.mine.wins / r.mine.games) }) : M.decks.youNone}</span>
            <span className="block text-pale-muted">{all && all.games ? fill(M.decks.all, { wr: P(all.wins / all.games), games: games(all.games) }) : M.decks.allNone}</span>
          </span>
          <span className="acc-deck-go">{on ? M.decks.opened : M.decks.open}</span>
        </Link>
      </li>
    );
  };
  return (
    <>
      <ul className="acc-decks mt-4">{rows.slice(0, FIRST).map(row)}</ul>
      {rows.length > FIRST ? (
        <details className="mt-2" open={rows.slice(FIRST).some((r) => r.key === picked)}>
          <summary className="cursor-pointer text-sm font-bold text-mint">{fill(M.decks.more, { n: rows.length })}</summary>
          <ul className="acc-decks mt-2">{rows.slice(FIRST).map(row)}</ul>
        </details>
      ) : null}
    </>
  );
}
