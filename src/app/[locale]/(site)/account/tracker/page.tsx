import type { Metadata } from "next";
import Link from "@/components/IntentLink";
import { notFound, redirect } from "next/navigation";
import { href } from "@/lib/i18n";
import { cleanDescription, pageTitle, resolveLocale, type LocaleParams } from "@/lib/page";
import { currentUser } from "@/lib/supabase/server";
import { fillTracker, trackerLabels } from "@/lib/trackerLabels";
import { trackerInstallHref } from "@/lib/analyticsLabels";
import { accountLabels } from "@/lib/accountLabels";
import { TRACKER_MOVED, movesIn } from "@/lib/accountPages";
import { analyticsAccess } from "@/lib/community/analyticsAccess";
import { readOwnMatches, readTrackerDevices } from "@/lib/community/trackerQueries";
import { forgetTrackerMatches, revokeTrackerDevice } from "@/lib/community/trackerActions";
import { ConfirmButton } from "@/components/ConfirmButton";
import { TrackerCodeBox } from "@/components/tracker/TrackerCodeBox";
import { TrackerTime } from "@/components/tracker/TrackerTime";
import { AccountTabs } from "@/components/account/AccountTabs";
import { AccountSteps } from "@/components/account/AccountSteps";
import { AccountHashRedirect } from "@/components/AccountHashRedirect";
import { rich } from "@/components/analytics/sections/parts";

/**
 * OriginsMeta Tracker sul sito (tracker/overlay, Fase 3, 30/09/2026; docs/tracker.md): pagina privata, dinamica,
 * noindex, fuori da sitemap e hreflang. Dal 29/11/2026 (rework della parte privata) solo l'app: i passi per collegarla
 * con il codice dentro il passo giusto, i PC collegati (scollega) e la cancellazione delle partite. Le partite e le loro
 * statistiche stanno in «I miei numeri» (/account/stats), l'estensione Twitch nella sua pagina (/account/twitch): la
 * riga in cima lo dice, perché l'estensione già pubblicata su Twitch porta ancora qui, e le vecchie ancore #twitch e
 * #stats portano alle pagine nuove. Regole del tracker: niente bot o persone, niente rank dell'avversario.
 */
export const dynamic = "force-dynamic";

type Search = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const L = trackerLabels[locale].meta;
  return { title: { absolute: pageTitle(L.title) }, description: cleanDescription(L.description), robots: { index: false, follow: false } };
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function TrackerAccountPage({ params, searchParams }: { params: LocaleParams; searchParams: Search }) {
  const { locale } = await resolveLocale(params);
  const sp = await searchParams;
  const L = trackerLabels[locale];
  const A = accountLabels[locale].tracker;
  const { supabase, user } = await currentUser();
  if (!supabase) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p className="card-night p-6 text-pale-muted">{L.unavailable}</p>
      </div>
    );
  }
  if (!user) redirect(`${href(locale, "/login")}?next=${encodeURIComponent(href(locale, "/account/tracker"))}`);
  // in prova dal 10/10/2026 (ANALYTICS_PUBLIC spento): solo Creator, Autore, Pro, Staff e admin, gli altri ricevono un 404
  if (!(await analyticsAccess())) notFound();

  const [devices, matches] = await Promise.all([readTrackerDevices(supabase), readOwnMatches(supabase, user.id)]);
  const unavailable = devices.status !== "ok" || matches.status !== "ok";
  const list = devices.status === "ok" ? devices.data : [];
  const hasMatches = matches.status === "ok" && matches.data.length > 0;
  const lastSeen = list.map((dev) => dev.last_seen_at).filter((t): t is string => Boolean(t)).sort().at(-1) ?? null;
  const forgot = Number(one(sp.forgot));
  const privacyHref = `${href(locale, "/privacy")}#tracker`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <AccountTabs locale={locale} active="tracker" />
      <AccountHashRedirect moves={movesIn(locale, TRACKER_MOVED)} />
      <h1 className="t-page">{L.h1}</h1>
      <p className="mt-4 max-w-2xl text-chalk-muted">{A.intro}</p>

      {/* l'estensione già su Twitch porta ancora qui: il codice per Twitch ora sta nella sua scheda */}
      <p className="acc-note mt-6">
        <span>{A.twitchMoved}</span>
        <Link href={href(locale, "/account/twitch")} prefetch={false} className="btn btn-ink text-xs">
          {A.twitchMovedCta}
        </Link>
      </p>

      {unavailable ? (
        <p className="card-night mt-8 p-6 text-pale-muted">{L.unavailable}</p>
      ) : (
        <>
          <section id="link" className="mt-10 scroll-mt-24" aria-labelledby="link-title">
            <h2 id="link-title" className="t-section">
              {L.link.title}
            </h2>
            <p className={`acc-status mt-3${list.length ? " is-on" : ""}`}>
              {!list.length ? (
                A.statusOff
              ) : !lastSeen ? (
                A.statusNever
              ) : (
                <span>{rich(list.length === 1 ? A.statusOnOne : A.statusOn, { n: list.length, time: <TrackerTime iso={lastSeen} locale={locale} /> })}</span>
              )}
            </p>
            <AccountSteps
              className="mt-5"
              steps={[
                {
                  text: A.stepDownload,
                  action: (
                    <Link href={trackerInstallHref(locale)} prefetch={false} className="btn btn-ink text-xs">
                      {A.stepDownloadCta}
                    </Link>
                  ),
                },
                { text: L.link.steps[0], wide: <TrackerCodeBox labels={L.link} locale={locale} bare /> },
                { text: L.link.steps[1] },
                { text: L.link.steps[2] },
              ]}
            />
            <p className="mt-4 max-w-2xl text-sm text-chalk-muted">
              {L.link.consent}{" "}
              <Link href={privacyHref} prefetch={false} className="link-mint">
                {L.link.consentLink}
              </Link>
              .
            </p>
          </section>

          {/* le partite e la pagella dei mazzi: da qui a «I miei numeri» */}
          <p className="acc-note mt-8">
            <span>{A.statsMoved}</span>
            <Link href={href(locale, "/account/stats")} prefetch={false} className="btn btn-primary text-xs">
              {A.statsMovedCta}
            </Link>
          </p>

          <section id="devices" className="mt-12 scroll-mt-24" aria-labelledby="devices-title">
            <h2 id="devices-title" className="t-section">
              {L.devices.title}
            </h2>
            {one(sp.done) === "revoke" ? <p className="mt-3 text-sm text-good">{L.devices.done}</p> : null}
            {one(sp.error) === "revoke" ? <p className="mt-3 text-sm text-bad">{L.devices.error}</p> : null}
            {list.length ? (
              <ul className="mt-4 grid grid-cols-1 gap-3">
                {list.map((dev) => (
                  <li key={dev.id} className="card-night flex flex-wrap items-center justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <p className="break-words font-semibold text-pale">{dev.name}</p>
                      <p className="font-mono text-xs text-pale-muted">
                        {L.devices.linked} <TrackerTime iso={dev.created_at} locale={locale} /> ·{" "}
                        {dev.last_seen_at ? (
                          <>
                            {L.devices.lastSync} <TrackerTime iso={dev.last_seen_at} locale={locale} />
                          </>
                        ) : (
                          L.devices.never
                        )}
                      </p>
                    </div>
                    <form action={revokeTrackerDevice}>
                      <input type="hidden" name="id" value={dev.id} />
                      <input type="hidden" name="locale" value={locale} />
                      <ConfirmButton label={L.devices.unlink} confirm={L.devices.confirm} className="btn btn-ink text-xs" />
                    </form>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="acc-empty">{L.devices.empty}</p>
            )}
          </section>

          <section id="data" className="mt-12 scroll-mt-24" aria-labelledby="data-title">
            <h2 id="data-title" className="t-section">
              {L.data.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-chalk-muted">{L.data.body}</p>
            {Number.isInteger(forgot) && forgot >= 0 && one(sp.forgot) !== undefined ? <p className="mt-3 text-sm text-good">{fillTracker(L.data.done, { n: forgot })}</p> : null}
            {one(sp.error) === "forget" ? <p className="mt-3 text-sm text-bad">{L.data.error}</p> : null}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {hasMatches ? (
                <form action={forgetTrackerMatches}>
                  <input type="hidden" name="locale" value={locale} />
                  <ConfirmButton label={L.data.forget} confirm={L.data.confirm} className="btn btn-danger text-xs" />
                </form>
              ) : null}
              <Link href={privacyHref} prefetch={false} className="link-mint text-sm">
                {L.data.privacy}
              </Link>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
