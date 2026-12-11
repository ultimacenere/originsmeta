import { resolveLocale, type LocaleParams } from "@/lib/page";
import { EventTicker } from "@/components/EventTicker";
import { CopyNudge } from "@/components/CopyNudge";
import { PageEndAd } from "@/components/ads/AdSlot";
import { adsLabels } from "@/lib/adsLabels";

/**
 * Tutte le pagine tranne la home: striscia del calendario subito sotto l'header, poi il contenuto.
 * La home (gruppo "(home)") mette prima lo slider e poi la striscia.
 */
export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: LocaleParams }) {
  const { locale, dict } = await resolveLocale(params);
  return (
    <>
      <EventTicker locale={locale} dict={dict} />
      <main id="main" className="flex-1">
        {children}
        {/* spazio pubblicitario prima del piede, sulle pagine con gli annunci (11/12/2026, src/lib/ads/nitro.ts) */}
        <PageEndAd label={adsLabels[locale].label} />
      </main>
      {/* invito dopo la copia del codice del gioco (09/11/2026): client, nessun dato, compare solo dopo una copia */}
      <CopyNudge locale={locale} />
    </>
  );
}
