import Link from "@/components/IntentLink";
import { getDictionary, href, type Locale } from "@/lib/i18n";
import { accountLabels } from "@/lib/accountLabels";
import { ACCOUNT_TABS, type AccountTab } from "@/lib/accountPages";
import { AccountHashScroll } from "./AccountHashScroll";
import "./account.css";

/**
 * Le schede dell'area account (29/11/2026, rework della parte privata; l'idea viene dal branch delle schede del 06/11,
 * mai unito): una barra sola, uguale in cima a /account, /account/stats, /account/profile, /account/messages,
 * /account/tracker e /account/twitch, al posto dei link "← Il mio profilo". Sul telefono tre per riga, tutte in vista
 * senza scorrere di lato; da 768 px una riga. Componente server senza letture: la pagina resta com'è.
 */
export function AccountTabs({ locale, active }: { locale: Locale; active: AccountTab }) {
  const L = accountLabels[locale].tabs;
  const label: Record<AccountTab, string> = {
    profile: getDictionary(locale).nav.account,
    stats: L.stats,
    public: L.public,
    messages: L.messages,
    tracker: L.tracker,
    twitch: L.twitch,
  };
  return (
    <nav aria-label={L.aria} className="acc-tabs">
      <AccountHashScroll />
      {ACCOUNT_TABS.map((t) => (
        <Link
          key={t.id}
          href={href(locale, t.path)}
          prefetch={false}
          aria-current={active === t.id ? "page" : undefined}
          className={`acc-tab${active === t.id ? " is-on" : ""}`}
        >
          {label[t.id]}
        </Link>
      ))}
    </nav>
  );
}
