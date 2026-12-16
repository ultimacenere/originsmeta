import { NextResponse } from "next/server";
import { href, htmlLang, isLocale, locales } from "@/lib/i18n";
import { marketAlertLabels } from "@/lib/marketAlertLabels";

/**
 * Il manifest della pagina degli avvisi (16/12/2026): su iPhone e iPad le notifiche push arrivano solo ai siti aggiunti alla
 * schermata Home, e solo se il manifest dice `standalone`. Lo dichiara soltanto /market/alerts, che spiega come si fa; il
 * resto del sito non si propone come app.
 */
export const dynamic = "force-static";
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return new NextResponse(null, { status: 404 });
  const L = marketAlertLabels[locale];
  return NextResponse.json(
    {
      id: "/market/alerts",
      name: "OriginsMeta MarketAnalytics",
      short_name: "OriginsMeta",
      description: L.meta.description,
      lang: htmlLang[locale],
      start_url: href(locale, "/market/alerts"),
      scope: "/",
      display: "standalone",
      background_color: "#150c2c",
      theme_color: "#150c2c",
      icons: [{ src: "/media/originsmeta-icon.png", sizes: "512x512", type: "image/png" }],
    },
    { headers: { "Content-Type": "application/manifest+json" } },
  );
}
