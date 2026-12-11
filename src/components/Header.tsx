import { href, type Dictionary, type Locale } from "@/lib/i18n";
import { SiteSwitcher } from "./SiteSwitcher";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { LockMark } from "./LockMark";
import { MARKET_PUBLIC } from "@/lib/community/badges";
import { MARKET_MEMBERS_ONLY } from "@/lib/membersOnly";
import { AccountMenu } from "./AccountMenu";
import { AutoCloseDetails } from "./AutoCloseDetails";
import { NavLink } from "./NavLink";
import { DiscordButton, DiscordIconLink } from "./DiscordButton";
import { PayPalButton } from "./PayPalButton";
import { ORIGINSMETA_DISCORD } from "@/lib/discord";
import { ANALYTICS_PUBLIC } from "@/lib/community/badges";
import { THEORY_DECKS_PATH, THEORY_PATH } from "@/lib/theoryCraftPaths";
import { forCreatorsLabels } from "@/lib/forCreatorsLabels";
import { SHOP_HOME_URL } from "@/lib/shopSlide";

/**
 * `mobile`: le voci del sottomenu che vanno anche nella tendina del telefono e nel footer (oltre a quella principale).
 * (Fino al 12/10/2026 c'era anche `testOnly`, la voce "Win rate" in prova mostrata solo ai ruoli ammessi: le statistiche
 * ora sono la voce "Analytics", che con OriginsMeta Tracker chiuso non c'è; i ruoli in prova arrivano all'app dal menu
 * dell'account, `AnalyticsNavLink`.)
 */
type NavSub = { label: string; path: string; mobile?: boolean; locked?: boolean; external?: string };
type NavItem = { label: string; path: string; locked?: boolean; external?: string; sub?: NavSub[] };

/**
 * Dove porta una voce: `external` per un altro sito (01/12/2026: la voce Market porta a OmniMeta Shop), altrimenti la
 * pagina del sito nella lingua. Per le voci esterne `path` è solo la chiave della voce, non un indirizzo.
 */
export function navHref(locale: Locale, it: { path: string; external?: string }): string {
  return it.external ?? href(locale, it.path);
}

/**
 * Lingue in cui il Deck builder, con il Draft, sta nel sottomenu Mazzi invece che fra le voci principali (28/10/2026,
 * Pierluigi: "in russo le icone menu si sovrappongono, se le voci son troppe accorpa con dei sotto menu", poi "accorpa
 * solo in russo"): in russo le voci erano larghe 860 px (italiano 702) e da 1536 px, con il tasto PayPal intero, la riga
 * sforava di 118 px; con l'accesso fatto busta e avatar finivano sopra il selettore lingua. Accorpate sono 693 px.
 */
const BUILDER_IN_DECKS: readonly Locale[] = ["ru"];

export function navItems(dict: Dictionary, locale: Locale): NavItem[] {
  const t = dict.tier;
  const builderInDecks = BUILDER_IN_DECKS.includes(locale);
  // le voci accanto al Deck builder, anche nella tendina del telefono e nel footer: il Draft (02/10/2026) e il Theory craft
  // con l'elenco dei suoi mazzi (29/10/2026, Pierluigi: "sotto deck builder la nuova sezione Theory craft")
  const builderTools = [
    { label: dict.nav.draft, path: "/draft", mobile: true },
    { label: dict.nav.theoryCraft, path: THEORY_PATH, mobile: true },
    { label: dict.nav.theoryDecks, path: THEORY_DECKS_PATH, mobile: true },
  ];
  return [
    {
      label: dict.nav.news,
      path: "/news",
      // sottomenu (04/10/2026, Pierluigi): l'elenco dei fumetti dei creator, anche nella tendina del telefono e nel footer
      sub: [
        { label: dict.nav.news, path: "/news" },
        { label: dict.nav.comics, path: "/news/comics", mobile: true },
      ],
    },
    {
      label: dict.nav.tierList,
      path: "/tier-list",
      // sottomenu del menu desktop (01/10/2026, Pierluigi): le tier list, come le schede di TierListHeader; la voce
      // "Win rate" (30/09–11/10/2026) non c'è più: le statistiche stanno sotto Analytics (12/10/2026)
      sub: [
        { label: t.sourceOfficial, path: "/tier-list" },
        { label: t.sourceCommunity, path: "/tier-list/community" },
        // voti alle carte da 1 a 10 (06/10/2026): la tier list costruita dai voti degli iscritti
        { label: t.sourceVotes, path: "/tier-list/votes" },
        { label: t.sourcePlayed, path: "/tier-list/most-played" },
      ],
    },
    {
      // etichetta propria (`nav.guidesMenu`, 12/10/2026): la voce contiene Guide, Carte e Luoghi e Pierluigi vuole trovarle
      // un nome migliore ("troviamo un nome migliore"); per rinominarla bastano le quattro stringhe dei dizionari
      label: dict.nav.guidesMenu,
      path: "/guides",
      // sottomenu (11/10/2026, Pierluigi: "mettilo come sotto menu di guide"): i Luoghi, che prima stavano solo nel tasto
      // di /cards e nella colonna "Esplora" del footer; dal 12/10/2026 anche le Carte, che erano una voce del menu
      // (Pierluigi: "menu in alto metti carte sotto guide"); anche nella tendina del telefono e fra i link del footer
      sub: [
        { label: dict.nav.guides, path: "/guides" },
        { label: dict.nav.cards, path: "/cards", mobile: true },
        { label: dict.nav.locations, path: "/locations", mobile: true },
        // le FAQ (18/10/2026, Pierluigi: "metti FAQ sotto database"): prima erano una voce del menu principale
        { label: dict.nav.faq, path: "/faq", mobile: true },
      ],
    },
    // Analytics nel menu (12/10/2026, Pierluigi: "Tracker mettiamo sul menu la pagina", poi "non si chiama più win rate ma
    // si chiama analytics" e "l'app si chiama OriginsMeta Tracker"): le statistiche (/analytics) con la pagina dell'app
    // (/tracker) nel sottomenu, anche nella tendina del telefono e nel footer; nel posto lasciato libero dalle Carte,
    // solo con ANALYTICS_PUBLIC acceso
    ...(ANALYTICS_PUBLIC
      ? [
          {
            label: dict.nav.analytics,
            path: "/analytics",
            sub: [
              { label: dict.nav.analytics, path: "/analytics" },
              { label: dict.nav.tracker, path: "/tracker", mobile: true },
              // la voce "Crimson Cup" (20/10–11/12/2026) non c'è più: torneo concluso, pagina in archivio (Pierluigi,
              // 11/12/2026: "archivia dall analytics le sezioni dedicate alla crimsoncup"); ci porta la scheda dell'evento
              // fra i passati di /tournaments
            ],
          },
        ]
      : []),
    {
      label: dict.nav.decks,
      path: "/decks",
      // sottomenu (04/10/2026, Pierluigi: "avremo mazzi singoli e mazzi tornei sotto il menu mazzi"): i mazzi singoli della
      // community e i Mazzi torneo, tre mazzi Conquest pubblicati insieme con una guida; in russo anche Deck builder e
      // Draft (BUILDER_IN_DECKS), che nella tendina del telefono e nel footer restano tutte e due
      sub: [
        { label: dict.nav.decksSingle, path: "/decks" },
        { label: dict.nav.decksTournament, path: "/decks/tournament", mobile: true },
        ...(builderInDecks ? [{ label: dict.nav.builder, path: "/deck-builder", mobile: true }, ...builderTools] : []),
      ],
    },
    ...(builderInDecks
      ? []
      : [
          {
            label: dict.nav.builder,
            path: "/deck-builder",
            // sottomenu del menu desktop (02/10/2026): il draft contro il Cervello sta accanto al deck builder, poi il
            // Theory craft con i suoi mazzi (29/10/2026)
            sub: [{ label: dict.nav.builder, path: "/deck-builder" }, ...builderTools],
          },
        ]),
    { label: dict.nav.events, path: "/tournaments" },
    // il tracker dei prezzi del Mercato di Steam fra le voci principali, al posto delle FAQ (18/10/2026, Pierluigi: "sposta
    // mercato e il suo lucchetto nel main menu, voglio che gli utenti vedano"; il 18/10 era stato per poche ore nel
    // sottomenu Database): con il lucchetto finché è in prova riservata (MARKET_PUBLIC spento: "solo io e Davdas")
    // senza lucchetto dal 03/11/2026: aperto agli iscritti (src/lib/membersOnly.ts), chi non lo è trova l'invito a registrarsi
    // Market porta a OmniMeta Shop e il tracker dei prezzi sta nel sottomenu (01/12/2026, Pierluigi: "rimuovere dalla
    // tendina il market che verrà collegato solo ad originsmeta attraverso la voce del menu Market, il tool vivrà nella voce
    // market tracker nel sotto menu di market"): lo shop non è più nella tendina dei siti del logo. La voce principale si
    // accende sulle pagine del tracker (`also` dalle voci del sottomenu); il lucchetto sta sul tracker
    {
      label: dict.nav.market,
      path: "/shop",
      external: SHOP_HOME_URL,
      sub: [
        { label: "OmniMeta Shop", path: "/shop", external: SHOP_HOME_URL },
        { label: dict.nav.marketTracker, path: "/market", mobile: true, locked: !MARKET_PUBLIC && !MARKET_MEMBERS_ONLY },
      ],
    },
  ];
}

/**
 * Header fisso. Sotto 640 px la riga deve stare nei 343 px di un telefono da 375: logo alla misura base del
 * Wordmark (1.15 rem, come in produzione), Accedi (con l'accesso fatto: busta dei messaggi e avatar, dal 27/09/2026) e
 * Menu, selettore lingua dentro il menu a tendina (torna nella riga da `sm`),
 * menu che si chiude da solo al cambio pagina (AutoCloseDetails: l'header sopravvive alla navigazione lato client).
 * L'header resta un server component statico: solo le voci di menu (NavLink) e lo stato di accesso (AccountMenu)
 * leggono il percorso nel browser, per segnare la pagina corrente e portare "Accedi" con il ritorno.
 */
export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = navItems(dict, locale);
  return (
    // Fondo dello stesso colore della pagina (23/09/2026): con `felt-deep` la barra fissa era una fascia più scura
    // in cima, che non combaciava con lo sfondo sotto (riunione: "sfondo header e sfondo sotto non sincronizzati").
    // has-[details[open]] (12/11/2026): con una tendina aperta (Menu, account, lingua) l'header sale sopra quello che sta
    // fisso in basso (tasto dei feedback, che ha il suo stesso z-40 e viene dopo nel documento, banner dei cookie, invito
    // dopo la copia): ora che la tendina arriva fino in fondo allo schermo, quei riquadri ne coprirebbero le ultime voci.
    // A tendina chiusa l'ordine è quello di sempre.
    <header className="sticky top-0 z-40 border-b border-felt-line/70 bg-felt has-[details[open]]:z-[60]">
      {/* da 1280 px la riga ospita menu completo, Discord, Accedi, lingua e "Dona ora": spazi più stretti, anche sopra i
          1536 px (il contenitore resta di 1280); sotto i 360 px (telefoni da 320) margini, spazi e tasto Menu più stretti,
          altrimenti la riga sbordava di 18 px. La ricerca delle carte, che stava qui dal 15/09/2026 (fra 768 e 1279 px da
          160 px, oltre da 112), è stata tolta il 07/10/2026 per fare posto al tasto PayPal: si cerca da /cards. */}
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 max-[359px]:gap-1 max-[359px]:px-3 sm:gap-3 sm:px-6 xl:gap-2">
        {/* il logo è la tendina dei siti del gruppo (01/12/2026): OriginsMeta e OmniMeta Shop, src/lib/siteSwitcher.ts */}
        <SiteSwitcher locale={locale} siteName={dict.meta.siteName} />
        {/* voce della pagina corrente: aria-current="page"; aspetto (riposo, passaggio, attiva) tutto in .nav-link */}
        <nav className="ml-1 hidden shrink-0 items-center gap-0.5 xl:flex" aria-label={dict.nav.mainNav}>
          {items.map((it) =>
            it.sub ? (
              // sottomenu al passaggio del mouse e col fuoco da tastiera, solo CSS (.nav-drop): l'header resta statico
              <div key={it.path} className="nav-drop">
                {/* la voce si accende anche nelle pagine del sottomenu (12/10/2026: /cards e /cards/<slug> accendono la voce
                    delle guide, dove ora stanno le Carte) */}
                <NavLink href={navHref(locale, it)} also={it.sub.map((s) => navHref(locale, s))}>
                  {it.label}
                </NavLink>
                <div className="nav-drop-panel">
                  <div className="nav-drop-box" role="group" aria-label={it.label}>
                    {it.sub.map((s) => (
                      // esatta solo la voce uguale a quella principale (/tier-list, /decks…): /cards/<slug> accende "Carte"
                      <NavLink key={s.path} href={navHref(locale, s)} exact={s.path === it.path} className="nav-link-block">
                        {s.label}
                        {s.locked ? <LockMark label={dict.nav.locked} /> : null}
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink key={it.path} href={navHref(locale, it)}>
                {it.label}
                {it.locked ? <LockMark label={dict.nav.locked} /> : null}
              </NavLink>
            ),
          )}
        </nav>
        {/* La ricerca delle carte non sta più nell'header dal 07/10/2026 (Pierluigi: "il tasto paypal ci manda in conflitto
            quindi recuperiamo spazio rimuovendo la searchbar che oggi la ritengo abbastanza inutile"): si cerca da /cards.
            min-w-0 (27/09/2026, busta dei messaggi accanto all'avatar): quando la riga è piena si accorcia il nome
            dell'account, che si tronca, invece di far sforare la riga */}
        <div className="ml-auto flex min-w-0 items-center gap-2">
          {/* Loghino del NOSTRO Discord (Pierluigi, 24/09/2026); sotto 640 px la riga è piena e il tasto sta nel menu */}
          <DiscordIconLink href={ORIGINSMETA_DISCORD} label={dict.nav.discord} className="max-sm:!hidden" />
          <AccountMenu
            locale={locale}
            labels={{
              login: dict.nav.login,
              account: dict.nav.account,
              builder: dict.nav.builder,
              // la voce verso /for-creators, che il menu mostra solo a chi ha un ruolo con vetrina (12/11/2026)
              creators: forCreatorsLabels[locale].entry.menu,
              logout: dict.nav.logout,
              player: dict.nav.playerFallback,
            }}
          />
          <LocaleSwitcher locale={locale} label={dict.nav.language} className="hidden sm:block" />
          {/* "Dona ora" verso PayPal (Pierluigi, 06/10/2026: "in alto sul menu dopo i selettori"); sotto 640 px sta nel menu.
              Da 640 a 1535 px la riga è piena e il tasto si accorcia per fasce (vedi PayPalButton.tsx): solo il testo,
              testo e marchio, e fra 1280 e 1535 px il tondo col monogramma, come il loghino Discord. */}
          <PayPalButton label={dict.nav.donateAria} placement="header" size="sm" className="hidden shrink-0 sm:inline-flex">
            {dict.nav.donate}
          </PayPalButton>
        </div>
        <AutoCloseDetails
          className="relative xl:hidden"
          summaryClassName="btn btn-ghost cursor-pointer list-none px-3 py-1.5 text-xs max-[359px]:px-2 [&::-webkit-details-marker]:hidden"
          summaryLabel={dict.nav.menu}
          summary={dict.nav.menu}
        >
          {/* drop-fit (12/11/2026): la tendina non esce dallo schermo e scorre dentro; prima, sui telefoni, le ultime voci
              (lingua, Discord, "Dona ora") non si raggiungevano. Vedi AutoCloseDetails e .drop-fit in globals.css.
              Sotto i 640 px è larga 304 px invece di 240: la fila delle otto lingue su una riga ne chiede 252 più i margini
              (294 in tutto). Dal cinese (04/11/2026) non ci stava più: "ZH-CN" si spezzava su due righe e la fila sporgeva
              dal pannello di 16 px, fino al bordo dello schermo, allargando la pagina di 3. Da 640 px la fila non c'è (il
              selettore sta nell'header) e la tendina resta di 240. Mai più larga dello schermo (a 320 px è di 296). */}
          <nav className="drop-fit absolute right-0 mt-2 w-76 max-w-[calc(100vw-1.5rem)] rounded-xl border border-felt-line bg-felt-deep p-2 shadow-lift sm:w-60" aria-label={dict.nav.menu}>
            {/* nella tendina la pagina corrente ha la barra verticale di .nav-link-block */}
            {items.flatMap((it) => [
              <NavLink key={it.path} href={navHref(locale, it)} className="nav-link-block">
                {it.label}
                {it.locked ? <LockMark label={dict.nav.locked} /> : null}
              </NavLink>,
              ...(it.sub ?? [])
                .filter((s) => s.mobile)
                .map((s) => (
                  <NavLink key={s.path} href={navHref(locale, s)} className="nav-link-block pl-6">
                    {s.label}
                    {s.locked ? <LockMark label={dict.nav.locked} /> : null}
                  </NavLink>
                )),
            ])}
            <NavLink href={href(locale, "/about")} className="nav-link-block">
              {dict.nav.about}
            </NavLink>
            {/* sotto 640 px il selettore lingua e il Discord stanno qui: nella riga dell'header non c'è spazio */}
            {/* con sette lingue (dal 20/10/2026) le pastiglie vanno a capo sotto l'etichetta quando non ci stanno accanto */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-felt-line px-3 pt-3 sm:hidden">
              <span className="text-xs text-chalk-muted">{dict.nav.language}</span>
              <LocaleSwitcher locale={locale} label={dict.nav.language} variant="pills" />
            </div>
            <div className="mt-3 flex flex-col gap-2 px-3 pb-1 sm:hidden">
              <DiscordButton href={ORIGINSMETA_DISCORD} size="sm" className="w-full justify-center">
                {dict.nav.discordJoin}
              </DiscordButton>
              <PayPalButton label={dict.nav.donateAria} placement="menu" size="sm" className="w-full justify-center">
                {dict.nav.donate}
              </PayPalButton>
            </div>
          </nav>
        </AutoCloseDetails>
      </div>
    </header>
  );
}
