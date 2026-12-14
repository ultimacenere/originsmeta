import type { Metadata } from "next";
import { resolveLocale, type LocaleParams } from "@/lib/page";
import { MarketOverviewPage, marketOverviewMeta } from "@/components/market/Overview";

/* La panoramica del Mercato di Origins TCG (14/12/2026): trend, grafici e totali. ISR come le altre pagine del Mercato. */
export const revalidate = 300;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  return marketOverviewMeta(locale);
}

export default async function OverviewPage({ params }: { params: LocaleParams }) {
  const { locale } = await resolveLocale(params);
  return <MarketOverviewPage locale={locale} />;
}
