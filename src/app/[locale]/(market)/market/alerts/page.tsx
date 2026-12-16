import type { Metadata } from "next";
import { Suspense } from "react";
import { href } from "@/lib/i18n";
import { pageMeta, resolveLocale, type LocaleParams } from "@/lib/page";
import { dropHreflang } from "@/lib/community/deckQuality";
import { marketAlertLabels } from "@/lib/marketAlertLabels";
import { AlertsApp } from "@/components/market/AlertsApp";

/*
  "I miei avvisi" del Mercato (09/12/2026, fase 3; Pierluigi: accesso di OriginsMeta solo per creare gli avvisi,
  notifiche nel sito e push del browser). La pagina è un guscio statico: elenco, modulo e notifiche push sono nel
  componente client AlertsApp, che parla con /api/market/alerts e /api/market/push-subscriptions con la sessione del
  sito (chi non ha fatto l'accesso vede l'invito ad accedere). Personale: noindex, fuori da hreflang e sitemap.
*/

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const m = marketAlertLabels[locale].meta;
  // il manifest serve su iPhone e iPad: lì le notifiche push arrivano solo a un sito aggiunto alla schermata Home
  return { ...dropHreflang(pageMeta(locale, "/market/alerts", m.title, m.description, undefined, { noindex: true })), manifest: href(locale, "/market/alerts/app.webmanifest") };
}

export default async function MarketAlertsPage({ params }: { params: LocaleParams }) {
  const { locale } = await resolveLocale(params);
  const L = marketAlertLabels[locale];
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <h1 className="sr-only">{L.h1}</h1>
      <p className="max-w-2xl text-pale">{L.intro}</p>
      <Suspense fallback={<p className="mt-8 text-sm text-pale-muted">{L.list.loading}</p>}>
        <AlertsApp locale={locale} labels={L} board={href(locale, "/market")} demo={href(locale, "/market/demo")} self={href(locale, "/market/alerts")} />
      </Suspense>
    </div>
  );
}
