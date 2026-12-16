import type { Locale } from "@/lib/i18n";
import { getCard, sagas } from "@/lib/data/cards";
import marketArt from "@/lib/data/market-art.json";
import { marketLabels } from "@/lib/marketLabels";
import { CARD_GROUPS, MARKET_SOURCES, familyOf, pieceGroupOf, piecePartsOf, searchText, type BoardItem, type MarketSourceId } from "./market";
import { BASE_SET, type CardRarity, type MarketEntry } from "./filters";

const ART: Record<string, { icon: string | null; w: number; h: number }> = marketArt;

/** Il nome corto di un pezzo, come nelle righe del Mercato: "Dracula · Prestige III" invece di "Unique Dracula | Myths & Legends | #209 | Prestige III". */
export function pieceLabel(item: Pick<BoardItem, "hash_name" | "slug" | "name" | "item_type" | "kind" | "card" | "variant">, source: MarketSourceId, locale: Locale): string {
  const [e] = marketEntries([{ icon: null, name_color: null, price: null, listings: 0, first_seen: "", last_seen: "", price_24h: null, price_7d: null, price_30d: null, last_price: null, last_price_at: null, ...item }], source, locale);
  return [e.title, ...e.tags.map((t) => t.replace(BASE_SET, ""))].join(" · ");
}

/**
 * I pezzi del tabellone come li usano vetrina, filtri e API (09/12/2026; prima `showcaseItems` di MarketPages.tsx): la
 * riga di market_board unita in codice alla carta del nostro database (tipo, Leggendaria, saga, rarità) e alle parti del
 * nome di Steam. Per Origins titolo = nome della carta, etichetta = collezione · livello, rarità di Steam a parte; per la
 * controfigura titolo = skin, etichetta = usura e StatTrak/Souvenir. Nessuna lettura dal database qui.
 */
export function marketEntries(items: readonly BoardItem[], source: MarketSourceId, locale: Locale): MarketEntry[] {
  const l = marketLabels[locale];
  return items.map((it) => {
    const card = source === "origins" && it.card ? getCard(it.card) : undefined;
    let family = familyOf(source, it);
    let kind = it.kind;
    const variant = it.variant ? (l.board.variants[it.variant] ?? it.variant) : null;
    let title: string;
    let tags: string[];
    let rarity: string | null = null;
    const group = source === "origins" ? pieceGroupOf(it) : null;
    let set: string | null = null;
    let tier: string | null = null;
    if (source === "origins") {
      const parts = piecePartsOf(it.hash_name, card?.name ?? null);
      title = card?.name ?? it.name;
      const tag = parts.set && parts.tier ? `${parts.set} · ${parts.tier}` : (parts.set ?? parts.tier ?? variant);
      tags = tag ? [tag] : [];
      rarity = parts.rarity;
      set = parts.set;
      tier = parts.tier ?? (parts.set ? null : variant);
      // dorsi, emote, avatar, titoli: "Final Cut | Card Back" → titolo "Final Cut", etichetta "Card Back" (13/12/2026; prima
      // il titolo ripeteva tutto e il nome di ogni emote finiva fra le collezioni dei filtri). Anche con una carta nel nome: "Death Cool | Sticker Emote"
      // resta un'emote, non una carta, e ognuna sta da sola invece che nella pila di Death
      if (group && !CARD_GROUPS.includes(group)) {
        if (kind === "card") kind = "other";
        family = `item:${it.slug}`;
        const [first, ...rest] = it.hash_name.split(" | ").map((x) => x.trim());
        title = rest.length ? first : it.name;
        tags = rest.length ? [rest.join(" · ")] : [];
        set = null;
        tier = rest.length ? rest[rest.length - 1] : null;
      }
    } else {
      title = family.replace(/^[a-z]+:/, "");
      tags = it.kind === "card" && variant ? [variant] : [];
      tier = it.kind === "card" ? variant : null;
    }
    const sagaName = card ? (sagas[card.saga]?.[locale] ?? null) : null;
    return {
      slug: it.slug,
      hash: it.hash_name,
      name: it.name,
      title,
      tags,
      variant: it.variant,
      kind,
      family,
      group,
      card: card?.slug ?? null,
      cardName: card?.name ?? null,
      cardType: card?.type ?? null,
      legendary: Boolean(card?.legendary),
      saga: card?.saga ?? null,
      cardRarity: (card?.rarity as CardRarity | undefined) ?? null,
      set,
      tier,
      rarity,
      icon: MARKET_SOURCES[source].icons ? it.icon : null,
      art: source === "origins" && ART[it.slug] ? `/media/market/${it.slug}.webp` : null,
      fallback: card ? `/cards/${card.slug}.webp` : null,
      price: it.price,
      listings: it.listings,
      lastPrice: it.last_price,
      lastPriceAt: it.last_price_at,
      price24h: it.price_24h,
      price7d: it.price_7d,
      price30d: it.price_30d,
      pricePrev: it.price_prev,
      firstSeen: it.first_seen,
      lastSeen: it.last_seen,
      haystack: searchText([title, it.name, ...tags, it.variant ?? "", it.item_type, rarity ?? "", sagaName ?? ""].join(" ")),
    };
  });
}
