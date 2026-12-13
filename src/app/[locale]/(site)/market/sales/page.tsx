import type { Metadata } from "next";
import { resolveLocale, type LocaleParams } from "@/lib/page";
import { MarketSalesPage, marketSalesMeta } from "@/components/market/Sales";

/*
  Le vendite di Origins TCG sul Mercato di Steam (13/12/2026): riepilogo, grafico, ultime vendite e più venduti. ISR come
  la vetrina; i dati li scrive il raccoglitore dal PC, pochi oggetti a giro (README, "Vendite e ordini del Mercato").
*/
export const revalidate = 300;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  return marketSalesMeta(locale);
}

export default async function SalesPage({ params }: { params: LocaleParams }) {
  const { locale } = await resolveLocale(params);
  return <MarketSalesPage locale={locale} />;
}
