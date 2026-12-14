import Link from "@/components/IntentLink";
import { href, type Locale } from "@/lib/i18n";
import { cardMarketLabels } from "@/lib/cardMarketLabels";
import { loadCardPieces } from "@/lib/market/cardPieces";
import { CardMarketPrices } from "./CardMarketPrices";

/**
 * Il prezzo di una carta nella sua scheda (14/12/2026): ogni versione collezionabile con il link alla sua pagina del
 * Mercato e, quando non costa più di Steam, l'offerta di OmniMeta Shop (`shopDeal`). L'elenco sta nell'HTML, i prezzi li aggiunge il browser
 * (CardMarketPrices). Le carte senza pezzi sul Mercato non mostrano niente.
 */
export async function CardMarket({ slug, name, locale }: { slug: string; name: string; locale: Locale }) {
  const pieces = await loadCardPieces(slug);
  if (!pieces.length) return null;
  const l = cardMarketLabels[locale];
  return (
    <section className="card-night mt-10 p-6 sm:p-8" aria-labelledby="card-market-h">
      <h2 id="card-market-h" className="t-section">
        {l.title.replace("{name}", name)}
      </h2>
      <CardMarketPrices pieces={pieces} base={href(locale, "/market")} locale={locale} labels={{ none: l.none, shop: l.shop, shopNote: l.shopNote }} />
      <p className="mt-4 text-sm">
        <Link href={href(locale, "/market")} prefetch={false} className="link-mint font-bold">
          {l.all}
        </Link>
      </p>
    </section>
  );
}
