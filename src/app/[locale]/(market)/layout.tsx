import { resolveLocale, type LocaleParams } from "@/lib/page";
import { CopyNudge } from "@/components/CopyNudge";
import { MarketTicker } from "@/components/market/MarketTicker";

/**
 * Le pagine del Mercato (gruppo suo dal 13/12/2026, gli indirizzi non cambiano): come il layout di "(site)", ma la
 * striscia in cima è il listino dei prezzi che salgono e scendono, non il calendario degli eventi (Pierluigi).
 */
export default async function MarketSectionLayout({ children, params }: { children: React.ReactNode; params: LocaleParams }) {
  const { locale, dict } = await resolveLocale(params);
  return (
    <>
      <MarketTicker locale={locale} dict={dict} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <CopyNudge locale={locale} />
    </>
  );
}
