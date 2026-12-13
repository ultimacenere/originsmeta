import { resolveLocale, type LocaleParams } from "@/lib/page";
import { CopyNudge } from "@/components/CopyNudge";

/**
 * Le pagine del Mercato (gruppo suo dal 13/12/2026, gli indirizzi non cambiano): come il layout di "(site)" ma
 * senza la striscia del calendario: al suo posto il listino dei prezzi, sotto la barra del Mercato (market/layout.tsx).
 */
export default async function MarketSectionLayout({ children, params }: { children: React.ReactNode; params: LocaleParams }) {
  const { locale } = await resolveLocale(params);
  return (
    <>
      <main id="main" className="flex-1">
        {children}
      </main>
      <CopyNudge locale={locale} />
    </>
  );
}
