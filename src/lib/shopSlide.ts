import type { Locale } from "@/lib/i18n";

/**
 * La slide di OmniMeta Shop nello slider della home (28/11/2026, Pierluigi: "facciamo uno slider che presenta lo shop e lo
 * mettiamo in homepage? e facciamo girare quello e quello dell'alpha"; alla domanda sull'off the record: "Online da oggi
 * con il link"). OmniMeta Shop è il mercato fra giocatori delle carte di Origins TCG con il pagamento protetto, un sito a
 * parte (repository `omnimeta-shop`). Poi, stesso giorno, l'idea di Pierluigi per il testo: "magari, inizia a registrarti
 * al nuovo shop": il tasto porta alla pagina di accesso dello shop, dove ci si registra entrando con Steam. Gli acquisti non
 * sono ancora aperti e la prima frase lo dice, così anche sul telefono, dove il testo si ferma a due righe, nessuno pensa di
 * poter già comprare. Niente data di apertura finché non la scrive lo shop (il 28/11 diceva "Non c'è ancora una data di
 * apertura"). Quando si apre agli acquisti si cambiano i testi delle otto lingue.
 *
 * Immagine: `public/media/omnimeta-shop-slide.webp`, grafica nostra (marchio dello shop e i quattro passi in icone, nessun
 * testo da tradurre), quindi niente credito delle immagini ufficiali di Koin (`ownImage`): una key art di Koin sopra un
 * negozio che Koin non ha approvato farebbe pensare il contrario.
 */
export const SHOP_URL = "https://omnimeta.shop/login";

/** La home dello shop: dove porta la voce Market del menu (01/12/2026). */
export const SHOP_HOME_URL = "https://omnimeta.shop";

export type ShopSlideLabels = { title: string; text: string; cta: string; alt: string };

export const shopSlideLabels: Record<Locale, ShopSlideLabels> = {
  en: {
    title: "The new shop for Origins TCG cards",
    text: "Sign up now with Steam: you can already list cards, buying isn't open yet. Your money stays on hold until the card arrives on Steam.",
    cta: "Sign up for OmniMeta Shop",
    alt: "The OmniMeta Shop logo and the four steps of a purchase: payment, money on hold, Steam trade, confirmation.",
  },
  it: {
    title: "Il nuovo shop delle carte di Origins TCG",
    text: "Inizia a registrarti con Steam: si può già vendere, gli acquisti non sono ancora aperti. I soldi restano fermi finché la carta non arriva su Steam.",
    cta: "Registrati a OmniMeta Shop",
    alt: "Il marchio di OmniMeta Shop e i quattro passi di un acquisto: pagamento, soldi fermi, scambio su Steam, conferma.",
  },
  es: {
    title: "La nueva tienda de cartas de Origins TCG",
    text: "Regístrate ya con Steam: ya se puede vender, las compras aún no están abiertas. El dinero queda retenido hasta que la carta llega a Steam.",
    cta: "Regístrate en OmniMeta Shop",
    alt: "El logo de OmniMeta Shop y los cuatro pasos de una compra: pago, dinero retenido, intercambio en Steam, confirmación.",
  },
  fr: {
    title: "La nouvelle boutique de cartes Origins TCG",
    text: "Inscrivez-vous dès maintenant avec Steam : la vente est ouverte, pas encore les achats. L'argent reste bloqué jusqu'à ce que la carte arrive sur Steam.",
    cta: "S'inscrire sur OmniMeta Shop",
    alt: "Le logo d'OmniMeta Shop et les quatre étapes d'un achat : paiement, argent bloqué, échange sur Steam, confirmation.",
  },
  pt: {
    title: "A nova loja de cartas de Origins TCG",
    text: "Cadastre-se já com o Steam: você já pode anunciar, mas as compras ainda não abriram. O dinheiro fica retido até a carta chegar no Steam.",
    cta: "Cadastre-se na OmniMeta Shop",
    alt: "O logo da OmniMeta Shop e os quatro passos de uma compra: pagamento, dinheiro retido, troca no Steam, confirmação.",
  },
  de: {
    title: "Der neue Shop für Origins-TCG-Karten",
    text: "Registriere dich jetzt mit Steam: Anbieten geht schon, Kaufen noch nicht. Dein Geld bleibt hinterlegt, bis die Karte auf Steam ankommt.",
    cta: "Bei OmniMeta Shop registrieren",
    alt: "Das Logo von OmniMeta Shop und die vier Schritte eines Kaufs: Zahlung, Geld hinterlegt, Tausch auf Steam, Bestätigung.",
  },
  ru: {
    title: "Новый магазин карт Origins TCG",
    text: "Регистрируйтесь через Steam: продавать уже можно, покупать пока нельзя. Деньги удерживаются, пока карта не придёт в Steam.",
    cta: "Зарегистрироваться в OmniMeta Shop",
    alt: "Логотип OmniMeta Shop и четыре шага покупки: оплата, деньги удерживаются, обмен в Steam, подтверждение.",
  },
  "zh-cn": {
    title: "全新的 Origins TCG 卡牌商店",
    text: "现在就用 Steam 注册：已经可以上架卡牌，但还不能购买。卡牌通过 Steam 送达之前，款项会一直托管。",
    cta: "注册 OmniMeta Shop",
    alt: "OmniMeta Shop 的标志和一次购买的四个步骤：付款、款项托管、Steam 交易、确认。",
  },
};
