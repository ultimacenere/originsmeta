import type { L10n } from "./cards";

/**
 * La patch annunciata e non ancora uscita, per il deck builder (15/12/2026): chi prepara un mazzo lo costruisce già con le
 * carte che arrivano e con i valori nuovi, e vede che cosa cambia in quello di oggi. Le schede delle carte, /cards e le
 * statistiche restano alla patch in gioco: qui non si tocca il database delle carte.
 *
 * Si spegne da sola quando la patch entra in `patches` di cards.ts con la stessa news (`announcedPatch` in
 * src/lib/builderPatch.ts). Per la prossima patch annunciata si riscrive questo file; se non ce n'è nessuna, `null`.
 *
 * Fonte: la news `patch-notes-1216-phantom-cinderella` (patch notes ufficiali, corrette con l'errata del 12/12/2026).
 * `builderPatch.test.ts` confronta questi numeri con le tabelle della news.
 */
export type UpcomingStats = { mana: number; power?: number; health?: number };
export type UpcomingCard = { slug: string; name: string; type: "unit" | "spell"; legendary?: boolean; ability: L10n } & UpcomingStats;

export type UpcomingPatch = {
  /** giorno previsto, aaaa-mm-gg */
  date: string;
  /** slug della news con le patch notes: lo stesso che avrà `patches[…].news` */
  news: string;
  /** carte che entrano nel gioco, a gruppi (il mazzo con cui escono); quelle già nel database sono `removed` */
  groups: { title: string; cards: string[] }[];
  /** carte che il database del sito non ha ancora */
  unknown: UpcomingCard[];
  /** valori dopo la patch delle carte che cambiano; `note` solo per ciò che i numeri non dicono */
  changes: Record<string, UpcomingStats & { note?: L10n }>;
};

const lessFor = (card: string): L10n => ({
  en: `${card} costs 1 less`,
  it: `${card} costa 1 in meno`,
  es: `${card} cuesta 1 menos`,
  fr: `${card} coûte 1 de moins`,
  pt: `${card} custa 1 a menos`,
  de: `${card} kostet 1 weniger`,
  ru: `${card} стоит на 1 меньше`,
  "zh-cn": `${card} 费用减少 1`,
});

export const upcomingPatch: UpcomingPatch | null = {
  date: "2026-12-16",
  news: "patch-notes-1216-phantom-cinderella",
  groups: [
    { title: "Phantom of the Opera", cards: ["phantom-of-the-opera", "phantoms-mask", "gargoyle", "balor", "blue-knight", "moriarty", "sherlock", "watson", "jabberwock", "bass-reeves"] },
    {
      title: "Cinderella",
      cards: ["cinderella", "glass-slipper", "el-charro-negro", "lil-billy-goat-gruff", "queen-guinevere", "prince-charming", "tigger", "little-miss-muffet", "barry", "butch-cassidy", "buffalo-bill", "pied-piper"],
    },
  ],
  unknown: [
    {
      slug: "phantom-of-the-opera",
      name: "Phantom of the Opera",
      type: "unit",
      legendary: true,
      mana: 4,
      power: 1,
      health: 7,
      ability: {
        en: "Deathtouch. When I survive damage, I move one space to the right.",
        it: "Tocco letale. Quando sopravvivo a un danno, mi muovo di uno spazio a destra.",
        es: "Toque mortal. Cuando sobrevivo a un daño, me muevo un espacio a la derecha.",
        fr: "Contact mortel. Quand je survis à des dégâts, je me déplace d'une case vers la droite.",
        pt: "Toque mortífero. Quando sobrevivo a dano, me movo um espaço para a direita.",
        de: "Todesberührung. Wenn ich Schaden überlebe, bewege ich mich ein Feld nach rechts.",
        ru: "Смертельное касание. Когда переживаю урон, перемещаюсь на одну ячейку вправо.",
        "zh-cn": "死触。我在受到伤害后存活时，向右移动一格。",
      },
    },
    {
      slug: "phantoms-mask",
      name: "Phantom's Mask",
      type: "spell",
      mana: 1,
      ability: {
        en: "Move ANY character to a random space.",
        it: "Muovi QUALSIASI personaggio su uno spazio casuale.",
        es: "Mueve a CUALQUIER personaje a un espacio aleatorio.",
        fr: "Déplacez N'IMPORTE QUEL personnage vers une case aléatoire.",
        pt: "Move QUALQUER personagem para um espaço aleatório.",
        de: "Bewege EINEN BELIEBIGEN Charakter auf ein zufälliges Feld.",
        ru: "Перемещает ЛЮБОГО персонажа в случайную ячейку.",
        "zh-cn": "将任意角色移动到一个随机格子。",
      },
    },
    {
      slug: "blue-knight",
      name: "Blue Knight",
      type: "unit",
      mana: 5,
      power: 4,
      health: 4,
      ability: {
        en: "Before combat, if you are losing here, I get +2⚔️/+2❤️.",
        it: "Prima del combattimento, se qui stai perdendo, ottengo +2⚔️/+2❤️.",
        es: "Antes del combate, si vas perdiendo aquí, obtengo +2⚔️/+2❤️.",
        fr: "Avant le combat, si vous êtes en train de perdre ici, je gagne +2⚔️/+2❤️.",
        pt: "Antes do combate, se você estiver perdendo aqui, recebo +2⚔️/+2❤️.",
        de: "Wenn du hier vor dem Kampf im Rückstand bist, erhalte ich +2⚔️/+2❤️.",
        ru: "Перед боем, если вы здесь проигрываете, получаю +2⚔️/+2❤️.",
        "zh-cn": "战斗前，如果你在此处处于劣势，我获得 +2⚔️/+2❤️。",
      },
    },
  ],
  changes: {
    "ali-baba": { mana: 3, power: 2, health: 2 },
    bandersnatch: { mana: 7, power: 7, health: 7 },
    "don-quixote": { mana: 2, power: 3, health: 3 },
    dorothy: { mana: 4, power: 3, health: 3, note: lessFor("Twister Toss") },
    "dr-frank": {
      mana: 5,
      power: 2,
      health: 2,
      note: { en: "gains Rebirth", it: "ottiene Rinascita", es: "obtiene Renacer", fr: "gagne Renaissance", pt: "recebe Renascimento", de: "erhält Wiedergeburt", ru: "получает Возрождение", "zh-cn": "获得重生" },
    },
    hare: { mana: 4, power: 4, health: 1 },
    humpty: { mana: 2, power: 2, health: 1 },
    "jack-in-the-box": { mana: 3, power: 3, health: 1 },
    "lady-of-the-lake": { mana: 2, power: 2, health: 3 },
    merlin: { mana: 5, power: 5, health: 5, note: lessFor("Merlin's Prophecy") },
    "morgan-le-fay": { mana: 2, power: 1, health: 2 },
    obliterate: {
      mana: 10,
      note: { en: "9 damage instead of 10", it: "9 danni invece di 10", es: "9 de daño en vez de 10", fr: "9 dégâts au lieu de 10", pt: "9 de dano em vez de 10", de: "9 statt 10 Schaden", ru: "9 урона вместо 10", "zh-cn": "伤害从 10 点变为 9 点" },
    },
    "paul-bunyan": { mana: 8, power: 10, health: 10 },
    "phuong-hoang": { mana: 3, power: 2, health: 2 },
    "queen-of-the-night": { mana: 3, power: 3, health: 3 },
    roo: { mana: 2, power: 2, health: 3 },
    sandman: {
      mana: 2,
      power: 1,
      health: 3,
      note: {
        en: "spells cannot go below 1 mana",
        it: "le magie non scendono sotto 1 mana",
        es: "los hechizos no bajan de 1 de maná",
        fr: "les sorts ne descendent pas sous 1 mana",
        pt: "os feitiços não ficam abaixo de 1 de mana",
        de: "Zauber sinken nicht unter 1 Mana",
        ru: "заклинания не дешевле 1 маны",
        "zh-cn": "法术费用最低为 1 法力",
      },
    },
    shahrazad: { mana: 2, power: 1, health: 5 },
    toto: { mana: 1, power: 2, health: 1 },
  },
};
