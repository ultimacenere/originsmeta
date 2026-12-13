import type { Locale } from "./i18n";
import type { PieceGroup } from "./market/market";

/**
 * I gruppi della vetrina del Mercato (13/12/2026, Pierluigi: "dopo parti con i gruppi per tipo"), nelle otto lingue. I livelli
 * Prestige hanno il nome che scrive Steam; gli altri sono le parole che il sito usa già nelle news (dorsi, emote, titoli
 * giocatore). `all` ha il segnaposto {n}. Test in src/lib/market/groups.test.ts.
 */
export type MarketGroupLabels = { names: Record<PieceGroup, string>; jump: string; all: string; less: string };

const prestige = { "prestige-4": "Prestige IV", "prestige-3": "Prestige III", "prestige-2": "Prestige II", "prestige-1": "Prestige I" };

export const marketGroupLabels: Record<Locale, MarketGroupLabels> = {
  en: {
    names: { prize: "Prize cards", ...prestige, alt: "Alternate art", card: "Other cards", capsule: "Capsules", pack: "Packs", commander: "Commanders", "card-back": "Card backs", avatar: "Avatars", sticker: "Sticker emotes", text: "Text emotes", title: "Player titles", other: "Other items" },
    jump: "Jump to a group",
    all: "Show all ({n})",
    less: "Show fewer",
  },
  it: {
    names: { prize: "Carte premio", ...prestige, alt: "Illustrazioni alternative", card: "Altre carte", capsule: "Capsule", pack: "Buste", commander: "Commander", "card-back": "Dorsi delle carte", avatar: "Avatar", sticker: "Emote sticker", text: "Emote di testo", title: "Titoli giocatore", other: "Altri oggetti" },
    jump: "Vai a un gruppo",
    all: "Mostra tutto ({n})",
    less: "Mostra meno",
  },
  es: {
    names: { prize: "Cartas de premio", ...prestige, alt: "Ilustraciones alternativas", card: "Otras cartas", capsule: "Cápsulas", pack: "Sobres", commander: "Commanders", "card-back": "Dorsos de cartas", avatar: "Avatares", sticker: "Emotes de sticker", text: "Emotes de texto", title: "Títulos de jugador", other: "Otros objetos" },
    jump: "Ir a un grupo",
    all: "Mostrar todo ({n})",
    less: "Mostrar menos",
  },
  fr: {
    names: { prize: "Cartes de récompense", ...prestige, alt: "Illustrations alternatives", card: "Autres cartes", capsule: "Capsules", pack: "Boosters", commander: "Commanders", "card-back": "Dos de cartes", avatar: "Avatars", sticker: "Emotes stickers", text: "Emotes de texte", title: "Titres de joueur", other: "Autres objets" },
    jump: "Aller à un groupe",
    all: "Tout afficher ({n})",
    less: "Afficher moins",
  },
  pt: {
    names: { prize: "Cartas de prêmio", ...prestige, alt: "Ilustrações alternativas", card: "Outras cartas", capsule: "Cápsulas", pack: "Pacotes", commander: "Commanders", "card-back": "Versos de cartas", avatar: "Avatares", sticker: "Emotes de sticker", text: "Emotes de texto", title: "Títulos de jogador", other: "Outros itens" },
    jump: "Ir para um grupo",
    all: "Mostrar tudo ({n})",
    less: "Mostrar menos",
  },
  de: {
    names: { prize: "Preiskarten", ...prestige, alt: "Alternative Illustrationen", card: "Weitere Karten", capsule: "Kapseln", pack: "Packs", commander: "Commander", "card-back": "Kartenrücken", avatar: "Avatare", sticker: "Sticker-Emotes", text: "Text-Emotes", title: "Spielertitel", other: "Andere Gegenstände" },
    jump: "Zu einer Gruppe springen",
    all: "Alle anzeigen ({n})",
    less: "Weniger anzeigen",
  },
  ru: {
    names: { prize: "Призовые карты", ...prestige, alt: "Альтернативные иллюстрации", card: "Другие карты", capsule: "Капсулы", pack: "Паки", commander: "Commander", "card-back": "Рубашки карт", avatar: "Аватары", sticker: "Эмоции-стикеры", text: "Текстовые эмоции", title: "Титулы игрока", other: "Другие предметы" },
    jump: "Перейти к группе",
    all: "Показать все ({n})",
    less: "Свернуть",
  },
  "zh-cn": {
    names: { prize: "奖励卡牌", ...prestige, alt: "异画", card: "其他卡牌", capsule: "胶囊", pack: "卡包", commander: "Commander", "card-back": "卡背", avatar: "头像", sticker: "贴纸表情", text: "文字表情", title: "玩家称号", other: "其他物品" },
    jump: "跳转到分组",
    all: "全部显示（{n}）",
    less: "收起",
  },
};
