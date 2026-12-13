import type { Locale } from "./i18n";

/**
 * Testi dei prezzi per grado del Mercato (13/12/2026): riquadro nella scheda di una carta da collezione e righe sul
 * cartellino della vetrina. Otto lingue, `en` è il tipo di riferimento, nessun import a runtime (grades.test.ts controlla
 * chiavi e segnaposto). "Enhanced 10" è il nome del gioco e resta in inglese.
 */
const en = {
  title: "Prices by grade",
  lead: "Each copy has its own grade. This is the lowest price on Steam for each one.",
  grade: "Grade {g}",
  none: "No grade",
  unread: "Grade not read yet: this listing just appeared",
  offersOne: "1 listing",
  offers: "{n} listings",
  readAt: "Listings read {when}.",
  partial: "Only the {read} cheapest of {total} listings were read: higher prices can be missing.",
};

export type MarketGradeLabels = typeof en;

export const marketGradeLabels: Record<Locale, MarketGradeLabels> = {
  en,
  it: {
    title: "Prezzi per grado",
    lead: "Ogni copia ha il suo grado. Qui c'è il prezzo più basso su Steam per ognuno.",
    grade: "Grado {g}",
    none: "Senza grado",
    unread: "Grado non ancora letto: offerta appena comparsa",
    offersOne: "1 offerta",
    offers: "{n} offerte",
    readAt: "Offerte lette {when}.",
    partial: "Lette solo le {read} offerte meno care su {total}: i prezzi più alti possono mancare.",
  },
  es: {
    title: "Precios por grado",
    lead: "Cada copia tiene su propio grado. Este es el precio más bajo en Steam para cada uno.",
    grade: "Grado {g}",
    none: "Sin grado",
    unread: "Grado aún sin leer: oferta recién aparecida",
    offersOne: "1 oferta",
    offers: "{n} ofertas",
    readAt: "Ofertas leídas {when}.",
    partial: "Solo se han leído las {read} ofertas más baratas de {total}: pueden faltar los precios más altos.",
  },
  fr: {
    title: "Prix par grade",
    lead: "Chaque exemplaire a son propre grade. Voici le prix le plus bas sur Steam pour chacun.",
    grade: "Grade {g}",
    none: "Sans grade",
    unread: "Grade pas encore lu\u00a0: offre tout juste apparue",
    offersOne: "1 offre",
    offers: "{n} offres",
    readAt: "Offres lues {when}.",
    partial: "Seules les {read} offres les moins chères sur {total} ont été lues\u00a0: des prix plus élevés peuvent manquer.",
  },
  pt: {
    title: "Preços por nota",
    lead: "Cada cópia tem a sua própria nota. Este é o preço mais baixo na Steam para cada uma.",
    grade: "Nota {g}",
    none: "Sem nota",
    unread: "Nota ainda não lida: oferta recém-aparecida",
    offersOne: "1 oferta",
    offers: "{n} ofertas",
    readAt: "Ofertas lidas {when}.",
    partial: "Só foram lidas as {read} ofertas mais baratas de {total}: os preços mais altos podem faltar.",
  },
  de: {
    title: "Preise nach Note",
    lead: "Jedes Exemplar hat seine eigene Note. Hier steht der niedrigste Preis auf Steam für jede.",
    grade: "Note {g}",
    none: "Ohne Note",
    unread: "Note noch nicht gelesen: Angebot gerade erschienen",
    offersOne: "1 Angebot",
    offers: "{n} Angebote",
    readAt: "Angebote gelesen: {when}.",
    partial: "Nur die {read} günstigsten von {total} Angeboten wurden gelesen: Höhere Preise können fehlen.",
  },
  ru: {
    title: "Цены по грейдам",
    lead: "У каждой копии свой грейд. Здесь самая низкая цена в Steam для каждого.",
    grade: "Грейд {g}",
    none: "Без грейда",
    unread: "Грейд ещё не прочитан: предложение только что появилось",
    offersOne: "1 предложение",
    offers: "Предложений: {n}",
    readAt: "Предложения прочитаны {when}.",
    partial: "Прочитаны только самые дешёвые предложения: {read} из {total}. Более высоких цен может не хватать.",
  },
  "zh-cn": {
    title: "各评级价格",
    lead: "每张卡都有自己的评级。这里是每个评级在 Steam 上的最低价。",
    grade: "评级 {g}",
    none: "无评级",
    unread: "评级尚未读取：刚出现的挂单",
    offersOne: "1 个在售",
    offers: "{n} 个在售",
    readAt: "在售信息读取于{when}。",
    partial: "只读取了 {total} 个在售中最便宜的 {read} 个，较高的价格可能缺失。",
  },
};
