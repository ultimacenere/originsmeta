import type { Locale } from "@/lib/i18n";

/**
 * La slide di OriginsMeta Tracker 2.0 nello slider della home (03/12/2026): la prima, anche quando lo slider gira solo su
 * poche slide (`sliderPinned` in src/app/[locale]/(home)/page.tsx), verso la pagina dedicata /tracker-2. Esce insieme alla
 * versione 0.9 di Origins TCG, con la pagina e la news `originsmeta-tracker-2-0`.
 *
 * Testi come la pagina e la news: che cosa fa per chi gioca e per chi trasmette, mai come funziona (regola di Pierluigi del
 * 03/12/2026: niente file del gioco, registri, schermo né nomi di file). Il testo dice in due righe sul telefono le due
 * cose che contano: ogni carta della partita e lo streaming.
 *
 * Immagine: `public/media/tracker-2-slide.webp` (1920 × 720, carte a destra e lato sinistro libero per il testo), composizione
 * nostra con tre carte del gioco e le loro illustrazioni di Koin (contenuto): la slide tiene il credito di Koin (niente `ownImage`).
 */
export const TRACKER2_SLIDE_IMAGE = "/media/tracker-2-slide.webp";

/** La pagina dedicata, senza il prefisso della lingua (lo aggiunge `href`). */
export const TRACKER2_PATH = "/tracker-2";

export type Tracker2SlideLabels = { kicker: string; title: string; text: string; cta: string; alt: string };

export const tracker2SlideLabels: Record<Locale, Tracker2SlideLabels> = {
  en: {
    kicker: "New · with Origins TCG 0.9",
    title: "OriginsMeta Tracker 2.0",
    text: "Every card of the match, for you and your opponent, live over the game, in OBS and on Twitch. Free with an account.",
    cta: "Discover Tracker 2.0",
    alt: "Three cards drawn like in the game, as OriginsMeta Tracker 2.0 shows them: Billy, Dracula and Van Helsing.",
  },
  it: {
    kicker: "Novità · con Origins TCG 0.9",
    title: "OriginsMeta Tracker 2.0",
    text: "Ogni carta della partita, tua e dell'avversario, dal vivo sopra il gioco, su OBS e su Twitch. Gratis con un account.",
    cta: "Scopri il Tracker 2.0",
    alt: "Tre carte disegnate come nel gioco, come le mostra OriginsMeta Tracker 2.0: Billy, Dracula e Van Helsing.",
  },
  es: {
    kicker: "Novedad · con Origins TCG 0.9",
    title: "OriginsMeta Tracker 2.0",
    text: "Cada carta de la partida, tuya y de tu rival, en vivo sobre el juego, en OBS y en Twitch. Gratis con una cuenta.",
    cta: "Descubre el Tracker 2.0",
    alt: "Tres cartas dibujadas como en el juego, tal como las muestra OriginsMeta Tracker 2.0: Billy, Dracula y Van Helsing.",
  },
  fr: {
    kicker: "Nouveau · avec Origins TCG 0.9",
    title: "OriginsMeta Tracker 2.0",
    text: "Chaque carte de la partie, la vôtre et celle de votre adversaire, en direct sur le jeu, dans OBS et sur Twitch. Gratuit avec un compte.",
    cta: "Découvrir le Tracker 2.0",
    alt: "Trois cartes dessinées comme dans le jeu, telles que les affiche OriginsMeta Tracker 2.0 : Billy, Dracula et Van Helsing.",
  },
  pt: {
    kicker: "Novidade · com o Origins TCG 0.9",
    title: "OriginsMeta Tracker 2.0",
    text: "Cada carta da partida, sua e do oponente, ao vivo sobre o jogo, no OBS e na Twitch. Grátis com uma conta.",
    cta: "Conheça o Tracker 2.0",
    alt: "Três cartas desenhadas como no jogo, do jeito que o OriginsMeta Tracker 2.0 mostra: Billy, Dracula e Van Helsing.",
  },
  de: {
    kicker: "Neu · mit Origins TCG 0.9",
    title: "OriginsMeta Tracker 2.0",
    text: "Jede Karte des Matches, deine und die deines Gegners, live über dem Spiel, in OBS und auf Twitch. Kostenlos mit Konto.",
    cta: "Tracker 2.0 entdecken",
    alt: "Drei Karten, gezeichnet wie im Spiel, so wie OriginsMeta Tracker 2.0 sie zeigt: Billy, Dracula und Van Helsing.",
  },
  ru: {
    kicker: "Новинка · вместе с Origins TCG 0.9",
    title: "OriginsMeta Tracker 2.0",
    text: "Каждая карта партии, ваша и соперника, в реальном времени поверх игры, в OBS и на Twitch. Бесплатно с аккаунтом.",
    cta: "Подробнее о Tracker 2.0",
    alt: "Три карты, нарисованные как в игре, так их показывает OriginsMeta Tracker 2.0: Billy, Dracula и Van Helsing.",
  },
  "zh-cn": {
    kicker: "新功能 · 随 Origins TCG 0.9 推出",
    title: "OriginsMeta Tracker 2.0",
    text: "对局中你和对手的每一张牌，实时显示在游戏画面上方、OBS 和 Twitch 里。有账号即可免费使用。",
    cta: "了解 Tracker 2.0",
    alt: "三张按游戏样式绘制的卡牌，正是 OriginsMeta Tracker 2.0 显示的样子：Billy、Dracula 和 Van Helsing。",
  },
};
