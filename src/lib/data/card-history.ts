import type { Change } from "./cards";

/**
 * Storico dei bilanciamenti per slug, trascritto dalle patch notes ufficiali del playtest su Steam (0.6.1, 0.6.2, 0.6.3).
 * Le carte assenti non hanno modifiche note. `scripts/import-woo.mjs` confronta questi from/to con le statistiche
 * per patch di World of Origins e segnala le discrepanze.
 */
export const cardHistory: Record<string, Change[]> = {
  mulan: [
    {
      patch: "0.6.2",
      kind: "buff",
      from: { mana: 4, power: 2, health: 4 },
      to: { mana: 4, power: 2, health: 4 },
      note: { en: "Stats unchanged; gains Double Attack on top of repeating allies' On Reveal abilities.", it: "Statistiche invariate; ottiene Doppio attacco oltre a ripetere le abilità Alla Rivelazione degli alleati.", es: "Estadísticas sin cambios; obtiene Ataque doble además de repetir las habilidades Al revelar de los aliados.", fr: "Statistiques inchangées ; gagne Double attaque en plus de répéter les capacités À la révélation des alliés.", pt: "Estatísticas inalteradas; ganha Ataque duplo, além de repetir as habilidades Ao revelar dos aliados.", de: "Werte unverändert; erhält Doppelangriff und wiederholt weiterhin die Fähigkeiten Beim Aufdecken der Verbündeten.", ru: "Характеристики без изменений; получает Двойную атаку в дополнение к повтору способностей При раскрытии союзников.", "zh-cn": "属性不变；在重复友方角色揭示时能力的基础上获得连击。" },
    },
  ],
  "queen-of-hearts": [
    {
      patch: "0.6.2",
      kind: "rework",
      from: { mana: 5, power: 3, health: 5 },
      to: { mana: 4, power: 3, health: 3 },
      note: { en: "Cheaper and smaller; gains First Strike on top of repeating allies' On Death abilities.", it: "Più economica e più piccola; ottiene Primo colpo oltre a ripetere le abilità Alla Morte degli alleati.", es: "Más barata y más pequeña; obtiene Primer golpe además de repetir las habilidades Al morir de los aliados.", fr: "Moins chère et plus petite ; gagne Première frappe en plus de répéter les capacités À la mort des alliés.", pt: "Mais barata e menor; ganha Primeiro golpe, além de repetir as habilidades Ao morrer dos aliados.", de: "Billiger und kleiner; erhält Erstschlag und wiederholt weiterhin die Fähigkeiten Bei Tod der Verbündeten.", ru: "Дешевле и слабее; получает Первый удар в дополнение к повтору способностей При смерти союзников.", "zh-cn": "更便宜也更小；在重复友方角色死亡时能力的基础上获得先攻。" },
    },
  ],
  "king-arthur": [
    {
      patch: "0.6.3",
      kind: "buff",
      from: { mana: 7, power: 5, health: 5 },
      to: { mana: 7, power: 7, health: 7 },
      note: { en: "+2/+2, the biggest single buff of the playtest.", it: "+2/+2, il buff singolo più grande del playtest.", es: "+2/+2, el mayor buff individual del playtest.", fr: "+2/+2, le plus gros buff individuel du playtest.", pt: "+2/+2, o maior buff individual do playtest.", de: "+2/+2, der größte einzelne Buff des Playtests.", ru: "+2/+2, самый большой отдельный бафф плейтеста.", "zh-cn": "+2/+2，整个测试期间最大的单项增强。" },
    },
  ],
  lancelot: [
    {
      patch: "0.6.3",
      kind: "buff",
      from: { mana: 4, power: 3, health: 3 },
      to: { mana: 4, power: 4, health: 4 },
      note: { en: "+1/+1.", it: "+1/+1.", es: "+1/+1.", fr: "+1/+1.", pt: "+1/+1.", de: "+1/+1.", ru: "+1/+1.", "zh-cn": "+1/+1。" },
    },
    {
      patch: "0.9",
      kind: "rework",
      note: { en: "The +2⚔️/+2❤️ now goes to every Good ally that enters play at his location, summoned ones included. Before, only to the Good characters you played there.", it: "Il +2⚔️/+2❤️ ora va a ogni alleato Buono che entra in gioco nel suo luogo, anche se evocato. Prima andava solo ai personaggi Buoni giocati lì.", es: "El +2⚔️/+2❤️ ahora es para cada aliado Bueno que entra en juego en su lugar, también si es invocado. Antes, solo para los personajes Buenos que jugabas ahí.", fr: "Le +2⚔️/+2❤️ va maintenant à chaque allié Bon qui entre en jeu dans son lieu, même s'il est invoqué. Avant, seulement aux personnages Bons que vous y jouiez.", pt: "O +2⚔️/+2❤️ agora vai para cada aliado Bom que entra em jogo no local dele, mesmo se for invocado. Antes, só para os personagens Bons que você jogava ali.", de: "Die +2⚔️/+2❤️ bekommt jetzt jeder gute Verbündete, der an seinem Ort ins Spiel kommt, auch wenn er beschworen wird. Vorher nur die guten Charaktere, die du dort gespielt hast.", ru: "Теперь +2⚔️/+2❤️ получает каждый Добрый союзник, который входит в игру в его локации, в том числе призванный. Раньше — только Добрые персонажи, которых вы там разыгрывали.", "zh-cn": "现在，每个在他所在地点进入战场的善良友方角色都会获得 +2⚔️/+2❤️，包括被召唤的角色。之前只有你在那里打出的善良角色才会获得。" },
    },
  ],
  reflection: [
    {
      patch: "0.9",
      kind: "rework",
      note: { en: "Now repeats allies' On Reveal abilities for the rest of the round, so it is played before them. Before, it repeated those of the allies already revealed.", it: "Ora ripete le abilità Alla Rivelazione degli alleati per il resto del round, quindi si gioca prima di loro. Prima ripeteva quelle degli alleati già rivelati.", es: "Ahora repite las habilidades Al revelar de los aliados durante el resto de la ronda, así que se juega antes que ellos. Antes repetía las de los aliados ya revelados.", fr: "Répète maintenant les capacités À la révélation des alliés pour le reste de la manche : elle se joue donc avant eux. Avant, elle répétait celles des alliés déjà révélés.", pt: "Agora repete as habilidades Ao revelar dos aliados pelo resto da rodada, então é jogada antes deles. Antes, repetia as dos aliados já revelados.", de: "Wiederholt jetzt für den Rest der Runde die Fähigkeiten Beim Aufdecken der Verbündeten und wird deshalb vor ihnen gespielt. Vorher wiederholte sie die der bereits aufgedeckten Verbündeten.", ru: "Теперь повторяет способности При раскрытии союзников до конца раунда, поэтому её разыгрывают до них. Раньше повторяла способности уже раскрытых союзников.", "zh-cn": "现在会在本回合剩余时间内重复友方角色的展示时能力，因此要在它们之前打出。之前重复的是已展示的友方角色的能力。" },
    },
  ],
  merlin: [
    {
      patch: "0.6.3",
      kind: "buff",
      from: { mana: 5, power: 3, health: 5 },
      to: { mana: 5, power: 5, health: 5 },
      note: { en: "+2 Power.", it: "+2 Potenza.", es: "+2 de Poder.", fr: "+2 Puissance.", pt: "+2 de Poder.", de: "+2 Kraft.", ru: "+2 к Силе.", "zh-cn": "+2 力量。" },
    },
    {
      patch: "0.9.1",
      kind: "buff",
      from: { mana: 5, power: 5, health: 5 },
      to: { mana: 5, power: 5, health: 5 },
      note: { en: "Stats unchanged; Merlin's Prophecy from the Legendary Power costs 1 less.", it: "Statistiche invariate; Merlin's Prophecy del potere leggendario costa 1 in meno.", es: "Estadísticas sin cambios; Merlin's Prophecy del poder legendario cuesta 1 menos.", fr: "Statistiques inchangées ; Merlin's Prophecy du pouvoir légendaire coûte 1 de moins.", pt: "Estatísticas inalteradas; Merlin's Prophecy do poder lendário custa 1 a menos.", de: "Werte unverändert; Merlin's Prophecy aus der Legendären Kraft kostet 1 weniger.", ru: "Характеристики без изменений; Merlin's Prophecy от Легендарной силы стоит на 1 меньше.", "zh-cn": "数值不变；传奇之力给予的Merlin's Prophecy费用减少 1。" },
    },
  ],
  "merlins-prophecy": [
    {
      patch: "0.6.3",
      kind: "nerf",
      from: { mana: 1 },
      to: { mana: 2 },
      note: { en: "Costs 1 more.", it: "Costa 1 in più.", es: "Cuesta 1 más.", fr: "Coûte 1 de plus.", pt: "Custa 1 a mais.", de: "Kostet 1 mehr.", ru: "Стоит на 1 больше.", "zh-cn": "费用增加 1。" },
    },
  ],
  bagheera: [
    {
      patch: "0.6.3",
      kind: "rework",
      from: { mana: 1, power: 1, health: 2 },
      to: { mana: 1, power: 1, health: 1 },
      note: { en: "Loses 1 Health; On Reveal bonus on a middle space rises from +1/+1 to +2/+2.", it: "Perde 1 Salute; il bonus dell'abilità Alla Rivelazione su spazio centrale sale da +1/+1 a +2/+2.", es: "Pierde 1 de Salud; la bonificación de su habilidad Al revelar en un espacio central sube de +1/+1 a +2/+2.", fr: "Perd 1 Santé ; le bonus de sa capacité À la révélation sur une case centrale passe de +1/+1 à +2/+2.", pt: "Perde 1 de Vida; o bônus de Ao revelar em um espaço central sobe de +1/+1 para +2/+2.", de: "Verliert 1 Leben; der Bonus Beim Aufdecken auf einem mittleren Feld steigt von +1/+1 auf +2/+2.", ru: "-1 к Здоровью; бонус При раскрытии в средней ячейке растёт с +1/+1 до +2/+2.", "zh-cn": "生命值 -1；在中间格位时的揭示时加成从 +1/+1 提高到 +2/+2。" },
    },
    {
      patch: "0.7",
      kind: "nerf",
      from: { mana: 1, power: 1, health: 1 },
      to: { mana: 2, power: 1, health: 1 },
      note: { en: "Costs 1 more.", it: "Costa 1 in più.", es: "Cuesta 1 más.", fr: "Coûte 1 de plus.", pt: "Custa 1 a mais.", de: "Kostet 1 mehr.", ru: "Стоит на 1 больше.", "zh-cn": "费用增加 1。" },
    },
  ],
  mowgli: [
    {
      patch: "0.6.1",
      kind: "deck",
      note: { en: "Added to the Swarm deck in place of First Aid to strengthen the late game.", it: "Aggiunto al mazzo Swarm al posto di First Aid per rafforzare il finale di partita.", es: "Añadido al mazo Swarm en lugar de First Aid para reforzar el final de la partida.", fr: "Ajouté au deck Swarm à la place de First Aid pour renforcer la fin de partie.", pt: "Entra no deck Swarm no lugar de First Aid para reforçar a fase final da partida.", de: "Statt First Aid ins Swarm-Deck aufgenommen, um das Late Game zu stärken.", ru: "В колоде Swarm заменяет First Aid, чтобы усилить позднюю игру.", "zh-cn": "加入 Swarm 卡组，替换 First Aid，以加强后期。" },
    },
  ],
  bandersnatch: [
    {
      patch: "0.6.1",
      kind: "deck",
      note: { en: "Added to the Evil deck while Count Orlok is out.", it: "Aggiunto al mazzo Evil mentre Count Orlok è fuori.", es: "Añadido al mazo Evil mientras Count Orlok está fuera.", fr: "Ajouté au deck Evil pendant l'absence de Count Orlok.", pt: "Entra no deck Evil enquanto Count Orlok está fora.", de: "Ins Evil-Deck aufgenommen, solange Count Orlok fehlt.", ru: "Входит в колоду Evil, пока Count Orlok недоступен.", "zh-cn": "在 Count Orlok 移出期间加入 Evil 卡组。" },
    },
    {
      patch: "0.6.2",
      kind: "nerf",
      from: { mana: 8, power: 9, health: 9 },
      to: { mana: 8, power: 8, health: 8 },
      note: { en: "-1/-1.", it: "-1/-1.", es: "-1/-1.", fr: "-1/-1.", pt: "-1/-1.", de: "-1/-1.", ru: "-1/-1.", "zh-cn": "-1/-1。" },
    },
    {
      patch: "0.6.3",
      kind: "nerf",
      from: { mana: 8, power: 8, health: 8 },
      to: { mana: 8, power: 7, health: 7 },
      note: { en: "-1/-1 again.", it: "Ancora -1/-1.", es: "Otra vez -1/-1.", fr: "Encore -1/-1.", pt: "-1/-1 de novo.", de: "Erneut -1/-1.", ru: "Снова -1/-1.", "zh-cn": "再次 -1/-1。" },
    },
    {
      patch: "0.9.1",
      kind: "buff",
      from: { mana: 8, power: 7, health: 7 },
      to: { mana: 7, power: 7, health: 7 },
      note: { en: "Costs 1 less.", it: "Costa 1 in meno.", es: "Cuesta 1 menos.", fr: "Coûte 1 de moins.", pt: "Custa 1 a menos.", de: "Kostet 1 weniger.", ru: "Стоит на 1 меньше.", "zh-cn": "费用减少 1。" },
    },
  ],
  "white-queen": [
    {
      patch: "0.6.3",
      kind: "buff",
      from: { mana: 4, power: 2, health: 3 },
      to: { mana: 4, power: 3, health: 3 },
      note: { en: "+1 Power.", it: "+1 Potenza.", es: "+1 de Poder.", fr: "+1 Puissance.", pt: "+1 de Poder.", de: "+1 Kraft.", ru: "+1 к Силе.", "zh-cn": "+1 力量。" },
    },
  ],
  "card-soldier": [
    {
      patch: "0.6.2",
      kind: "buff",
      from: { mana: 2, power: 2, health: 1 },
      to: { mana: 2, power: 3, health: 1 },
      note: { en: "+1 Power.", it: "+1 Potenza.", es: "+1 de Poder.", fr: "+1 Puissance.", pt: "+1 de Poder.", de: "+1 Kraft.", ru: "+1 к Силе.", "zh-cn": "+1 力量。" },
    },
  ],
  "christopher-robin": [
    {
      patch: "0.6.3",
      kind: "rework",
      from: { mana: 4, power: 5, health: 4 },
      to: { mana: 4, power: 4, health: 5 },
      note: { en: "Stats swapped: sturdier, hits softer.", it: "Statistiche invertite: più resistente, colpisce meno.", es: "Estadísticas intercambiadas: más resistente, golpea con menos fuerza.", fr: "Statistiques inversées : plus solide, frappe moins fort.", pt: "Estatísticas invertidas: mais resistente, mas bate mais fraco.", de: "Werte getauscht: robuster, schlägt aber schwächer zu.", ru: "Характеристики поменялись местами: живучее, но бьёт слабее.", "zh-cn": "属性互换：更耐打，伤害更低。" },
    },
    {
      patch: "demo-0921",
      kind: "rework",
      from: { mana: 4, power: 4, health: 5 },
      to: { mana: 4, power: 5, health: 4 },
      note: {
        en: "Back to 5/4, as before patch 0.6.3. Listed in the patch notes on the official Discord, not in the Steam post.",
        it: "Torna 5/4, com'era prima della patch 0.6.3. È nelle patch notes del Discord ufficiale, non nel post su Steam.",
        es: "Vuelve a 5/4, como antes del parche 0.6.3. Aparece en las notas del parche del Discord oficial, no en la publicación de Steam.",
        fr: "Retour à 5/4, comme avant le patch 0.6.3. Figure dans les notes de patch du Discord officiel, pas dans le post Steam.",
        pt: "Volta a 5/4, como antes do patch 0.6.3. Consta nas notas do patch do Discord oficial, não no post da Steam.",
        de: "Wieder 5/4 wie vor Patch 0.6.3. Steht in den Patchnotes auf dem offiziellen Discord, nicht im Steam-Post.",
        ru: "Снова 5/4, как до патча 0.6.3. Указано в патчноутах на официальном Discord, а не в посте Steam.", "zh-cn": "回到 5/4，与 0.6.3 补丁之前相同。写在官方 Discord 的补丁说明里，Steam 公告中没有。",
      },
    },
  ],
  piglet: [
    {
      patch: "0.6.2",
      kind: "nerf",
      note: { en: "On Reveal now grants +1 Power only; it no longer grants Health.", it: "L'abilità Alla Rivelazione dà solo +1 Potenza; non dà più Salute.", es: "Su habilidad Al revelar ahora solo otorga +1 de Poder; ya no otorga Salud.", fr: "Sa capacité À la révélation ne donne plus que +1 Puissance ; elle ne donne plus de Santé.", pt: "Ao revelar agora dá só +1 de Poder; não dá mais Vida.", de: "Beim Aufdecken gibt jetzt nur noch +1 Kraft, kein Leben mehr.", ru: "При раскрытии теперь даёт только +1 к Силе; Здоровье больше не даёт.", "zh-cn": "揭示时现在只给予 +1 力量，不再给予生命值。" },
    },
  ],
  kanga: [
    {
      patch: "0.6.2",
      kind: "rework",
      from: { mana: 4, power: 3, health: 4 },
      to: { mana: 3, power: 2, health: 3 },
      note: { en: "Cheaper and smaller.", it: "Più economica e più piccola.", es: "Más barata y más pequeña.", fr: "Moins chère et plus petite.", pt: "Mais barata e menor.", de: "Billiger und kleiner.", ru: "Дешевле и слабее.", "zh-cn": "更便宜也更小。" },
    },
    {
      patch: "ea-1117",
      kind: "buff",
      from: { mana: 3, power: 2, health: 3 },
      to: { mana: 3, power: 2, health: 4 },
      note: { en: "+1 Health.", it: "+1 Salute.", es: "+1 de Salud.", fr: "+1 Santé.", pt: "+1 de Vida.", de: "+1 Leben.", ru: "+1 к Здоровью.", "zh-cn": "生命 +1。" },
    },
  ],
  "wicked-witch-of-the-west": [
    {
      patch: "0.6.2",
      kind: "buff",
      from: { mana: 3, power: 1, health: 4 },
      to: { mana: 3, power: 1, health: 5 },
      note: { en: "+1 Health; her Flying Monkeys are now 4/1, up from 2/3.", it: "+1 Salute; le sue Flying Monkeys ora sono 4/1, da 2/3.", es: "+1 de Salud; sus Flying Monkeys pasan de 2/3 a 4/1.", fr: "+1 Santé ; ses Flying Monkeys passent de 2/3 à 4/1.", pt: "+1 de Vida; os Flying Monkeys dela agora são 4/1, antes eram 2/3.", de: "+1 Leben; ihre Flying Monkeys sind jetzt 4/1 statt 2/3.", ru: "+1 к Здоровью; её карты Flying Monkey теперь 4/1 вместо 2/3.", "zh-cn": "生命值 +1；她的 Flying Monkey 现在是 4/1，原为 2/3。" },
    },
  ],
  "flying-monkey": [
    {
      patch: "0.6.2",
      kind: "rework",
      from: { mana: 4, power: 2, health: 3 },
      to: { mana: 3, power: 4, health: 1 },
      note: { en: "Cheaper glass cannon.", it: "Cannone di vetro più economico.", es: "Cañón de cristal más barato.", fr: "Canon de verre moins cher.", pt: "Um canhão de vidro mais barato.", de: "Eine billigere Glaskanone.", ru: "Стеклянная пушка подешевела.", "zh-cn": "更便宜的玻璃大炮。" },
    },
  ],
  scarecrow: [
    {
      patch: "0.6.3",
      kind: "nerf",
      from: { mana: 2, power: 1, health: 2 },
      to: { mana: 2, power: 1, health: 1 },
      note: { en: "-1 Health.", it: "-1 Salute.", es: "-1 de Salud.", fr: "-1 Santé.", pt: "-1 de Vida.", de: "-1 Leben.", ru: "-1 к Здоровью.", "zh-cn": "生命值 -1。" },
    },
  ],
  marian: [
    {
      patch: "0.6.2",
      kind: "nerf",
      from: { mana: 4, power: 3, health: 4 },
      to: { mana: 4, power: 3, health: 3 },
      note: { en: "-1 Health.", it: "-1 Salute.", es: "-1 de Salud.", fr: "-1 Santé.", pt: "-1 de Vida.", de: "-1 Leben.", ru: "-1 к Здоровью.", "zh-cn": "生命值 -1。" },
    },
  ],
  "guy-of-gisborne": [
    {
      patch: "0.6.2",
      kind: "rework",
      from: { mana: 7, power: 3, health: 5 },
      to: { mana: 6, power: 3, health: 3 },
      note: { en: "Costs 1 less, -2 Health.", it: "Costa 1 in meno, -2 Salute.", es: "Cuesta 1 menos, -2 de Salud.", fr: "Coûte 1 de moins, -2 Santé.", pt: "Custa 1 a menos, -2 de Vida.", de: "Kostet 1 weniger, -2 Leben.", ru: "Стоит на 1 меньше, -2 к Здоровью.", "zh-cn": "费用减少 1，生命值 -2。" },
    },
    {
      patch: "demo-0921",
      kind: "buff",
      from: { mana: 6, power: 3, health: 3 },
      to: { mana: 6, power: 4, health: 4 },
      note: { en: "+1 Power, +1 Health.", it: "+1 Potenza, +1 Salute.", es: "+1 de Poder, +1 de Salud.", fr: "+1 Puissance, +1 Santé.", pt: "+1 de Poder, +1 de Vida.", de: "+1 Kraft, +1 Leben.", ru: "+1 к Силе, +1 к Здоровью.", "zh-cn": "力量 +1，生命值 +1。" },
    },
    {
      patch: "ea-1104",
      kind: "nerf",
      from: { mana: 6, power: 4, health: 4 },
      to: { mana: 6, power: 3, health: 4 },
      note: { en: "-1 Power.", it: "-1 Potenza.", es: "-1 de Poder.", fr: "-1 Puissance.", pt: "-1 de Poder.", de: "-1 Kraft.", ru: "-1 к Силе.", "zh-cn": "力量 -1。" },
    },
  ],
  "brides-of-dracula": [
    {
      patch: "0.6.2",
      kind: "buff",
      from: { mana: 3, power: 2, health: 2 },
      to: { mana: 2, power: 2, health: 2 },
      note: { en: "Costs 1 less.", it: "Costa 1 in meno.", es: "Cuesta 1 menos.", fr: "Coûte 1 de moins.", pt: "Custa 1 a menos.", de: "Kostet 1 weniger.", ru: "Стоит на 1 меньше.", "zh-cn": "费用减少 1。" },
    },
  ],
  "van-helsings-tools": [
    {
      patch: "0.6.2",
      kind: "rework",
      from: { mana: 1 },
      to: { mana: 0 },
      note: { en: "Now free; the Silver Bullet it creates deals 1 damage instead of 3.", it: "Ora gratis; la Silver Bullet che crea infligge 1 danno invece di 3.", es: "Ahora es gratis; la Silver Bullet que crea inflige 1 de daño en lugar de 3.", fr: "Désormais gratuit ; la Silver Bullet qu'il crée inflige 1 dégât au lieu de 3.", pt: "Agora é grátis; a Silver Bullet que ela cria causa 1 de dano em vez de 3.", de: "Jetzt kostenlos; die erschaffene Silver Bullet fügt 1 Schaden statt 3 zu.", ru: "Теперь ничего не стоит; создаваемая карта Silver Bullet наносит 1 урон вместо 3.", "zh-cn": "现在 0 费；它生成的 Silver Bullet 造成 1 点伤害，原为 3 点。" },
    },
  ],
  "silver-bullet": [
    {
      patch: "0.6.2",
      kind: "nerf",
      note: { en: "Damage reduced from 3 to 1.", it: "Danno ridotto da 3 a 1.", es: "Daño reducido de 3 a 1.", fr: "Dégâts réduits de 3 à 1.", pt: "Dano reduzido de 3 para 1.", de: "Schaden von 3 auf 1 gesenkt.", ru: "Урон снижен с 3 до 1.", "zh-cn": "伤害从 3 点降至 1 点。" },
    },
    {
      patch: "demo-0921",
      kind: "buff",
      note: { en: "Can now target barriers as well as characters.", it: "Ora può colpire anche le barriere, oltre ai personaggi.", es: "Ahora puede elegir como objetivo tanto barreras como personajes.", fr: "Peut désormais cibler les barrières en plus des personnages.", pt: "Agora pode ter como alvo barreiras, além de personagens.", de: "Kann jetzt neben Charakteren auch Barrieren als Ziel wählen.", ru: "Теперь может выбирать целью не только персонажей, но и барьеры.", "zh-cn": "现在除了角色，也可以以屏障为目标。" },
    },
  ],
  "count-orlok": [
    {
      patch: "0.6.1",
      kind: "deck",
      note: { en: "Temporarily removed from the Evil deck and the game while an issue with his ability is fixed.", it: "Rimosso temporaneamente dal mazzo Evil e dal gioco mentre viene corretto un problema alla sua abilità.", es: "Retirado temporalmente del mazo Evil y del juego mientras se corrige un problema con su habilidad.", fr: "Retiré temporairement du deck Evil et du jeu, le temps de corriger un problème de sa capacité.", pt: "Retirado temporariamente do deck Evil e do jogo enquanto um problema com a habilidade dele é corrigido.", de: "Vorübergehend aus dem Evil-Deck und aus dem Spiel entfernt, solange ein Problem mit seiner Fähigkeit behoben wird.", ru: "Временно убран из колоды Evil и из игры, пока исправляют ошибку в его способности.", "zh-cn": "在修复其能力问题期间，暂时从 Evil 卡组和游戏中移除。" },
    },
  ],
  huntsman: [
    {
      patch: "0.6.1",
      kind: "rework",
      from: { mana: 4, power: 4, health: 4 },
      to: { mana: 6, power: 6, health: 6 },
      note: { en: "Moved up the curve to 6 Mana 6/6 while the team watches his performance.", it: "Spostato in alto nella curva a 6 Mana 6/6 mentre il team ne osserva le prestazioni.", es: "Sube en la curva hasta 6 de maná, 6/6, mientras el equipo observa su rendimiento.", fr: "Remonté dans la courbe à 6 mana 6/6, le temps que l'équipe observe ses performances.", pt: "Sobe na curva para 6 de mana 6/6 enquanto a equipe acompanha o desempenho dele.", de: "In der Kurve nach oben verschoben, auf 6 Mana 6/6, während das Team beobachtet, wie er sich schlägt.", ru: "Поднят по кривой маны до 6 маны 6/6, пока команда следит за его результатами.", "zh-cn": "提高到 6 费 6/6，开发团队正在观察其表现。" },
    },
    {
      patch: "0.6.2",
      kind: "rework",
      from: { mana: 6, power: 6, health: 6 },
      to: { mana: 4, power: 4, health: 4 },
      note: { en: "Back to 4 Mana 4/4.", it: "Torna a 4 Mana 4/4.", es: "Vuelve a 4 de maná, 4/4.", fr: "Retour à 4 mana 4/4.", pt: "Volta a 4 de mana 4/4.", de: "Zurück auf 4 Mana 4/4.", ru: "Снова 4 маны 4/4.", "zh-cn": "回到 4 费 4/4。" },
    },
  ],
  "three-not-so-little-pigs": [
    {
      patch: "0.6.2",
      kind: "rework",
      from: { mana: 7, power: 4, health: 4 },
      to: { mana: 7, power: 3, health: 3 },
      note: { en: "-1/-1; the pigs it summons are now 3/3 to match.", it: "-1/-1; i maialini evocati ora sono 3/3.", es: "-1/-1; los cerdos que invoca ahora también son 3/3.", fr: "-1/-1 ; les cochons invoqués passent eux aussi à 3/3.", pt: "-1/-1; os porcos que invoca agora também são 3/3.", de: "-1/-1; die beschworenen Schweine sind passend dazu jetzt 3/3.", ru: "-1/-1; призываемые поросята теперь тоже 3/3.", "zh-cn": "-1/-1；它召唤的猪也相应改为 3/3。" },
    },
  ],
  "blow-the-house-down": [
    {
      patch: "0.6.3",
      kind: "buff",
      from: { mana: 5 },
      to: { mana: 4 },
      note: { en: "Costs 1 less.", it: "Costa 1 in meno.", es: "Cuesta 1 menos.", fr: "Coûte 1 de moins.", pt: "Custa 1 a menos.", de: "Kostet 1 weniger.", ru: "Стоит на 1 меньше.", "zh-cn": "费用减少 1。" },
    },
  ],
  "bridge-troll": [
    {
      patch: "0.6.3",
      kind: "buff",
      from: { mana: 5, power: 4, health: 6 },
      to: { mana: 5, power: 5, health: 6 },
      note: { en: "+1 Power.", it: "+1 Potenza.", es: "+1 de Poder.", fr: "+1 Puissance.", pt: "+1 de Poder.", de: "+1 Kraft.", ru: "+1 к Силе.", "zh-cn": "+1 力量。" },
    },
  ],
  rumple: [
    {
      patch: "0.6.3",
      kind: "buff",
      from: { mana: 2, power: 1, health: 1 },
      to: { mana: 2, power: 2, health: 2 },
      note: { en: "+1/+1.", it: "+1/+1.", es: "+1/+1.", fr: "+1/+1.", pt: "+1/+1.", de: "+1/+1.", ru: "+1/+1.", "zh-cn": "+1/+1。" },
    },
  ],
  thumbelina: [
    {
      patch: "0.6.3",
      kind: "buff",
      from: { mana: 1, power: 2, health: 1 },
      to: { mana: 1, power: 2, health: 2 },
      note: { en: "+1 Health.", it: "+1 Salute.", es: "+1 de Salud.", fr: "+1 Santé.", pt: "+1 de Vida.", de: "+1 Leben.", ru: "+1 к Здоровью.", "zh-cn": "+1 生命值。" },
    },
  ],
  "stroke-of-midnight": [
    {
      patch: "0.6.2",
      kind: "buff",
      from: { mana: 2 },
      to: { mana: 1 },
      note: { en: "Costs 1 less.", it: "Costa 1 in meno.", es: "Cuesta 1 menos.", fr: "Coûte 1 de moins.", pt: "Custa 1 a menos.", de: "Kostet 1 weniger.", ru: "Стоит на 1 меньше.", "zh-cn": "费用减少 1。" },
    },
  ],
  humpty: [
    {
      patch: "0.6.2",
      kind: "buff",
      from: { mana: 3, power: 3, health: 1 },
      to: { mana: 3, power: 4, health: 1 },
      note: { en: "+1 Power.", it: "+1 Potenza.", es: "+1 de Poder.", fr: "+1 Puissance.", pt: "+1 de Poder.", de: "+1 Kraft.", ru: "+1 к Силе.", "zh-cn": "+1 力量。" },
    },
    {
      patch: "0.7",
      kind: "rework",
      fix: true,
      note: { en: "The random card it adds to your hand can no longer be Humpty.", it: "La carta casuale che aggiunge alla tua mano non può più essere Humpty.", es: "La carta aleatoria que añade a tu mano ya no puede ser Humpty.", fr: "La carte aléatoire qu'il ajoute à votre main ne peut plus être Humpty.", pt: "A carta aleatória que adiciona à sua mão não pode mais ser Humpty.", de: "Die zufällige Karte, die er deiner Hand hinzufügt, kann nicht mehr Humpty sein.", ru: "Случайной картой, которую она добавляет в вашу руку, больше не может быть Humpty.", "zh-cn": "它加入你手牌的随机牌不会再是 Humpty。" },
    },
    {
      patch: "0.9.1",
      kind: "rework",
      from: { mana: 3, power: 4, health: 1 },
      to: { mana: 2, power: 2, health: 1 },
      note: { en: "Costs 1 less, -2 Power.", it: "Costa 1 in meno, -2 Potenza.", es: "Cuesta 1 menos, -2 de Poder.", fr: "Coûte 1 de moins, -2 Puissance.", pt: "Custa 1 a menos, -2 de Poder.", de: "Kostet 1 weniger, -2 Kraft.", ru: "Стоит на 1 меньше, -2 к Силе.", "zh-cn": "费用减少 1，力量 -2。" },
    },
  ],
  "old-macdonald": [
    {
      patch: "0.6.3",
      kind: "buff",
      from: { mana: 5, power: 3, health: 3 },
      to: { mana: 4, power: 4, health: 4 },
      note: { en: "Costs 1 less and +1/+1.", it: "Costa 1 in meno e +1/+1.", es: "Cuesta 1 menos y gana +1/+1.", fr: "Coûte 1 de moins et +1/+1.", pt: "Custa 1 a menos e +1/+1.", de: "Kostet 1 weniger und erhält +1/+1.", ru: "Стоит на 1 меньше и +1/+1.", "zh-cn": "费用减少 1，并且 +1/+1。" },
    },
  ],
  "little-lamb": [
    {
      patch: "0.6.2",
      kind: "buff",
      from: { mana: 2, power: 1, health: 1 },
      to: { mana: 1, power: 1, health: 1 },
      note: { en: "Costs 1 less.", it: "Costa 1 in meno.", es: "Cuesta 1 menos.", fr: "Coûte 1 de moins.", pt: "Custa 1 a menos.", de: "Kostet 1 weniger.", ru: "Стоит на 1 меньше.", "zh-cn": "费用减少 1。" },
    },
  ],
  bigfoot: [
    {
      patch: "0.6.3",
      kind: "nerf",
      from: { mana: 5, power: 6, health: 4 },
      to: { mana: 5, power: 6, health: 3 },
      note: { en: "-1 Health.", it: "-1 Salute.", es: "-1 de Salud.", fr: "-1 Santé.", pt: "-1 de Vida.", de: "-1 Leben.", ru: "-1 к Здоровью.", "zh-cn": "生命值 -1。" },
    },
  ],
  sandman: [
    {
      patch: "0.6.3",
      kind: "rework",
      from: { mana: 2, power: 2, health: 2 },
      to: { mana: 2, power: 1, health: 3 },
      note: { en: "-1 Power, +1 Health.", it: "-1 Potenza, +1 Salute.", es: "-1 de Poder, +1 de Salud.", fr: "-1 Puissance, +1 Santé.", pt: "-1 de Poder, +1 de Vida.", de: "-1 Kraft, +1 Leben.", ru: "-1 к Силе, +1 к Здоровью.", "zh-cn": "力量 -1，生命值 +1。" },
    },
    {
      patch: "ea-1123",
      kind: "nerf",
      from: { mana: 2, power: 1, health: 3 },
      to: { mana: 2, power: 1, health: 2 },
      note: { en: "-1 Health.", it: "-1 Salute.", es: "-1 de Salud.", fr: "-1 Santé.", pt: "-1 de Vida.", de: "-1 Leben.", ru: "-1 к Здоровью.", "zh-cn": "生命 -1。" },
    },
    {
      patch: "0.9.1",
      kind: "rework",
      from: { mana: 2, power: 1, health: 2 },
      to: { mana: 2, power: 1, health: 3 },
      note: { en: "+1 Health; spells can't be reduced below 1 mana.", it: "+1 Salute; le magie non scendono sotto 1 mana.", es: "+1 de Salud; los hechizos no bajan de 1 de maná.", fr: "+1 Santé ; les sorts ne descendent pas sous 1 mana.", pt: "+1 de Vida; os feitiços não ficam abaixo de 1 de mana.", de: "+1 Leben; Zauber sinken nicht unter 1 Mana.", ru: "+1 к Здоровью; заклинания не дешевле 1 маны.", "zh-cn": "生命 +1；法术费用最低为 1 法力。" },
    },
  ],
  basilisk: [
    {
      patch: "0.6.2",
      kind: "rework",
      from: { mana: 4, power: 2, health: 4 },
      to: { mana: 2, power: 1, health: 2 },
      note: { en: "Halved: 2 Mana 1/2.", it: "Dimezzato: 2 Mana 1/2.", es: "Reducido a la mitad: 2 de maná, 1/2.", fr: "Divisé par deux : 2 mana 1/2.", pt: "Cortado pela metade: 2 de mana 1/2.", de: "Halbiert: 2 Mana 1/2.", ru: "Вдвое меньше: 2 маны 1/2.", "zh-cn": "减半：2 费 1/2。" },
    },
  ],
  pegasus: [
    {
      patch: "0.6.2",
      kind: "buff",
      from: { mana: 4, power: 2, health: 4 },
      to: { mana: 3, power: 2, health: 4 },
      note: { en: "Costs 1 less.", it: "Costa 1 in meno.", es: "Cuesta 1 menos.", fr: "Coûte 1 de moins.", pt: "Custa 1 a menos.", de: "Kostet 1 weniger.", ru: "Стоит на 1 меньше.", "zh-cn": "费用减少 1。" },
    },
  ],
  "ellen-trechend": [
    {
      patch: "0.6.2",
      kind: "rework",
      from: { mana: 9, power: 6, health: 6 },
      to: { mana: 8, power: 3, health: 3 },
      note: { en: "Cheaper, much smaller, but scales harder: +3/+3 per enemy here, up from +2/+2.", it: "Più economica, molto più piccola, ma scala di più: +3/+3 per nemico qui, da +2/+2.", es: "Más barata, mucho más pequeña, pero crece más: +3/+3 por cada enemigo aquí, en lugar de +2/+2.", fr: "Moins chère, bien plus petite, mais grandit plus vite : +3/+3 par ennemi ici, contre +2/+2 avant.", pt: "Mais barato, bem menor, mas cresce mais: +3/+3 por inimigo aqui, antes eram +2/+2.", de: "Billiger, viel kleiner, wächst aber stärker: +3/+3 pro Feind hier statt +2/+2.", ru: "Дешевле и намного слабее, но сильнее растёт: +3/+3 за каждого врага здесь вместо +2/+2.", "zh-cn": "更便宜、小得多，但成长更强：此处每有一个敌人 +3/+3，原为 +2/+2。" },
    },
  ],
  banshee: [
    {
      patch: "0.6.2",
      kind: "nerf",
      note: { en: "On Death now grants +1 Power only; it no longer grants Health.", it: "L'abilità Alla Morte dà solo +1 Potenza; non dà più Salute.", es: "Su habilidad Al morir ahora solo otorga +1 de Poder; ya no otorga Salud.", fr: "Sa capacité À la mort ne donne plus que +1 Puissance ; elle ne donne plus de Santé.", pt: "Ao morrer agora dá só +1 de Poder; não dá mais Vida.", de: "Bei Tod gibt jetzt nur noch +1 Kraft, kein Leben mehr.", ru: "При смерти теперь даёт только +1 к Силе; Здоровье больше не даёт.", "zh-cn": "死亡时现在只给予 +1 力量，不再给予生命值。" },
    },
    {
      patch: "ea-1104",
      kind: "buff",
      from: { mana: 2, power: 1, health: 1 },
      to: { mana: 2, power: 2, health: 1 },
      note: { en: "+1 Power.", it: "+1 Potenza.", es: "+1 de Poder.", fr: "+1 Puissance.", pt: "+1 de Poder.", de: "+1 Kraft.", ru: "+1 к Силе.", "zh-cn": "+1 力量。" },
    },
  ],
  koschei: [
    {
      patch: "0.6.1",
      kind: "deck",
      note: { en: "The Discard deck is built around discarding him reliably; Genie was swapped for Mind Palace to help.", it: "Il mazzo Discard è costruito per scartarlo in modo affidabile; Genie è stato sostituito da Mind Palace per aiutare.", es: "El mazo Discard se construye en torno a descartarlo de forma fiable; para ayudar, se cambió Genie por Mind Palace.", fr: "Le deck Discard est construit pour le défausser de façon fiable ; Genie a été remplacé par Mind Palace pour y aider.", pt: "O deck Discard é montado para descartá-lo com segurança; Genie foi trocado por Mind Palace para ajudar.", de: "Das Discard-Deck ist darauf gebaut, ihn zuverlässig abzuwerfen; dafür wurde Genie gegen Mind Palace getauscht.", ru: "Колода Discard строится вокруг того, чтобы надёжно его сбрасывать; для этого Genie заменили на Mind Palace.", "zh-cn": "Discard 卡组的构建围绕稳定地弃掉他；为此用 Mind Palace 替换了 Genie。" },
    },
  ],
  imhotep: [
    {
      patch: "0.6.2",
      kind: "nerf",
      from: { mana: 4, power: 2, health: 3 },
      to: { mana: 4, power: 2, health: 2 },
      note: { en: "-1 Health.", it: "-1 Salute.", es: "-1 de Salud.", fr: "-1 Santé.", pt: "-1 de Vida.", de: "-1 Leben.", ru: "-1 к Здоровью.", "zh-cn": "生命值 -1。" },
    },
    {
      patch: "ea-1117",
      kind: "buff",
      from: { mana: 4, power: 2, health: 2 },
      to: { mana: 3, power: 2, health: 2 },
      note: { en: "Costs 1 less.", it: "Costa 1 in meno.", es: "Cuesta 1 menos.", fr: "Coûte 1 de moins.", pt: "Custa 1 a menos.", de: "Kostet 1 weniger.", ru: "Стоит на 1 меньше.", "zh-cn": "费用减少 1。" },
    },
  ],
  genie: [
    {
      patch: "0.6.1",
      kind: "deck",
      note: { en: "Removed from the Discard deck: he got in the way of discarding Koschei.", it: "Rimosso dal mazzo Discard: intralciava lo scarto di Koschei.", es: "Retirado del mazo Discard: estorbaba a la hora de descartar a Koschei.", fr: "Retiré du deck Discard : il gênait la défausse de Koschei.", pt: "Sai do deck Discard: atrapalhava o descarte de Koschei.", de: "Aus dem Discard-Deck entfernt: Er stand dem Abwerfen von Koschei im Weg.", ru: "Убран из колоды Discard: мешал сбрасывать Koschei.", "zh-cn": "移出 Discard 卡组：他妨碍了弃掉 Koschei。" },
    },
    {
      patch: "ea-1104",
      kind: "buff",
      from: { mana: 6, power: 4, health: 4 },
      to: { mana: 5, power: 4, health: 4 },
      note: { en: "Costs 1 less.", it: "Costa 1 in meno.", es: "Cuesta 1 menos.", fr: "Coûte 1 de moins.", pt: "Custa 1 a menos.", de: "Kostet 1 weniger.", ru: "Стоит на 1 меньше.", "zh-cn": "费用减少 1。" },
    },
    {
      patch: "ea-1117",
      kind: "nerf",
      from: { mana: 5, power: 4, health: 4 },
      to: { mana: 5, power: 3, health: 2 },
      note: { en: "-1 Power, -2 Health.", it: "-1 Potenza, -2 Salute.", es: "-1 de Poder, -2 de Salud.", fr: "-1 Puissance, -2 Santé.", pt: "-1 de Poder, -2 de Vida.", de: "-1 Kraft, -2 Leben.", ru: "-1 к Силе, -2 к Здоровью.", "zh-cn": "力量 -1，生命 -2。" },
    },
  ],
  "mind-palace": [
    {
      patch: "0.6.1",
      kind: "deck",
      note: { en: "Added to the Discard deck in place of Genie.", it: "Aggiunto al mazzo Discard al posto di Genie.", es: "Añadido al mazo Discard en lugar de Genie.", fr: "Ajouté au deck Discard à la place de Genie.", pt: "Entra no deck Discard no lugar de Genie.", de: "Statt Genie ins Discard-Deck aufgenommen.", ru: "В колоде Discard заменяет Genie.", "zh-cn": "加入 Discard 卡组，替换 Genie。" },
    },
    {
      patch: "0.7",
      kind: "nerf",
      from: { mana: 2 },
      to: { mana: 3 },
      note: { en: "Costs 1 more.", it: "Costa 1 in più.", es: "Cuesta 1 más.", fr: "Coûte 1 de plus.", pt: "Custa 1 a mais.", de: "Kostet 1 mehr.", ru: "Стоит на 1 больше.", "zh-cn": "费用增加 1。" },
    },
  ],
  "first-aid": [
    {
      patch: "0.6.1",
      kind: "deck",
      note: { en: "Removed from the Swarm deck in favour of Mowgli.", it: "Rimosso dal mazzo Swarm a favore di Mowgli.", es: "Retirado del mazo Swarm en favor de Mowgli.", fr: "Retiré du deck Swarm au profit de Mowgli.", pt: "Sai do deck Swarm para dar lugar a Mowgli.", de: "Zugunsten von Mowgli aus dem Swarm-Deck entfernt.", ru: "Уступает место в колоде Swarm карте Mowgli.", "zh-cn": "移出 Swarm 卡组，改用 Mowgli。" },
    },
  ],

  // ---------- Patch della demo del 21/09/2026 (rispetto all'ultima build del playtest, la 0.6.3) ----------
  quasimodo: [
    {
      patch: "demo-0921",
      kind: "rework",
      from: { mana: 3, power: 2, health: 5 },
      to: { mana: 3, power: 3, health: 4 },
      note: { en: "+1 Power, -1 Health.", it: "+1 Potenza, -1 Salute.", es: "+1 de Poder, -1 de Salud.", fr: "+1 Puissance, -1 Santé.", pt: "+1 de Poder, -1 de Vida.", de: "+1 Kraft, -1 Leben.", ru: "+1 к Силе, -1 к Здоровью.", "zh-cn": "力量 +1，生命值 -1。" },
    },
  ],
  beauty: [
    {
      patch: "demo-0921",
      kind: "buff",
      from: { mana: 4, power: 1, health: 1 },
      to: { mana: 4, power: 2, health: 1 },
      note: { en: "+1 Power.", it: "+1 Potenza.", es: "+1 de Poder.", fr: "+1 Puissance.", pt: "+1 de Poder.", de: "+1 Kraft.", ru: "+1 к Силе.", "zh-cn": "+1 力量。" },
    },
  ],
  "wicked-stepmother": [
    {
      patch: "demo-0921",
      kind: "buff",
      from: { mana: 4, power: 3, health: 6 },
      to: { mana: 4, power: 4, health: 6 },
      note: { en: "+1 Power.", it: "+1 Potenza.", es: "+1 de Poder.", fr: "+1 Puissance.", pt: "+1 de Poder.", de: "+1 Kraft.", ru: "+1 к Силе.", "zh-cn": "+1 力量。" },
    },
  ],
  "magic-carpet": [
    {
      patch: "demo-0921",
      kind: "buff",
      from: { mana: 4, power: 3, health: 4 },
      to: { mana: 4, power: 4, health: 4 },
      note: {
        en: "+1 Power. Buffs it already had are no longer cleared when it is played; if it returns to hand, it can choose again.",
        it: "+1 Potenza. Quando viene giocato non perde più i potenziamenti che aveva già; se torna in mano, può scegliere di nuovo.",
        es: "+1 de Poder. Cuando se juega, ya no pierde las mejoras que tenía; si vuelve a la mano, puede elegir de nuevo.",
        fr: "+1 Puissance. Les bonus qu'il avait déjà ne sont plus effacés quand il est joué ; s'il revient en main, il peut choisir de nouveau.",
        pt: "+1 de Poder. Os buffs que já tinha não são mais apagados quando é jogado; se voltar para a mão, pode escolher de novo.",
        de: "+1 Kraft. Buffs, die er schon hatte, gehen beim Ausspielen nicht mehr verloren; kehrt er auf die Hand zurück, kann er erneut wählen.",
        ru: "+1 к Силе. Усиления, которые у карты уже были, больше не сбрасываются при розыгрыше; если она вернётся в руку, можно выбрать снова.", "zh-cn": "+1 力量。打出时不再清除它已有的增益；如果它回到手牌，可以重新选择。",
      },
    },
  ],
  roo: [
    {
      patch: "demo-0921",
      kind: "buff",
      from: { mana: 2, power: 2, health: 3 },
      to: { mana: 2, power: 2, health: 4 },
      note: { en: "+1 Health.", it: "+1 Salute.", es: "+1 de Salud.", fr: "+1 Santé.", pt: "+1 de Vida.", de: "+1 Leben.", ru: "+1 к Здоровью.", "zh-cn": "+1 生命值。" },
    },
    {
      patch: "0.9.1",
      kind: "nerf",
      from: { mana: 2, power: 2, health: 4 },
      to: { mana: 2, power: 2, health: 3 },
      note: { en: "-1 Health.", it: "-1 Salute.", es: "-1 de Salud.", fr: "-1 Santé.", pt: "-1 de Vida.", de: "-1 Leben.", ru: "-1 к Здоровью.", "zh-cn": "生命 -1。" },
    },
  ],
  dorothy: [
    {
      patch: "demo-0921",
      kind: "buff",
      from: { mana: 5, power: 1, health: 1 },
      to: { mana: 4, power: 1, health: 1 },
      note: { en: "Costs 1 less.", it: "Costa 1 in meno.", es: "Cuesta 1 menos.", fr: "Coûte 1 de moins.", pt: "Custa 1 a menos.", de: "Kostet 1 weniger.", ru: "Стоит на 1 меньше.", "zh-cn": "费用减少 1。" },
    },
    {
      patch: "ea-1104",
      kind: "buff",
      from: { mana: 4, power: 1, health: 1 },
      to: { mana: 4, power: 3, health: 3 },
      note: { en: "+2 Power, +2 Health.", it: "+2 Potenza, +2 Salute.", es: "+2 de Poder, +2 de Salud.", fr: "+2 Puissance, +2 Santé.", pt: "+2 de Poder, +2 de Vida.", de: "+2 Kraft, +2 Leben.", ru: "+2 к Силе, +2 к Здоровью.", "zh-cn": "力量 +2，生命值 +2。" },
    },
    {
      patch: "0.9.1",
      kind: "buff",
      from: { mana: 4, power: 3, health: 3 },
      to: { mana: 4, power: 3, health: 3 },
      note: { en: "Stats unchanged; Twister Toss from the Legendary Power costs 1 less.", it: "Statistiche invariate; Twister Toss del potere leggendario costa 1 in meno.", es: "Estadísticas sin cambios; Twister Toss del poder legendario cuesta 1 menos.", fr: "Statistiques inchangées ; Twister Toss du pouvoir légendaire coûte 1 de moins.", pt: "Estatísticas inalteradas; Twister Toss do poder lendário custa 1 a menos.", de: "Werte unverändert; Twister Toss aus der Legendären Kraft kostet 1 weniger.", ru: "Характеристики без изменений; Twister Toss от Легендарной силы стоит на 1 меньше.", "zh-cn": "数值不变；传奇之力给予的Twister Toss费用减少 1。" },
    },
  ],
  "itsy-bitsy-spider": [
    {
      patch: "demo-0921",
      kind: "rework",
      alignment: { from: "neutral", to: "evil" },
      note: { en: "Now Evil instead of Neutral.", it: "Ora è Malvagia invece che Neutrale.", es: "Ahora es Evil en lugar de Neutral.", fr: "Désormais Evil au lieu de Neutral.", pt: "Agora é Evil em vez de Neutral.", de: "Jetzt Evil statt Neutral.", ru: "Теперь Evil вместо Neutral.", "zh-cn": "现在是 Evil，不再是 Neutral。" },
    },
  ],
  "don-quixote": [
    {
      patch: "demo-0921",
      kind: "rework",
      note: { en: "Gained Defender.", it: "Ha ottenuto Difensore.", es: "Obtiene Defensor.", fr: "Gagne Défenseur.", pt: "Ganhou Defensor.", de: "Hat Verteidiger erhalten.", ru: "Получает Защитника.", "zh-cn": "获得守卫。" },
    },
    {
      patch: "0.9.1",
      kind: "buff",
      from: { mana: 2, power: 2, health: 3 },
      to: { mana: 2, power: 3, health: 3 },
      note: { en: "+1 Power.", it: "+1 Potenza.", es: "+1 de Poder.", fr: "+1 Puissance.", pt: "+1 de Poder.", de: "+1 Kraft.", ru: "+1 к Силе.", "zh-cn": "力量 +1。" },
    },
  ],
  "heroic-charge": [
    {
      patch: "demo-0921",
      kind: "buff",
      note: { en: "Its +2 Power buff now applies again when the spell is repeated.", it: "Il bonus di +2 Potenza ora si applica di nuovo quando la magia viene ripetuta.", es: "Su mejora de +2 de Poder ahora se aplica de nuevo cuando se repite el hechizo.", fr: "Son bonus de +2 Puissance s'applique de nouveau quand le sort est répété.", pt: "O buff de +2 de Poder agora volta a valer quando o feitiço é repetido.", de: "Der Buff von +2 Kraft greift jetzt erneut, wenn der Zauber wiederholt wird.", ru: "Усиление +2 к Силе теперь снова срабатывает, когда заклинание повторяют.", "zh-cn": "重复施放这个法术时，它的 +2 力量增益现在会再次生效。" },
    },
    {
      patch: "0.7",
      kind: "buff",
      fix: true,
      note: {
        en: "Bug fix: if a character it buffed loses its abilities, the +2 Power now stays; Trample is still removed.",
        it: "Correzione di un bug: se un personaggio che ha potenziato perde le abilità, il +2 Potenza ora resta; Travolgere viene comunque tolto.",
        es: "Corrección de un error: si un personaje al que ha potenciado pierde sus habilidades, el +2 de Poder ahora se mantiene; Arrollar se sigue quitando.",
        fr: "Correction d'un bug : si un personnage qu'il a renforcé perd ses capacités, le +2 Puissance reste désormais ; Piétinement est toujours retiré.",
        pt: "Correção de bug: se um personagem que recebeu o buff perde as habilidades, o +2 de Poder agora permanece; Atropelar continua sendo removido.",
        de: "Bugfix: Verliert ein Charakter, den die Karte gebufft hat, seine Fähigkeiten, bleiben die +2 Kraft jetzt erhalten; Überrennen wird weiterhin entfernt.",
        ru: "Исправление ошибки: если персонаж, усиленный этой картой, теряет способности, +2 к Силе теперь сохраняются; Пробивной удар по-прежнему снимается.", "zh-cn": "错误修复：如果被它增益的角色失去能力，+2 力量现在会保留；践踏仍会被移除。",
      },
    },
  ],
  "frog-prince": [
    {
      patch: "demo-0921",
      kind: "buff",
      note: {
        en: "Buffs it already had are no longer cleared when it is played; if it returns to hand, it can choose again.",
        it: "Quando viene giocato non perde più i potenziamenti che aveva già; se torna in mano, può scegliere di nuovo.",
        es: "Cuando se juega, ya no pierde las mejoras que tenía; si vuelve a la mano, puede elegir de nuevo.",
        fr: "Les bonus qu'il avait déjà ne sont plus effacés quand il est joué ; s'il revient en main, il peut choisir de nouveau.",
        pt: "Os buffs que já tinha não são mais apagados quando é jogado; se voltar para a mão, pode escolher de novo.",
        de: "Buffs, die er schon hatte, gehen beim Ausspielen nicht mehr verloren; kehrt er auf die Hand zurück, kann er erneut wählen.",
        ru: "Усиления, которые у карты уже были, больше не сбрасываются при розыгрыше; если она вернётся в руку, можно выбрать снова.", "zh-cn": "打出时不再清除它已有的增益；如果它回到手牌，可以重新选择。",
      },
    },
  ],
  "wooden-stake": [
    {
      patch: "demo-0921",
      kind: "buff",
      note: {
        en: "Can target characters at full Health; it still fails if the target is not damaged by the time it reveals.",
        it: "Può bersagliare personaggi con la Salute piena; fallisce comunque se il bersaglio non è danneggiato quando si rivela.",
        es: "Puede elegir como objetivo a personajes con la Salud al máximo; aun así, falla si el objetivo no está dañado cuando se revela.",
        fr: "Peut cibler des personnages dont la Santé est au maximum ; échoue toujours si la cible n'est pas blessée au moment où il se révèle.",
        pt: "Pode ter como alvo personagens com a Vida cheia; ainda falha se o alvo não estiver ferido no momento em que ela é revelada.",
        de: "Kann Charaktere mit vollem Leben als Ziel wählen; scheitert aber weiterhin, wenn das Ziel beim Aufdecken der Karte nicht beschädigt ist.",
        ru: "Может выбрать целью персонажа с полным Здоровьем, но по-прежнему не срабатывает, если к моменту раскрытия цель не ранена.", "zh-cn": "可以以满生命值的角色为目标；但如果揭示时目标仍未受伤，依然无效。",
      },
    },
  ],

  // ---------- Patch 0.7 del 29/09/2026 ("Steam Demo Update #2", l'ultima di bilanciamento prima della Crimson Cup) ----------
  // Bagheera, Mind Palace, Humpty e Heroic Charge stanno sopra, con le modifiche precedenti. Freeze! e Dorothy hanno solo
  // la spiegazione delle parole chiave al passaggio del mouse (interfaccia, non bilanciamento): stanno nella news `patch-0-7`,
  // non qui. Boogeyman è citato nel riassunto delle patch notes ("now behave differently") senza una riga che dica che cosa
  // cambia: niente voce finché il team non lo dice.
  "twister-toss": [
    {
      patch: "0.7",
      kind: "rework",
      note: {
        en: "Now moves an ally to any space; if another card is already there, the two swap places. It can also target occupied spaces.",
        it: "Ora muove un alleato in qualsiasi spazio; se lì c'è già un'altra carta, le due si scambiano di posto. Può anche bersagliare spazi occupati.",
        es: "Ahora mueve a un aliado a cualquier espacio; si ya hay otra carta allí, las dos intercambian sus posiciones. También puede elegir como objetivo espacios ocupados.",
        fr: "Déplace désormais un allié vers n'importe quelle case ; si une autre carte s'y trouve déjà, les deux échangent leur place. Peut aussi cibler des cases occupées.",
        pt: "Agora move um aliado para qualquer espaço; se já houver outra carta lá, as duas trocam de lugar. Também pode ter como alvo espaços ocupados.",
        de: "Bewegt jetzt einen Verbündeten auf ein beliebiges Feld; liegt dort schon eine andere Karte, tauschen die beiden die Plätze. Kann auch besetzte Felder als Ziel wählen.",
        ru: "Теперь перемещает союзника в любую ячейку; если там уже есть другая карта, они меняются местами. Может также выбирать целью занятые ячейки.", "zh-cn": "现在可以将友方角色移动到任意格位；如果那里已有另一张牌，两者交换位置。也可以以已被占据的格位为目标。",
      },
    },
  ],
  spellbook: [
    {
      patch: "0.7",
      kind: "nerf",
      from: { mana: 3 },
      to: { mana: 4 },
      note: {
        en: "Costs 1 more; the random spells it adds can no longer be Spellbook.",
        it: "Costa 1 in più; le magie casuali che aggiunge non possono più essere Spellbook.",
        es: "Cuesta 1 más; los hechizos aleatorios que añade ya no pueden ser Spellbook.",
        fr: "Coûte 1 de plus ; les sorts aléatoires qu'il ajoute ne peuvent plus être Spellbook.",
        pt: "Custa 1 a mais; os feitiços aleatórios que adiciona não podem mais ser Spellbook.",
        de: "Kostet 1 mehr; die zufälligen Zauber, die es hinzufügt, können nicht mehr Spellbook sein.",
        ru: "Стоит на 1 больше; среди случайных заклинаний, которые она добавляет, больше не может быть Spellbook.", "zh-cn": "费用增加 1；它添加的随机法术不会再是 Spellbook。",
      },
    },
  ],
  "baby-bear": [
    {
      patch: "ea-1104",
      kind: "nerf",
      from: { mana: 2, power: 1, health: 1 },
      to: { mana: 3, power: 1, health: 1 },
      note: { en: "Costs 1 more.", it: "Costa 1 in più.", es: "Cuesta 1 más.", fr: "Coûte 1 de plus.", pt: "Custa 1 a mais.", de: "Kostet 1 mehr.", ru: "Стоит на 1 больше.", "zh-cn": "费用增加 1。" },
    },
  ],
  esmeralda: [
    {
      patch: "ea-1104",
      kind: "buff",
      from: { mana: 2, power: 2, health: 2 },
      to: { mana: 2, power: 2, health: 3 },
      note: { en: "+1 Health.", it: "+1 Salute.", es: "+1 de Salud.", fr: "+1 Santé.", pt: "+1 de Vida.", de: "+1 Leben.", ru: "+1 к Здоровью.", "zh-cn": "+1 生命值。" },
    },
  ],
  "mama-bear": [
    {
      patch: "ea-1104",
      kind: "nerf",
      from: { mana: 6, power: 6, health: 6 },
      to: { mana: 7, power: 6, health: 6 },
      note: { en: "Costs 1 more.", it: "Costa 1 in più.", es: "Cuesta 1 más.", fr: "Coûte 1 de plus.", pt: "Custa 1 a mais.", de: "Kostet 1 mehr.", ru: "Стоит на 1 больше.", "zh-cn": "费用增加 1。" },
    },
  ],
  obliterate: [
    {
      patch: "ea-1104",
      kind: "nerf",
      from: { mana: 9 },
      to: { mana: 10 },
      note: { en: "Costs 1 more.", it: "Costa 1 in più.", es: "Cuesta 1 más.", fr: "Coûte 1 de plus.", pt: "Custa 1 a mais.", de: "Kostet 1 mehr.", ru: "Стоит на 1 больше.", "zh-cn": "费用增加 1。" },
    },
    {
      patch: "0.9.1",
      kind: "nerf",
      from: { mana: 10 },
      to: { mana: 10 },
      note: { en: "Cost unchanged; deals 9 damage instead of 10.", it: "Costo invariato; infligge 9 danni invece di 10.", es: "Coste sin cambios; inflige 9 de daño en vez de 10.", fr: "Coût inchangé ; inflige 9 dégâts au lieu de 10.", pt: "Custo inalterado; causa 9 de dano em vez de 10.", de: "Kosten unverändert; verursacht 9 statt 10 Schaden.", ru: "Стоимость без изменений; наносит 9 урона вместо 10.", "zh-cn": "费用不变；伤害从 10 点变为 9 点。" },
    },
  ],
  "papa-bear": [
    {
      patch: "ea-1104",
      kind: "nerf",
      from: { mana: 4, power: 4, health: 4 },
      to: { mana: 5, power: 4, health: 4 },
      note: { en: "Costs 1 more.", it: "Costa 1 in più.", es: "Cuesta 1 más.", fr: "Coûte 1 de plus.", pt: "Custa 1 a mais.", de: "Kostet 1 mehr.", ru: "Стоит на 1 больше.", "zh-cn": "费用增加 1。" },
    },
  ],
  "searing-light": [
    {
      patch: "ea-1104",
      kind: "buff",
      from: { mana: 4 },
      to: { mana: 3 },
      note: { en: "Costs 1 less.", it: "Costa 1 in meno.", es: "Cuesta 1 menos.", fr: "Coûte 1 de moins.", pt: "Custa 1 a menos.", de: "Kostet 1 weniger.", ru: "Стоит на 1 меньше.", "zh-cn": "费用减少 1。" },
    },
  ],
  // Cambiata senza patch notes: 1 mana nei dati del gioco del 03/10/2026, 2 in quelli del 05/11/2026 (build 0.8.1), letti il
  // 07/11/2026 dopo la segnalazione di MagicOfHands. Il giorno esatto non si conosce: sta sotto ea-1104, l'ultima patch uscita.
  "trash-for-treasure": [
    {
      patch: "ea-1104",
      kind: "nerf",
      from: { mana: 1 },
      to: { mana: 2 },
      note: { en: "Costs 1 more. Not in the patch notes: read in the game on 7 November.", it: "Costa 1 in più. Non è nelle patch notes: letto nel gioco il 7 novembre.", es: "Cuesta 1 más. No está en las notas del parche: leído en el juego el 7 de noviembre.", fr: "Coûte 1 de plus. Absent des patch notes : relevé dans le jeu le 7 novembre.", pt: "Custa 1 a mais. Não está nas notas da atualização: lido no jogo em 7 de novembro.", de: "Kostet 1 mehr. Steht nicht in den Patchnotes: am 7. November im Spiel abgelesen.", ru: "Стоит на 1 больше. В патч-ноутах этого нет: прочитано в игре 7 ноября.", "zh-cn": "费用增加 1。补丁说明未提及：11月7日在游戏中读取。" },
    },
  ],
  // Patch del 17/11/2026 (ea-1117), post Steam "Enough with the Merry Men!!!": le carte che prima non avevano modifiche.
  // Broomstick e Zombie sono carte create (le evocano Sorcerer's Apprentice, Necromancer e Legion of the Dead).
  "dr-frank": [
    {
      patch: "ea-1117",
      kind: "buff",
      from: { mana: 6, power: 2, health: 2 },
      to: { mana: 5, power: 2, health: 2 },
      note: { en: "Costs 1 less.", it: "Costa 1 in meno.", es: "Cuesta 1 menos.", fr: "Coûte 1 de moins.", pt: "Custa 1 a menos.", de: "Kostet 1 weniger.", ru: "Стоит на 1 меньше.", "zh-cn": "费用减少 1。" },
    },
    {
      patch: "0.9.1",
      kind: "buff",
      from: { mana: 5, power: 2, health: 2 },
      to: { mana: 5, power: 2, health: 2 },
      note: { en: "Stats unchanged; gains Rebirth.", it: "Statistiche invariate; ottiene Rinascita.", es: "Estadísticas sin cambios; obtiene Renacer.", fr: "Statistiques inchangées ; gagne Renaissance.", pt: "Estatísticas inalteradas; recebe Renascimento.", de: "Werte unverändert; erhält Wiedergeburt.", ru: "Характеристики без изменений; получает Возрождение.", "zh-cn": "数值不变；获得重生。" },
    },
  ],
  "sorcerers-apprentice": [
    {
      patch: "ea-1117",
      kind: "buff",
      from: { mana: 5, power: 2, health: 3 },
      to: { mana: 5, power: 3, health: 4 },
      note: { en: "+1 Power, +1 Health.", it: "+1 Potenza, +1 Salute.", es: "+1 de Poder, +1 de Salud.", fr: "+1 Puissance, +1 Santé.", pt: "+1 de Poder, +1 de Vida.", de: "+1 Kraft, +1 Leben.", ru: "+1 к Силе, +1 к Здоровью.", "zh-cn": "力量 +1，生命 +1。" },
    },
    {
      patch: "ea-1123",
      kind: "rework",
      from: { mana: 5, power: 3, health: 4 },
      to: { mana: 6, power: 4, health: 4 },
      note: { en: "Costs 1 more, +1 Power.", it: "Costa 1 in più, +1 Potenza.", es: "Cuesta 1 más, +1 de Poder.", fr: "Coûte 1 de plus, +1 Puissance.", pt: "Custa 1 a mais, +1 de Poder.", de: "Kostet 1 mehr, +1 Kraft.", ru: "Стоит на 1 больше, +1 к Силе.", "zh-cn": "费用增加 1，力量 +1。" },
    },
  ],
  zombie: [
    {
      patch: "ea-1117",
      kind: "buff",
      from: { mana: 2, power: 2, health: 2 },
      to: { mana: 1, power: 2, health: 2 },
      note: { en: "Costs 1 less.", it: "Costa 1 in meno.", es: "Cuesta 1 menos.", fr: "Coûte 1 de moins.", pt: "Custa 1 a menos.", de: "Kostet 1 weniger.", ru: "Стоит на 1 меньше.", "zh-cn": "费用减少 1。" },
    },
  ],
  asanbosam: [
    {
      patch: "ea-1117",
      kind: "nerf",
      from: { mana: 3, power: 5, health: 5 },
      to: { mana: 3, power: 5, health: 4 },
      note: { en: "-1 Health.", it: "-1 Salute.", es: "-1 de Salud.", fr: "-1 Santé.", pt: "-1 de Vida.", de: "-1 Leben.", ru: "-1 к Здоровью.", "zh-cn": "生命 -1。" },
    },
  ],
  broomstick: [
    {
      patch: "ea-1117",
      kind: "nerf",
      from: { mana: 1, power: 1, health: 1 },
      to: { mana: 2, power: 1, health: 1 },
      note: { en: "Costs 1 more.", it: "Costa 1 in più.", es: "Cuesta 1 más.", fr: "Coûte 1 de plus.", pt: "Custa 1 a mais.", de: "Kostet 1 mehr.", ru: "Стоит на 1 больше.", "zh-cn": "费用增加 1。" },
    },
  ],
  "morgan-le-fay": [
    {
      patch: "ea-1117",
      kind: "nerf",
      from: { mana: 2, power: 1, health: 3 },
      to: { mana: 2, power: 1, health: 1 },
      note: { en: "-2 Health.", it: "-2 Salute.", es: "-2 de Salud.", fr: "-2 Santé.", pt: "-2 de Vida.", de: "-2 Leben.", ru: "-2 к Здоровью.", "zh-cn": "生命 -2。" },
    },
    {
      patch: "0.9.1",
      kind: "buff",
      from: { mana: 2, power: 1, health: 1 },
      to: { mana: 2, power: 1, health: 2 },
      note: { en: "+1 Health.", it: "+1 Salute.", es: "+1 de Salud.", fr: "+1 Santé.", pt: "+1 de Vida.", de: "+1 Leben.", ru: "+1 к Здоровью.", "zh-cn": "生命 +1。" },
    },
  ],
  // Patch del 23/11/2026 (ea-1123), post Steam "Balance Update... Update": Glinda non aveva ancora modifiche.
  glinda: [
    {
      patch: "ea-1123",
      kind: "nerf",
      from: { mana: 4, power: 2, health: 4 },
      to: { mana: 4, power: 2, health: 3 },
      note: { en: "-1 Health.", it: "-1 Salute.", es: "-1 de Salud.", fr: "-1 Santé.", pt: "-1 de Vida.", de: "-1 Leben.", ru: "-1 к Здоровью.", "zh-cn": "生命 -1。" },
    },
  ],
  // Patch 0.9.1 del 16/12/2026, post Steam "Phantom of the Opera & Cinderella are joining the stage": carte senza modifiche prima.
  "ali-baba": [
    {
      patch: "0.9.1",
      kind: "nerf",
      from: { mana: 3, power: 2, health: 3 },
      to: { mana: 3, power: 2, health: 2 },
      note: { en: "-1 Health.", it: "-1 Salute.", es: "-1 de Salud.", fr: "-1 Santé.", pt: "-1 de Vida.", de: "-1 Leben.", ru: "-1 к Здоровью.", "zh-cn": "生命 -1。" },
    },
  ],
  hare: [
    {
      patch: "0.9.1",
      kind: "buff",
      from: { mana: 5, power: 4, health: 1 },
      to: { mana: 4, power: 4, health: 1 },
      note: { en: "Costs 1 less.", it: "Costa 1 in meno.", es: "Cuesta 1 menos.", fr: "Coûte 1 de moins.", pt: "Custa 1 a menos.", de: "Kostet 1 weniger.", ru: "Стоит на 1 меньше.", "zh-cn": "费用减少 1。" },
    },
  ],
  "jack-in-the-box": [
    {
      patch: "0.9.1",
      kind: "rework",
      from: { mana: 2, power: 2, health: 1 },
      to: { mana: 3, power: 3, health: 1 },
      note: { en: "Costs 1 more, +1 Power.", it: "Costa 1 in più, +1 Potenza.", es: "Cuesta 1 más, +1 de Poder.", fr: "Coûte 1 de plus, +1 Puissance.", pt: "Custa 1 a mais, +1 de Poder.", de: "Kostet 1 mehr, +1 Kraft.", ru: "Стоит на 1 больше, +1 к Силе.", "zh-cn": "费用增加 1，力量 +1。" },
    },
  ],
  "lady-of-the-lake": [
    {
      patch: "0.9.1",
      kind: "buff",
      from: { mana: 2, power: 2, health: 2 },
      to: { mana: 2, power: 2, health: 3 },
      note: { en: "+1 Health.", it: "+1 Salute.", es: "+1 de Salud.", fr: "+1 Santé.", pt: "+1 de Vida.", de: "+1 Leben.", ru: "+1 к Здоровью.", "zh-cn": "生命 +1。" },
    },
  ],
  "paul-bunyan": [
    {
      patch: "0.9.1",
      kind: "nerf",
      from: { mana: 7, power: 10, health: 10 },
      to: { mana: 8, power: 10, health: 10 },
      note: { en: "Costs 1 more.", it: "Costa 1 in più.", es: "Cuesta 1 más.", fr: "Coûte 1 de plus.", pt: "Custa 1 a mais.", de: "Kostet 1 mehr.", ru: "Стоит на 1 больше.", "zh-cn": "费用增加 1。" },
    },
  ],
  "phuong-hoang": [
    {
      patch: "0.9.1",
      kind: "rework",
      from: { mana: 4, power: 2, health: 3 },
      to: { mana: 3, power: 2, health: 2 },
      note: { en: "Costs 1 less, -1 Health.", it: "Costa 1 in meno, -1 Salute.", es: "Cuesta 1 menos, -1 de Salud.", fr: "Coûte 1 de moins, -1 Santé.", pt: "Custa 1 a menos, -1 de Vida.", de: "Kostet 1 weniger, -1 Leben.", ru: "Стоит на 1 меньше, -1 к Здоровью.", "zh-cn": "费用减少 1，生命 -1。" },
    },
  ],
  "queen-of-the-night": [
    {
      patch: "0.9.1",
      kind: "buff",
      from: { mana: 3, power: 2, health: 3 },
      to: { mana: 3, power: 3, health: 3 },
      note: { en: "+1 Power.", it: "+1 Potenza.", es: "+1 de Poder.", fr: "+1 Puissance.", pt: "+1 de Poder.", de: "+1 Kraft.", ru: "+1 к Силе.", "zh-cn": "力量 +1。" },
    },
  ],
  shahrazad: [
    {
      patch: "0.9.1",
      kind: "buff",
      from: { mana: 2, power: 1, health: 4 },
      to: { mana: 2, power: 1, health: 5 },
      note: { en: "+1 Health.", it: "+1 Salute.", es: "+1 de Salud.", fr: "+1 Santé.", pt: "+1 de Vida.", de: "+1 Leben.", ru: "+1 к Здоровью.", "zh-cn": "生命 +1。" },
    },
  ],
  toto: [
    {
      patch: "0.9.1",
      kind: "buff",
      from: { mana: 1, power: 1, health: 1 },
      to: { mana: 1, power: 2, health: 1 },
      note: { en: "+1 Power.", it: "+1 Potenza.", es: "+1 de Poder.", fr: "+1 Puissance.", pt: "+1 de Poder.", de: "+1 Kraft.", ru: "+1 к Силе.", "zh-cn": "力量 +1。" },
    },
  ],
};
