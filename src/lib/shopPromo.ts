import type { Locale } from "./i18n";

/**
 * Popup "Il Market è aperto!!" (16/12/2026, Pierluigi: "vorrei un popup per chiunque entri nel sito 'il market è aperto!!' e
 * link a omnimeta.shop"). Lo shop è aperto agli acquisti dalla sera del 15/12/2026. Componente ShopPromo.tsx, montato nel
 * layout della lingua: si apre da solo una volta per browser, con le stesse regole del popup di un torneo
 * (tournamentPromo.ts): dopo la scelta sui cookie (o dopo 6 secondi se nessuna finestra la chiede), mai mentre si scrive, mai insieme a un altro riquadro, non in accesso,
 * account, strumenti e moduli (`promoQuietPath`: lì aspetta la pagina successiva).
 *
 * `SHOP_PROMO` = null lo spegne; un id nuovo lo fa ricomparire anche a chi l'ha già chiuso.
 */
export const SHOP_PROMO: string | null = "market-open-1216";

/** Memoria del browser: l'id dell'ultimo popup chiuso. */
export const SHOP_PROMO_SEEN_KEY = "originsmeta.shopPromo.v1";

/** Attesa dopo il banner dei cookie, e fra un tentativo e l'altro. */
export const SHOP_PROMO_DELAY_MS = 2000;

/** Senza una scelta sui cookie: dopo quanto si guarda se qualcuno la sta davvero chiedendo (il nostro banner arriva entro 3,5 s). */
export const SHOP_PROMO_NO_CONSENT_MS = 6000;

export type ShopPromoText = { title: string; pitch: string; cta: string; later: string; close: string };

export const shopPromoText: Record<Locale, ShopPromoText> = {
  en: {
    title: "The Market is open!!",
    pitch: "Buy and sell Origins TCG cards with other players on OmniMeta Shop. The money is held until the card arrives on Steam.",
    cta: "Go to the Market",
    later: "Not now",
    close: "Close",
  },
  it: {
    title: "Il Market è aperto!!",
    pitch: "Compra e vendi carte di Origins TCG con gli altri giocatori su OmniMeta Shop. I soldi restano fermi finché la carta non arriva su Steam.",
    cta: "Vai al Market",
    later: "Non ora",
    close: "Chiudi",
  },
  es: {
    title: "¡¡El Market está abierto!!",
    pitch: "Compra y vende cartas de Origins TCG con otros jugadores en OmniMeta Shop. El dinero queda retenido hasta que la carta llega a Steam.",
    cta: "Ir al Market",
    later: "Ahora no",
    close: "Cerrar",
  },
  fr: {
    title: "Le Market est ouvert\u00a0!!",
    pitch: "Achetez et vendez des cartes Origins TCG entre joueurs sur OmniMeta Shop. L'argent reste bloqué jusqu'à ce que la carte arrive sur Steam.",
    cta: "Aller au Market",
    later: "Pas maintenant",
    close: "Fermer",
  },
  pt: {
    title: "O Market está aberto!!",
    pitch: "Compre e venda cartas de Origins TCG com outros jogadores na OmniMeta Shop. O dinheiro fica retido até a carta chegar no Steam.",
    cta: "Ir para o Market",
    later: "Agora não",
    close: "Fechar",
  },
  de: {
    title: "Der Market ist offen!!",
    pitch: "Kaufe und verkaufe Origins-TCG-Karten mit anderen Spielern auf OmniMeta Shop. Das Geld bleibt hinterlegt, bis die Karte auf Steam ankommt.",
    cta: "Zum Market",
    later: "Nicht jetzt",
    close: "Schließen",
  },
  ru: {
    title: "Маркет открыт!!",
    pitch: "Покупайте и продавайте карты Origins TCG другим игрокам на OmniMeta Shop. Деньги удерживаются, пока карта не придёт в Steam.",
    cta: "Перейти в Маркет",
    later: "Не сейчас",
    close: "Закрыть",
  },
  "zh-cn": {
    title: "市场开放啦！！",
    pitch: "在 OmniMeta Shop 与其他玩家买卖 Origins TCG 卡牌。卡牌通过 Steam 送达之前，款项会一直托管。",
    cta: "前往市场",
    later: "以后再说",
    close: "关闭",
  },
};
