import { href, type Dictionary, type Locale } from "@/lib/i18n";
import { marketEntries } from "@/lib/market/entries";
import { BASE_SET } from "@/lib/market/filters";
import { iconUrl } from "@/lib/market/market";
import { loadMarketBoard } from "@/lib/market/queries";
import { marketTape } from "@/lib/market/tape";
import { marketLabels } from "@/lib/marketLabels";
import { MarketTape, type TapeItem } from "./MarketTape";

/**
 * Il listino in cima alle pagine del Mercato, al posto della striscia del calendario (13/12/2026, Pierluigi): i pezzi che
 * salgono e scendono di più in 24 ore. I dati sono quelli del tabellone (stessa lettura in cache) e si aggiornano con
 * l'ISR delle pagine. Senza variazioni, o se il database non risponde, la striscia non c'è: la pagina non ne dipende.
 */
export async function MarketTicker({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const board = await loadMarketBoard("origins").catch(() => null);
  if (!board) return null;
  const items: TapeItem[] = marketTape(marketEntries(board.items, "origins", locale)).map(({ item: e, pct }) => ({
    slug: e.slug,
    href: href(locale, `/market/${e.slug}`),
    title: e.title,
    // solo il livello o il tipo, corto: "Prestige I", "Avatar"
    tag: e.tags.map((t) => t.replace(BASE_SET, "")).join(" · "),
    image: e.art ?? (e.icon ? iconUrl(e.icon, 200) : e.fallback),
    cents: e.price!,
    pct,
  }));
  if (!items.length) return null;
  return (
    <MarketTape
      items={items}
      usdPerEur={board.fx.length ? board.fx[board.fx.length - 1].usdPerEur : null}
      locale={locale}
      labels={marketLabels[locale].movers}
      prevLabel={dict.common.scrollLeft}
      nextLabel={dict.common.scrollRight}
      demo={href(locale, "/market/demo")}
    />
  );
}
