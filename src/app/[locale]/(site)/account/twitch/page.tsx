import type { Metadata } from "next";
import Link from "@/components/IntentLink";
import { notFound, redirect } from "next/navigation";
import { href, siteUrl } from "@/lib/i18n";
import { cleanDescription, pageTitle, resolveLocale, type LocaleParams } from "@/lib/page";
import { currentUser } from "@/lib/supabase/server";
import { fillTracker, trackerLabels } from "@/lib/trackerLabels";
import { accountLabels } from "@/lib/accountLabels";
import { twitchSetupLabels } from "@/lib/twitchSetupLabels";
import { streamLabels } from "@/lib/streamLabels";
import { TWITCH_EXTENSION_URL } from "@/lib/forCreators";
import { analyticsAccess } from "@/lib/community/analyticsAccess";
import { readTrackerDevices, readTwitchLink } from "@/lib/community/trackerQueries";
import { createTwitchCode, unlinkTwitch } from "@/lib/community/trackerActions";
import { listUserDecks } from "@/lib/community/queries";
import { AccountTabs } from "@/components/account/AccountTabs";
import { AccountSteps } from "@/components/account/AccountSteps";
import { ConfirmButton } from "@/components/ConfirmButton";
import { TrackerCodeBox } from "@/components/tracker/TrackerCodeBox";
import { TrackerTime } from "@/components/tracker/TrackerTime";
import { AccountStreamGuide } from "@/components/stream/StreamTools";
import { newTabProps } from "@/components/SteamButton";

/*
  Twitch nell'area account (29/11/2026, rework della parte privata; Pierluigi il 06/11: "dobbiamo dividere bene istruzioni
  e codici per il tracker e le istruzioni per il layover di twitch"). Qui c'è solo quello che serve per la diretta:
  l'estensione "OriginsMeta Deck tracker" con il SUO codice (prima stava in /account/tracker, sotto il codice dell'app, e i
  due codici si confondevano), il comando !deck in chat e l'overlay del mazzo per OBS (prima in fondo a /account).
  L'estensione già pubblicata su Twitch porta ancora a /account/tracker: lì una riga in cima rimanda qui, e
  /account/tracker#twitch arriva qui da solo (TRACKER_MOVED di accountPages.ts). Pagina privata, dinamica, noindex.
*/
export const dynamic = "force-dynamic";

type Search = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const A = accountLabels[locale].twitch;
  return { title: { absolute: pageTitle(A.title) }, description: cleanDescription(A.metaDescription), robots: { index: false, follow: false } };
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function AccountTwitchPage({ params, searchParams }: { params: LocaleParams; searchParams: Search }) {
  const { locale, dict: d } = await resolveLocale(params);
  const sp = await searchParams;
  const A = accountLabels[locale].twitch;
  const L = trackerLabels[locale];
  const { supabase, user } = await currentUser();
  if (!supabase) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p className="card-night p-6 text-pale-muted">{d.community.account.disabled}</p>
      </div>
    );
  }
  if (!user) redirect(`${href(locale, "/login")}?next=${encodeURIComponent(href(locale, "/account/twitch"))}`);
  // come /account/tracker: con ANALYTICS_PUBLIC spento (prova del 10/10/2026) solo i ruoli ammessi
  if (!(await analyticsAccess())) notFound();

  const [{ data: profileRow }, twitch, devices, decks] = await Promise.all([
    supabase.from("profiles").select("username").eq("id", user.id).maybeSingle(),
    readTwitchLink(supabase),
    readTrackerDevices(supabase),
    listUserDecks(supabase, user.id),
  ]);
  const username = (profileRow as { username: string | null } | null)?.username ?? null;
  const trackerLinked = devices.status === "ok" && devices.data.length > 0;
  const privacyHref = `${href(locale, "/privacy")}#tracker`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <AccountTabs locale={locale} active="twitch" />
      <h1 className="t-page">{A.title}</h1>
      <p className="mt-4 max-w-2xl text-chalk-muted">{A.intro}</p>

      {twitch.status !== "missing" ? (
        <section id="extension" className="mt-10 scroll-mt-24" aria-labelledby="extension-title">
          <h2 id="extension-title" className="t-section">
            {A.extension}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-chalk-muted">{L.twitch.intro}</p>
          {!trackerLinked ? (
            <p className="acc-note mt-4">
              <span>{A.needsTracker}</span>
              <Link href={href(locale, "/account/tracker")} prefetch={false} className="btn btn-ink text-xs">
                {A.needsTrackerCta}
              </Link>
            </p>
          ) : null}

          {one(sp.done) === "twitch" ? <p className="mt-4 text-sm text-good">{L.twitch.done}</p> : null}
          {one(sp.error) === "twitch" ? <p className="mt-4 text-sm text-bad">{L.twitch.error}</p> : null}
          {twitch.status === "ok" && twitch.data ? (
            <div className="card-night mt-4 flex flex-wrap items-center justify-between gap-3 p-4">
              <p className="acc-status is-on text-sm">
                <span>
                  {fillTracker(L.twitch.linked, { id: twitch.data.channel_id })} <TrackerTime iso={twitch.data.linked_at} locale={locale} />
                </span>
              </p>
              <form action={unlinkTwitch}>
                <input type="hidden" name="locale" value={locale} />
                <ConfirmButton label={L.twitch.unlink} confirm={L.twitch.confirm} className="btn btn-ink text-xs" />
              </form>
            </div>
          ) : (
            <p className="acc-status mt-4 text-sm">{L.twitch.none}</p>
          )}

          <AccountSteps
            className="mt-5"
            steps={[
              {
                text: L.twitch.steps[0],
                action: (
                  <a href={TWITCH_EXTENSION_URL} {...newTabProps} className="btn btn-ink text-xs">
                    {twitchSetupLabels[locale].twitch.extLink}
                  </a>
                ),
              },
              { text: L.twitch.steps[1], wide: <TrackerCodeBox labels={L.twitch} locale={locale} create={createTwitchCode} bare /> },
              { text: L.twitch.steps[2] },
              { text: L.twitch.steps[3] },
            ]}
          />
          <p className="mt-4 max-w-2xl text-sm text-chalk-muted">
            {L.twitch.privacy}{" "}
            <Link href={privacyHref} prefetch={false} className="link-mint">
              {L.twitch.privacyLink}
            </Link>
            .
          </p>
          <p className="mt-3 text-sm">
            <Link href={`${href(locale, "/for-creators")}#twitch`} prefetch={false} className="link-mint font-bold">
              {A.guide}
            </Link>
          </p>
        </section>
      ) : null}

      {/* Comando !deck e overlay per OBS (pacchetto STREAM): fino al 29/11/2026 in fondo a /account, ancora #stream-tools */}
      {username ? (
        <AccountStreamGuide
          username={username}
          locale={locale}
          site={siteUrl}
          hasDecks={decks.some((deck) => deck.status === "published")}
          labels={streamLabels[locale].account}
          tools={streamLabels[locale].tools}
        />
      ) : null}
    </div>
  );
}
