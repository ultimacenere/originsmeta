import type { Metadata } from "next";
import { resolveLocale, type LocaleParams } from "@/lib/page";
import { MarketOffersPage, marketOffersMeta } from "@/components/market/Offers";

/*
  Tutti gli annunci di Origins TCG sul Mercato di Steam in un elenco solo (13/12/2026). ISR come la vetrina ma più fitta (un
  minuto, e subito quando il lettore veloce trova un annuncio: /api/cron/market-feed); la pagina aperta li rilegge da sola (README, "Annunci del Mercato").
*/
export const revalidate = 60;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  return marketOffersMeta(locale);
}

export default async function ListingsPage({ params }: { params: LocaleParams }) {
  const { locale } = await resolveLocale(params);
  return <MarketOffersPage locale={locale} />;
}
