import type { Locale } from "@/lib/i18n";

/**
 * La slide di OmniMeta Shop nello slider della home (28/11/2026, Pierluigi: "facciamo uno slider che presenta lo shop e lo
 * mettiamo in homepage? e facciamo girare quello e quello dell'alpha"; alla domanda sull'off the record: "Online da oggi
 * con il link"). OmniMeta Shop è il mercato fra giocatori delle carte di Origins TCG con il pagamento protetto, un sito a
 * parte (repository `omnimeta-shop`). Poi, stesso giorno, l'idea di Pierluigi per il testo: "magari, inizia a registrarti
 * al nuovo shop". Dal 28/11 al 16/12/2026 i testi dicevano che gli acquisti non erano ancora aperti e il tasto portava
 * all'accesso; lo shop è aperto dalla sera del 15/12/2026, quindi ora dicono "il Market è aperto" e il tasto porta alla home.
 *
 * Immagine: `public/media/omnimeta-shop-slide.webp`, grafica nostra (marchio dello shop e i quattro passi in icone, nessun
 * testo da tradurre), quindi niente credito delle immagini ufficiali di Koin (`ownImage`): una key art di Koin sopra un
 * negozio che Koin non ha approvato farebbe pensare il contrario.
 */
/** La home dello shop: dove portano la voce Shop del menu (01/12/2026), la slide e il popup (16/12/2026). */
export const SHOP_HOME_URL = "https://omnimeta.shop";

export type ShopSlideLabels = { title: string; text: string; cta: string; alt: string };

export const shopSlideLabels: Record<Locale, ShopSlideLabels> = {
  en: {
    title: "The new shop for Origins TCG cards",
    text: "Buy and sell with other players: the Market is open. Your money stays on hold until the card arrives on Steam.",
    cta: "Go to OmniMeta Shop",
    alt: "The OmniMeta Shop logo and the four steps of a purchase: payment, money on hold, Steam trade, confirmation.",
  },
  it: {
    title: "Il nuovo shop delle carte di Origins TCG",
    text: "Compra e vendi con gli altri giocatori: il Market è aperto. I soldi restano fermi finché la carta non arriva su Steam.",
    cta: "Vai a OmniMeta Shop",
    alt: "Il marchio di OmniMeta Shop e i quattro passi di un acquisto: pagamento, soldi fermi, scambio su Steam, conferma.",
  },
  es: {
    title: "La nueva tienda de cartas de Origins TCG",
    text: "Compra y vende con otros jugadores: el Market está abierto. El dinero queda retenido hasta que la carta llega a Steam.",
    cta: "Ir a OmniMeta Shop",
    alt: "El logo de OmniMeta Shop y los cuatro pasos de una compra: pago, dinero retenido, intercambio en Steam, confirmación.",
  },
  fr: {
    title: "La nouvelle boutique de cartes Origins TCG",
    text: "Achetez et vendez entre joueurs : le Market est ouvert. L'argent reste bloqué jusqu'à ce que la carte arrive sur Steam.",
    cta: "Aller sur OmniMeta Shop",
    alt: "Le logo d'OmniMeta Shop et les quatre étapes d'un achat : paiement, argent bloqué, échange sur Steam, confirmation.",
  },
  pt: {
    title: "A nova loja de cartas de Origins TCG",
    text: "Compre e venda com outros jogadores: o Market está aberto. O dinheiro fica retido até a carta chegar no Steam.",
    cta: "Ir para a OmniMeta Shop",
    alt: "O logo da OmniMeta Shop e os quatro passos de uma compra: pagamento, dinheiro retido, troca no Steam, confirmação.",
  },
  de: {
    title: "Der neue Shop für Origins-TCG-Karten",
    text: "Kaufe und verkaufe mit anderen Spielern: Der Market ist offen. Dein Geld bleibt hinterlegt, bis die Karte auf Steam ankommt.",
    cta: "Zu OmniMeta Shop",
    alt: "Das Logo von OmniMeta Shop und die vier Schritte eines Kaufs: Zahlung, Geld hinterlegt, Tausch auf Steam, Bestätigung.",
  },
  ru: {
    title: "Новый магазин карт Origins TCG",
    text: "Покупайте и продавайте другим игрокам: Маркет открыт. Деньги удерживаются, пока карта не придёт в Steam.",
    cta: "Перейти в OmniMeta Shop",
    alt: "Логотип OmniMeta Shop и четыре шага покупки: оплата, деньги удерживаются, обмен в Steam, подтверждение.",
  },
  "zh-cn": {
    title: "全新的 Origins TCG 卡牌商店",
    text: "与其他玩家买卖卡牌：市场已开放。卡牌通过 Steam 送达之前，款项会一直托管。",
    cta: "前往 OmniMeta Shop",
    alt: "OmniMeta Shop 的标志和一次购买的四个步骤：付款、款项托管、Steam 交易、确认。",
  },
};
