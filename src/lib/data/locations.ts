import type { Locale } from "../i18n";
import type { PatchId } from "./cards";

/**
 * I LUOGHI di Origins TCG (23/09/2026).
 *
 * Ogni partita si gioca su tre luoghi, estratti da un mazzo di luoghi che cambia il tabellone: la pagina Steam
 * ufficiale parla di "100+ rotating locations that reshape the board and demand a unique strategy". Quelli registrati
 * finora sono quelli qui sotto: i 44 della demo dopo la patch del 21/09/2026,
 * dall'11/12/2026 i 22 della 0.9 e dal 16/12/2026 i 5 della 0.9.1.
 *
 * DA DOVE VENGONO I DATI. Nome ed effetto sono trascritti dal database della community World of Origins
 * (worldoforigins.fun/locations, sezione "Demo v2 2026"), l'eccezione autorizzata da Pierluigi il 15/09/2026 per i
 * DATI delle carte: i luoghi non sono in `woo-cards.json` e `npm run import:woo` non li porta, quindi stanno qui,
 * scritti a mano. Nessuna immagine viene da lì. Dal 25/09/2026 (decisione di Pierluigi) la pagina non nomina né linka
 * questa fonte: la riga in fondo a /locations dice la patch, che gli effetti italiani e spagnoli sono nostri e che i
 * luoghi non sono ancora verificati uno per uno nel gioco (`locations.source` e `notVerified` nei dizionari).
 * `verified: false` finché non si confrontano uno per uno con il gioco, come è stato fatto per le carte il
 * 22/09/2026: quando succede, si aggiorna `locationsVerified` qui sotto e si mette `verified: true`.
 *
 * LA 0.9 (08/12/2026). Cinque luoghi dell'elenco hanno l'effetto nuovo (Giant's Beacon, Gold Spinning Wheel, The Gallows,
 * The Hill, Wonderland), con i testi ufficiali letti nei file del gioco nelle otto lingue (⚔️ scritto a parole, come nelle altre
 * voci). Training Dojo non cambia effetto ma è fuori dai pool di classificata e tornei. Dall'11/12/2026 ci sono anche i luoghi
 * nuovi (Pierluigi: "perché loro hanno tutte le nuove locations e noi no"), `since: "0.9"`, e London Bridge (prima Tectonic
 * Decay), con i testi ufficiali delle otto lingue (`node scripts/game-texts.mjs --luoghi <chiavi>`). I file del gioco ne hanno
 * altri che non si vedono ancora in partita: quelli non si aggiungono. Lo dice la riga `locations.update09` dei dizionari.
 *
 * LA 0.9.1 (16/12/2026). Cinque luoghi nuovi dalle patch notes (post Steam), `since: "0.9.1"`. Nei file della 0.9 c'erano già
 * (LN0276, LN0287, LN0297, LN0318, LN0327) con i testi nelle otto lingue: si usano quelli. Dove il post dice altro vince il
 * post: "After a character is summoned" per Royal Rose Garden (nei file "When") e l'elenco delle parole chiave di Enchanted
 * Forest (nei file si chiama "The Enchanted Forest"); lì le altre lingue seguono con le parole del gioco. Da riconfrontare con
 * i file della 0.9.1. Anti-Magic Vault ha lo stesso testo, ma le abilità tolte ora sono perse per sempre.
 *
 * COME È FATTA UNA VOCE
 * - `slug`: chiave stabile, usata nell'indirizzo della pagina e nelle ancore.
 * - `name`: il nome ufficiale, in inglese come nel gioco (i nomi delle carte non si traducono).
 * - `effect`: il testo dell'effetto in inglese, italiano, spagnolo, francese (dal 07/10/2026), portoghese, tedesco e russo (dal 20/10/2026). Italiano e spagnolo sono
 *   nostri ma usano il glossario ufficiale del gioco, come i testi delle carte in `card-lore.ts` (Alla Rivelazione / Al
 *   revelar, Travolgere / Arrollar, Muovere / Mover, spazio / espacio…): vedi `docs/testi-di-gioco.md`. Il francese usa il
 *   glossario del gioco letto l'08/10/2026 (`docs/francese.md`: À la révélation, Piétinement, Déplacer, case, lieu…).
 *   Il portoghese del Brasile (dal 20/10/2026) è nostro con il glossario del gioco letto quel giorno (`docs/portoghese.md`:
 *   Ao revelar, Atropelar, Mover, espaço, local, barreira…), in terza persona come i testi delle carte ("Compra uma carta").
 *   Il tedesco (dal 20/10/2026) è nostro con il glossario del gioco letto quel giorno (`docs/tedesco.md`: Beim Aufdecken,
 *   Bei Tod, Überrennen, Kraft, Bewegen, Feld, Ort, Barriere…), all'imperativo con il du ("Ziehe eine Karte").
 *   Il russo (dal 20/10/2026) è nostro con il glossario del gioco letto quel giorno (`docs/russo.md`: При раскрытии,
 *   При смерти, Пробивной удар, Перемещение, ячейка, локация, барьер…), in terza persona come i testi delle carte
 *   («Наносит…», «Призывает…»), l'imperativo col «вы» solo per «Возьмите», «Сбросьте», «Выберите».
 *   Il cinese semplificato (dal 04/11/2026, chiave `"zh-cn"`) è nostro con il glossario provvisorio di `docs/cinese.md`
 *   (揭示时, 死亡时, 践踏, 移动, 格位, 地点, 屏障…), in terza persona come i testi delle carte, l'imperativo solo per
 *   pescare e scartare («抽一张牌», «弃掉…»).
 * - `tags`: come si comporta il luogo, per i filtri della pagina. Un luogo può averne più d'uno.
 * - `cards`: slug delle carte del nostro database citate dall'effetto, per i collegamenti incrociati.
 */

export type L10n = Record<Locale, string>;

/**
 * Famiglie di effetti, per filtrare l'elenco. Sono una classificazione nostra, come le saghe delle carte: il
 * gioco non le espone.
 */
export const locationTags = ["damage", "mana", "cards", "move", "summon", "buff", "destroy", "barrier", "keyword", "ability"] as const;
export type LocationTag = (typeof locationTags)[number];

export const locationTagLabels: Record<LocationTag, L10n> = {
  damage: { en: "Damage", it: "Danni", es: "Daño", fr: "Dégâts", pt: "Dano", de: "Schaden", ru: "Урон", "zh-cn": "伤害" },
  mana: { en: "Mana and costs", it: "Mana e costi", es: "Maná y costes", fr: "Mana et coûts", pt: "Mana e custos", de: "Mana und Kosten", ru: "Мана и стоимость", "zh-cn": "法力与费用" },
  cards: { en: "Draw and discard", it: "Pesca e scarto", es: "Robo y descarte", fr: "Pioche et défausse", pt: "Compra e descarte", de: "Ziehen und Abwerfen", ru: "Добор и сброс", "zh-cn": "抽牌与弃牌" },
  move: { en: "Movement", it: "Movimento", es: "Movimiento", fr: "Déplacement", pt: "Movimento", de: "Bewegung", ru: "Перемещение", "zh-cn": "移动" },
  summon: { en: "Summons and copies", it: "Evocazioni e copie", es: "Invocaciones y copias", fr: "Invocations et copies", pt: "Invocações e cópias", de: "Beschwörungen und Kopien", ru: "Призыв и копии", "zh-cn": "召唤与复制" },
  buff: { en: "Buffs and debuffs", it: "Potenziamenti", es: "Mejoras y penalizaciones", fr: "Bonus et malus", pt: "Bônus e penalidades", de: "Buffs und Debuffs", ru: "Усиления и ослабления", "zh-cn": "增益与减益" },
  destroy: { en: "Destruction", it: "Distruzione", es: "Destrucción", fr: "Destruction", pt: "Destruição", de: "Zerstörung", ru: "Уничтожение", "zh-cn": "消灭" },
  barrier: { en: "Barriers", it: "Barriere", es: "Barreras", fr: "Barrières", pt: "Barreiras", de: "Barrieren", ru: "Барьеры", "zh-cn": "屏障" },
  keyword: { en: "Granted keywords", it: "Parole chiave", es: "Palabras clave otorgadas", fr: "Mots-clés accordés", pt: "Palavras-chave concedidas", de: "Verliehene Schlüsselwörter", ru: "Выдаваемые ключевые слова", "zh-cn": "赋予的关键词" },
  ability: { en: "Abilities", it: "Abilità", es: "Habilidades", fr: "Capacités", pt: "Habilidades", de: "Fähigkeiten", ru: "Способности", "zh-cn": "能力" },
};

export type GameLocation = {
  slug: string;
  name: string;
  effect: L10n;
  tags: LocationTag[];
  cards?: string[];
  /** La patch con cui il luogo è entrato nel gioco, se è recente: pastiglia e filtro «Nuovi» di /locations. */
  since?: PatchId;
  /** L'ultima patch che ha cambiato un luogo già esistente (effetto, nome, rarità, pool), dalle patch notes: segnalino NEW. */
  changed?: PatchId;
};

/** Ultimo confronto dei luoghi con il gioco: data e numero. Finché è `null` i dati vengono solo da World of Origins. */
export const locationsVerified: { date: string; count: number } | null = null;

/** Versione del gioco a cui si riferisce questo elenco (etichetta `patchLabel` della patch corrispondente). */
export const locationsPatch: PatchId = "0.9.1";

export const locations: GameLocation[] = [
  {
    slug: "amplifying-amphitheatre",
    name: "Amplifying Amphitheatre",
    effect: { en: "ALL damage here is doubled.", it: "TUTTI i danni qui sono raddoppiati.", es: "Aquí se duplica TODO el daño.", fr: "TOUS les dégâts ici sont doublés.", pt: "TODO o dano aqui é duplicado.", de: "Hier wird ALLER Schaden verdoppelt.", ru: "ВЕСЬ урон здесь удваивается.", "zh-cn": "此处所有伤害翻倍。" },
    tags: ["damage"],
  },
  {
    slug: "anti-magic-vault",
    name: "Anti-Magic Vault",
    // testo uguale, ma dalla 0.9.1 le abilità perse non tornano più (patch notes, "Ability Removal Is Now Permanent")
    changed: "0.9.1",
    effect: { en: "Characters here lose all abilities.", it: "I personaggi qui perdono tutte le abilità.", es: "Los personajes de aquí pierden todas sus habilidades.", fr: "Les personnages ici perdent toutes leurs capacités.", pt: "Os personagens aqui perdem todas as habilidades.", de: "Charaktere hier verlieren alle Fähigkeiten.", ru: "Персонажи здесь теряют все способности.", "zh-cn": "此处的角色失去所有能力。" },
    tags: ["ability"],
  },
  {
    slug: "arcane-leyline",
    name: "Arcane Leyline",
    effect: { en: "Both players get +2 mana this round.", it: "Entrambi i giocatori ottengono +2 mana in questo round.", es: "Ambos jugadores obtienen +2 maná esta ronda.", fr: "Les deux joueurs obtiennent +2 mana cette manche.", pt: "Os dois jogadores recebem +2 de mana nesta rodada.", de: "Beide Spieler erhalten in dieser Runde +2 Mana.", ru: "Оба игрока получают +2 маны в этом раунде.", "zh-cn": "本回合双方玩家获得 +2 法力。" },
    tags: ["mana"],
  },
  {
    slug: "ashen-grove",
    name: "Ashen Grove",
    effect: {
      en: "When you play a character here, discard your rightmost card then draw a card.",
      it: "Quando giochi un personaggio qui, scarta la carta più a destra e poi pesca una carta.",
      es: "Cuando juegas un personaje aquí, descarta tu carta más a la derecha y luego roba una carta.",
      fr: "Quand vous jouez un personnage ici, défaussez votre carte la plus à droite, puis piochez une carte.",
      pt: "Quando você joga um personagem aqui, descarta a sua carta mais à direita e depois compra uma carta.",
      de: "Wenn du hier einen Charakter spielst, wirf deine Karte ganz rechts ab und ziehe dann eine Karte.",
      ru: "Когда вы играете здесь персонажа, сбросьте свою самую правую карту, затем возьмите карту.", "zh-cn": "当你在此处打出一个角色时，弃掉你最右边的牌，然后抽一张牌。",
    },
    tags: ["cards"],
  },
  {
    slug: "ballroom",
    name: "Ballroom",
    effect: {
      en: "After combat, return a random character here to it's owner's hand for both players.",
      it: "Dopo il combattimento, riporta un personaggio casuale qui nella mano del suo proprietario, per entrambi i giocatori.",
      es: "Después del combate, devuelve un personaje aleatorio de aquí a la mano de su dueño, para ambos jugadores.",
      fr: "Après le combat, renvoyez un personnage aléatoire ici dans la main de son propriétaire, pour les deux joueurs.",
      pt: "Depois do combate, devolve um personagem aleatório daqui à mão do seu dono, para os dois jogadores.",
      de: "Nach dem Kampf: Bringe für beide Spieler einen zufälligen Charakter von hier auf die Hand seines Besitzers zurück.",
      ru: "После боя возвращает случайного персонажа отсюда в руку владельца — для обоих игроков.", "zh-cn": "战斗后，双方玩家各将此处一个随机角色移回其拥有者的手牌。",
    },
    tags: ["move"],
  },
  {
    slug: "bandersnatch-burrow",
    name: "Bandersnatch Burrow",
    effect: {
      en: "After you play a character here, there is a 10% chance it will transform into a Bandersnatch this round.",
      it: "Dopo che giochi un personaggio qui, c'è il 10% di probabilità che si trasformi in un Bandersnatch in questo round.",
      es: "Después de jugar un personaje aquí, hay un 10 % de probabilidad de que se transforme en un Bandersnatch esta ronda.",
      fr: "Après que vous avez joué un personnage ici, il a 10 % de chances de se transformer en Bandersnatch cette manche.",
      pt: "Depois de você jogar um personagem aqui, há 10% de chance de ele se transformar em um Bandersnatch nesta rodada.",
      de: "Nachdem du hier einen Charakter gespielt hast, verwandelt er sich mit 10 % Wahrscheinlichkeit in dieser Runde in einen Bandersnatch.",
      ru: "После того как вы сыграете здесь персонажа, с вероятностью 10% он превращается в Bandersnatch в этом раунде.", "zh-cn": "当你在此处打出一个角色后，它有 10% 的几率在本回合变形为 Bandersnatch。",
    },
    tags: ["summon"],
    cards: ["bandersnatch"],
  },
  {
    slug: "berserkers-ring",
    name: "Berserker's Ring",
    effect: { en: "When a character here survives damage, it gets +2 power.", it: "Quando un personaggio sopravvive a un danno qui, ottiene +2 potenza.", es: "Cuando un personaje sobrevive a un daño aquí, obtiene +2 de poder.", fr: "Quand un personnage survit à des dégâts ici, il gagne +2 puissance.", pt: "Quando um personagem sobrevive a dano aqui, ele recebe +2 de Poder.", de: "Wenn ein Charakter hier Schaden überlebt, erhält er +2 Kraft.", ru: "Когда персонаж здесь переживает урон, он получает +2 к Силе.", "zh-cn": "当此处的角色承受伤害后存活时，它获得 +2 力量。" },
    tags: ["buff", "damage"],
    since: "0.9",
  },
  {
    slug: "blessed-grounds",
    name: "Blessed Grounds",
    effect: { en: "When a Good character is played here, it gets Shield.", it: "Quando un personaggio Buono viene giocato qui, ottiene Scudo.", es: "Cuando un personaje Bueno es jugado aquí, obtiene Escudo.", fr: "Quand un personnage Bon est joué ici, il obtient Bouclier.", pt: "Quando um personagem Bom é jogado aqui, recebe Escudo.", de: "Wenn hier ein guter Charakter gespielt wird, erhält er Schild.", ru: "Когда здесь играют Доброго персонажа, он получает Щит.", "zh-cn": "当一个善良角色在此处被打出时，它获得护盾。" },
    tags: ["keyword"],
  },
  {
    slug: "breadcrumb-trail",
    name: "Breadcrumb Trail",
    effect: { en: "The first character you play here gets Double Attack.", it: "Il primo personaggio che giochi qui ottiene Doppio attacco.", es: "El primer personaje que juegues aquí obtiene Ataque doble.", fr: "Le premier personnage que vous jouez ici gagne Double attaque.", pt: "O primeiro personagem que você jogar aqui recebe Ataque duplo.", de: "Der erste Charakter, den du hier spielst, erhält Doppelangriff.", ru: "Первый персонаж, которого вы играете здесь, получает Двойную атаку.", "zh-cn": "你在此处打出的第一个角色获得双重攻击。" },
    tags: ["keyword"],
    since: "0.9",
  },
  {
    slug: "broken-gate",
    name: "Broken Gate",
    effect: { en: "Barriers here regenerate with 10 health instead of 40 health.", it: "Le barriere qui si rigenerano con 10 salute invece di 40.", es: "Las barreras de aquí se regeneran con 10 de salud en lugar de 40.", fr: "Les barrières ici se régénèrent avec 10 Santé au lieu de 40.", pt: "As barreiras aqui se regeneram com 10 de Vida em vez de 40.", de: "Barrieren hier regenerieren sich mit 10 Leben statt mit 40 Leben.", ru: "Барьеры здесь восстанавливаются с 10 Здоровья вместо 40.", "zh-cn": "此处的屏障以 10 点生命值而不是 40 点生命值重生。" },
    tags: ["barrier"],
  },
  {
    slug: "broom-closet",
    name: "Broom Closet",
    effect: { en: "When you play a spell, allies here get +1/+1.", it: "Quando giochi una magia, gli alleati qui ottengono +1/+1.", es: "Cuando juegas un hechizo, los aliados de aquí obtienen +1/+1.", fr: "Quand vous jouez un sort, les alliés ici obtiennent +1/+1.", pt: "Quando você joga um feitiço, os aliados aqui recebem +1/+1.", de: "Wenn du einen Zauber spielst, erhalten deine Verbündeten hier +1/+1.", ru: "Когда вы разыгрываете заклинание, союзники здесь получают +1/+1.", "zh-cn": "当你打出一个法术时，此处的友方角色获得 +1/+1。" },
    tags: ["buff"],
  },
  {
    slug: "burial-grounds",
    name: "Burial Grounds",
    effect: { en: "On Death abilities happen twice here.", it: "Le abilità Alla Morte avvengono due volte qui.", es: "Las habilidades Al morir ocurren dos veces aquí.", fr: "Les capacités À la mort se produisent deux fois ici.", pt: "As habilidades Ao morrer acontecem duas vezes aqui.", de: "Fähigkeiten Bei Tod werden hier zweimal ausgelöst.", ru: "Способности При смерти здесь срабатывают дважды.", "zh-cn": "死亡时能力在此处触发两次。" },
    tags: ["ability"],
  },
  {
    slug: "burnturn-arena",
    name: "Burnturn Arena",
    effect: { en: "After combat, deal 1 damage to ALL characters here.", it: "Dopo il combattimento, infliggi 1 danno a TUTTI i personaggi qui.", es: "Después del combate, inflige 1 de daño a TODOS los personajes de aquí.", fr: "Après le combat, infligez 1 dégât à TOUS les personnages ici.", pt: "Depois do combate, causa 1 de dano a TODOS os personagens aqui.", de: "Nach dem Kampf: Füge ALLEN Charakteren hier 1 Schaden zu.", ru: "После боя наносит 1 урон ВСЕМ персонажам здесь.", "zh-cn": "战斗后，对此处所有角色造成 1 点伤害。" },
    tags: ["damage"],
  },
  {
    slug: "camelot-courtyard",
    name: "Camelot Courtyard",
    effect: { en: "When a character enters play here, it gets +1/+1.", it: "Quando un personaggio entra in gioco qui, ottiene +1/+1.", es: "Cuando un personaje entra en juego aquí, obtiene +1/+1.", fr: "Quand un personnage entre en jeu ici, il gagne +1/+1.", pt: "Quando um personagem entra em jogo aqui, ele recebe +1/+1.", de: "Wenn hier ein Charakter ins Spiel kommt, erhält er +1/+1.", ru: "Когда персонаж входит в игру здесь, он получает +1/+1.", "zh-cn": "当角色在此处进入战场时，它获得 +1/+1。" },
    tags: ["buff"],
    since: "0.9",
  },
  {
    slug: "castle-frankenstein",
    name: "Castle Frankenstein",
    effect: { en: "Give the first character you play here Rebirth.", it: "Dai Rinascita al primo personaggio che giochi qui.", es: "Da Renacer al primer personaje que juegues aquí.", fr: "Donnez Renaissance au premier personnage que vous jouez ici.", pt: "Dá Renascimento ao primeiro personagem que você jogar aqui.", de: "Gib dem ersten Charakter, den du hier spielst, Wiedergeburt.", ru: "Даёт Возрождение первому персонажу, которого вы играете здесь.", "zh-cn": "使你在此处打出的第一个角色获得重生。" },
    tags: ["keyword"],
    since: "0.9",
  },
  {
    slug: "castle-in-the-clouds",
    name: "Castle in the Clouds",
    effect: { en: "Cards that cost 7 or more cost 1 less to play.", it: "Le carte che costano 7 o più costano 1 in meno da giocare.", es: "Las cartas de coste 7 o más cuestan 1 menos.", fr: "Les cartes qui coûtent 7 ou plus coûtent 1 de moins.", pt: "As cartas que custam 7 ou mais custam 1 menos ao serem jogadas.", de: "Karten, die 7 oder mehr kosten, kosten beim Ausspielen 1 weniger.", ru: "Карты стоимостью 7 или больше стоят на 1 меньше.", "zh-cn": "费用为 7 或更高的牌打出时费用减少 1。" },
    tags: ["mana"],
  },
  {
    slug: "cloning-lab",
    name: "Cloning Lab",
    effect: {
      en: "After you play a character here, fill your spaces here with copies of it.",
      it: "Dopo che giochi un personaggio qui, riempi i tuoi spazi qui con sue copie.",
      es: "Después de jugar un personaje aquí, llena tus espacios de esta ubicación con copias suyas.",
      fr: "Après que vous avez joué un personnage ici, remplissez vos cases ici avec des copies de celui-ci.",
      pt: "Depois de você jogar um personagem aqui, preenche os seus espaços aqui com cópias dele.",
      de: "Nachdem du hier einen Charakter gespielt hast, fülle deine Felder hier mit Kopien davon.",
      ru: "После того как вы сыграете здесь персонажа, заполняет ваши ячейки здесь его копиями.", "zh-cn": "当你在此处打出一个角色后，用它的复制填满你在此处的格位。",
    },
    tags: ["summon"],
  },
  {
    slug: "conveyor-belt",
    name: "Conveyor Belt",
    effect: { en: "After combat, move all characters here to the right one space.", it: "Dopo il combattimento, muovi tutti i personaggi qui di uno spazio a destra.", es: "Después del combate, mueve a todos los personajes de aquí un espacio a la derecha.", fr: "Après le combat, déplacez tous les personnages ici d'une case vers la droite.", pt: "Depois do combate, move todos os personagens aqui um espaço para a direita.", de: "Nach dem Kampf: Bewege alle Charaktere hier um ein Feld nach rechts.", ru: "После боя перемещает всех персонажей здесь на одну ячейку вправо.", "zh-cn": "战斗后，将此处所有角色向右移动一格。" },
    tags: ["move"],
  },
  {
    slug: "darkwood-trail",
    name: "Darkwood Trail",
    effect: { en: "After a character is revealed here, move a random enemy here to another random location.", it: "Dopo che un personaggio viene rivelato qui, sposta un nemico a caso da qui in un altro luogo a caso.", es: "Después de que se revela un personaje aquí, mueve un enemigo al azar de aquí a otra ubicación al azar.", fr: "Après qu'un personnage est révélé ici, déplacez un ennemi au hasard d'ici vers un autre lieu au hasard.", pt: "Depois que um personagem é revelado aqui, move um inimigo aleatório daqui para outro local aleatório.", de: "Nachdem hier ein Charakter aufgedeckt wurde, bewege einen zufälligen Gegner von hier an einen anderen zufälligen Ort.", ru: "После того как персонаж раскрыт здесь, перемещает случайного врага отсюда в другую случайную локацию.", "zh-cn": "在角色于此处被展示后，将此处的一个随机敌方角色移动到另一个随机地点。" },
    tags: ["move"],
    since: "0.9",
  },
  {
    slug: "echo-cavern",
    name: "Echo Cavern",
    effect: { en: "Summon a copy of the first character you play here to another random location.", it: "Evoca una copia del primo personaggio che giochi qui in un altro luogo casuale.", es: "Invoca una copia del primer personaje que juegues aquí en otra ubicación aleatoria.", fr: "Invoquez une copie du premier personnage que vous jouez ici à un autre lieu aléatoire.", pt: "Invoca uma cópia do primeiro personagem que você jogar aqui em outro local aleatório.", de: "Beschwöre eine Kopie des ersten Charakters, den du hier spielst, an einem anderen zufälligen Ort.", ru: "Призывает копию первого персонажа, которого вы играете здесь, в другой случайной локации.", "zh-cn": "在另一个随机地点召唤一个你在此处打出的第一个角色的复制。" },
    tags: ["summon"],
    since: "0.9",
  },
  {
    slug: "enchanted-forest",
    name: "Enchanted Forest",
    effect: { en: "After a character is played here, it gains a random keyword (Shield, Rebirth, Trample, Deathtouch, Defender, Snipe, First Strike, Double Attack, or Move).", it: "Dopo che un personaggio viene giocato qui, ottiene una parola chiave a caso (Scudo, Rinascita, Travolgere, Tocco letale, Difensore, Tiro di precisione, Primo colpo, Doppio attacco o Muovere).", es: "Después de que se juega un personaje aquí, obtiene una palabra clave al azar (Escudo, Renacer, Arrollar, Toque mortal, Defensor, Disparo certero, Primer golpe, Ataque doble o Mover).", fr: "Après qu'un personnage est joué ici, il gagne un mot-clé au hasard (Bouclier, Renaissance, Piétinement, Contact mortel, Défenseur, Tir de précision, Première frappe, Double attaque ou Déplacer).", pt: "Depois que um personagem é jogado aqui, ele recebe uma palavra-chave aleatória (Escudo, Renascimento, Atropelar, Toque mortífero, Defensor, Tiro certeiro, Primeiro golpe, Ataque duplo ou Mover).", de: "Nachdem hier ein Charakter gespielt wurde, erhält er ein zufälliges Schlüsselwort (Schild, Wiedergeburt, Überrennen, Todesberührung, Verteidiger, Präzisionsschuss, Erstschlag, Doppelangriff oder Bewegen).", ru: "После того как персонаж сыгран здесь, он получает случайное ключевое слово (Щит, Возрождение, Пробивной удар, Смертельное касание, Защитник, Меткий выстрел, Первый удар, Двойная атака или Перемещение).", "zh-cn": "在角色于此处被打出后，它获得一个随机关键字（护盾、重生、践踏、死触、守护者、狙击、先攻、双重攻击或移动）。" },
    tags: ["keyword"],
    since: "0.9.1",
  },
  {
    slug: "field-of-mice",
    name: "Field of Mice",
    effect: { en: "After a character enters play here, stun it.", it: "Dopo che un personaggio entra in gioco qui, stordiscilo.", es: "Después de que un personaje entra en juego aquí, atúrdelo.", fr: "Après qu'un personnage entre en jeu ici, étourdissez-le.", pt: "Depois de um personagem entrar em jogo aqui, atordoa-o.", de: "Nachdem ein Charakter hier ins Spiel gekommen ist, betäube ihn.", ru: "После того как персонаж входит в игру здесь, оглушает его.", "zh-cn": "当一个角色在此处进场后，眩晕它。" },
    tags: ["ability"],
  },
  {
    slug: "foot-race",
    name: "Foot Race",
    effect: { en: "Characters here have power equal to their health.", it: "I personaggi qui hanno potenza pari alla loro salute.", es: "Los personajes de aquí tienen poder igual a su salud.", fr: "Les personnages ici ont une puissance égale à leur Santé.", pt: "Os personagens aqui têm Poder igual à sua Vida.", de: "Charaktere hier haben Kraft in Höhe ihres Lebens.", ru: "Сила персонажей здесь равна их Здоровью.", "zh-cn": "此处角色的力量等同于其生命值。" },
    tags: ["buff"],
    since: "0.9",
  },
  {
    slug: "giants-beacon",
    name: "Giant's Beacon",
    changed: "0.9",
    effect: { en: "Draw your highest-cost card. Set its cost to 5.", it: "Pesca la tua carta con il costo più alto. Imposta il suo costo a 5.", es: "Roba tu carta de mayor coste. Fija su coste a 5.", fr: "Piochez votre carte au coût le plus élevé. Fixez son coût à 5.", pt: "Compra a sua carta de maior custo. Define o seu custo como 5.", de: "Ziehe deine Karte mit den höchsten Kosten. Setze ihre Kosten auf 5.", ru: "Возьмите свою карту с наибольшей стоимостью. Её стоимость становится 5.", "zh-cn": "抽出你费用最高的卡牌。将其费用设为 5。" },
    tags: ["cards", "mana"],
  },
  {
    slug: "goblin-market",
    name: "Goblin Market",
    effect: { en: "On round 4, all cards cost 5 mana to play.", it: "Nel turno 4, tutte le carte costano 5 mana da giocare.", es: "En el turno 4, todas las cartas cuestan 5 de maná.", fr: "Au tour 4, toutes les cartes coûtent 5 mana à jouer.", pt: "Na rodada 4, todas as cartas custam 5 de mana para serem jogadas.", de: "In Runde 4 kosten alle Karten 5 Mana.", ru: "В 4-м раунде все карты стоят 5 маны.", "zh-cn": "第 4 回合，所有卡牌的费用变为 5 点法力。" },
    tags: ["mana"],
    since: "0.9",
  },
  {
    slug: "godmothers-cottage",
    name: "Godmother's Cottage",
    effect: { en: "The first character you play here gets +3/+3.", it: "Il primo personaggio che giochi qui ottiene +3/+3.", es: "El primer personaje que juegues aquí obtiene +3/+3.", fr: "Le premier personnage que vous jouez ici gagne +3/+3.", pt: "O primeiro personagem que você jogar aqui recebe +3/+3.", de: "Der erste Charakter, den du hier spielst, erhält +3/+3.", ru: "Первый персонаж, которого вы играете здесь, получает +3/+3.", "zh-cn": "你在此处打出的第一个角色获得 +3/+3。" },
    tags: ["buff"],
    since: "0.9",
  },
  {
    slug: "gold-spinning-wheel",
    name: "Gold Spinning Wheel",
    changed: "0.9",
    effect: { en: "Spells cost 1 less to play.", it: "Le magie costano 1 in meno da giocare.", es: "Los hechizos cuestan 1 menos al jugarlos.", fr: "Les sorts coûtent 1 de moins à jouer.", pt: "Os feitiços custam 1 menos ao serem jogados.", de: "Zauber kosten 1 weniger.", ru: "Заклинания стоят на 1 меньше.", "zh-cn": "法术费用减少 1 点。" },
    tags: ["mana"],
  },
  {
    slug: "grendels-mere",
    name: "Grendel's Mere",
    effect: { en: "After combat, draw a card if you have a damaged character here.", it: "Dopo il combattimento, pesca una carta se hai un personaggio danneggiato qui.", es: "Después del combate, roba una carta si tienes un personaje dañado aquí.", fr: "Après le combat, piochez une carte si vous avez un personnage blessé ici.", pt: "Depois do combate, compra uma carta se você tiver um personagem danificado aqui.", de: "Ziehe nach dem Kampf eine Karte, wenn du hier einen beschädigten Charakter hast.", ru: "После боя возьмите карту, если у вас здесь есть повреждённый персонаж.", "zh-cn": "战斗后，如果你在此处有已受伤的角色，抽一张牌。" },
    tags: ["cards"],
    since: "0.9",
  },
  {
    slug: "hero-emerges",
    name: "Hero Emerges",
    effect: { en: "Draw your legendary card. If you can't, draw a card instead.", it: "Pesca la tua carta Leggendaria. Se non puoi, pesca una carta qualsiasi.", es: "Roba tu carta Legendaria. Si no puedes, roba una carta en su lugar.", fr: "Piochez votre carte Légendaire. Si vous ne pouvez pas, piochez une carte à la place.", pt: "Compra a sua carta Lendária. Se não puder, compra uma carta em vez disso.", de: "Ziehe deine Legendäre Karte. Wenn das nicht geht, ziehe stattdessen eine Karte.", ru: "Возьмите свою Легендарную карту. Если не можете, вместо этого возьмите карту.", "zh-cn": "抽出你的传说卡。如果不能，改为抽一张牌。" },
    tags: ["cards"],
  },
  {
    slug: "human-cannon",
    name: '"Human" Cannon',
    effect: {
      en: "When you play a character here, destroy it and deal damage equal to its power to the opponent's barrier.",
      it: "Quando giochi un personaggio qui, distruggilo e infliggi danni pari alla sua potenza alla barriera avversaria.",
      es: "Cuando juegas un personaje aquí, destrúyelo e inflige a la barrera del oponente un daño igual a su poder.",
      fr: "Quand vous jouez un personnage ici, détruisez-le et infligez des dégâts égaux à sa puissance à la barrière de l'adversaire.",
      pt: "Quando você joga um personagem aqui, destrói-o e causa dano igual ao Poder dele à barreira do oponente.",
      de: "Wenn du hier einen Charakter spielst, zerstöre ihn und füge der gegnerischen Barriere Schaden in Höhe seiner Kraft zu.",
      ru: "Когда вы играете здесь персонажа, уничтожает его и наносит барьеру противника урон, равный его Силе.", "zh-cn": "当你在此处打出一个角色时，消灭它，并对对手的屏障造成等同于其力量的伤害。",
    },
    tags: ["destroy", "barrier", "damage"],
  },
  {
    slug: "hundred-acre-woods",
    name: "Hundred Acre Woods",
    effect: { en: "Summon Christopher Robin here for both players.", it: "Evoca Christopher Robin qui per entrambi i giocatori.", es: "Invoca a Christopher Robin aquí para ambos jugadores.", fr: "Invoquez Christopher Robin ici pour les deux joueurs.", pt: "Invoca Christopher Robin aqui para os dois jogadores.", de: "Beschwöre hier für beide Spieler Christopher Robin.", ru: "Призывает сюда Christopher Robin для обоих игроков.", "zh-cn": "为双方玩家在此处召唤 Christopher Robin。" },
    tags: ["summon"],
    cards: ["christopher-robin"],
  },
  {
    slug: "junkyard",
    name: "Junkyard",
    effect: { en: "Both players discard a random card.", it: "Entrambi i giocatori scartano una carta casuale.", es: "Ambos jugadores descartan una carta aleatoria.", fr: "Les deux joueurs défaussent une carte aléatoire.", pt: "Os dois jogadores descartam uma carta aleatória.", de: "Beide Spieler werfen eine zufällige Karte ab.", ru: "Оба игрока сбрасывают случайную карту.", "zh-cn": "双方玩家各随机弃一张牌。" },
    tags: ["cards"],
  },
  {
    slug: "knowledge-vault",
    name: "Knowledge Vault",
    effect: { en: "The first player to fill this location draws a card.", it: "Il primo giocatore che riempie questo luogo pesca una carta.", es: "El primer jugador que llene esta ubicación roba una carta.", fr: "Le premier joueur qui remplit ce lieu pioche une carte.", pt: "O primeiro jogador a preencher este local compra uma carta.", de: "Der Spieler, der diesen Ort als Erster füllt, zieht eine Karte.", ru: "Первый игрок, заполнивший эту локацию, берёт карту.", "zh-cn": "第一个填满这个地点的玩家抽一张牌。" },
    tags: ["cards"],
  },
  {
    slug: "lake-sanctuary",
    name: "Lake Sanctuary",
    effect: { en: "The first character you play here gets Shield.", it: "Il primo personaggio che giochi qui ottiene Scudo.", es: "El primer personaje que juegues aquí obtiene Escudo.", fr: "Le premier personnage que vous jouez ici gagne Bouclier.", pt: "O primeiro personagem que você jogar aqui recebe Escudo.", de: "Der erste Charakter, den du hier spielst, erhält Schild.", ru: "Первый персонаж, которого вы играете здесь, получает Щит.", "zh-cn": "你在此处打出的第一个角色获得护盾。" },
    tags: ["keyword"],
    since: "0.9",
  },
  {
    slug: "london-bridge",
    name: "London Bridge",
    changed: "0.9",
    effect: { en: "After combat, deal 1 damage to both barriers here.", it: "Dopo il combattimento, infliggi 1 danno a entrambe le barriere qui.", es: "Después del combate, inflige 1 de daño a ambas barreras aquí.", fr: "Après le combat, infligez 1 dégât aux deux barrières ici.", pt: "Depois do combate, causa 1 de dano a ambas as barreiras aqui.", de: "Füge nach dem Kampf beiden Barrieren hier 1 Schaden zu.", ru: "После боя наносит 1 урон обоим барьерам здесь.", "zh-cn": "战斗后，对此处双方的屏障各造成 1 点伤害。" },
    tags: ["barrier", "damage"],
  },
  {
    slug: "mana-battery",
    name: "Mana Battery",
    effect: { en: "Keep your leftover mana between rounds.", it: "Conservi il mana avanzato da un round all'altro.", es: "Conserva tu maná sobrante entre rondas.", fr: "Vous conservez votre mana restant d'une manche à l'autre.", pt: "Você mantém a mana que sobra de uma rodada para a outra.", de: "Behalte dein übriges Mana von Runde zu Runde.", ru: "Неизрасходованная мана сохраняется между раундами.", "zh-cn": "回合之间保留你剩余的法力。" },
    tags: ["mana"],
  },
  {
    slug: "midnight-belltower",
    name: "Midnight Belltower",
    effect: { en: "At the start of Round 5, return all characters here to their owners' hands.", it: "All'inizio del turno 5, riporta tutti i personaggi qui nelle mani dei loro proprietari.", es: "Al inicio del turno 5, devuelve todos los personajes de aquí a las manos de sus dueños.", fr: "Au début du tour 5, renvoyez tous les personnages d'ici dans les mains de leurs propriétaires.", pt: "No início da rodada 5, devolve todos os personagens daqui às mãos dos seus donos.", de: "Gib am Anfang von Runde 5 alle Charaktere hier auf die Hände ihrer Besitzer zurück.", ru: "В начале раунда 5 возвращает всех персонажей здесь в руки их владельцев.", "zh-cn": "第 5 回合开始时，将此处所有角色送回各自拥有者的手牌。" },
    tags: ["cards", "move"],
    since: "0.9.1",
  },
  {
    slug: "mirror-dimension",
    name: "Mirror Dimension",
    effect: { en: "On Reveal abilities happen twice here.", it: "Le abilità Alla Rivelazione avvengono due volte qui.", es: "Las habilidades Al revelar ocurren dos veces aquí.", fr: "Les capacités À la révélation se produisent deux fois ici.", pt: "As habilidades Ao revelar acontecem duas vezes aqui.", de: "Fähigkeiten Beim Aufdecken werden hier zweimal ausgelöst.", ru: "Способности При раскрытии здесь срабатывают дважды.", "zh-cn": "揭示时能力在此处触发两次。" },
    tags: ["ability"],
  },
  {
    slug: "musketeer-manor",
    name: "Musketeer Manor",
    effect: { en: "The first character you play here gets First Strike.", it: "Il primo personaggio che giochi qui ottiene Primo colpo.", es: "El primer personaje que juegues aquí obtiene Primer golpe.", fr: "Le premier personnage que vous jouez ici gagne Première frappe.", pt: "O primeiro personagem que você jogar aqui recebe Primeiro golpe.", de: "Der erste Charakter, den du hier spielst, erhält Erstschlag.", ru: "Первый персонаж, которого вы играете здесь, получает Первый удар.", "zh-cn": "你在此处打出的第一个角色获得先攻。" },
    tags: ["keyword"],
    since: "0.9",
  },
  {
    slug: "nostradamus-call",
    name: "Nostradamus' Call",
    effect: { en: "At the start of round 6, destroy both players' decks.", it: "All'inizio del round 6, distruggi i mazzi di entrambi i giocatori.", es: "Al comienzo de la ronda 6, destruye los mazos de ambos jugadores.", fr: "Au début de la manche 6, détruisez les decks des deux joueurs.", pt: "No início da rodada 6, destrói os decks dos dois jogadores.", de: "Zu Beginn von Runde 6: Zerstöre die Decks beider Spieler.", ru: "В начале 6-го раунда уничтожает колоды обоих игроков.", "zh-cn": "第 6 回合开始时，消灭双方玩家的卡组。" },
    tags: ["cards", "destroy"],
  },
  {
    slug: "nottingham-battlements",
    name: "Nottingham Battlements",
    effect: { en: "The first character you play here gets Snipe 2.", it: "Il primo personaggio che giochi qui ottiene Tiro di precisione 2.", es: "El primer personaje que juegues aquí obtiene Disparo certero 2.", fr: "Le premier personnage que vous jouez ici gagne Tir de précision 2.", pt: "O primeiro personagem que você jogar aqui recebe Tiro certeiro 2.", de: "Der erste Charakter, den du hier spielst, erhält Präzisionsschuss 2.", ru: "Первый персонаж, которого вы играете здесь, получает Меткий выстрел 2.", "zh-cn": "你在此处打出的第一个角色获得狙击 2。" },
    tags: ["keyword", "barrier"],
    since: "0.9.1",
  },
  {
    slug: "open-meadow",
    name: "Open Meadow",
    effect: { en: "When a character enters play here, it gets Move.", it: "Quando un personaggio entra in gioco qui, ottiene Muovere.", es: "Cuando un personaje entra en juego aquí, obtiene Mover.", fr: "Quand un personnage entre en jeu ici, il obtient Déplacer.", pt: "Quando um personagem entra em jogo aqui, recebe Mover.", de: "Wenn ein Charakter hier ins Spiel kommt, erhält er Bewegen.", ru: "Когда персонаж входит в игру здесь, он получает Перемещение.", "zh-cn": "当一个角色在此处进场时，它获得移动。" },
    tags: ["keyword", "move"],
  },
  {
    slug: "overloaded-circuit",
    name: "Overloaded Circuit",
    effect: {
      en: "The first player to fill this location deals 5 damage to the opponent's barrier here.",
      it: "Il primo giocatore che riempie questo luogo infligge 5 danni alla barriera avversaria qui.",
      es: "El primer jugador que llene esta ubicación inflige aquí 5 de daño a la barrera del oponente.",
      fr: "Le premier joueur qui remplit ce lieu inflige 5 dégâts à la barrière de l'adversaire ici.",
      pt: "O primeiro jogador a preencher este local causa 5 de dano à barreira do oponente aqui.",
      de: "Der Spieler, der diesen Ort als Erster füllt, fügt der gegnerischen Barriere hier 5 Schaden zu.",
      ru: "Первый игрок, заполнивший эту локацию, наносит 5 урона барьеру противника здесь.", "zh-cn": "第一个填满这个地点的玩家对此处对手的屏障造成 5 点伤害。",
    },
    tags: ["barrier", "damage"],
  },
  {
    slug: "poison-apple-orchard",
    name: "Poison Apple Orchard",
    effect: { en: "The first character you play here gets Deathtouch.", it: "Il primo personaggio che giochi qui ottiene Tocco letale.", es: "El primer personaje que juegues aquí obtiene Toque mortal.", fr: "Le premier personnage que vous jouez ici gagne Contact mortel.", pt: "O primeiro personagem que você jogar aqui recebe Toque mortífero.", de: "Der erste Charakter, den du hier spielst, erhält Todesberührung.", ru: "Первый персонаж, которого вы играете здесь, получает Смертельное касание.", "zh-cn": "你在此处打出的第一个角色获得死触。" },
    tags: ["keyword"],
    since: "0.9",
  },
  {
    slug: "poison-grounds",
    name: "Poison Grounds",
    effect: { en: "Evil characters here have Deathtouch.", it: "I personaggi Malvagi qui hanno Tocco letale.", es: "Los personajes Malvados de aquí tienen Toque mortal.", fr: "Les personnages Mauvais ici ont Contact mortel.", pt: "Os personagens Malignos aqui têm Toque mortífero.", de: "Böse Charaktere hier haben Todesberührung.", ru: "У Злых персонажей здесь есть Смертельное касание.", "zh-cn": "此处的邪恶角色拥有死触。" },
    tags: ["keyword"],
  },
  {
    slug: "reflecting-pool",
    name: "Reflecting Pool",
    effect: { en: "After you play a character here, copy it in another location.", it: "Dopo che giochi un personaggio qui, copialo in un altro luogo.", es: "Después de jugar un personaje aquí, cópialo en otra ubicación.", fr: "Après que vous avez joué un personnage ici, copiez-le dans un autre lieu.", pt: "Depois de você jogar um personagem aqui, copia-o em outro local.", de: "Nachdem du hier einen Charakter gespielt hast, kopiere ihn an einen anderen Ort.", ru: "После того как вы сыграете здесь персонажа, копирует его в другую локацию.", "zh-cn": "当你在此处打出一个角色后，在另一个地点复制它。" },
    tags: ["summon"],
  },
  {
    slug: "royal-rose-garden",
    name: "Royal Rose Garden",
    effect: { en: "After a character is summoned here, it gets +2/+2.", it: "Dopo che un personaggio viene evocato qui, ottiene +2/+2.", es: "Después de que se invoca un personaje aquí, obtiene +2/+2.", fr: "Après qu'un personnage est invoqué ici, il gagne +2/+2.", pt: "Depois que um personagem é invocado aqui, ele recebe +2/+2.", de: "Nachdem hier ein Charakter beschworen wurde, erhält er +2/+2.", ru: "После того как персонаж призван здесь, он получает +2/+2.", "zh-cn": "在角色于此处被召唤后，它获得 +2/+2。" },
    tags: ["buff", "summon"],
    since: "0.9.1",
  },
  {
    slug: "sherwood-forest",
    name: "Sherwood Forest",
    changed: "ea-1117",
    effect: { en: "Summon a Merry Man at a random location every turn.", it: "Evoca un Merry Man in un luogo casuale a ogni turno.", es: "Invoca un Merry Man en una ubicación aleatoria en cada turno.", fr: "Invoquez un Merry Man dans un lieu aléatoire à chaque tour.", pt: "Invoca um Merry Man em um local aleatório a cada turno.", de: "Beschwöre jede Runde einen Merry Man an einem zufälligen Ort.", ru: "Каждый ход призывает Merry Man в случайную локацию.", "zh-cn": "每回合在一个随机地点召唤一个 Merry Man。" },
    tags: ["summon"],
    cards: ["merry-man"],
  },
  {
    slug: "soul-artillery",
    name: "Soul Artillery",
    effect: { en: "After a character dies here, deal 1 damage to BOTH barriers.", it: "Dopo che un personaggio muore qui, infliggi 1 danno a ENTRAMBE le barriere.", es: "Después de que un personaje muere aquí, inflige 1 de daño a AMBAS barreras.", fr: "Après qu'un personnage meurt ici, infligez 1 dégât aux DEUX barrières.", pt: "Depois de um personagem morrer aqui, causa 1 de dano a AMBAS as barreiras.", de: "Nachdem hier ein Charakter gestorben ist, füge BEIDEN Barrieren 1 Schaden zu.", ru: "После того как здесь умирает персонаж, наносит 1 урон ОБОИМ барьерам.", "zh-cn": "当一个角色在此处死亡后，对双方的屏障各造成 1 点伤害。" },
    tags: ["barrier", "damage"],
  },
  {
    slug: "spikestone-ridge",
    name: "Spikestone Ridge",
    effect: { en: "After a character is played here, deal 1 damage to it.", it: "Dopo che un personaggio viene giocato qui, infliggigli 1 danno.", es: "Después de que se juega un personaje aquí, inflígele 1 de daño.", fr: "Après qu'un personnage est joué ici, infligez-lui 1 dégât.", pt: "Depois que um personagem é jogado aqui, causa 1 de dano a ele.", de: "Nachdem hier ein Charakter gespielt wurde, füge ihm 1 Schaden zu.", ru: "После того как персонаж сыгран здесь, наносит ему 1 урон.", "zh-cn": "在角色于此处被打出后，对它造成 1 点伤害。" },
    tags: ["damage"],
    since: "0.9",
  },
  {
    slug: "stomping-grounds",
    name: "Stomping Grounds",
    effect: { en: "Characters here have Trample.", it: "I personaggi qui hanno Travolgere.", es: "Los personajes de aquí tienen Arrollar.", fr: "Les personnages ici ont Piétinement.", pt: "Os personagens aqui têm Atropelar.", de: "Charaktere hier haben Überrennen.", ru: "У персонажей здесь есть Пробивной удар.", "zh-cn": "此处的角色拥有践踏。" },
    tags: ["keyword"],
  },
  {
    slug: "the-colosseum",
    name: "The Colosseum",
    effect: { en: "Characters here have Double Attack.", it: "I personaggi qui hanno Doppio attacco.", es: "Los personajes de aquí tienen Ataque doble.", fr: "Les personnages ici ont Double attaque.", pt: "Os personagens aqui têm Ataque duplo.", de: "Charaktere hier haben Doppelangriff.", ru: "У персонажей здесь есть Двойная атака.", "zh-cn": "此处的角色拥有连击。" },
    tags: ["keyword"],
  },
  {
    slug: "the-gallows",
    name: "The Gallows",
    changed: "0.9",
    effect: { en: "When an ally enters play here, destroy a random enemy here.", it: "Quando un alleato entra in gioco qui, distruggi un nemico casuale qui.", es: "Cuando un aliado entra en juego aquí, destruye un enemigo aleatorio aquí.", fr: "Quand un allié entre en jeu ici, détruisez un ennemi aléatoire ici.", pt: "Quando um aliado entra em jogo aqui, destrói um inimigo aleatório aqui.", de: "Wenn hier ein Verbündeter ins Spiel kommt, zerstöre einen zufälligen Gegner hier.", ru: "Когда союзник входит в игру здесь, уничтожает случайного врага здесь.", "zh-cn": "当友方角色在此处进入战场时，摧毁此处一个随机敌方角色。" },
    tags: ["destroy"],
  },
  {
    slug: "the-hill",
    name: "The Hill",
    changed: "0.9",
    effect: { en: "After combat, destroy ALL characters here except for those that share the highest power.", it: "Dopo il combattimento, distruggi TUTTI i personaggi qui, tranne quelli che condividono la potenza più alta.", es: "Después del combate, destruye a TODOS los personajes aquí, excepto a los que compartan el poder más alto.", fr: "Après le combat, détruisez TOUS les personnages ici, sauf ceux qui partagent la puissance la plus élevée.", pt: "Depois do combate, destrói TODOS os personagens aqui, exceto os que partilhem o Poder mais alto.", de: "Zerstöre nach dem Kampf ALLE Charaktere hier, außer denen, die sich die höchste Kraft teilen.", ru: "После боя уничтожает здесь ВСЕХ персонажей, кроме тех, у кого наибольшая Сила.", "zh-cn": "战斗后，摧毁此处所有角色，力量并列最高的除外。" },
    tags: ["destroy"],
  },
  {
    slug: "the-nursery",
    name: "The Nursery",
    effect: { en: "Characters here have +1 health.", it: "I personaggi qui hanno +1 salute.", es: "Los personajes de aquí tienen +1 de salud.", fr: "Les personnages ici ont +1 Santé.", pt: "Os personagens aqui têm +1 de Vida.", de: "Charaktere hier haben +1 Leben.", ru: "У персонажей здесь +1 к Здоровью.", "zh-cn": "此处的角色拥有 +1 生命值。" },
    tags: ["buff"],
    since: "0.9",
  },
  {
    slug: "the-old-womans-shoe",
    name: "The Old Woman's Shoe",
    effect: { en: "Characters without abilities here have +3 power.", it: "I personaggi senza abilità qui hanno +3 potenza.", es: "Los personajes sin habilidades aquí tienen +3 de poder.", fr: "Les personnages sans capacités ici ont +3 puissance.", pt: "Os personagens sem habilidades aqui têm +3 de Poder.", de: "Charaktere ohne Fähigkeiten hier haben +3 Kraft.", ru: "У персонажей без способностей здесь +3 к Силе.", "zh-cn": "此处没有能力的角色拥有 +3 力量。" },
    tags: ["buff"],
    since: "0.9",
  },
  {
    slug: "the-robbers-den",
    name: "The Robbers' Den",
    effect: { en: "Draw 2 cards from your opponent's deck.", it: "Pesca 2 carte dal mazzo del tuo avversario.", es: "Roba 2 cartas del mazo de tu rival.", fr: "Piochez 2 cartes dans le deck de votre adversaire.", pt: "Compra 2 cartas do deck do seu oponente.", de: "Ziehe 2 Karten aus dem Deck deines Gegners.", ru: "Вы берёте 2 карты из колоды противника.", "zh-cn": "你从对手的卡组抽 2 张牌。" },
    tags: ["cards"],
    since: "0.9",
  },
  {
    slug: "the-sultans-court",
    name: "The Sultan's Court",
    effect: {
      en: "At the start of each round, draw a card. Discard it before combat.",
      it: "All'inizio di ogni round, pesca una carta. Scartala prima del combattimento.",
      es: "Al comienzo de cada ronda, roba una carta. Descártala antes del combate.",
      fr: "Au début de chaque manche, piochez une carte. Défaussez-la avant le combat.",
      pt: "No início de cada rodada, compra uma carta. Descarta-a antes do combate.",
      de: "Ziehe zu Beginn jeder Runde eine Karte. Wirf sie vor dem Kampf ab.",
      ru: "В начале каждого раунда возьмите карту. Сбросьте её перед боем.", "zh-cn": "每回合开始时，抽一张牌。在战斗前弃掉它。",
    },
    tags: ["cards"],
  },
  {
    slug: "the-well",
    name: "The Well",
    effect: { en: "When you play a character here, heal 1 damage from your barrier here.", it: "Quando giochi un personaggio qui, cura 1 danno alla tua barriera qui.", es: "Cuando juegas un personaje aquí, cura 1 de daño de tu barrera aquí.", fr: "Quand vous jouez un personnage ici, soignez 1 dégât de votre barrière ici.", pt: "Quando você joga um personagem aqui, cura 1 de dano da sua barreira aqui.", de: "Wenn du hier einen Charakter spielst, heile 1 Schaden an deiner Barriere hier.", ru: "Когда вы играете здесь персонажа, исцеляет 1 урон вашего барьера здесь.", "zh-cn": "当你在此处打出一个角色时，治疗你此处屏障的 1 点伤害。" },
    tags: ["barrier"],
  },
  {
    slug: "tinkerers-toolbox",
    name: "Tinkerer's Toolbox",
    effect: { en: "Both players draw a random 1-cost card from their deck.", it: "Entrambi i giocatori pescano dal proprio mazzo una carta casuale da 1 di costo.", es: "Ambos jugadores roban de su mazo una carta aleatoria de coste 1.", fr: "Les deux joueurs piochent dans leur deck une carte aléatoire de coût 1.", pt: "Os dois jogadores compram do próprio deck uma carta aleatória de custo 1.", de: "Beide Spieler ziehen eine zufällige Karte mit Kosten 1 aus ihrem Deck.", ru: "Оба игрока берут из своей колоды случайную карту стоимостью 1.", "zh-cn": "双方玩家各从自己的卡组中随机抽一张 1 费牌。" },
    tags: ["cards"],
  },
  {
    slug: "training-dojo",
    name: "Training Dojo",
    changed: "0.9",
    effect: { en: "After combat, ALL characters here get +1 power.", it: "Dopo il combattimento, TUTTI i personaggi qui ottengono +1 potenza.", es: "Después del combate, TODOS los personajes de aquí obtienen +1 de poder.", fr: "Après le combat, TOUS les personnages ici obtiennent +1 puissance.", pt: "Depois do combate, TODOS os personagens aqui recebem +1 de Poder.", de: "Nach dem Kampf: ALLE Charaktere hier erhalten +1 Kraft.", ru: "После боя ВСЕ персонажи здесь получают +1 к Силе.", "zh-cn": "战斗后，此处所有角色获得 +1 力量。" },
    tags: ["buff"],
  },
  {
    slug: "treasure-cave",
    name: "Treasure Cave",
    effect: { en: "At the start of round 7, whoever is winning here gets +7 mana this round.", it: "All'inizio del turno 7, chi sta vincendo qui ottiene +7 mana questo turno.", es: "Al inicio del turno 7, quien vaya ganando aquí obtiene +7 maná este turno.", fr: "Au début du tour 7, le joueur en tête ici gagne +7 mana ce tour-ci.", pt: "No início da rodada 7, quem estiver ganhando aqui recebe +7 de mana nesta rodada.", de: "Am Anfang von Runde 7 erhält, wer hier vorne liegt, in dieser Runde +7 Mana.", ru: "В начале раунда 7 тот, кто побеждает здесь, получает +7 маны в этом раунде.", "zh-cn": "第 7 回合开始时，在此处占优的玩家本回合获得 +7 点法力。" },
    tags: ["mana"],
    since: "0.9",
  },
  {
    slug: "treasurers-office",
    name: "Treasurer's Office",
    effect: { en: "Cards cost 1 more to play this round.", it: "Le carte costano 1 in più da giocare in questo round.", es: "Las cartas cuestan 1 más esta ronda.", fr: "Les cartes coûtent 1 de plus cette manche.", pt: "As cartas custam 1 a mais ao serem jogadas nesta rodada.", de: "Karten kosten beim Ausspielen in dieser Runde 1 mehr.", ru: "В этом раунде карты стоят на 1 больше.", "zh-cn": "本回合所有牌打出时费用增加 1。" },
    tags: ["mana"],
  },
  {
    slug: "troll-bridge",
    name: "Troll Bridge",
    effect: { en: "The first character you play here gets Defender.", it: "Il primo personaggio che giochi qui ottiene Difensore.", es: "El primer personaje que juegues aquí obtiene Defensor.", fr: "Le premier personnage que vous jouez ici gagne Défenseur.", pt: "O primeiro personagem que você jogar aqui recebe Defensor.", de: "Der erste Charakter, den du hier spielst, erhält Verteidiger.", ru: "Первый персонаж, которого вы играете здесь, получает Защитника.", "zh-cn": "你在此处打出的第一个角色获得守护者。" },
    tags: ["keyword"],
    since: "0.9",
  },
  {
    slug: "vacant-armory",
    name: "Vacant Armory",
    effect: { en: "Characters here have +1 power.", it: "I personaggi qui hanno +1 potenza.", es: "Los personajes de aquí tienen +1 de poder.", fr: "Les personnages ici ont +1 puissance.", pt: "Os personagens aqui têm +1 de Poder.", de: "Charaktere hier haben +1 Kraft.", ru: "У персонажей здесь +1 к Силе.", "zh-cn": "此处的角色拥有 +1 力量。" },
    tags: ["buff"],
  },
  {
    slug: "wall-of-dumpty",
    name: "Wall of Dumpty",
    effect: { en: "Destroy the first character you play here.", it: "Distruggi il primo personaggio che giochi qui.", es: "Destruye al primer personaje que juegues aquí.", fr: "Détruisez le premier personnage que vous jouez ici.", pt: "Destrói o primeiro personagem que você jogar aqui.", de: "Zerstöre den ersten Charakter, den du hier spielst.", ru: "Уничтожает первого персонажа, которого вы сыграете здесь.", "zh-cn": "消灭你在此处打出的第一个角色。" },
    tags: ["destroy"],
  },
  {
    slug: "wild-boar-woods",
    name: "Wild Boar Woods",
    effect: { en: "The first character you play here gets Trample.", it: "Il primo personaggio che giochi qui ottiene Travolgere.", es: "El primer personaje que juegues aquí obtiene Arrollar.", fr: "Le premier personnage que vous jouez ici gagne Piétinement.", pt: "O primeiro personagem que você jogar aqui recebe Atropelar.", de: "Der erste Charakter, den du hier spielst, erhält Überrennen.", ru: "Первый персонаж, которого вы играете здесь, получает Пробивной удар.", "zh-cn": "你在此处打出的第一个角色获得践踏。" },
    tags: ["keyword"],
    since: "0.9",
  },
  {
    slug: "windmill-ridge",
    name: "Windmill Ridge",
    effect: { en: "Characters here have Defender.", it: "I personaggi qui hanno Difensore.", es: "Los personajes de aquí tienen Defensor.", fr: "Les personnages ici ont Défenseur.", pt: "Os personagens aqui têm Defensor.", de: "Charaktere hier haben Verteidiger.", ru: "У персонажей здесь есть Защитник.", "zh-cn": "此处的角色拥有守卫。" },
    tags: ["keyword"],
  },
  {
    slug: "wolfs-doorstep",
    name: "Wolf's Doorstep",
    effect: { en: "After combat, deal 1 damage to your barrier here if you didn't play a character here this round.", it: "Dopo il combattimento, infliggi 1 danno alla tua barriera qui se non hai giocato un personaggio qui in questo round.", es: "Después del combate, inflige 1 de daño a tu barrera aquí si no has jugado un personaje aquí esta ronda.", fr: "Après le combat, infligez 1 dégât à votre barrière ici si vous n'avez pas joué de personnage ici cette manche.", pt: "Depois do combate, causa 1 de dano à sua barreira aqui se você não jogou um personagem aqui nesta rodada.", de: "Füge nach dem Kampf deiner Barriere hier 1 Schaden zu, wenn du diese Runde hier keinen Charakter gespielt hast.", ru: "После боя наносит 1 урон вашему барьеру здесь, если в этом раунде вы не сыграли здесь персонажа.", "zh-cn": "战斗后，若本回合你未在此处打出角色，对你在此处的屏障造成 1 点伤害。" },
    tags: ["damage", "barrier"],
    since: "0.9.1",
  },
  {
    slug: "wonderland",
    name: "Wonderland",
    changed: "0.9",
    effect: { en: "Characters here have Movable.", it: "I personaggi qui sono Spostabili.", es: "Los personajes aquí son Movibles.", fr: "Les personnages ici sont Mobiles.", pt: "Os personagens aqui são Móveis.", de: "Charaktere hier sind Beweglich.", ru: "Персонажи здесь Подвижные.", "zh-cn": "此处的角色可移动。" },
    tags: ["keyword", "move"],
  },
  {
    slug: "yellow-brick-road",
    name: "Yellow Brick Road",
    effect: { en: "The first character you play here gets Move.", it: "Il primo personaggio che giochi qui ottiene Muovere.", es: "El primer personaje que juegues aquí obtiene Mover.", fr: "Le premier personnage que vous jouez ici gagne Déplacer.", pt: "O primeiro personagem que você jogar aqui recebe Mover.", de: "Der erste Charakter, den du hier spielst, erhält Bewegen.", ru: "Первый персонаж, которого вы играете здесь, получает Перемещение.", "zh-cn": "你在此处打出的第一个角色获得移动。" },
    tags: ["keyword", "move"],
    since: "0.9",
  },
];

/** I luoghi in ordine alfabetico: è l'ordine con cui si cerca un nome a colpo d'occhio. */
export const locationsByName = [...locations].sort((a, b) => a.name.localeCompare(b.name, "en"));

export function getLocation(slug: string): GameLocation | undefined {
  return locations.find((l) => l.slug === slug);
}

/** Quanti luoghi per ogni famiglia di effetti (per i filtri, che mostrano il conteggio). */
export function countByTag(): Record<LocationTag, number> {
  const out = Object.fromEntries(locationTags.map((t) => [t, 0])) as Record<LocationTag, number>;
  for (const l of locations) for (const t of l.tags) out[t] += 1;
  return out;
}
