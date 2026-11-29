"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "@/components/IntentLink";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import { supabaseEnabled, supabaseUrl } from "@/lib/supabase/env";
import { AnalyticsNavLink } from "./AnalyticsOnly";
import { ANALYTICS_PUBLIC, isShowcaseBadge } from "@/lib/community/badges";
// voce "Strumenti creator" per i ruoli con vetrina (12/11/2026): la pagina /for-creators e la misura del clic
import { FOR_CREATORS_PATH, forCreatorsTrack } from "@/lib/forCreators";
// foto profilo caricata dal sito prima di quella di Discord (pacchetto VETRINA, 27/09/2026)
import { PROFILE_UPDATED_EVENT, avatarSrc } from "@/lib/community/profileMedia";
import type { Profile } from "@/lib/community/types";
import { AutoCloseDetails } from "./AutoCloseDetails";
import { NavLink } from "./NavLink";
// casella messaggi (26/09/2026, pacchetto INBOX): busta con i non letti (27/09/2026) e voci del menu, caricati nel browser
import { InboxEnvelope, InboxMenuLinks, useInboxStatus } from "./inbox/InboxIndicator";

/** `creators`: la voce verso la pagina per i creator, che compare solo a chi ha un ruolo con vetrina (12/11/2026). */
export type AccountLabels = { login: string; account: string; stats: string; builder: string; creators: string; logout: string; player: string };

type Session = { id: string; email?: string } | null | undefined;

/**
 * Indirizzo del tasto "Accedi": la pagina di accesso con `next` = percorso e query correnti, così dopo l'accesso
 * si torna dove si era (rilievo UX-11 del 21/09/2026: la pagina di accesso lo prometteva, ma il tasto non lo
 * portava con sé). Su /login si resta sull'indirizzo attuale (che ha già il suo `next`), su /account il `next`
 * non serve: è già la destinazione predefinita.
 */
export function loginHref(locale: string, pathname: string | null, query: string): string {
  const base = `/${locale}/login`;
  if (!pathname) return base;
  const under = (p: string) => pathname === p || pathname.startsWith(`${p}/`);
  if (under(base)) return query ? `${base}?${query}` : base;
  if (under(`/${locale}/account`)) return base;
  const next = query ? `${pathname}?${query}` : pathname;
  return `${base}?next=${encodeURIComponent(next)}`;
}

/**
 * Stessa misura del tasto "Accedi": niente salto della riga quando la sessione arriva. Il padding generoso di
 * .btn-primary (che tiene il testo sul centro rosso-magenta del gradiente) si riduce solo dove la riga è piena:
 * sotto 640 px (logo + Accedi + Menu nei 328 px utili di un telefono da 360) e tra 1280 e 1535 px, dove compare
 * il menu completo con la ricerca (misurato: altrimenti la riga sfora di 41 px a 1280).
 */
const slot = "h-8 min-w-[5rem] sm:min-w-[6.125rem] xl:min-w-[5.25rem] 2xl:min-w-[6.125rem]";
const loginPad = "px-3 sm:px-[calc(1.45rem-2px)] xl:px-3.5 2xl:px-[calc(1.45rem-2px)]";

/**
 * Segnaposto neutro finché la sessione non è nota: a chi è già dentro non si mostra un lampo di "Accedi".
 * È solo grafico (aria-hidden); il contenitore dichiara aria-busy mentre lo stato di accesso si sta caricando.
 */
function SessionPlaceholder() {
  return (
    <span className="inline-flex" aria-busy="true">
      <span aria-hidden="true" className={`inline-block ${slot} animate-pulse rounded-full bg-felt-soft`} />
    </span>
  );
}

/** Tasto "Accedi" con il ritorno. useSearchParams sta qui dentro, sotto Suspense, per non toccare l'header statico. */
function LoginLink({ locale, label }: { locale: string; label: string }) {
  const pathname = usePathname();
  const search = useSearchParams();
  return (
    <Link href={loginHref(locale, pathname, search.toString())} className={`btn btn-primary ${slot} ${loginPad} py-0 text-xs`}>
      {label}
    </Link>
  );
}

/** Stato di accesso nell'header: tasto "Accedi" (azione primaria) oppure avatar con menu. Si idrata lato client, le pagine restano statiche. */
export function AccountMenu({ locale, labels }: { locale: string; labels: AccountLabels }) {
  const [user, setUser] = useState<Session>(supabaseEnabled ? undefined : null);
  const [profile, setProfile] = useState<Profile | null>(null);
  // finché il profilo non è arrivato il nome resta generico: prima si vedeva per un attimo la parte dell'email
  // prima della @ (e per sempre se la lettura del profilo falliva), da evitare anche per chi entra in diretta
  const [profileReady, setProfileReady] = useState(false);

  useEffect(() => {
    const sb = supabaseBrowser();
    if (!sb) return;
    let alive = true;
    const load = async () => {
      const {
        data: { session },
      } = await sb.auth.getSession();
      if (!alive) return;
      const u = session?.user;
      setUser(u ? { id: u.id, email: u.email } : null);
      if (u) {
        // `badge` (12/11/2026): il ruolo decide la voce "Strumenti creator" del menu. Sta nella stessa lettura del profilo
        // che il menu faceva già: nessuna richiesta in più, e l'header resta statico (il ruolo si sa solo nel browser).
        const { data, error } = await sb.from("profiles").select("username, display_name, avatar_url, badge").eq("id", u.id).maybeSingle();
        if (!alive) return;
        setProfile((data as Profile | null) ?? null);
        // con un errore di rete il profilo potrebbe esistere: niente ripiego sull'email, resta il nome generico
        setProfileReady(!error);
      } else setProfile(null);
    };
    load();
    const {
      data: { subscription },
    } = sb.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") setTimeout(load, 0);
    });
    // foto profilo cambiata da /account (pacchetto VETRINA): l'header sopravvive alla navigazione, si rilegge il profilo
    window.addEventListener(PROFILE_UPDATED_EVENT, load);
    return () => {
      alive = false;
      subscription.unsubscribe();
      window.removeEventListener(PROFILE_UPDATED_EVENT, load);
    };
  }, []);

  const inbox = useInboxStatus(user ? user.id : null);

  if (!supabaseEnabled) return null;
  if (user === undefined) return <SessionPlaceholder />;
  if (!user) {
    return (
      <Suspense fallback={<SessionPlaceholder />}>
        <LoginLink locale={locale} label={labels.login} />
      </Suspense>
    );
  }
  const name = profile?.display_name || profile?.username || (profileReady ? user.email?.split("@")[0] : "") || labels.player;
  return (
    // Busta dei messaggi subito a sinistra dell'avatar (27/09/2026, richiesta di Pierluigi), a ogni larghezza: sotto 640 px
    // la riga è logo, busta, avatar e Menu. Senza accesso non c'è (qui si arriva solo con una sessione).
    // min-w-0 qui, sul menu e nella riga dell'header: se lo spazio manca si tronca il nome, busta e avatar restano interi
    <span className="flex min-w-0 items-center gap-2 max-[359px]:gap-1">
      <InboxEnvelope locale={locale} status={inbox} />
      <AccountDetails locale={locale} labels={labels} user={user} profile={profile} profileReady={profileReady} name={name} inbox={inbox} />
    </span>
  );
}

/** Avatar (e nome, dove c'è spazio) con il menu dell'account. */
function AccountDetails({
  locale,
  labels,
  user,
  profile,
  profileReady,
  name,
  inbox,
}: {
  locale: string;
  labels: AccountLabels;
  user: { id: string; email?: string };
  profile: Profile | null;
  profileReady: boolean;
  name: string;
  inbox: ReturnType<typeof useInboxStatus>;
}) {
  return (
    <AutoCloseDetails
      className="relative min-w-0"
      // con il solo avatar (sotto 640 px e fra 1280 e 1535, dove il nome si nasconde) la pastiglia resta un cerchio
      summaryClassName="flex cursor-pointer list-none items-center gap-2 rounded-full border border-felt-line py-0.5 pl-0.5 pr-0.5 text-xs text-chalk hover:border-mint sm:pr-3 xl:pr-0.5 2xl:pr-3 [&::-webkit-details-marker]:hidden"
      summaryLabel={`${labels.account}: ${name}`}
      summary={
        <>
          <Avatar profile={profile} name={name} />
          {/* il nome si nasconde tra 1280 e 1535 px, dove la riga ospita anche il menu completo e la ricerca */}
          <span className="hidden max-w-[9rem] truncate font-display font-medium sm:inline xl:hidden 2xl:inline">{name}</span>
        </>
      }
    >
      {/* drop-fit (12/11/2026): mai più alto dello schermo, scorre dentro (telefono in orizzontale); vedi AutoCloseDetails */}
      <nav className="drop-fit absolute right-0 z-50 mt-2 w-56 rounded-xl border border-felt-line bg-felt-deep p-2 shadow-lift" aria-label={labels.account}>
        <p className="truncate px-3 py-1 font-mono text-[11px] text-chalk-muted">{profile?.username ? `@${profile.username}` : profileReady ? user.email : ""}</p>
        {/* exact: le pagine dell'area account hanno le loro voci e le loro schede (29/11/2026) */}
        <NavLink href={`/${locale}/account`} exact className="nav-link-block">
          {labels.account}
        </NavLink>
        {/* «I miei numeri» (29/11/2026): le proprie partite del Tracker e la pagella dei propri mazzi */}
        <NavLink href={`/${locale}/account/stats`} className="nav-link-block">
          {labels.stats}
        </NavLink>
        <InboxMenuLinks locale={locale} status={inbox} />
        <NavLink href={`/${locale}/deck-builder`} className="nav-link-block">
          {labels.builder}
        </NavLink>
        {/* La pagina per i creator (12/11/2026, riunione per l'Attrix Showmatch: "se taggati creator, dovrebbe apparire un
            tasto dedicato nell'interfaccia"): solo per chi ha un ruolo con vetrina (Creator, Autore, Pro, Staff), gli altri
            la trovano in /creators e nel footer. Il contenitore porta gli attributi della misura (for_creators_open). */}
        {isShowcaseBadge(profile?.badge) ? (
          <div {...forCreatorsTrack("account_menu")}>
            <NavLink href={`/${locale}${FOR_CREATORS_PATH}`} className="nav-link-block">
              {labels.creators}
            </NavLink>
          </div>
        ) : null}
        {/* OriginsMeta Tracker in prova (10/10/2026; nome del 12/10): la pagina dell'app con il download, solo per i ruoli ammessi */}
        {ANALYTICS_PUBLIC ? null : (
          <AnalyticsNavLink locale={locale} page="app" label="OriginsMeta Tracker" className="nav-link-block" />
        )}
        <SignOutButton locale={locale} label={labels.logout} className="nav-link nav-link-block text-chalk-muted hover:text-pink" />
      </nav>
    </AutoCloseDetails>
  );
}

export function Avatar({ profile, name, size = 28 }: { profile: Profile | null | undefined; name: string; size?: number }) {
  const initial = name.trim().charAt(0).toUpperCase() || "?";
  // prima la foto caricata dal sito (`avatar_path`, quando la lettura la porta), poi `avatar_url`, che il database tiene
  // comunque allineata alla foto caricata (trigger guard_profile_vetrina): pacchetto VETRINA, 27/09/2026
  const src = avatarSrc(profile, supabaseUrl);
  // una foto che non si carica (file appena sostituito mentre una pagina ISR punta ancora al vecchio, indirizzo rotto):
  // l'iniziale al posto dell'immagine rotta. Anche se l'errore arriva prima dell'idratazione (controllo nel ref).
  const [broken, setBroken] = useState<string | null>(null);
  // la lettera cresce con il cerchio (sulla vetrina è da 112 px), mai sotto gli 11 px dell'header
  const letter = { width: size, height: size, fontSize: Math.max(11, Math.round(size * 0.42)) };
  return src && broken !== src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      className="shrink-0 rounded-full bg-felt-soft object-cover"
      style={{ width: size, height: size }}
      referrerPolicy="no-referrer"
      onError={() => setBroken(src)}
      ref={(el) => {
        if (el && el.complete && el.naturalWidth === 0) setBroken(src);
      }}
    />
  ) : (
    <span className="flex shrink-0 items-center justify-center rounded-full bg-mint font-display font-bold text-ink" style={letter} aria-hidden="true">
      {initial}
    </span>
  );
}

export function SignOutButton({ locale, label, className = "btn btn-ghost text-xs" }: { locale: string; label: string; className?: string }) {
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const signOut = async () => {
    const sb = supabaseBrowser();
    if (!sb) return;
    setBusy(true);
    await sb.auth.signOut();
    router.push(`/${locale}`);
    router.refresh();
  };
  return (
    <button type="button" onClick={signOut} disabled={busy} aria-busy={busy} className={className}>
      {label}
    </button>
  );
}
