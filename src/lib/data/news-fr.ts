/**
 * Testi francesi delle news (07/10/2026, francese quarta lingua del sito), per slug: `title` (H1, entro 110 caratteri),
 * `metaTitle` (titolo in SERP: con "Origins TCG" entro 60 caratteri), `description` (120–158), `summary`, `body` in
 * Markdown, `highlights` e `faq` quando l'articolo li ha nelle altre lingue. Inglese, italiano e spagnolo stanno in
 * news.ts, che unisce questo file (`withFrench`) e si rifiuta di compilare se a una news manca il francese o se il
 * francese ha un campo che l'articolo non ha (o viceversa). Regole, glossario e tipografia in docs/francese.md; i
 * controlli SEO sono quelli di newsMeta.test.ts (lunghezze, link con /fr/, ancore degli "In breve" presenti nel body,
 * paragrafo "Mise à jour du …" per gli articoli aggiornati).
 */

/** I testi di una news in una lingua, senza i dati che non cambiano con la lingua. */
export type NewsCopy = {
  title: string;
  metaTitle: string;
  description: string;
  summary: string;
  body?: string;
  highlights?: { label: string; text?: string; anchor: string }[];
  faq?: { q: string; a: string }[];
};

export const frText: Record<string, NewsCopy> = {
  "christmas-clash-stefsot-wins": {
    title: "Christmas Clash d'Origins TCG : stefsot gagne sans défaite avec Legion of the Dead et Three Not So Little Pigs",
    metaTitle: "stefsot remporte le Christmas Clash d'Origins TCG",
    description:
      "stefsot remporte le Christmas Clash d'Origins TCG sans défaite, avec Legion of the Dead et les Pigs : 2-0 en finale contre Hinvidia. Top 8, 128 decks, lots.",
    summary:
      "stefsot a remporté le Christmas Clash, le tournoi de Noël d'Origins TCG organisé par Koin Games, sans perdre un seul match : 7-0 en rondes suisses, puis 2-0 contre hawk, Axel et, en finale, Hinvidia. stefsot jouait Legion of the Dead et Three Not So Little Pigs, la paire choisie par 82 des 128 joueurs, et repart avec la promo Spellbook 1/1.",
    highlights: [
      { label: "stefsot l'emporte", text: "dix matchs sur dix, avec Legion of the Dead et Three Not So Little Pigs", anchor: "victoire" },
      { label: "Le Top 8", text: "cinq sur huit avec la même paire, Robin Hood en finale", anchor: "top-8" },
      { label: "Les decks", text: "Legion of the Dead dans 107 des 128 formations", anchor: "decks" },
      { label: "Sept rondes suisses", text: "un seul 7-0, et les sept 6-1 au Top 8", anchor: "rondes-suisses" },
      { label: "Récompenses", text: "la Spellbook 1/1 et une caisse de boosters pour la première place", anchor: "recompenses" },
    ],
    faq: [
      { q: "Qui a remporté le Christmas Clash d'Origins TCG ?", a: "stefsot, avec Legion of the Dead et Three Not So Little Pigs : 7-0 en rondes suisses, puis 2-0 contre hawk, Axel et, en finale, Hinvidia." },
      { q: "Quelles Légendaires ont été les plus jouées au Christmas Clash ?", a: "Legion of the Dead, choisie par 107 des 128 joueurs, et Three Not So Little Pigs, par 97 ; 82 joueurs avaient exactement cette paire. Van Helsing suit avec 27." },
      { q: "Que reçoit la première place du Christmas Clash ?", a: "La promo Spellbook 1/1 de première place, des boosters jusqu'à une caisse complète, le dos de carte de ceux qui sont passés par une qualification et celui du Top 4, selon la dotation publiée par Koin le 14 décembre." },
    ],
    body: `stefsot a remporté le Christmas Clash, le tournoi d'Origins TCG que Koin Games a organisé du 17 au 20 décembre 2026 sur son propre Tournament Hub, sur le patch 0.9.1. Les 128 joueurs issus des trois qualifications ouvertes ont joué en Conquest : deux decks chacun, en deux manches gagnantes, et pour gagner un match il faut gagner une partie avec chaque deck. stefsot a gagné ses dix matchs, sept en rondes suisses et trois au Top 8, et a battu Hinvidia 2-0 en finale le dimanche 20 décembre.

## stefsot l'emporte sans perdre un match {#victoire}

stefsot jouait [Legion of the Dead](/fr/cards/legion-of-the-dead) et [Three Not So Little Pigs](/fr/cards/three-not-so-little-pigs), la paire la plus répandue du tournoi. Le week-end de stefsot :

- **Rondes suisses, 7-0.** Le seul sans-faute des 128, avec quatre parties perdues en sept matchs : première tête de série du Top 8.
- **Quart de finale :** 2-0 contre hawk.
- **Demi-finale :** 2-0 contre Axel.
- **Finale :** 2-0 contre Hinvidia, qui jouait Robin Hood et Legion of the Dead.

Les deux listes, publiques sur le Tournament Hub depuis la clôture des decks :

- **Legion of the Dead :** Bridge Troll, Count Orlok, Don Quixote, Forbidden Knowledge, Humpty, Li'l Billy Goat Gruff, Mary, Queen Guinevere, Rain of Arrows, Scarecrow, Searing Light et Sherlock. Code du jeu **OTCG26MPBCJ4AC4X6WDCN4K0J1E12H3HS0**.
- **Three Not So Little Pigs :** Boogeyman, Dark Omen, Gargoyle, Golden Egg, Grendel, Jabberwock, Obliterate, Poison Apple, Red Knight, Three Musketeers, Watson et Wicked Witch of the West. Code du jeu **OTCG2DG1H4391N6F7404GR2P2423649C9M**.

Vous pouvez coller les codes dans le jeu et dans notre [deck builder](/fr/deck-builder).

## Le Top 8 {#top-8}

Le Top 8 se jouait en élimination directe, avec les têtes de série du classement des rondes suisses, le dimanche à partir de 16 h, heure de Paris, en direct sur la chaîne Twitch officielle.

| Tête de série | Nom | Légendaires | Résultat |
| --- | --- | --- | --- |
| 1 | stefsot | Legion of the Dead, Three Not So Little Pigs | Victoire |
| 2 | Emi | Three Not So Little Pigs, Van Helsing | Demi-finale |
| 3 | ragnarosich | Van Helsing, Robin Hood | Quarts |
| 4 | Axel | Three Not So Little Pigs, Legion of the Dead | Demi-finale |
| 5 | BRILEV | Three Not So Little Pigs, Legion of the Dead | Quarts |
| 6 | Hinvidia | Robin Hood, Legion of the Dead | Finale |
| 7 | GG00 | Legion of the Dead, Three Not So Little Pigs | Quarts |
| 8 | hawk | Legion of the Dead, Three Not So Little Pigs | Quarts |

**Quarts de finale**

- stefsot (1) bat hawk (8) 2-0
- Axel (4) bat BRILEV (5) 2-0
- Emi (2) bat GG00 (7) 2-0
- Hinvidia (6) bat ragnarosich (3) 2-1

**Demi-finales**

- stefsot bat Axel 2-0
- Hinvidia bat Emi 2-1

**Finale**

- stefsot bat Hinvidia 2-0

Cinq des huit jouaient Legion of the Dead avec Three Not So Little Pigs. [Robin Hood](/fr/cards/robin-hood), choisi par seulement 6 des 128 joueurs, en avait deux au Top 8 et a atteint la finale avec Hinvidia.

## Les decks des 128 joueurs {#decks}

Toutes les formations sont devenues publiques sur le Tournament Hub à la clôture des decks. Chaque deck compte une Légendaire et 12 cartes de base en deux exemplaires, et les deux decks d'un joueur ne pouvaient pas répéter un personnage.

| Légendaire | Joueurs | Part du champ | Au Top 8 | Bilan suisse de ces joueurs |
| --- | --- | --- | --- | --- |
| Legion of the Dead | 107 | 84 % | 6 | 346-343 (50,2 %) |
| Three Not So Little Pigs | 97 | 76 % | 6 | 316-308 (50,6 %) |
| Van Helsing | 27 | 21 % | 2 | 90-85 (51,4 %) |
| Robin Hood | 6 | 5 % | 2 | 26-14 (65,0 %) |
| Wicked Stepmother | 4 | 3 % | 0 | 15-13 |
| Mulan | 4 | 3 % | 0 | 7-15 |
| Dracula | 4 | 3 % | 0 | 8-15 |
| King Arthur | 3 | 2 % | 0 | 7-11 |
| Dorothy | 3 | 2 % | 0 | 4-12 |
| Queen of Hearts | 1 | 1 % | 0 | 1-4 |

La dernière colonne additionne les matchs suisses de tous ceux qui avaient cette Légendaire, donc chaque match compte pour les deux decks d'un joueur : elle dit comment ces joueurs s'en sont sortis, pas un deck isolé. Le Tournament Hub donne le score de chaque match, mais pas le deck qui a gagné chaque partie.

82 joueurs, 64 % du champ, avaient exactement Legion of the Dead et Three Not So Little Pigs. Viennent ensuite Legion of the Dead avec [Van Helsing](/fr/cards/van-helsing) (13 joueurs) et Three Not So Little Pigs avec Van Helsing (10). Merlin, Dr. Frank, Beowulf et les deux Légendaires du patch 0.9.1, Cinderella et Phantom of the Opera, n'étaient dans aucun deck.

Parmi les cartes de base, Li'l Billy Goat Gruff figurait dans 124 des 256 decks, Don Quixote et Obliterate dans 121, Forbidden Knowledge dans 115, Sherlock dans 113 et Watson dans 110.

Au [Harvest Bowl](/fr/news/harvest-bowl-baine1-wins) de novembre, avec un seul deck par joueur, Three Not So Little Pigs était la Légendaire de 70 des 128 joueurs et Legion of the Dead celle de 19. Les deux mêmes mènent nos [Analytics](/fr/analytics) sur le patch 0.9.1 : le 20 décembre, sur 3 093 parties enregistrées avec OriginsMeta Tracker, Legion of the Dead avait gagné 57,0 % de ses 2 135 parties et Three Not So Little Pigs 53,5 % de ses 1 212.

## Sept rondes suisses {#rondes-suisses}

Le tournoi principal a commencé le samedi 19 décembre à 16 h, heure de Paris, avec 128 joueurs : les 44 premiers de la Qualification 1 et les 42 premiers des Qualifications 2 et 3, jouées les 17 et 18 décembre. Sept rondes suisses, éliminé après quatre défaites, sans limite de temps par ronde.

Il n'y a eu qu'un 7-0, celui de stefsot. Sept joueurs ont terminé à 6-1 et tous les sept sont entrés au Top 8, dans l'ordre des départages : points de match, puis pourcentage de matchs gagnés des adversaires, pourcentage de parties gagnées et pourcentage de parties gagnées des adversaires. 21 autres ont terminé à 5-2, à une victoire du Top 8. Le classement complet et les formations sont sur la [page du tournoi](https://compete.origins-tcg.com/tournaments/christmas-clash/standings) du Tournament Hub, et notre calendrier garde la [fiche de l'événement](/fr/tournaments#christmas-clash).

## Récompenses {#recompenses}

Koin a publié la dotation sur Steam le 14 décembre. Contrairement au Harvest Bowl, il n'y a qu'une seule carte promo du tournoi, [Spellbook](/fr/cards/spellbook), avec trois tampons : Top 32, Top 8 et première place. Les promos ne se cumulent pas : stefsot reçoit donc la Spellbook 1/1 de première place. En plus :

- **Des boosters** à partir du Top 64, jusqu'à une caisse complète pour la première place. Les boosters ne sont pas encore actifs dans le jeu.
- **Un dos de carte exclusif** pour tous ceux qui sont passés par une qualification, et un second pour le Top 4 : stefsot, Hinvidia, Emi et Axel.

## Ce que nous ne savons pas encore {#a-savoir}

- Quand les récompenses arriveront sur les comptes, et quand on pourra ouvrir les boosters.
- La date du prochain tournoi de Koin.
- Quel deck a gagné chaque partie : le Tournament Hub ne publie que le score des matchs.

Sources : les pages du Christmas Clash sur le Tournament Hub de Koin Games (présentation, classement avec le tableau du Top 8, joueurs et decks), lues le 20 décembre 2026 à 20 h 30, heure de Paris, après la finale ; les publications Steam de Koin du 7 décembre (format et dates) et du 14 décembre (dotation) ; la publication officielle d'Origins TCG sur X qui annonçait la finale.`,
  },
  "patch-notes-1216-phantom-cinderella": {
    title: "Patch 0.9.1 d'Origins TCG : decks Phantom of the Opera et Cinderella, 19 cartes modifiées, cinq nouveaux lieux",
    metaTitle: "Patch 0.9.1 d'Origins TCG : 2 decks, 19 changements",
    description:
      "Les notes du patch 0.9.1 d'Origins TCG : decks Phantom of the Opera et Cinderella, 19 cartes modifiées, cinq lieux et une nouvelle règle.",
    summary:
      "Koin Games a publié le 16 décembre 2026 les notes de la 0.9.1 d'Origins TCG et le patch est maintenant en ligne. Deux decks arrivent, menés par Phantom of the Opera et Cinderella, à débloquer en battant deux nouveaux Boss ; 19 cartes changent et il y a cinq nouveaux lieux. Une règle change aussi : les capacités retirées à une carte sont désormais perdues pour de bon. Le Christmas Clash se joue avec ce patch dès le 17 décembre.",
    body: `## La 0.9.1 est là {#sortie}

Koin Games a publié les [notes de la 0.9.1 sur Steam](https://store.steampowered.com/news/app/4429430/view/1852363463725900) le **16 décembre 2026 à 19:10, heure de Paris** (18:10 UTC). Les serveurs ont été coupés pour l'installer et ont rouvert le soir même : Koin a annoncé la mise en ligne du patch à **21:30, heure de Paris** (20:30 UTC).

Les deux nouveaux decks sont ceux de deux nouveaux Boss, **Chaos** et **Bounce** : battez-les pour débloquer leurs cartes. Koin parle de 24 nouvelles cartes. La liste publiée sur Discord le 12 décembre, celle que vous trouvez ci-dessous, en compte 22.

## Les capacités retirées ne reviennent plus {#capacites-perdues}

C'est le changement de règle que Koin signale en premier, surtout à ceux qui jouent le Christmas Clash. **Une carte qui perd toutes ses capacités les a perdues pour de bon**, même si elle retourne en main, dans le deck ou au cimetière.

- Cela vaut pour [Holy Water](/fr/cards/holy-water), de Van Helsing's Tools, et pour le lieu [Anti-Magic Vault](/fr/locations#anti-magic-vault), les deux exemples des notes.
- Renvoyer un personnage en main ne lui rend plus son texte : à retenir si vous jouez le deck de Cinderella.
- Parmi les nouvelles cartes, [Prince Charming](/fr/cards/prince-charming) retire lui aussi les capacités.

## Le deck Phantom of the Opera : 10 cartes {#phantom}

Le premier des deux nouveaux decks repose sur les déplacements, les vôtres et ceux de l'adversaire. Phantom of the Opera est une [Légendaire](/fr/guides/origins-tcg-legendaries), avec ce pouvoir : « Début de partie : Ajoute Phantom's Mask à ta main. »

| Carte | Mana | ⚔️/❤️ | Texte |
| --- | --- | --- | --- |
| [Phantom of the Opera](/fr/cards/phantom-of-the-opera) | 4 | 1/7 | Contact mortel. Quand je survis à des dégâts, je me déplace d'une case vers la droite. |
| [Phantom's Mask](/fr/cards/phantoms-mask) | 1 | sort | Déplacez N'IMPORTE QUEL personnage vers une case aléatoire. |
| [Gargoyle](/fr/cards/gargoyle) | 2 | 1/4 | Déplacer. Quand un autre personnage entre en jeu ici, infligez-lui 1 dégât. |
| [Balor](/fr/cards/balor) | 4 | 3/6 | Quand un ennemi se déplace, infligez-lui des dégâts égaux à ma ⚔️. |
| [Blue Knight](/fr/cards/blue-knight) | 5 | 4/4 | Avant le combat, si vous êtes en train de perdre ici, je gagne +2⚔️/+2❤️. |
| [Moriarty](/fr/cards/moriarty) | 3 | 2/2 | Avant le combat, si N'IMPORTE QUELLE carte s'est déplacée cette manche, je gagne +2⚔️/+2❤️. |
| [Sherlock](/fr/cards/sherlock) | 4 | 2/2 | À la révélation : Si un ennemi a été joué ici cette manche, piochez 2 cartes. Quand une carte entre dans votre main, je gagne +1⚔️/+1❤️. |
| [Watson](/fr/cards/watson) | 3 | 3/3 | Après le combat, si aucun ennemi n'a été joué ici cette manche, piochez une carte. |
| [Jabberwock](/fr/cards/jabberwock) | 6 | 8/8 | À la révélation : Les ennemis joués cette manche se déplacent ici. |
| [Bass Reeves](/fr/cards/bass-reeves) | 4 | 4/4 | Les sorts de votre adversaire coûtent 2 de plus. |

## Le deck Cinderella : 12 cartes {#cinderella}

Le deuxième deck renvoie des personnages en main et en tire profit. Cinderella est elle aussi une Légendaire : « Début de partie : Ajoute une Glass Slipper à ta main. »

| Carte | Mana | ⚔️/❤️ | Texte |
| --- | --- | --- | --- |
| [Cinderella](/fr/cards/cinderella) | 3 | 2/2 | À la révélation : Ajoutez un Glass Slipper à votre main. J'ai +1⚔️/+1❤️ pour chaque personnage renvoyé du jeu vers une main cette partie. |
| [Glass Slipper](/fr/cards/glass-slipper) | 1 | sort | Renvoyez un allié et l'ennemi en face de lui dans les mains de leurs propriétaires. |
| [El Charro Negro](/fr/cards/el-charro-negro) | 5 | 5/3 | À la révélation : Vous gagnez +2 mana de façon permanente. À la mort : Vous gagnez -2 mana de façon permanente. |
| [Li'l Billy Goat Gruff](/fr/cards/lil-billy-goat-gruff) | 3 | 4/1 | Je ne peux pas subir de dégâts des ennemis avec Défenseur. À la révélation : Ajoutez &#66;illy Goat Gruff [6⚔️/2❤️] à votre main. |
| [Queen Guinevere](/fr/cards/queen-guinevere) | 5 | 2/3 | À la révélation : Donnez Bouclier à toutes vos barrières. |
| [Prince Charming](/fr/cards/prince-charming) | 3 | 3/1 | À la révélation : Retirez les capacités de N'IMPORTE QUEL autre personnage. |
| [Tigger](/fr/cards/tigger) | 3 | 1/3 | Après le combat, je reviens dans votre main et je double ma ⚔️. |
| [Little Miss Muffet](/fr/cards/little-miss-muffet) | 2 | 1/4 | Quand un allié revient dans votre main, invoquez une Itsy Bitsy Spider [1⚔️/1❤️] sur sa case. |
| [Barry](/fr/cards/barry) | 3 | 2/3 | Quand N'IMPORTE QUEL autre personnage survit à des dégâts ici, renvoyez-le dans la main de son propriétaire. |
| [Butch Cassidy](/fr/cards/butch-cassidy) | 3 | 4/4 | Quand vous jouez un allié ici, renvoyez-moi dans votre main. |
| [Buffalo Bill](/fr/cards/buffalo-bill) | 5 | 4/5 | Tir de précision 1. Quand vous jouez un allié, j'inflige 1 dégât à la barrière ennemie là-bas. |
| [Pied Piper](/fr/cards/pied-piper) | 5 | 2/2 | À la révélation : Invoquez ici un personnage aléatoire du deck adverse, mais de votre côté. |

## Tous les changements d'équilibrage {#changements}

Format : mana · Puissance/Santé.

| Carte | Avant | Après | Ce qui change |
| --- | --- | --- | --- |
| [Ali Baba](/fr/cards/ali-baba) | 3 · 2/3 | 3 · 2/2 | -1 Santé |
| [Bandersnatch](/fr/cards/bandersnatch) | 8 · 7/7 | 7 · 7/7 | coûte 1 de moins |
| [Don Quixote](/fr/cards/don-quixote) | 2 · 2/3 | 2 · 3/3 | +1 Puissance |
| [Dorothy](/fr/cards/dorothy) | 4 · 3/3 | 4 · 3/3 | Pouvoir légendaire : Twister Toss coûte 1 de moins |
| [Dr. Frank](/fr/cards/dr-frank) | 5 · 2/2 | 5 · 2/2 | gagne Renaissance |
| [Hare](/fr/cards/hare) | 5 · 4/1 | 4 · 4/1 | coûte 1 de moins |
| [Humpty](/fr/cards/humpty) | 3 · 4/1 | 2 · 2/1 | coûte 1 de moins, -2 Puissance |
| [Jack-in-the-Box](/fr/cards/jack-in-the-box) | 2 · 2/1 | 3 · 3/1 | coûte 1 de plus, +1 Puissance |
| [Lady of the Lake](/fr/cards/lady-of-the-lake) | 2 · 2/2 | 2 · 2/3 | +1 Santé |
| [Merlin](/fr/cards/merlin) | 5 · 5/5 | 5 · 5/5 | Pouvoir légendaire : Merlin's Prophecy coûte 1 de moins |
| [Morgan le Fay](/fr/cards/morgan-le-fay) | 2 · 1/1 | 2 · 1/2 | +1 Santé |
| [Obliterate](/fr/cards/obliterate) | 10 · 10 dégâts | 10 · 9 dégâts | -1 dégât |
| [Paul Bunyan](/fr/cards/paul-bunyan) | 7 · 10/10 | 8 · 10/10 | coûte 1 de plus |
| [Phuong Hoang](/fr/cards/phuong-hoang) | 4 · 2/3 | 3 · 2/2 | coûte 1 de moins, -1 Santé |
| [Queen of the Night](/fr/cards/queen-of-the-night) | 3 · 2/3 | 3 · 3/3 | +1 Puissance |
| [Roo](/fr/cards/roo) | 2 · 2/4 | 2 · 2/3 | -1 Santé |
| [Sandman](/fr/cards/sandman) | 2 · 1/2 | 2 · 1/3 | +1 Santé, les sorts ne descendent pas sous 1 mana |
| [Shahrazad](/fr/cards/shahrazad) | 2 · 1/4 | 2 · 1/5 | +1 Santé |
| [Toto](/fr/cards/toto) | 1 · 1/1 | 1 · 2/1 | +1 Puissance |

## Qui s'affaiblit {#nerfs}

- **Roo** est la carte la plus jouée d'Origins, dit Koin, et laisse peu de place aux autres personnages à 2 mana.
- **Obliterate** gagne plus de parties que Koin ne le voudrait. Elle inflige maintenant 9 dégâts, et l'équipe regardera comment le méta s'adapte avant de décider d'autres changements.
- **Paul Bunyan** a un taux de victoire et un taux d'utilisation un peu plus élevés que Koin ne le voudrait : il coûte donc 8.
- **Ali Baba**, avec 2 Santé, meurt désormais face à [Rain of Arrows](/fr/cards/rain-of-arrows).
- **Humpty** coûte moins cher mais perd 2 Puissance : pour Koin, c'était l'attaque, la défense et l'avantage de cartes en une seule carte.

## Qui se renforce {#buffs}

- **Personnages à 2 mana.** Don Quixote, Lady of the Lake, Shahrazad et Morgan le Fay gagnent un point chacun, pour rivaliser avec Roo. Pour Morgan, Koin admet que le passage de 1/3 à 1/1 était une correction excessive.
- **Sandman** revient à 1/3, mais sa réduction ne peut plus faire descendre un sort sous 1 mana.
- **Légendaires.** Les pouvoirs de Dorothy et de Merlin coûtent 1 mana de moins à utiliser, et Dr. Frank gagne Renaissance, car il était trop fragile pour remplir son rôle.
- **Sorts et soins.** Queen of the Night passe à 3/3, plutôt que de revenir sur le [changement de Glinda](/fr/news/balance-patch-1123-harvest-bowl). Phuong Hoang coûte 3, pour donner aux decks de soin une réponse à Obliterate.
- **Hare et Bandersnatch** coûtent 1 de moins, et **Toto** gagne 1 Puissance.
- **Jack-in-the-Box** passe à 3 mana et 3/1 : un ajustement de la courbe de mana, écrit Koin. Après les doutes des joueurs, Koin ajoute qu'il surveille les données sur ce changement.

## Cinq nouveaux lieux {#lieux}

| Lieu | Effet |
| --- | --- |
| [Royal Rose Garden](/fr/locations#royal-rose-garden) | Après qu'un personnage est invoqué ici, il gagne +2⚔️/+2❤️. |
| [Midnight Belltower](/fr/locations#midnight-belltower) | Au début du tour 5, renvoyez tous les personnages d'ici dans les mains de leurs propriétaires. |
| [Wolf's Doorstep](/fr/locations#wolfs-doorstep) | Après le combat, infligez 1 dégât à votre barrière ici si vous n'avez pas joué de personnage ici cette manche. |
| [Enchanted Forest](/fr/locations#enchanted-forest) | Après qu'un personnage est joué ici, il gagne un mot-clé au hasard (Bouclier, Renaissance, Piétinement, Contact mortel, Défenseur, Tir de précision, Première frappe, Double attaque ou Déplacer). |
| [Nottingham Battlements](/fr/locations#nottingham-battlements) | Le premier personnage que vous jouez ici gagne Tir de précision 2. |

Ils rejoignent les autres sur la [page des lieux](/fr/locations).

## Le Christmas Clash se joue avec ce patch {#christmas-clash}

La première qualification du Christmas Clash commence le **jeudi 17 décembre à 18:00, heure de Paris** (17:00 UTC), le lendemain du patch. Deux autres suivent le 18 décembre, à 02:00 et à 12:00, et la phase suisse et le top 8 ont lieu les 19 et 20 décembre. Chacun apporte deux decks sans aucune carte en commun, sans ban, et doit gagner avec les deux. Toutes les cartes du jeu sont autorisées, les nouvelles comprises : Koin l'avait déjà écrit dans son post Steam sur le tournoi. L'inscription se fait sur [compete.origins-tcg.com](https://compete.origins-tcg.com/).

## Grading : cinq catégories, mêmes probabilités {#grading}

Les catégories des cartes gradées passent à cinq. Les probabilités de les obtenir ne changent pas, écrit Koin.

- **Error**: 1
- **Glitched**: 1,5–6,5
- **Clean**: 7–9,5
- **Perfect**: 10
- **Enhanced**: 10 avec l'étiquette noire

Quand vous révélez une carte gradée, le jeu affiche maintenant aussi la probabilité d'obtenir cette carte avec cette note.

## Les autres améliorations {#ameliorations}

- **Boutique.** Les objets à durée limitée affichent un compte à rebours, « Gone forever in » ; dans les dernières 24 heures, les offres payées avec la monnaie du jeu portent un avertissement rouge, « Last chance ».
- **Marketplace.** Les prix sont dans la devise de votre portefeuille Steam.
- **Classé.** On peut voir le classement final de la saison précédente, les Grandmasters voient leur rang mondial sur Home et un bouton mène en bas du classement.
- **Prestige.** Les niveaux, les Curio Chests et les Prestige Point Cards s'expliquent au survol, et le solde de points apparaît dans les récompenses de fin de partie.
- **Collection et partie.** Vos cartes passent en premier, les boîtiers de grading ne cachent plus les cartes en main ni dans la liste du deck, et la main de l'adversaire s'illumine quand un effet y renvoie une carte.
- **Honor Crests** en 3D, avec cinq niveaux de rareté, de Common à Mythic.
- **Performances.** Le jeu utilise moins de mémoire pendant les longues sessions.

## Sur OriginsMeta {#originsmeta}

- La [base de données des cartes](/fr/cards), le [deck builder](/fr/deck-builder), les [lieux](/fr/locations) et [MetaShifting](/fr/metashifting) sont en 0.9.1. Chaque carte modifiée montre ses valeurs d'avant et d'aujourd'hui.
- Il nous reste à vérifier dans le jeu les nouvelles cartes et les textes modifiés : d'ici là, leurs fiches le signalent.

## Ce que nous ne savons pas encore {#a-savoir}

- Quelles sont les deux cartes qui portent le total à 24 : les notes ne les nomment pas, et nous les ajouterons quand nous pourrons les lire dans le jeu.
- Si la réduction de Twister Toss et de Merlin's Prophecy ne vaut que pour la copie donnée par le pouvoir légendaire, comme c'est déjà le cas avec King Arthur, ou aussi pour les copies du deck.
- Les dates précises des cartes qui manquent : Koin dit seulement qu'elles arrivent d'ici à la fin janvier.

Sources : le [post de Koin sur Steam sur la 0.9.1](https://store.steampowered.com/news/app/4429430/view/1852363463725900) (16 décembre 2026, 18:10 UTC) ; sur le Discord officiel d'Origins TCG, #game-announcements, la liste des nouvelles cartes de Sylvermyst (12 décembre, 02:47 UTC) ; pour le tournoi, le [post Steam sur le Christmas Clash](https://store.steampowered.com/news/app/4429430/view/1851095567589368). Cet article est paru le 12 décembre avec la première version des notes ; nous l'avons corrigé le jour même, quand Koin a rectifié sa liste de cartes.

Mise à jour du 16 décembre : le patch a un numéro, 0.9.1, et les notes définitives de Koin sont sur Steam. Nous avons réécrit l'article à partir d'elles, avec les cinq nouveaux lieux, les capacités perdues pour de bon et les catégories du grading.`,
    highlights: [
      { label: "Sorti le 16 décembre", text: "deux nouveaux Boss à battre, Chaos et Bounce", anchor: "sortie" },
      { label: "Nouvelle règle", text: "les capacités retirées ne reviennent plus", anchor: "capacites-perdues" },
      { label: "Phantom of the Opera", text: "une nouvelle Légendaire et neuf cartes fondées sur les déplacements", anchor: "phantom" },
      { label: "Cinderella", text: "une Légendaire et onze cartes autour des personnages qui reviennent en main", anchor: "cinderella" },
      { label: "19 cartes changent", text: "le tableau complet, avant et après", anchor: "changements" },
      { label: "Cinq lieux", text: "Royal Rose Garden, Midnight Belltower et trois autres", anchor: "lieux" },
      { label: "Grading", text: "cinq catégories, avec les mêmes probabilités", anchor: "grading" },
      { label: "Christmas Clash", text: "joué avec ce patch dès le 17 décembre, nouvelles cartes comprises", anchor: "christmas-clash" },
    ],
    faq: [
      { q: "Que contient le patch 0.9.1 d'Origins TCG ?", a: "Deux nouveaux decks, menés par Phantom of the Opera et Cinderella, 19 changements d'équilibrage, cinq lieux, cinq catégories pour les cartes gradées et une nouvelle règle : les capacités retirées à une carte ne reviennent plus. Koin Games a publié les notes le 16 décembre 2026." },
      { q: "Comment obtenir les cartes de Phantom of the Opera et de Cinderella ?", a: "En battant les deux nouveaux Boss, Chaos et Bounce : chacun débloque son deck. Les cartes listées par Koin Games sont 22 ; le post Steam parle de 24." },
      { q: "Quelles cartes d'Origins TCG sont affaiblies par la 0.9.1 ?", a: "Roo passe de 2/4 à 2/3, Obliterate de 10 à 9 dégâts, Paul Bunyan de 7 à 8 mana et Ali Baba de 2/3 à 2/2. Humpty perd 2 Puissance mais coûte 2 mana au lieu de 3." },
      { q: "Les capacités retirées par Holy Water ou Anti-Magic Vault reviennent-elles ?", a: "Non. Depuis le patch 0.9.1, une carte qui perd toutes ses capacités les a perdues pour de bon, même si elle retourne en main, dans le deck ou au cimetière." },
      { q: "Peut-on jouer les nouvelles cartes au Christmas Clash ?", a: "Oui. Koin Games autorise toutes les cartes du jeu, y compris celles de la 0.9.1. Les qualifications ont lieu les 17 et 18 décembre 2026." },
    ],
  },
  "originsmeta-tracker-2-0": {
    title: "OriginsMeta Tracker 2.0 arrive avec Origins TCG 0.9 : chaque carte de la partie, en direct et sur Twitch",
    metaTitle: "OriginsMeta Tracker 2.0 pour Origins TCG 0.9",
    description:
      "OriginsMeta Tracker 2.0 arrive avec Origins TCG 0.9 : chaque carte jouée des deux côtés, cimetières exacts, mana et barrières en direct, du neuf en stream.",
    summary:
      "OriginsMeta Tracker 2.0, notre application gratuite pour Windows consacrée à Origins TCG, sort en même temps que la version 0.9 du jeu. Elle enregistre toute seule chaque partie avec toutes les cartes jouées par vous et par votre adversaire, sorts compris, tient les deux cimetières à jour sans erreur et affiche en direct la manche, le mana et la vie des barrières : au-dessus du jeu, dans OBS et dans l'extension Twitch. Si vous l'avez déjà, elle se met à jour toute seule.",
    highlights: [
      { label: "Chaque partie, carte par carte", text: "toutes les cartes jouées par vous et par votre adversaire, sorts compris", anchor: "chaque-partie" },
      { label: "Le Deck tracker en direct", text: "cartes restantes, piochées et jouées, cimetières exacts, mana et barrières", anchor: "deck-tracker" },
      { label: "Pour les streamers", text: "des panneaux dans le style du jeu, dans OBS et dans l'extension Twitch", anchor: "streamers" },
      { label: "Plus léger", text: "moins lourd pour votre PC avec Origins TCG 0.9", anchor: "plus-leger" },
      { label: "Comment l'obtenir", text: "il se met à jour tout seul ; les nouveaux le téléchargent gratuitement", anchor: "comment-lobtenir" },
    ],
    body: `## En bref {#en-bref}

OriginsMeta Tracker 2.0 sort en même temps que la version 0.9 d'Origins TCG. C'est la plus grosse mise à jour de notre application pour Windows depuis son ouverture à tous : des parties enregistrées avec plus de précision, un Deck tracker qui suit chaque carte, des panneaux dans le style du jeu et du neuf pour celles et ceux qui streament. Il est gratuit avec un compte OriginsMeta et, si vous avez déjà le Tracker, il se met à jour tout seul. Tout ce qu'il fait est sur la [page d'OriginsMeta Tracker 2.0](/fr/tracker-2).

## Chaque partie, carte par carte {#chaque-partie}

À la fin de chaque partie, le Tracker l'enregistre tout seul : résultat, deck, partie classée ou non, Légendaire de votre adversaire et, manche par manche, les cartes jouées par vous et par votre adversaire. Avec la 0.9, il est plus précis qu'avant : chaque carte, sorts compris, avec la personne qui l'a jouée.

- **Mulligan** : les cartes que vous renvoyez quittent votre main, et le compte des cartes restantes dans votre deck reste juste.
- **Win rates** : vos parties alimentent aussi les win rates anonymes d'[Analytics](/fr/analytics), Légendaires, decks et cartes, uniquement des totaux et jamais qui a joué.

## Un Deck tracker en direct qui ne rate rien {#deck-tracker}

Pendant la partie, les panneaux au-dessus du jeu suivent :

- les cartes restantes dans votre deck, celles que vous avez piochées et celles que vous avez jouées ;
- les cartes révélées par votre adversaire ;
- les deux cimetières, exacts, y compris les cartes qui reviennent en jeu ;
- la manche, le mana et la vie des barrières ;
- les lieux, avec leur nom et leur texte.

## Pour les streamers {#streamers}

Les panneaux ont désormais le style du jeu : la carte de détail dessinée comme vous la voyez dans Origins TCG, avec les polices et les couleurs du jeu. Les mêmes panneaux vont dans OBS et dans l'extension Twitch.

Avec l'extension, vos spectateurs survolent les cartes du plateau pour les lire, ouvrent votre deck et voient ce que votre adversaire a révélé, lieux compris. Si vous préférez qu'ils ne voient pas votre main, activez **Hide my hand from viewers** (« masquer ma main aux spectateurs ») dans l'application. Pour installer le Tracker et l'extension pas à pas, suivez [votre layout Twitch](/fr/twitch).

## Plus léger pour votre PC {#plus-leger}

Avec Origins TCG 0.9, le Tracker pèse moins sur votre PC. Et si votre jeu n'est pas encore à jour, le Tracker fonctionne quand même.

## Comment l'obtenir {#comment-lobtenir}

Si vous avez déjà OriginsMeta Tracker, il passe tout seul à la 2.0 : quand il vous le demande, fermez le jeu pendant la mise à jour. Si vous ne l'avez pas encore, téléchargez-le depuis la [page Tracker](/fr/tracker) avec votre compte OriginsMeta : il est gratuit et fonctionne sous Windows 10 et 11 (64 bits). Le [guide d'installation](/fr/tracker#installation) vous accompagne étape par étape.

## Ce qu'il ne fait pas {#ce-quil-ne-fait-pas}

- Il n'enregistre ni les parties amicales ni les parties contre des bots : entraînement, boss et tutoriel restent en dehors.
- Il n'affiche jamais le nom des joueurs ni le rang de votre adversaire, et ne dit jamais si votre adversaire est un bot.
- Il ne modifie jamais le jeu.

OriginsMeta est un site de fans non officiel, non affilié à Koin Games.`,
    faq: [
      { q: "Faut-il retélécharger OriginsMeta Tracker 2.0 ?", a: "Non : si vous avez déjà OriginsMeta Tracker, il passe tout seul à la 2.0 ; fermez le jeu quand l'application vous le demande. Les nouveaux le téléchargent depuis la page Tracker avec un compte OriginsMeta gratuit." },
      { q: "OriginsMeta Tracker 2.0 fonctionne-t-il avant que le jeu passe à la 0.9 ?", a: "Oui : il fonctionne même si Origins TCG n'est pas encore à jour. Avec la version 0.9 du jeu, il enregistre chaque carte de la partie, sorts compris, avec la personne qui l'a jouée." },
      { q: "Avec l'extension Twitch d'OriginsMeta, les spectateurs voient-ils ma main ?", a: "Seulement si vous le voulez : activez Hide my hand from viewers dans l'application et vos spectateurs ne verront pas les cartes de votre main." },
    ],
  },
  "patch-notes-0-9": {
    title: "Notes de patch 0.9 d'Origins TCG : 12 cartes et 20 lieux en plus, Lancelot et Reflection changent",
    metaTitle: "Patch 0.9 d'Origins TCG : 12 cartes et 20 lieux",
    description:
      "Notes du patch 0.9 d'Origins TCG : 12 cartes et 20 lieux en plus, Lancelot, Reflection et sept lieux modifiés, le Battle Log et le Collector Pass.",
    summary:
      "Le 8 décembre 2026, Koin Games a publié les notes de la mise à jour 0.9 d'Origins TCG, la plus grande à ce jour selon le studio. Elle ajoute 12 cartes et 20 lieux, modifie Lancelot, Reflection et sept lieux déjà présents, et apporte le Battle Log, le Collector Pass et un Marketplace dans le jeu. Le prochain équilibrage est prévu pour le 16 décembre, avant le Christmas Clash.",
    body: `**Mise à jour du 9 décembre :** la 0.9 est dans le jeu. L'article donne maintenant les noms et les textes des 12 nouvelles cartes, lus dans le jeu.

## Quand elle arrive {#quand}

Koin Games a publié les notes de la mise à jour 0.9 d'Origins TCG sur Steam le **8 décembre 2026 à 18:07 UTC** (19:07 en Europe centrale). Les serveurs sont coupés pendant le déploiement : dans le post, Koin prévoyait de les rouvrir au bout de 4 à 5 heures environ, soit à peu près entre 22:00 et 23:00 UTC (entre 23:00 et minuit en Europe centrale). La mise à jour est sortie sur Steam à 22:50 UTC (23:50 en Europe centrale).

C'est la mise à jour que Tim Jooste avait fixée au 8 décembre dans le [State of Origins](/fr/news/state-of-origins-november-2026#mise-a-jour-0-9).

## 12 nouvelles cartes et 20 nouveaux lieux {#nouveautes}

**Douze cartes** et **vingt lieux** rejoignent le jeu. Les notes ne donnent ni leurs noms ni leurs textes : ceux des cartes, nous les avons lus dans le jeu, et les nouveaux lieux sont sur la [page des lieux](/fr/locations).

| Carte | Mana | ⚔️/❤️ | Texte |
| --- | --- | --- | --- |
| [Beowulf](/fr/cards/beowulf) | 4 | 2/5 | Quand je survis à des dégâts, je gagne +2⚔️ et j'inflige 2 dégâts à la barrière adverse ici. |
| [Dragon's Breath](/fr/cards/dragons-breath) | 1 | sort | Infligez 1 dégâts à un allié. Il inflige des dégâts égaux à sa ⚔️ à l'ennemi en face de lui. |
| [Eeyore's Tail](/fr/cards/eeyores-tail) | 1 | sort | Infligez 1 dégât à un personnage. Si cela ne le tue pas, cette carte revient dans votre main. |
| [Burning Oil](/fr/cards/burning-oil) | 2 | sort | Infligez 1 dégât à TOUS les personnages. |
| [Magic Lamp](/fr/cards/magic-lamp) | 2 | 0/3 | Quand je subis des dégâts, ajoutez un sort aléatoire à votre main. |
| [Slime](/fr/cards/slime) | 3 | 2/2 | Quand je survis à des dégâts, invoquez un Slime [2⚔️/2❤️] sur une case aléatoire. |
| [Baba Yaga](/fr/cards/baba-yaga) | 4 | 3/3 | À la révélation : Infligez 1 dégât à N'IMPORTE QUEL autre personnage et donnez-lui +3⚔️. |
| [Count Orlok](/fr/cards/count-orlok) | 4 | 3/7 | Contact mortel. Les capacités À la mort et Renaissance ne se produisent pas. |
| [Bell Witch](/fr/cards/bell-witch) | 5 | 1/4 | Doublez tous vos dégâts ici. |
| [Eeyore](/fr/cards/eeyore) | 5 | 3/5 | Piétinement. Quand je subis des dégâts, je gagne +3⚔️. |
| [Grendel](/fr/cards/grendel) | 5 | 5/5 | Quand j'attaque, infligez 1 dégât à TOUS les autres personnages et barrières ici. |
| [Sinbad](/fr/cards/sinbad) | 5 | 3/5 | Quand je subis des dégâts, vous gagnez +1 mana à la manche suivante. |

[Beowulf](/fr/cards/beowulf) est la treizième [Légendaire](/fr/guides/origins-tcg-legendaries) du jeu. À la tête d'un deck, elle a ce pouvoir : « Début de partie : Ajoute Dragon's Breath à ta main. »

## Lancelot et Reflection changent {#cartes}

- **Lancelot** renforce désormais chaque allié Bon qui entre en jeu dans son lieu, y compris les personnages invoqués. Le bonus reste de +2/+2. Avant, seuls comptaient les personnages Bons que vous y jouiez.
- **Reflection** répète désormais chaque capacité À la révélation de vos alliés qui se produit pendant le reste de la manche. Avant, elle répétait celles des alliés déjà révélés, et vous la jouiez donc après eux. Maintenant, vous la jouez **avant**, comme Merlin's Prophecy.

## Les lieux qui changent {#lieux}

| Lieu | Avant | Avec la 0.9 |
| --- | --- | --- |
| Giant's Beacon | la carte piochée coûte 1 | la carte piochée coûte 5 |
| Gold Spinning Wheel | toutes les cartes coûtent 1 de moins | seuls les sorts coûtent 1 de moins |
| The Gallows | votre personnage qui entre en jeu détruit l'ennemi en face de lui | il détruit un ennemi aléatoire dans ce lieu |
| The Hill | après le combat, détruit les personnages à la Puissance la plus basse | après le combat, détruit tous les personnages sauf ceux à égalité pour la Puissance la plus haute |
| Wonderland | inverse l'ordre de combat | donne Movable aux personnages présents |
| Tectonic Decay | | s'appelle désormais London Bridge |
| Training Dojo | | retiré des lieux du mode classé et des tournois |

**Movable** est le nouveau mot-clé pour Move ; Koin l'appliquera plus largement dans la prochaine mise à jour. Les notes mentionnent aussi des corrections sur les interactions avec Defender, Move, Rebirth, Silence et plusieurs cartes et lieux : certains cas limites peuvent fonctionner autrement, alors vérifiez vos combos.

## Prochain équilibrage : le 16 décembre {#equilibrage}

En général, Koin ne mélange pas l'équilibrage et les grandes mises à jour : les prochains changements arrivent donc à part, juste avant le Christmas Clash, le tournoi du 17 au 20 décembre. Les notes de la 0.9 indiquaient le 15 décembre. **Mise à jour du 12 décembre :** Koin les prévoit maintenant pour le **16 décembre** et les a déjà publiés, avec deux nouveaux decks : [tous les changements](/fr/news/patch-notes-1216-phantom-cinderella). Sur l'état du méta, le studio écrit qu'à la [Harvest Bowl](/fr/news/harvest-bowl-baine1-wins), toutes les cartes disponibles sont apparues dans au moins un deck.

## Battle Log {#battle-log}

Le Battle Log montre ce qui s'est passé pendant la partie. Vous l'ouvrez avec le bouton à gauche de l'écran ou avec la touche **L**, et il compte quatre onglets : Log, Played (cartes jouées), Destroyed (détruites) et Graveyard (cimetière).

## Saisons classées et VP {#classe}

- Chaque saison a son propre classement et des récompenses en édition limitée. Quand elle se termine, l'écran Home montre où vous avez fini et d'où vous repartez.
- Les ligues en dessous d'Arcane ont de nouveaux noms et de nouvelles couleurs, et le Ranked Track donne des cadres d'avatar (Avatar Frames).
- **VP et matchmaking.** Koin donne raison aux joueurs que la montée en Grandmaster frustre. La 0.9 apporte de petits ajustements qui devraient aider dans les premières ligues ; pour Grandmaster, une correction plus importante est prévue dans la prochaine mise à jour.

## Collector Pass, Prestige et Marketplace {#collection}

Koin répète que tout cela est cosmétique : chaque carte compétitive s'obtient toujours gratuitement en jouant.

- **Lifetime Collector Pass.** Un achat unique, sans renouvellement, déjà compris pour les contributeurs du Kickstarter.
- **Curio Chests.** Avec le pass, vous en gagnez un par semaine en jouant et en montant de niveau. Ils contiennent des objets de collection limités, qui peuvent être des cartes et des cosmétiques, et l'XP vers le niveau suivant est conservée d'une semaine à l'autre.
- **Prestige et Honor Crests.** Les parties classées et les Boss Battles donnent de la Prestige XP, avec un bonus hebdomadaire qui double celle du mode classé jusqu'à épuisement. Terminer le parcours donne un Honor Crest, qui a six niveaux et s'affiche à côté de votre nom en partie. Le parcours repart de zéro à chaque extension ; le pass et les emblèmes restent.
- **Prestige Point Cards.** Vendues à part, jusqu'à cinq actives à la fois, elles se remplissent toutes en même temps. Les points se dépensent dans le Prestige Shop, qui propose aussi 48 cartes Prestige pour une durée limitée.
- **Collection.** Une nouvelle page pour toutes vos cartes, vos cosmétiques et vos objets : elle indique combien d'exemplaires vous possédez, permet d'équiper vos favoris et comprend une barre de recherche et une section pour les dos de cartes.
- **Marketplace.** Vous achetez, vendez et échangez des objets de collection dans le jeu, via le Marché de la communauté Steam.
- **Capsules et gradation.** Les capsules à thème donnent un objet au hasard d'une série limitée. Les cartes des Curio Chests et du Prestige Shop reçoivent leur grade quand elles sont révélées, et un nouveau grade dépasse le 10 : **Enhanced 10**. Un système de trade-up des cartes Prestige est prévu pour une future mise à jour : Koin conseille de garder vos doubles.
- **Nouveaux cosmétiques.** Des Commanders 3D à prévisualiser dans le Prestige Shop, de nouveaux skins de Commander et un Robin Hood avec un bonnet de Père Noël, les avatars Santa Hood et Cyber Queen, des emotes animées et légendaires, d'autres titres de joueur et de nouveaux dos de cartes, dont les récompenses Grandmaster de l'hiver 2026.

Pour le contexte, lisez le [guide de Koin sur la collection](/fr/news/origins-tcg-collecting-guide-season-2).

## Combat, deck builder et Practice Mode {#ameliorations}

- **Combat plus rapide.** Les personnages attaquent lieu par lieu en une seule vague continue, et les phases sont plus courtes. Koin travaille encore sur la phase de révélation. Undo All est à côté de Ready, Ctrl+Z fonctionne aussi et l'alerte du minuteur commence à 15 secondes.
- **Deck builder.** Glisser-déposer, filtre pour les Légendaires, jusqu'à six cartes par ligne, decks à réordonner, cartes favorites et un bouton Edit Deck dans la sélection rapide de deck. Les **codes de deck** font désormais environ 30 caractères, et les anciens fonctionnent toujours.
- **Practice Mode.** Vous choisissez le deck que joue Big Bob, même l'un des vôtres, et la difficulté, Easy ou Hard. L'IA prend aussi de meilleures décisions et réfléchit plus vite, surtout dans les parties hors ligne.
- **Audio et corrections.** Musique adaptative (les morceaux sont encore provisoires), meilleurs sons de combat et nouveaux effets pour les Commanders, les cartes et les lieux. Koin a aussi corrigé des problèmes de matchmaking et de reconnexion, des objets manquants dans l'inventaire et des problèmes de synchronisation avec Steam.

## Sur OriginsMeta {#originsmeta}

Les 12 cartes sont dans la [base de données des cartes](/fr/cards) et dans le [deck builder](/fr/deck-builder), et ne sont plus dans le [Theory craft](/fr/theory-craft) : les decks theory craft qui les utilisent, sans autre carte hors du jeu, sont maintenant parmi les [decks individuels](/fr/decks). Les [lieux](/fr/locations) déjà présents sur le site ont leurs nouveaux effets.

## Ce que nous ne savons pas encore {#a-savoir}

- Combien il y a de nouveaux lieux : l'image du post Steam en annonce 22, les notes vingt.
- En quoi consistera la correction pour Grandmaster, et quand sort la prochaine mise à jour.

Sources : le post « Our biggest update ever is here! » sur Steam (8 décembre 2026, 18:07 UTC) et, pour les dates du tournoi, le post Steam de Koin sur le Christmas Clash. Noms, statistiques et textes des 12 cartes : le jeu, version 0.9, lu le 8 décembre 2026.`,
    highlights: [
      { label: "Nouveau contenu", text: "12 cartes et 20 lieux", anchor: "nouveautes" },
      { label: "Lancelot et Reflection", text: "les alliés invoqués comptent aussi, et Reflection se joue désormais avant", anchor: "cartes" },
      { label: "Sept lieux", text: "The Hill, The Gallows, Wonderland et d'autres ; Training Dojo quitte le mode classé", anchor: "lieux" },
      { label: "Prochain équilibrage", text: "le 16 décembre, avant le Christmas Clash", anchor: "equilibrage" },
      { label: "Battle Log", text: "touche L pendant la partie", anchor: "battle-log" },
      { label: "Collection", text: "Collector Pass, Curio Chests, Prestige et Marketplace", anchor: "collection" },
      { label: "Combat et deck builder plus rapides", text: "codes de deck plus courts, et les anciens fonctionnent toujours", anchor: "ameliorations" },
    ],
    faq: [
      {
        q: "Quoi de neuf dans la mise à jour 0.9 d'Origins TCG ?",
        a: "12 nouvelles cartes, 20 nouveaux lieux, le Battle Log, des saisons classées avec leur propre classement, le Lifetime Collector Pass avec des Curio Chests hebdomadaires, le système Prestige et un Marketplace dans le jeu. Lancelot, Reflection et sept lieux existants changent.",
      },
      {
        q: "Comment fonctionne Reflection après la mise à jour 0.9 ?",
        a: "Elle répète chaque capacité À la révélation de vos alliés qui se produit pendant le reste de la manche. Vous la jouez donc avant les cartes à répéter, comme Merlin's Prophecy, et non plus après.",
      },
      {
        q: "Quand arrive le prochain équilibrage d'Origins TCG ?",
        a: "Koin Games le prévoit pour le 16 décembre 2026, la veille du Christmas Clash, le tournoi du 17 au 20 décembre. Les notes de la 0.9 indiquaient le 15. Les changements sont déjà publics.",
      },
      {
        q: "Les anciens codes de deck d'Origins TCG fonctionnent-ils encore avec la 0.9 ?",
        a: "Oui. Les nouveaux codes font environ 30 caractères, et Koin écrit que les anciens fonctionnent toujours.",
      },
    ],
  },
  "harvest-bowl-baine1-wins": {
    title: "Baine1, huitième tête de série, remporte la Harvest Bowl d'Origins TCG avec Legion of the Dead",
    metaTitle: "Baine1 remporte la Harvest Bowl d'Origins TCG",
    description:
      "Baine1 gagne la Harvest Bowl d'Origins TCG avec Legion of the Dead : huitième tête de série, 2-1 en finale contre donbaguar. Top 8, lots, prochain tournoi.",
    summary:
      "Avec Legion of the Dead, Baine1 a remporté la Harvest Bowl, que Koin Games présente comme son premier tournoi d'Origins TCG en Accès anticipé. Huitième tête de série après sept rondes suisses, Baine1 a battu klasu, l'unique 7-0 de la journée, puis ShinyQB et, en finale, donbaguar 2-1. Le titre vaut la carte trophée Three Not So Little Pigs 1/1, trois autres promos de tournoi et le dos de carte de la Harvest Bowl ; le prochain tournoi de Koin a lieu les 19 et 20 décembre.",
    highlights: [
      { label: "Baine1 l'emporte", text: "avec Legion of the Dead, en partant huitième tête de série", anchor: "victoire" },
      { label: "Des surprises dans tous les quarts", text: "la tête de série la moins bien classée gagne les quatre, klasu sort après un 7-0 en rondes suisses", anchor: "top-8" },
      { label: "Les decks", text: "Three Not So Little Pigs pour 70 des 128 joueurs, et la liste de Baine1", anchor: "decks" },
      { label: "Sept rondes suisses", text: "au Top 8, le 7-0 et les sept bilans à 6-1", anchor: "rondes-suisses" },
      { label: "Récompenses", text: "quatre promos et un dos de carte pour Baine1, un formulaire de Koin pour le Top 128", anchor: "recompenses" },
      { label: "Prochain tournoi", text: "les 19 et 20 décembre, détails à venir", anchor: "prochain-tournoi" },
    ],
    body: `Baine1 a remporté la Harvest Bowl, que Koin Games présente comme son premier tournoi de l'Accès anticipé d'Origins TCG et qui s'est jouée les 28 et 29 novembre 2026 sur la plateforme de tournois d'OriginsMeta. Dimanche, Baine1 a terminé les sept rondes suisses en huitième tête de série, puis a gagné trois matchs d'affilée au meilleur des trois manches dans le Top 8. La finale contre donbaguar s'est terminée sur un 2-1 le 30 novembre, peu après 01:30, heure de Paris (00:30 UTC), et quelques minutes plus tard, Koin a annoncé le résultat sur X.

## Baine1 l'emporte avec Legion of the Dead {#victoire}

Baine1 a joué [Legion of the Dead](/fr/cards/legion-of-the-dead), le sort Légendaire à 7 mana qui remplit votre plateau de Zombies 2/2, comme le montrait aussi le visuel publié par Koin avec le résultat. La liste complète, avec la réserve, se trouve plus bas, dans la partie consacrée aux decks.

La journée de Baine1 :

- **Rondes suisses, 6-1.** Deux victoires, une défaite 0-2 contre stefsot à la troisième ronde, puis quatre victoires d'affilée. Selon les critères de départage, c'est la huitième tête de série, le dernier rang parmi les bilans à 6-1.
- **Quart de finale :** 2-0 contre klasu, tête de série numéro 1, qui avait remporté les sept rondes suisses.
- **Demi-finale :** 2-1 contre ShinyQB.
- **Finale :** 2-1 contre donbaguar.

## Le Top 8 {#top-8}

Le Top 8 se jouait en élimination directe, avec les têtes de série établies d'après le classement des rondes suisses. Les quatre quarts de finale ont tous été gagnés par la tête de série la moins bien classée, et quatre matchs sur sept sont allés jusqu'à la troisième manche.

**Quarts de finale**

- Baine1 (8) bat klasu (1) 2-0
- ShinyQB (5) bat AlexSexy (4) 2-0
- ragnarosich (7) bat joshpaulwalsh (2) 2-1
- donbaguar (6) bat simotea3 (3) 2-0

**Demi-finales**

- Baine1 bat ShinyQB 2-1
- donbaguar bat ragnarosich 2-1

**Finale**

- Baine1 bat donbaguar 2-1

Le classement, les appariements de chaque ronde et le tableau sont sur la [page du tournoi de la journée finale](/fr/tournaments/harvest-bowl-finals).

## Les decks de la journée finale {#decks}

Avec la clôture du tournoi, les listes des 128 joueurs de la journée finale sont devenues publiques sur la [page du tournoi](/fr/tournaments/harvest-bowl-finals). On jouait avec un seul deck principal, la Légendaire plus 12 cartes de base en deux exemplaires, et une réserve de 3 cartes au maximum.

**Le deck de Baine1 :** [Legion of the Dead](/fr/cards/legion-of-the-dead) avec [Bagheera](/fr/cards/bagheera), [Roo](/fr/cards/roo), [Rumple](/fr/cards/rumple), [Ali Baba](/fr/cards/ali-baba), [Humpty](/fr/cards/humpty), [Spellbook](/fr/cards/spellbook), [Searing Light](/fr/cards/searing-light), [Boitata](/fr/cards/boitata), [Bridge Troll](/fr/cards/bridge-troll), [Paul Bunyan](/fr/cards/paul-bunyan), [Forbidden Knowledge](/fr/cards/forbidden-knowledge) et [Obliterate](/fr/cards/obliterate). Réserve : [Jack](/fr/cards/jack), [First Aid](/fr/cards/first-aid) et [Franken Bride](/fr/cards/franken-bride). Vous pouvez [ouvrir le deck dans le deck builder](/fr/deck-builder#OM1.eyJuIjoiQmFpbmUxIC0gSGFydmVzdCBCb3dsIiwibCI6ImxlZ2lvbi1vZi10aGUtZGVhZCIsImMiOlsicnVtcGxlIiwic2VhcmluZy1saWdodCIsImh1bXB0eSIsInJvbyIsImFsaS1iYWJhIiwiYnJpZGdlLXRyb2xsIiwic3BlbGxib29rIiwiYm9pdGF0YSIsIm9ibGl0ZXJhdGUiLCJwYXVsLWJ1bnlhbiIsImZvcmJpZGRlbi1rbm93bGVkZ2UiLCJiYWdoZWVyYSJdLCJ4IjpbXX0) et y copier le code du jeu.

Les Légendaires du Top 8 :

| Tête de série | Nom | Légendaire | Résultat |
| --- | --- | --- | --- |
| 1 | klasu | Van Helsing | Quarts |
| 2 | joshpaulwalsh | Three Not So Little Pigs | Quarts |
| 3 | simotea3 | Three Not So Little Pigs | Quarts |
| 4 | AlexSexy | Three Not So Little Pigs | Quarts |
| 5 | ShinyQB | Van Helsing | Demi-finale |
| 6 | donbaguar | Three Not So Little Pigs | Finale |
| 7 | ragnarosich | Dracula | Demi-finale |
| 8 | Baine1 | Legion of the Dead | Victoire |

[Three Not So Little Pigs](/fr/cards/three-not-so-little-pigs) était la Légendaire de 70 des 128 joueurs, soit 55 % des participants. Suivent [Van Helsing](/fr/cards/van-helsing) avec 20, Legion of the Dead avec 19, [King Arthur](/fr/cards/king-arthur) avec 7 et [Dracula](/fr/cards/dracula) avec 5 ; Robin Hood et Mulan comptaient deux joueurs chacune, Queen of Hearts, Merlin et Dr. Frank un chacune. Parmi les 19 decks Legion of the Dead, le mieux classé après les rondes suisses était celui de Baine1, à la huitième place ; les deux suivants ont terminé dixième et onzième.

Parmi les cartes de base, Roo figurait dans 102 des 128 decks, Boitata dans 97, Bridge Troll et Obliterate dans 76. Boitata et Bridge Troll figuraient chacune dans sept des huit decks du Top 8.

## Sept rondes suisses {#rondes-suisses}

La journée finale a commencé à 16:00, heure de Paris (15:00 UTC), avec 128 joueurs : les 64 premiers de chaque qualification du samedi, avec les decks qu'ils avaient remis pour leur qualification. À la première ronde, les joueurs qualifiés par le tableau des gagnants ont affronté ceux qui venaient du tableau des perdants. Tous les matchs se jouaient au meilleur des trois manches : la première manche avec le deck principal, puis jusqu'à 3 cartes de la réserve pouvaient entrer.

Le seul 7-0 est celui de klasu, qui a battu à la dernière ronde la deuxième tête de série, joshpaulwalsh. Sept joueurs ont terminé à 6-1, et tous les sept sont entrés dans le Top 8, classés selon les critères de départage fixés pour le tournoi : les points de match, puis le pourcentage de matchs gagnés par les adversaires, le pourcentage de manches gagnées et le pourcentage de manches gagnées par les adversaires. Vingt et un autres ont terminé à 5-2, à une victoire du Top 8.

Les matchs ont été serrés : sur les 393 matchs de rondes suisses réellement joués, sans compter les byes et les victoires par forfait, 173 sont allés jusqu'à la troisième manche, soit 44 %.

## Deux jours, 1 024 joueurs {#deux-jours}

Le samedi 28 novembre, 1 024 joueurs ont commencé les deux qualifications, des tableaux à double élimination de 512 joueurs, à 16:00 et à 22:00, heure de Paris (15:00 et 21:00 UTC), et les 64 premiers de chacune sont passés au dimanche. Tim Jooste, CEO de Koin Games, a écrit sur X que les inscriptions, liste d'attente comprise, avaient dépassé les 1 400. Sur Discord, Tim a ajouté que tous les joueurs avaient toutes les cartes à leur disposition sans dépenser un seul dollar, et y a vu la preuve que passer d'un modèle à la Marvel Snap à ce que Koin appelle le Free-2-Compete était la bonne décision.

La journée finale a été diffusée en direct sur la chaîne Twitch officielle, et la retransmission se trouve sur la chaîne YouTube officielle, en deux vidéos : [partie 1](https://www.youtube.com/watch?v=xKYBgdYdgAU) et [partie 2](https://www.youtube.com/watch?v=vvsCTQZjXNQ).

## Récompenses {#recompenses}

Les récompenses sont des cartes promo de tournoi, et elles se cumulent, comme Koin l'a écrit dans sa mise à jour Kickstarter consacrée à la Harvest Bowl :

- **Première place :** la promo Tournament Winner de [Three Not So Little Pigs](/fr/cards/three-not-so-little-pigs), une carte trophée 1/1 réservée à qui remporte le tournoi
- **Top 4 :** la promo de [Golden Egg](/fr/cards/golden-egg)
- **Top 16 :** la promo de [Scarecrow](/fr/cards/scarecrow)
- **Top 32 :** la promo de [Dorothy](/fr/cards/dorothy)
- **Top 128**, c'est-à-dire tous ceux qui ont atteint la journée finale : le dos de carte de la Harvest Bowl

Baine1 repart donc avec quatre cartes promo et le dos de carte, comme l'indique le post officiel, tandis que donbaguar, ShinyQB et ragnarosich reçoivent les trois promos Golden Egg, Scarecrow et Dorothy. Pour recevoir les récompenses, Koin demande au Top 128 de remplir un formulaire, dont le lien se trouve dans le salon des annonces du [Discord officiel](https://discord.gg/originstcg), et demande à tous ceux qui ont joué leur avis sur le tournoi.

## Prochain tournoi : les 19 et 20 décembre {#prochain-tournoi}

apix, qui organise les tournois de Koin, a annoncé sur le Discord officiel que le prochain tournoi aura lieu le dernier week-end avant Noël, les 19 et 20 décembre 2026, et que les détails restent à annoncer. Dans le [State of Origins](/fr/news/state-of-origins-november-2026#tournois), Tim a dit qu'à partir de décembre, Koin organise ses tournois sur son propre site, sans la limite de joueurs de la Harvest Bowl. Le circuit compétitif, avec des tournois hebdomadaires et mensuels, des Open Set Cups et les Worlds, démarre avec le set complet début 2027 : [le plan de Koin](/fr/news/origins-tcg-competitive-ecosystem-2027).

## Ce que nous ne savons pas encore {#a-savoir}

- Quand les récompenses arriveront sur les comptes des joueurs.
- Le format, les horaires et les inscriptions du tournoi des 19 et 20 décembre.

Sources : le post officiel d'Origins TCG sur X avec le visuel de Baine1 (30 novembre 2026, 00:46 UTC), l'annonce d'apix sur le Discord officiel (30 novembre), le post de Tim Jooste sur X et son message sur Discord (29 novembre), la mise à jour Kickstarter de Koin consacrée à la Harvest Bowl pour les récompenses, ainsi que le classement, les résultats et les listes des decks de la journée finale sur OriginsMeta.`,
    faq: [
      {
        q: "Qui a remporté la Harvest Bowl d'Origins TCG ?",
        a: "Baine1, avec Legion of the Dead. Huitième tête de série après les rondes suisses, Baine1 a battu klasu, ShinyQB et, en finale, donbaguar 2-1.",
      },
      {
        q: "Quelle a été la Légendaire la plus jouée à la Harvest Bowl ?",
        a: "Three Not So Little Pigs : 70 des 128 joueurs de la journée finale et quatre decks du Top 8, dont celui de donbaguar en finale. Suivent Van Helsing (20 joueurs) et Legion of the Dead (19).",
      },
      {
        q: "Que contenait le deck de Baine1 ?",
        a: "Legion of the Dead avec deux exemplaires de Bagheera, Roo, Rumple, Ali Baba, Humpty, Spellbook, Searing Light, Boitata, Bridge Troll, Paul Bunyan, Forbidden Knowledge et Obliterate, plus une réserve avec Jack, First Aid et Franken Bride.",
      },
      {
        q: "Quelle est la récompense de la première place à la Harvest Bowl ?",
        a: "Quatre cartes promo de tournoi : la Tournament Winner 1/1 de Three Not So Little Pigs, Golden Egg, Scarecrow et Dorothy, plus le dos de carte de la Harvest Bowl, que reçoit tout le Top 128.",
      },
      {
        q: "Quand a lieu le prochain tournoi d'Origins TCG ?",
        a: "Les 19 et 20 décembre 2026, le dernier week-end avant Noël, comme Koin l'a annoncé sur Discord. Le format et les inscriptions n'ont pas encore été annoncés.",
      },
    ],
  },
  "kickstarter-final-week-promo-box-prestige-points": {
    title: "Kickstarter d'Origins TCG, derniers jours : 21 promos dans la Promo Box, une carte Prestige Points pour tous",
    metaTitle: "Kickstarter d'Origins TCG : les 21 promos dans la Promo Box",
    description:
      "Koin a mis les 21 promos dans la Promo Box dès Apprentice, offre une carte Prestige Points à chaque contributeur et limite de nouveau le palier Myth.",
    summary:
      "À cinq jours de la clôture du Kickstarter d'Origins TCG, Koin Games a mis les 21 promos des stretch goals dans l'Alpha Alt Art Promo Box, pour chaque palier à partir d'Apprentice, et ajoute une carte Prestige Points pour chaque contributeur. Le palier Myth est de nouveau limité, six promos secrètes arrivent en add-ons et les boosters coûtent 15 % de moins jusqu'à la fin, le 2 décembre à 09:01, heure de Paris.",
    highlights: [
      { label: "Promo Box", text: "les 21 promos à partir du palier Apprentice", anchor: "promo-box" },
      { label: "Pour chaque contributeur", text: "une carte Prestige Points", anchor: "prestige-points" },
      { label: "Palier Myth", text: "de nouveau limité à 10 par personnage", anchor: "myth" },
      { label: "Promos secrètes", text: "six cartes dans trois add-ons, cette semaine seulement", anchor: "promos-secretes" },
      { label: "15 % de remise", text: "bundles, boîtes et cases jusqu'au 2 décembre", anchor: "remise" },
      { label: "Ouvrir les boosters", text: "février 2027, avec le set complet", anchor: "ouvrir-les-boosters" },
    ],
    body: `Koin Games a annoncé les derniers changements du Kickstarter de l'Alpha Edition le 27 novembre, à cinq jours de la fin, dans une mise à jour sur Kickstarter et Steam et dans une vidéo de son CEO, Tim Jooste. La campagne se termine le **2 décembre 2026 à 09:01, heure de Paris** (08:01 UTC). Le 29 novembre à 14:10, heure de Paris, elle en était à 1 060 637 dollars de 3 559 contributeurs ; dans la vidéo, Tim la présente comme le septième jeu de cartes à collectionner le plus financé de l'histoire de Kickstarter.

## Les 21 promos dans la Promo Box {#promo-box}

L'**Alpha Alt Art Promo Box** contient désormais les 21 promos des stretch goals, quel que soit le total atteint par la campagne. Jusqu'au 27 novembre, chaque carte n'entrait dans la boîte que lorsque la campagne atteignait son stretch goal, et le 29 novembre, le total était encore en dessous des 1,25 million de dollars de Dracula. Koin écrit que ces cartes sont exclusives à la boîte.

La boîte est comprise dans chaque palier à partir d'**Apprentice** (199 $ ; dans la vidéo, Tim parle du « palier à 200 dollars ») : les contributeurs d'un palier inférieur peuvent passer à un palier supérieur pour l'obtenir. Toutes les cartes, avec leurs illustrateurs, sont dans notre [guide du Kickstarter](/fr/guides/origins-tcg-kickstarter#promos-alpha).

## Une carte Prestige Points pour chaque contributeur {#prestige-points}

En remerciement pour le million de dollars dépassé, chaque contributeur reçoit une **carte Prestige Points**. Dans la vidéo, Tim explique qu'elle ouvre la boutique Prestige, où vous achetez les objets limités de chaque set, comme les capsules et les cartes de la collection Prestige. Le système Prestige arrive avec la mise à jour 0.9 du 8 décembre, comme Tim l'avait annoncé dans le [State of Origins](/fr/news/state-of-origins-november-2026#mise-a-jour-0-9).

## Le palier Myth de nouveau limité {#myth}

Après les retours des joueurs, Koin rétablit la limite sur le palier Myth : seulement **10 places Myth par personnage**. Tim cite les cartes de Winnie-the-Pooh, Death et Alice et dit que quelques-unes sont déjà parties. Les paliers Legend, avec l'avatar doré, étaient déjà épuisés.

## Six promos secrètes, cette semaine seulement {#promos-secretes}

Jusqu'à la fin, chaque contributeur peut ajouter **six Secret Alt Art Promos** : trois scènes dessinées à la main, chacune avec une paire de personnages répartie sur deux cartes, si bien que la scène complète apparaît quand vous placez les deux cartes côte à côte. Dans la vidéo, Tim cite l'un des illustrateurs, Daniel.

- Chaque add-on contient un set de deux promos et **deux booster bundles**, et chaque promo arrive dans un founders slab noir.
- Chaque contributeur peut prendre un exemplaire de chacun des trois bundles, et ces add-ons sont le seul moyen d'obtenir les promos.

## 15 % de remise sur les boosters jusqu'à la fin {#remise}

Les add-ons de bundles, de boîtes et de cases coûtent **15 % de moins** jusqu'à la clôture de la campagne : le 1er décembre est donc le dernier jour complet. La limite est de 10 exemplaires de chaque add-on par contributeur. Pour les ajouter à une contribution déjà faite : Manage Pledge, confirmez votre palier, choisissez les add-ons, puis mettez à jour la contribution.

## Combien de boosters Alpha il y aura {#combien-de-boosters}

Sur le Discord officiel, le 25 novembre, Tim a estimé qu'il y aurait **environ 500 000 boosters** une fois le Kickstarter terminé, en comptant les boosters Alpha déjà vendus avant la campagne, les prix de la Crimson Cup et les giveaways : « moins d'un demi-million de boosters », un chiffre minuscule pour un premier tirage, selon lui. L'Alpha Edition n'est vendue que via le Kickstarter, donc son tirage est fixé à la fin de la campagne, et Koin l'annoncera. Koin prévoit aussi des données en temps réel sur le nombre d'exemplaires de chaque carte et sur la quantité de produits scellés qui existent.

## Quand vous pourrez ouvrir les boosters {#ouvrir-les-boosters}

Pas avant **février 2027**. Sur le Discord officiel, les 6 et 8 novembre, Tim a écrit que les boosters arriveront dans le jeu le jour où sortira le set complet Myths & Legends, 218 cartes avec les quatre derniers boss, et a donné cet ordre pour les récompenses : le Collector Pass en décembre, d'autres objets comme Big Bob entre décembre et février, les **boosters de l'Alpha Edition en février**. Le jour exact n'a pas été annoncé.

## Ce que nous ne savons pas encore {#a-savoir}

- Le nombre final de contributeurs et de boosters, que Koin donnera après la clôture.
- Le jour de février où vous pourrez ouvrir les boosters.

Les paliers, les add-ons et le lien vers la campagne sont sur notre [page du Kickstarter](/fr/kickstarter).

Sources : la mise à jour de Koin Games sur Kickstarter et Steam (27 novembre 2026), la vidéo de Tim Jooste sur la chaîne YouTube officielle, le post de Koin sur X du 27 novembre et les messages de Tim sur le Discord officiel (6, 8 et 25 novembre).`,
    faq: [
      {
        q: "Quand se termine le Kickstarter d'Origins TCG ?",
        a: "Le 2 décembre 2026 à 09:01, heure de Paris (08:01 UTC). La remise de 15 % sur les add-ons dure jusque-là, donc le 1er décembre est le dernier jour complet.",
      },
      {
        q: "Quels paliers du Kickstarter reçoivent l'Alpha Alt Art Promo Box ?",
        a: "Tous les paliers à partir d'Apprentice. Depuis le 27 novembre, la boîte contient les 21 promos des stretch goals, quel que soit le total atteint par la campagne.",
      },
      {
        q: "Quand pourra-t-on ouvrir les boosters d'Origins TCG ?",
        a: "En février 2027, le jour où le set complet Myths & Legends arrivera dans le jeu. Les boosters de l'Alpha Edition du Kickstarter arriveront aussi à ce moment-là ; le jour exact n'a pas été annoncé.",
      },
    ],
  },
  "origins-tcg-competitive-ecosystem-2027": {
    title: "Le circuit compétitif d'Origins TCG dès 2027 : défis hebdomadaires, tournois mensuels, Open Set Cups et Worlds",
    metaTitle: "Origins TCG compétitif : des défis hebdomadaires aux Worlds",
    description:
      "Compétition sur Origins TCG dès 2027, le plan de Koin : défis hebdomadaires, mensuels sur invitation, une Open Set Cup par set, points de tournoi et Worlds.",
    summary:
      "Koin Games a expliqué comment fonctionnera la compétition sur Origins TCG à partir de la sortie du set complet, début 2027. Les défis hebdomadaires mènent aux tournois mensuels sur invitation, chaque set a sa grande coupe ouverte à tous, et les points de tournoi gagnés pendant l'année mènent au Championnat du monde. Les tournois officiels passeront sur le Tournament Hub, le site de Koin.",
    highlights: [
      { label: "Défis hebdomadaires", text: "dans le jeu, sans heure de début", anchor: "hebdomadaires" },
      { label: "Tournois mensuels", text: "sur invitation, via les défis hebdomadaires", anchor: "mensuels" },
      { label: "Open Set Cups", text: "une par set, ouverte à tous", anchor: "open-set-cups" },
      { label: "Worlds", text: "en gagnant une Open Set Cup ou avec les points de tournoi", anchor: "points" },
      { label: "Tournament Hub", text: "le site de Koin pour les tournois officiels", anchor: "hub" },
      { label: "Récompenses par Légendaire", text: "une promo pour le meilleur joueur avec chaque Légendaire", anchor: "recompenses-par-legendaire" },
    ],
    body: `Le 25 novembre, apix, qui organise les tournois de Koin Games, a publié sur X « Our vision for the competitive ecosystem of Origins », la vision du studio pour le jeu compétitif, et le compte officiel l'a relayé : le système démarre officiellement avec la sortie du set complet, début 2027. Jusqu'ici, Origins n'a pas eu de calendrier de tournois, seulement des événements ponctuels comme la Crimson Cup et la Harvest Bowl. D'une certaine façon, écrit apix, la scène des tournois est elle aussi en Accès anticipé.

## Défis hebdomadaires {#hebdomadaires}

La marche la plus accessible. L'idée est qu'ils se jouent entièrement dans le jeu et ressemblent davantage à un défi en jeu qu'à un tournoi : ils restent ouverts pendant une période donnée, sans heure de début, et chacun joue quand cela lui convient. Ils sont aussi la porte d'entrée des tournois mensuels.

## Tournois mensuels sur invitation {#mensuels}

La seule façon d'y entrer est de se qualifier via les défis hebdomadaires. Ce sont de vrais tournois en plusieurs phases, comme la Crimson Cup et la Harvest Bowl, avec une forme de diffusion, des cartes promo de tournoi et des points de tournoi. Les formats restent à décider. Les mensuels sont aussi une voie rapide qui permet de sauter une partie des Open Set Cups.

## Les Open Set Cups {#open-set-cups}

Un grand tournoi ouvert pour chaque set, sans qualification : tout le monde joue dès le premier jour, donc il peut durer trois jours ou plus. C'est le plus grand tournoi par sa taille, avec les plus gros prix : des promos et, peut-être, des boosters et des boîtes scellés et de l'argent. Les vainqueurs obtiennent une invitation directe au Championnat du monde.

## Le Championnat du monde {#championnat-du-monde}

Un tournoi exclusif pour les meilleurs joueurs du monde. Le nombre de joueurs, la formule en ligne ou en présentiel, la cagnotte, la durée et d'éventuels événements annexes restent à décider ; dans le [State of Origins](/fr/news/state-of-origins-november-2026#2027), Tim Jooste avait parlé de 32 places. À part quelques invitations directes, on se qualifie avec les points de tournoi, en jouant bien tout au long de l'année.

## Points de tournoi et ladder {#points}

« Points de tournoi » est un nom provisoire. Tous les tournois rapportent des points pendant l'année, et le ladder aussi, grâce à des relevés réguliers du classement : avec assez de points, vous vous qualifiez pour les Worlds. Le système récompense l'activité et la régularité, et il sera transparent, pour que chacun puisse suivre sa progression. Il y a donc deux chemins vers les Worlds : gagner une Open Set Cup ou accumuler des points.

## Le Tournament Hub de Koin {#hub}

Koin construit son propre site pour les tournois officiels, avec un « profil de compétiteur » qui garde la trace des résultats de chaque joueur et de sa progression vers les Worlds. Plus tard, l'idée est de l'ouvrir à d'autres pour qu'ils y organisent leurs propres tournois, boutiques de jeux comprises. À partir de décembre, selon le [State of Origins](/fr/news/state-of-origins-november-2026#tournois), les tournois de Koin se jouent sur son propre site. Pour la Harvest Bowl, indique la mise à jour Kickstarter de Koin, les inscriptions sont passées par OriginsMeta, un site de la communauté, pendant que le hub était en construction.

## Les boutiques de jeux {#boutiques}

Les boutiques organiseront des tournois en présentiel, qui auront un traitement spécial bien à eux, mais ils ne qualifieront pas pour les Worlds : Koin ne peut pas prévoir combien de tournois une boutique organisera ni combien de personnes viendront, donc pour l'instant ils restent en dehors du circuit.

## Récompenses par Légendaire {#recompenses-par-legendaire}

Dans les tournois majeurs, le joueur le mieux classé avec une Légendaire donnée pourrait gagner une promo spéciale de cette Légendaire, quelle que soit sa place au classement général (Koin appelle cela « best-of-prizing »). Cela récompense la variété des decks autant que les résultats ; son fonctionnement dans les différents formats reste à décider.

## Avant 2027 {#avant-2027}

En attendant que le circuit démarre, Koin continue avec des tournois ponctuels : dans le State of Origins, Tim avait annoncé un tournoi mensuel en décembre sans limite de joueurs, puis janvier et la prochaine coupe en février. Sur le Discord officiel, le 28 novembre, Tim a écrit que les prochains tournois sont « vraiment des tests pour nous » et que la vraie expérience des tournois commence en février.

## Ce que nous ne savons pas encore {#a-savoir}

- Les formats, les dates et les prix de chaque type de tournoi.
- Le nom définitif des points de tournoi et combien il en faudra pour les Worlds.
- Quand le Tournament Hub s'ouvrira à la communauté et aux boutiques.

apix termine l'article en demandant des avis et des questions.

Sources : l'article d'apix sur X (25 novembre 2026), relayé le même jour par @origins_tcg, la mise à jour Kickstarter de Koin consacrée à la Harvest Bowl et les messages de Tim Jooste sur le Discord officiel (28 novembre).`,
    faq: [
      {
        q: "Comment se qualifier pour le Championnat du monde d'Origins TCG ?",
        a: "Dans le plan de Koin, il y a deux chemins : gagner une Open Set Cup, qui donne une invitation directe, ou accumuler assez de points de tournoi pendant l'année, grâce aux tournois et aux relevés du classement du ladder.",
      },
      {
        q: "Quand le circuit compétitif d'Origins TCG commence-t-il ?",
        a: "Avec la sortie du set complet Myths & Legends, début 2027. D'ici là, Koin organise des tournois ponctuels : un tournoi mensuel en décembre sans limite de joueurs, puis janvier et une coupe en février.",
      },
      {
        q: "Les tournois dans les boutiques de jeux comptent-ils pour les Worlds ?",
        a: "Non. Les boutiques organiseront des tournois en présentiel avec leur propre traitement spécial, mais Koin ne prévoit pas qu'ils qualifient pour les Worlds, car il ne peut pas prévoir combien il y en aura.",
      },
    ],
  },
  "origins-tcg-tier-list-base-cards-patch-replay": {
    title: "La tier list d’Origins TCG bouge désormais patch après patch, et les cartes de base ont leurs tiers",
    metaTitle: "Tier list Origins TCG : cartes de base et replay",
    description: "La tier list d’Origins TCG sur OriginsMeta montre Légendaires et cartes de base patch après patch : les 118 cartes de base ont leurs tiers grâce au Tracker.",
    summary: "La tier list d’OriginsMeta est devenue un replay : lancez-le et Légendaires et cartes de base changent de tier patch après patch, du 29 septembre au 23 novembre. Les cartes de base ont des tiers pour la première fois, face à la moyenne de chaque patch : sur le dernier, 13 sont en S.",
    highlights: [
      { label: "Cartes de base", text: "13 en tier S sur le patch du 23 novembre", anchor: "cartes-de-base" },
      { label: "Comment", text: "le win rate des decks qui contiennent la carte, face à la moyenne du patch", anchor: "methode" },
      { label: "Légendaires", text: "la tier list du 9 novembre, puis patch après patch", anchor: "legendaires" },
      { label: "Ce qu’elle ne dit pas", text: "parties enregistrées seulement ; les decks viendront ensuite", anchor: "limites" },
    ],
    body: "Dès aujourd’hui, la [tier list d’Origins TCG](/fr/tier-list) est un replay. Lancez-le et les cartes glissent d’un tier à l’autre, patch après patch, avec les notes du patch à côté de celles qui ont changé. Touchez une carte pour voir son histoire : win rate, tier à chaque patch, pourquoi elle a bougé, la tier list de la communauté et les votes. Et pour la première fois, les cartes de base ont aussi un tier.\n\n## Les cartes de base sur le dernier patch {#cartes-de-base}\n\nSur le patch du 23 novembre 2026, avec les chiffres lus le 27 novembre, 13 cartes de base sont en tier S :\n\n| Carte | Win rate des decks qui la contiennent | Parties |\n| --- | --- | --- |\n| [Itsy Bitsy Spider](/fr/cards/itsy-bitsy-spider) | 66,5 % | 215 |\n| [Beauty](/fr/cards/beauty) | 63,6 % | 382 |\n| [Beast](/fr/cards/beast) | 63,3 % | 431 |\n| [Galahad](/fr/cards/galahad) | 62,9 % | 353 |\n| [Banshee](/fr/cards/banshee) | 62,5 % | 160 |\n| [Humpty](/fr/cards/humpty) | 60,1 % | 466 |\n| [Ali Baba](/fr/cards/ali-baba) | 59,9 % | 925 |\n| [Thumbelina](/fr/cards/thumbelina) | 59,7 % | 318 |\n| [Aladdin](/fr/cards/aladdin) | 58,7 % | 189 |\n| [Three Blind Mice](/fr/cards/three-blind-mice) | 58,3 % | 216 |\n| [Tin Woodman](/fr/cards/tin-woodman) | 58,2 % | 244 |\n| [Bagheera](/fr/cards/bagheera) | 57,9 % | 530 |\n| [Roo](/fr/cards/roo) | 56,2 % | 1 487 |\n\nLa moyenne du patch est de 51,3 %. Beauty, Ali Baba et Roo sont les seules cartes de base en S sur les quatre patchs depuis le 29 septembre. Le patch du 23 novembre est encore jeune : 58 des 118 cartes de base n’ont pas encore assez de parties pour un tier, et les chiffres se mettent à jour toutes les quelques minutes. Toutes les cartes sont dans la [section Cartes de base](/fr/tier-list#cards).\n\n## Comment les cartes de base sont classées {#methode}\n\n- **Face à la moyenne du patch, pas face à 50 %.** Pour les cartes, le Tracker ne connaît bien que le deck de celui qui enregistre : de l’adversaire, il ne voit que les cartes jouées. Le win rate d’une carte est celui des decks qui la contiennent, et ceux qui enregistrent gagnent plus de la moitié de leurs parties : 60,1 % sur le patch du 29 septembre, 56,2 % sur celui du 4 novembre, 50,5 % le 17 novembre, 51,3 % le 23 novembre. La ligne est donc la moyenne du patch.\n- **Les mêmes seuils que les Légendaires.** S si le bas de l’intervalle à 95 % est au-dessus de la moyenne, A à partir de la moyenne, B jusqu’à 5 points en dessous, C jusqu’à 10 en dessous, D plus bas. Sous 100 parties : non classée.\n- **Les decks, pas la carte seule.** Le chiffre dépend aussi de la Légendaire et des autres cartes du deck.\n\n## Les Légendaires patch après patch {#legendaires}\n\nLa première image reste la tier list publiée le 9 novembre ([l’article](/fr/news/origins-tcg-tier-list-legendaries-november-2026)). Les images suivantes appliquent la même règle aux chiffres du Tracker de chaque patch, et la page les présente comme la règle appliquée, pas comme une nouvelle tier list publiée. Le plus grand saut est celui de King Arthur : de A à C avec le patch du 17 novembre, puis B avec celui du 23 novembre. Three Not So Little Pigs est la seule Légendaire en S sur toutes les images.\n\n## Ce qu’elle ne dit pas {#limites}\n\n- Seules comptent les parties enregistrées avec OriginsMeta Tracker, toutes les files ensemble.\n- Un patch qui vient de sortir a peu de parties : les tiers se stabilisent dans les jours qui suivent.\n- Ce n’est pas encore un classement des decks : il viendra ensuite. En attendant, il y a [les decks](/fr/decks), chacun avec son win rate quand quelqu’un le joue, et les chiffres d’[Analytics](/fr/analytics).",
  },
  "state-of-origins-november-2026": {
    title: "State of Origins : la mise à jour 0.9 avec Prestige et Collector Pass le 8 décembre, tournois sans limite",
    metaTitle: "Origins TCG 0.9 le 8 décembre : le State of Origins",
    description:
      "Le State of Origins de Tim Jooste : la 0.9 avec Prestige et Collector Pass passe au 8 décembre, tournois sans limite dès décembre et ce qui arrive en 2027.",
    summary:
      "Dans une vidéo de 7 minutes, Tim Jooste, le CEO de Koin Games, a expliqué ce qui se passe d'ici début 2027. La mise à jour 0.9, avec Prestige et le Collector Pass, passe au 8 décembre pour que tous les contributeurs du Kickstarter commencent dès le premier jour. À partir de décembre, les tournois se jouent sur le site de Koin sans limite de joueurs, et 2027 apporte le mobile, le set complet et des événements en boutique.",
    body: `Tim Jooste, le CEO de Koin Games, a publié « The State of Origins Trading Card Game November 2026 (Unedited) » sur la chaîne YouTube officielle le soir du 24 novembre, heure du Pacifique (le 25 novembre en Europe), avec un résumé sur le Discord officiel. En un peu moins de 7 minutes, il a parlé de la Harvest Bowl, de la fin du Kickstarter, de la mise à jour 0.9 et de 2027.

## La mise à jour 0.9 arrive le 8 décembre {#mise-a-jour-0-9}

La grande mise à jour de contenu passe au 8 décembre. Sur Discord, Tim a écrit qu'elle sort « 12/8, not 12/3 », c'est-à-dire le 8 décembre et non le 3. La raison, c'est le Kickstarter : la campagne se termine le 2 décembre et, d'ici là, Kickstarter ne dit pas à Koin qui a acheté un Collector Pass. Plutôt que de laisser ceux qui n'ont pas soutenu le jeu prendre de l'avance sur les premières cartes Prestige de Myths & Legends, Koin attend quelques jours, pour que tous les contributeurs commencent dès le premier jour.

La mise à jour 0.9 apporte le système Prestige, avec le Collector Pass et le Prestige Point Pass :

- **Collector Pass.** Les contributeurs qui l'ont reçoivent des objets de collection chaque semaine, à partir du 8 décembre. Selon Tim, le Kickstarter est le meilleur rapport qualité-prix que vous aurez jamais pour l'obtenir.
- **Prestige.** Avec les points Prestige, vous visez une collection limitée de capsules, de personnages 3D, d'emotes et de 48 cartes Prestige, disponibles seulement pendant la première moitié du set Myths & Legends. Elles vont de Monochromatic à Black and White, puis Cyberpunk, avec les artist proofs comme pièces les plus recherchées. Ces cartes n'apparaissent jamais dans les boosters, et vous ne pouvez les obtenir que pendant les deux prochains mois environ.
- Tim raconte que certains joueurs prévoient déjà de cumuler cinq Prestige passes à la fois.

## Récompenses de la démo : les derniers jours {#recompenses-demo}

Tim a rappelé que les récompenses de la démo disparaissent « dans 7 jours environ ». Le [guide de Koin sur la collection du 20 novembre](/fr/news/origins-tcg-collecting-guide-season-2) fixe la date au 2 décembre, quand commence la Season 2 et que les récompenses du mode classé ne peuvent plus être obtenues.

## La Harvest Bowl et les prochains tournois {#tournois}

Pour la Harvest Bowl, Koin attendait environ 500 joueurs. Sur Discord, Tim compte 1 529 inscrits, et dans la vidéo environ 500 personnes sont sur liste d'attente, pour un prix de 32 cartes et sans argent. Les 1 024 places ont été remplies en moins de 24 heures, comme Koin l'a écrit sur X le 19 novembre. Les listes d'attente des deux qualifications sont sur OriginsMeta : [qualification 1](/fr/tournaments/harvest-bowl-qualifier-1) et [qualification 2](/fr/tournaments/harvest-bowl-qualifier-2).

À partir de décembre, Koin organise ses tournois sur son propre site, sans limite de joueurs : le tournoi mensuel de décembre, puis celui de janvier, puis la prochaine coupe en février. « Si 3 000 personnes veulent concourir », a dit Tim, l'équipe essaiera d'accueillir tout le monde.

## Marché Steam et Kickstarter {#kickstarter}

- **Marché.** Selon Tim, il y a 56 cartes échangeables dans le jeu, et quelques-unes se sont vendues plus de 1 000 dollars, sur Steam et en dehors.
- **Kickstarter.** C'est la dernière semaine, et la campagne se termine le 2 décembre. Tim a annoncé trois nouveautés pour une prochaine vidéo de mise à jour du Kickstarter : un cadeau pour chaque contributeur, et quelque chose qui rendra les contributeurs du palier à 200 dollars « très, très enthousiastes ». Parmi les paliers, Apprentice coûte 199 $.

Tous les paliers et les dates sont dans notre [guide du Kickstarter](/fr/guides/origins-tcg-kickstarter).

## 2027 {#2027}

- **Scène compétitive.** Des tournois hebdomadaires et mensuels, des coupes et des bowls, puis les Masters, une fois par an et les plus grands événements ouverts, et enfin les Worlds, avec seulement 32 places, de grosses cagnottes, des objets de collection exclusifs et des cartes uniques.
- **Boutiques.** Plus de 100 boutiques se sont dites intéressées par le lancement en magasin. Une journée « Tell your LGS about Origins », pour parler du jeu à votre boutique de jeux, arrive bientôt, et Koin va recruter une équipe sur le terrain, les Origins Champions.
- **Mobile.** Sur Discord, Tim cite aussi le set complet et l'ouverture des boosters.

Les chiffres donnés par Tim : 60 000 téléchargements. Le 24 novembre, Koin a aussi annoncé sur X que le jeu avait dépassé les 1 000 évaluations sur Steam.

## Ce que nous ne savons pas encore {#a-savoir}

- Les trois annonces sur le Kickstarter, que Koin fera dans une vidéo à part.
- Si la Season 2 commence toujours le 2 décembre : la vidéo décale la mise à jour 0.9, pas la saison.
- L'heure de la mise à jour du 8 décembre.

Sources : la vidéo de Tim Jooste sur la chaîne YouTube officielle d'Origins Trading Card Game (24 novembre 2026, heure du Pacifique), son message sur le Discord officiel et les posts de Koin sur X des 19 et 24 novembre.`,
    highlights: [
      { label: "Mise à jour 0.9 le 8 décembre", text: "Prestige et Collector Pass, décalée du 3 décembre", anchor: "mise-a-jour-0-9" },
      { label: "Récompenses de la démo", text: "derniers jours pour les obtenir, jusqu'au 2 décembre", anchor: "recompenses-demo" },
      { label: "Tournois sans limite", text: "1 529 inscrits à la Harvest Bowl, dès décembre sur le site de Koin", anchor: "tournois" },
      { label: "Kickstarter", text: "dernière semaine, un cadeau pour chaque contributeur", anchor: "kickstarter" },
      { label: "2027", text: "Masters, Worlds, boutiques, mobile", anchor: "2027" },
    ],
    faq: [
      {
        q: "Quand sort la mise à jour 0.9 d'Origins TCG ?",
        a: "Le 8 décembre 2026. Koin l'a décalée du 3 décembre pour que tous les contributeurs du Kickstarter puissent commencer le Collector Pass dès le premier jour.",
      },
      {
        q: "Que contient la mise à jour 0.9 d'Origins TCG ?",
        a: "Le système Prestige, avec le Collector Pass et le Prestige Point Pass : des objets de collection chaque semaine pour les détenteurs du Collector Pass et une collection limitée de 48 cartes Prestige, de capsules, de personnages 3D et d'emotes.",
      },
      {
        q: "Les prochains tournois d'Origins TCG auront-ils une limite de joueurs ?",
        a: "Non. À partir du tournoi mensuel de décembre, Koin organise ses tournois sur son propre site, sans les limites de la Harvest Bowl, qui a rempli ses 1 024 places en moins d'une journée.",
      },
    ],
  },
  "balance-patch-1123-harvest-bowl": {
    title: "Patch d'Origins TCG du 23 novembre : Glinda et Sandman perdent 1 Santé, Sorcerer's Apprentice coûte 6",
    metaTitle: "Patch Origins TCG du 23/11 : Glinda et Sandman nerfés",
    description:
      "Patch d'Origins TCG du 23 novembre, avant la Harvest Bowl : Glinda 2/3, Sandman 1/2, Sorcerer's Apprentice à 6 mana 4/4 et fin des Légendaires aléatoires.",
    summary:
      "Six jours après le patch précédent, Koin Games a publié le 23 novembre un deuxième changement d'équilibrage, fondé sur des sondages de la communauté et pensé pour la Harvest Bowl. Glinda et Sandman perdent 1 Santé, Sorcerer's Apprentice coûte 6 et passe à 4/4, et la génération aléatoire de cartes ne crée plus de cartes Légendaires.",
    body: `## Quand il est arrivé {#quand}

Koin Games a installé le troisième patch d'équilibrage de l'Accès anticipé d'Origins TCG le lundi 23 novembre 2026. Les serveurs ont été coupés pendant environ une heure : le Discord officiel a annoncé la maintenance à 17:56 UTC et le retour à 19:19 UTC (18:56 et 20:19 en Europe centrale), en demandant aux joueurs de redémarrer le jeu. Le post Steam, « Balance Update... Update », est sorti à 17:58 UTC.

Il arrive six jours après le [patch du 17 novembre](/fr/news/balance-patch-1117-sherwood-forest) et cinq jours avant la [Harvest Bowl](/fr/events/harvest-bowl), le tournoi des 28 et 29 novembre. Le soir même, Koin a écrit sur X qu'il n'y aurait plus de changements avant la Harvest Bowl.

## Pourquoi un deuxième patch en une semaine {#pourquoi}

Le patch du 17 novembre a été mal accueilli. Le 19 novembre, Tim Jooste, le CEO de Koin Games, a écrit sur le Discord officiel que l'équipe avait « raté son coup cette semaine », et a promis des sondages, des groupes de test VIP, des journaux de développement et plus de communication dans les deux sens.

Entre le 19 et le 20 novembre, Koin a lancé quatre sondages sur le Discord officiel. Pour Glinda (45 %), Sorcerer's Apprentice (48 %) et Sandman (45 %), la réponse gagnante était que la carte avait besoin d'urgence d'un changement d'équilibrage avant le tournoi. Sur la génération aléatoire de cartes, 59 % ont voté qu'elle ne devrait jamais créer de cartes Légendaires.

Le 20 novembre, apix, de l'équipe de Koin, a annoncé les changements pour le lundi 23. Koin dit avoir croisé les retours de la communauté avec les données des parties et ses objectifs de design, et avoir testé les propositions avec des joueurs Grandmaster et des créateurs avant de les publier.

## Tous les changements {#changements}

Format : mana · Puissance/Santé.

| Carte | Avant | Après | Ce qui change |
| --- | --- | --- | --- |
| Glinda | 4 · 2/4 | 4 · 2/3 | -1 Santé |
| Sandman | 2 · 1/3 | 2 · 1/2 | -1 Santé |
| Sorcerer's Apprentice | 5 · 3/4 | 6 · 4/4 | coûte 1 de plus, +1 Puissance |

En plus des trois cartes, une règle de jeu change : la génération aléatoire ne crée plus de cartes Légendaires. Aucune carte ne change de texte.

## Glinda : 2/3 {#glinda}

Glinda, une rare à 4 mana, donne +1 Puissance à vos alliés chaque fois que vous jouez un sort. Selon Koin, elle donnait aux decks agressifs plus de résistance que prévu, parce qu'elle survivait au removal comme [Rain of Arrows](/fr/cards/rain-of-arrows), qui inflige 2 dégâts à tous les ennemis. Avec 3 Santé, ce n'est plus le cas. Koin dit avoir envisagé d'aller plus loin, mais s'être arrêté là compte tenu des autres changements, et pouvoir encore ajuster si nécessaire.

## Sandman : 1/2 {#sandman}

Sandman, une commune à 2 mana, réduit de 1 le coût de vos sorts. Le changement paraît petit, mais selon Koin, perdre 1 Santé augmente beaucoup le nombre de personnages à 2 mana capables de s'en débarrasser dès la première manche. Koin veut qu'il reste un outil utile pour les decks de sorts et pour les archétypes qu'il prévoit à l'avenir.

## Sorcerer's Apprentice : 6 mana, 4/4 {#sorcerers-apprentice}

Il y a six jours, Sorcerer's Apprentice était passé de 2/3 à 3/4 à 5 mana. Koin le voyait comme une carte de finition pour les decks plus lents, de contrôle, mais les archétypes agressifs comme Pigs l'ont adopté. Désormais, il coûte 6 et il est 4/4 : moins de force en début et en milieu de partie pour les decks agressifs, plus d'impact en finition pour les decks lents. Sa capacité ne change pas : chaque fois que vous jouez un sort, il invoque un Broomstick 1/1 sur une case aléatoire.

## Fini les Légendaires aléatoires {#aleatoire}

Les cartes qui génèrent des cartes aléatoires ne créeront plus que des cartes non Légendaires. Parmi les cartes actuelles, Humpty en fait partie : À la mort, il ajoute une carte aléatoire à votre main. Koin dit que les joueurs ont demandé ce changement, et qu'il pourrait revoir cette restriction quand le nombre de cartes augmentera.

## Ce qui change sur OriginsMeta {#originsmeta}

- La [base de données des cartes](/fr/cards), le [deck builder](/fr/deck-builder) et [MetaShifting](/fr/metashifting) affichent déjà les nouvelles valeurs. Les textes des cartes restent ceux lus dans le jeu le 11 novembre.
- Si vous avez publié un deck avant le patch, sa page vous propose « Mettre à jour vers la version EA · 23 nov. » : vous changez les cartes et gardez le nom, le guide et le lien.
- [Analytics](/fr/analytics) continue d'afficher les chiffres du patch précédent tant que celui-ci n'a pas ses premières parties enregistrées.
- Nous relirons notre [tier list](/fr/tier-list) quand ce patch aura assez de parties.

## Ce que nous ne savons pas encore {#a-savoir}

- Quelles cartes comptent exactement comme génération aléatoire : les notes de patch ne les listent pas.
- Si Glinda changera encore après la Harvest Bowl : Koin dit pouvoir encore ajuster si nécessaire.

Sources : l'annonce du 20 novembre et les sondages des 19 et 20 novembre sur le Discord officiel d'Origins TCG, le post « Balance Update... Update » sur Steam (23 novembre 2026, 17:58 UTC) et le post de Koin sur X du même jour.`,
    highlights: [
      { label: "Trois cartes changent", text: "Glinda 2/3, Sandman 1/2, Sorcerer's Apprentice 6 mana 4/4", anchor: "changements" },
      { label: "Fini les Légendaires aléatoires", text: "la génération aléatoire ne crée que des cartes non Légendaires", anchor: "aleatoire" },
      { label: "Pourquoi maintenant", text: "quatre sondages de la communauté et la Harvest Bowl des 28 et 29 novembre", anchor: "pourquoi" },
      { label: "Dernier changement avant le tournoi", text: "Koin dit que rien d'autre ne change avant la Harvest Bowl", anchor: "quand" },
      { label: "Sur OriginsMeta", text: "cartes et deck builder déjà à jour", anchor: "originsmeta" },
    ],
    faq: [
      {
        q: "Qu'est-ce qui change avec le patch d'Origins TCG du 23 novembre ?",
        a: "Glinda passe de 2/4 à 2/3 et Sandman de 1/3 à 1/2, tandis que Sorcerer's Apprentice passe de 5 mana 3/4 à 6 mana 4/4. La génération aléatoire de cartes ne crée plus de cartes Légendaires.",
      },
      {
        q: "Les cartes aléatoires peuvent-elles encore être Légendaires dans Origins TCG ?",
        a: "Non. Depuis le patch du 23 novembre 2026, les cartes qui génèrent des cartes aléatoires ne créent que des cartes non Légendaires. Koin pourrait revoir cette règle quand le nombre de cartes augmentera.",
      },
      {
        q: "Y aura-t-il d'autres changements d'équilibrage avant la Harvest Bowl ?",
        a: "Non. Le 23 novembre, Koin a écrit sur X qu'il n'y aurait plus de changements avant la Harvest Bowl, le tournoi des 28 et 29 novembre 2026.",
      },
    ],
  },
  "origins-tcg-collecting-guide-season-2": {
    title: "Le guide de Koin sur la collection dans Origins TCG : Season 2 le 2 décembre, gradation, Prestige et Set 1",
    metaTitle: "Collectionner dans Origins TCG : Season 2 et Prestige",
    description:
      "Le guide de Koin sur la collection dans Origins TCG : ce qui finit avec la Season 2 du 2 décembre, gradation instantanée, Collector Pass, Prestige et Set 1.",
    summary:
      "Le 20 novembre, Koin Games a publié son guide de la collection dans Origins TCG. Le plus urgent : la Season 2 commence le 2 décembre, et avec elle les récompenses de la démo, des missions et du mode classé disparaissent pour de bon. Le guide explique aussi les cartes de collection, la gradation instantanée de 1 à 10, le Collector Pass, Prestige et les 218 cartes du Set 1, qui sort en février.",
    body: `Le 20 novembre 2026, Koin Games a publié « Your ultimate guide to collecting in Origins Trading Card Game », un long article sur X qui réunit en un seul endroit ce qui existe déjà et ce qui arrive pour les collectionneurs. Voici les points principaux, en commençant par les dates.

## Ce qui se termine le 2 décembre {#season-2}

La Season 2 commence le 2 décembre 2026. Ce jour-là :

- les récompenses de la démo et des missions sont retirées ;
- les récompenses du mode classé ne peuvent plus être obtenues ;
- les prix du classement du mode classé changent, et [Van Helsing](/fr/cards/van-helsing) sort de la rotation.

Si vous voulez les récompenses de cette saison, vous devez les obtenir avant. Le Kickstarter se termine le même jour. Le 24 novembre, Koin a écrit sur X qu'il restait 7 jours pour grimper au classement, avec Hikkikomori en tête.

**Mise à jour du 25 novembre.** Dans le [State of Origins](/fr/news/state-of-origins-november-2026), Tim Jooste a décalé au 8 décembre la mise à jour 0.9, avec Prestige et le Collector Pass. La date de la Season 2 n'a pas changé.

## Gratuit pour la compétition {#gratuit}

Selon Koin, chaque joueur obtient en quelques heures toutes les cartes nécessaires pour la compétition : vous jouez quelques parties, battez un boss et son deck devient le vôtre, les decks arrivant dans un ordre fixe. Dépenser n'achète jamais de cartes plus fortes, et les boosters sont cosmétiques et facultatifs. Le premier set, Myths and Legends, compte 218 cartes et sort en février.

## Cartes de collection {#collection}

Une carte de collection est le même personnage que vous obtenez gratuitement, en version améliorée : environ 30 % plus grande, elle sort du cadre, avec un effet de profondeur 3D, un cartouche du nom plus grand et un cadre noir. En partie, elle joue exactement comme la version gratuite.

Il y a huit niveaux de rareté, jusqu'aux cartes Storybook, environ 1 booster sur 1 200, dont Koin ne montrera pas l'illustration tant que personne n'en aura ouvert une. Environ 70 des 218 cartes du Set 1 ont des illustrations alternatives sur six niveaux, et le set comprend des cartes avec erreur, une version numérique des erreurs d'impression.

## Gradation instantanée {#gradation}

Chaque carte de collection reçoit un grade au moment où vous l'ouvrez, sans envoi, sans frais et sans attente. L'échelle va de 1 à 10, avec PRISTINE au sommet, et les 10 ont un effet spécial. Les grades bas montrent des glitchs numériques au lieu de plis, et une seed, comme dans Counter-Strike, détermine où tombe le motif et sa couleur. Les cartes gradées sont rangées dans des étuis cosmétiques, et des classeurs et une salle des trophées sont en préparation.

## Cinq façons de collectionner {#facons}

- **Boosters.** Cinq cartes de collection chacun ; les illustrations alternatives ne sortent que des boosters.
- **Collector Pass.** Un achat unique, un par compte et non échangeable : chaque semaine où vous atteignez le minimum d'XP, vous recevez un choix gratuit entre un tirage dans le set Prestige de 48 cartes, une capsule ou une emote. Le guide le prévoyait pour début décembre ; il arrive le 8 décembre avec la mise à jour 0.9. Tous les paliers du Kickstarter le comprennent, à partir de Worthy à 24 $.
- **Prestige.** S'obtient en jouant : 48 cartes avec un badge « early access » et des traitements qui n'apparaissent jamais dans les boosters (Monochromatic, Black and White, Cyberpunk et un quatrième niveau encore secret). Quand le jeu passera à Prestige 2, Prestige 1 ne pourra plus être obtenu. Vous pouvez faire progresser jusqu'à 5 Prestige Passes à la fois.
- **Tournois.** Des cartes promo qu'on ne peut que gagner : le vainqueur de la Crimson Cup a remporté un Dracula doré unique, et la Harvest Bowl attribue aussi des promos.
- **Kickstarter.** Pour l'instant, le seul moyen d'obtenir l'édition Alpha.

Les capsules, avec emotes, avatars, dos de carte et un skin de commandant, changent avec le temps, et ce qui était exclusif à une capsule part avec elle.

## L'Alpha et les tirages {#alpha}

L'Alpha est la première impression du Set 1 et n'est vendue que via le Kickstarter : elle ne reviendra jamais, et elle comprend près de 30 variantes qui ne seront jamais produites dans le jeu. Les récompenses sont numériques, livrées via Steam, avec une livraison prévue en février 2027. Le nombre d'exemplaires de chaque variante d'illustration est égal au nombre de contributeurs de ce palier et des paliers supérieurs, et les paliers Legend, de 10 contributeurs chacun, ajoutent une promo de profil signée et numérotée. Les futurs sets s'ouvriront avec une période de précommande qui fixera leur tirage.

## Marché Steam, trade-up et données de population {#marche}

Les skins de cartes et les autres objets cosmétiques s'échangent sur le Marché de la communauté Steam, où les joueurs fixent les prix et où les règles de Steam s'appliquent. En 2027, un système de trade-up inspiré de celui de Counter-Strike transformera plusieurs objets de collection courants en une carte rare. Koin prévoit aussi des données de population, pour montrer combien d'exemplaires de chaque carte gradée et de chaque produit scellé existent encore.

## Ce que nous ne savons pas encore {#a-savoir}

- Le nom du quatrième niveau Prestige. Dans la vidéo du 25 novembre, Tim a présenté les artist proofs comme les pièces les plus recherchées.
- Le prix du Collector Pass acheté seul.
- L'apparence des cartes Storybook.

Notre [guide de l'économie de collection](/fr/guides/collector-economy) explique les bases. Source : l'article de Koin Games sur X du 20 novembre 2026.`,
    highlights: [
      { label: "Ce qui se termine le 2 décembre", text: "récompenses de la démo, des missions et du mode classé ; Van Helsing sort de la rotation", anchor: "season-2" },
      { label: "Gratuit pour la compétition", text: "toutes les cartes compétitives en quelques heures, les boosters sont cosmétiques", anchor: "gratuit" },
      { label: "Cartes de collection", text: "huit niveaux de rareté jusqu'aux Storybook, 1 booster sur 1 200", anchor: "collection" },
      { label: "Gradation instantanée", text: "de 1 à 10, PRISTINE au sommet", anchor: "gradation" },
      { label: "Collector Pass et Prestige", text: "48 cartes Prestige, jamais dans les boosters", anchor: "facons" },
      { label: "L'Alpha et le Kickstarter", text: "environ 30 variantes jamais produites dans le jeu", anchor: "alpha" },
    ],
    faq: [
      {
        q: "Que se passe-t-il dans Origins TCG le 2 décembre 2026 ?",
        a: "La Season 2 commence : les récompenses de la démo et des missions sont retirées, celles du mode classé ne peuvent plus être obtenues, les prix du classement changent et Van Helsing sort de la rotation. Le Kickstarter se termine le même jour.",
      },
      {
        q: "Comment fonctionne la gradation dans Origins TCG ?",
        a: "Chaque carte de collection reçoit un grade de 1 à 10 au moment où vous l'ouvrez, avec PRISTINE au sommet. Les grades bas montrent des glitchs numériques, et une seed détermine le motif, donc deux cartes du même grade peuvent avoir un aspect différent.",
      },
      {
        q: "Faut-il payer pour jouer en compétition dans Origins TCG ?",
        a: "Non. Selon Koin, toutes les cartes compétitives s'obtiennent gratuitement en quelques heures, et les boosters ne contiennent que des versions de collection cosmétiques, qui jouent exactement comme les cartes gratuites.",
      },
    ],
  },
  "magicofhands-giveaway-kickstarter-bundles": {
    title: "Giveaway de MagicOfHands : 3 bundles Kickstarter d'Origins TCG pour les meilleures actions de jeu",
    metaTitle: "Giveaway Origins TCG : gagnez un bundle Kickstarter",
    description:
      "MagicOfHands offre 3 bundles Kickstarter d'Origins TCG aux meilleurs clips de jeu. Comment participer sur X, les lots et la date limite : le 2 décembre.",
    summary:
      "MagicOfHands, créateur de la communauté d'Origins TCG, offre sur X trois bundles du Kickstarter de l'Alpha Edition : un Aspirant à 99 $ et deux Worthy à 24 $. Les trois meilleurs clips de jeu gagnent, et vous avez jusqu'au 2 décembre.",
    body: `MagicOfHands, créateur de la communauté d'Origins TCG, a lancé sur X un giveaway avec **trois bundles du Kickstarter de l'Alpha Edition** à gagner : un **Aspirant à 99 $** et deux **Worthy à 24 $**. Les trois meilleurs clips de jeu gagnent, choisis par lui, et vous avez jusqu'au **2 décembre**.

<p class="news-cta"><a class="btn btn-primary" href="https://x.com/magicofhandss/status/2123377556858474857" target="_blank" rel="noopener">Participer sur X →</a> <a class="btn btn-ghost" href="https://x.com/magicofhandss" target="_blank" rel="noopener">Suivre @magicofhandss</a></p>

## Participer en trois étapes {#participer}

1. **Suivez [@magicofhandss](https://x.com/magicofhandss) sur X.**
2. **Répondez au [post du giveaway](https://x.com/magicofhandss/status/2123377556858474857)** pour entrer dans le giveaway.
3. **Gagnez le concours** : envoyez votre meilleur clip d'Origins TCG (comment, ci-dessous).

Attention : **suivre ne suffit pas**. Il le dit lui-même dans ses slides : pour gagner, il faut le clip.

## Le concours de clips {#concours}

- **Citez le post** (quote) et joignez votre meilleur clip de jeu d'Origins TCG.
- **Tout est permis** : combos folles, grosses lectures, pioches chanceuses.
- **Le top 3 gagne** : MagicOfHands choisit lui-même les trois meilleurs clips.

## Les lots {#lots}

| Place | Lot |
| --- | --- |
| 1re | Aspirant Bundle (99 $) |
| 2e | Worthy Bundle (24 $) |
| 3e | Worthy Bundle (24 $) |

**Aspirant** (99 $) : Alpha Supporter Title, Founder Collector Capsule (avatar, dos de carte, une emote Founder et un slab Founder), le Collector Pass permanent d'Origins TCG, une Alpha Booster Box scellée de 24 boosters, Big Bob Commander et le Big Bob Emote Pack avec 3 emotes.

**Worthy** (24 $) : Alpha Supporter Title, le Collector Pass permanent d'Origins TCG et un Alpha Booster Bundle scellé de 6 boosters.

![Visuel de Koin Games du palier Worthy à 24 $ : un Alpha Booster Bundle scellé de 6 boosters et le Collector Pass](/media/kickstarter/worthy.webp)

Tous les paliers de la campagne sont dans notre article sur les [huit paliers du Kickstarter](/fr/news/kickstarter-alpha-edition-reward-tiers).

## Date limite et livraison {#date-limite}

- **Les clips sont à envoyer d'ici le 2 décembre**, le jour même où se termine la campagne Kickstarter.
- **Ce sont des lots en avant-première** : les bundles ne sont pas encore dans le jeu.
- **Ils arrivent au lancement**, avec les récompenses du Kickstarter.

## Il faut un compte de contributeur Kickstarter {#kickstarter}

- **Pour réclamer le lot**, vous devez être contributeur (backer) du Kickstarter.
- **1 $ suffit** pour activer votre compte de contributeur.
- **Aucun risque** : vous ne faites le pledge que si vous gagnez.

Le fonctionnement de la campagne est expliqué dans notre [guide du Kickstarter](/fr/guides/origins-tcg-kickstarter). Une question sur le giveaway ? MagicOfHands répond en DM sur X.

<p class="news-cta"><a class="btn btn-primary" href="https://x.com/magicofhandss/status/2123377556858474857" target="_blank" rel="noopener">Participer sur X →</a> <a class="btn btn-ghost" href="https://x.com/magicofhandss" target="_blank" rel="noopener">Suivre @magicofhandss</a></p>`,
    highlights: [
      { label: "Lots", text: "un Aspirant Bundle à 99 $ et deux Worthy Bundles à 24 $", anchor: "lots" },
      { label: "Participer", text: "suivez @magicofhandss, répondez au post, envoyez votre meilleur clip", anchor: "participer" },
      { label: "Concours de clips", text: "citez le post avec votre clip ; MagicOfHands choisit le top 3", anchor: "concours" },
      { label: "Date limite", text: "le 2 décembre ; les bundles arrivent au lancement", anchor: "date-limite" },
      { label: "Compte Kickstarter", text: "il faut être contributeur pour réclamer le lot, 1 $ suffit", anchor: "kickstarter" },
    ],
    faq: [
      {
        q: "Suffit-il de suivre MagicOfHands sur X pour gagner ?",
        a: "Non. Suivre @magicofhandss et répondre au post vous fait entrer dans le giveaway, mais les lots vont aux trois meilleurs clips de jeu d'Origins TCG, publiés en citant son post d'ici le 2 décembre.",
      },
      {
        q: "Quand les gagnants reçoivent-ils les bundles ?",
        a: "Au lancement du jeu, avec les récompenses du Kickstarter : les bundles sont des lots en avant-première et ne sont pas encore dans le jeu.",
      },
      {
        q: "Faut-il soutenir le Kickstarter pour gagner ?",
        a: "Pour réclamer le lot, il faut un compte de contributeur Kickstarter, qui s'active avec 1 $. Selon MagicOfHands, aucun risque : vous ne faites le pledge que si vous gagnez.",
      },
    ],
  },
  "attrix-showmatch-giveaway-winners": {
    title: "Attrix Showmatch : les 15 gagnants du tirage d'OriginsMeta",
    metaTitle: "Attrix Showmatch : les 15 gagnants du tirage",
    description:
      "Nous avons tiré au sort les 15 gagnants parmi les participants à l'Attrix Showmatch d'hier soir : ils recevront dans le jeu un booster de cartes Origins TCG.",
    summary:
      "Nous avons tiré au sort les 15 gagnants parmi les participants à l'événement d'hier soir, l'Attrix Showmatch : ils recevront dans le jeu un booster de cartes Origins. Félicitations !",
    body: `Nous avons tiré au sort les 15 gagnants parmi les participants à l'événement d'hier soir, l'Attrix Showmatch : ils recevront dans le jeu un booster de cartes Origins !

## Félicitations à {#gagnants}

1. don-h
2. hexyxi
3. giuliap-cel
4. magicofhandss
5. ak-dabmaster420
6. calculette
7. ferartero14
8. pafstar
9. xalon0
10. lucabellomaria
11. ottobrown97
12. ollaretheg
13. bendragon-96
14. bailey01527
15. sbarz

Chaque gagnant a reçu un message sur le site avec son code, à échanger sur la [page de l'événement](/fr/events/attrix-showmatch).`,
  },
  "balance-patch-1117-sherwood-forest": {
    title: "Patch d'Origins TCG du 17 novembre : Dr. Frank coûte 5, Genie passe à 3/2, Sherwood Forest devient rare",
    metaTitle: "Patch 17/11 : Dr. Frank à 5, Sherwood rare",
    description:
      "Patch d'Origins TCG du 17 novembre : Dr. Frank et Imhotep coûtent 1 de moins, Genie passe à 3/2, Morgan le Fay à 1/1 et Sherwood Forest devient rare.",
    summary:
      "Le 17 novembre, Koin Games a publié le deuxième patch d'équilibrage de l'Accès anticipé d'Origins TCG, avec une à deux heures de maintenance des serveurs pour l'installer. Neuf cartes changent seulement de coût ou de statistiques : Dr. Frank, Imhotep et Zombie coûtent 1 de moins, Sorcerer's Apprentice et Kanga grandissent, tandis que Genie, Morgan le Fay, Asanbosam et Broomstick s'affaiblissent. Le lieu Sherwood Forest passe de commun à rare, parce que ses Merry Men remplissaient le cimetière.",
    highlights: [
      { label: "Neuf cartes changent", text: "cinq buffs et quatre nerfs, seulement coût et statistiques", anchor: "changements" },
      { label: "Dr. Frank coûte 5", text: "la Légendaire du deck Relentless reste 2/2", anchor: "dr-frank" },
      { label: "Genie passe à 3/2", text: "deux semaines après avoir baissé de coût", anchor: "genie" },
      { label: "Imhotep et Zombie coûtent 1 de moins", anchor: "moins-cheres" },
      { label: "Sorcerer's Apprentice et Kanga grandissent", text: "3/4 et 2/4", anchor: "plus-grandes" },
      { label: "Morgan le Fay, Asanbosam et Broomstick s'affaiblissent", anchor: "plus-faibles" },
      { label: "Sherwood Forest devient rare", text: "moins de Merry Men au cimetière", anchor: "sherwood" },
      { label: "Sur OriginsMeta", text: "cartes et deck builder déjà à jour", anchor: "originsmeta" },
    ],
    body: `## Quand il est arrivé {#quand}

Koin Games a publié les notes de patch du 17 novembre 2026 sur le Discord officiel et sur Steam, où le post est sorti à 18 h UTC (19 h en Europe centrale), avec une à deux heures de maintenance des serveurs pour installer la mise à jour. C'est le patch d'équilibrage que Koin avait annoncé pour le 17 novembre lors de l'[AMA sur la feuille de route](/fr/news/origins-tcg-roadmap-ama-recap), le deuxième de l'Accès anticipé après le [patch du 4 novembre](/fr/news/balance-patch-1104-cyber-queen). Comme lui, il n'a pas de numéro de version.

## Tous les changements {#changements}

Format : mana · Puissance/Santé.

| Carte | Avant | Après | Ce qui change |
| --- | --- | --- | --- |
| Dr. Frank | 6 · 2/2 | 5 · 2/2 | coûte 1 de moins |
| Imhotep | 4 · 2/2 | 3 · 2/2 | coûte 1 de moins |
| Zombie | 2 · 2/2 | 1 · 2/2 | coûte 1 de moins |
| Sorcerer's Apprentice | 5 · 2/3 | 5 · 3/4 | +1 Puissance, +1 Santé |
| Kanga | 3 · 2/3 | 3 · 2/4 | +1 Santé |
| Genie | 5 · 4/4 | 5 · 3/2 | -1 Puissance, -2 Santé |
| Morgan le Fay | 2 · 1/3 | 2 · 1/1 | -2 Santé |
| Asanbosam | 3 · 5/5 | 3 · 5/4 | -1 Santé |
| Broomstick | 1 · 1/1 | 2 · 1/1 | coûte 1 de plus |

Cinq buffs et quatre nerfs, tous sur des personnages. Aucune carte ne change de texte ni de capacités : seulement le coût et les statistiques. Zombie et Broomstick sont des cartes créées, celles que d'autres cartes mettent en jeu. Le seul autre changement est la rareté d'un lieu, Sherwood Forest, plus bas.

## Dr. Frank coûte 5 {#dr-frank}

Dr. Frank, la Légendaire du deck Relentless, dans le jeu depuis le 4 novembre avec [ses huit cartes](/fr/news/dr-frank-boss-new-cards), passe de 6 à 5 mana et reste 2/2. Avant le combat, il invoque un personnage aléatoire de votre cimetière sur une case aléatoire : à 5 mana, il peut arriver une manche plus tôt.

Dans notre [première tier list](/fr/news/origins-tcg-tier-list-legendaries-november-2026), du 9 novembre, Dr. Frank était en tier D, avec un win rate de 39,8 % sur 596 parties enregistrées avec OriginsMeta Tracker sur le patch du 4 novembre. C'est son premier changement depuis son arrivée.

## Genie passe à 3/2 {#genie}

Genie était passé de 6 à 5 mana avec le patch du 4 novembre. Il garde ce coût mais perd 1 Puissance et 2 Santé : 3/2 au lieu de 4/4. Sa capacité ne change pas : À la révélation, vous défaussez votre main et recevez 3 sorts aléatoires.

## Imhotep et Zombie coûtent 1 de moins {#moins-cheres}

Imhotep passe de 4 à 3 mana et reste 2/2 : À la mort, il inflige 2 dégâts à tous les ennemis de son lieu. Zombie, la carte créée 2/2, coûte désormais 1. Son coût compte quand [Necromancer](/fr/cards/necromancer) ajoute deux Zombies à votre main, c'est-à-dire quand la carte qu'il défausse n'est pas Mauvaise ; [Legion of the Dead](/fr/cards/legion-of-the-dead), elle, les met directement sur le plateau.

## Sorcerer's Apprentice et Kanga grandissent {#plus-grandes}

Sorcerer's Apprentice reste à 5 mana et passe de 2/3 à 3/4 : chaque fois que vous jouez un sort, il invoque un Broomstick sur une case aléatoire. Kanga reste à 3 mana et gagne 1 Santé, désormais 2/4 : avant le combat, elle donne +1 Puissance et +1 Santé aux alliés qui se sont déplacés cette manche.

## Morgan le Fay, Asanbosam et Broomstick s'affaiblissent {#plus-faibles}

Morgan le Fay, l'une des huit cartes de Dr. Frank, reste à 2 mana mais passe de 1/3 à 1/1. À la révélation, vous défaussez votre carte la plus à droite et recevez un sort aléatoire dont le coût est réduit de 2. Asanbosam garde son coût et sa Puissance et perd 1 Santé, désormais 5/4 : À la révélation, vous défaussez une carte aléatoire de coût pair. Broomstick, le 1/1 qu'invoquent Sorcerer's Apprentice et [Animate Object](/fr/cards/animate-object), coûte désormais 2.

## Sherwood Forest devient rare {#sherwood}

Le seul changement qui ne concerne pas une carte : le lieu Sherwood Forest passe de commun à rare. C'est le lieu qui invoque des Merry Men, les personnages 1/1 de la bande de Robin Hood, et selon Koin ces Merry Men remplissaient le cimetière. Pour les decks qui ramènent un personnage aléatoire du cimetière, comme celui de Dr. Frank, un cimetière rempli de Merry Men signifie plus de chances de ramener un 1/1. Koin écrit avoir écouté les joueurs et éclairci la forêt.

Lors de l'[AMA sur la feuille de route](/fr/news/origins-tcg-roadmap-ama-recap#sherwood), Koin avait expliqué le problème : aujourd'hui, peu de lieux sont communs, donc Sherwood sortait environ une partie sur trois, et au lancement il y aura plus de 50 lieux communs. En rare, il devrait sortir moins souvent. Son effet et les autres lieux sont sur notre [page des lieux](/fr/locations).

## Ce qui change sur OriginsMeta {#originsmeta}

- La [base de données des cartes](/fr/cards), le [deck builder](/fr/deck-builder) et [MetaShifting](/fr/metashifting) affichent déjà les nouvelles valeurs. Les textes des neuf cartes restent ceux lus dans le jeu le 11 novembre.
- Si vous avez publié un deck avant le patch, sa page vous propose « Mettre à jour vers la version EA · 17 nov. » : vous changez les cartes et gardez le nom, le guide et le lien.
- [Analytics](/fr/analytics) continue d'afficher les chiffres du patch du 4 novembre tant que celui-ci n'a pas ses premières parties enregistrées.
- Notre [tier list des Légendaires](/fr/tier-list) repose sur les parties du patch du 4 novembre : nous relirons les chiffres quand ce patch aura assez de parties, et nous expliquerons chaque changement dans une news.

## Ce que nous ne savons pas encore {#a-savoir}

- À quel point un lieu rare sort moins souvent qu'un lieu commun.
- Si Sherwood Forest redeviendra commun quand d'autres lieux arriveront : lors de l'AMA, Koin a parlé de rare pour l'instant.
- La date du prochain patch d'équilibrage : lors de l'AMA, Koin a parlé d'un patch toutes les deux semaines environ.

Sources : les notes de patch du 17 novembre sur le Discord officiel d'Origins TCG et le post « Enough with the Merry Men!!! » sur Steam, avec son visuel (17 novembre 2026, 18 h UTC).`,
    faq: [
      { q: "Qu'est-ce qui change avec le patch d'Origins TCG du 17 novembre 2026 ?", a: "Neuf cartes changent de coût ou de statistiques : Dr. Frank, Imhotep et Zombie coûtent 1 de moins, Sorcerer's Apprentice et Kanga grandissent, et Genie, Morgan le Fay, Asanbosam et Broomstick s'affaiblissent. Le lieu Sherwood Forest passe de commun à rare. Aucune carte ne change de texte." },
      { q: "Combien coûte Dr. Frank après le patch du 17 novembre ?", a: "5 mana au lieu de 6, et il reste 2/2. C'est son premier changement depuis son entrée dans le jeu le 4 novembre, comme Légendaire du deck Relentless." },
      { q: "Pourquoi Sherwood Forest est-il devenu rare ?", a: "Koin écrit que les Merry Men qu'il invoque remplissaient le cimetière. Lors de l'AMA sur la feuille de route, Koin avait expliqué que peu de lieux sont communs aujourd'hui, donc Sherwood sortait environ une partie sur trois ; en rare, il devrait sortir moins souvent." },
      { q: "Le patch du 17 novembre change-t-il le texte de cartes ?", a: "Non. Les neuf changements portent sur le coût, la Puissance ou la Santé, et les textes des cartes restent ceux lus dans le jeu le 11 novembre 2026." },
    ],
  },
  "patch-notes-0-8-2": {
    title: "Patch 0.8.2 d'Origins TCG : exploits colmatés, moins de déconnexions et un début plus juste en PvP",
    metaTitle: "Origins TCG, patch 0.8.2 : fair-play et déconnexions",
    description:
      "Le patch 0.8.2 d'Origins TCG du 10 novembre 2026 colmate des exploits en mode classé, réduit les déconnexions et améliore le matchmaking des débutants.",
    summary:
      "Le 10 novembre 2026, Koin Games a publié le patch 0.8.2 d'Origins TCG, la mise à jour contre la triche et les déconnexions annoncée lors de l'AMA sur la feuille de route. Il colmate les exploits que certains utilisaient pour écourter les parties des joueurs honnêtes, permet de rejoindre une partie après une déconnexion, améliore le matchmaking de ceux qui débutent en PvP et corrige des bugs comme le compte réinitialisé après la suppression de tous ses decks. Aucun changement de cartes : le patch d'équilibrage est attendu le 17 novembre.",
    highlights: [
      { label: "Fair-play", text: "les exploits utilisés pour écourter les parties sont colmatés, un tricheur déjà attrapé", anchor: "fair-play" },
      { label: "Moins de déconnexions", text: "des serveurs plus stables, et vous pouvez rejoindre une partie après une déconnexion", anchor: "deconnexions" },
      { label: "Les nouveaux en PvP", text: "matchmaking des premières parties PvP ajusté, « c'est un début »", anchor: "pvp" },
      { label: "Contributeurs du Kickstarter", text: "le mot de passe des boosters bonus de parrainage est dans le Project Update #4", anchor: "kickstarter" },
      { label: "Corrections", text: "supprimer tous ses decks ne réinitialise plus le compte, le classé compte pour les missions", anchor: "corrections" },
      { label: "Dr. Frank", text: "la révélation de la Légendaire se joue désormais en entier", anchor: "dr-frank" },
      { label: "Aucun changement de cartes", text: "le patch d'équilibrage est attendu le 17 novembre", anchor: "cartes" },
    ],
    body: `## La mise à jour annoncée lors de l'AMA {#mise-a-jour}

Le mardi 10 novembre 2026, Koin Games a publié la mise à jour 0.8.2 d'Origins TCG. Les notes de patch sont parues sur le Discord officiel, avec l'annonce que les serveurs étaient de nouveau en ligne, et sur Steam à 18:29 UTC (19:29 à Paris) sous le titre « 0.8.2 Hotfix » : « une mise à jour mineure destinée à corriger des bugs, à ajouter de la stabilité et à renforcer l'intégrité de la ladder classée ». C'est la mise à jour contre les déconnexions et la triche que Koin avait annoncée pour le 10 novembre lors de l'[AMA sur la feuille de route](/fr/news/origins-tcg-roadmap-ama-recap).

Le visuel du post Steam l'intitule « Taking out the trash » (« sortir les poubelles ») et indique les deux chantiers de l'équipe, les déconnexions et le fair-play, avec une ligne pour les joueurs : « Merci pour les signalements. Continuez à nous en envoyer. »

## Fair-play : des exploits colmatés en mode classé {#fair-play}

Koin a écrit cette partie en pirate. En clair : l'équipe a colmaté « quelques vilaines fuites » que certains joueurs utilisaient pour écourter les parties des joueurs honnêtes, et elle a déjà attrapé l'un d'eux (« mis aux fers »). Les autres sont prévenus : s'ils continuent, ils finiront « dans le coffre de Davy Jones ». Le visuel ajoute que le patch « comble des failles et renforce la sécurité pour empêcher les exploits et garder la ladder juste pour tout le monde ».

Si vous repérez d'autres tricheries ou exploits en mode classé, Koin vous demande de les signaler sur le [Discord officiel](https://discord.gg/originstcg). Le ton pirate a son explication : « Saviez-vous que la Journée internationale du parler pirate a lieu le 19 septembre de chaque année ? Eh bien, nous non plus. » Le fonctionnement de la ladder est expliqué dans notre [guide du mode classé](/fr/guides/origins-tcg-ranked).

## Moins de déconnexions, et vous pouvez rejoindre une partie {#deconnexions}

Sur les déconnexions, le visuel indique : « Nous avons amélioré les performances et la stabilité des serveurs : vous devriez voir moins de déconnexions et profiter d'une expérience plus fiable. » Les notes ajoutent trois corrections :

- Si vous perdez la connexion en pleine partie, vous pouvez la rejoindre et le jeu reprend là où il s'était arrêté, tant que le jeu ne se ferme pas. Rejoindre une partie après avoir relancé le jeu « arrivera plus tard ».
- Les parties ne se figent plus quelques secondes après le combat.
- Le premier lancement est plus fiable : un téléchargement qui échoue ou se bloque recommence désormais tout seul au lieu de rester figé.

## Les nouveaux joueurs en PvP {#pvp}

« Même si nous donnons TOUTES les cartes à TOUS les joueurs gratuitement », écrit Koin, personne n'aime tomber sur quelqu'un qui a toutes les cartes quand il vient de commencer le PvP. L'équipe a donc ajusté le matchmaking des premières parties PvP : « Il reste du chemin à faire, mais c'est un début. » Les notes ne disent pas comment il a changé. Si vous commencez maintenant, notre [guide pour jouer sur Steam](/fr/guides/play-the-demo) explique le téléchargement et les premières parties.

## Contributeurs du Kickstarter : où trouver le mot de passe {#kickstarter}

Le mot de passe des boosters bonus de parrainage des contributeurs se trouve dans le Project Update #4 de la campagne Kickstarter, pas dans un e-mail, et seuls ceux qui soutiennent le jeu voient cette mise à jour. Koin vérifie tous les contributeurs à la fin de la campagne : celui qui ne soutient plus le jeu à ce moment-là perd toutes ses récompenses, et Koin demande donc de ne pas saisir le mot de passe si vous ne soutenez pas le jeu sur Kickstarter. Pour les questions, il y a le Discord officiel. La campagne dure jusqu'au 2 décembre 2026, et notre [guide du Kickstarter](/fr/guides/origins-tcg-kickstarter) présente les paliers, les promos et les dates.

## Les autres corrections {#corrections}

- Supprimer tous ses decks ne réinitialise plus le compte. Koin : « Franchement, vous imaginez que c'était dans le jeu ? »
- La progression des missions en parties classées s'applique désormais correctement.
- Les anciens dos de carte réservés aux joueurs de la démo n'apparaissent plus chez les adversaires qui n'étaient pas censés les avoir (« Désolés, mais pas tant que ça ! »).

## La révélation de Dr. Frank se joue en entier {#dr-frank}

La révélation de la Légendaire Dr. Frank se joue désormais jusqu'au bout : jusqu'ici, son « grand moment » était coupé et, d'après Koin, il ne l'a pas bien pris. Dr. Frank est arrivé dans le jeu le 4 novembre avec le boss Cyber Queen : son deck et ses cartes sont dans [notre article](/fr/news/dr-frank-boss-new-cards).

## Aucun changement de cartes {#cartes}

Les notes de la 0.8.2 ne mentionnent ni changements d'équilibrage, ni nouvelles cartes, ni nouveaux textes : comme Koin l'avait dit lors de l'AMA, l'équilibrage n'avait pas sa place dans cette mise à jour. Les statistiques des cartes sur OriginsMeta restent celles du [patch du 4 novembre](/fr/news/balance-patch-1104-cyber-queen) : la [base de données des cartes](/fr/cards), le [Deck builder](/fr/deck-builder) et la [tier list](/fr/tier-list) sont donc à jour. Le prochain patch d'équilibrage est attendu le mardi 17 novembre.

## Ce que nous ne savons pas encore {#inconnues}

- Quels exploits étaient utilisés et ce qui est arrivé au joueur attrapé.
- Comment le matchmaking des premières parties PvP a changé.
- Quand il sera possible de rejoindre une partie après avoir relancé le jeu.

Sources : les « 0.8.2 patch notes » sur le Discord officiel d'Origins TCG et le post « 0.8.2 Hotfix » sur Steam, avec son visuel (10 novembre 2026, 18:29 UTC). Les citations sont traduites par nos soins.`,
    faq: [
      {
        q: "Que change le patch 0.8.2 d'Origins TCG ?",
        a: "C'est une mise à jour de corrections du 10 novembre 2026 : elle colmate des exploits utilisés en mode classé, améliore la stabilité des serveurs, permet de rejoindre une partie après une déconnexion, ajuste le matchmaking des nouveaux joueurs en PvP et corrige plusieurs bugs. Elle ne change aucune carte.",
      },
      {
        q: "Le patch 0.8.2 a-t-il modifié des cartes ?",
        a: "Non. Les notes ne mentionnent ni changements d'équilibrage, ni nouvelles cartes, ni nouveaux textes ; le prochain patch d'équilibrage est attendu le 17 novembre 2026.",
      },
      {
        q: "Peut-on rejoindre une partie après une déconnexion dans Origins TCG ?",
        a: "Oui, depuis le patch 0.8.2, tant que le jeu reste ouvert : la partie reprend là où elle s'était arrêtée. Rejoindre après avoir relancé le jeu arrivera plus tard.",
      },
      {
        q: "Où se trouve le mot de passe Kickstarter des boosters bonus ?",
        a: "Dans le Project Update #4 de la campagne Kickstarter, visible uniquement par les contributeurs, pas dans un e-mail. Koin vérifie les contributeurs à la fin de la campagne, et ceux qui ne soutiennent plus le jeu perdent toutes leurs récompenses.",
      },
    ],
  },
  "origins-tcg-tier-list-legendaries-november-2026": {
    title: "La première tier list d'Origins TCG d'OriginsMeta : les Légendaires, novembre 2026",
    metaTitle: "Tier list d'Origins TCG : les Légendaires, novembre 2026",
    description: "La première tier list d'Origins TCG d'OriginsMeta classe les Légendaires de S à D d'après le win rate du patch du 4 novembre et la Crimson Cup.",
    summary: "OriginsMeta a publié sa première tier list d'Origins TCG : onze des douze Légendaires classées de S à D, avec Three Not So Little Pigs, Dracula et Van Helsing en tête. Les tiers viennent du win rate du patch en cours, en comptant les deux côtés de chaque partie enregistrée, et de la Crimson Cup.",
    highlights: [
      { label: "Tier S", text: "Three Not So Little Pigs, Dracula et Van Helsing", anchor: "tiers" },
      { label: "Les chiffres", text: "win rate du patch en cours et ban rate à la Crimson Cup, Légendaire par Légendaire", anchor: "chiffres" },
      { label: "Notre méthode", text: "les deux côtés de chaque partie, tiers selon l'intervalle à 95 %, un cran de plus avec la Crimson Cup", anchor: "methode" },
      { label: "Ce qu'elle ne dit pas", text: "des Légendaires, pas des listes ; seulement les parties enregistrées", anchor: "limites" },
      { label: "Prochaine mise à jour", text: "après le patch d'équilibrage du 17 novembre", anchor: "prochaine" },
    ],
    body: `OriginsMeta a publié sa première tier list : les douze Légendaires d'Origins TCG sur le patch en cours, celui du 4 novembre 2026. Onze sont classées de S à D ; la douzième, Wicked Stepmother, a trop peu de parties pour un tier. Les decks et les cartes de base suivront.

## La tier list {#tiers}

| Tier | Légendaires |
| --- | --- |
| S, définit le meta | Three Not So Little Pigs, Dracula, Van Helsing |
| A, choix compétitif de premier plan | King Arthur, Legion of the Dead |
| B, solide, dépend du deck | Mulan |
| C, de niche ou dépassée | Queen of Hearts, Robin Hood, Merlin |
| D, à revoir | Dr. Frank, Dorothy |

Non classée : Wicked Stepmother, 23 parties. La tier list est sur sa page, [tier list d'Origins TCG](/fr/tier-list), et chaque fiche de carte affiche son tier.

## Les chiffres derrière les tiers {#chiffres}

| Légendaire | Win rate | Parties | Ban rate à la Crimson Cup | Tier |
| --- | --- | --- | --- | --- |
| Three Not So Little Pigs | 56,7 % | 1 488 | 34,3 % | S |
| Dracula | 53,2 % | 1 647 | 12,9 % | S |
| Van Helsing | 50,5 % | 505 | 50,5 % | S (A, monte avec la Crimson Cup) |
| King Arthur | 51,0 % | 439 | 18,2 % | A |
| Legion of the Dead | 50,1 % | 379 | 13,7 % | A |
| Mulan | 47,5 % | 202 | 17,5 % | B |
| Queen of Hearts | 44,2 % | 337 | 12,9 % | C |
| Robin Hood | 41,5 % | 390 | 14,8 % | C |
| Merlin | 38,4 % | 138 | 43,2 % | C (D, monte avec la Crimson Cup) |
| Dr. Frank | 39,8 % | 596 | pas encore dans le jeu | D |
| Dorothy | 38,0 % | 150 | 23,5 %, non compté | D |
| Wicked Stepmother | 21,7 % | 23 | 11,4 % | non classée |

Le win rate est celui du patch du 4 novembre 2026, lu le 9 novembre 2026 sur les 3 147 parties enregistrées avec OriginsMeta Tracker où la Légendaire adverse est connue ; les mêmes chiffres, à jour, sont dans [Analytics](/fr/analytics). Les parties sont des présences : chaque partie compte pour les deux Légendaires. Le ban rate vient des chiffres officiels de Koin Games pour les quatre qualifications de la Crimson Cup qui en ont (patch 0.7) : les bans sur les parties où la Légendaire a été apportée.

## Notre méthode {#methode}

- **D'abord la ladder.** Chaque partie compte pour les deux côtés : la victoire d'une Légendaire est la défaite de l'autre, donc la moyenne est de 50 % par construction et une Légendaire ne paraît pas plus forte simplement parce que ceux qui enregistrent leurs parties la jouent.
- **Les tiers selon l'intervalle.** S si une Légendaire reste au-dessus de 50 % même à la borne basse de l'intervalle de confiance à 95 % ; A dès 50 %, B dès 45 %, C dès 40 %, D en dessous. Sous 100 parties, elle n'est pas classée.
- **Ensuite la Crimson Cup.** Une Légendaire bannie dans au moins 30 % de ses parties du tournoi et arrivée en finale monte d'un tier, jamais au-delà de S : Van Helsing (bannie dans 50,5 % de ses parties, dans les decks de trois des quatre finalistes) et Merlin (43,2 %, un finaliste). Three Not So Little Pigs remplissait la même règle mais était déjà S. Le tournoi ne compte pas pour Dorothy, modifiée par le patch du 4 novembre, ni pour Dr. Frank, qui n'était pas encore dans le jeu.

## Ce qu'elle ne dit pas {#limites}

- Elle classe la Légendaire, pas une liste : la même Légendaire mène des decks très différents. Pour les listes, voyez [les decks](/fr/decks), chacun avec son win rate quand quelqu'un le joue.
- Les parties sont celles enregistrées avec OriginsMeta Tracker, dont les utilisateurs gagnent plus que la moyenne (54,8 % de leurs 4 004 parties sur ce patch). Compter les deux côtés en corrige l'essentiel, pas tout.
- Toutes les files comptent : les parties classées et normales ne sont pas séparées.
- La Crimson Cup s'est jouée sur le patch 0.7, avant l'Accès anticipé : elle peut seulement faire monter une Légendaire, jamais la faire descendre.

## Quand elle change {#prochaine}

Koin Games a annoncé un patch d'équilibrage pour le 17 novembre 2026 ([AMA Preview](/fr/news/origins-tcg-roadmap-ama-preview)). Après ce patch, nous relirons les chiffres, mettrons la tier list à jour et expliquerons chaque changement dans un nouvel article. En attendant, les chiffres en direct sont dans [Analytics](/fr/analytics), et les autres classements sont la [tier list de la communauté](/fr/tier-list/community), les [votes des cartes](/fr/tier-list/votes) et les [cartes les plus jouées](/fr/tier-list/most-played).`,
  },
  "origins-tcg-roadmap-ama-recap": {
    title: "AMA sur la feuille de route d'Origins TCG, le compte rendu complet : Prestige, raretés, tournois et mécaniques",
    metaTitle: "AMA d'Origins TCG : le compte rendu complet",
    description:
      "Le compte rendu complet de l'AMA d'Origins TCG : Prestige et Collector Pass, raretés et prix, tournois, boutiques, nouvelles mécaniques et améliorations.",
    summary:
      "Deux heures d'AMA sur le Discord officiel, avec toute la feuille de route de l'Accès anticipé : comment fonctionnent le Collector Pass et Prestige, les raretés et les prix des boosters, les tournois jusqu'aux Mondiaux, le programme pour les boutiques, de nouvelles mécaniques comme la nourriture et les cartes face cachée, et les améliorations à venir.",
    highlights: [
      { label: "Où en est le jeu", text: "jusqu'à 9 800 joueurs par jour, Kickstarter proche du million de dollars", anchor: "etat" },
      { label: "Le rythme de six semaines", text: "saisons, boss, patchs, le set complet en février", anchor: "rythme" },
      { label: "Collector Pass et Prestige", text: "le choix hebdomadaire, les Prestige Points, les capsules et les 48 cartes", anchor: "prestige" },
      { label: "Boosters, boîtes et caisses", text: "les chances de 1 sur 12 à 1 sur 1 200 et les prix", anchor: "boosters" },
      { label: "Tournois", text: "événements mensuels, l'Open, puis des hebdomadaires jusqu'aux Mondiaux", anchor: "tournois" },
      { label: "Boutiques", text: "plus de 100 intéressées, check-in par QR et promos en personne", anchor: "boutiques" },
      { label: "Nouvelles mécaniques", text: "nourriture, cartes face cachée, First Reveal, barrières avec bouclier", anchor: "mecaniques" },
      { label: "Sherwood Forest et jetons", text: "le lieu passe rare pour l'instant, les jetons restent au cimetière", anchor: "sherwood" },
      { label: "Améliorations", text: "Battle Energy, glisser-déposer, journal de combat, annuler", anchor: "ameliorations" },
      { label: "Classé, bots et triche", text: "Elo en coulisses, titres le 2 décembre", anchor: "classe" },
      { label: "Créateurs et communauté", text: "Origins Drops, co-streaming, parrainage", anchor: "createurs" },
    ],
    body: `Koin Games a tenu le « Super Secret Early Access Roadmap AMA » sur le Discord officiel le 6 novembre, pendant environ deux heures. Sur scène : le fondateur et CEO Tim Jooste, le Studio Head Mike « Mawr » Marr, le cofondateur et Chief Product Officer Kevin, et Alex pour les tournois. Voici le compte rendu complet ; pour la version courte, il y a notre [AMA Preview](/fr/news/origins-tcg-roadmap-ama-preview). Les prix et les chances sont ceux donnés en direct, plusieurs avec un « je crois ».

## Où en est le jeu {#etat}

Tim a ouvert avec les chiffres. Origins est en développement depuis près de cinq ans et la démo est sortie il y a environ trois mois, avec une communauté d'à peine plus de cent personnes. Avant le Next Fest, le jeu était à environ 20 000 téléchargements. Le Next Fest lui-même s'est moins bien passé que prévu : selon Tim, les outils d'IA ont amené près de 4 000 jeux de plus à l'édition d'octobre.

C'est la semaine du tournoi qui a tout changé : environ 2 100 inscriptions de près de 1 800 joueurs différents, un pic de 610 joueurs simultanés le samedi, 317 streams, un pic de 5 500 spectateurs et environ 1 000 en moyenne ce samedi-là. Trois des quatre premiers étaient italiens et le quatrième venait de Chypre. L'Accès anticipé tourne maintenant entre environ 7 000 et 9 800 joueurs par jour.

Sur le Kickstarter, proche du million de dollars, Tim a dit que l'équipe a refusé il y a un mois un accord de licence et d'édition avec une grande entreprise, pour rester sur la voie du jeu gratuit et de la propriété des objets. Koin compte aujourd'hui plus de 40 personnes.

## Le rythme de six semaines {#rythme}

- **Mardi 10 novembre :** une mise à jour sur les déconnexions et la triche, sans équilibrage.
- **Mardi 17 novembre :** patch d'équilibrage.
- **2 décembre :** fin de la saison et première grande mise à jour, avec les systèmes de collection, de nouveaux lieux et les titres.
- **Février :** le set complet Myths and Legends, environ 218 cartes, avec toutes les récompenses du Kickstarter.

Une saison dure six semaines, avec un boss au début et un à la troisième semaine, comme Dr. Frank. Chaque boss apporte un nouveau deck, avec une dizaine de nouvelles cartes. Après décembre, il y a une saison jusqu'à la mi-janvier et une de la mi-janvier à février. Les mises à jour d'équilibrage arrivent à peu près toutes les deux semaines, avec des hotfixes si besoin. Mawr a réparti le travail entre une équipe de jeu sur les cartes et les lieux, une équipe sur les grandes fonctionnalités et un flux continu d'améliorations entre les deux.

En chantier aussi : le mobile, qui selon Mawr commence maintenant, et le mode draft, en parallèle car il mobilise d'autres développeurs. Aucun des deux n'a de date. Le serveur de playtest rouvre en décembre pour les contributeurs ayant un rang élevé, avec toutes les cartes. En arrière-plan, Koin travaille sur les slabs et sur des plateaux à posséder.

## Collector Pass, Prestige et capsules {#prestige}

Le **Collector Pass** est une amélioration du compte, en un seul achat et à vie. Les contributeurs du Kickstarter, quel que soit le palier, le reçoivent le 2 décembre ; il sera ensuite en vente sur Steam, à 15 ou 20 $ selon Tim. Il y en a un par compte et il n'est pas échangeable. Il n'est pas nécessaire pour utiliser le marché, pour entrer en tournoi ni, pendant l'Accès anticipé, pour concourir au classement.

Avec le pass, chaque semaine où l'on atteint un minimum d'XP, on ouvre un coffre et on **choisit une chose parmi trois**, comme dans Counter-Strike : un tirage sur les 48 cartes Prestige, une capsule ou un troisième objet, comme une emote.

Le **Prestige Pass**, que Koin pourrait renommer parce que deux pass prêtent à confusion (peut-être « Prestige Point Card »), est un consommable : environ 5 $ l'unité, jusqu'à cinq à la fois, soit environ 25 $ par semaine au maximum. Il se remplit en jouant et donne des Prestige Points à dépenser dans la boutique Prestige : tirages supplémentaires, capsules, emotes et boosters à l'unité. Un pass donne 20 points, cinq en donnent 100. Tim a rappelé que cela peut changer.

Les **cartes Prestige** utilisent l'illustration de base avec des traitements spéciaux, en quatre niveaux :

1. Monochrome, une vingtaine de cartes
2. Noir et blanc, environ douze
3. Cyberpunk, trois à cinq
4. Artist proof, une ou deux

Ces traitements ne sont jamais dans les boosters. Le premier groupe porte un badge Early Access et disparaît avant février, pour toujours. Une carte cyberpunk comme Van Helsing serait un tirage à environ 1 %, selon l'estimation de Tim. Les groupes tournent tous les quelques mois, tout comme les **capsules** : d'abord Death, avec l'avatar de Death, et Goldilocks. Une capsule peut être ouverte ou gardée scellée et vendue sur le marché Steam. Un **système de trade-up** arrive dans la nouvelle année : assez de cartes de niveau 1 donnent un tirage de niveau 2, et assez de niveau 2 un tirage de niveau 3.

Mawr a aussi montré une version provisoire dans l'éditeur Unity, avec des visuels temporaires, et les **honor crests**, proches des service medals de Counter-Strike, qui demandent beaucoup de temps.

## Boosters, boîtes et caisses {#boosters}

Un booster contient cinq cartes : trois cartes de base améliorées et deux hits à la fin. Les cartes de base des boosters gardent l'illustration gratuite, mais avec un cadre noir, un personnage qui sort du cadre, une parallaxe 3D, un cartouche de nom plus grand et un personnage environ 30 % plus grand. Elles sortent gradées et échangeables. Les étuis de gradation peuvent être changés. L'édition Alpha n'existe que sur le Kickstarter ; l'édition standard, sans la marque Alpha, arrive en boutique en février.

| Rareté | Chance |
| --- | --- |
| Alt art | 1 booster sur 11 ou 12 |
| Alt art plus | 1 sur 28 |
| Alt art spell | 1 sur 50 |
| Secret alt | 1 sur 150 |
| Special alt (cinq personnages de style anime) | 1 sur 450 |
| Storybook | 1 sur 1 200 |

Les alternate arts ne viennent que des boosters : environ 70 dans le premier set. Les Storybook restent cachées jusqu'à leur ouverture en février. Au détail, un booster coûte 4 $, une boîte de 24 boosters 96 $ et une caisse de six boîtes, soit 144 boosters, 576 $.

**Les boîtes et les caisses ne seront jamais vendues dans le jeu.** Elles se précommandent, en boutique et directement auprès de Koin, dans une fenêtre de trois semaines avant chaque set. Cette fenêtre fixe le tirage : Koin le double, et sur les boosters à l'unité restants environ 45 % vont dans le jeu, à acheter avec des Prestige Points, le reste servant aux cadeaux et aux créateurs. Ce qui reste dans le jeu à la fin de la saison est brûlé. Koin promet aussi des données de population dans le jeu pour les cartes, les boosters et les caisses scellés.

## Tournois {#tournois}

Pendant l'Accès anticipé, il y aura **un tournoi par mois**, à partir de novembre, au format Conquest et avec environ 400 places. Les récompenses sont des cartes promo qui ne reviendront pas, et bien se classer qualifie automatiquement pour le **Myths and Legends Open** de fin d'Accès anticipé, décrit par Alex comme une Crimson Cup 2.0. Les détails du premier arrivent la semaine prochaine.

Après l'Accès anticipé, le plan suit les jeux physiques : hebdomadaires, mensuels, trimestriels et Mondiaux, avec un événement open la même semaine. Les grands événements auront des récompenses « best of », liées au deck joué, pour encourager la variété. Un AMA consacré aux tournois viendra plus près du lancement.

Kevin a expliqué que le jeu a deux groupes de lieux, un pour le classé et un pour les compétitions. La liste de compétition sera publiée à l'avance, sans les lieux qui faussent les parties. Le co-streaming des tournois arrive aussi.

## Boutiques {#boutiques}

Plus de 100 boutiques ont répondu ces deux dernières semaines, un chiffre que Tim espérait n'atteindre qu'au lancement. Les boutiques peuvent accueillir des tournois, où l'on fait le check-in avec un QR depuis son téléphone une fois le mobile prêt, où l'on joue un tableau et où l'on gagne des promos absentes du jeu. Elles peuvent aussi vendre les précommandes de boîtes et de caisses en gardant une part des revenus, et une boutique peut ne faire que cela. Chaque boutique choisit la fréquence de ses événements. Tim a cité Duke City Games au Nouveau-Mexique, avec sept magasins, et une boutique de Grand Rapids de 1 200 places. Un « Tell Your LGS About Origins Day » est prévu.

## Nouvelles mécaniques {#mecaniques}

Kevin a dévoilé ce qui arrive dans les prochains mois :

- **Nourriture :** un jeton sur un emplacement qui donne +2/+2 au personnage qui le touche. Plus tard, elle devient des **objets** à poser depuis la main. Winnie the Pooh commence avec une nourriture sur le plateau et double chaque bonus qu'il reçoit.
- **Cartes face cachée :** Wizard of Oz commence avec Behind the Curtain en main, qui retourne un personnage face cachée. Les sorts de dégâts ne peuvent pas le cibler, et il se retourne après toutes les révélations, déclenchant de nouveau son effet de révélation.
- **Cartes qui n'étaient pas dans le deck :** un nouveau thème, avec Geppetto. Ces cartes coûtent 2 de moins.
- **First Reveal (set 2) :** une carte qui se révèle en premier, quel que soit l'ordre du tour. C'est une réponse à des sorts comme Obliterate.
- **Barrières avec bouclier :** elles arrivent plus tard, dévoilées par accident.

## Sherwood Forest, jetons et statistiques {#sherwood}

Les Merry Men de Sherwood Forest encombrent les decks de cimetière. Les lieux sont moins de la moitié de ce qu'ils seront et peu sont communs, si bien que Sherwood sort environ une partie sur trois ; au lancement, il y aura plus de 50 lieux communs. La prochaine mise à jour d'équilibrage le rendra probablement rare pour l'instant. Les jetons continuent d'aller au cimetière : Koin préfère ne pas enseigner une règle à part.

Sur les bonus persistants, les changements de statistiques restent sur la carte même au cimetière, en main ou dans le deck, car des archétypes les utilisent. Les capacités comme le bouclier et double strike sont effacées. Si les statistiques deviennent un problème dans les decks Dr. Frank, Koin corrigerait des cartes précises plutôt que la règle.

## Améliorations {#ameliorations}

Elles arrivent avec la prochaine grande build :

- **Battle Energy :** une phase de combat refaite. Les emplacements d'un lieu se résolvent ensemble, c'est donc bien plus rapide, avec des effets en plus.
- **Glisser-déposer** dans le deck builder.
- L'**historique des parties** montre la Légendaire de l'adversaire.
- Tapez **new** dans la recherche de la collection pour voir vos nouvelles cartes.
- Le bouton **Annuler** passe à côté de Ready.
- **Journal de combat :** tour par tour, avec les cartes jouées et détruites. L'onglet des cartes détruites sert de visualiseur de cimetière provisoire en attendant le vrai, le plus gros élément de la liste de Kevin.

## Classé, bots et triche {#classe}

L'Elo tourne déjà en coulisses dans le matchmaking. Un système +10/-15 au classement Grandmaster est en discussion mais pas décidé, et aucun grand changement n'est attendu en décembre. Le pity bot n'est plus en Grandmaster et le nouveau bot bat l'ancien environ 70 % du temps. À l'avenir, le classement Grandmaster pourrait exiger l'accès à vie à 15 $, contre les bots, mais pas pendant l'Accès anticipé. Koin est contre le rank camping et dit avoir une solution en préparation ; contre les tricheurs, elle utilise aussi des shadow bans. Les titres arrivent le 2 décembre, les succès plus tard. Le mode spectateur existe en version développeur, et l'accès aux API et aux logs est prévu après le visualiseur de cimetière : « quand, pas si ».

## Créateurs et communauté {#createurs}

La semaine prochaine, un AMA pour les créateurs portera sur les **Origins Drops**, la version Koin des Twitch Drops, avec des Twitch Drops officiels plus tard. Les détails sont sur le Discord des créateurs. Tim a compté 173 personnes ayant fait des vidéos ou des streams sur le jeu. Le programme de parrainage actuel, où les deux joueurs débloquent un booster Myths and Legends, se termine dans quelques semaines et changera ensuite.

## Ce que nous ne savons pas encore {#inconnu}

- La date exacte et les règles du tournoi de novembre.
- Le prix final du Collector Pass et le nom final du Prestige Pass.
- Les dates du mobile, du draft et du visualiseur de cimetière.
- Le changement que recevra Sherwood Forest le 17 novembre : « probablement » rare, pour l'instant.`,
  },
  "origins-tcg-roadmap-ama-preview": {
    title: "AMA Preview : les systèmes de collection d'Origins TCG arrivent le 2 décembre, le set complet en février",
    metaTitle: "AMA Preview d'Origins TCG : 2 décembre et set de février",
    description:
      "AMA Preview d'Origins TCG : Prestige et capsules le 2 décembre, le set complet en février, tournois mensuels et ce qui change les 10 et 17 novembre.",
    summary:
      "Koin Games a présenté la feuille de route de l'Accès anticipé dans un AMA sur Discord : mise à jour des serveurs le 10 novembre, patch d'équilibrage le 17, systèmes de collection le 2 décembre et set complet en février. Voici l'aperçu avec les plus grosses nouveautés ; le compte rendu complet est sorti.",
    highlights: [
      { label: "Le calendrier", text: "10 et 17 novembre, 2 décembre, le set complet en février", anchor: "calendrier" },
      { label: "2 décembre", text: "Collector Pass, drops hebdomadaires, Prestige et capsules", anchor: "2-decembre" },
      { label: "Boosters et raretés", text: "alternate arts uniquement dans les boosters, Storybook 1 sur 1 200", anchor: "boosters" },
      { label: "Tournois", text: "événements mensuels en Conquest, puis le Myths and Legends Open", anchor: "tournois" },
      { label: "Boutiques", text: "plus de 100 se sont manifestées", anchor: "boutiques" },
      { label: "Mobile et draft", text: "en développement, sans date", anchor: "ensuite" },
      { label: "Les chiffres", text: "de 7 000 à 9 800 joueurs par jour", anchor: "chiffres" },
    ],
    body: `**Mise à jour du 7 novembre :** le [compte rendu complet](/fr/news/origins-tcg-roadmap-ama-recap) est sorti.

**Ceci est un aperçu.** Koin Games a tenu son AMA sur la feuille de route de l'Accès anticipé sur le Discord officiel le soir du 6 novembre, pendant environ deux heures, avec le fondateur et CEO Tim Jooste et le Studio Head Mawr. Voici les plus gros points ; le compte rendu complet, avec les nouveautés de jeu et les questions-réponses, est sorti.

## Le calendrier {#calendrier}

- **Mardi 10 novembre :** une mise à jour contre les déconnexions et la triche. Pas d'équilibrage : il n'y avait pas la place.
- **Mardi 17 novembre :** patch d'équilibrage, avec un changement attendu sur Sherwood Forest.
- **2 décembre :** fin de la saison classée en cours et arrivée de la grande mise à jour, avec les systèmes de collection et de nouveaux lieux. C'est avant la « semaine du 7 décembre » annoncée en octobre.
- **Février :** le set complet, avec toutes les récompenses du Kickstarter. Mawr a parlé d'environ 218 cartes (« ne me prenez pas au mot »), plus Big Bob.

Désormais, Koin travaille par blocs de six semaines : une saison classée dure six semaines, avec un boss au début et un autre à mi-parcours, comme Dr. Frank. Les patchs d'équilibrage arrivent à peu près toutes les deux semaines. Après décembre, il y a une saison jusqu'à la mi-janvier et une autre de la mi-janvier à février.

## 2 décembre : les systèmes de collection {#2-decembre}

Les contributeurs du Kickstarter reçoivent leur Collector Pass le 2 décembre ; il sera ensuite en vente sur Steam à un prix plus élevé. Avec le pass arrive un **drop hebdomadaire**, comme dans Counter-Strike : on choisit un objet de collection parmi trois.

Le **Prestige Pass** fait gagner des Prestige Points, à dépenser dans la boutique Prestige en boosters et en **capsules**, comme celles de Death et de Goldilocks, que l'on peut ouvrir ou garder scellées et échanger. On peut aussi tirer dans un groupe de 48 cartes Prestige réparties en quatre niveaux, du plus courant au plus rare : monochrome, noir et blanc, cyberpunk et artist proof. Les artist proofs ne sont jamais dans les boosters. Les cartes Prestige tournent : quand un groupe se termine, ces cartes ne reviennent pas.

Jusqu'au 2 décembre, on peut encore gagner les récompenses de la démo, qui deviennent échangeables après cette date. Pendant l'Accès anticipé, le Collector Pass n'est pas nécessaire pour concourir au classement. Plus tard, Koin pourrait réserver le classement Grandmaster à l'accès à vie à 15 $, contre les bots, mais pas pendant l'Accès anticipé.

## Boosters et raretés {#boosters}

Les boosters ont dix niveaux de rareté et **les alternate arts ne se trouvent que là**, jamais dans le système Prestige : environ 70 dans le premier set. La carte la plus rare est la **Storybook**, 1 booster sur 1 200. Les boosters Alpha ne s'obtiennent qu'avec le Kickstarter. Un système de trade-up pour les cartes en double, comme celui de Counter-Strike, arrive dans la nouvelle année.

## Tournois {#tournois}

L'Accès anticipé aura des tournois mensuels au format Conquest, d'environ 400 places chacun, avec des cartes promo en récompense. Les meilleurs se qualifient pour le **Myths and Legends Open**, à la fin de l'Accès anticipé. Les détails du tournoi de novembre arrivent la semaine prochaine.

## Boutiques {#boutiques}

Plus de 100 boutiques dans le monde se sont manifestées ces deux dernières semaines. Le programme a deux volets : accueillir des tournois en personne, avec des promos exclusives, et proposer les précommandes des sets. Les boîtes de boosters et les caisses ne seront jamais vendues dans le jeu : elles sont uniquement en précommande.

## Mobile, draft et le reste {#ensuite}

Le travail sur mobile commence maintenant et le mode draft avance en parallèle, avec des développeurs différents. Aucun des deux n'a de date. Le serveur de playtest rouvre en décembre pour les contributeurs ayant un rang élevé, avec toutes les cartes. L'Elo tourne déjà en coulisses dans le matchmaking ; un système +10/-15 au classement Grandmaster est en discussion, mais pas décidé. Le pity bot n'est plus en Grandmaster.

## Les chiffres {#chiffres}

Tim Jooste a donné les chiffres de la semaine de la Crimson Cup : environ 2 100 inscriptions de près de 1 800 joueurs différents, un pic de 610 joueurs simultanés, 317 streams et un pic de 5 500 spectateurs. Trois des quatre premiers étaient italiens. Depuis l'ouverture de l'Accès anticipé, le jeu compte entre environ 7 000 et 9 800 joueurs par jour.`,
  },
  "coachcrono-crimson-cup-interview": {
    title: "Discussion avec CoachCrono, champion de la Crimson Cup : la line-up gagnante et l'avenir d'Origins TCG",
    metaTitle: "Interview de CoachCrono, champion Crimson Cup d'Origins TCG",
    description:
      "CoachCrono, champion de la Crimson Cup d'Origins TCG, parle de sa line-up Pigs, Van Helsing et Legion of the Dead, d'Obliterate et de l'avenir du jeu.",
    summary:
      "CoachCrono a remporté la Crimson Cup, le premier grand tournoi d'Origins TCG, en remontant du tableau des perdants jusqu'à battre SouL dans une grande finale entièrement italienne. Dans cette discussion, il raconte sa line-up avec Pigs, Van Helsing et Legion of the Dead, pourquoi il ne toucherait pas à Obliterate et comment il voit l'avenir du jeu. Ses trois listes sont devenues un deck de tournoi, avec les codes du jeu à copier.",
    body: `CoachCrono est le **champion de la Crimson Cup**, le plus grand tournoi d'Origins TCG à ce jour : il est remonté du tableau des perdants, a signé un 9-3 le jour des finales et a battu SouL en grande finale, en repartant avec la carte promo Dracula 1/1 ([voici son parcours](/fr/news/crimson-cup-coachcrono-wins)). Streamer, il a le rôle Creator sur OriginsMeta : ses chaînes et ses decks sont sur [son profil](/fr/u/coachcrono).

Nous nous parlons souvent, ces derniers temps presque uniquement d'Origins, et plus qu'une interview, c'est une discussion entre amis, un petit podcast enregistré quelques jours après l'ouverture du [Kickstarter de l'Alpha Edition](/fr/kickstarter). Les questions sont de Luigi « [Davdas](/fr/authors/davdas) » Ragoni.

Les trois listes avec lesquelles il a gagné, celles que Koin Games a publiées le jour des finales, sont devenues un [deck de tournoi](/fr/decks/tournament/coachcrono-crimson-cup-lineup) : **vous les trouverez plus bas, avec les codes du jeu à copier**.

## Le premier tournoi d'Origins {#premier-tournoi}

**Davdas :** Salut Coach, quel plaisir de t'avoir ici avec moi. Je dois dire la vérité : on se parle souvent, de plein de choses, mais ces derniers temps toujours d'Origins, et c'est un plaisir de plus. C'est fou de t'accueillir dans ce qui, avouons-le, ne sera pas vraiment une interview mais une discussion privée, une sorte de petit podcast entre amis. La première chose que je voulais te demander, c'est : qu'est-ce que ça représente pour toi, aujourd'hui, de participer à un tournoi, au premier tournoi d'Origins ?

**CoachCrono :** Eh bien, c'est une question intéressante, parce que la première chose que j'ai dite dès que le tournoi a commencé, c'est : « Tranquille, les gars, on fait 0-2 et on va caster le tournoi. » Je savais que je jouais un tournoi pour m'amuser : je n'avais même pas mis de delay sur mon live et j'ai tout fait pour que ça ressemble à un show et pas à un tournoi compétitif, de mon côté évidemment. Et puis, compétitif, il l'est devenu.

Ça a commencé vraiment pour le plaisir, plus en streamer, évidemment, qu'en joueur professionnel. À mi-parcours, pourtant, les choses ont changé. Plus les parties avançaient, plus j'enchaînais les rondes gagnées, **plus l'envie que j'avais gamin de jouer sérieusement me revenait**, une envie qui s'était un peu assoupie depuis l'époque de Marvel Snap et de The Bazaar, qui malheureusement n'ont jamais été très compétitifs, et The Bazaar pas du tout.

## Ce qu'est Origins pour le Coach {#origins}

**Davdas :** Origins est un jeu aux fondations et aux racines connues, parce qu'il puise dans plusieurs autres titres et nous rappelle plein de jeux auxquels on a joué, mais il a une âme nouvelle, et ça fait un peu sourire, parce que c'est une âme extrêmement compétitive, et captivante aussi sur le plan artistique, avec ce concept des cartes. Alors : qu'est-ce qu'Origins, aujourd'hui, pour le Coach ?

**CoachCrono :** Pour moi, en ce moment, Origins est un endroit où je peux me détendre avec ma communauté, c'est **ma principale source de streaming** et c'est le jeu qui me correspond le mieux, à moi et aussi à ma communauté, parce qu'en tant que streamer je pense évidemment à eux aussi, pas seulement à moi. Et je trouve qu'il est vraiment amusant : **je me réveille le matin en sachant que je vais faire des parties sur Origins** et m'amuser.

## La line-up : Pigs, Van Helsing et Legion of the Dead {#line-up}

> « La pire liste, c'est sans l'ombre d'un doute Legion of the Dead. Je ne l'ai jamais aimée, mais des trois, c'est le deck qui a le mieux performé. »

**Davdas :** Alors entrons dans le tournoi que tu as remporté. Tu as fait des choix, tu as beaucoup testé, on t'a suivi sur tes chaînes : tu as aussi essayé des idées complètement folles, tu as combiné les line-ups d'une façon puis d'une autre, parfois avec des résultats désastreux, d'autres fois stupéfiants. Et au final ? Qu'est-ce que tu as choisi, et pourquoi ? Tu es pleinement satisfait ?

**CoachCrono :** Les choix qu'on a faits reposent sur mes idées, mais aussi sur celles de plein d'autres gars qui m'ont aidé pendant les tests. Comme c'était le premier tournoi, ce qu'allaient faire les autres était un peu imprévisible, donc j'ai choisi d'apporter simplement **la line-up la plus forte et la plus régulière possible**. On a aussi envisagé d'autres pistes, beaucoup plus risquées, comme des line-ups qui contrent les line-ups les plus fortes, mais au final, comme c'était le premier tournoi, j'ai choisi de faire simple.

**Davdas :** Tu nous parles des listes que tu as apportées ? Qu'est-ce que tu as changé, qu'est-ce qui t'a plu ? Et peut-être aussi la meilleure et la pire des trois : si c'était à refaire, tu aurais changé quelque chose ?

**CoachCrono :** La pire liste, c'est sans l'ombre d'un doute Legion of the Dead. Je n'ai jamais voulu la jouer et je ne l'ai jamais aimée, mais au final, elle était vraiment forte dans le meta et elle a vraiment, vraiment très bien performé : **des trois, c'est le deck qui a le mieux rendu**.

[![Legion of the Dead, la liste que le Coach n'a jamais aimée et qui a mieux rendu que les autres dans le tournoi](/cards/cover/legion-of-the-dead.webp)](/fr/cards/legion-of-the-dead)

Je crois que la clé pour lire les line-ups, au final, était très simple : contrer Van Helsing, qui domine le meta. Mais moi, j'ai fait un autre choix, en visant à contrer **Three Not So Little Pigs** : pour moi, les Pigs étaient plus pénibles que Van Helsing et au final, je dois dire, ça a bien marché.

Le Coach n'était pas le seul à s'en méfier : aux finales, **Three Not So Little Pigs était dans les quatre line-ups**, Van Helsing dans trois. Les douze listes des finalistes sont sur notre [page de la Crimson Cup](/fr/analytics/crimson-cup#finals).

## Les trois listes du Coach {#listes}

Ce sont les listes jouées le 25 octobre. Le [patch du 4 novembre](/fr/news/balance-patch-1104-cyber-queen) a ensuite modifié quatre de leurs cartes : Obliterate et Baby Bear coûtent 1 de plus, Guy of Gisborne a 1 de Puissance en moins et Searing Light coûte 1 de moins.

{{decklists}}

## La finale contre SouL {#finale}

> « Je n'aurais jamais pensé gagner un seul matchup avec Van Helsing, et pourtant, à la première partie, ce Van Helsing est passé. »

**Davdas :** En finale, tu as affronté un autre Italien, SouL, qui nous a raconté [son expérience](/fr/news/soul-crimson-cup-interview) ici, sur OriginsMeta : il a dit beaucoup de bien de vos matchs, de parties totalement détendues, parce que quand tu joues contre un ami que tu connais, même si le prix est important, tu respectes aussi l'âme de l'autre. Vous avez même échangé quelques gentillesses pendant l'affrontement, mais ça restait une finale. Comment ça s'est passé du point de vue du Coach ?

**CoachCrono :** De mon point de vue, la finale a été terrible, parce que j'y arrivais en sachant qu'on s'était déjà affrontés pendant les playoffs, la veille : il m'avait mis un 2-0 sec, je n'ai pratiquement pas joué, **il m'a envoyé dans le lower bracket sans possibilité de répondre**. Donc je savais que j'avais la moins bonne line-up contre lui : il avait apporté une line-up très, très intelligente et j'étais nettement désavantagé.

Mais en finale, j'ai pu profiter de l'aide des lieux pour **voler la première partie, le matchup avec Van Helsing**, et la gagner justement avec le deck qu'il voulait battre à tout prix. Une fois ça fait, tout a été un peu plus facile. Je n'aurais jamais pensé gagner un seul matchup avec Van Helsing, et pourtant, à la première partie, ce Van Helsing est passé.

[![Van Helsing, le deck avec lequel le Coach a volé la première partie de la finale](/cards/cover/van-helsing.webp)](/fr/cards/van-helsing)

Le 2-0 des playoffs se trouve dans le [tableau](/fr/analytics/crimson-cup/playoffs) : de là, le Coach est passé dans le tableau des perdants et il est remonté jusqu'à la grande finale. La finale vue par SouL est dans [son interview](/fr/news/soul-crimson-cup-interview#finale) : après cette première partie, la série est allée jusqu'à 2-2 et s'est décidée à la dernière partie.

## Le Dracula 1/1 {#dracula}

**Davdas :** Tu as gagné un Dracula spécial, une carte qu'on ne voit pas beaucoup dans le meta en ce moment mais qui a une histoire incroyable : c'est la première 1 sur 1 de ce jeu, avec une version entièrement dorée. La gagner doit être quelque chose de spécial, j'imagine que ça l'est aussi pour toi. Qu'est-ce que ça t'a fait, en joueur compétitif désormais aguerri, de gagner plus qu'un objet, plus qu'une carte, plus qu'une valeur : le symbole d'un nouveau jeu, avant même sa vraie sortie ?

**CoachCrono :** Ça a été sans aucun doute un grand honneur et un grand plaisir de gagner, et de le faire avec la communauté : **c'était le plus important, la présence de ma communauté**. Mais il faut aussi dire que gagner, c'est toujours agréable, et s'il y a un prix, c'est encore mieux.

[![Le visuel officiel de Koin Games pour CoachCrono, vainqueur de la Crimson Cup : la carte promo Dracula 1/1, deux cases de boîtes de boosters et 1 500 dollars](/media/news-crimson-cup-winner.webp)](/fr/news/crimson-cup-coachcrono-wins)

## Obliterate et le meta {#meta}

> « Je ne changerais absolument rien au meta : il faudrait ensuite le retoucher dès que le counter sortirait, et on créerait une boucle infinie. »

**Davdas :** Ici aussi, sur OriginsMeta, on a vu énormément d'analyses nous parler de cartes plus jouées que d'autres et de combos beaucoup plus utilisés. L'état actuel du jeu parle d'un set, disons, boiteux, à mi-chemin de sa croissance : les cartes qui compléteront le set initial doivent encore arriver. Y a-t-il des situations ou des cartes que tu changerais ? Qu'est-ce qui rend le meta d'Origins un peu oppressant ? Comment le changerais-tu ?

**CoachCrono :** Il y a sûrement des cartes qui surperforment. Je pense à **Obliterate** : c'est un peu une carte qu'on devrait jouer dans les decks control combo, et à la place on l'utilise simplement dans les decks aggro et midrange, parce qu'elle est trop forte et qu'elle n'a pas de counter.

Mais je crois que ça va s'arranger et évoluer naturellement quand le reste du set sortira. Aujourd'hui, je ne le vois absolument pas comme un problème : je crois simplement qu'il faut attendre et laisser du temps. Donc non, **je ne changerais absolument rien au meta**, parce qu'il faudrait ensuite le retoucher dès que le counter sortirait, et on créerait une boucle infinie.

[![Les cartes les plus présentes dans les 12 listes des quatre finalistes, sur la page de la Crimson Cup d'OriginsMeta : Obliterate est dans 6](/media/news-coachcrono-obliterate-fr.webp)](/fr/analytics/crimson-cup#finals)

Aux finales, Obliterate est dans **6 des 12 listes**, comme Golden Egg, Mind Palace et Tin Woodman, et seul Baby Bear fait mieux (7) : on la trouve dans les quatre Three Not So Little Pigs, dans le Legion of the Dead du Coach et dans le Merlin de SouL. Les chiffres de toutes les cartes sont sur notre [page de la Crimson Cup](/fr/analytics/crimson-cup#finals) ; les statistiques du ladder, tirées des parties enregistrées avec OriginsMeta Tracker, sont dans [Analytics](/fr/analytics).

Koin a vu les choses autrement : avec le [patch du 4 novembre](/fr/news/balance-patch-1104-cyber-queen), sorti le jour même de cette interview, enregistrée avant, Obliterate coûte désormais 10 au lieu de 9.

## L'avenir d'Origins {#avenir}

> « S'ils ne cèdent pas aux compromis qu'on va leur proposer et qu'ils gardent le jeu compétitif, ils peuvent facilement réussir. »

**Davdas :** C'est intéressant, parce que ça nous amène à ce que le Coach pense d'Origins aujourd'hui. Origins a lancé son Kickstarter il y a quelques jours, énormément de gens commencent à s'intéresser au jeu et nous avons déjà des communautés actives : les chiffres de nos streamers, de notre site et des tournois nous disent qu'il grandit, qu'il est en pleine expansion. Comment vois-tu l'avenir proche d'Origins, en route vers le lancement officiel ? Et que penses-tu qu'il puisse se passer à partir de là ?

**CoachCrono :** Je crois qu'Origins a un grand avenir devant lui, avec sûrement de grandes inconnues. Mais il faut dire que jusqu'ici, tout ce qu'ils devaient faire pour rendre le jeu amusant et accessible à toujours plus de monde, ils l'ont fait, à commencer évidemment par le free-to-play, leur marque de fabrique : **n'importe qui peut jouer gratuitement et faire de la compétition gratuitement**, et revivre un peu ce rêve américain que moi, en réalité, j'ai vécu en gagnant le premier tournoi.

[![Le visuel « Zero pay to win » de Koin Games : chaque joueur reçoit toutes les cartes en gagnant des parties, sans dépenser](/media/ls-zero-pay-to-win.webp)](/fr/kickstarter)

Je crois que c'est la bonne voie. **S'ils ne cèdent pas aux compromis** que les grandes entreprises vont sûrement leur proposer et qu'ils gardent le jeu compétitif, ils peuvent facilement réussir. Ils doivent juste continuer à faire ce qu'ils font, avec beaucoup de constance, et améliorer les aspects qui, logiquement, manquent encore, comme l'expérience d'organisation pendant les tournois.

Le Kickstarter est celui de l'Alpha Edition : récompenses, probabilités et dates sont sur notre [page du Kickstarter](/fr/kickstarter).

## Pourquoi y jouer, en débutant ou en expert {#debutants}

**Davdas :** Pourquoi conseillerais-tu Origins à quelqu'un qui débute dans les jeux de cartes ? Et pourquoi, au contraire, à un joueur expérimenté qui connaît déjà le genre ?

**CoachCrono :** À quelqu'un qui n'a pas l'expérience de ces jeux, je le conseillerais absolument, pour deux raisons principales. La première, c'est l'absence, entre guillemets, d'un système de combat : **les cartes combattent toutes seules**, donc tu n'as pas à penser dès le départ aux échanges et aux chaînes, comme dans Magic ou dans Yu-Gi-Oh!, et ça rend l'accès plus facile. La deuxième, c'est qu'il est **free-to-play** : tu n'as pas besoin d'investir de l'argent pour entrer dans le monde des jeux de cartes, comme ce serait le cas avec un jeu de cartes physique.

Aux joueurs plus expérimentés, je le conseille quand même, en réalité pour la raison inverse : comme c'est un jeu facilement accessible, il y a beaucoup de gens qui débutent, et pour un joueur professionnel, ça se traduit, en ce moment, par **plus de prix, et plus faciles à décrocher**.

## Les contes de fées comme habillage {#contes}

**Davdas :** Tu trouves qu'Origins a aussi choisi le bon habillage pour se raconter ? Un lore basé sur les contes de fées rend déjà fous beaucoup de joueurs, mais en fait tiquer d'autres : peut-il conquérir le cœur des amateurs de jeux de cartes ?

**CoachCrono :** À mon avis, oui. Il suffit d'entrer dans le jeu et de voir Winnie-the-Pooh, La Belle et la Bête et d'autres grandes marques réadaptées dans un style très particulier, complètement transformées : **Winnie-the-Pooh passe de petit ourson sans défense à bodybuilder de 200 kilos**. Ça rend tout très amusant, mais en même temps très familier, parce que c'est quand même Winnie-the-Pooh, le petit ourson que tu connaissais enfant. Donc oui, je crois que leur choix marketing a été vraiment judicieux : **coût minimum, résultat maximum**.

[![Winnie-the-Pooh dans sa version Origins TCG : l'ourson de l'enfance devenu un colosse](/cards/cover/winnie-the-pooh.webp)](/fr/cards/winnie-the-pooh)

## OriginsMeta selon le Coach {#originsmeta}

**Davdas :** Tu connais le projet OriginsMeta depuis sa naissance, parce qu'on en a toujours parlé : je t'y ai associé avant même qu'on se lance publiquement, et tu as toujours été un allié précieux pour faire grandir notre produit. Nous sommes en expansion constante, nous créons de nouveaux outils et de nouvelles pages à visiter, et les gens nous remercient énormément pour les statistiques, les données et bien plus encore ; nous, nous ne finirons jamais de les remercier de nous choisir chaque jour. Que pouvons-nous faire de plus pour nous améliorer ? Pour que la communauté d'Origins soit toujours plus heureuse de visiter OriginsMeta ?

**CoachCrono :** Je crois qu'OriginsMeta fait un travail énorme, surtout sur l'accessibilité, et je continuerais dans cette voie : **être du côté des gens**, comme vous le faites déjà, et rendre OriginsMeta le plus simple et le plus intuitif possible. Il faut dire que sur ce plan, un travail incroyable a déjà été fait, mais comme tout dans la vie, on peut toujours faire mieux. Il reste peut-être un petit travail à faire sur le tracker, mais je crois que le plus gros a été fait, donc plus que des conseils, je ne peux que vous faire plein de compliments. **Je sais avec quelle passion et quel dévouement vous travaillez**, toujours à l'écoute des joueurs, et ça fait la différence.

Le tracker, c'est [OriginsMeta Tracker](/fr/tracker), l'application pour Windows qui enregistre toute seule les parties et alimente les statistiques d'[Analytics](/fr/analytics).

**Davdas :** Tu es un ami trop gentil : nous allons continuer à faire de notre mieux. J'invite tout le monde à suivre le Coach sur [toutes ses chaînes](/fr/u/coachcrono) : il est souvent en direct, et il le fait avec Origins, pour nous raconter toujours plus ce jeu magnifique. Coach, je t'embrasse et je te remercie.

**CoachCrono :** Moi aussi. On vous aime, les gars.

## Hors antenne {#hors-antenne}

Micros coupés, le Coach nous a offert une anecdote, « si tu veux en faire un mème » :

**CoachCrono :** Il y a environ deux mois, peut-être deux mois et demi, voire trois, quand la première démo d'Origins est sortie, Senit m'a dit : « Regarde, il y a ce nouveau TCG, je pense qu'il est très prometteur. » Je lui ai répondu : « Arrête de me conseiller des petits jeux pourris. » Je l'ai réessayé deux mois plus tard, quand j'étais moins frustré par The Bazaar, et ça a tout de suite été le coup de foudre pour Origins. Avec le recul, c'est drôle que le plus grand représentant d'Origins en ce moment soit justement celui qui lui avait dit : « Ne me conseille pas ce petit jeu pourri. »`,
    faq: [
      { q: "Où trouver les listes de CoachCrono de la Crimson Cup avec les codes du jeu ?", a: "Dans cet article et dans son deck de tournoi sur OriginsMeta : Three Not So Little Pigs, Van Helsing et Legion of the Dead, les listes Conquest publiées par Koin Games le jour des finales, avec les codes du jeu à copier." },
      { q: "Quel deck de sa line-up a le mieux rendu ?", a: "Legion of the Dead : la liste qu'il aimait le moins, mais forte dans le meta et, des trois, celle qui a le mieux performé. La line-up visait à contrer Three Not So Little Pigs plus que Van Helsing." },
      { q: "Que pense CoachCrono d'Obliterate ?", a: "Qu'elle surperforme : elle est pensée pour les decks control combo, mais on la joue dans les decks aggro et midrange parce qu'elle est trop forte et qu'elle n'a pas de counter. Pourtant, il n'y toucherait pas : selon lui, ça s'arrangera quand le reste du set sortira. Koin l'a tout de même fait passer de 9 à 10 mana avec le patch du 4 novembre." },
    ],
  },
  "balance-patch-1104-cyber-queen": {
    title: "Notes de patch d'Origins TCG du 4 novembre : dix cartes rééquilibrées, Cyber Queen est le boss n° 11",
    metaTitle: "Patch 4/11 : Obliterate à 10, ours plus chers",
    description:
      "Notes de patch d'Origins TCG du 4 novembre : Obliterate passe à 10 mana, les trois ours coûtent 1 de plus, Dorothy devient 3/3. Cyber Queen est le boss n° 11.",
    summary:
      "Le premier patch d'équilibrage de l'Accès anticipé d'Origins TCG arrive aujourd'hui, 4 novembre, vers 14 h UTC, sans mise à jour du client. Dix cartes changent : Obliterate passe à 10 mana, Baby Bear, Mama Bear et Papa Bear coûtent 1 de plus, Dorothy devient 3/3, Genie et Searing Light coûtent moins. Avec lui arrive le boss n° 11, Cyber Queen, aux commandes du deck Relentless avec Dr. Frank.",
    highlights: [
      { label: "Arrive aujourd'hui vers 14 h UTC", text: "sans mise à jour du client", anchor: "quand" },
      { label: "Boss n° 11 : Cyber Queen", text: "elle pilote le deck Relentless, avec Dr. Frank comme Légendaire", anchor: "cyber-queen" },
      { label: "Dix cartes changent", text: "cinq nerfs et cinq buffs, seulement coût et statistiques", anchor: "changements" },
      { label: "Les trois ours coûtent 1 de plus", text: "Baby Bear était la carte la plus jouée de la Crimson Cup", anchor: "ours" },
      { label: "Obliterate passe à 10 mana", anchor: "obliterate" },
      { label: "Dorothy devient 3/3", text: "toujours à 4 mana", anchor: "dorothy" },
    ],
    body: `## Quand il arrive {#quand}

Koin Games a publié les notes de patch sur le Discord officiel le 4 novembre à 9 h 08 UTC : la mise à jour « devrait arriver » environ cinq heures plus tard, donc vers 14 h UTC, et ne demande pas de mettre à jour le client. C'est le premier patch d'équilibrage de l'Accès anticipé, celui que Koin avait promis pour le jour de Dr. Frank ([notre actu du 2 novembre](/fr/news/balance-patch-dr-frank-roadmap-ama)).

Les cartes et le deck builder d'OriginsMeta affichent déjà les nouvelles valeurs.

## Boss n° 11 : Cyber Queen et le deck Relentless {#cyber-queen}

Le nouveau boss est Cyber Queen, qui pilote le deck Relentless. Sa Légendaire est Dr. Frank, et son plan de jeu consiste à ramener des personnages depuis le cimetière : un nouvel archétype, avec une poignée de nouvelles cartes à essayer. Nous les avons présentées une par une dans [les huit nouvelles cartes de Dr. Frank](/fr/news/dr-frank-boss-new-cards).

Une correction : jusqu'à aujourd'hui, nous appelions Dr. Frank le nouveau boss. Les notes de patch précisent que le boss est Cyber Queen et que Dr. Frank est la Légendaire de son deck.

## Tous les changements {#changements}

Format : mana · Puissance/Santé pour les personnages, mana seulement pour les sorts.

| Carte | Avant | Après | Ce qui change |
| --- | --- | --- | --- |
| Baby Bear | 2 · 1/1 | 3 · 1/1 | coûte 1 de plus |
| Mama Bear | 6 · 6/6 | 7 · 6/6 | coûte 1 de plus |
| Papa Bear | 4 · 4/4 | 5 · 4/4 | coûte 1 de plus |
| Obliterate | 9 | 10 | coûte 1 de plus |
| Guy of Gisborne | 6 · 4/4 | 6 · 3/4 | -1 Puissance |
| Dorothy | 4 · 1/1 | 4 · 3/3 | +2 Puissance, +2 Santé |
| Banshee | 2 · 1/1 | 2 · 2/1 | +1 Puissance |
| Esmeralda | 2 · 2/2 | 2 · 2/3 | +1 Santé |
| Genie | 6 · 4/4 | 5 · 4/4 | coûte 1 de moins |
| Searing Light | 4 | 3 | coûte 1 de moins |

Cinq nerfs et cinq buffs. Aucune carte ne change de texte ni de capacités : seulement le coût et les statistiques. L'équipe explique que ces changements arrivent après « beaucoup de discussions passionnées » autour de ces cartes.

## Les trois ours coûtent tous plus cher {#ours}

Baby Bear, Mama Bear et Papa Bear coûtent chacun 1 mana de plus. Les trois punissent l'ennemi qui endommage votre barrière là où ils se trouvent : Baby Bear lui inflige 1 dégât, Papa Bear 3, Mama Bear le détruit.

Baby Bear était la carte la plus jouée lors des quatre qualifications de la Crimson Cup : dans les tableaux officiels de Koin, elle figurait dans 46 % à 50 % des decks. À 3 mana, elle cesse d'être un choix presque automatique.

## Obliterate passe à 10 mana {#obliterate}

Obliterate, le sort le plus cher du jeu, coûte désormais 10. Lors des qualifications de la Crimson Cup, il figurait dans 21 % à 24 % des decks. L'équipe plaisante : après tous les likes sur le post X qui réclamait un nerf, elle a failli fixer ses dégâts à -12, mais le moteur du jeu ne gère pas les dégâts négatifs.

## Dorothy devient 3/3 {#dorothy}

Dorothy, une Légendaire, reste à 4 mana mais passe de 1/1 à 3/3 : elle ne meurt plus sur un seul point de dégât. Banshee gagne 1 Puissance, Esmeralda 1 Santé, tandis que Genie (5) et Searing Light (3) coûtent 1 de moins. Guy of Gisborne est la seule carte qui perd des statistiques sans changer de coût : 3/4 au lieu de 4/4.

## Et maintenant {#maintenant}

Si vos decks jouent Obliterate, les ours ou Guy of Gisborne, revérifiez votre courbe de mana : [MetaShifting](/fr/metashifting) montre chaque changement patch par patch, et dans [Theory craft](/fr/theory-craft) vous pouvez refaire une liste avec les nouveaux coûts tout de suite. Koin demande votre avis après quelques parties : trop, pas assez ou, comme dirait Boucle d'or, juste ce qu'il faut.`,
  },
  "dr-frank-boss-new-cards": {
    title: "Dr. Frank arrive dans Origins TCG le 4 novembre : la Légendaire du nouveau boss et huit nouvelles cartes",
    metaTitle: "Dr. Frank dans Origins TCG : Légendaire et 8 cartes",
    description:
      "Dr. Frank, Légendaire du deck Relentless du boss Cyber Queen, arrive dans Origins TCG le 4 novembre avec un patch et huit nouvelles cartes : les voici.",
    summary:
      "Dr. Frank, la Légendaire du deck de Cyber Queen, le nouveau boss d'Origins TCG, arrive le mercredi 4 novembre 2026, une semaine plus tôt que prévu parce que les joueurs ont atteint les 500 évaluations sur Steam. Il apporte huit nouvelles cartes, que Koin Games a fait révéler par ses créateurs : Dr. Frank lui-même est une Légendaire, et six cartes sur huit sont Mauvaises. Un patch d'équilibrage arrive le même jour.",
    highlights: [
      { label: "Mercredi 4 novembre", text: "Dr. Frank arrive avec de nouvelles cartes, dans le deck du boss Cyber Queen", anchor: "arrivee" },
      { label: "Une semaine plus tôt", text: "les joueurs ont atteint les 500 évaluations Steam demandées par Koin", anchor: "evaluations" },
      { label: "Huit nouvelles cartes", text: "une Légendaire, un sort et six personnages ; six cartes sont Mauvaises", anchor: "cartes" },
      { label: "Le cimetière revient", text: "Dr. Frank et It's Alive invoquent des personnages de votre cimetière", anchor: "cimetiere" },
      { label: "Un nouveau mot-clé", text: "Red Knight apporte Ongoing, qu'aucune carte du jeu n'a aujourd'hui", anchor: "red-knight" },
      { label: "Patch d'équilibrage", text: "le Studio Head de Koin annonce qu'il arrive avec Dr. Frank", anchor: "equilibrage" },
      { label: "Construisez dès maintenant", text: "les huit cartes sont dans le jeu et dans notre deck builder", anchor: "theory-craft" },
    ],
    body: `**Mise à jour du 5 novembre :** les huit cartes sont dans le jeu depuis le [patch du 4 novembre](/fr/news/balance-patch-1104-cyber-queen), et sur OriginsMeta ce sont désormais des cartes du jeu : elles sont dans la [base de données des cartes](/fr/cards) et dans le [deck builder](/fr/deck-builder), et non plus dans le [Theorycraft](/fr/theory-craft). Les decks theorycraft construits avec elles, sans aucune autre carte hors du jeu, sont passés parmi les [decks individuels](/fr/decks). Nous avons aligné quatre textes anglais sur les cartes officielles (It's Alive, Franken Bride, Necromancer et Red Knight) ; nous n'avons pas encore lu les huit cartes dans le jeu, et leurs fiches le disent.

## Dr. Frank arrive le mercredi 4 novembre {#arrivee}

« Le prochain boss, Dr. Frank, arrive dans Origins la semaine prochaine, avec un deck rempli de nouvelles cartes. » Koin Games l'a annoncé sur Steam le 31 octobre 2026, jour d'Halloween, dans un post intitulé « Happy Halloween, Dr. Frank is coming » : la date est le **mercredi 4 novembre**. Jusqu'aux notes de patch, nous écrivions que Dr. Frank est le boss de la mission 12, la prochaine des missions contre l'IA du jeu : les notes de patch du 4 novembre précisent que le boss est Cyber Queen, le boss n° 11, et que Dr. Frank est la Légendaire de son deck Relentless ([les notes de patch](/fr/news/balance-patch-1104-cyber-queen#cyber-queen)). Au moment où nous publions cet article, Koin n'a pas encore dit à quelle heure arrive la mise à jour.

## Une semaine plus tôt, grâce aux évaluations {#evaluations}

Dr. Frank devait arriver une semaine plus tard. Le 29 octobre, sur le Discord officiel, apix, de Koin, a fait une proposition aux joueurs : la veille, environ 10 000 personnes avaient joué, mais seulement 200 avaient laissé une évaluation sur Steam ; avec 500 évaluations avant la fin de la semaine, la mission 12 sortirait la semaine suivante, « plus tôt que prévu ». L'objectif a été atteint en moins de deux jours. Le 31 octobre, Mawr, Studio Head de Koin, a écrit : « Vous l'avez fait ! 500 évaluations ! Le boss arrive avec une semaine d'avance. » Le visuel du post Steam dit la même chose : « Comme vous avez atteint l'objectif, Dr. Frank arrive avec une semaine entière d'avance. »

## Les huit nouvelles cartes {#cartes}

Le 2 novembre, Koin a donné à ses créateurs un accès anticipé aux « huit nouvelles cartes d'Origins », avec les images officielles pour les révéler : ce sont les cartes des images ci-dessous. Six cartes sur huit sont Mauvaises. Les huit étaient déjà dans notre base de données, parmi les cartes retirées du jeu, avec le même coût et les mêmes statistiques.

| Carte | Coût | Stats | Type et mots-clés |
|---|---|---|---|
| [Dr. Frank](/fr/cards/dr-frank) | 6 | 2/2 | Légendaire, Evil |
| [It's Alive](/fr/cards/its-alive) | 3 | – | Sort |
| [Frank's Monster](/fr/cards/franks-monster) | 6 | 5/4 | Evil, Renaissance |
| [Franken Bride](/fr/cards/franken-bride) | 5 | 4/4 | Evil, Renaissance |
| [Morgan le Fay](/fr/cards/morgan-le-fay) | 2 | 1/3 | Evil, À la révélation |
| [Doppelganger](/fr/cards/doppelganger) | 4 | 2/2 | Evil |
| [Necromancer](/fr/cards/necromancer) | 4 | 2/2 | Evil, À la révélation |
| [Red Knight](/fr/cards/red-knight) | 2 | 4/1 | Piétinement, Ongoing |

Les images sont les cartes en anglais de Koin ; les textes en français ci-dessous sont notre traduction, avec le glossaire du jeu, et nous les comparerons avec les textes du jeu dès que nous y aurons lu les cartes.

### Dr. Frank et It's Alive : le cimetière revient en jeu {#cimetiere}

![Les cartes officielles de Dr. Frank et It's Alive, de Koin Games : Dr. Frank, Légendaire, 6 mana, 2/2 ; It's Alive, un sort à 3 mana](/media/news-dr-frank-graveyard.webp)

Dr. Frank est une Légendaire : « Avant le combat, invoquez un personnage aléatoire de votre cimetière sur une case aléatoire. » It's Alive est un sort à 3 mana qui fait la même chose une fois : « Invoquez un personnage aléatoire de votre cimetière sur une case aléatoire. » Koin n'a pas dit si It's Alive est la carte que Dr. Frank vous met en main en début de partie : ZulsoiD la présente ainsi dans sa vidéo, Robip le juge probable.

### Frank's Monster et Franken Bride : Renaissance {#renaissance}

![Les cartes officielles de Frank's Monster et Franken Bride, de Koin Games, Mauvaises et avec Renaissance](/media/news-dr-frank-rebirth.webp)

Les deux ont **Renaissance**, le mot-clé de Mummy et de Phuong Hoang, et les deux font quelque chose en revenant. Frank's Monster, 6 mana pour un 5/4 : « Quand j'entre en jeu depuis le cimetière, je double ma ⚔️. » Franken Bride, 5 mana pour un 4/4 : « Quand j'entre en jeu depuis le cimetière, soignez 4 dégâts de votre barrière ici. » Dans les vidéos des créateurs, le Monster revient en 10/1 et la Bride en 4/1.

### Morgan le Fay, Doppelganger et Necromancer : la défausse {#defausse}

![Les cartes officielles de Morgan le Fay, Doppelganger et Necromancer, de Koin Games : trois personnages Mauvais pour les decks de défausse](/media/news-dr-frank-discard.webp)

Trois cartes pour les decks de défausse, ceux construits autour de Dracula, Koschei et Aladdin.

- [Morgan le Fay](/fr/cards/morgan-le-fay), 2 mana pour un 1/3 : « À la révélation : Défaussez la carte la plus à droite de votre main. Ajoutez un sort aléatoire à votre main et réduisez son coût de 2. »
- [Doppelganger](/fr/cards/doppelganger), 4 mana pour un 2/2 : « Quand vous défaussez un personnage, je me transforme en une copie de ce personnage. »
- [Necromancer](/fr/cards/necromancer), 4 mana pour un 2/2 : « À la révélation : Défaussez une carte aléatoire pour ajouter 2 Zombies [2⚔️/2❤️] à votre main. Si vous avez défaussé une carte Mauvaise, invoquez ces Zombies à la place. »

### Red Knight apporte Ongoing {#red-knight}

![La carte officielle de Red Knight, de Koin Games : 2 mana, 4/1, Piétinement et Ongoing](/media/news-dr-frank-red-knight.webp)

[Red Knight](/fr/cards/red-knight), 2 mana pour un 4/1 : « Piétinement. Ongoing : Le personnage en face de moi a Piétinement. » **Ongoing** désigne une capacité toujours active tant que la carte est en jeu, et aucune carte du jeu ne l'a aujourd'hui : tant que Red Knight est sur le plateau, le personnage en face de lui a lui aussi Piétinement.

## Un patch d'équilibrage le même jour {#equilibrage}

« Le patch d'équilibrage arrive demain, avec Dr. Frank » : Mawr l'a écrit sur le Discord le 3 novembre. Les notes de patch sont sorties le 4 novembre : dix cartes changent, d'Obliterate aux trois ours, et elles sont toutes dans [notre article sur les notes de patch](/fr/news/balance-patch-1104-cyber-queen) ; [MetaShifting](/fr/metashifting) les montre carte par carte, et les statistiques d'OriginsMeta sont déjà à jour. Les autres dates de la semaine, de l'AMA sur la feuille de route du vendredi 6 novembre à la fin de la saison classée 1, sont dans [notre article du 2 novembre](/fr/news/balance-patch-dr-frank-roadmap-ama).

## Ce qu'en disent les créateurs {#createurs}

Dans sa [vidéo du 3 novembre](https://www.youtube.com/watch?v=tU9muG1MZts), ZulsoiD passe en revue les huit cartes. Ses premières impressions, qui sont des opinions et pas des données :

- Dr. Frank et It's Alive sont rentables pour les decks midrange et contrôle : ramener un personnage à 4 mana ou plus avec un sort à 3 est déjà un gain. Un personnage invoqué ainsi ne déclenche pas sa capacité À la révélation : Boogeyman et Asanbosam reviennent donc sans leur inconvénient.
- Frank's Monster est « en ce moment la carte avec Renaissance la plus forte » : un 5/4 qui bloque deux fois.
- Franken Bride peut prendre la place de Bridge Troll dans les decks qui veulent ralentir les dégâts.
- Morgan le Fay vaut plus pour la défausse que pour le sort, même si un Obliterate à 7 ou un Rain of Arrows à 3 sont les bienvenus. Jouez Ugly Duckling, puis Morgan le Fay en défaussant Aladdin : Aladdin arrive sur le plateau et Ugly Duckling se transforme.
- Doppelganger veut des personnages à 4 mana ou plus, surtout Dracula et Koschei.
- Necromancer le convainc moins : les decks de défausse d'aujourd'hui jouent peu de cartes Mauvaises (King Shahryar, Dracula, Koschei), et pour un mana de plus Three Musketeers donne un plateau semblable, avec Première frappe.
- Red Knight est une carte pour les decks aggro qui grandit avec chaque buff, par exemple avec Glinda, mais elle peut souffrir face à Baby Bear, Bagheera et Musketeer, très jouées en ce moment.

Robip a lui aussi présenté les huit cartes, [en italien](https://www.youtube.com/watch?v=L5CfgUtIYA4).

## Essayez-les dès maintenant sur OriginsMeta {#theory-craft}

Depuis la sortie de la mise à jour, les huit cartes sont aussi des cartes du jeu sur OriginsMeta : elles sont dans la [base de données des cartes](/fr/cards) et dans le [deck builder](/fr/deck-builder), et un deck que vous publiez avec elles rejoint les [decks individuels](/fr/decks), avec son code du jeu. Les decks theorycraft construits avec elles avant la mise à jour y sont passés d'eux-mêmes. Nous n'avons pas encore lu les huit cartes dans le jeu : tant que ce n'est pas fait, leurs fiches le disent, et leurs textes en français sont notre traduction, avec le glossaire du jeu.

## Ce que nous ne savons pas encore {#a-savoir}

- Comment se débloquent Dr. Frank et ses cartes, et si on peut les utiliser en classé dès le premier jour.
- Si It's Alive est la carte que Dr. Frank vous donne en début de partie.

Sources : le post Steam « Happy Halloween, Dr. Frank is coming » (31 octobre 2026) et son visuel ; les messages d'apix (29 octobre) et de Mawr (31 octobre et 3 novembre) sur le Discord officiel d'Origins TCG ; les images des cartes que Koin Games a données à ses créateurs pour les révéler (2 novembre) ; la vidéo de ZulsoiD (3 novembre). Les citations sont traduites par nos soins. Illustrations : Don Flores (Dr. Frank, It's Alive, Frank's Monster, Necromancer), Alina Kapustina (Franken Bride), Lucas Machado (Doppelganger, Red Knight), Koin Team (Morgan le Fay).`,
    faq: [
      { q: "Quand Dr. Frank arrive-t-il dans Origins TCG ?", a: "Le mercredi 4 novembre 2026, une semaine plus tôt que prévu parce que les joueurs ont atteint les 500 évaluations sur Steam. La mise à jour est arrivée ce jour-là, avec le patch d'équilibrage." },
      { q: "Quelles sont les nouvelles cartes de Dr. Frank ?", a: "Huit : Dr. Frank (Légendaire, 6 mana, 2/2), It's Alive (sort, 3), Frank's Monster (6, 5/4), Franken Bride (5, 4/4), Morgan le Fay (2, 1/3), Doppelganger (4, 2/2), Necromancer (4, 2/2) et Red Knight (2, 4/1)." },
      { q: "Y a-t-il un patch d'équilibrage avec Dr. Frank ?", a: "Oui : il est sorti avec Dr. Frank le 4 novembre et change dix cartes, d'Obliterate (10 mana) aux trois ours ; elles sont toutes dans notre article sur les notes de patch." },
      { q: "Puis-je déjà construire un deck avec les nouvelles cartes ?", a: "Oui : depuis le patch du 4 novembre, les huit cartes sont dans le jeu, et sur OriginsMeta elles sont dans le deck builder ; les decks que vous publiez avec elles rejoignent les decks individuels." },
    ],
  },
  "balance-patch-dr-frank-roadmap-ama": {
    title: "Origins TCG : patch d'équilibrage et Dr. Frank mercredi, AMA sur la feuille de route vendredi",
    metaTitle: "Origins TCG : patch mercredi, AMA feuille de route vendredi",
    description:
      "Origins TCG : le premier patch d'équilibrage de l'Accès anticipé et le nouveau boss arrivent mercredi 4 novembre, l'AMA sur la feuille de route vendredi 6.",
    summary:
      "Origins TCG a deux dates cette semaine. Le mercredi 4 novembre arrive le premier patch d'équilibrage de l'Accès anticipé, avec un nouveau boss, Cyber Queen, au deck rempli de nouvelles cartes avec Dr. Frank comme Légendaire ; le vendredi 6 novembre à 22 h (heure de Paris), Koin Games organise un AMA sur la feuille de route sur le Discord officiel. Les notes de patch sont sorties le 4 novembre.",
    highlights: [
      { label: "Patch d'équilibrage mercredi", text: "le 4 novembre, le premier de l'Accès anticipé ; notes publiées le jour même", anchor: "patch-equilibrage" },
      { label: "Dr. Frank arrive", text: "la Légendaire du deck du nouveau boss, Cyber Queen, avec une semaine d'avance", anchor: "dr-frank" },
      { label: "AMA sur la feuille de route vendredi", text: "le 6 novembre à 22 h (heure de Paris) sur le Discord officiel", anchor: "ama-feuille-de-route" },
      { label: "Saison classée 1", text: "se termine la semaine du 7 décembre", anchor: "classee" },
      { label: "En préparation", text: "animations plus rapides, plus de tournois, le Collector Pass dans le jeu", anchor: "en-preparation" },
    ],
    body: `**Mise à jour du 4 novembre :** les notes de patch sont sorties ([notre article](/fr/news/balance-patch-1104-cyber-queen)) : dix cartes changent, et le nouveau boss est Cyber Queen, le boss n° 11, qui pilote le deck Relentless avec Dr. Frank comme Légendaire. Plus bas, là où nous appelons Dr. Frank le nouveau boss, il faut lire : la Légendaire du deck du boss.

## Mercredi 4 novembre : le patch d'équilibrage {#patch-equilibrage}

Le premier patch d'équilibrage de l'Accès anticipé d'Origins TCG arrive le mercredi 4 novembre 2026. Le lundi 2 novembre, dans #the-courtyard sur le Discord officiel, le modérateur Senith a relayé un message de Mawr, Studio Head de Koin Games : « Je pense que vous serez contents des mises à jour d'équilibrage qui arrivent le mercredi 4 novembre. » Le soir même, apix, de l'équipe de Koin, a écrit sur X que « le premier vrai patch d'équilibrage est tout proche » ([sa publication](https://x.com/apixtwts/status/2117383252478456012)).

C'est le premier changement sur les cartes depuis le [patch 0.7](/fr/news/patch-0-7) du 29 septembre 2026 : la [mise à jour 0.8](/fr/news/origins-tcg-early-access-0-8), qui a ouvert l'Accès anticipé le 27 octobre, n'a touché aucune carte. Les notes de patch ne sont pas encore sorties, nous ne savons donc ni quelles cartes changent ni à quelle heure arrive la mise à jour. Dès leur publication, nous les présenterons avec l'avant et l'après de chaque carte, et la [base de données des cartes](/fr/cards), le [deck builder](/fr/deck-builder) et [MetaShifting](/fr/metashifting) afficheront les nouvelles valeurs.

## Le même jour : Dr. Frank et le nouveau boss {#dr-frank}

Mercredi arrive aussi le prochain boss, Dr. Frank. Koin l'a annoncé sur Steam le 31 octobre (« [Happy Halloween, Dr. Frank is coming](https://store.steampowered.com/news/app/4429430/view/1847920302242676) ») : le boss « aura un deck rempli de nouvelles cartes » et arrive avec une semaine d'avance sur le calendrier prévu. La raison figure dans le visuel de la publication et sur Discord : la communauté a atteint les 500 évaluations sur Steam, et cette nuit-là Koin a écrit dans #announcements que « le boss arrive une semaine plus tôt ». Le 2 novembre, apix l'a confirmé sur Discord : « nouveau boss mercredi ».

Les boss sont les adversaires des Missions, jouées contre l'IA. Notre base de données a déjà une Légendaire [Dr. Frank](/fr/cards/dr-frank), qui n'est plus dans le jeu : sa page affiche les dernières données connues, non vérifiées dans le jeu, et le boss pourrait ne pas y correspondre. Koin n'a pas dit si les nouvelles cartes de son deck entreront aussi dans la collection des joueurs.

## Vendredi 6 novembre : l'AMA sur la feuille de route {#ama-feuille-de-route}

Le vendredi 6 novembre à 22 h, heure de Paris (21 h UTC), Koin organise le « Super Secret Early Access Roadmap AMA », une session de questions-réponses sur la feuille de route de l'Accès anticipé. C'est un événement du Discord officiel, dans le salon #live-events, créé par apix. Tim Jooste, fondateur et PDG de Koin Games, l'avait placé en tête des prochaines nouveautés dans son message dans #announcements du 1er novembre, sans autres détails.

Dans le même message, il a annoncé deux autres choses, toujours sans date : un « Tell Your Local TCG Shop About Origins Day », une journée pour faire connaître Origins à votre boutique de cartes, avec des détails « bientôt », et un panorama de la scène compétitive, avec tournois, récompenses et formats. Le dernier AMA, le 2 octobre, avait donné les dates du mode classé et les premiers chiffres sur les nouvelles cartes ([notre article](/fr/news/building-origins-ama-design-balance)) ; les dates confirmées jusqu'ici sont dans notre [feuille de route](/fr/guides/roadmap-and-dates). Nous raconterons l'AMA après le direct.

## La saison classée 1 se termine la semaine du 7 décembre {#classee}

Une autre date est arrivée le 31 octobre dans #game-announcements : la première saison classée de l'Accès anticipé se termine début décembre, « la semaine du 7 décembre ». Koin explique qu'il ne peut pas encore clôturer une saison : la technologie nécessaire arrive avec la grosse mise à jour qui accompagnera la fin de la saison, le jour exact peut donc encore bouger. La date apparaîtra bientôt dans le jeu. Le fonctionnement de l'échelle et de Grandmaster est expliqué dans notre [guide du mode classé](/fr/guides/origins-tcg-ranked).

## Ce que Koin prépare d'autre {#en-preparation}

Dans sa publication du 2 novembre, apix a listé les mises à jour en cours : des animations plus rapides, plus de tournois, le patch d'équilibrage, de nouvelles cartes (« des cartes, des cartes, des cartes »), le Collector Pass dans le jeu, la prochaine saison classée et « beaucoup de finitions ». Il a aussi écrit qu'environ 60 à 70 % des cartes du premier set sont disponibles aujourd'hui. À part le patch, aucune de ces nouveautés n'a de date.

## Ce que nous ne savons pas encore {#inconnu}

- Quelles cartes le patch d'équilibrage modifie, et à quelle heure il arrive mercredi.
- Si les nouvelles cartes de Dr. Frank entreront dans la collection et dans le deck builder.
- De quoi parlera l'AMA sur la feuille de route, et s'il sera enregistré.
- Le dernier jour exact de la saison classée 1.

Sources : les messages dans #the-courtyard (2 novembre 2026, 18 h 11 UTC), #announcements (31 octobre, 1 h 41 UTC, et 1er novembre, 0 h 05 UTC) et #game-announcements (31 octobre, 22 h 56 UTC) sur le Discord officiel d'Origins TCG, l'événement « Super Secret Early Access Roadmap AMA » sur le même serveur, consulté le 3 novembre, la publication Steam du 31 octobre (16 h 41 UTC) et la publication d'apix sur X du 2 novembre. Les citations sont traduites par nos soins.`,
    faq: [
      { q: "Quand sort le prochain patch d'équilibrage d'Origins TCG ?", a: "Le mercredi 4 novembre 2026, comme l'a annoncé sur le Discord officiel Mawr, Studio Head de Koin. C'est le premier depuis le patch 0.7 du 29 septembre ; les notes ne sont pas encore sorties." },
      { q: "Quand a lieu l'AMA sur la feuille de route d'Origins TCG ?", a: "Le vendredi 6 novembre 2026 à 22 h, heure de Paris (21 h UTC), dans le salon #live-events du Discord officiel." },
      { q: "Qu'est-ce que Dr. Frank dans Origins TCG ?", a: "La Légendaire du deck de Cyber Queen, le nouveau boss des Missions : ils arrivent le 4 novembre avec un deck rempli de nouvelles cartes, une semaine plus tôt parce que le jeu a atteint 500 évaluations sur Steam." },
      { q: "Quand se termine la saison classée 1 ?", a: "La semaine du 7 décembre 2026, selon Koin ; le jour exact peut encore bouger." },
    ],
  },
  "soul-crimson-cup-interview": {
    title: "Discussion avec SouL, finaliste de la Crimson Cup : la line-up anti-Van Helsing et l'avenir d'Origins TCG",
    metaTitle: "Interview de SouL, finaliste de la Crimson Cup d'Origins TCG",
    description:
      "SouL, deuxième de la Crimson Cup d'Origins TCG, raconte sa line-up Pigs, Mulan et Merlin construite contre Van Helsing, avec ses trois listes à copier.",
    summary:
      "SouL a terminé deuxième de la Crimson Cup, arrêté seulement en grande finale par CoachCrono. Dans cette discussion, il raconte la line-up construite avec Nimer et Lord Von pour battre Van Helsing, pourquoi Merlin mérite selon lui un nerf et pourquoi Origins TCG a tout pour grandir. Ses trois listes sont devenues un deck de tournoi, avec les codes du jeu à copier.",
    body: `SouL est l'un des **trois Italiens arrivés aux finales** de la [Crimson Cup](/fr/analytics/crimson-cup), le plus grand tournoi d'Origins TCG à ce jour : il a traversé le tableau des gagnants sans défaite et ne s'est arrêté qu'en grande finale, contre [CoachCrono](/fr/news/crimson-cup-coachcrono-wins). Sur OriginsMeta, il a le rôle Pro : ses chaînes et ses decks sont sur [son profil](/fr/u/soulontwitch).

Nous nous connaissons depuis des années, depuis d'autres jeux compétitifs, et plus qu'une interview, c'est une discussion entre passionnés, enregistrée dans les jours qui ont suivi la finale, le jour où démarrait le [Kickstarter de l'Alpha Edition](/fr/kickstarter). Les questions sont de Luigi « [Davdas](/fr/authors/davdas) » Ragoni.

Les trois listes de SouL, celles que Koin Games a publiées le jour des finales, sont devenues un [deck de tournoi](/fr/decks/tournament/soul-crimson-cup-lineup) : **vous les trouverez plus bas, avec les codes du jeu à copier**.

![SouL, finaliste de la Crimson Cup et Pro sur OriginsMeta](/media/news-soul-photo.webp)

## Le tournoi, à chaud {#tournoi}

**Davdas :** Salut SouL, je suis vraiment ravi de te retrouver après toutes les fois où nos chemins se sont croisés dans le monde du gaming, et de t'avoir ici après un grand résultat : tu es arrivé jusqu'à la finale du premier tournoi d'un jeu tout neuf. Comment c'était ?

**SouL :** Salut Luigi ! C'était un peu un retour à ces vieux jeux où on s'est souvent croisés, parce que c'étaient aussi des jeux compétitifs numériques.

Aujourd'hui, je me suis un peu plus tourné vers les cartes physiques, mais **Origins m'a ramené à l'époque où on faisait de la compétition sur des titres en ligne**.

**Davdas :** On analysera tes listes et tes choix, et on parlera aussi un peu du jeu, parce qu'on est devant un rideau encore entrouvert : j'aimerais essayer de jeter un œil derrière et imaginer ce qu'il pourrait devenir, selon nous et selon toi. Mais d'abord, à chaud, quelques heures après la fin : comment était le tournoi ? L'événement, sa durée, les parties ?

**SouL :** Très bien, à mon avis, pour un premier tournoi organisé par une entreprise nouvelle dans le secteur, qui justement aujourd'hui, le jour où on enregistre, lance son vrai Kickstarter : on est aux débuts d'un jeu qui a beaucoup de succès avant même de sortir.

À part quelques petits problèmes techniques que tous les participants connaissent, un ralentissement du bot parce qu'il y avait énormément de monde et énormément de parties, c'était vraiment bien. Il y avait des noms très intéressants, des joueurs internationaux connus, des streamers Hearthstone du calibre de Thijs, et un bon noyau dur de joueurs de cartes italiens.

Et on peut le dire tout de suite : **nous, les Italiens, on a pris trois places sur quatre dans le top 4**. Ça, c'était extrêmement beau. Il y avait des gens que je connaissais, des gens que je trouvais forts, et avec le résultat que j'ai fait, je dirais que ça s'est très bien passé.

[![Le visuel officiel de la Crimson Cup par Koin Games : qualifications, playoffs, finales et une cagnotte de 10 000 dollars](/media/news-crimson-cup.webp)](/fr/analytics/crimson-cup)

## Origins TCG en Italie {#italiens}

**Davdas :** C'est un grand succès pour notre pays : ça soude le groupe et ça renforce l'idée d'Origins, qui commence justement maintenant à s'ouvrir aux marchés étrangers, vers les différents pays du monde. Qu'attends-tu du marché italien face à un jeu comme celui-ci ? Les Italiens peuvent-ils en faire un jeu de premier plan ?

**SouL :** À mon avis, oui. Paradoxalement, on a toujours été **l'une des communautés les plus actives d'Europe**, du moins sur les jeux de cartes en ligne.

Aujourd'hui encore, on a l'une des plus grandes communautés sur Magic: The Gathering Online, et sur Hearthstone aussi la communauté italienne a toujours été parmi les plus grandes, avec de grands talents, de grands joueurs qu'on a sortis au fil des années, je ne vais pas tous les citer, mais aussi des créateurs de contenu importants. Il n'y a pas un seul jeu de cartes numérique qui n'ait pas cartonné chez nous.

Origins, à mon avis, a toutes ses chances : **il n'a rien à envier à un Hearthstone de l'âge d'or**, si on veut. Les temps ont changé, bien sûr, mais je suis sûr qu'il peut plaire à plein de gens. D'ailleurs, c'est évident : il plaît déjà à plein de gens. Inutile de se cacher derrière son petit doigt.

## La line-up : Pigs, Mulan et Merlin {#line-up}

> « Dans 6 rondes sur 7, j'ai affronté des joueurs qui avaient apporté Van Helsing : rien qu'en ne le bannissant pas, je leur suis toujours passé dessus. »

**Davdas :** Espérons-le. Comme tu le sais, j'ai un parcours particulier avec Blizzard, justement sur Hearthstone, et je retrouve certaines ressemblances. Disons-le à ceux qui nous lisent : c'est plus une discussion entre amis qu'une interview.

Mais je ne voudrais pas zapper la partie tournoi : restons sur les listes, puis on reviendra sur ce que sera Origins et sur ce qu'on en attend. Tu as fait un choix fort, parce que tu as apporté Three Not So Little Pigs, Mulan et Merlin, trois decks très différents : un aggro, un midrange et un control. D'après ce que tu as imaginé et testé ces dernières semaines, pourquoi précisément ces trois listes ?

**SouL :** Exactement. Je dis tout de suite la vérité : je ne m'attribue pas beaucoup de mérite pour l'idée de la line-up, parce qu'en réalité ce sont deux amis à moi qui l'ont testée. Ils se sont entraînés ensemble, ce sont deux joueurs italiens qui ont fait un bon résultat tous les deux : **Nimer et Lord Von**.

On a choisi ces decks parce que, comme tu l'as dit, par identité ce sont un aggro, un midrange et un control, mais **on les a modifiés avec l'idée précise d'en faire des decks combo**. Notre cible, c'était **Van Helsing healing, qui selon nous était le deck top tier du meta**, et c'est d'ailleurs le deck avec lequel je me suis qualifié dans la qualification qui m'a ensuite permis de jouer l'Invitational du samedi.

J'avais apporté une line-up tout control et soins, avec Van Helsing, puis des decks qui faisaient semblant d'être autre chose et qui étaient en fait pratiquement des Van Helsing healing sans Van Helsing. Alors je me suis dit : à mon avis, les gens vont s'inspirer de ce que j'ai fait, et je n'étais pas le seul à l'avoir théorisé, donc le tournoi sera plein de Van Helsing. Et on a vu juste.

[![Van Helsing, le deck à battre de la Crimson Cup : la line-up de SouL est née pour lui passer dessus](/cards/cover/van-helsing.webp)](/fr/cards/van-helsing)

### Merlin : plus de dégâts sur la durée et moins de dépendance aux Obliterate {#merlin}

L'idée de départ était de Nimer. Quand je l'ai découverte, je lui ai dit : à mon avis, tu as complètement raison, montre-moi tes idées. J'ai regardé ses decks et j'ai fait quelques modifications.

Le Merlin, par exemple, tel qu'il l'avait construit, était un peu « brickeux », disons : il lui manquait de quoi pousser un peu plus de dégâts et **il reposait uniquement sur la possibilité de faire deux Obliterate l'un après l'autre**. Je n'aime pas ce genre de chose, parce que si tu as tes deux Obliterate au fond du deck… tu perds la partie !

Alors **j'ai ajouté Puck, Jekyll et First Aid**, pour avoir ces soins qui t'aident à contrôler mais qui, en combo avec Puck, vont frapper l'adversaire et t'aident à conclure les parties.

### Pigs : Glinda et Sandman pour un board monstrueux {#pigs}

Three Not So Little Pigs est le moins combo des trois, parce qu'il joue de façon assez aggro, mais le but du deck, surtout contre Van Helsing, c'est de **garder ses ressources en main pour poser Glinda et Sandman à la révélation des cartes adverses**.

Ensuite, tu remplis le plateau en un seul tour, par exemple avec deux Reinforcements plus d'autres sorts à 1 mana, et le deck en est plein, pour **activer Glinda cinq, six, sept fois en l'espace de deux tours** et créer un board monstrueux. En général, tu le fais quand l'adversaire n'a que 7 mana, comme ça il ne peut pas te répondre avec Forbidden Knowledge, évidemment.

Le choix a été excellent : dans 6 rondes sur 7, j'ai affronté des joueurs qui avaient apporté Van Helsing, donc rien qu'en ne le bannissant pas, je leur suis toujours passé dessus. J'ai gagné toutes les rondes 2-0 sauf une, gagnée 2-1 parce que l'adversaire n'avait pas Van Helsing : c'est le seul BO3 serré que j'ai joué. Tous les autres, je les ai explosés.

## Les trois listes de SouL {#listes}

{{decklists}}

## Le meilleur deck et celui à changer {#decks}

> « Ce Merlin ne peut pas perdre : il faut absolument le nerfer. »

**Davdas :** Au-delà des statistiques, qui ne comptent jamais que jusqu'à un certain point, et de ce qu'on ressent les cartes en main, passe-moi l'expression : quel deck a le mieux rendu et lequel des trois aurais-tu voulu changer ?

**SouL :** La vérité, c'est que **les trois ont très bien rendu**. Aucun des trois ne s'est enrayé, même pas dans la finale que j'ai ensuite perdue contre Crono.

La défaite qui fait mal, c'est celle de Mulan, qui a perdu contre le Van Helsing de Crono, et ça n'aurait pas dû arriver : nous, on voulait battre Van Helsing, et d'ailleurs, à la dernière ronde de la phase suisse, j'étais contre Crono et je l'ai battu 2-0, en passant sur son Van Helsing. En finale, je perds la première partie du match au meilleur des cinq manches justement contre Van Helsing, parce qu'il est sorti une combinaison de lieux très défavorable pour ma line-up.

Aucun des trois decks n'a été en dessous des attentes. Le seul dont je me serais peut-être passé, c'est Mulan : on m'a souvent banni les Pigs, on m'a souvent banni Merlin, **Mulan, on ne me l'a jamais banni**. Donc c'était probablement le deck le moins fort des trois, mais il bouclait la boucle de la line-up combo.

**Le meilleur deck, c'est forcément Merlin** : en plus d'être mon deck préféré du jeu, il a été sans aucun doute le plus solide de tous. Ce Merlin ne peut pas perdre, il faut absolument le nerfer, en ce qui me concerne : il est complètement craqué.

[![Merlin, le deck préféré de SouL et, selon lui, le plus solide de la line-up](/cards/cover/merlin.webp)](/fr/cards/merlin)

## La finale contre CoachCrono {#finale}

**Davdas :** Comment s'est passée la finale contre le Coach ? Une finale presque amicale par certains côtés, malgré l'enjeu et l'envie de la jouer jusqu'au bout : on sentait la compétition, mais vous avez été super corrects l'un envers l'autre. Vous vous connaissez, vous vous soutenez, il y a aussi le sens de la communauté qui vient du fait d'être tous les deux streamers, et en plus une finale entièrement italienne. Qu'est-ce qui n'a pas marché ?

**SouL :** D'abord, deux mots sur Crono, parce qu'il m'a beaucoup fait rire. Crono et moi, on se connaît depuis toujours : on avait commencé à streamer ensemble à l'époque de Teamfight Tactics. On n'est pas des amis qui s'appellent pour autre chose, mais pour le jeu, les collaborations et les raids sur Twitch, on a toujours été en contact, et en finale on était très détendus.

Avant la finale, je suis allé sur son Discord discuter avec lui et avec son tchat, parce que **Crono refusait de mettre du delay sur son live**. Il a joué tout le tournoi « snipable », et c'est terrible, parce qu'Origins fait partie de ces jeux où, si tu te fais sniper et que l'adversaire anticipe tous tes coups, c'est une catastrophe. Mais lui, ça ne l'intéressait pas.

Quand on s'est retrouvés tous les deux en finale, je lui ai dit : « Crono, s'il te plaît, tu peux mettre du delay ? Tu peux au moins mettre une bande noire pour cacher ta main ? Moi, je ne vais pas te sniper, mais tout le monde nous connaît : tu sais combien de gens pourraient me passer des infos ? Je m'enferme, je me mets hors ligne, mais les pigeons voyageurs vont quand même arriver par la fenêtre ! » Et lui : **« Non, je m'en fiche complètement, je te fais confiance. »** C'était très drôle.

### La première partie, les lieux et le 2-2 {#serie}

En réalité, il n'y a pas grand-chose à dire : **Crono a très bien joué**. Les lieux de la première partie lui ont clairement été très favorables, il l'a reconnu aussi en direct, mais c'était évident, parce que ma line-up était faite pour détruire la sienne.

J'étais objectivement favori, et il a pu l'emporter parce qu'il a bien joué, surtout la première partie : il a joué toutes ses chances sur ces lieux, défavorables pour moi et favorables pour lui. Il partait désavantagé, il a été très concentré, il savait qu'il montait le moins bon cheval de la course finale, mais il s'y est accroché et il a réussi à voler la victoire dès la toute première partie.

Cette partie a complètement renversé les pronostics, parce qu'au moment où mon adversaire a réussi à faire passer son Van Helsing, **d'un coup c'était moi qui étais derrière**. À ce moment-là, je me suis bien défendu, j'ai réussi à remporter deux parties et on a prolongé le spectacle **jusqu'à 2-2**.

Dans la partie décisive, il a trouvé une courbe spectaculaire avec son deck aggro et il m'a dévasté : il n'y avait vraiment aucun moyen de la gagner, et c'est comme ça qu'il est reparti avec le fameux Dracula en or.

[![Le visuel officiel de Koin Games pour CoachCrono, vainqueur de la Crimson Cup : la carte promo Dracula 1/1, deux cases de boîtes de boosters et 1 500 dollars](/media/news-crimson-cup-winner.webp)](/fr/news/crimson-cup-coachcrono-wins)

## Pourquoi Origins peut réussir {#pourquoi-origins}

> « C'est un jeu né pour être compétitif. Moi, je lui donne six mois avant d'exploser. »

**Davdas :** Encore bravo pour le match, pour le fair-play et pour le résultat, à toi et à Crono, qui sera bientôt notre invité. Quelles sont aujourd'hui les valeurs d'Origins ? Qu'est-ce qui en fait un concurrent possible sur le marché et quelque chose de spécial entre les mains des joueurs ?

**SouL :** Des jeux de cartes en ligne, il y en a et il n'y en a pas, parce que des jeux qui misent vraiment sur le compétitif, de mon point de vue, il ne reste peut-être que Hearthstone. Et c'est un jeu très ancien, que beaucoup de gens ont essayé : beaucoup se sont lassés de son compétitif, beaucoup y sont revenus.

Mais dans un paysage où il n'existe pratiquement que Hearthstone, **il y a absolument de la place pour un deuxième jeu**, et l'idée sur laquelle repose Origins est complètement différente. Donc, à mon avis, le terrain pour que ça marche, avec ses idées, est là.

### Free to compete {#free-to-compete}

Question de goût personnel : le jeu est totalement **« free to compete »**, comme ils le définissent. **Ils te donnent toutes les cartes et tu peux jouer tous les decks** : après littéralement deux heures de tutoriel, tu as tout débloqué, tu n'as même pas le temps de toutes les lire que tu les as déjà en main.

Tu peux te mesurer au plus haut niveau, jouer depuis chez toi un tournoi comme la Crimson Cup qui ne coûte rien et gagner un prix comme celui de Crono, **une carte numérotée 1 sur 1**. D'accord, elle est numérique, mais les mêmes cartes numérotées en physique valent 30, 40, 50, voire 100 000 dollars.

Si cette carte finit par valoir ne serait-ce qu'un dixième des cartes qui valent le plus, et que Crono réussit à la vendre à un collectionneur, ou s'il la garde, je ne sais pas ce qu'il veut en faire, mais si sa valeur atteint 10 000 dollars, **il a gagné ce prix assis chez lui**. C'est quelque chose d'inestimable, auquel plein de gens, surtout les jeunes, voudront avoir accès.

[![Le visuel « Zero pay to win » de Koin Games : chaque joueur reçoit toutes les cartes en gagnant des parties, sans dépenser](/media/ls-zero-pay-to-win.webp)](/fr/kickstarter)

### Le cercle vertueux de la collection {#collection}

Je joue beaucoup aux jeux de cartes physiques, je fais de la compétition sur ces titres et je voyage beaucoup, mais les voyages coûtent cher et les cartes physiques coûtent cher : tout le monde ne peut pas se permettre ce luxe.

**Les jeux vidéo en ligne sont une bouffée d'air frais** : je peux y jouer à n'importe quel moment, sur mon téléphone, avec mes amis sur Discord, sans devoir retrouver quelqu'un en personne, même avec des amis qui habitent loin, parce qu'Origins ne me pose aucune limite.

Il est gratuit, c'est un jeu vidéo et il y a derrière des gens qui ont le savoir-faire pour le faire avancer, avec une partie collection qui, on le sait, est ce qui fait tenir le compétitif aujourd'hui, parce que donner des prix en argent est toujours un problème pour tout le monde, pour les entreprises physiques comme pour les numériques.

Mais si je peux donner des cartes numérotées uniques, faire des illustrations incroyables, payer un artiste excellent pour une illustration unique de Winnie-the-Pooh ou de Merlin, en sachant qu'un jour elle sera jouée en tournoi par des gens intéressés par la compétition et achetée par des collectionneurs intéressés par ce type de produit, **on crée le cercle vertueux dont vivent depuis des années les jeux de cartes physiques aussi**.

[![Le visuel de Koin Games sur les Collector Packs : illustrations alternatives, cartes Frame Broken et Storybook avec leurs probabilités](/media/ls-collector-pack.webp)](/fr/kickstarter)

À mon avis, tous les facteurs sont réunis pour que ce jeu naisse, grandisse et vive une longue vie compétitive, celle que ses créateurs veulent lui donner. Ce qui me plaît le plus dans Origins, c'est justement ça : c'est un jeu né pour être compétitif.

Comme le dit toujours Timothy, le créateur : on veut faire le meilleur jeu de cartes compétitif en ligne, parce qu'il n'existe pas. Moi, je lui donne six mois avant d'exploser.

## Le conseil à Koin Games {#conseil}

**Davdas :** Que conseillerais-tu aujourd'hui à Origins ? Par nature, le jeu puise dans des jeux que nous avons déjà connus, mais il le fait très bien : il tisse un écheveau de jouabilité, de rejouabilité, de continuité et de plaisir en prenant le meilleur, ou en tout cas les meilleures idées, d'autres titres. Au premier abord, j'ai pensé à Hearthstone, que tu as cité, à Artifact, à Snap, à des jeux qui ont eu leur grand moment sur le marché, certains plus longtemps, d'autres avec plus de joueurs, chacun avec son histoire.

Origins nous plaît énormément et ses idées nous font tomber amoureux, mais il n'est pas encore sorti : là-dehors, énormément de joueurs ne savent même pas qu'il existe, nous avons un set qui n'est pas un vrai premier set et nous jouons des tournois avec quelque chose que nous sentons encore incomplet dans certaines cartes et certaines mécaniques. Pourtant, il a déjà une identité très forte. Si tu pouvais conseiller à Origins ses prochaines étapes, quelles seraient-elles ?

**SouL :** Je repars sur du goût très personnel, parce que tout ce que tu as dit est très juste. À mon avis, ils sont dans une phase de transition, et la transition se fait justement aujourd'hui, avec le lancement du Kickstarter.

Mon conseil à un jeu comme celui-ci, c'est de **ne jamais changer**, parce que l'une des grandes erreurs qu'ont faites beaucoup de jeux, à mon avis, a justement été de changer. Ils doivent se construire leur public, et leur public est différent : **c'est un public de compétiteurs et de collectionneurs**. Si, à partir de maintenant, ils ne changent jamais leur vision, à mon avis ils ont un bel avenir.

Ils n'auront peut-être pas une croissance explosive, comme s'ils se pliaient un peu plus à ce que le marché demande à court terme, mais s'ils restent fidèles à leur identité, ils peuvent se créer **un noyau dur qui, potentiellement, n'arrêtera jamais de jouer**.

Au fond, on parle d'un jeu qui veut de la compétition et de la collection, donc il faut du temps, beaucoup de temps : pour produire les illustrations, pour construire la communauté compétitive, pour organiser des tournois, pour attirer les joueurs compétitifs qui existent dans le monde, même ceux qui aujourd'hui ne jouent pas à Origins mais qui, avec leur avis, peuvent entraîner les autres en disant : « Ce jeu est cool, venez essayer un tournoi, vous y jouez depuis chez vous, c'est complètement gratuit. » C'est ça qu'ils doivent diffuser comme identité de leur produit, et à mon avis ils peuvent y arriver, s'ils ne changent jamais.

Le Kickstarter dont parle SouL est celui de l'Alpha Edition : récompenses, probabilités et dates sont sur notre [page du Kickstarter](/fr/kickstarter).

## Ce qu'un joueur cherche sur un site comme OriginsMeta {#originsmeta}

**Davdas :** Merci d'avoir été avec nous sur les pages d'OriginsMeta. Pour moi, c'est un plaisir et un honneur de te retrouver et de discuter à nouveau avec toi après un moment, et j'espère que ça pourra arriver plus souvent.

**SouL :** Dès que je refais deuxième dans un tournoi, je repasse ! *(rires)*

**Davdas :** On t'invitera pour bien plus que ça, crois-moi. OriginsMeta, le site sur lequel nous sommes en ce moment, est un hub qui veut apporter à ce jeu un soutien total. Nous sommes en contact direct avec l'équipe de Koin Games, qui le distribue et le fait connaître au monde, et nous faisons tout pour soutenir le jeu avec des outils et une communauté. De ton point de vue, qu'espères-tu trouver quand tu arrives sur un site qui raconte aussi en profondeur un jeu que tu aimes ? Que voudrais-tu, au-delà d'une zone de confort où consulter la liste des cartes ?

**SouL :** Je vais paraître partial, mais je veux te dire la vérité : **vous l'avez déjà**. J'ai utilisé votre site pour le tournoi, pour les statistiques. J'ai une formation d'ingénieur, mais à part ça, j'ai toujours adoré les statistiques : **pour moi, les statistiques, c'est tout**.

Ma line-up est née justement du fait que Van Helsing était clairement le deck le plus fort de tous, donc je voulais une line-up qui le batte. Et je l'ai découvert en regardant les statistiques des autres tournois et du classement, **avec les données recueillies par votre site**. Donc ce qui, pour moi, ne doit jamais manquer, c'est ça.

Un jeu compétitif a besoin de statistiques et de gens qui savent les lire, et un soutien que vous pouvez apporter aux joueurs, c'est non seulement de présenter les statistiques, mais aussi **d'en proposer une lecture à travers des articles comme celui-ci**, en invitant des gens qui donnent leur lecture du meta. À mon avis, c'est l'incroyable valeur ajoutée qui ne peut pas manquer dans un jeu auquel je participe.

[![Le ban rate des Légendaires dans les quatre qualifications de la Crimson Cup, sur la page d'OriginsMeta : Van Helsing est la plus bannie dans chacune](/media/news-soul-ban-rate-fr.webp)](/fr/analytics/crimson-cup#across)

Les chiffres dont parle SouL sont sur notre [page de la Crimson Cup](/fr/analytics/crimson-cup#across) : dans les quatre qualifications qui ont des tableaux officiels de Koin, **Van Helsing a toujours été la Légendaire la plus bannie**, Merlin la deuxième au total, Mulan beaucoup plus bas. Les statistiques du ladder, tirées des parties enregistrées avec OriginsMeta Tracker, sont dans [Analytics](/fr/analytics).

**Davdas :** Merci, SouL, merci vraiment pour tes mots et tes conseils, et surtout encore bravo pour ce magnifique résultat.

**SouL :** Merci à toi et merci à OriginsMeta.`,
    faq: [
      { q: "Avec quels decks SouL a-t-il joué la Crimson Cup ?", a: "Three Not So Little Pigs, Mulan et Merlin, au format Conquest. Les trois listes, publiées par Koin Games le jour des finales, sont sur OriginsMeta sous forme de deck de tournoi, avec les codes du jeu à copier." },
      { q: "Pourquoi SouL a-t-il choisi Pigs, Mulan et Merlin ?", a: "Pour battre Van Helsing, selon lui le deck top tier du meta : un aggro, un midrange et un control modifiés pour jouer combo. L'idée vient de Nimer, testée avec Lord Von et peaufinée par SouL." },
      { q: "Quel deck de sa line-up SouL considère-t-il comme le plus fort ?", a: "Merlin : le plus solide des trois et son préféré, « à nerfer absolument ». Selon lui, le moins fort était Mulan, que ses adversaires ne lui ont jamais banni pendant le tournoi." },
    ],
  },
  "origins-tcg-early-access-0-8": {
    title: "Adieu la démo : Origins TCG est en Accès anticipé sur Steam avec le patch 0.8",
    metaTitle: "Origins TCG en Accès anticipé : le patch 0.8",
    description:
      "La démo d'Origins TCG est terminée : depuis le 27 octobre 2026, le jeu est gratuit sur Steam en Accès anticipé, avec Grandmaster, grades et Marché Steam.",
    summary:
      "Le 27 octobre 2026, Koin Games a fermé la démo d'Origins TCG et lancé le jeu en Accès anticipé sur Steam avec la version 0.8. Il reste gratuit, et votre compte comme votre collection vous suivent ; la division Grandmaster s'ouvre avec un classement mondial, les grades des cartes apparaissent dans le jeu et les cartes de collection s'échangent sur le Marché de la communauté Steam. Les notes de patch ne mentionnent aucun changement de cartes.",
    highlights: [
      { label: "Adieu la démo", text: "Origins TCG est gratuit sur Steam en Accès anticipé depuis le 27 octobre", anchor: "acces-anticipe" },
      { label: "Rien ne se perd", text: "compte, collection et progression sont passés à l'Accès anticipé", anchor: "progression" },
      { label: "Grandmaster s'ouvre", text: "classement mondial, première saison prévue jusqu'à début décembre", anchor: "grandmaster" },
      { label: "Cartes gradées", text: "des grades de 1 à 10 visibles sur les cartes de collection", anchor: "grades" },
      { label: "Échanges sur le Marché Steam", text: "les cartes de collection s'achètent, se vendent et se mettent en vente", anchor: "marche" },
      { label: "Aucun changement de cartes", text: "les statistiques restent celles du patch 0.7", anchor: "cartes" },
      { label: "Vers la 1.0", text: "Koin vise une sortie de l'Accès anticipé vers le 17 mars 2027", anchor: "vers-la-1-0" },
    ],
    body: `## Adieu la démo, bienvenue à l'Accès anticipé {#acces-anticipe}

Le mardi 27 octobre 2026, Koin Games a fermé la démo d'Origins TCG et lancé le jeu en Accès anticipé sur Steam, avec la version 0.8. Les notes de patch ont été publiées sur le Discord officiel à 18:06 UTC (19:06 à Paris) et sur Steam deux minutes plus tard, sous le titre « Goodbye Demo, Welcome Early Access » : « Cette mise à jour marque la fin officielle de la démo d'Origins TCG et le début de notre dernière ligne droite vers la 1.0 ! »

Origins TCG reste gratuit : la [page Steam](https://store.steampowered.com/app/4429430/Origins_TCG/) l'indique comme Free To Play, et Koin écrit que le jeu « restera free-to-play et free-to-compete pour toujours », pendant l'Accès anticipé et après la sortie complète, en ajoutant que « l'Accès anticipé proposera quelques fonctionnalités premium payantes ». L'ancienne page Steam de la démo n'existe plus : notre [guide pour jouer sur Steam](/fr/guides/play-the-demo) explique le téléchargement et les premières parties.

## Votre compte et votre collection vous suivent {#progression}

« Votre compte, votre collection, votre progression et tout le reste se trouvent désormais dans la version en Accès anticipé d'Origins. » Sur le Discord, Mawr, Studio Head de Koin, a ajouté que toute la progression a été transférée et que la démo peut être désinstallée. Une chose n'a pas fait le voyage : la note des évaluations de la démo, remise à zéro pour l'Accès anticipé. Le 28 octobre, la page du jeu affichait 100 % d'évaluations positives sur 22.

## Grandmaster s'ouvre {#grandmaster}

Le sommet du mode classé s'ouvre avec la version 0.8 : les joueurs peuvent désormais monter dans la division Grandmaster, et le classement Grandmaster est activé, un classement mondial face à tous les autres joueurs Grandmaster. La première saison classée de l'Accès anticipé offre des récompenses en édition limitée aux joueurs qui la terminent aux rangs les plus élevés, dont des récompenses qui commémorent leur classement. Koin prévoit de clore la saison 1 « début décembre » et confirmera la date. Le fonctionnement de la ladder est expliqué dans notre [guide du mode classé](/fr/guides/origins-tcg-ranked).

## Les grades des cartes arrivent dans le jeu {#grades}

Les cartes de collection peuvent avoir un grade de 1 à 10, et leur apparence le reflète désormais « à travers diverses imperfections et divers effets ». Koin parle d'un « tout premier jet » et demande aux joueurs de dire sur Discord ce qui fonctionne et ce qui ne fonctionne pas.

## Les cartes de collection sur le Marché Steam {#marche}

« Les cartes de collection peuvent désormais être achetées, vendues et mises en vente sur le Marché de la communauté Steam. » Les cartes de jeu de départ restent à vous pour toujours ; les versions de collection sont celles que vous pouvez posséder, grader, collectionner et maintenant échanger. Les cosmétiques de collection qui ne sont pas des cartes ne sont pas encore échangeables : ils le seront dans une mise à jour future, sans date. La façon dont la collection et le jeu s'articulent est expliquée dans notre [guide de l'économie de collection](/fr/guides/collector-economy).

## Aucun changement de cartes dans la 0.8 {#cartes}

Les notes de patch de la 0.8 ne mentionnent ni changements d'équilibrage, ni nouvelles cartes, ni nouveaux textes. Les statistiques des cartes sur OriginsMeta restent celles du [patch 0.7](/fr/news/patch-0-7) du 29 septembre 2026 : la [base de données des cartes](/fr/cards), le [Deck builder](/fr/deck-builder) et les [tier lists](/fr/tier-list) sont donc à jour.

## Vers la 1.0 {#vers-la-1-0}

« La 0.8 n'est pas la ligne d'arrivée » : Koin s'attend à ce qu'Origins « change pas mal » avant la 1.0, avec des systèmes étendus, des interfaces refaites et des expériences qui « ne survivront pas ». La page Steam donne une date approximative pour la sortie de l'Accès anticipé, « vers le 17 mars 2027 », qui « peut changer ». Le même jour, le 27 octobre, Koin a aussi ouvert le [Kickstarter de l'Alpha Edition](/fr/news/kickstarter-alpha-edition-reward-tiers).

## Ce que nous ne savons pas encore {#inconnues}

- La date exacte de fin de la saison classée 1 et la liste complète de ses récompenses.
- Quand les cosmétiques de collection qui ne sont pas des cartes deviendront échangeables.
- Quelles seront les « fonctionnalités premium payantes » de l'Accès anticipé.

Sources : les « 0.8 patch notes » dans #game-announcements sur le Discord officiel d'Origins TCG (27 octobre 2026, 18:06 UTC), le même texte dans le post Steam « Goodbye Demo, Welcome Early Access » (18:08 UTC) et la page Steam d'Origins TCG, consultée le 28 octobre 2026. Les citations sont traduites par nos soins.`,
    faq: [
      {
        q: "Origins TCG est-il toujours gratuit ?",
        a: "Oui. Depuis le 27 octobre 2026, il est gratuit sur Steam en Accès anticipé ; Koin indique qu'il restera free-to-play et free-to-compete, avec quelques fonctionnalités premium payantes pendant l'Accès anticipé.",
      },
      {
        q: "Est-ce que je perds ma progression de la démo ?",
        a: "Non. D'après les notes de patch de la 0.8, le compte, la collection et la progression sont passés à l'Accès anticipé, et la démo peut être désinstallée.",
      },
      {
        q: "Le patch 0.8 a-t-il modifié des cartes ?",
        a: "Les notes de patch ne mentionnent aucun changement de cartes : les statistiques restent celles du patch 0.7 du 29 septembre 2026.",
      },
      {
        q: "Quand Origins TCG sort-il de l'Accès anticipé ?",
        a: "Koin vise environ le 17 mars 2027, une date que la page Steam présente comme approximative.",
      },
    ],
  },
  "kickstarter-alpha-edition-reward-tiers": {
    title: "Kickstarter d'Origins TCG : les huit paliers de l'Alpha Edition, de 24 $ à 9 999 $",
    metaTitle: "Kickstarter d'Origins TCG : les huit paliers",
    description:
      "Les huit paliers du Kickstarter de l'Alpha Edition d'Origins TCG, de 24 $ à 9 999 $ : boosters, boîtes et cases scellés, Big Bob Commander et Golden Slabs.",
    summary:
      "Le Kickstarter de l'Alpha Edition compte huit paliers, de Worthy à 24 $ à Legend: Winnie-the-Pooh à 9 999 $. Tous comprennent l'Alpha Supporter Title et le Collector Pass permanent ; à partir d'Aspirant (99 $) arrivent les boîtes et les cases de boosters scellées, le Big Bob Commander exclusif au Kickstarter et, plus haut, les promos Golden Slab. Toutes les récompenses sont numériques.",
    highlights: [
      { label: "Huit paliers, de 24 $ à 9 999 $", text: "d'un bundle de 6 boosters à 30 cases scellées", anchor: "paliers" },
      { label: "Dans tous les paliers", text: "l'Alpha Supporter Title et le Collector Pass permanent", anchor: "tous-les-paliers" },
      { label: "Exclusivités du Kickstarter", text: "Big Bob Commander à partir d'Aspirant, Golden Big Bob à partir d'Apprentice", anchor: "exclusivites" },
      { label: "Promos et slabs", text: "Alt Art Promo Box, Golden Slabs de Van Helsing et Rapunzel, Winnie-the-Pooh tout en haut", anchor: "promos" },
      { label: "Tout numérique", text: "Koin l'écrit sur chaque palier : les récompenses sont des produits numériques", anchor: "numeriques" },
      { label: "Encore à savoir", text: "la date de fin de la campagne et d'éventuelles limites sur les paliers", anchor: "inconnues" },
    ],
    body: `## Huit paliers, de 24 $ à 9 999 $ {#paliers}

Le Kickstarter de Koin Games pour l'**Alpha Edition de Myths and Legends** compte huit paliers. Du moins cher au plus cher :

| Palier | Prix | Produit scellé | Boosters |
| --- | --- | --- | --- |
| Worthy | 24 $ | 1 Alpha Booster Bundle | 6 |
| Aspirant | 99 $ | 1 Alpha Booster Box | 24 |
| Apprentice | 199 $ | 2 Alpha Booster Box | 48 |
| Hero | 499 $ | 1 Alpha Booster Box Case | 144 |
| Champion | 999 $ | 2 Alpha Booster Box Case | 288 |
| Icon | 2 499 $ | 6 Alpha Booster Box Case | 864 |
| Myth: Winnie-the-Pooh | 4 999 $ | 30 Alpha Booster Box Case | 4 320 |
| Legend: Winnie-the-Pooh | 9 999 $ | 30 Alpha Booster Box Case | 4 320 |

Prix en dollars américains. Les visuels ci-dessous sont les fiches officielles de Koin Games pour chaque palier. Les noms des paliers et des récompenses restent en anglais, comme les écrit Koin.

### Worthy, 24 $ {#worthy}

![Fiche de Koin Games du palier Worthy, 24 $ : un Alpha Booster Bundle scellé de 6 boosters et le Collector Pass](/media/kickstarter/worthy.webp)

La porte d'entrée : un **Alpha Booster Bundle** scellé de 6 boosters, l'**Alpha Supporter Title** et le **Collector Pass permanent** d'Origins TCG.

### Aspirant, 99 $ {#aspirant}

![Fiche de Koin Games du palier Aspirant, 99 $ : une boîte de boosters Alpha scellée, les emotes de Big Bob, le Collector Pass, la capsule Founder et Big Bob Commander](/media/kickstarter/aspirant.webp)

Une **Alpha Booster Box** scellée de 24 boosters. Par rapport à Worthy, ce palier ajoute la **Founder Collector Capsule** (avatar, dos de carte, une emote Founder et un slab Founder), le **Big Bob Commander** exclusif au Kickstarter et le **Big Bob Emote Pack** avec 3 emotes.

### Apprentice, 199 $ {#apprentice}

![Fiche de Koin Games du palier Apprentice, 199 $ : deux boîtes de boosters Alpha scellées, Big Bob Commander, l'Alpha Alt Art Promo Box, le Collector Pass et Golden Big Bob Commander](/media/kickstarter/apprentice.webp)

Deux boîtes scellées, 48 boosters. Il ajoute le **Golden Big Bob Commander** exclusif au Kickstarter, le **Golden Big Bob Emote Pack** et l'**Alpha Alt Art Promo Box**.

### Hero, 499 $ {#hero}

![Fiche de Koin Games du palier Hero, 499 $ : une case de boîtes de boosters scellée, l'Alpha Alt Art Promo Box, l'Alpha Gameboard, les deux Big Bob Commander et la promo Golden Slab de Van Helsing](/media/kickstarter/hero.webp)

Une **Alpha Booster Box Case** scellée, 144 boosters. Il ajoute l'**Alpha Gameboard** et la **Van Helsing Golden Slab Promo**.

### Champion, 999 $ {#champion}

![Fiche de Koin Games du palier Champion, 999 $ : deux cases scellées et les promos Golden Slab de Van Helsing et Rapunzel](/media/kickstarter/champion.webp)

Deux cases scellées, 288 boosters, avec les **Golden Slab Promos de Van Helsing et Rapunzel**.

### Icon, 2 499 $ {#icon}

![Fiche de Koin Games du palier Icon, 2 499 $ : six cases scellées, les slabs de Van Helsing et Rapunzel et un set de slabs promo Alternate Art](/media/kickstarter/icon.webp)

Six cases scellées, 864 boosters. Il ajoute le **Guaranteed Premium Alternate Art Promo Set**.

### Myth: Winnie-the-Pooh, 4 999 $ {#myth}

![Fiche de Koin Games du palier Myth: Winnie-the-Pooh, 4 999 $ : des cases scellées, le set promo Alternate Art et un slab promo de Winnie-the-Pooh avec son emote dorée](/media/kickstarter/myth.webp)

Le premier palier qui porte le nom d'un personnage. En plus de tout le contenu d'Icon, il ajoute le **Golden Commander Skin**, une **Golden Emote** et la **Serialized Character Profile Promo**. Selon la liste des récompenses de sa fiche, il contient 30 cases scellées, 4 320 boosters.

### Legend: Winnie-the-Pooh, 9 999 $ {#legend}

![Fiche de Koin Games du palier Legend: Winnie-the-Pooh, 9 999 $ : trente cases scellées et deux slabs promo de Winnie-the-Pooh, dont un doré](/media/kickstarter/legend.webp)

Le palier le plus élevé : 30 cases scellées, 4 320 boosters, tout le contenu de Myth et la **Serialized Signature Character Profile Promo**.

## Ce que comprennent tous les paliers {#tous-les-paliers}

- **Tous les paliers**, Worthy compris : l'**Alpha Supporter Title** et le **Collector Pass permanent** d'Origins TCG.
- **À partir d'Aspirant** : la **Founder Collector Capsule** (avatar, dos de carte, une emote Founder, un slab Founder), le **Big Bob Commander** et son pack d'emotes.
- **À partir d'Apprentice** : le **Golden Big Bob Commander**, son pack d'emotes et l'**Alpha Alt Art Promo Box**.
- **À partir de Hero** : l'**Alpha Gameboard**.

## Les exclusivités du Kickstarter {#exclusivites}

Koin marque deux récompenses comme **Kickstarter Exclusive** : le **Big Bob Commander**, dans tous les paliers à partir d'Aspirant, et le **Golden Big Bob Commander**, à partir d'Apprentice. Chacun est accompagné de son pack de 3 emotes.

## Promos et slabs {#promos}

Les paliers les plus élevés ajoutent des promos que vous ne pouvez pas obtenir dans les boosters : l'**Alpha Alt Art Promo Box** à partir d'Apprentice, le **Golden Slab de Van Helsing** à partir de Hero, **Van Helsing et Rapunzel** à partir de Champion, le **Guaranteed Premium Alternate Art Promo Set** à partir d'Icon et les promos numérotées de **Winnie-the-Pooh** dans Myth et Legend.

## Toutes les récompenses sont numériques {#numeriques}

Chaque fiche porte la même phrase de Koin : « All Kickstarter rewards are a digital product », toutes les récompenses du Kickstarter sont des produits numériques. Boosters, boîtes et cases sont des objets de l'inventaire Steam que vous pouvez ouvrir, garder scellés ou échanger, selon la page officielle de Koin, et l'Alpha Edition ne sera jamais réimprimée. Les probabilités officielles de chaque rareté sont sur notre [page du Kickstarter](/fr/kickstarter), et tout sur la campagne, avec les dates et les sources, dans notre [guide du Kickstarter](/fr/guides/origins-tcg-kickstarter).

## Comment la soutenir {#soutenir}

Notre [page du Kickstarter](/fr/kickstarter) résume l'Alpha Edition et son bouton vous emmène sur la campagne avec notre lien de parrainage : si vous la soutenez depuis ce lien, Koin Games verse une commission à OriginsMeta et votre prix ne change pas. Si vous vous êtes préinscrit comme VIP, utilisez le lien VIP que Koin vous a envoyé : votre remise de 15 % y est liée.

## Ce que nous ne savons pas encore {#inconnues}

- Quand la campagne se termine, et si certains paliers ont un nombre limité de contributeurs.
- Quand les récompenses arrivent dans votre inventaire Steam.`,
    faq: [
      {
        q: "Combien coûte le palier le moins cher du Kickstarter d'Origins TCG ?",
        a: "Worthy, à 24 $ : un Alpha Booster Bundle scellé de 6 boosters, l'Alpha Supporter Title et le Collector Pass permanent d'Origins TCG.",
      },
      {
        q: "Quels paliers comprennent une boîte ou une case de boosters scellée ?",
        a: "Aspirant (99 $) a une boîte de 24 boosters et Apprentice (199 $) deux. À partir de Hero (499 $), il y a des cases scellées : une dans Hero, deux dans Champion, six dans Icon et trente dans Legend.",
      },
      {
        q: "Les récompenses du Kickstarter sont-elles physiques ?",
        a: "Non. Sur chaque fiche des paliers, Koin Games écrit que toutes les récompenses du Kickstarter sont des produits numériques.",
      },
    ],
  },
  "crimson-cup-coachcrono-wins": {
    title: "CoachCrono remporte la Crimson Cup d'Origins TCG : trois Italiens parmi les quatre finalistes",
    metaTitle: "CoachCrono gagne la Crimson Cup d'Origins TCG",
    description:
      "CoachCrono gagne la Crimson Cup d'Origins TCG depuis le tableau des perdants : trois Italiens parmi les quatre finalistes, leurs decks et le bilan du tournoi.",
    summary:
      "CoachCrono a remporté la Crimson Cup, le plus grand tournoi d'Origins TCG à ce jour : il est remonté du tableau des perdants, a battu SouL en grande finale et repart avec la carte promo Dracula 1/1. Trois des quatre finalistes sont italiens : CoachCrono, SouL et Felixnxx. Voici son parcours, les decks des finales et le résumé d'une semaine de tournoi.",
    highlights: [
      { label: "CoachCrono est le champion", text: "depuis le tableau des perdants, 9-3 le jour des finales selon le post officiel", anchor: "victoire" },
      { label: "Trois Italiens sur quatre", text: "CoachCrono, SouL et Felixnxx ; le quatrième finaliste est OrdinaryHarry", anchor: "italiens" },
      { label: "Une seule défaite avant la grande finale", text: "contre SouL, celui qu'il a ensuite battu pour le titre", anchor: "parcours" },
      { label: "Pigs dans tous les trios", text: "Three Not So Little Pigs chez les quatre finalistes, Van Helsing chez trois", anchor: "decks" },
      { label: "Une semaine de tournoi", text: "cinq qualifications, des playoffs en double élimination et les finales en direct", anchor: "tournoi" },
      { label: "Ce qui manque encore", text: "le score de la grande finale et les tableaux de Koin sur les playoffs et les finales", anchor: "inconnues" },
    ],
    body: `## CoachCrono, champion de la Crimson Cup {#victoire}

Félicitations, Coach. Le dimanche 25 octobre, [CoachCrono](/fr/u/coachcrono) a remporté la Crimson Cup, le tournoi avec lequel Koin Games a clôturé la semaine du Steam Next Fest. apix, de Koin Games, l'a annoncé sur le Discord officiel (« Congrats to @CoachCrono for winning our Origins Crimson Cup ») et le post officiel d'Origins TCG sur X le résume ainsi : il est venu du tableau des perdants, avec un 9-3 sur la journée (« going 9-3 today »).

Ses prix sont ceux du visuel officiel du vainqueur : la carte promo Dracula 1/1, deux cases de boîtes de boosters et 1 500 dollars. CoachCrono est aussi Creator sur OriginsMeta : ses chaînes et ses decks sont sur son profil.

## Trois Italiens parmi les quatre finalistes {#italiens}

Quatre joueurs ont atteint les finales, et trois sont italiens : CoachCrono, SouL et Felixnxx. Le quatrième est OrdinaryHarry. Dans un tournoi ouvert à tous, avec des qualifications dans les Amériques, en Europe et en Asie, c'est un résultat énorme pour la scène italienne d'Origins TCG.

Le classement final, d'après le tableau des playoffs sur Tourney Bot et l'annonce de Koin :

1. CoachCrono
2. SouL
3. Felixnxx
4. OrdinaryHarry

## Comment il en est arrivé là {#parcours}

Les playoffs du samedi 24 octobre se jouaient en double élimination, au meilleur des trois manches : une défaite et vous descendez dans le tableau des perdants, deux défaites et vous êtes éliminé. CoachCrono a remporté ses six premiers matchs dans le tableau des gagnants, dont un contre agraveinstream, un autre Creator d'OriginsMeta, et s'est arrêté en demi-finale contre SouL, 0-2. À partir de là, il n'a plus perdu : 2-1 contre eotboltyou pour entrer dans les quatre derniers, puis aux finales 2-0 contre OrdinaryHarry, 2-0 contre Felixnxx et la grande finale gagnée contre SouL, qui n'avait perdu aucun match jusque-là.

De l'autre côté, SouL a traversé le tableau des gagnants sans défaite, avec un 2-1 contre Felixnxx en finale des gagnants. Felixnxx avait battu OrdinaryHarry 2-1 dans l'autre demi-finale. Tout le parcours, match par match, est dans notre [tableau des playoffs](/fr/analytics/crimson-cup/playoffs).

## Les decks des finales {#decks}

Koin a publié les listes des quatre finalistes le jour des finales : à partir du top 4, les listes deviennent publiques, comme le prévoit le règlement. Le trio gagnant de CoachCrono :

- [Three Not So Little Pigs](/fr/cards/three-not-so-little-pigs) : Bullseye, Glinda, Golden Egg, Guy of Gisborne, Mind Palace, Mummy, Obliterate, Reinforcements, Sandman, Stroke of Midnight, Three Blind Mice, Trash for Treasure ;
- [Van Helsing](/fr/cards/van-helsing) : Ali Baba, Baby Bear, Bridge Troll, Dark Omen, First Aid, Forbidden Knowledge, Phuong Hoang, Puck, Searing Light, Shahrazad, Spellbook, Tin Woodman ;
- [Legion of the Dead](/fr/cards/legion-of-the-dead) : Asanbosam, Baby Bear, Boogeyman, Bridge Troll, Dark Omen, En Passant, Golden Egg, Morgiana, Mummy, Obliterate, Paul Bunyan, Trash for Treasure.

Les trios des autres : SouL a apporté Merlin, Mulan et Three Not So Little Pigs ; Felixnxx, Van Helsing, Legion of the Dead et Three Not So Little Pigs ; OrdinaryHarry, Mulan, Van Helsing et Three Not So Little Pigs.

Quelques chiffres sur les 12 listes. Three Not So Little Pigs est dans le trio des quatre finalistes, Van Helsing dans trois, Legion of the Dead et [Mulan](/fr/cards/mulan) dans deux, [Merlin](/fr/cards/merlin) dans un seul : les six autres Légendaires n'ont pas atteint les finales. [Baby Bear](/fr/cards/baby-bear) est la carte la plus présente (7 decks sur 12), suivie de Golden Egg, Mind Palace, Obliterate et Tin Woodman (6). Les listes complètes, avec le code du jeu et le lien vers le Deck builder, sont sur notre [page de la Crimson Cup](/fr/analytics/crimson-cup#finals).

## Le tournoi en bref {#tournoi}

La Crimson Cup a été le plus grand tournoi de l'histoire de Koin Games, comme l'a qualifiée apix : cinq qualifications ouvertes à tous entre le 19 et le 22 octobre (AMER #1, EMEA #1, AMER #2, APAC et EMEA #2), 32 qualifiés dans chacune plus 96 wild cards, des playoffs à 256 places le 24 octobre et les finales le 25, le tout en direct. Le format était le Conquest : trois decks avec au moins 8 cartes uniques différentes entre chaque paire, une phase de ban et des listes cachées jusqu'au top 4. Des prix d'une valeur totale de 10 000 dollars. Le règlement en détail est dans nos [règles de la Crimson Cup](/fr/news/crimson-cup-format-check-in).

Dans les quatre qualifications qui ont des tableaux officiels de Koin, Van Helsing a toujours été la Légendaire la plus bannie (de 44,4 % à l'AMER #1 à 55,1 % à l'EMEA #2), Three Not So Little Pigs la plus apportée et Baby Bear la carte la plus jouée. Les finales ont montré le même meta : Pigs dans tous les trios, Van Helsing dans trois, Baby Bear dans sept decks sur douze. Tous les chiffres des qualifications sont sur notre [page de la Crimson Cup](/fr/analytics/crimson-cup).

## Ce que nous ne savons pas encore {#inconnues}

- Le score de la grande finale : sur Tourney Bot, le match est resté sans résultat et Koin ne l'a pas écrit ; le post officiel ne donne que le 9-3 de la journée.
- Les tableaux des playoffs et des finales (bans, decks apportés, cartes les plus jouées) : Koin les a publiés sur le Discord officiel après les qualifications, pas encore pour les playoffs et les finales. Quand ils arriveront, ils iront sur notre page de la Crimson Cup.`,
    faq: [
      {
        q: "Qui a remporté la Crimson Cup d'Origins TCG ?",
        a: "CoachCrono, le 25 octobre 2026 : il est remonté du tableau des perdants et a battu SouL en grande finale. Koin Games l'a annoncé sur le Discord officiel, et Origins TCG sur X.",
      },
      {
        q: "Avec quels decks CoachCrono a-t-il remporté la Crimson Cup ?",
        a: "Three Not So Little Pigs, Van Helsing et Legion of the Dead, au format Conquest. Les trois listes complètes, avec le code du jeu, sont sur la page de la Crimson Cup d'OriginsMeta.",
      },
      {
        q: "Qui étaient les finalistes de la Crimson Cup ?",
        a: "CoachCrono (premier), SouL (deuxième), Felixnxx (troisième) et OrdinaryHarry (quatrième). Trois des quatre sont italiens : CoachCrono, SouL et Felixnxx.",
      },
      {
        q: "Qu'a gagné CoachCrono ?",
        a: "La carte promo Dracula 1/1, deux cases de boîtes de boosters et 1 500 dollars, selon le visuel officiel du vainqueur.",
      },
    ],
  },
  "crimson-cup-meta-report-emea-1-amer-2": {
    title: "Meta Report de la Crimson Cup : Van Helsing toujours la plus bannie, King Arthur divise Europe et Amériques",
    metaTitle: "Crimson Cup d'Origins TCG : chiffres EMEA #1 et AMER #2",
    description:
      "Crimson Cup d'Origins TCG, EMEA #1 et AMER #2 selon Koin : Van Helsing bannie à 51,1 % et 48,4 %, King Arthur à 6,3 % en Europe, 24 % aux Amériques.",
    summary:
      "Koin Games a publié les chiffres officiels de deux autres qualifications de la Crimson Cup, l'EMEA #1 et l'AMER #2. Van Helsing est à nouveau la Légendaire la plus bannie (51,1 % et 48,4 %), Three Not So Little Pigs à nouveau la plus apportée et Baby Bear à nouveau la carte la plus jouée. La nouveauté, c'est King Arthur : bannie 6,3 % des fois en Europe, 24 % dans les Amériques. Notre page de la Crimson Cup met désormais toutes les qualifications côte à côte.",
    highlights: [
      { label: "Van Helsing, bannie partout", text: "la plus bannie dans les trois qualifications, 51,1 % à l'EMEA #1 et 48,4 % à l'AMER #2", anchor: "bans" },
      { label: "King Arthur divise les régions", text: "6,3 % de bans en Europe, 22,7 % et 24 % dans les deux qualifications des Amériques", anchor: "king-arthur" },
      { label: "Robin Hood fait peur désormais", text: "bannie 11,8 % des fois à l'AMER #1, puis presque une fois sur cinq", anchor: "robin-hood" },
      { label: "Pigs, à nouveau la plus apportée", text: "environ un quart des decks, et un peu plus bannie à chaque fois", anchor: "apportees" },
      { label: "Baby Bear première dans les trois", text: "50,1 % et 46,1 % ; Bagheera et Stroke of Midnight entrent dans le top 20", anchor: "cartes" },
      { label: "Toutes les qualifications côte à côte", text: "une nouvelle section de notre page de la Crimson Cup", anchor: "page" },
    ],
    body: `## Deux qualifications de plus, les mêmes tableaux {#chiffres}

Après l'EMEA #1 (20 octobre) et l'AMER #2 (21 octobre), Koin Games a publié sur son Discord officiel les deux mêmes tableaux qu'après la première qualification : la phase de ban de chaque Légendaire et les 20 cartes les plus jouées dans les decks remis. Avec trois qualifications sur cinq, les chiffres peuvent désormais être comparés : ce qui tient d'une qualification à l'autre et ce qui change entre l'Europe et les Amériques. Pour la première, l'AMER #1, voyez notre [Meta Report du 20 octobre](/fr/news/crimson-cup-meta-report-amer-1).

## Van Helsing première, Merlin deuxième, trois fois sur trois {#bans}

Le ban rate indique combien de fois une Légendaire a été bannie sur les fois où un adversaire l'a trouvée au ban (les listes restent cachées jusqu'au top 4, donc au ban vous ne voyez que les Légendaires : [les règles](/fr/news/crimson-cup-format-check-in#listes)).

| Légendaire | AMER #1 | EMEA #1 | AMER #2 |
|---|---|---|---|
| Van Helsing | 44,4 % | 51,1 % | 48,4 % |
| Merlin | 42,2 % | 48,6 % | 47,5 % |
| Three Not So Little Pigs | 32,8 % | 34,9 % | 36,1 % |
| Dorothy | 23,1 % | 10,0 % | 33,3 % |
| King Arthur | 22,7 % | 6,3 % | 24,0 % |
| Robin Hood | 11,8 % | 19,6 % | 18,6 % |
| Mulan | 20,3 % | 15,3 % | 14,0 % |
| Legion of the Dead | 19,2 % | 15,4 % | 10,6 % |
| Queen of Hearts | 21,0 % | 8,0 % | 12,0 % |
| Dracula | 14,1 % | 14,5 % | 9,2 % |
| Wicked Stepmother | 11,1 % | 0 % | 8,3 % |

Van Helsing a été bannie 139 fois sur 272 à l'EMEA #1 et 90 fois sur 186 à l'AMER #2 : en Europe, plus d'une fois sur deux. Merlin est deuxième dans les trois qualifications, alors qu'elle est dans moins d'un deck sur dix. Dorothy et Wicked Stepmother ont été vues au ban moins de 30 fois par qualification (9 fois pour Dorothy à l'AMER #2) : leurs chiffres varient beaucoup et disent peu de chose.

## King Arthur : bannie dans les Amériques, presque jamais en Europe {#king-arthur}

Le plus grand écart entre les qualifications, c'est King Arthur : bannie 15 fois sur 66 à l'AMER #1 (22,7 %), 4 sur 63 à l'EMEA #1 (6,3 %) et 18 sur 75 à l'AMER #2 (24,0 %). Les échantillons sont comparables, ce n'est donc pas du bruit : dans les deux qualifications des Amériques, les joueurs l'ont bannie environ une fois sur quatre, en Europe presque jamais. Queen of Hearts montre un écart plus petit dans le même sens (21,0 % et 12,0 % dans les Amériques, 8,0 % en Europe). Notre lecture : dans les Amériques, le deck de King Arthur fait plus peur ; l'EMEA #2 dira si l'Europe le voit autrement.

## Robin Hood n'est plus la moins redoutée {#robin-hood}

Après l'AMER #1, Robin Hood était la moins bannie des Légendaires vues au moins 30 fois (11,8 %). Lors des deux qualifications suivantes, elle a été bannie presque une fois sur cinq : 20 fois sur 102 à l'EMEA #1 et 8 sur 43 à l'AMER #2. Les moins redoutées sont maintenant d'autres Légendaires : King Arthur en Europe (6,3 %), Dracula (9,2 %) et Legion of the Dead (10,6 %) à l'AMER #2. Legion est bannie de moins en moins (19,2 %, 15,4 %, 10,6 %) alors qu'elle reste dans environ un deck sur dix.

## Pigs, la plus apportée, et un peu plus bannie à chaque fois {#apportees}

Part des decks du tableau de Koin avec chaque Légendaire :

| Légendaire | AMER #1 | EMEA #1 | AMER #2 |
|---|---|---|---|
| Three Not So Little Pigs | 23,3 % | 23,4 % | 24,0 % |
| Van Helsing | 18,7 % | 19,7 % | 20,1 % |
| Legion of the Dead | 9,3 % | 9,7 % | 9,8 % |
| Merlin | 9,8 % | 9,7 % | 9,0 % |
| Dracula | 7,4 % | 5,8 % | 7,2 % |
| Mulan | 6,7 % | 8,3 % | 7,0 % |
| King Arthur | 6,4 % | 5,7 % | 6,5 % |
| Robin Hood | 7,2 % | 7,7 % | 6,5 % |
| Queen of Hearts | 6,5 % | 6,7 % | 6,5 % |
| Dorothy | 3,2 % | 2,3 % | 2,2 % |
| Wicked Stepmother | 1,5 % | 0,9 % | 1,2 % |

Three Not So Little Pigs est dans presque un deck sur quatre à chaque qualification (216 decks à l'EMEA #1, 214 à l'AMER #2), et son ban rate monte à chaque fois : 32,8 %, 34,9 %, 36,1 %. Pigs et Van Helsing ensemble sont dans plus de quatre decks sur dix. L'ordre des autres bouge à peine : le méta du tournoi est stable.

## Les cartes : Baby Bear d'abord, 15 cartes toujours dans le top 20 {#cartes}

Part de tous les decks remis qui contiennent la carte, telle que Koin la publie, dans l'ordre de l'AMER #2. Un tiret signifie que la carte n'est pas dans le top 20 de cette qualification : ce n'est pas zéro, et nous ne l'estimons pas.

| # | Carte | AMER #2 | EMEA #1 | AMER #1 |
|---|---|---|---|---|
| 1 | Baby Bear | 46,1 % | 50,1 % | 47,2 % |
| 2 | Mind Palace | 33,8 % | 33,0 % | 31,7 % |
| 3 | Spellbook | 32,5 % | 32,5 % | 32,4 % |
| 4 | Roo | 31,3 % | 32,6 % | 33,7 % |
| 5 | Trash for Treasure | 29,0 % | 31,0 % | 29,9 % |
| 6 | Golden Egg | 27,9 % | 29,3 % | 30,2 % |
| 7 | Ali Baba | 26,9 % | 28,8 % | 28,2 % |
| 8 | Scarecrow | 25,9 % | 25,6 % | 22,1 % |
| 9 | Dark Omen | 25,7 % | 28,7 % | 27,4 % |
| 10 | Impundulu | 24,7 % | 21,1 % | 22,3 % |
| 11 | Bagheera | 23,5 % | 22,7 % | — |
| 12 | Tin Woodman | 23,3 % | 25,4 % | 21,6 % |
| 13 | Sandman | 23,2 % | 22,8 % | 23,9 % |
| 14 | Mummy | 22,2 % | 26,6 % | 24,9 % |
| 15 | Bullseye | 21,8 % | — | 21,6 % |
| 16 | Defense Matrix | 21,2 % | — | 22,1 % |
| 17 | Forbidden Knowledge | 21,1 % | 23,2 % | 22,3 % |
| 18 | En Passant | 21,0 % | 23,5 % | 21,7 % |
| 19 | Shahrazad | 20,8 % | — | 20,3 % |
| 20 | Stroke of Midnight | 20,5 % | 23,1 % | — |

Baby Bear est la carte la plus jouée dans les trois qualifications, et en Europe elle est dans la moitié des decks (50,1 %). Spellbook ne bouge pas (32,4 %, 32,5 %, 32,5 %). Quinze cartes sont dans le top 20 de chaque qualification. Bagheera et Stroke of Midnight sont entrées à l'EMEA #1 et sont restées à l'AMER #2 ; à l'EMEA #1, le top 20 comptait aussi Obliterate (23,8 %), Jekyll (21,2 %) et Reinforcements (21,0 %), qui ne sont pas dans le tableau de l'AMER #2.

## Ce que cela change pour l'APAC et l'EMEA #2 {#prochaines}

Les deux dernières qualifications, l'APAC et l'EMEA #2, se jouent le 22 octobre. Notre lecture :

- Van Helsing et Merlin sont bannies presque une fois sur deux partout : ceux qui les apportent doivent s'attendre à jouer avec leurs deux autres decks ;
- Pigs est la Légendaire la plus apportée et celle qui est bannie de plus en plus : plus on l'apporte, plus elle attire le ban ;
- en Europe, King Arthur n'a presque jamais été bannie jusqu'ici : si l'EMEA #2 le confirme, c'est là-bas la Légendaire qui a le plus de chances de rester sur la table.

## Toutes les qualifications côte à côte {#page}

Notre [page de la Crimson Cup](/fr/analytics/crimson-cup) a une nouvelle section, [les qualifications comparées](/fr/analytics/crimson-cup#across) : ban rate, decks apportés et cartes les plus jouées, avec une colonne par qualification, l'ensemble des qualifications et la variation d'une qualification à l'autre. La page de chaque qualification reste telle qu'elle était, avec la comparaison avec le ladder ; les fiches des cartes, comme [King Arthur](/fr/cards/king-arthur) et [Baby Bear](/fr/cards/baby-bear), affichent les chiffres de la dernière qualification.

## D'où viennent les chiffres {#sources}

- Les tableaux publiés par Koin Games sur le [Discord officiel](https://discord.gg/originstcg) après l'EMEA #1 (lus le 21 octobre 2026) et après l'AMER #2 (lus le 22 octobre 2026).
- Pour l'AMER #1, les tableaux lus le 20 octobre 2026, dans notre [premier Meta Report](/fr/news/crimson-cup-meta-report-amer-1).`,
    faq: [
      {
        q: "Quelle Légendaire est la plus bannie dans la Crimson Cup ?",
        a: "Van Helsing, dans les trois qualifications qui ont des chiffres officiels : 44,4 % à l'AMER #1, 51,1 % à l'EMEA #1 et 48,4 % à l'AMER #2, selon Koin Games. Merlin est deuxième à chaque fois (42,2 %, 48,6 %, 47,5 %).",
      },
      {
        q: "Le méta de la Crimson Cup est-il différent en Europe et dans les Amériques ?",
        a: "Pour l'essentiel, non : ce sont les mêmes Légendaires qui sont bannies et apportées, et Baby Bear est la carte la plus jouée partout. L'exception, c'est King Arthur, bannie 6,3 % des fois à l'EMEA #1 contre 22,7 % et 24,0 % dans les deux qualifications des Amériques.",
      },
      {
        q: "Où voir les chiffres de chaque qualification de la Crimson Cup ?",
        a: "Sur notre page de la Crimson Cup dans Analytics : un onglet par qualification, avec les tableaux de Koin et la comparaison avec le ladder, et une section qui met toutes les qualifications côte à côte.",
      },
    ],
  },
  "crimson-cup-meta-report-amer-1": {
    title: "Meta Report de la Crimson Cup : Van Helsing la plus bannie, Pigs la plus apportée à l'AMER #1",
    metaTitle: "Meta Report de la Crimson Cup d'Origins TCG : AMER #1",
    description:
      "Crimson Cup d'Origins TCG, l'AMER #1 dans les chiffres officiels de Koin : Van Helsing bannie à 44,4 %, Pigs dans 168 decks, Baby Bear à 47,2 % et le ladder.",
    summary:
      "Koin Games a publié les premiers chiffres officiels de la Crimson Cup, issus de la qualification AMER #1 : quelles Légendaires ont été bannies, lesquelles les joueurs ont apportées et les cartes les plus jouées. Van Helsing est la plus bannie (44,4 %), Three Not So Little Pigs la plus apportée (168 decks) et Baby Bear est dans 47,2 % des decks. Tous les chiffres, qualification par qualification et à côté du ladder, sont sur notre nouvelle page de la Crimson Cup.",
    highlights: [
      { label: "Van Helsing, celle à bannir", text: "bannie 44,4 % des fois où elle a été vue, Merlin juste derrière à 42,2 %", anchor: "bans" },
      { label: "Pigs, la plus apportée", text: "168 decks, 23,3 % des decks remis, et quand même bannie 32,8 %", anchor: "apportees" },
      { label: "Robin Hood, la moins redoutée", text: "bannie seulement 11,8 %, pourtant parmi les plus fortes en ladder", anchor: "robin-hood" },
      { label: "Baby Bear dans presque la moitié des decks", text: "47,2 %, puis Roo, Spellbook et Mind Palace", anchor: "cartes" },
      { label: "Tournoi et ladder", text: "Pigs et Van Helsing plus apportées qu'elles ne sont jouées, Legion l'inverse", anchor: "ladder" },
      { label: "Une page pour la Crimson Cup", text: "les chiffres de Koin qualification par qualification, dans Analytics et sur les fiches des cartes", anchor: "page" },
    ],
    body: `## Les chiffres publiés par Koin {#chiffres}

Après la première qualification de la Crimson Cup, l'AMER #1 du 19 octobre, Koin Games a publié sur son Discord officiel deux tableaux : la phase de ban de chaque Légendaire et les cartes les plus jouées dans les decks remis. Ce sont des totaux : les listes restent cachées jusqu'au top 4 ([les règles](/fr/news/crimson-cup-format-check-in#listes)), ils ne montrent donc pas les listes une par une, mais ils disent ce que les joueurs ont redouté et ce en quoi ils ont eu confiance. Nous les avons réunis, à côté du ladder, sur une nouvelle page : [les chiffres de la Crimson Cup](/fr/analytics/crimson-cup).

## Le ban : Van Helsing d'abord, Merlin juste derrière {#bans}

Dans la Crimson Cup, vous ne voyez que les trois Légendaires de l'adversaire, puis vous bannissez un de ses decks. Le ban rate indique combien de fois une Légendaire a été bannie sur les fois où un adversaire l'a trouvée au ban.

| Légendaire | Ban rate | Bannie / vue | Decks | Tour le plus avancé |
|---|---|---|---|---|
| Van Helsing | 44,4 % | 96/216 | 135 | 4 |
| Merlin | 42,2 % | 38/90 | 71 | 4 |
| Three Not So Little Pigs | 32,8 % | 86/262 | 168 | 4 |
| Dorothy | 23,1 % | 6/26 | 23 | 4 |
| King Arthur | 22,7 % | 15/66 | 46 | 4 |
| Queen of Hearts | 21,0 % | 13/62 | 47 | 4 |
| Mulan | 20,3 % | 13/64 | 48 | 4 |
| Legion of the Dead | 19,2 % | 19/99 | 67 | 4 |
| Dracula | 14,1 % | 9/64 | 53 | 4 |
| Robin Hood | 11,8 % | 8/68 | 52 | 4 |
| Wicked Stepmother | 11,1 % | 1/9 | 11 | 3 |

Van Helsing a été bannie presque une fois sur deux. La surprise, c'est Merlin : beaucoup moins apportée (71 decks), mais quand elle était là, elle a été bannie 42,2 % des fois, alors qu'en ladder elle gagne 48,1 %. Dix Légendaires sur onze ont eu un deck au tour 4, celui des 32 qualifiés : seule Wicked Stepmother s'est arrêtée au tour 3.

## Pigs, la plus apportée {#apportees}

Three Not So Little Pigs est dans 168 decks, 23,3 % de ceux comptés dans le tableau de Koin : presque un deck sur quatre, plus que toute autre Légendaire. Elle est quand même bannie 32,8 % des fois, donc ceux qui l'apportent doivent souvent gagner avec les deux autres. Suivent Van Helsing avec 135 decks (18,7 %), puis Merlin (71) et Legion of the Dead (67) ; tout en bas, Dorothy (23) et Wicked Stepmother (11).

## Robin Hood, la moins redoutée {#robin-hood}

Robin Hood est la moins bannie des Légendaires vues au moins 30 fois : 8 bans sur 68, soit 11,8 %. Pourtant, en ladder, c'est l'une des trois plus fortes : elle gagne 60,6 %, à côté de Pigs (60,7 %) et Van Helsing (59,8 %), et dans notre [Meta Report du 19 octobre](/fr/news/meta-report-2026-10-19#triangle) c'était celle qui bat Van Helsing. Dans le tournoi, elle a été moins apportée (52 decks, 7,2 %) et presque jamais bannie. Notre lecture : en ce moment, c'est la Légendaire qui reste le plus souvent sur la table.

## Les cartes dans presque la moitié des decks {#cartes}

Part de tous les decks remis qui contiennent la carte, telle que Koin l'a publiée : elle compte tous les inscrits, pas seulement ceux qui ont joué un match.

| # | Carte | Part des decks | Decks |
|---|---|---|---|
| 1 | Baby Bear | 47,2 % | 341 |
| 2 | Roo | 33,7 % | 244 |
| 3 | Spellbook | 32,4 % | 234 |
| 4 | Mind Palace | 31,7 % | 229 |
| 5 | Golden Egg | 30,2 % | 218 |
| 6 | Trash for Treasure | 29,9 % | 216 |
| 7 | Ali Baba | 28,2 % | 204 |
| 8 | Dark Omen | 27,4 % | 198 |
| 9 | Mummy | 24,9 % | 180 |
| 10 | Sandman | 23,9 % | 173 |
| 11 | Impundulu | 22,3 % | 161 |
| 12 | Forbidden Knowledge | 22,3 % | 161 |
| 13 | Scarecrow | 22,1 % | 160 |
| 14 | Defense Matrix | 22,1 % | 160 |
| 15 | En Passant | 21,7 % | 157 |
| 16 | Bullseye | 21,6 % | 156 |
| 17 | Tin Woodman | 21,6 % | 156 |
| 18 | Reinforcements | 21,3 % | 154 |
| 19 | Obliterate | 20,9 % | 151 |
| 20 | Shahrazad | 20,3 % | 147 |

Baby Bear était déjà la carte la plus jouée du patch 0.7 en ladder, et dans le tournoi elle est dans presque la moitié des decks. Koin publie les 20 premières : les autres cartes ne sont pas dans le tableau et nous ne les estimons pas.

## Tournoi et ladder {#ladder}

À côté du ladder, c'est-à-dire des parties enregistrées avec OriginsMeta Tracker sur le patch 0.7 (lues le 20 octobre), les écarts disent ce en quoi les joueurs ont confiance quand ça compte :

- **Pigs et Van Helsing** sont plus apportées au tournoi qu'elles ne sont jouées en ladder : 23,3 % des decks contre 17,4 % des apparitions en ladder, et 18,7 % contre 13,2 %.
- **Legion of the Dead** fait l'inverse : 15,3 % en ladder, 9,3 % des decks du tournoi ; Dracula 10,6 % contre 7,4 %.
- Parmi les cartes, ce sont **Obliterate** (34,9 % en ladder, 20,9 % dans le tournoi), **Golden Egg** et **Mummy** qui baissent le plus ; **Shahrazad** et **Scarecrow** montent. Les deux mesures sont différentes (decks remis, parties enregistrées) : comparez donc les cartes entre elles plutôt que chaque écart isolé.

## Ce que cela change pour les prochaines qualifications {#prochaines}

Notre lecture pour EMEA #1, AMER #2, APAC et EMEA #2 :

- apporter Van Helsing ou Pigs, c'est s'attendre à un ban, presque une fois sur deux pour Van Helsing : le troisième deck compte autant que les deux premiers ;
- Robin Hood est rarement bannie et, en ladder, elle bat Van Helsing : c'est la Légendaire qui a le plus de chances de rester sur la table ;
- Merlin attire des bans bien au-delà de ses résultats en ladder : dans un trio, elle peut détourner le ban de vos deux autres decks.

## Une page pour la Crimson Cup {#page}

À partir d'aujourd'hui, Analytics a une [page de la Crimson Cup](/fr/analytics/crimson-cup) avec les chiffres officiels de Koin, qualification par qualification : ban rate, decks, cartes les plus jouées et comparaison avec le ladder. Les fiches des Légendaires et des cartes les plus jouées affichent aussi leurs chiffres de la Crimson Cup, comme [Van Helsing](/fr/cards/van-helsing) et [Baby Bear](/fr/cards/baby-bear). Nous ajoutons chaque qualification quand Koin publie ses chiffres.

## D'où cela vient {#sources}

- Les tableaux publiés par Koin Games sur le [Discord officiel](https://discord.gg/originstcg) après la qualification AMER #1, lus le 20 octobre 2026.
- Le ladder : parties enregistrées avec OriginsMeta Tracker sur le patch 0.7, normales et classées ensemble, lues sur notre [page de la Crimson Cup](/fr/analytics/crimson-cup) le 20 octobre 2026.`,
    faq: [
      {
        q: "Quelle est la Légendaire la plus bannie de la Crimson Cup ?",
        a: "Van Helsing : lors de la qualification AMER #1 du 19 octobre 2026, les adversaires l'ont bannie 96 fois sur 216 (44,4 %), selon les chiffres officiels de Koin Games. Suivent Merlin à 42,2 % et Three Not So Little Pigs à 32,8 %.",
      },
      {
        q: "Quelles sont les cartes les plus jouées de la Crimson Cup ?",
        a: "Baby Bear, dans 47,2 % des decks remis pour l'AMER #1, puis Roo (33,7 %), Spellbook (32,4 %), Mind Palace (31,7 %) et Golden Egg (30,2 %). Koin publie les 20 premières.",
      },
      {
        q: "Les listes de la Crimson Cup sont-elles publiques ?",
        a: "Pas encore : elles restent cachées jusqu'au top 4. Koin publie des totaux (bans, Légendaires et cartes les plus jouées), que nous réunissons qualification par qualification sur notre page de la Crimson Cup dans Analytics.",
      },
    ],
  },
  "meta-report-2026-10-19": {
    title: "Meta Report du 19 octobre : Pigs, Van Helsing et Robin Hood en tête de la 0.7 au début de la Crimson Cup",
    metaTitle: "Meta Report d'Origins TCG du 19 octobre : le méta",
    description:
      "Le méta d'Origins TCG au 19 octobre sur 2 478 parties : le triangle Pigs, Van Helsing et Robin Hood, archétypes et cartes forts, et l'effet sur le Conquest.",
    summary:
      "Notre premier Meta Report, qui sortira chaque lundi : l'état du patch 0.7 d'après les 2 478 parties enregistrées avec OriginsMeta Tracker, le jour où commencent les qualifications de la Crimson Cup. Trois Légendaires gagnent autour de 60 % et se battent en cercle, le Contrôle est l'archétype le plus joué et la Défausse celui qui gagne le plus, et aucun patch d'équilibrage n'arrivera avant le tournoi.",
    highlights: [
      { label: "Trois Légendaires en tête", text: "Pigs 61,2 %, Van Helsing 61,0 %, Robin Hood 59,9 %", anchor: "legendaires" },
      { label: "Un triangle, pas un roi", text: "Van Helsing bat Pigs, Pigs bat Robin Hood, Robin Hood bat Van Helsing", anchor: "triangle" },
      { label: "Dracula et Legion, deux mesures", text: "sous les 50 % en comptant les deux camps, bien plus haut pour ceux qui les enregistrent", anchor: "deux-mesures" },
      { label: "Archétypes et cartes", text: "le Contrôle est le plus joué, Défausse et Swarm gagnent le plus, Obliterate conclut les parties", anchor: "archetypes" },
      { label: "Aucun patch avant la Crimson Cup", text: "et ce que disent les chiffres pour vos trois decks du Conquest", anchor: "crimson-cup" },
    ],
    body: `## Ce qu'est le Meta Report {#meta-report}

À partir d'aujourd'hui, chaque lundi, nous regardons comment bouge le méta d'Origins TCG : quelles Légendaires gagnent, quels archétypes et quelles cartes montent, ce que changent les patchs. Les chiffres viennent de notre [page Analytics](/fr/analytics), construite à partir des parties que les joueurs enregistrent avec [OriginsMeta Tracker](/fr/tracker) ; les lectures sont les nôtres, écrites avec ce que nous savons du jeu.

Voici le numéro zéro, le point de départ : patch 0.7, avec **2 478 parties** enregistrées, normales et classées ensemble. Lundi prochain, nous comparerons avec ces chiffres.

## Trois Légendaires en tête {#legendaires}

| Légendaire | Win rate | Parties |
|---|---|---|
| Three Not So Little Pigs | 61,2 % | 709 |
| Van Helsing | 61,0 % | 575 |
| Robin Hood | 59,9 % | 362 |
| Queen of Hearts | 50,3 % | 306 |
| Merlin | 45,9 % | 368 |
| Legion of the Dead | 43,6 % | 617 |
| Dracula | 43,3 % | 436 |
| Mulan | 42,3 % | 293 |
| King Arthur | 36,5 % | 197 |
| Wicked Stepmother | 28,6 % | 105 |
| Dorothy | 20,0 % | 85 |

Ici, les deux camps de chaque partie comptent, donc la moyenne est de 50 %. Pigs, Van Helsing et Robin Hood restent au-dessus de 50 % même au point le plus bas de leur fourchette ; Queen of Hearts est sur la ligne. En bas, les deux cartes que Koin a renforcées le 21 septembre, Wicked Stepmother et Dorothy, ne suffisent toujours pas à faire tourner leurs decks. Tout sur chaque Légendaire est dans notre [guide des Légendaires](/fr/guides/origins-tcg-legendaries).

## Un triangle, pas un roi {#triangle}

Les trois du haut ne se dominent pas, elles se battent en cercle :

- **Van Helsing bat Pigs**, 56 % des parties entre elles ;
- **Pigs bat Robin Hood**, 54 % (28–33 du côté de Robin Hood sur 61 parties) ;
- **Robin Hood bat Van Helsing**, 55 %.

Robin Hood est aussi le deck du match-up le plus déséquilibré du patch : **26 victoires sur 30 contre Dracula**. Notre lecture : il n'y a pas un meilleur deck à copier, il y a un cercle dans lequel choisir, et dans un format à trois decks, cela pèse lourd.

## Dracula et Legion : deux mesures qui ne collent pas {#deux-mesures}

Dracula (43,3 %) et Legion of the Dead (43,6 %) sont parmi les plus jouées et, en comptant les deux camps, sous les 50 %. Mais si l'on regarde seulement les decks de ceux qui enregistrent leurs parties, les deux mêmes Légendaires gagnent bien plus : le 18 octobre, Dracula était à 75,9 % et Legion à 74,0 % de ce côté. Jusqu'à la version 0.4.7 du 14 octobre, le Tracker enregistrait aussi les parties contre les bots, et Dracula est le boss des missions de la démo : une partie de ces « défaites de Dracula » étaient probablement des bots. Tant que l'échantillon n'est pas nettoyé, aucune des deux mesures ne se lit seule, et nous ne dirons pas que ces deux decks sont faibles.

## Archétypes et cartes {#archetypes}

Archétypes et cartes ne comptent que les decks de ceux qui enregistrent, qui gagnent 66,0 % de leurs parties : on les lit les uns par rapport aux autres, pas par rapport à 50 %.

- Le **Contrôle** est l'archétype le plus joué (38 % des parties) et gagne 66,7 %, pile dans la moyenne.
- La **Défausse** (75,7 %, 210 parties) et le **Swarm** (75,6 %, 127) gagnent le plus ; le **Midrange** (63,1 %, 33 % des parties) et le **Combo** (61,4 %) sont en dessous.
- **Baby Bear** est dans 53 % des decks enregistrés : la carte la plus jouée du patch.
- **Obliterate**, quand elle est jouée, gagne 87,3 % du temps, vers la manche 8 : c'est la carte qui conclut les parties.
- **Wicked Stepsisters** passe de 26,7 % dans le deck à 64,5 % quand elle est jouée : une carte de situation qui gagne quand elle trouve son moment, pas une carte faible.

## Patchs : rien de nouveau avant la Crimson Cup {#patch}

Le patch 0.7 du 29 septembre est le dernier patch d'équilibrage avant le tournoi, et la [démo 0.7.1 du 15 octobre](/fr/news/demo-patch-notes-0-7-1) a apporté le mode classé mais aucun changement d'équilibrage, donc ses parties comptent comme 0.7. Dans son AMA du 2 octobre, Koin a dit que les cartes ne seront pas touchées avant la Crimson Cup : en cas de problème grave, la carte est bannie. Le méta décrit ici est donc celui du tournoi.

## Ce que cela veut dire pour la Crimson Cup {#crimson-cup}

Notre lecture pour ceux qui apportent trois decks au [Conquest](/fr/guides/origins-tcg-conquest), où l'adversaire en bannit un :

- deux decks du triangle sont une base solide, mais quelle que soit la paire choisie, l'un des trois bat l'un des vôtres ;
- le troisième deck bouche ce trou : contre Pigs, Van Helsing ; contre Van Helsing, Robin Hood ;
- le ban est la décision qui pèse le plus : cherchez son deck qui bat deux des vôtres, pas le plus fort dans l'absolu.

Le calendrier des qualifications et où les regarder sont dans l'[article du jour](/fr/news/crimson-cup-qualifiers-where-to-watch).

## Comment nous lisons les chiffres {#methode}

- Source : parties enregistrées avec OriginsMeta Tracker sur le patch 0.7, normales et classées ensemble ; lues le 19 octobre 2026.
- Les Légendaires et les match-ups comptent les deux joueurs ; les decks, les archétypes et les cartes seulement ceux qui enregistrent.
- Les classements utilisent le win rate prudent, le bas de la fourchette probable, si bien que 300 parties comptent plus que 30.
- Chaque chiffre est sur la [page Analytics](/fr/analytics), mise à jour toutes les cinq minutes. Si vous jouez, enregistrez vos parties : plus il y en a, plus le report de lundi prochain sera juste.`,
    faq: [
      {
        q: "Quelle est la Légendaire la plus forte d'Origins TCG en ce moment ?",
        a: "Au 19 octobre 2026, patch 0.7, trois Légendaires gagnent autour de 60 % en comptant les deux camps de chaque partie : Three Not So Little Pigs (61,2 %), Van Helsing (61,0 %) et Robin Hood (59,9 %). Elles se battent en cercle, donc aucune n'est la meilleure contre toutes.",
      },
      {
        q: "D'où viennent les chiffres du Meta Report ?",
        a: "Des parties que les joueurs enregistrent avec OriginsMeta Tracker, notre application Windows, affichées sur la page Analytics d'OriginsMeta. Les Légendaires et les match-ups comptent les deux joueurs ; les decks, les archétypes et les cartes seulement ceux qui enregistrent.",
      },
      {
        q: "Y aura-t-il un patch d'équilibrage avant la Crimson Cup ?",
        a: "Non. Le patch 0.7 du 29 septembre 2026 est le dernier patch d'équilibrage avant le tournoi, et Koin a dit que les cartes ne seront pas touchées avant la Crimson Cup : une carte avec un problème grave serait bannie.",
      },
    ],
  },
  "crimson-cup-qualifiers-where-to-watch": {
    title: "Qualifications de la Crimson Cup : dates et horaires, où les regarder et Broadcasting OM pour les streamers",
    metaTitle: "Crimson Cup d'Origins TCG : dates, horaires, où la voir",
    description:
      "Qualifications de la Crimson Cup d'Origins TCG du 19 au 22 octobre : dates, horaires, check-in, où les voir sur Twitch et Broadcasting OM, notre overlay.",
    summary:
      "La Crimson Cup commence ce soir, 19 octobre, avec la qualification AMER à 19:00 EST : cinq qualifications jusqu'au 22 octobre, puis les playoffs le 24 et les finales le 25. Koin Games diffuse chaque événement sur sa chaîne Twitch officielle, qui apparaît aussi sur l'accueil d'OriginsMeta pendant le direct, et tout le monde peut faire du co-streaming. Pour ceux qui le font, nous avons créé Broadcasting OM : un overlay gratuit pour OBS avec les noms, le score, les trois decks et les cartes restantes de chaque liste.",
    highlights: [
      { label: "Cinq qualifications, du 19 au 22 octobre", text: "la première est AMER ce soir à 19:00 EST, la dernière EMEA jeudi à 19:00 CEST", anchor: "calendrier" },
      { label: "Check-in et inscriptions", text: "le check-in ouvre deux heures avant et ferme cinq minutes avant le début, avec vos decks", anchor: "check-in" },
      { label: "Où les regarder", text: "la chaîne Twitch officielle de Koin, sur notre accueil pendant le direct, et les co-streams des créateurs", anchor: "ou-regarder" },
      { label: "Broadcasting OM", text: "notre overlay gratuit pour diffuser un match : noms, score, trois decks, cartes restantes, sponsors", anchor: "broadcasting-om" },
      { label: "L'installer dans OBS", text: "un panneau de contrôle et une source navigateur, en cinq minutes", anchor: "obs" },
    ],
    body: `## Dates et horaires des qualifications {#calendrier}

La Crimson Cup, le tournoi de Koin Games pour le Steam Next Fest, commence ce soir. Il y a cinq qualifications de 512 places chacune, ouvertes à tous quel que soit le pays, et 32 joueurs se qualifient dans chacune :

| Jour | Heure officielle | Région |
|---|---|---|
| Lundi 19 octobre | 19:00 EST | AMER (ajoutée le 5 octobre) |
| Mardi 20 octobre | 19:00 CEST | EMEA |
| Mercredi 21 octobre | 21:00 EST | AMER |
| Jeudi 22 octobre | 19:00 SGT | APAC |
| Jeudi 22 octobre | 19:00 CEST | EMEA (ajoutée le 5 octobre, clôt les qualifications) |

Aux 160 qualifiés s'ajoutent 96 wild cards : 256 joueurs aux **playoffs du samedi 24 octobre à 10:00 EST** (16:00 CEST, 22:00 SGT), dont quatre atteignent les **finales du dimanche 25 octobre à 10:00 EST**. Les horaires sont ceux du visuel officiel de Koin, sans conversion de notre part. Les prix, avec la carte promo Dracula 1/1, sont dans notre [article sur les prix et les qualifications](/fr/news/crimson-cup-prizepool-qualifiers#prix).

## Check-in, inscriptions et format {#check-in}

- **Inscriptions** sur le [Discord officiel](https://discord.gg/originstcg). Vous pouvez vous inscrire à plus d'une qualification, mais Koin demande de ne le faire que pour celles auxquelles vous pouvez vraiment participer.
- **Check-in** : il ouvre deux heures avant chaque qualification et ferme cinq minutes avant le début, en même temps que la remise des decks : si vous le manquez, vous ne jouez pas ([les règles](/fr/news/crimson-cup-format-check-in#check-in)).
- **Format** : [Conquest](/fr/guides/origins-tcg-conquest) à trois decks, matchs au meilleur des trois manches, listes cachées jusqu'au top 4 (lors du ban, vous ne voyez que la Légendaire), grande finale au meilleur des cinq. Sept lieux sont hors du pool : la liste est dans l'[article sur les prix](/fr/news/crimson-cup-prizepool-qualifiers#lieux).
- La page 8 du règlement explique comment gérer les problèmes techniques et le suivi des decks : lisez-la avant votre premier match ([ce qui a changé le 14 octobre](/fr/news/playtest-closing-crimson-cup-twitch#reglement)).

Si vous choisissez encore vos trois decks, partez des [decks de tournoi](/fr/decks/tournament) et du [deck builder](/fr/deck-builder), qui vérifie tout seul la règle du Conquest.

## Où regarder les matchs {#ou-regarder}

- **La chaîne Twitch officielle de Koin**, [twitch.tv/originstcg](https://www.twitch.tv/originstcg) : Koin a annoncé le 14 octobre qu'elle y diffusera tous les événements de la Crimson Cup.
- **L'[accueil d'OriginsMeta](/fr)** : quand la chaîne officielle est en direct sur Origins TCG, son direct prend la place de notre slider, qui revient à la fin du direct.
- **Les co-streams des créateurs** : Koin permet à chacun de faire du co-streaming de la Crimson Cup ou de diffuser ses propres matchs. Notre [page Live](/fr/live) montre les créateurs en direct sur Origins TCG à ce moment-là, avec leur lecteur.

## Broadcasting OM : notre overlay pour diffuser un match {#broadcasting-om}

Si vous faites du co-streaming de la Crimson Cup, ou si vous commentez votre propre tournoi, OriginsMeta vous offre un habillage graphique à poser sur le jeu : **Broadcasting OM**. Il tient en deux pages :

- le **panneau de contrôle**, [originsmeta.com/broadcast](https://originsmeta.com/broadcast), où vous remplissez le match ;
- l'**overlay**, [originsmeta.com/broadcast/live](https://originsmeta.com/broadcast/live), à fond transparent, prévu pour une source navigateur d'OBS en 1920 × 1080.

Ce qu'il affiche en direct :

- les **plaques des deux joueurs**, avec Deck 1, 2 et 3 et un point sur le deck en jeu ;
- le **score de la série**, avec le nom du tournoi, la phase (qualification, playoffs, finale) et le format (Bo1, Bo3, Bo5) ;
- les **listes des decks**, à gauche, à droite ou masquées, avec les **exemplaires restants** de chaque carte : dans le panneau, un clic sur la carte marque un exemplaire joué, et « Next game » les remet tous ;
- la **carte entière au survol**, avec coût, puissance, santé, type et texte dans la langue de l'overlay (anglais, italien, espagnol ou français), et un bouton **Copier le deck** avec le code du jeu ;
- un **espace sponsor** facultatif, qui alterne avec le score (par défaut 20 secondes de score et 7 de sponsor, réglables), avec jusqu'à trois logos ou bannières à importer ;
- la mention « non affilié à Koin Games », toujours à l'écran.

Le match se remplit de quatre façons : avec le tag d'un tournoi de l'[organisateur de tournois d'OriginsMeta](/fr/tournaments) (OM-XXXX), avec le lien d'un [deck de tournoi](/fr/decks/tournament) publié sur le site, en collant le code du deck du jeu, ou à la main. « Demo match » charge un exemple pour l'essayer (le panneau est en anglais ou en italien).

**Une règle de la Crimson Cup à respecter** : les listes sont cachées jusqu'au top 4. D'ici là, gardez les listes masquées et n'utilisez que les plaques et le score ; à partir du top 4, vous pouvez les afficher.

## L'installer dans OBS {#obs}

1. Ouvrez [originsmeta.com/broadcast](https://originsmeta.com/broadcast) comme dock d'OBS : Docks → Custom Browser Docks, collez l'adresse.
2. Ajoutez l'overlay comme source : Sources → + → Navigateur, adresse [originsmeta.com/broadcast/live](https://originsmeta.com/broadcast/live), largeur 1920, hauteur 1080, au-dessus de la capture du jeu.
3. Remplissez le match dans le dock : l'overlay se met à jour en direct, puisque les deux tournent dans le même OBS.

Si l'overlay tourne ailleurs (un autre PC, un co-caster), copiez l'adresse de l'overlay depuis le panneau : elle porte l'état de ce moment-là, il faut donc la recopier après chaque modification. Pour les decks de vos propres matchs, il y a aussi la commande !deck pour le chat et l'overlay du deck, expliqués dans notre [guide pour les streamers](/fr/guides/streaming-tools).

## En test : ce qui manque encore {#en-test}

Broadcasting OM est une première version, prête à temps pour la Crimson Cup. Rien n'est enregistré sur nos serveurs : l'état, images des sponsors comprises, vit dans votre navigateur. Le public de Twitch ne peut pas encore cliquer sur l'overlay (il faut une extension Twitch, qui viendra plus tard), et le score et les exemplaires se mettent à jour à la main depuis le panneau. Si vous l'utilisez pendant les qualifications, dites-nous ce qui manque sur [notre Discord](https://discord.gg/54EctHTZzM).

## D'où ça vient {#sources}

- La publication Steam de Koin Games du 5 octobre 2026, [« Prizepool announcement & key update to our biggest tournament ever »](https://store.steampowered.com/news/app/4429430/view/1845383656394214), et son visuel officiel du calendrier.
- Les règles annoncées sur le [Discord officiel](https://discord.gg/originstcg) le 24 septembre et l'annonce de la chaîne Twitch du 14 octobre 2026.
- Broadcasting OM est un outil d'OriginsMeta, pas de Koin Games.`,
    faq: [
      {
        q: "Quand ont lieu les qualifications de la Crimson Cup ?",
        a: "Cinq qualifications du 19 au 22 octobre 2026 : AMER le lundi 19 à 19:00 EST, EMEA le mardi 20 à 19:00 CEST, AMER le mercredi 21 à 21:00 EST, APAC le jeudi 22 à 19:00 SGT et EMEA le jeudi 22 à 19:00 CEST. Playoffs le 24 octobre et finales le 25 octobre, tous deux à 10:00 EST.",
      },
      {
        q: "Où regarder la Crimson Cup ?",
        a: "Sur la chaîne Twitch officielle de Koin Games, twitch.tv/originstcg, qui diffuse chaque événement ; pendant le direct, on le voit aussi sur l'accueil d'OriginsMeta. Les créateurs peuvent faire du co-streaming, et la page Live d'OriginsMeta montre ceux qui sont en direct sur Origins TCG.",
      },
      {
        q: "Qu'est-ce que Broadcasting OM ?",
        a: "Un overlay gratuit d'OriginsMeta pour diffuser un match d'Origins TCG avec OBS : noms, score de la série, les trois decks avec les cartes restantes, aperçu des cartes, code du deck et espace sponsor. On le remplit depuis originsmeta.com/broadcast et on ajoute originsmeta.com/broadcast/live comme source navigateur. Ce n'est pas un outil de Koin Games.",
      },
    ],
  },
  "demo-patch-notes-0-7-1": {
    title: "Démo 0.7.1 d'Origins TCG : le mode classé ouvre avant le Steam Next Fest, et une centaine de bugs corrigés",
    metaTitle: "Démo 0.7.1 d'Origins TCG : le mode classé arrive",
    description:
      "Démo 0.7.1 d'Origins TCG du 15 octobre : le classé ouvre avant le Steam Next Fest, le mulligan adverse s'affiche et une centaine de bugs sont corrigés.",
    summary:
      "Le 15 octobre, Koin Games a mis à jour la démo d'Origins TCG sur Steam en version 0.7.1, le jour même de la fermeture du playtest. La grande nouveauté est le mode classé, quatre jours avant le Steam Next Fest : pour l'instant, l'échelle s'arrête au Grandmaster. La mise à jour apporte aussi un nouvel écran d'accueil et des tapis de jeu, montre combien de cartes votre adversaire a remplacées au mulligan et corrige une centaine de bugs. Aucun changement d'équilibrage : les statistiques des cartes restent celles du patch 0.7.",
    highlights: [
      { label: "Le mode classé arrive", text: "quatre jours avant le Steam Next Fest ; pour l'instant, l'échelle s'arrête au Grandmaster", anchor: "classe" },
      { label: "Missions en classé ou en PvE", text: "vous choisissez où les accomplir", anchor: "missions" },
      { label: "Le mulligan de l'adversaire", text: "vous voyez combien de cartes il a remplacées", anchor: "mulligan-adverse" },
      { label: "Nouvel écran d'accueil et tapis de jeu", text: "encore en chantier, avec un indice sur la suite", anchor: "accueil-tapis" },
      { label: "Votre langue, des bots plus rapides, une centaine de corrections", text: "plus une recherche plus futée dans la collection et de nouvelles voix", anchor: "ameliorations" },
      { label: "Problèmes connus", text: "vitesse du jeu, visuels du grading pas encore là, traductions en cours", anchor: "problemes-connus" },
      { label: "Aucun changement d'équilibrage", text: "les statistiques des cartes sur OriginsMeta ne changent pas", anchor: "ce-qui-ne-change-pas" },
    ],
    body: `## Une petite mise à jour avant le Steam Next Fest {#mise-a-jour}

Le 15 octobre, Koin Games a mis à jour la démo principale d'Origins TCG sur Steam en version 0.7.1. La publication Steam, intitulée « Ranked is here! », est sortie à 20:52 UTC ; le numéro de version figure sur l'image officielle de la mise à jour, « Steam Demo Update 0.7.1 ». « Cette mise à jour est petite », écrit l'équipe, mais elle voulait glisser dans la démo quelques corrections et fonctions avant le Steam Next Fest, qui commence le 19 octobre.

Elle arrive le jour même de la fermeture du playtest ([notre article](/fr/news/playtest-closing-crimson-cup-twitch)) : désormais, la démo est la seule build où l'on joue, et c'est aussi la build de la Crimson Cup ([notre guide du Next Fest et du tournoi](/fr/guides/steam-next-fest-2026)). Plusieurs changements sont ceux que le playtest avait reçus avec la [version 0.7.1 du 8 octobre](/fr/news/playtest-patch-notes-0-7-1) ; le mode classé, le nouvel écran d'accueil, les tapis de jeu et la langue au démarrage sont nouveaux.

## Le mode classé arrive {#classe}

« Cela fait 84 ans... mais le mode classé est enfin là ! », écrit l'équipe. Vous grimpez l'échelle et gagnez des récompenses, avec « la triste prise de conscience que tous ceux au-dessus de vous sont, on ne sait comment, meilleurs que vous à ce jeu ». Pour l'instant, l'échelle s'arrête au Grandmaster, la division la plus haute, et Koin dit qu'elle « ouvrira ces portes bientôt ».

Le 21 septembre, Koin avait écrit que le classé s'allumerait au début du Steam Next Fest : il arrive avec quatre jours d'avance. Lors de l'AMA du 2 octobre, l'équipe avait donné des dates « au crayon » : une saison du 19 octobre au 4 décembre, et un classement Grandmaster fermé pendant le festival et ouvert à partir du 27 octobre, pour que tout le monde parte en même temps ([notre article](/fr/news/building-origins-ama-design-balance#classe)). Les notes de patch confirment que le Grandmaster est fermé pour l'instant, mais elles ne disent pas si la saison compte dès aujourd'hui ou commence le 19 octobre. Le fonctionnement du classé, divisions et Points de Victoire compris, est expliqué dans [notre guide du mode classé](/fr/guides/origins-tcg-ranked).

### Missions en classé ou en PvE {#missions}

Les missions s'accomplissent désormais en PvE, depuis la section Missions, ou en PvP, depuis le classé : à vous de choisir. C'est le même choix que le playtest avait reçu le 8 octobre, après que la build du 1er octobre avait rendu les missions uniquement PvE.

## Les nouveautés {#nouveautes}

### Le mulligan de l'adversaire {#mulligan-adverse}

Pendant la phase de mulligan, vous voyez désormais combien de cartes votre adversaire a remplacées. Les joueurs l'avaient demandé sur Discord, et l'équipe dit que l'idée était si bonne qu'elle l'a mise en place dès le lendemain.

### Nouvel écran d'accueil et tapis de jeu {#accueil-tapis}

- **Écran d'accueil :** « pas mal » d'améliorations de l'interface. L'équipe parle d'un travail en cours.
- **Tapis de jeu :** l'écran d'accueil et la partie ont un nouveau tapis de jeu. « Qu'est-ce que cela pourrait bien vouloir dire pour la suite ? », ajoute l'équipe, sans en dire plus.

### Commanders, plateau et cinématique {#commanders-plateau}

- Les **Commanders**, comme les appellent les notes, disent désormais une réplique et affichent leur plaque de nom quand vous les examinez.
- **Effets sur le plateau :** cliquer sur le plateau déclenche des effets visuels et sonores. Les deux sont provisoires, et l'équipe demande de ne les juger « qu'à moitié ».
- **Cinématique d'introduction :** une cinématique d'ouverture se lance une seule fois. Elle doit encore être peaufinée, et l'équipe attend vos avis sur Discord.

## Les améliorations {#ameliorations}

### La recherche dans la collection {#recherche-collection}

La recherche dans la collection accepte des phrases de plusieurs mots, et chercher quelque chose qu'une carte invoque fait aussi apparaître la carte qui l'invoque. Sur OriginsMeta, la recherche dans les [Cartes](/fr/cards) et dans le [Deck builder](/fr/deck-builder) regarde déjà le nom et le texte des cartes.

### Émotes et voix {#emotes-voix}

- Dans le choix des émotes, vous pouvez désormais vider un emplacement, ce qui rend la composition de vos émotes un peu plus simple.
- Huck Finn et Christopher Robin ont de nouvelles voix : ils « ne sonnent plus comme des hommes d'âge mûr inquiétants ». Les joueurs l'avaient dit, et l'équipe écrit qu'en interne tout le monde disait la même chose.

### Le jeu démarre dans votre langue {#langue}

Le jeu devrait désormais démarrer dans votre langue, si votre système est réglé sur l'une de celles qu'il prend en charge. Le patch 0.7 avait porté le jeu à 13 langues ([notre article](/fr/news/patch-0-7)).

### Des bots plus rapides {#bots}

Les adversaires contrôlés par l'ordinateur ne jouent plus aussi lentement. L'équipe dit qu'il reste du travail, mais espère que la différence se sent.

### Une centaine de bugs corrigés {#bugs-corriges}

D'après le décompte de l'équipe, la mise à jour corrige une centaine de bugs. Les notes n'en donnent pas la liste.

## Problèmes connus {#problemes-connus}

- **Vitesse du jeu et animations.** Certaines choses vont plus vite, mais il reste « ENCORE beaucoup à faire » : c'est toujours l'une des plus hautes priorités de l'équipe.
- **Visuels du grading.** Ils n'ont pas trouvé place dans cette mise à jour ; Koin dit qu'il devrait avoir quelque chose à montrer « très bientôt ». Ce qu'est le grading, avec les sets et l'Alpha Edition, est expliqué dans [notre article](/fr/news/origins-sets-alpha-edition-grading).
- **Autres langues.** Si vous jouez dans une autre langue que l'anglais, les traductions sont encore en chantier et il y a beaucoup de textes provisoires.

## Ce qui ne change pas {#ce-qui-ne-change-pas}

- **Aucun changement d'équilibrage.** Les statistiques des cartes restent celles du [patch 0.7](/fr/news/patch-0-7) du 29 septembre, le dernier patch d'équilibrage avant la Crimson Cup : les pages des cartes, le [Deck builder](/fr/deck-builder) et [MetaShifting](/fr/metashifting) ne changent pas, et les decks publiés n'ont pas besoin d'être mis à jour.
- **La façon de jouer à la démo** reste la même : notre [guide pour jouer à la démo](/fr/guides/play-the-demo).

## Ce que nous ne savons pas encore {#inconnues}

- Si la saison classée compte depuis le 15 octobre ou repart le 19 octobre avec le Steam Next Fest.
- Quelles récompenses donne le classé, et quand s'ouvrent exactement les portes du Grandmaster : l'AMA disait le 27 octobre, au crayon.
- Ce qu'impliquent les nouveaux tapis de jeu.
- Quand arrivent les visuels du grading, et quels bugs ont été corrigés.

## D'où viennent ces notes {#sources}

La publication « Ranked is here! » que Koin Games a mise en ligne sur la [page Steam d'Origins TCG](https://store.steampowered.com/news/app/4429430/view/1846651706679257) le 15 octobre 2026, et son image officielle, qui donne le numéro de version 0.7.1. Les citations sont traduites par nos soins.`,
    faq: [
      {
        q: "Le mode classé est-il disponible dans la démo d'Origins TCG ?",
        a: "Oui, depuis la démo 0.7.1 du 15 octobre 2026, quatre jours avant le Steam Next Fest. Pour l'instant, l'échelle s'arrête au Grandmaster : Koin dit qu'elle ouvrira bientôt cette division, et lors de l'AMA du 2 octobre l'équipe avait noté le 27 octobre au crayon.",
      },
      {
        q: "La démo 0.7.1 change-t-elle les statistiques des cartes ?",
        a: "Non. Elle n'a aucun changement d'équilibrage : les statistiques des cartes restent celles du patch 0.7 du 29 septembre 2026, le dernier patch d'équilibrage avant la Crimson Cup, et les pages des cartes d'OriginsMeta ne changent pas.",
      },
      {
        q: "Les parties classées comptent-elles pour les missions dans la démo d'Origins TCG ?",
        a: "Oui. Depuis la démo 0.7.1, les missions s'accomplissent en PvP depuis le classé, ou en PvE depuis la section Missions.",
      },
    ],
  },
  "originsmeta-one-month": {
    title: "Il y a un mois, à une heure du matin : OriginsMeta fête ses trente jours",
    metaTitle: "Origins TCG : OriginsMeta a un mois, merci",
    description:
      "OriginsMeta, le site fan d'Origins TCG, a un mois : 6 800 visiteurs, 1 900 codes de decks copiés, quatre langues et la suite. Merci à vous.",
    summary:
      "Le 15 septembre, à une heure du matin, nous avons mis OriginsMeta en ligne. Nous pensions avoir fait une base de données de cartes avec un deck builder. Un mois plus tard, nous voilà avec des milliers de personnes passées par ici, quatre langues, une application qui enregistre les parties et une Crimson Cup qui approche. Voici notre merci, avec quelques chiffres et quelques promesses.",
    highlights: [
      { label: "Un soir de septembre", text: "une idée le 14 septembre, le site en ligne à une heure du matin, le premier deck de la communauté l'après-midi", anchor: "debut" },
      { label: "Vos chiffres", text: "plus de 6 800 personnes, 47 000 pages, 1 900 codes de decks copiés, 850 parties enregistrées", anchor: "chiffres" },
      { label: "Ce que nous avons construit", text: "la moitié est née d'un message sur Discord ou d'un retour", anchor: "outils" },
      { label: "Et maintenant ?", text: "le Steam Next Fest, la Crimson Cup, la première tier list OriginsMeta, le Kickstarter et une extension Twitch", anchor: "la-suite" },
      { label: "Merci, vraiment", anchor: "merci" },
    ],
    body: `## Un soir de septembre {#debut}

OriginsMeta est né d'une note sur un téléphone, le soir du 14 septembre : « idée de site ». Nous avons acheté le domaine la nuit même. À une heure du matin, la première version était en ligne, à huit heures et demie il y avait le deck builder, et dans l'après-midi la base de données des cartes était complète.

À 17 h 30, il s'est passé ce qui nous a fait comprendre que nous avions peut-être bien fait : Luigi « [Davdas](/fr/authors/davdas) » Ragoni a publié le premier deck de la communauté, Healing Healsing. Un site de decks sans decks, c'est une vitrine vide, mais à partir de ce moment notre site a commencé à fonctionner : la vitrine ne resterait plus jamais vide.

## Ce que vous nous avez offert en trente jours {#chiffres}

Nous ne nous attendions pas à ces chiffres. Nous ne voulons pas vous dire s'ils sont grands ou petits : nous voulons vous dire que ce sont « nos » chiffres, ceux de toute la communauté.

- Plus de 6 800 personnes sont passées par ici, et à ce jour plus de 47 000 pages ont été ouvertes. Les meilleurs jours, vous étiez plus de 350 utilisateurs uniques à visiter le site.
- 1 900 fois, vous avez copié le code d'un deck pour l'emporter dans le jeu. C'est le chiffre auquel nous tenons le plus : il veut dire que le site aide les joueurs à jouer.
- Vous nous lisez surtout depuis l'Italie (45 %), mais aussi depuis les États-Unis (14 %), l'Espagne (6 %), la France (5 %), l'Allemagne (4 %), Singapour (4 %) et le Brésil (2 %), et chaque jour des personnes d'autres pays nous rejoignent.

C'est pour cela que l'espagnol est arrivé fin septembre et le français le 8 octobre.

Il y a plus de 60 [decks](/fr/decks) dans la base de données, et avec [OriginsMeta Tracker](/fr/tracker) vous avez enregistré plus de 850 parties, qui façonnent aujourd'hui toutes les données de notre [Analytics](/fr/analytics).

Derrière tout cela, il y a aussi plus de 400 mises à jour du site, 122 cartes vérifiées une à une dans le jeu et pas mal de nuits blanches.

## Ce que nous avons construit {#outils}

En relisant les notes de ce mois, ce qui saute aux yeux, c'est que la moitié des fonctions du site, le Tracker, Analytics et beaucoup d'autres idées, sont nées d'un message sur Discord ou d'un retour. Nous ne vous en serons jamais assez reconnaissants ! Continuez comme ça !

## Et maintenant ? {#la-suite}

Les deux prochaines semaines sont les plus importantes depuis qu'Origins existe, et nous voulons y être.

- À partir du 19 octobre, c'est le Steam Next Fest, avec la partie classée et la Crimson Cup. Nous suivrons le tournoi jour après jour : le calendrier est dans le [guide du Next Fest](/fr/guides/steam-next-fest-2026).
- Après la Crimson Cup sortira la première [tier list](/fr/tier-list) OriginsMeta, faite sur les résultats du tournoi et non sur nos opinions.
- Le 27 octobre commence le [Kickstarter de l'Alpha Edition](/fr/guides/origins-tcg-kickstarter), et nous vous le raconterons ici.
- Petit spoiler : nous travaillons jour et nuit sur notre premier overlay pour Twitch, une extension qui vous permettra de voir quand vous voulez le deck et les cartes de votre streamer préféré, en direct pendant ses parties.
- Plus tard, sans dates parce que nous ne voulons pas promettre ce que nous ne savons pas encore tenir : un site plus pratique sur téléphone et tablette, peut-être une application dédiée ? Laissez-nous cuisiner !

## Merci, vraiment {#merci}

À tous ceux qui ont publié un deck, à ceux qui ont voté, à ceux qui nous ont écrit « ce truc ne marche pas » à toute heure du jour et de la nuit, à ceux qui ont installé l'application de quelques inconnus pour nous aider à compter les parties : OriginsMeta est aussi, et surtout, à vous. Continuez à nous dire ce qui manque sur [notre Discord](https://discord.gg/RAG7nnrNGP). La liste des choses à faire pour le deuxième mois est déjà longue… et c'est comme ça qu'on l'aime !

*Luigi, Pierluigi et toute l'équipe d'OriginsMeta*`,
  },
  "playtest-closing-crimson-cup-twitch": {
    title: "Le playtest d'Origins TCG ferme le 15 octobre : la Crimson Cup sur Twitch, le co-streaming et le règlement",
    metaTitle: "Origins TCG : fin du playtest, Crimson Cup sur Twitch",
    description:
      "Le playtest d'Origins TCG ferme le 15 octobre après plus de 100 000 parties. Koin ouvre une chaîne Twitch pour la Crimson Cup et ouvre le co-streaming.",
    summary:
      "Le 14 octobre, Koin Games a annoncé sur le Discord officiel que le playtest d'Origins TCG ferme le lendemain, après plus de 100 000 parties, et qu'une mise à jour de la démo principale arrive. Tous les événements de la Crimson Cup seront diffusés sur une nouvelle chaîne Twitch officielle, tout le monde peut les co-streamer et la page 8 du règlement explique désormais comment gérer les problèmes techniques et le suivi des decks.",
    highlights: [
      { label: "Le playtest ferme le 15 octobre", text: "plus de 100 000 parties jouées, et une mise à jour de la démo principale arrive", anchor: "playtest" },
      { label: "Une chaîne Twitch pour la Crimson Cup", text: "tous les événements en direct, et une page d'aperçu du Kickstarter à suivre", anchor: "twitch" },
      { label: "Le co-streaming ouvert à tous", text: "rediffusez le direct officiel ou regardez d'autres streamers, et prévenez Koin avec son formulaire", anchor: "co-streaming" },
      { label: "Le règlement, page 8", text: "de nouvelles consignes sur les problèmes techniques et le suivi des decks", anchor: "reglement" },
    ],
    body: `## Le playtest ferme le 15 octobre {#playtest}

Le 14 octobre, l'équipe de Koin Games a ouvert son annonce sur le [Discord officiel](https://discord.gg/originstcg) par une triste nouvelle : le playtest « nous quitte demain », donc la build du playtest ferme le 15 octobre. Selon l'équipe, les joueurs y ont joué « plus de 100 000 parties » et l'ont « beaucoup aidée ». La [mise à jour 0.7.1 du 8 octobre](/fr/news/playtest-patch-notes-0-7-1) aura été ses dernières notes de patch.

Avec la fin du playtest, une mise à jour arrive sur la démo principale, la démo gratuite sur Steam que présente notre [guide de la démo](/fr/guides/play-the-demo). Koin dit qu'elle « devrait rendre très heureux la plupart d'entre vous » mais ne dit pas ce qu'elle contient : nous n'allons pas le deviner, nous en parlerons à la sortie des notes de patch.

Koin a aussi prévenu que « ce sont de GRANDES SEMAINES pour Origins », avec d'autres annonces à venir. Le calendrier est dans notre [guide du Steam Next Fest](/fr/guides/steam-next-fest-2026) : le classé et la Crimson Cup commencent avec le festival le 19 octobre, et le [Kickstarter de l'Alpha Edition](/fr/guides/origins-tcg-kickstarter) est prévu le 27 octobre.

## Une chaîne Twitch pour la Crimson Cup, et la page du Kickstarter {#twitch}

Koin a ouvert une nouvelle chaîne Twitch officielle, où elle « diffusera TOUS les événements de la Crimson Cup », et demande de suivre la page d'aperçu du Kickstarter avant le lancement de la campagne. Les deux liens sont dans l'annonce sur le [Discord officiel](https://discord.gg/originstcg). Les dates des qualifications et la dotation sont dans notre [article sur la Crimson Cup](/fr/news/crimson-cup-prizepool-qualifiers).

## Le co-streaming de la Crimson Cup {#co-streaming}

Tout le monde peut co-streamer la Crimson Cup ou diffuser ses propres parties. En plus du direct officiel de chaque événement, il y a deux façons de la commenter vous-même :

- rediffuser le direct officiel de Koin ;
- regarder directement les parties d'autres streamers en spectateur.

Koin aimerait collaborer avec quelques streamers sur Twitch pour toucher plus de monde, et demande à ceux qui prévoient de diffuser un événement de la Crimson Cup de la prévenir avec le formulaire lié dans l'annonce, pour se coordonner.

Si vous streamez avec un deck de tournoi, OriginsMeta a des outils gratuits : un lien court à dire en direct, la commande !deck pour le chat et un overlay OBS avec vos trois decks, le tout expliqué dans notre [guide du streaming](/fr/guides/streaming-tools).

## Le règlement mis à jour : problèmes techniques et suivi des decks {#reglement}

Koin a ajouté une courte section au règlement de la Crimson Cup, page 8, avec des consignes plus claires sur la gestion des problèmes techniques et le suivi des decks. L'annonce ne la résume pas : si vous jouez une qualification, lisez cette page avant vos matchs. Le format, avec trois decks et Conquest, est dans notre article sur [les règles de la Crimson Cup](/fr/news/crimson-cup-format-check-in).

## Ce que nous ne savons pas encore {#inconnues}

- Ce que contient la mise à jour de la démo principale, et quand elle arrive.
- Le texte exact de la nouvelle section du règlement.
- Avec quels streamers Koin collaborera pour les diffusions.

## D'où ça vient {#sources}

- L'annonce de l'équipe de Koin Games sur le [Discord officiel d'Origins TCG](https://discord.gg/originstcg), le 14 octobre 2026, avec les liens vers la chaîne Twitch, la page d'aperçu du Kickstarter, le formulaire de co-streaming et le règlement.`,
    faq: [
      {
        q: "Quand ferme le playtest d'Origins TCG ?",
        a: "Le 15 octobre 2026. Koin Games l'a annoncé sur le Discord officiel la veille, après plus de 100 000 parties jouées sur la build du playtest, et a dit qu'une mise à jour de la démo principale arrive.",
      },
      {
        q: "Où regarder la Crimson Cup ?",
        a: "Sur la nouvelle chaîne Twitch officielle de Koin Games, qui diffusera tous les événements de la Crimson Cup. Le lien est dans l'annonce du 14 octobre 2026 sur le Discord officiel d'Origins TCG.",
      },
      {
        q: "Puis-je streamer ou co-streamer la Crimson Cup ?",
        a: "Oui. Tout le monde peut co-streamer la Crimson Cup ou diffuser ses propres parties, en rediffusant le direct officiel ou en regardant d'autres streamers. Koin demande aux streamers de la prévenir avec le formulaire de son annonce, pour se coordonner.",
      },
    ],
  },
  "building-origins-ama-design-balance": {
    title: "AMA Building Origins : classé jusqu'au 4 décembre, 22 cartes en novembre et pourquoi Bagheera coûte plus",
    metaTitle: "AMA d'Origins TCG : classé, nouvelles cartes, équilibrage",
    description:
      "L'AMA Building Origins d'Origins TCG : classé du 19 octobre au 4 décembre, 22 cartes en novembre, collector pass à 20 dollars environ, le pourquoi du 0.7.",
    summary:
      "Lors de l'AMA Building Origins, diffusé en direct le 2 octobre et publié sur YouTube le 5 octobre, Koin Games a donné des dates « écrites au crayon » : le mode classé du 19 octobre au 4 décembre, le classement Grandmaster à partir du 27 octobre et au moins 22 nouvelles cartes en novembre. L'équipe de design a aussi expliqué pourquoi Bagheera, Mind Palace et Spellbook coûtent plus depuis le patch 0.7, pourquoi Christopher Robin est revenu à 5/4 et comment elle équilibre le jeu.",
    highlights: [
      { label: "Le classé du 19 octobre au 4 décembre", text: "le classement Grandmaster ouvre le 27 octobre, pour tout le monde en même temps", anchor: "classe" },
      { label: "Novembre", text: "un playtest de la monétisation, au moins 22 nouvelles cartes, des cartes et des lieux toutes les deux semaines", anchor: "novembre" },
      { label: "Les cartes à venir", text: "20 Légendaires, plus de 90 lieux conçus et une mécanique de nourriture", anchor: "premier-set" },
      { label: "Collector pass, capsules et commanders", text: "un achat unique d'environ 20 dollars, des commanders échangeables", anchor: "collection" },
      { label: "Spectateur, replays et plateaux", text: "le mode spectateur à la Crimson Cup pour des comptes approuvés seulement", anchor: "fonctions" },
      { label: "Pourquoi trois cartes coûtent plus", text: "Bagheera, Mind Palace et Spellbook ; aucun changement pour Ellen Trechend", anchor: "patch-0-7" },
      { label: "Christopher Robin et Axe Throw", text: "les raisons de l'aller-retour 5/4, 4/5, 5/4", anchor: "christopher-robin" },
      { label: "Comment Koin conçoit le jeu", text: "des bandes de puissance, les données plus le ressenti des joueurs, la « net positive joy »", anchor: "design" },
    ],
    body: `## Le classé : du 19 octobre au 4 décembre, Grandmaster à partir du 27 {#classe}

L'équipe a donné les dates avec un avertissement : elles sont « écrites au crayon », et celui qui les a lues a « beaucoup de correcteur ». La saison classée commence le 19 octobre, premier jour du Steam Next Fest, et dure jusqu'au 4 décembre. Le classement Grandmaster reste fermé pendant le festival et devrait ouvrir le mardi 27 octobre, pour que « tout le monde commence au même moment ».

Les meilleurs prix iront aux premiers de ce classement, y compris des récompenses exclusives « 1 sur 1 ou 1 sur 25 » que Mike, de l'équipe de Koin, a qualifiées de « probablement les meilleurs prix de tout le jeu ». Cette saison offre des récompenses en classé avant l'arrivée de la monétisation complète, « peut-être la seule fois », et les objets que l'on obtient aujourd'hui dans la démo ne seront plus disponibles au lancement. La suite dans notre [guide du classé](/fr/guides/origins-tcg-ranked).

## Novembre : un playtest de la monétisation et de nouvelles cartes toutes les deux semaines {#novembre}

Les builds de novembre sont des playtests de la monétisation. Si les plans tiennent, novembre apportera aussi « au moins 22 nouvelles cartes », avec de nouvelles cartes et de nouveaux lieux toutes les deux semaines pendant la saison classée. Plus loin, Mike a dit que l'équipe « vise un lancement du jeu l'année prochaine » et que l'interface, qui ressemble encore à celle d'un jeu mobile, aura un aspect « beaucoup plus PC » d'ici la fin de l'année ; Kevin a dit que la version mobile arrivera « bientôt », sans date. Les dates confirmées sont dans notre [feuille de route](/fr/guides/roadmap-and-dates).

## Les cartes à venir : 20 Légendaires, plus de 90 lieux et la nourriture {#premier-set}

La démo contient « la première moitié » du premier set ; la seconde ajoute des mots-clés et de nouveaux concepts. Ben, le lead card designer, a dit que 20 Légendaires sont prévues et que « plus de 90 » lieux sont conçus, contre la quarantaine que les joueurs ont vue. Beaucoup des lieux actuels favorisent les decks agressifs comme ceux de Three Not So Little Pigs ; cela s'équilibrera avec l'arrivée des autres.

La nouvelle mécanique qui l'enthousiasme est la **nourriture**, repoussée parce qu'elle est « un peu avancée » : un objet sur le plateau qui n'est pas un personnage. Le personnage joué dessus reçoit un bonus, « pour l'instant c'est +2/+2 », ce qui donne plus de poids au placement. Un autre sous-thème arrive aussi, « les cartes créées coûtent moins ». Aucune nouvelle carte n'a été nommée.

Les sets suivants visiteront d'autres mythologies : un set consacré à la mythologie grecque est prévu, et certaines de ses cartes sont déjà conçues. Koin a aussi promis des collaborations et a dit avoir été contacté par des studios « numéro un mondial dans leur catégorie », sans les nommer.

## Collector pass, capsules et commanders {#collection}

Origins reste free-to-compete : chaque joueur a toutes les cartes de jeu, personne ne doit se sentir « obligé de dépenser quoi que ce soit » et l'argent va aux variantes limitées, comme dans Counter-Strike. Les pièces :

- le **collector pass** (nom provisoire) : un achat unique d'« environ 20 dollars », pas un battle pass mensuel, qui donne en jouant environ deux objets de collection par semaine, jamais d'un type qui sort des boosters ;
- des **crédits de boutique** gagnés en jouant, pour d'autres objets de collection exclusifs ;
- les **capsules**, un second type d'objet : les boosters ne contiennent que des cartes, alors que les commanders sortent des capsules ;
- les **commanders**, échangeables et en quantité limitée ; en accès anticipé, chacun en reçoit quatre non échangeables, avec des emotes et des avatars, comme « dotation de départ ».

Koin étudie aussi des étuis à collectionner et personnalisables, et des classeurs pour parcourir les collections des autres joueurs. Les sets et la gradation sont expliqués dans notre [article sur les sets](/fr/news/origins-sets-alpha-edition-grading) et dans le [guide de l'économie de collection](/fr/guides/collector-economy) ; pour le Kickstarter, « les prix seront dévoilés bientôt ».

## Spectateur, replays et plateaux {#fonctions}

- Le **mode spectateur** existe mais « n'est pas terminé » : à la [Crimson Cup](/fr/news/crimson-cup-prizepool-qualifiers), seuls quelques comptes approuvés pour le streaming l'utiliseront.
- Les **replays** fonctionnent en interne mais ne sont pas prêts pour les joueurs ; un **historique tour par tour** est prévu.
- Voir combien de cartes votre adversaire a remplacées au mulligan, une idée de la communauté, figurait déjà dans la build interne : c'est arrivé avec le [playtest 0.7.1](/fr/news/playtest-patch-notes-0-7-1#mulligan-adverse).
- Le **plateau actuel est provisoire**, « trop science-fiction et fade » : des plateaux inspirés de chaque boss sont en préparation, et des plateaux cosmétiques arriveront.
- **Bots** : « aux heures de pointe, nous avons environ 200 joueurs connectés », a dit Mike, donc pour l'instant certaines parties classées se jouent contre des bots ; les missions sont clairement PvE.

## Pourquoi Bagheera, Mind Palace et Spellbook coûtent plus {#patch-0-7}

Le [patch 0.7](/fr/news/patch-0-7#couts) a augmenté les trois cartes de 1 mana. Ben a raconté que l'équipe ne comptait pas les modifier, mais les cartes que les joueurs ne cessaient de signaler « ont commencé à être plus jouées », jusqu'à ce que les chiffres ne soient plus sains. Il n'a pas donné les win rates : seulement qu'ils étaient « dans des fourchettes saines ».

- **Bagheera** est une carte « très importante à réussir » : elle donne le rythme du début de partie et apprend aux débutants où une menace va apparaître, « aux trois mêmes endroits », les cases centrales où sa capacité À la révélation la fait grandir. En 3/3 pour 1 mana, elle était dans trop de decks, surtout ceux de Three Not So Little Pigs. Koin veut en faire une carte pour Mulan, qui répète les capacités À la révélation : l'équipe a donc gardé le gros bonus et augmenté le coût. Un deck Mulan plus fort, a noté Ben, pourrait à son tour renforcer Ellen Trechend.
- **Spellbook** sera la carte qui changera le plus quand le nombre de cartes doublera, parce que ses sorts viennent de là. Kevin a compté environ 22 sorts aujourd'hui, donc une Legion of the Dead sort à peu près « une fois sur 22 », des chances qui « ne dureront pas longtemps ».
- **Ellen Trechend** : « aucune action », et rien à attendre « dans l'immédiat ».

Avant la Crimson Cup, Koin s'est « engagé » à laisser les cartes telles quelles ; en cas de problème « catastrophique », « nous bannirions simplement la carte plutôt que de la modifier ».

## Christopher Robin et Axe Throw {#christopher-robin}

Christopher Robin est passé de 5/4 à 4/5 parce qu'il était dans beaucoup de decks avec un bon win rate, et que dans les parties d'initiation les débutants se retrouvaient souvent avec Golden Egg en face, sans autre issue que l'échange ; en 4/5, un Galahad joué ensuite changeait les affrontements. L'équipe est revenue en arrière ([patch de la démo du 21 septembre](/fr/news/demo-patch-notes-0921#christopher-robin)) parce qu'elle pensait ramener Axe Throw « à cinq » dégâts, n'était pas prête à le faire, et voulait qu'Axe Throw, à 4 dégâts aujourd'hui, reste bonne contre les cartes les plus jouées. « Ce n'était pas seulement une question de puissance », a dit Ben. Le [rework de Twister Toss](/fr/news/patch-0-7#twister-toss) supprime lui aussi un moment maladroit : le déplacement n'échoue plus si une autre carte entre d'abord sur la case.

## Comment Koin conçoit le jeu {#design}

- **Des bandes, pas une puissance égale** : « nous ne cherchons pas à ce que chaque carte ait le même niveau de puissance », a dit Ben ; l'équipe intervient quand une carte sort des bandes saines.
- **Données et ressenti** : chiffres plus retours, parce que « le ressenti des joueurs, c'est aussi une donnée » (Kevin), et un objectif qu'ils appellent « net positive joy », la joie nette positive : le gagnant d'un échange est content sans que le perdant se sente très mal.
- **Peu de décisions, mais lourdes** : 12 cartes de base plus une Légendaire font « 13 décisions », donc un changement de coût pèse plus que dans les gros decks.
- **Tours simultanés, trois lieux et une Légendaire que « vous n'avez pas besoin de piocher »**, dans un jeu pensé pour être agréable à regarder « depuis le tout début ».
- **Des règles plus clémentes, exprès** : retirer un buff continu ne tue jamais un personnage, et Bouclier arrête complètement Piétinement.

## Ce que nous ne savons pas encore {#inconnues}

- Toutes les dates sont « écrites au crayon » et peuvent bouger.
- Quelles sont les récompenses du classé et les prix 1 sur 1 : Koin y travaille « encore ».
- Quand arriveront la nourriture, les autres Légendaires et le set grec, et avec quelles cartes.
- Les prix du Kickstarter, et combien de commanders et de capsules il y aura.

## D'où cela vient {#sources}

L'[enregistrement de l'AMA Building Origins](https://www.youtube.com/watch?v=bEb5RuwY7tg) sur la chaîne YouTube officielle d'Origins TCG, en direct le 2 octobre 2026 et publié le 5 octobre (2 heures et 22 minutes), avec Kevin Lambert, chief product officer et responsable du design de Koin Games, Ben « Benny Beatdowns », lead card designer et ancien de Wizards of the Coast sur Magic, et d'autres membres de l'équipe. Nous avons utilisé les sous-titres automatiques en anglais de YouTube, qui déforment certains noms (nous avons vérifié les noms des cartes dans notre base de données) : les citations sont transcrites et traduites par nous.`,
    faq: [
      {
        q: "Quand commence et quand se termine la saison classée d'Origins TCG ?",
        a: "Lors de l'AMA Building Origins, Koin Games a dit que la saison classée commence le 19 octobre 2026, premier jour du Steam Next Fest, et dure jusqu'au 4 décembre. Le classement Grandmaster devrait ouvrir le mardi 27 octobre, pour tout le monde en même temps. L'équipe a souligné que ces dates sont « écrites au crayon ».",
      },
      {
        q: "Pourquoi Bagheera, Mind Palace et Spellbook coûtent-elles 1 mana de plus ?",
        a: "Leur taux de jeu continuait de monter après les signalements des joueurs, jusqu'à ce que Koin juge les chiffres malsains et les augmente de 1 mana dans le patch 0.7. Bagheera, à 1 mana, était dans trop de decks, surtout ceux de Three Not So Little Pigs, alors que Koin veut en faire une carte pour Mulan. Les win rates n'ont pas été communiqués.",
      },
      {
        q: "Koin va-t-il modifier des cartes avant la Crimson Cup ?",
        a: "Non, sauf si quelque chose de catastrophique arrive : dans ce cas, a dit Koin, il bannirait la carte plutôt que de la modifier. Ben a aussi dit qu'aucune action n'est prévue sur Ellen Trechend dans l'immédiat.",
      },
      {
        q: "Qu'est-ce que la mécanique de nourriture d'Origins TCG ?",
        a: "Une des mécaniques à venir, décrite par le lead card designer Ben : un objet qui se pose sur le plateau sans être un personnage, et le personnage joué dessus reçoit un bonus, +2/+2 pour l'instant. Elle a été repoussée parce qu'elle est un peu avancée, et elle n'a pas encore de date.",
      },
    ],
  },
  "bot-deck-challenge-practice-tournaments": {
    title: "Vos decks pour les bots de la démo : le défi de Koin, et des tournois d'entraînement avant la Crimson Cup",
    metaTitle: "Origins TCG : vos decks pour les bots de la démo",
    description:
      "Koin Games demande aux joueurs d'Origins TCG des decks pour les bots de la démo, avec un prix secret. Aussi : tournois d'entraînement et chiffres de la démo.",
    summary:
      "Le 6 octobre, Koin Games a lancé un défi sur le Discord officiel : construisez des decks, envoyez-les avec un formulaire et les bots de la démo commencent à les jouer, avec un « prix super secret » pour les decks les plus performants. Les mêmes jours, Koin a organisé les deux premiers tournois d'entraînement hebdomadaires avant la Crimson Cup, invité les fans à organiser leurs propres tournois et partagé de nouveaux chiffres : plus de 20 000 téléchargements de la démo et plus de 300 000 parties jouées.",
    highlights: [
      { label: "Le défi des decks pour les bots", text: "des decks envoyés avec le formulaire de Koin, les bots de la démo les jouent, un prix secret pour les meilleurs", anchor: "defi-bots" },
      { label: "Comment participer", text: "autant de decks que vous voulez, aucune règle annoncée", anchor: "participer" },
      { label: "Tournois d'entraînement", text: "les deux premiers les 3 et 10 octobre ; la communauté préfère les soirs de semaine, heure européenne", anchor: "entrainement" },
      { label: "Organisez votre tournoi", text: "Koin propose son soutien aux tournois des fans, et OriginsMeta a un organisateur gratuit", anchor: "organiser" },
      { label: "L'enregistrement de l'AMA", text: "Building Origins, 2 heures et 22 minutes sur YouTube", anchor: "ama" },
      { label: "La démo en chiffres", text: "plus de 20 000 téléchargements et plus de 300 000 parties", anchor: "chiffres" },
    ],
    body: `## Koin veut de meilleurs decks pour ses bots {#defi-bots}

Le 6 octobre, à 18:17 UTC, l'équipe de Koin Games a publié « un petit défi » dans #announcements sur le [Discord officiel](https://discord.gg/originstcg) : « Nous voulons améliorer les decks qu'utilisent nos bots, alors faisons-en un petit jeu ». Cela fonctionne en quatre étapes :

1. construisez des decks ;
2. envoyez-les avec le [formulaire officiel](https://forms.gle/zY1WeRTPLQzKAEs26) ;
3. les bots commencent à les utiliser dans leurs parties ;
4. « les decks les plus performants gagnent un prix super secret ».

Vous pouvez envoyer plusieurs decks et, selon les mots de l'équipe, « il n'y a aucune règle » : le but est de « construire les meilleurs decks possibles ».

Pourquoi c'est important : dans le [post sur la Crimson Cup du 5 octobre](/fr/news/crimson-cup-prizepool-qualifiers#entrainement), Koin a écrit que la plupart des parties de la démo se jouent contre des bots. Les listes issues de ce défi sont celles que l'on rencontrera dans ces parties, dans les semaines qui précèdent la [Crimson Cup](/fr/guides/steam-next-fest-2026).

## Comment participer {#participer}

L'annonce ne demande rien d'autre que le formulaire : ni date limite, ni format, ni limite au nombre de decks. Si vous cherchez un point de départ :

- construisez et vérifiez votre liste dans notre [Deck builder](/fr/deck-builder), qui suit les règles des decks de la démo (une Légendaire plus 12 cartes de base en deux exemplaires, 25 cartes) et vous donne le code du jeu à copier ;
- cherchez des idées parmi les [decks publiés sur OriginsMeta](/fr/decks), chacun avec son guide et les votes de la communauté ;
- comme vous pouvez envoyer plusieurs listes, essayez des archétypes différents plutôt que de tout miser sur un seul deck.

## Des tournois d'entraînement chaque semaine {#entrainement}

Les tournois d'entraînement annoncés le 5 octobre ont commencé. Koin avait d'abord posé la question : dans un sondage du 30 septembre, 265 votants sur 293 (90 %) avaient dit oui à des tournois d'entraînement sans lots.

- **Tournoi d'entraînement n° 1**, samedi 3 octobre à 16:00 CEST, annoncé le 2 octobre, s'est joué avec les règles de la Crimson Cup, donc avec des decks à remettre avant le début ([le format](/fr/news/crimson-cup-format-check-in#format) et notre [guide du Conquest](/fr/guides/origins-tcg-conquest)).
- **Tournoi d'entraînement n° 2**, samedi 10 octobre à 16:00 CEST (14:00 UTC), annoncé dans #game-announcements le 6 octobre, a gardé le format du premier, cinq rondes suisses, des matchs au meilleur des trois manches et aucune élimination, mais sans Conquest : aucun deck à remettre et le libre choix de ce que vous jouez. Les inscriptions se faisaient dans #tournaments-to-join.

Le 6 octobre, Koin a aussi demandé quand les joueurs préfèrent jouer. L'option gagnante, avec 40 % des voix, était « Weekdays - evening EU time (7pm CEST, 1pm EST) », c'est-à-dire les soirs de semaine à l'heure européenne, à 19:00 CEST. Le jour et l'heure du prochain tournoi d'entraînement n'ont pas encore été annoncés, et les résultats du deuxième n'ont pas été publiés dans les canaux d'annonces.

## D'autres tournois, et organiser le vôtre {#organiser}

Le 8 octobre, Koin a signalé un tournoi d'Origins organisé le jour même à 16:30 CEST par le Collector Club, un site tiers, qui prévoit d'organiser des tournois chaque semaine sur son propre Discord, avec les inscriptions dans son canal d'annonces.

Dans le même message, l'équipe a ajouté une invitation ouverte : « Si vous êtes fan d'Origins et voulez organiser vos propres tournois, nous serions ravis de vous soutenir. N'hésitez pas à nous contacter pour que cela se fasse ! » Le message ne précise pas en quoi consiste ce soutien.

Si vous voulez commencer tout de suite, l'[organisateur de tournois](/fr/tournaments/new) d'OriginsMeta est gratuit pour toute personne connectée : tableau à élimination directe, Conquest ou deck libre, matchs au meilleur d'une, trois ou cinq manches, decks remis avant le début, check-in et listes cachées, tournoi public ou privé sur invitation, avec un lien court à partager. Il ne gère pas encore les rondes suisses.

## L'AMA Building Origins, sur YouTube {#ama}

L'enregistrement du premier événement Building Origins, l'AMA avec Kevin et Ben, présentés par Koin comme les têtes pensantes d'Origins, est sur la chaîne YouTube officielle d'Origins TCG : [« Building Origins AMA »](https://www.youtube.com/watch?v=bEb5RuwY7tg), publié le 5 octobre 2026, d'une durée de 2 heures et 22 minutes. Ce qui s'y est dit, des dates de la saison classée aux raisons des équilibrages de la 0.7, se trouve dans [notre article sur l'AMA](/fr/news/building-origins-ama-design-balance).

## La démo en chiffres {#chiffres}

- **Plus de 20 000 téléchargements.** Le compte X officiel a écrit le 7 octobre que la démo « a déjà été téléchargée plus de 20000 fois » ; le 24 septembre, il parlait de 15 000.
- **Plus de 300 000 parties.** Le 29 septembre, le fondateur et PDG de Koin Games, Tim Jooste, a écrit que plus de 300 000 parties avaient été terminées dans la démo en 11 semaines, avec près de 1 000 joueurs au-delà de 20 heures de jeu.
- **1 500 inscrits à la Crimson Cup.** Le 1er octobre, il a ajouté que 1 500 joueurs s'étaient inscrits à la Crimson Cup en trois semaines.

Ce sont les chiffres de Koin : nous n'avons aucun moyen de les vérifier.

## Ce que nous ne savons pas encore {#ce-que-nous-ne-savons-pas}

- Combien de temps dure le défi des decks pour les bots : l'annonce ne donne aucune date limite.
- Ce qu'est le « prix super secret », et combien de decks le gagnent.
- Comment se mesure « les plus performants » (victoires, win rate, nombre de parties) et si les résultats seront publiés.
- Quand les decks envoyés commencent à apparaître dans les parties, et dans quels modes.
- Si « il n'y a aucune règle » vaut aussi pour la construction des decks ou seulement pour le nombre de decks à envoyer.
- Le jour et l'heure du prochain tournoi d'entraînement, s'il passera aux soirs de semaine choisis par le sondage, et les résultats du deuxième.

## D'où viennent ces informations {#sources}

- Le [Discord officiel d'Origins TCG](https://discord.gg/originstcg) : le défi dans #announcements le 6 octobre 2026 ; les tournois d'entraînement dans #announcements (2 octobre) et #game-announcements (6 octobre), avec les deux sondages ; le tournoi du Collector Club et l'invitation à organiser des tournois dans #game-announcements (8 octobre) ; le premier événement Building Origins dans #announcements.
- L'[enregistrement de l'AMA](https://www.youtube.com/watch?v=bEb5RuwY7tg) sur la chaîne YouTube officielle.
- Les posts sur X d'[Origins TCG du 7 octobre](https://x.com/origins_tcg/status/2107853622897705015) et [du 24 septembre](https://x.com/origins_tcg/status/2103203061707477242), et de Tim Jooste du [29 septembre](https://x.com/TimothyJooste/status/2104979201707192617) et du [1er octobre](https://x.com/TimothyJooste/status/2105506219679264901).`,
    faq: [
      {
        q: "Comment envoyer un deck pour les bots de la démo d'Origins TCG ?",
        a: "Avec le formulaire indiqué dans l'annonce de Koin Games du 6 octobre 2026 sur le Discord officiel (forms.gle/zY1WeRTPLQzKAEs26). Vous pouvez envoyer autant de decks que vous voulez : les bots commencent à les utiliser dans leurs parties et les decks les plus performants gagnent un prix secret.",
      },
      {
        q: "Le défi des decks pour les bots a-t-il une date limite ou un prix connu ?",
        a: "Pas encore. L'annonce ne donne aucune date limite, ne dit pas ce qu'est le « prix super secret » et n'explique pas comment les decks les plus performants sont choisis.",
      },
      {
        q: "Quand ont lieu les tournois d'entraînement d'Origins TCG ?",
        a: "Ils sont hebdomadaires et annoncés sur le Discord officiel. Le premier s'est joué le 3 octobre 2026 avec les règles de la Crimson Cup, le deuxième le 10 octobre à 16:00 CEST sans Conquest. Dans un sondage du 6 octobre, la communauté a choisi les soirs de semaine, à l'heure européenne (19:00 CEST).",
      },
      {
        q: "Puis-je organiser mon propre tournoi d'Origins TCG ?",
        a: "Oui. Koin Games invite les fans qui veulent organiser des tournois à les contacter pour obtenir du soutien, et sur OriginsMeta toute personne connectée peut en créer un avec l'organisateur de tournois, avec Conquest ou deck libre et des matchs au meilleur d'une, trois ou cinq manches.",
      },
    ],
  },
  "origins-sets-alpha-edition-grading": {
    title: "Les sets d'Origins TCG : Alpha Edition, un set tous les 3 à 4 mois, gradation et cartes de jeu gratuites",
    metaTitle: "Sets d'Origins TCG : Alpha Edition, gradation, tirages",
    description:
      "Les sets d'Origins TCG : Alpha Edition réservée au Kickstarter, un set tous les 3 à 4 mois, boosters sur Steam, grades de 1 à 10 et cartes de jeu gratuites.",
    summary:
      "Dans trois posts sur X publiés entre le 29 septembre et le 9 octobre, Koin Games a expliqué comment fonctionneront les sets et la collection d'Origins TCG. Le premier set, Myths and Legends, compte 218 personnages ; son Alpha Edition ne sera vendue que via le Kickstarter et ne sera jamais réimprimée, et les sets suivants sont prévus tous les 3 à 4 mois, avec trois mois de vente, des cartes de collection gradées et des promos que l'on ne gagne qu'en tournoi. Les cartes de jeu restent gratuites pour tous : le système de collection, attendu après le Steam Next Fest, est facultatif.",
    highlights: [
      { label: "Deux systèmes de cartes", text: "cartes de jeu gratuites pour tous à chaque saison et non échangeables ; cartes de collection sous forme d'objets Steam à part, échangeables", anchor: "deux-systemes" },
      { label: "Alpha Edition", text: "la première édition de Myths and Legends (218 personnages) : uniquement sur Kickstarter, avec l'Alpha tag, jamais réimprimée", anchor: "alpha-edition" },
      { label: "Un set tous les 3 à 4 mois", text: "trois mois de vente, puis il ne reste que les exemplaires déjà détenus par les collectionneurs", anchor: "cycle-des-sets" },
      { label: "Produits scellés sur Steam", text: "boosters, boîtes et cases comme objets d'inventaire ; boîtes et cases uniquement en précommande", anchor: "scelles" },
      { label: "Rareté et gradation", text: "cinq couches de rareté, cartes avec erreur, grades de 1 à 10 avec demi-grades : le 2 octobre, Koin a écrit que le système est encore à l'étude", anchor: "rarete-gradation" },
      { label: "Cartes de tournoi", text: "jamais dans les boosters : le vainqueur de la Crimson Cup reçoit un Dracula 1/1", anchor: "cartes-de-tournoi" },
      { label: "La rareté n'est pas une valeur", text: "Koin cite les premières éditions de Pokémon et de Magic, puis écrit qu'elles ne sont pas une formule", anchor: "rarete" },
    ],
    body: `## Trois posts, un seul système {#trois-posts}

Entre le 29 septembre et le 9 octobre 2026, le compte officiel d'Origins TCG sur X a publié trois longs posts sur le fonctionnement des sets et de la collection. Koin Games dit s'inspirer avant tout des jeux de cartes physiques : produits scellés, tirages limités, périodes de sortie définies et boutiques de jeux locales.

Notre [guide de l'économie de collection](/fr/guides/collector-economy) présente déjà les formats de l'Alpha Edition et ses sept niveaux de rareté, d'après la page officielle de préinscription. Ce que ces posts ajoutent : la taille du premier set, l'Alpha tag, le rythme des sets suivants, les produits scellés sous forme d'objets Steam, les couches de rareté, le fonctionnement prévu de la gradation et les cartes de tournoi.

## Deux systèmes de cartes {#deux-systemes}

Origins a deux types de cartes qui partagent les personnages et les illustrations, mais pas l'accès, la propriété ni la disponibilité :

- **Les cartes de jeu.** Chaque carte de jeu de base sera gratuite pour tous les joueurs, à chaque saison. Elles ne s'échangent pas et servent à jouer. Selon Koin, « a player will never need to buy a pack or own a collectible version to build a competitive deck » : aucun joueur n'aura jamais besoin d'acheter un booster ni de posséder une version de collection pour construire un deck compétitif. Le studio appelle cela le free-to-compete.
- **Les cartes de collection.** Des objets à part de l'inventaire Steam, que vous possédez et pouvez échanger. Même la version de collection standard se distingue de la carte de jeu, avec un cadre et un affichage différents qui mettent l'illustration en valeur.

La rareté dont parle Koin ne concerne que la partie collection : éditions, traitements de l'illustration, grades, produits scellés et provenance des tournois. Elle ne limitera jamais l'accès aux cartes compétitives, et la fermeture d'une édition ne retire jamais une carte du jeu. Ce que l'argent achète, et ce qu'il n'achète pas, est expliqué dans notre [guide du free-to-compete](/fr/guides/is-origins-tcg-pay-to-win).

## Myths and Legends et l'Alpha Edition {#alpha-edition}

Le premier set est **Myths and Legends**, avec **218 personnages**. Sa première sortie de collection est l'**Alpha Edition**, disponible uniquement via le Kickstarter, le 27 octobre selon le CEO (les détails sont dans notre [guide du Kickstarter](/fr/guides/origins-tcg-kickstarter)). Chaque carte Alpha porte un **Alpha tag** sur sa face, pour que l'édition reste reconnaissable. Un personnage peut revenir dans un set ultérieur, mais pas dans sa version Alpha : une fois la fenêtre fermée, dit Koin, il n'y aura plus de cartes, de boosters, de boîtes ni de cases Alpha.

Le système de collection est prévu **après le Steam Next Fest** (du 19 au 26 octobre), et le post du 9 octobre indique que tout sera échangeable sur Steam dès le « day 1 », le premier jour.

## Un nouveau set tous les 3 à 4 mois {#cycle-des-sets}

Koin prévoit un nouveau set tous les 3 à 4 mois. Chaque set standard a une **fenêtre de vente de trois mois**, pendant laquelle les cartes de collection et les produits scellés sont vendus par Origins, les boutiques de jeux participantes (le [Digital LGS Program](/fr/news/digital-lgs-program) présenté le 6 octobre) et des partenaires en ligne agréés. Ensuite, il ne reste que les exemplaires déjà détenus par les collectionneurs, échangeables sur le Marché de la communauté Steam.

## Les produits scellés restent scellés {#scelles}

Les boosters, les boîtes et les cases seront des objets individuels de l'inventaire Steam : vous pourrez les ouvrir, les échanger ou les garder scellés. Les boîtes et les cases sont **uniquement en précommande** : une fois cette fenêtre fermée, aucune nouvelle unité ne s'ajoute. Pour Koin, le produit scellé reste ainsi une partie de la collection, au lieu d'être un écran d'achat qui disparaît après l'ouverture.

## Rareté, traitements et gradation {#rarete-gradation}

Une carte de collection peut varier sur cinq couches : édition, rareté, grade, état numérique et statut de promo. Aucune ne change ce que fait la carte en partie. Les boosters de collection peuvent contenir des cartes de collection standard, des variantes **alternate art**, des cartes **Storybook** animées et des **cartes numériques avec erreur**.

Sur la gradation, les deux posts n'ont pas le même ton. Le 29 septembre, Koin la décrit comme décidée : le contenu d'un booster est fixé avant son ouverture et, quand une carte de collection est révélée, « the system rolls its grade », le système tire son grade. La gradation est « automatic, instant, and free », automatique, instantanée et gratuite, selon le centrage, les coins, les bords et la surface, avec des défauts numériques visibles qui expliquent le résultat. Le 2 octobre, le ton est plus prudent : « We're exploring a digital grading system », un système dans lequel plusieurs paramètres forment le grade et où les défauts varient d'une carte à l'autre. L'échelle est la même dans les deux posts, **de 1 à 10 avec des demi-grades** ; le reste peut encore changer, et dans la mise à jour du playtest du 1er octobre, l'équipe demandait d'[ignorer pour l'instant l'écran « How Grading Works »](/fr/news/playtest-patch-notes-1001#gradation). Le grade est indépendant de la rareté et de l'illustration et, selon Koin, les grades bas peuvent aussi intéresser les collectionneurs, parce qu'ils rendent un exemplaire plus singulier.

## Cartes de tournoi : le Dracula 1/1 {#cartes-de-tournoi}

Certaines cartes de collection ne seront jamais dans les boosters ni en boutique : des promos de tournoi ultra rares, que l'on gagne seulement en compétition. Le premier exemple est la Crimson Cup : son vainqueur recevra une **carte promo Dracula 1/1** et sera, selon Koin, la seule personne à la posséder, pour toujours. Les autres prix sont dans notre [tableau des prix de la Crimson Cup](/fr/news/crimson-cup-prizepool-qualifiers#prix).

## Premières éditions et rareté, selon Koin {#rarete}

Le post du 9 octobre affirme que, dans les jeux de cartes physiques, le premier tirage devient rare parce qu'il est ouvert et joué avant que le public n'arrive. Il cite en exemple une boîte de Pokémon Base Set 1st Edition de 1999, vendue environ 100 à 120 dollars, dont des exemplaires scellés se seraient vendus entre environ 10 000 et plus de 250 000 dollars, et une boîte de Magic Alpha de 1993, environ 88 dollars en magasin, dont les boosters scellés s'échangeraient aujourd'hui entre 8 000 et 12 000 dollars. Ce sont les chiffres de Koin, pas les nôtres.

Koin ajoute lui-même que ces résultats ont pris des décennies, qu'ils dépendaient du fait que les deux jeux sont devenus énormes et qu'ils « are not a formula », ne sont pas une formule ; et le post du 29 septembre affirme qu'une offre limitée ne garantit ni la demande, ni la valeur de marché, ni la hausse des prix. Nous rapportons ce que dit le studio : rien de tout cela n'est une raison d'acheter. La collection est facultative, et vous pouvez jouer à Origins en compétition sans rien dépenser.

## Ce que nous ne savons pas encore {#inconnues}

- Les prix et la taille des tirages de l'Alpha Edition et des sets suivants.
- Si la gradation fonctionnera exactement comme décrit le 29 septembre, et en quoi l'« état numérique » diffère du grade.
- Quel jour est le « day 1 » des échanges sur Steam, et comment les objets de collection de la démo actuelle s'intègrent au nouveau système.
- Le nom et la date du deuxième set, et les probabilités des alternate art, des Storybook animées et des cartes avec erreur.
- Comment fonctionne la fenêtre de trois mois entre Origins, les boutiques et les partenaires en ligne.

## D'où vient l'information {#sources}

Trois posts du compte officiel d'Origins TCG sur X : [29 septembre](https://x.com/origins_tcg/status/2105048221139747258) (sets, Alpha Edition, gradation), [2 octobre](https://x.com/origins_tcg/status/2106087343895486639) (les deux systèmes de cartes et le système de collection) et [9 octobre 2026](https://x.com/origins_tcg/status/2108619922586898629) (premières éditions et offre). Au 11 octobre, il n'y a aucun post sur Steam sur ces sujets.`,
    faq: [
      {
        q: "Faut-il acheter des boosters pour être compétitif sur Origins TCG ?",
        a: "Non. Selon Koin Games, chaque carte de jeu de base sera gratuite pour tous les joueurs, à chaque saison, et personne n'aura jamais besoin d'acheter un booster ni de posséder une version de collection pour construire un deck compétitif. Les cartes de collection sont des objets Steam à part, échangeables, et les boosters sont facultatifs.",
      },
      {
        q: "Qu'est-ce que l'Alpha Edition d'Origins TCG ?",
        a: "La première sortie de collection de Myths and Legends, le premier set d'Origins, avec 218 personnages. Elle ne sera disponible que via le Kickstarter, chaque carte Alpha porte un Alpha tag sur sa face et, une fois la fenêtre fermée, selon Koin, il n'y aura plus de cartes, de boosters, de boîtes ni de cases Alpha.",
      },
      {
        q: "Comment fonctionnera la gradation des cartes sur Origins TCG ?",
        a: "Chaque carte de collection reçoit automatiquement un grade à son ouverture, sur une échelle de 1 à 10 avec des demi-grades. Le 29 septembre, Koin décrivait une gradation automatique, instantanée et gratuite, fondée sur le centrage, les coins, les bords et la surface ; le 2 octobre, il a écrit que le système est encore à l'étude, donc les détails peuvent changer.",
      },
      {
        q: "À quel rythme sortiront les sets d'Origins TCG ?",
        a: "Koin Games prévoit un nouveau set tous les 3 à 4 mois. Les sets standard sont en vente pendant trois mois via Origins, les boutiques de jeux participantes et des partenaires en ligne agréés ; ensuite, les exemplaires ne viennent plus que des collectionneurs, sur le Marché de la communauté Steam.",
      },
    ],
  },
  "playtest-patch-notes-0-7-1": {
    title: "Notes de patch du playtest 0.7.1 d'Origins TCG : le classé compte de nouveau pour les missions",
    metaTitle: "Playtest 0.7.1 d'Origins TCG : notes de patch",
    description:
      "Playtest 0.7.1 d'Origins TCG du 8 octobre : le classé compte de nouveau pour les missions, le mulligan adverse s'affiche et une vingtaine de bugs corrigés.",
    summary:
      "Le 8 octobre, Koin Games a mis à jour le playtest d'Origins TCG en version 0.7.1, une petite mise à jour faite de corrections et de confort de jeu. Les parties classées comptent de nouveau pour la progression des missions, vous voyez combien de cartes votre adversaire a remplacées au mulligan, et la recherche dans la collection, le choix des émotes et trois voix de personnages s'améliorent. Aucun changement d'équilibrage : les statistiques des cartes restent celles du patch 0.7.",
    highlights: [
      { label: "Le classé compte de nouveau pour les missions", text: "et les missions se jouent toujours en PvE si vous le voulez", anchor: "classe-missions" },
      { label: "Le mulligan de l'adversaire", text: "vous voyez combien de cartes il a remplacées", anchor: "mulligan-adverse" },
      { label: "Une recherche plus futée dans la collection", text: "phrases de plusieurs mots, et une carte invoquée trouve la carte qui l'invoque", anchor: "recherche-collection" },
      { label: "Émotes et voix", text: "emplacements d'émotes à vider, nouvelles voix pour Hansel and Gretel, Huck Finn et Christopher Robin", anchor: "emotes-voix" },
      { label: "Missions, écran d'accueil, plateau", text: "du confort de jeu et quelques éléments provisoires", anchor: "nouveautes" },
      { label: "Aucun changement d'équilibrage", text: "les statistiques des cartes sur OriginsMeta ne changent pas", anchor: "ce-qui-ne-change-pas" },
    ],
    body: `## Une petite mise à jour pour le playtest {#mise-a-jour}

Le 8 octobre, Koin Games a mis à jour en version 0.7.1 le playtest, la build à part de la Demo 2.0 à laquelle on accède par le Discord officiel. L'équipe a publié les notes dans le salon game-announcements du [Discord officiel](https://discord.gg/originstcg) à 16:54 UTC et a coupé la build pendant quelques heures pour installer la mise à jour. « Rien de majeur, juste quelques corrections et du confort de jeu », écrit l'équipe : il n'y a aucun changement d'équilibrage, mais plusieurs nouveautés sont des demandes des joueurs. Elle arrive une semaine après la [mise à jour du playtest du 1er octobre](/fr/news/playtest-patch-notes-1001), dont l'annonce n'avait pas de numéro de version.

## Les nouveautés {#nouveautes}

### Le mulligan de l'adversaire {#mulligan-adverse}

Pendant la phase de mulligan, vous voyez désormais combien de cartes votre adversaire a remplacées. Les joueurs l'avaient demandé sur Discord, et l'équipe dit que l'idée était si bonne qu'elle l'a mise en place dès le lendemain. Le [patch 0.6.1](/fr/news/patch-0-6-1-ranked) avait déjà ajouté un aperçu de la Légendaire adverse pendant le mulligan.

### Missions, écran d'accueil et le reste {#missions-accueil}

- **Missions, Boss et Récompenses** reçoivent quelques améliorations de confort, tout comme l'**écran d'accueil**. Les notes ne disent pas lesquelles.
- Les **Commanders**, comme les appellent les notes, disent désormais une réplique et affichent leur plaque de nom quand vous les examinez.
- **Effets sur le plateau :** cliquer sur le plateau déclenche des effets visuels et sonores. L'équipe précise que les deux sont provisoires et demande de ne pas les juger trop sévèrement.
- **Cinématique d'introduction :** une cinématique d'ouverture provisoire se lance, et l'équipe sait qu'elle est encore en plein chantier.

## Les améliorations {#ameliorations}

### Le classé compte de nouveau pour les missions {#classe-missions}

Avec la mise à jour du 1er octobre, les missions étaient devenues uniquement PvE, et dans cette build les missions de deck ne pouvaient pas être accomplies depuis le classé : l'équipe avait promis de les réactiver dans une build future ([notre article](/fr/news/playtest-patch-notes-1001#missions-classe)). Avec la 0.7.1, les parties classées PvP font de nouveau progresser les missions. Si vous préférez, vous pouvez toujours jouer les missions en PvE depuis la section Missions : à vous de choisir. Le fonctionnement du classé dans la démo est expliqué dans [notre guide du mode classé](/fr/guides/origins-tcg-ranked).

### La recherche dans la collection {#recherche-collection}

La recherche dans la collection accepte désormais des phrases de plusieurs mots, et chercher quelque chose qu'une carte invoque fait aussi apparaître la carte qui l'invoque. Sur OriginsMeta, la recherche dans les [Cartes](/fr/cards) et dans le [Deck builder](/fr/deck-builder) regarde déjà le nom et le texte des cartes.

### Émotes et voix {#emotes-voix}

- Dans le choix des émotes, vous pouvez désormais vider un emplacement, ce qui rend la composition de vos émotes un peu plus simple.
- Hansel and Gretel, Huck Finn et Christopher Robin ont de nouvelles voix. Les joueurs trouvaient qu'elles sonnaient bien trop vieilles pour les personnages, et l'équipe écrit qu'en interne tout le monde disait la même chose.

### Une vingtaine de bugs corrigés {#bugs-corriges}

D'après le décompte de l'équipe, une vingtaine de bugs sont corrigés. Les notes n'en donnent pas la liste, et l'équipe demande vos retours et ce qui lui aurait échappé sur Discord.

## Ce qui ne change pas {#ce-qui-ne-change-pas}

- **Aucun changement d'équilibrage.** Les statistiques des cartes restent celles du [patch 0.7](/fr/news/patch-0-7) du 29 septembre, le dernier patch d'équilibrage avant la Crimson Cup : les pages des cartes, le [Deck builder](/fr/deck-builder) et [MetaShifting](/fr/metashifting) ne changent pas.
- **Le playtest n'est pas la démo principale.** Ces changements sont dans la build du playtest ; la démo sur Steam, celle qu'explique [notre guide pour jouer à la démo](/fr/guides/play-the-demo), garde sa version tant que Koin ne la met pas à jour.

## Ce que nous ne savons pas encore {#inconnues}

- Quand les changements de la 0.7.1 arriveront dans la démo principale sur Steam.
- Quels bugs ont été corrigés : les notes ne donnent que le nombre, une vingtaine.
- Ce qui change exactement dans les Missions, les Boss, les Récompenses et sur l'écran d'accueil.
- Quand les effets du plateau et la cinématique d'introduction, provisoires pour l'instant, seront définitifs.

## La même semaine : le tournoi d'entraînement n° 2 {#tournoi-entrainement}

Dans le même salon, l'équipe a annoncé le deuxième tournoi d'entraînement pour le samedi 10 octobre à 14:00 UTC (16:00 CEST) : cinq rondes suisses au meilleur des trois manches, sans élimination et, contrairement au premier, sans Conquest, donc sans deck à remettre. Koin avait annoncé les tournois d'entraînement hebdomadaires le 5 octobre ([notre article](/fr/news/crimson-cup-prizepool-qualifiers#entrainement)).

## D'où viennent ces notes {#sources}

Les notes de patch de la 0.7.1 que l'équipe a publiées sur le [Discord officiel d'Origins TCG](https://discord.gg/originstcg) le 8 octobre 2026, dans le salon game-announcements. Au 11 octobre, aucune publication Steam ne parle de cette mise à jour : la dernière date du 5 octobre.`,
    faq: [
      {
        q: "Les parties classées comptent-elles pour les missions dans le playtest d'Origins TCG ?",
        a: "Oui, de nouveau, depuis le playtest 0.7.1 du 8 octobre 2026 : les parties classées PvP font progresser les missions. Les missions se jouent toujours en PvE depuis la section Missions. Dans la build du 1er octobre, les missions de deck ne pouvaient pas être accomplies depuis le classé.",
      },
      {
        q: "Le playtest 0.7.1 change-t-il les statistiques des cartes ?",
        a: "Non. Il n'a aucun changement d'équilibrage : les statistiques des cartes restent celles du patch 0.7 du 29 septembre 2026, le dernier patch d'équilibrage avant la Crimson Cup, et les pages des cartes d'OriginsMeta ne changent pas.",
      },
      {
        q: "Voit-on le mulligan de l'adversaire dans Origins TCG ?",
        a: "Dans le playtest, depuis la 0.7.1, vous voyez combien de cartes votre adversaire a remplacées pendant la phase de mulligan. Nous ne savons pas encore quand ce changement arrivera dans la démo principale sur Steam.",
      },
    ],
  },
  "upgrade-meta-1013": {
    title: "Upgrade Meta : merci pour les près de 200 parties, et OriginsMeta Tracker 0.4.1 vous laisse créer votre layout",
    metaTitle: "OriginsMeta Tracker 0.4.1 pour Origins TCG",
    description:
      "Merci pour vos retours et les près de 200 parties en une journée. OriginsMeta Tracker 0.4.1 pour Origins TCG apporte quatre layouts et Setup.",
    summary:
      "Merci : le 12 octobre, vous nous avez envoyé énormément de retours et vous avez enregistré près de 200 parties avec OriginsMeta Tracker, alors que les serveurs du jeu allaient et venaient une bonne partie de la journée. Ces parties sont déjà dans Analytics. La version 0.4.1 sort avec ce que vous nous avez demandé : quatre layouts des panneaux au choix, des panneaux seulement pendant la partie, une page Setup et les correctifs que vous nous avez signalés.",
    highlights: [
      { label: "Merci", text: "près de 200 parties enregistrées le 12 octobre", anchor: "merci" },
      { label: "Créez votre layout", text: "quatre styles pour les panneaux : Classic, Minimal, Structured et Custom", anchor: "layout" },
      { label: "Seulement pendant la partie", text: "des panneaux qui apparaissent au premier round et disparaissent à la fin", anchor: "en-partie" },
      { label: "Setup", text: "la page principale ne montre que votre jeu", anchor: "setup" },
      { label: "Correctifs", text: "plus de case vide dans le Deck tracker, decks modifiés lus tout de suite", anchor: "correctifs" },
    ],
    body: `## Merci {#merci}

En une journée, vous nous avez envoyé énormément de retours, sur notre Discord et depuis le site, et le 12 octobre vous avez enregistré **près de 200 parties** avec OriginsMeta Tracker, même avec les serveurs du jeu qui allaient et venaient une bonne partie de la journée. Chaque partie entre dans les win rates d'[Analytics](/fr/analytics) : Légendaires, decks de la communauté, archétypes et cartes, patch par patch, uniquement des totaux. Beaucoup des nouveautés ci-dessous viennent directement de vos messages.

## Créez votre layout {#layout}

Les panneaux au-dessus du jeu ont maintenant quatre styles, depuis le nouveau bouton **Create your layout** à côté du nom de votre deck (l'application est en anglais) :

- **Classic** : votre deck dans une colonne à gauche, avec la Légendaire en bandeau comme dans notre [deck builder](/fr/deck-builder) ; la Légendaire et les cartes révélées de l'adversaire dans un bandeau en haut à droite.
- **Minimal** : deux bandeaux, vos 12 cartes et la Légendaire en bas à gauche à côté de votre main, celles de l'adversaire en haut à droite.
- **Structured** : deux colonnes sur les côtés ; à droite, au-dessus du panneau de mana du jeu, les cartes de l'adversaire, celles qui restent dans son deck et le mana des deux joueurs avec la direction du combat.
- **Custom** : vous choisissez vertical ou horizontal, cartes illustrées ou seulement les noms en lignes, cartes par ligne, opacité du fond, si les cartes épuisées disparaissent et ce que montre chaque panneau.

Chaque style se souvient de l'endroit où vous placez ses panneaux, et la source OBS suit le style choisi.

## Panneaux seulement pendant la partie {#en-partie}

Une nouvelle option n'affiche les panneaux que pendant que vous jouez : ils apparaissent au premier round et disparaissent une trentaine de secondes après la fin, dans la source OBS aussi. Elle utilise le scanner d'écran : scanner désactivé, les panneaux restent visibles.

## Setup et une page principale plus nette {#setup}

La page principale de l'application ne montre plus que votre jeu : le deck choisi, vos chiffres, vos parties et leurs résultats. Le compte, le scanner d'écran, les panneaux et les options de l'application sont derrière le bouton **Setup**. Le tutoriel recommence une fois pour tout le monde, pour montrer où les choses ont changé de place.

## Correctifs et mises à jour {#correctifs}

- Plus de case vide en bas du Deck tracker : c'était un emplacement réservé que le jeu garde dans certains decks, pas une carte.
- Un deck que vous modifiez dans le jeu se met à jour tout de suite dans le tracker, sans attendre la partie suivante.
- Quand une nouvelle version sort, un avis bien visible vous demande d'attendre avant de lancer le jeu : l'application ne se met à jour que jeu fermé.

Le [guide d'installation](/fr/tracker#installation) de la page Tracker tient maintenant en cinq étapes courtes.

## Comment mettre à jour {#mettre-a-jour}

Si vous avez déjà OriginsMeta Tracker, il se met à jour tout seul en 0.4.1 jeu fermé. Si vous êtes nouveau, téléchargez-le depuis la [page Tracker](/fr/tracker) : le compte OriginsMeta est gratuit.

OriginsMeta est un site de fans non officiel, non affilié à Koin Games.`,
    faq: [
      { q: "Comment changer le style des panneaux d'OriginsMeta Tracker ?", a: "Appuyez sur Create your layout, à côté du nom de votre deck sur la page principale de l'application : il ouvre Setup sur les quatre styles (Classic, Minimal, Structured et Custom). Les panneaux ouverts se rouvrent dans le nouveau style." },
      { q: "Faut-il retélécharger OriginsMeta Tracker 0.4.1 ?", a: "Non : si vous l'avez déjà, l'application se met à jour toute seule en 0.4.1 jeu fermé. Les nouveaux venus la téléchargent depuis la page Tracker avec un compte OriginsMeta gratuit." },
    ],
  },
  "upgrade-meta-1012": {
    title: "Upgrade Meta : OriginsMeta Tracker 0.4.0 pour tous, les win rates ouverts dans Analytics et un nouveau menu",
    metaTitle: "OriginsMeta Tracker 0.4.0 pour Origins TCG",
    description:
      "OriginsMeta Tracker 0.4.0 est pour tous avec un compte gratuit : il enregistre vos parties d'Origins TCG, et ses win rates sont ouverts à tous dans Analytics.",
    summary:
      "OriginsMeta Tracker, notre application Windows qui enregistre vos parties d'Origins TCG, est désormais disponible pour tous avec un compte OriginsMeta gratuit : la version 0.4.0 se télécharge depuis la page Tracker. Les win rates qu'elle recueille sont ouverts à tous dans la nouvelle section Analytics, et le menu change : Guides, Cartes et Lieux se trouvent sous Database.",
    highlights: [
      { label: "OriginsMeta Tracker pour tous", text: "la version 0.4.0, le nouveau nom d'OriginsMeta Analytics, sur la page Tracker", anchor: "tracker" },
      { label: "Seulement avec un compte", text: "le compte est gratuit, et l'application ne fonctionne qu'associée", anchor: "compte" },
      { label: "Les win rates dans Analytics", text: "Légendaires, decks, archétypes et cartes, ouverts à tous", anchor: "analytics" },
      { label: "Un nouveau menu", text: "Database avec Guides, Cartes et Lieux ; Analytics avec le Tracker", anchor: "menu" },
    ],
    body: `## OriginsMeta Tracker pour tous {#tracker}

Jusqu'à hier, OriginsMeta Analytics, notre application Windows pour Origins TCG, était testée par les Creators, les Auteurs, les joueurs Pro et le Staff ([la version du 11 octobre](/fr/news/upgrade-meta-1011)). À partir d'aujourd'hui, elle s'appelle **OriginsMeta Tracker** et tout le monde peut la télécharger : la version 0.4.0 est sur la [page Tracker](/fr/tracker), avec le [guide d'installation pas à pas](/fr/tracker#installation).

Elle fait ce qu'elle faisait déjà : elle enregistre vos parties toute seule quelques secondes après la fin, lit les cartes jouées dans la fenêtre du jeu avec le scanner d'écran, affiche le Deck tracker en direct avec les cartes de l'adversaire et ajoute un overlay pour OBS. Elle ne touche jamais au jeu, et aucune image ne quitte votre PC.

## Seulement avec un compte OriginsMeta {#compte}

Pour télécharger l'application, vous vous connectez à OriginsMeta : le compte est gratuit. L'application ne fonctionne qu'associée à votre compte : après l'installation, créez un code sur la [page Tracker de votre compte](/fr/account/tracker) et saisissez-le dans l'application. Elle vérifie l'association au démarrage et toutes les 4 heures, en n'envoyant que son jeton.

Si vous avez déjà l'application, inutile de la télécharger de nouveau : elle se met à jour toute seule vers la version 0.4.0, puis vous demande d'associer votre compte si ce n'est pas encore fait.

## Les win rates, ouverts à tous dans Analytics {#analytics}

Les win rates calculés à partir des parties enregistrées avec l'application sont désormais ouverts à tous dans [Analytics](/fr/analytics) : Légendaires, decks de la communauté, archétypes, cartes, confrontations entre Légendaires et Légendaires que vous affrontez le plus, patch par patch. Seulement des totaux : jamais de noms, de parties isolées ni qui les a jouées. Les decks de la communauté affichent le win rate de leur liste exacte sur leur page et dans la [liste des decks](/fr/decks).

Jusqu'à hier, ces chiffres étaient l'onglet "Win rate" de la tier list : l'ancienne adresse mène maintenant à Analytics.

## Un nouveau menu {#menu}

Le menu du haut change pour faire de la place : **Database** réunit les [Guides](/fr/guides), les [Cartes](/fr/cards) et les [Lieux](/fr/locations), et **Analytics** contient les win rates et la page [Tracker](/fr/tracker). Sur téléphone, vous les trouvez dans le Menu.

OriginsMeta est un site de fans non officiel, non affilié à Koin Games.`,
    faq: [
      {
        q: "Comment télécharger OriginsMeta Tracker ?",
        a: "Connectez-vous à OriginsMeta (le compte est gratuit), ouvrez la page Tracker et appuyez sur le bouton de téléchargement. Le guide d'installation de la même page explique chaque étape, de l'extraction du zip à l'association de l'application à votre compte.",
      },
      {
        q: "Peut-on utiliser OriginsMeta Tracker sans compte ?",
        a: "Non : depuis la version 0.4.0, l'application ne fonctionne qu'associée à un compte OriginsMeta. Elle vérifie l'association au démarrage et toutes les 4 heures, en n'envoyant que son jeton.",
      },
      {
        q: "Où sont les win rates d'Origins TCG sur OriginsMeta ?",
        a: "Dans Analytics, dans le menu du haut : les win rates des Légendaires, des decks de la communauté, des archétypes et des cartes, patch par patch, d'après les parties enregistrées avec OriginsMeta Tracker.",
      },
    ],
  },
  "upgrade-meta-1011": {
    title: "Upgrade Meta : OriginsMeta Analytics 0.3.4, le tracker de parties d'Origins TCG avec un Deck tracker en direct",
    metaTitle: "OriginsMeta Analytics 0.3.4 : tracker Origins TCG",
    description:
      "OriginsMeta Analytics 0.3.4 : l'app Windows qui enregistre vos parties d'Origins TCG, avec Deck tracker en direct et cartes adverses. Bientôt pour tous.",
    summary:
      "OriginsMeta Analytics 0.3.4 est sortie, la version qui clôt cette semaine de travail sur notre app Windows pour Origins TCG. Elle enregistre vos parties toute seule pendant que vous jouez, lit les cartes dans la fenêtre du jeu et affiche un Deck tracker en direct : votre deck avec les cartes déjà piochées, les cartes restant dans le deck, la vie de votre héros et les cartes de l'adversaire au fur et à mesure. Aujourd'hui, elle est testée par les Creators, les Auteurs, les joueurs Pro et le Staff ; elle sera bientôt disponible pour tous.",
    highlights: [
      { label: "Vos parties, enregistrées", text: "résultat, deck, rounds, les cartes jouées des deux côtés et la Légendaire de l'adversaire, toutes seules, quelques secondes après la fin", anchor: "parties" },
      { label: "Deck tracker en direct", text: "vos 12 cartes qui s'assombrissent quand vous les piochez, la Légendaire, les cartes restant dans le deck et la vie de votre héros", anchor: "deck-tracker" },
      { label: "Les cartes de l'adversaire", text: "sa Légendaire, sa vie et les cartes qu'il révèle, une à une", anchor: "adversaire" },
      { label: "Plein écran ou fenêtre", text: "de n'importe quelle taille, démo et playtest, et elle se met à jour toute seule", anchor: "ecran" },
      { label: "Bientôt pour tous", text: "aujourd'hui, elle est testée par les Creators, les Auteurs, les joueurs Pro et le Staff", anchor: "pour-tous" },
    ],
    body: `## La version 0.3.4 {#version}

OriginsMeta Analytics est notre app Windows pour Origins TCG : elle enregistre vos parties pendant que vous jouez et vous montre en direct ce qui se passe dans votre deck. La version 0.3.4, publiée le 11 octobre 2026, clôt une semaine de travail pendant laquelle l'app a appris à lire les parties dans la fenêtre du jeu, car depuis le patch 0.7 le jeu n'enregistre plus les données des parties sur votre PC. C'est encore une version de test : la capture de couverture vient d'une vraie partie de la Demo 2.0, avec par-dessus les deux panneaux de l'app et ce qu'ils lisaient à ce moment-là (round 7), sans les noms des joueurs.

## Vos parties, enregistrées toutes seules {#parties}

Vous ouvrez l'app, vous jouez et, quelques secondes après la fin, la partie est dans votre historique : le résultat, le deck choisi dans le jeu, les rounds, les cartes jouées par vous et par votre adversaire round par round et la Légendaire de l'adversaire vue sur l'écran VS. Si vous reliez l'app à votre compte OriginsMeta, vos parties sont aussi sur le site.

Pour lire les cartes, l'app utilise le **scanner d'écran** : il ne regarde que la fenêtre d'Origins TCG, reconnaît les cartes sur votre PC et n'envoie aucune image. Seuls les identifiants des cartes arrivent sur le site, jamais les noms des joueurs. Le jeu n'est jamais modifié : aucun fichier écrit, aucune mémoire lue, rien qui change la façon de jouer.

## Le Deck tracker en direct {#deck-tracker}

Le nouveau Deck tracker, dessiné par Davdas pour être compris d'un coup d'œil, pas pour être lu : vos 12 cartes en grand, dans une grille 4 × 3 par coût. Une carte s'éteint un peu quand vous avez pioché l'une de ses deux copies (« 1/2 ») et devient sombre quand vous les avez piochées toutes les deux : l'app lit aussi les cartes de votre main. En dessous, votre Légendaire à part (elle s'assombrit, avec un zoom, au moment où vous la piochez), les cartes encore dans le deck et la vie de votre héros, les deux segments de l'anneau sous le héros.

![Le Deck tracker pendant une partie de la Demo 2.0 : cartes piochées assombries, 8 cartes dans le deck, 2 segments de vie](/media/analytics/deck-tracker-me.webp)

## Les cartes de l'adversaire {#adversaire}

Un second panneau, un peu plus petit, pour l'adversaire : sa Légendaire, sa vie et les cartes qu'il révèle, qui apparaissent une à une au fil de la partie. Il commence vide et n'affiche jamais de cases vides.

![Le panneau de l'adversaire : Dracula, un segment de vie restant, Quasimodo et Captain Ahab révélés](/media/analytics/deck-tracker-opp.webp)

Les deux panneaux restent au-dessus du jeu, sans le cadre de Windows : faites-les glisser où vous voulez, élargissez-les par les bords, vous n'aurez jamais à les faire défiler. Les mêmes panneaux sont aussi une source Navigateur pour OBS, pour celles et ceux qui streament.

## Plein écran ou fenêtre, démo et playtest {#ecran}

L'app fonctionne avec Origins TCG en plein écran ou dans une fenêtre de n'importe quelle taille et forme, quelle que soit la mise à l'échelle de Windows, avec la démo Steam et avec le playtest. Quand nous publions une nouvelle version, elle la télécharge et redémarre à jour toute seule, jamais pendant une partie.

## Bientôt pour tous {#pour-tous}

Aujourd'hui, OriginsMeta Analytics est testée par les Creators, les Auteurs, les joueurs Pro et le Staff du site : ils jouent avec chaque jour et nous disent ce qui ne va pas. Elle sera bientôt disponible au téléchargement pour tous, avec les pages de win rate qui utiliseront les parties de celles et ceux qui relient l'app (seulement des totaux, jamais qui a joué). Nous annoncerons la date ici et sur [notre Discord](https://discord.gg/RAG7nnrNGP).

OriginsMeta est un site de fans non officiel, non affilié à Koin Games.`,
    faq: [
      { q: "Quand OriginsMeta Analytics sera-t-elle disponible pour tous ?", a: "Bientôt : aujourd'hui, elle est testée par les Creators, les Auteurs, les joueurs Pro et le Staff. Nous annoncerons la date dans les actus et sur le Discord d'OriginsMeta." },
      { q: "OriginsMeta Analytics modifie-t-elle ou lit-elle le jeu ?", a: "Elle ne touche jamais au jeu : elle lit seulement l'image de la fenêtre d'Origins TCG et les fichiers que le jeu enregistre sur votre PC, sans rien écrire. Les images restent sur votre PC et seuls les identifiants des cartes arrivent sur le site, jamais les noms des joueurs." },
      { q: "Fonctionne-t-elle en plein écran et en fenêtre ?", a: "Oui, depuis la version 0.3.4 : plein écran ou fenêtre de n'importe quelle taille et forme, quelle que soit la mise à l'échelle de Windows, avec la démo Steam et avec le playtest." },
    ],
  },
  "upgrade-meta-1007": {
    title: "Upgrade Meta : OriginsMeta parle français, quatrième langue du site, avec toutes les cartes, guides et actus",
    metaTitle: "Upgrade Meta : OriginsMeta pour Origins TCG, en français",
    description:
      "OriginsMeta est en français : interface, actus, guides, 230 cartes, 44 lieux et Deck builder, avec les textes des cartes lus dans le jeu en français.",
    summary:
      "Depuis le 7 octobre 2026, OriginsMeta est aussi en français : l'interface, les actus, les 20 guides, les 230 cartes, les 44 lieux, la FAQ, les événements, MetaShifting, le Deck builder, les tier lists et les pages de la communauté, sur originsmeta.com/fr avec les mêmes adresses que les autres langues. Depuis le 8 octobre, les textes français des cartes sont les textes officiels du jeu, lus dans le jeu carte par carte. Les guides des decks, les guides de la communauté et les BD sont traduits en français automatiquement, et si vous lisez le français et trouvez une erreur, écrivez-nous.",
    highlights: [
      { label: "Le français est arrivé", text: "tout le site sur /fr : interface, actus, guides, cartes, lieux, FAQ, événements, MetaShifting, Deck builder, tier lists et communauté", anchor: "francais" },
      { label: "Les textes des cartes, désormais ceux du jeu", text: "depuis le 8 octobre, les pages des cartes en français affichent le texte officiel, lu dans le jeu, et tout le site utilise les mots-clés du jeu", anchor: "textes-des-cartes" },
      { label: "La communauté en français", text: "guides des decks, guides de la communauté et BD traduits automatiquement, tournois en français, Discord avec le lien français", anchor: "communaute" },
      { label: "Pourquoi le français", text: "le jeu est traduit en français et, après l'espagnol, c'est la quatrième langue du site", anchor: "pourquoi-le-francais" },
      { label: "Aidez-nous", text: "si vous lisez le français et trouvez une erreur, écrivez-nous : le bouton Votre avis ou notre Discord", anchor: "aidez-nous" },
    ],
    body: `## Le français est arrivé {#francais}

Depuis le 7 octobre 2026, OriginsMeta est aussi en français, la quatrième langue du site après l'anglais, l'italien et l'espagnol. Changez de langue avec EN · IT · ES · FR en haut de chaque page (sur téléphone, dans le Menu). Chaque page garde la même adresse que dans les autres langues, avec le préfixe /fr/ : originsmeta.com/fr/cards, /fr/guides, /fr/deck-builder. Si votre navigateur est en français, originsmeta.com vous amène directement à la version française, et hreflang et sitemap répertorient les quatre versions de chaque page.

Ce qui est en français : l'interface, les 32 actus déjà publiées, les 20 [guides](/fr/guides), les pages des 230 [cartes](/fr/cards) (texte de la carte et note d'origine), les 44 [lieux](/fr/locations), la [FAQ](/fr/faq), les [événements](/fr/tournaments), l'historique des équilibrages ([MetaShifting](/fr/metashifting)), le [Deck builder](/fr/deck-builder), les [tier lists](/fr/tier-list) et les pages de la communauté. Nous écrivons un français standard, lisible dans tous les pays francophones, et les noms des cartes restent en anglais, comme dans le jeu.

Le français était déjà apparu dans la première version du site, en septembre 2026, et avait été retiré le 15 septembre : il revient refait de zéro, avec les mêmes règles SEO que les autres langues (un seul H1 par page, un title et une description propres, des liens internes, des données structurées).

## Les textes des cartes en français : ceux du jeu, depuis le 8 octobre {#textes-des-cartes}

Mise à jour du 8 octobre : nous avons lu les cartes dans le jeu en français. Les 122 cartes de la collection de la Demo 2.0 affichent désormais sur leur page le texte officiel français, comme en italien et en espagnol, et tout le site (pages des cartes, étiquettes des mots-clés, guides, actus, Deck builder) utilise les mots-clés du jeu. Trois diffèrent du glossaire provisoire de départ : First Strike se dit « Première frappe » (et non « Initiative »), un emplacement du plateau est une « case » et les personnages Evil, dans le texte des règles, sont « Mauvais ». Les cartes créées et les cartes retirées, que la collection du jeu n'affiche pas, restent notre traduction, désormais avec le glossaire du jeu, et leurs pages le disent. Les 44 lieux n'ont encore été vérifiés dans le jeu dans aucune langue.

À l'arrivée du français, le 7 octobre, les textes des cartes étaient une traduction d'OriginsMeta, écrite avec un glossaire provisoire des mots-clés (On Reveal « À la révélation », Shield « Bouclier », Trample « Piétinement », Deathtouch « Contact mortel », Defender « Défenseur », First Strike « Initiative »), et chaque page de carte en français le disait.

## La communauté en français {#communaute}

Ce que publie la communauté est aussi traduit en français, automatiquement, après la publication, comme c'est déjà le cas entre l'anglais, l'italien et l'espagnol : les guides des decks publiés (decks individuels et decks de tournoi), les guides de la communauté et les BD des Creators. Les traductions de ce qui est déjà en ligne arrivent dans les prochains jours. Les tournois peuvent aussi être créés en français, et [notre Discord](https://discord.gg/RAG7nnrNGP) annonce les nouveautés avec, en plus, le lien vers la page française.

## Pourquoi le français {#pourquoi-le-francais}

Origins TCG est traduit en français : la page Steam du jeu compte le français parmi ses 13 langues d'interface (l'audio complet est en anglais seulement). Après [l'espagnol, arrivé le 25 septembre](/fr/news/upgrade-meta-0925), le français est la quatrième langue d'OriginsMeta, pour la même raison : être lu dans les langues que parle le jeu.

## Aidez-nous à bien faire {#aidez-nous}

Si vous lisez le français et trouvez une erreur, une phrase maladroite ou un mot-clé qui ne correspond pas au jeu, dites-le-nous : avec le bouton Votre avis, sur chaque page, ou sur notre Discord. Nous lisons tout et corrigeons à la prochaine mise à jour.`,
    faq: [
      {
        q: "OriginsMeta est-il disponible en français ?",
        a: "Oui, depuis le 7 octobre 2026 : tout le site, avec les guides, les actus, les cartes, les lieux, les tier lists et le Deck builder. Changez de langue avec EN · IT · ES · FR en haut de la page ; les guides des decks de la communauté, les guides et les BD sont traduits automatiquement.",
      },
      {
        q: "Les textes français des cartes sont-ils officiels ?",
        a: "Oui, depuis le 8 octobre 2026 : nous avons lu dans le jeu en français les 122 cartes de la collection de la Demo 2.0, et leurs pages affichent le texte officiel, comme en italien et en espagnol (lus le 25 septembre). Les cartes créées et les cartes retirées, que la collection du jeu n'affiche pas, restent notre traduction avec le glossaire du jeu, et leurs pages le disent.",
      },
      {
        q: "Les decks et les guides de la communauté sont-ils traduits en français ?",
        a: "Oui, automatiquement après la publication : les guides des decks publiés, les guides de la communauté et les BD des Creators. Les traductions de ce qui est déjà en ligne arrivent dans les prochains jours, et les tournois peuvent aussi être créés en français.",
      },
    ],
  },
  "upgrade-meta-1005": {
    title: "Upgrade Meta : les decks de tournoi, trois decks Conquest publiés ensemble avec un seul guide",
    metaTitle: "Upgrade Meta : les decks de tournoi d'Origins TCG",
    description:
      "Nouveau sur OriginsMeta : les decks de tournoi, trois decks Conquest d'Origins TCG publiés ensemble avec un guide, règles de la Crimson Cup déjà vérifiées.",
    summary:
      "La section Decks a désormais deux parties : decks simples et decks de tournoi. Un deck de tournoi est un trio de decks Conquest publié avec un seul guide qui explique comment ils travaillent en équipe, et le site vérifie pour vous les règles de la Crimson Cup avant la publication.",
    highlights: [
      { label: "Decks de tournoi", text: "trois decks Conquest et un guide sur une seule page, dans Decks", anchor: "decks-de-tournoi" },
      { label: "Comment publier", text: "mode Tournoi dans le deck builder, puis « Publier les 3 decks »", anchor: "publier" },
      { label: "Règles Conquest", text: "trois Légendaires différentes et au moins 8 cartes différentes entre deux decks", anchor: "regles" },
      { label: "La page d'un trio", text: "le rôle de chaque deck, les trois codes du jeu, les votes et le guide traduit", anchor: "page-trio" },
      { label: "Pour les streamers", text: "lien court, commande de chat !deck, overlay pour OBS et image du trio", anchor: "streamers" },
    ],
    body: `## Decks de tournoi {#decks-de-tournoi}

Dans un tournoi Conquest comme la Crimson Cup, vous n'apportez pas un deck, vous en apportez trois. Jusqu'ici, OriginsMeta n'avait que des decks simples : un trio devait donc être publié en trois pages séparées, chacune avec son guide. Le menu [Decks](/fr/decks) a désormais deux parties : **Decks simples** et **[Decks de tournoi](/fr/decks/tournament)**.

Un deck de tournoi, ce sont trois decks publiés ensemble, avec **un seul guide** pour tout le trio : le plan de jeu des trois decks et le rôle de chacun (quand le choisir, quels matchups il couvre), plus les points forts, les points faibles, les matchups et des notes si vous voulez les ajouter.

## Comment publier un deck de tournoi {#publier}

1. Ouvrez le [deck builder](/fr/deck-builder) et passez en **Tournoi (3 decks)**. Le bouton « Publier un deck de tournoi » de la page [Decks de tournoi](/fr/decks/tournament) l'ouvre déjà dans ce mode.
2. Construisez les decks A, B et C. Le tableau sous les decks indique combien de cartes différentes compte chaque paire.
3. Quand les trois decks sont complets et respectent les règles, appuyez sur **Publier les 3 decks**.
4. Donnez un nom au trio, écrivez le plan de jeu et le rôle de chaque deck, puis publiez.

Vous devez être [connecté](/fr/login). Vos decks de tournoi sont dans [votre compte](/fr/account), où vous pouvez les modifier, les masquer ou les supprimer, et sur votre profil public. Chaque compte peut publier autant de decks de tournoi que de decks simples (5 pour les comptes de la communauté, 20 pour les Auteurs, sans limite pour les Creators, les joueurs Pro et le Staff), comptés à part.

## Les règles Conquest, vérifiées pour vous {#regles}

Chaque trio respecte les règles de la Crimson Cup, celles que le deck builder utilise déjà :

- **trois Légendaires différentes**, une par deck ;
- **au moins 8 cartes uniques différentes entre deux decks** : chaque carte compte une fois, Légendaire comprise, donc deux decks peuvent avoir au plus 5 cartes en commun.

Si un trio ne les respecte pas, le bouton reste désactivé et le deck builder vous dit ce qui ne va pas ; le site vérifie de nouveau au moment de publier. Notre [guide du Conquest](/fr/guides/origins-tcg-conquest) explique comment construire trois decks qui tiennent ensemble.

## La page d'un trio {#page-trio}

- Le plan de jeu en haut, puis **les trois decks** : pour chacun, son rôle dans le trio, les cartes entières, le **code du jeu** à coller dans Origins TCG et « Ouvrir dans le deck builder ».
- Un encadré avec les règles Conquest et les cartes différentes entre chaque paire de decks.
- Des **votes** de 1 à 5 étoiles, comme pour les decks simples (jamais sur votre propre trio).
- Le guide s'écrit dans une langue et se **traduit automatiquement** dans les autres langues du site.
- Quand vous publiez, le trio est annoncé en direct sur notre [Discord](https://discord.gg/RAG7nnrNGP), dans #community-decks, et vos abonnés reçoivent une notification si vous êtes Creator, Auteur, joueur Pro ou Staff.
- Dans votre compte, vous voyez les visites, les codes copiés et les clics de vos trios : ce sont des estimations, comme pour les decks simples.

## Pour les streamers {#streamers}

Chaque deck de tournoi a les mêmes outils que les decks simples, dans le menu « Pour les streamers » de sa page :

- un **lien court**, originsmeta.com/d/ suivi du code du trio, à dire en stream ;
- la **commande de chat !deck** pour Nightbot, StreamElements et Fossabot, qui écrit dans le chat le trio et ses trois Légendaires ;
- un **overlay pour OBS** avec les trois decks, vertical ou horizontal ;
- une **image** du trio à télécharger en 16:9 ou 9:16.

La commande et l'overlay ne sont proposés qu'à la personne qui a publié le trio. Le [guide du streaming](/fr/guides/streaming-tools) explique pas à pas comment les ajouter.

## Participez {#participer}

Construisez vos trois decks dans le [deck builder](/fr/deck-builder), publiez-les et envoyez le lien à votre équipe avant le tournoi. Soyez parmi les premiers à publier dans [Decks de tournoi](/fr/decks/tournament).`,
    faq: [
      {
        q: "Comment publier trois decks Conquest ensemble sur OriginsMeta ?",
        a: "Dans le deck builder, passez en mode Tournoi, construisez les decks A, B et C avec trois Légendaires différentes et au moins 8 cartes différentes entre deux decks, puis appuyez sur « Publier les 3 decks » et écrivez un seul guide pour le trio.",
      },
      {
        q: "Les decks de tournoi respectent-ils les règles de la Crimson Cup ?",
        a: "Oui. Chaque trio a trois Légendaires différentes et au moins 8 cartes uniques différentes entre deux decks, Légendaire comprise. Le deck builder et le site le vérifient avant la mise en ligne du trio.",
      },
    ],
  },
  "upgrade-meta-1003": {
    title: "Upgrade Meta : draft contre le Cerveau, versions des decks, decks enregistrés et nouveaux filtres de cartes",
    metaTitle: "Upgrade Meta : draft et versions des decks d'Origins TCG",
    description:
      "Nouveau sur OriginsMeta : draft d'Origins TCG contre notre bot ou un ami, decks à mettre à jour vers la 0.7, decks enregistrés et tendance, nouveaux filtres.",
    summary:
      "Ces derniers jours, OriginsMeta a reçu un draft d'Origins TCG gratuit, contre notre bot ou contre un ami, et vous pouvez désormais mettre à jour vos decks publiés vers le patch 0.7 sans perdre le nom, le guide et les votes. Vous pouvez aussi enregistrer les decks qui vous plaisent, trouver ceux qui sont en tendance, filtrer les cartes par coût, mot-clé, Puissance et Santé, et voir l'avant et l'après des cartes modifiées par chaque patch.",
    highlights: [
      { label: "Draft", text: "trois formats contre le Cerveau, notre bot, ou contre un ami dans un salon en ligne", anchor: "draft" },
      { label: "Versions des decks", text: "mettez à jour un deck publié vers le patch 0.7 en gardant son nom, son guide et son lien", anchor: "versions-des-decks" },
      { label: "Decks enregistrés et tendance", text: "le bouton Enregistrer, les tris Tendance et Les plus enregistrés, et le filtre par version du jeu", anchor: "decks-enregistres" },
      { label: "Cartes et MetaShifting", text: "filtres par coût, mot-clé, Puissance et Santé, et l'avant et l'après de chaque patch", anchor: "cartes" },
      { label: "OriginsMeta Analytics", text: "notre tracker de parties, en pause depuis le patch 0.7 : dites-nous s'il vous intéresse", anchor: "analytics" },
      { label: "Connexion et profil", text: "le code de l'e-mail à côté du lien et une page à part pour votre profil public", anchor: "compte" },
      { label: "Guides et BD", text: "le guide des outils de stream et les BD dessinées en plusieurs langues", anchor: "guides-bd" },
    ],
    body: `## Draft contre le Cerveau ou contre un ami {#draft}

Le [Draft](/fr/draft) est une façon gratuite de construire un deck d'Origins TCG avec des cartes choisies une par une. Vous choisissez votre Légendaire et vos cartes, puis vous construisez le deck avec les règles du jeu (1 Légendaire et 12 cartes, chacune comptant deux fois : 25 cartes). Il y a trois formats :

- **Échange** : vous voyez 3 cartes, vous en gardez une, vous en donnez une à votre adversaire et la troisième est brûlée.
- **Triple** : 3 cartes communes, un joueur choisit, puis l'autre, et la troisième est brûlée. Vous voyez tout ce que prend votre adversaire.
- **Boosters** : des boosters de 6 cartes que vous vous passez à tour de rôle, comme dans un TCG papier. Vous ne voyez pas les choix de votre adversaire.

**Contre le Cerveau**, vous jouez tout de suite, sans compte : le Cerveau est notre bot et il ne sait que ce qu'un joueur à sa place saurait. **Contre un ami**, vous créez un salon et envoyez le lien ou le code : le draft commence dès que votre ami arrive, avec un temps limité pour chaque choix (quand le temps est écoulé, le Cerveau choisit pour celui qui ne l'a pas fait). Vous devez tous les deux être connectés.

À la fin, le Cerveau donne son verdict sur les deux decks, d'Exceptionnel à Faible, selon la courbe, les suppressions et les synergies : c'est l'avis du bot, la vraie partie se joue dans le jeu. Vous pouvez copier le code du jeu, ouvrir le deck dans le [deck builder](/fr/deck-builder) ou défier un ami sur le même draft, avec les mêmes cartes dans le même ordre.

## Versions des decks {#versions-des-decks}

Après le [patch 0.7](/fr/news/patch-0-7), beaucoup de decks publiés avaient des cartes qui coûtent désormais plus cher. Vous pouvez maintenant **mettre à jour les cartes d'un deck publié** en gardant son nom, son guide, ses vidéos et son lien : sur la page de votre deck, ou dans [votre compte](/fr/account), appuyez sur « Mettre à jour vers la version 0.7 », changez les cartes dans le deck builder et enregistrez. Avant d'enregistrer, vous voyez ce qui entre et ce qui sort.

Les versions précédentes restent sur la page du deck, sous « Versions de ce deck », avec leurs changements et leur note. Les votes ne sont jamais supprimés : la note affichée est celle de la version en vigueur, et les votes plus anciens restent attachés à la version qui les a reçus.

## Decks enregistrés et tendance {#decks-enregistres}

- **Enregistrer** : sur la page de chaque deck, un bouton permet de l'enregistrer. Vous retrouvez vos decks enregistrés dans [votre compte](/fr/account), sous « Decks enregistrés ». La liste n'est visible que par vous.
- **Nouveaux tris** dans [Decks](/fr/decks) : **Tendance**, les decks qui ont attiré le plus d'attention cette semaine (vues, codes copiés, votes et enregistrements), et **Les plus enregistrés**.
- **Version du jeu** : le panneau de filtres de Decks a désormais la version du jeu, avec le nombre de decks de chacune. Chaque deck affiche le patch pour lequel il a été construit.

## Cartes et MetaShifting {#cartes}

- Dans [Cartes](/fr/cards), une rangée de filtres par coût (de 0 à 6, et 7+) reste toujours visible, et sous « Plus de filtres » se trouvent le mot-clé et les plages de Puissance et de Santé, plus un bouton pour tout effacer.
- Dans [MetaShifting](/fr/metashifting), chaque patch s'ouvre désormais sur « Avant et après » : chaque carte dont le coût, la Puissance ou la Santé a changé, côte à côte, avec les valeurs modifiées mises en évidence.

## OriginsMeta Analytics {#analytics}

OriginsMeta Analytics est notre application Windows qui enregistre toute seule vos parties d'Origins TCG pendant que vous jouez : le deck, le résultat, les Légendaires affrontées, avec un overlay au-dessus du jeu et pour OBS. Elle est prête et elle fonctionne, mais depuis le patch 0.7 le jeu n'enregistre plus sur votre PC les données de partie que l'application lisait : pour l'instant, elle est en pause, et les pages de win rate sont désactivées.

Nous voulons la montrer à l'équipe de Koin Games et demander si ces données peuvent redevenir disponibles. Si elle vous intéresse, appuyez sur **« Oui, ça m'intéresse »** sur la page : plus les joueurs le demandent, plus la demande pèse.

## Connexion et profil {#compte}

- **Code de l'e-mail** : l'e-mail de connexion contient désormais un code à côté du lien. Si le lien s'ouvre dans un autre navigateur (votre téléphone, l'application Gmail) ou ne fonctionne pas, saisissez le code dans le panneau de connexion, sous « Vous avez déjà le code de l'e-mail ? ».
- **Votre page publique** : dans votre compte, sous votre page publique, le bouton « Modifier ma page publique » mène à une page à part avec votre bio, vos chaînes, votre photo et, pour les Creators, les Auteurs, les joueurs Pro et le Staff, la vitrine.
- **Menu** : sur ordinateur, Tier list et Deck builder ouvrent un sous-menu, avec les pages de la tier list, Analytics et le Draft.

## Guides et BD {#guides-bd}

- Un nouveau guide : [streamer Origins TCG](/fr/guides/streaming-tools), avec l'overlay pour OBS, la commande de chat !deck, les liens courts et le badge LIVE, pas à pas.
- Les BD peuvent désormais avoir une version dessinée dans chaque langue : les lecteurs voient la version dessinée dans leur langue à la place de la traduction automatique.
- Les guides des decks publiés avant le patch 0.7 gardent leur stratégie telle qu'elle a été écrite, avec une note en haut : les tableaux de cartes affichent les nouveaux coûts.

## Participez {#participer}

[Inscrivez-vous](/fr/login) gratuitement avec Discord ou votre e-mail, essayez le [Draft](/fr/draft) et mettez vos decks à jour vers le patch 0.7. Et [rejoignez notre Discord](https://discord.gg/RAG7nnrNGP) : tout ce qui sort sur le site y est annoncé.`,
    faq: [
      {
        q: "Existe-t-il un mode draft pour Origins TCG ?",
        a: "Pas encore dans le jeu, mais OriginsMeta en propose un gratuit sur originsmeta.com/fr/draft : trois formats contre le Cerveau, notre bot, sans compte, ou contre un ami dans un salon en ligne. À la fin, vous pouvez copier le code du jeu de votre deck.",
      },
      {
        q: "Comment mettre à jour mon deck publié vers le patch 0.7 ?",
        a: "Sur la page de votre deck ou dans votre compte, appuyez sur « Mettre à jour vers la version 0.7 », changez les cartes dans le deck builder et enregistrez. Le nom, le guide, les vidéos et le lien ne changent pas, et la version précédente reste sur la page avec sa note.",
      },
      {
        q: "Pourquoi les win rates sont-ils désactivés ?",
        a: "Depuis le patch 0.7, le jeu n'enregistre plus sur votre PC les données de partie qu'OriginsMeta Analytics lisait. L'application est en pause : si elle vous intéresse, dites-le sur la page Analytics, et nous la montrerons à Koin Games.",
      },
    ],
  },
  "playtest-patch-notes-1001": {
    title: "Notes de patch du playtest d'Origins TCG : missions séparées du classé et deux nouveaux lieux",
    metaTitle: "Playtest d'Origins TCG : missions, classé, lieux",
    description:
      "Le playtest d'Origins TCG mis à jour le 1er octobre : missions PvE séparées du classé, filtres du deck builder, deux nouveaux lieux et pool de tournoi.",
    summary:
      "Koin Games a mis à jour la build du playtest de la Demo 2.0, sa plus grosse mise à jour depuis la 0.6.3. Les missions deviennent uniquement PvE et ne bloquent plus l'accès au classé, le deck builder gagne des filtres et deux lieux arrivent. Les dix changements d'équilibrage sont ceux que la démo principale a déjà.",
    highlights: [
      { label: "Missions et classé séparés", text: "missions uniquement PvE, matchmaking du classé quand vous voulez", anchor: "missions-classe" },
      { label: "Un deck builder avec plus de filtres", text: "mots-clés au survol, une ou deux copies bien indiquées", anchor: "deck-builder" },
      { label: "Rang mondial sur l'écran d'avant-match", text: "pour les joueurs Grandmaster", anchor: "grandmaster" },
      { label: "Animations plus rapides", text: "et un curseur séparé pour le volume des voix", anchor: "vitesse-audio" },
      { label: "Dix changements d'équilibrage", text: "tous déjà dans la démo principale et sur OriginsMeta", anchor: "equilibrage" },
      { label: "Cinq changements de cartes inédits dans ces notes", text: "En Passant, Étourdi, Contact mortel, Boitata, Reflection", anchor: "nouveaux-changements" },
      { label: "Deux nouveaux lieux, un retiré", text: "Ballroom et Tectonic Decay arrivent, Ashen Grove s'en va", anchor: "nouveaux-lieux" },
      { label: "Un pool de lieux pour les tournois", text: "les parties en salon l'utilisent aussi", anchor: "pool-tournois" },
    ],
    body: `## Le playtest rattrape la démo {#playtest}

Koin Games a mis à jour le playtest de la Demo 2.0, la build à part à laquelle on accède par le Discord officiel. « C'est notre plus grosse mise à jour depuis la 0.6.3 », écrit l'équipe, qui prévient que la build sort tout droit du développement : il y aura des bugs et des éléments provisoires. Beaucoup de ces changements, ajoute l'équipe, étaient déjà arrivés dans la démo principale avec [la mise à jour du 21 septembre](/fr/news/demo-patch-notes-0921) et le [patch 0.7](/fr/news/patch-0-7).

## Missions et classé séparés {#missions-classe}

Les missions et les boss sont désormais entièrement PvE : vous n'affrontez que des bots, et ils ne servent qu'à débloquer des decks. Ils ont leur propre bouton Jouer sur l'écran des Missions, si bien que le bouton Jouer de l'écran d'accueil ne sert plus qu'au vrai matchmaking, que vous pouvez utiliser quand vous voulez.

- Vous n'avez plus à terminer toutes les missions pour que le matchmaking du classé vous trouve un adversaire : il essaie de vous en trouver un adapté chaque fois que vous jouez en classé. L'équipe y travaille encore.
- **Dans ce playtest, les missions de deck ne peuvent pas être accomplies depuis le mode classé.** L'équipe les réactivera dans une build future. S'il vous reste des decks à débloquer, jouez les missions depuis la zone Missions.
- Le parcours de récompenses étale les gains sur davantage de missions, et l'écran des Missions permet de changer de deck.

Comment fonctionne le classé dans la démo, et ce que nous savons de la ladder, c'est dans [notre guide du mode classé](/fr/guides/origins-tcg-ranked).

**Mise à jour du 11 octobre :** avec la mise à jour 0.7.1 du playtest du 8 octobre, les parties classées comptent de nouveau pour les missions de deck, et les missions peuvent toujours se jouer en PvE depuis l'espace Missions ([les notes de patch de la 0.7.1](/fr/news/playtest-patch-notes-0-7-1#classe-missions)).

## Deck builder, fil d'actualités et Grandmaster {#interface}

### Un deck builder avec plus de filtres {#deck-builder}

Une nouvelle barre d'outils avec plus de filtres. Au survol d'une carte de la collection, ses mots-clés s'affichent. Le deck montre désormais clairement de quelles cartes vous avez deux copies et de quelles une seule : les nouveaux joueurs s'y perdaient.

### Un fil d'actualités dans le jeu {#actus-dans-le-jeu}

Le jeu a son propre fil d'actualités : si vous lisez les notes là, écrit l'équipe, vous l'avez déjà vu.

### Rang mondial sur l'écran d'avant-match {#grandmaster}

Les joueurs de la division Grandmaster, la plus haute, affichent désormais leur rang mondial sur l'écran qui précède la partie.

### Gradation des cartes : pas encore {#gradation}

Les visuels de la gradation des cartes ne sont pas dans cette mise à jour, et les informations « How Grading Works » que vous trouverez sont provisoires : l'équipe vous demande de les ignorer. Elle demande en revanche vos retours sur l'ouverture des boosters, sur Discord.

## Vitesse et audio {#vitesse-audio}

Les animations et les pauses entre elles sont plus rapides. « Il reste encore beaucoup de travail là-dessus », écrit l'équipe : la vitesse reste l'une de ses priorités les plus hautes. Les voix sont plus professionnelles et mieux mixées, et il y a un curseur séparé pour le volume des voix.

## Équilibrage des cartes : tout est déjà sur OriginsMeta {#equilibrage}

Les dix changements d'équilibrage des notes sont ceux que la démo principale a reçus avec la mise à jour du 21 septembre et avec le patch 0.7 : les pages des cartes, le [deck builder](/fr/deck-builder) et [MetaShifting](/fr/metashifting) les utilisent déjà. Format : mana · Puissance/Santé pour les personnages, mana seul pour les sorts.

| Carte | Avant | Après | Dans la démo depuis |
| --- | --- | --- | --- |
| Dorothy | 5 · 1/1 | 4 · 1/1 | 21 septembre |
| Wicked Stepmother | 4 · 3/6 | 4 · 4/6 | 21 septembre |
| Beauty | 4 · 1/1 | 4 · 2/1 | 21 septembre |
| Christopher Robin | 4 · 4/5 | 4 · 5/4 | 21 septembre |
| Magic Carpet | 4 · 3/4 | 4 · 4/4 | 21 septembre |
| Quasimodo | 3 · 2/5 | 3 · 3/4 | 21 septembre |
| Roo | 2 · 2/3 | 2 · 2/4 | 21 septembre |
| Bagheera | 1 · 1/1 | 2 · 1/1 | patch 0.7 |
| Spellbook | 3 | 4 | patch 0.7 |
| Mind Palace | 2 | 3 | patch 0.7 |

## Les cartes dont l'effet change {#effets}

### Inédits dans ces notes {#nouveaux-changements}

Cinq changements n'apparaissent pas dans les notes de patch de la démo du 21 et du 29 septembre :

- **En Passant** peut désormais cibler des cases occupées : si la case est occupée, votre allié reste où il est mais inflige quand même ses dégâts.
- **Étourdi** est désormais retiré à la fin du combat.
- **Contact mortel** ne détruit plus les personnages avec Bouclier.
- **Boitata** devrait mieux se comporter, surtout quand les deux joueurs en ont un.
- **Reflection** a un texte un peu plus clair ; l'équipe admet que la carte aura peut-être besoin d'une intervention plus profonde pour devenir plus intuitive.

Nous ne savons pas encore s'ils sont déjà dans la démo principale : nous vérifierons dans le jeu avant de changer les pages des cartes.

### Déjà dans la démo {#deja-dans-la-demo}

- Don Quixote a lui-même Défenseur, en plus de le donner aux ennemis de son lieu (21 septembre : les notes de la démo disaient seulement qu'il gagnait Défenseur).
- Twister Toss peut déplacer un allié vers une case occupée, et les deux échangent leur place (patch 0.7).
- Van Helsing's Tools : Silver Bullet peut toucher les barrières ; Wooden Stake peut cibler des personnages non blessés, mais ne fonctionne que si le personnage est blessé au moment où il se résout (21 septembre).
- Heroic Charge se cumule correctement quand il est lancé plus d'une fois (21 septembre).
- Spellbook et Humpty ne peuvent plus se générer eux-mêmes comme carte aléatoire (patch 0.7).
- Les personnages avec Choisissez peuvent choisir de nouveau s'ils reviennent dans votre main, et ils gardent leurs statistiques (21 septembre, pour Frog Prince et Magic Carpet).
- Les cartes gardent leurs statistiques dans le cimetière : une Mummy renforcée revient avec toute sa Puissance (21 septembre).

## Lieux {#lieux}

### Deux nouveaux, un retiré {#nouveaux-lieux}

- **Ballroom** (nouveau) : après le combat, pour les deux joueurs, un personnage aléatoire ici retourne dans la main de son propriétaire.
- **Tectonic Decay** (nouveau) : après le combat, infligez 1 dégât aux deux barrières ici.
- **Ashen Grove** (retiré) : quand vous jouiez un personnage ici, vous défaussiez votre carte la plus à droite, puis vous piochiez une carte.

Les notes comparent le playtest à sa build précédente. Notre page des [Lieux](/fr/locations), la liste de la Demo 2.0 au 21 septembre, a déjà Ballroom et a encore Ashen Grove, tandis que Tectonic Decay n'y est pas : nous la mettrons à jour quand nous aurons vu quels lieux sont dans la démo principale.

### Rareté et pool de tournoi {#pool-tournois}

La rareté des lieux est désormais une vraie rareté, commun, rare, très rare ou ultra rare, qui ne dépend plus du nombre de lieux dans le jeu : le même changement que la démo a reçu avec le patch 0.7.

Les tournois ont désormais leur propre pool de lieux, si bien qu'on peut inclure ou exclure des lieux des compétitions sans changer les parties de tous les jours. Le premier exemple est la [Crimson Cup](/fr/news/crimson-cup-format-check-in) : certains des lieux les plus capables de renverser une partie sont hors de son pool. L'équipe dit que la liste complète est dans sa dernière annonce ; nous la rapporterons dès que nous l'aurons lue.

**Mise à jour du 7 octobre :** la liste est arrivée avec le post Steam du 5 octobre : Junkyard, Cloning Lab, Reflecting Pool, Amplifying Amphitheatre, Giant's Beacon, The Colosseum et Nostradamus' Call sont hors du pool de la Crimson Cup ([notre article](/fr/news/crimson-cup-prizepool-qualifiers#lieux)).

Dans cette build, les parties en salon (Create/Join Room Battle) utilisent le pool de tournoi : c'est le moyen de s'entraîner avec les lieux de la Crimson Cup.

## Ce que nous ne savons pas encore {#inconnues}

- Si les cinq nouveaux changements de cartes, Tectonic Decay et le retrait d'Ashen Grove sont déjà dans la démo principale.
- Quels lieux sont hors du pool de la Crimson Cup : réponse arrivée le 5 octobre, voir la mise à jour ci-dessus.
- Le nouveau texte de Reflection.

## Ce qui change sur OriginsMeta {#sur-le-site}

- Les statistiques des cartes ne changent pas : les dix changements d'équilibrage sont dans la base de cartes, le deck builder et MetaShifting depuis le 21 et le 29 septembre.
- Les pages d'En Passant, de Boitata et de Reflection gardent leur texte actuel jusqu'à ce que nous lisions le nouveau dans le jeu.
- La page des [Lieux](/fr/locations) reste telle quelle jusqu'à ce que nous ayons vérifié les nouveaux lieux dans la démo principale.

## D'où viennent ces notes {#sources}

Les notes de patch que l'équipe a publiées sur le [Discord officiel d'Origins TCG](https://discord.gg/originstcg) le 1er octobre, avec la mise à jour du playtest ; comment rejoindre le playtest est expliqué dans le salon Discord demo-v2-playtest-instructions. Au 1er octobre, elles ne sont pas sur Steam.`,
    faq: [
      {
        q: "Faut-il terminer les missions pour jouer en classé dans le playtest d'Origins TCG ?",
        a: "Non. Depuis la mise à jour du playtest du 1er octobre 2026, les missions sont uniquement PvE et servent à débloquer des decks, et le matchmaking du classé vous trouve un adversaire chaque fois que vous jouez en classé. Dans ce playtest, toutefois, les missions de deck ne peuvent pas être accomplies depuis le classé : jouez-les depuis l'écran des Missions.",
      },
      {
        q: "La mise à jour du playtest change-t-elle les statistiques des cartes pour la Crimson Cup ?",
        a: "Non. Ses dix changements d'équilibrage, comme Dorothy à 4 mana et Bagheera à 2, sont ceux que la démo principale a déjà reçus les 21 et 29 septembre 2026 ; le patch 0.7 est le dernier patch d'équilibrage avant le tournoi.",
      },
      {
        q: "Comment s'entraîner avec les lieux de la Crimson Cup ?",
        a: "Dans la build du playtest, les parties en salon (Create/Join Room Battle) utilisent le pool de lieux des tournois, dont certains des lieux les plus capables de renverser une partie ont été retirés pour la Crimson Cup.",
      },
    ],
  },
  "patch-0-7": {
    title: "Patch 0.7, le dernier d'équilibrage avant la Crimson Cup : rework de Twister Toss, trois cartes plus chères",
    metaTitle: "Patch 0.7 d'Origins TCG : Twister Toss et trois nerfs",
    description:
      "Patch 0.7 d'Origins TCG, le dernier d'équilibrage avant la Crimson Cup : rework de Twister Toss, Bagheera, Mind Palace et Spellbook coûtent 1 de plus.",
    summary:
      "Le patch 0.7, deuxième mise à jour de la démo, est le dernier patch d'équilibrage avant la Crimson Cup. Twister Toss reçoit un rework, Bagheera, Mind Palace et Spellbook coûtent 1 mana de plus, et les lieux apparaissent désormais selon leur rareté. Il corrige aussi Humpty, Spellbook, Heroic Charge et les Défenseurs multiples, et porte le jeu à 13 langues.",
    highlights: [
      { label: "Le dernier patch d'équilibrage avant la Crimson Cup", text: "sorti le 29 septembre, trois semaines avant la première qualification", anchor: "crimson-cup" },
      { label: "Rework de Twister Toss", text: "le sort déplace un allié vers n'importe quelle case et l'échange avec la carte déjà présente", anchor: "twister-toss" },
      { label: "Trois cartes coûtent 1 de plus", text: "Bagheera 2, Mind Palace 3, Spellbook 4", anchor: "couts" },
      { label: "Humpty et Spellbook ne se donnent plus eux-mêmes", anchor: "humpty-spellbook" },
      { label: "Main pleine", text: "une carte renvoyée brûle désormais au lieu de faire échouer la capacité", anchor: "main-pleine" },
      { label: "Heroic Charge et Défenseur corrigés", anchor: "bugs" },
      { label: "Les lieux ont une rareté", text: "commun, rare, très rare ou ultra rare", anchor: "lieux" },
      { label: "13 langues dans le jeu", anchor: "langues" },
      { label: "Boogeyman", text: "les notes disent qu'il change, pas comment", anchor: "boogeyman" },
    ],
    body: `## Le dernier patch d'équilibrage avant la Crimson Cup {#crimson-cup}

« C'est le DERNIER patch d'équilibrage avant le tournoi », écrit l'équipe. La Crimson Cup commence le 20 octobre avec la qualification EMEA, pendant le Steam Next Fest, et se joue en Conquest à trois decks ([les règles](/fr/news/crimson-cup-format-check-in)). Le 24 septembre, l'équipe avait dit que le dernier patch d'équilibrage arriverait deux semaines avant le festival : il est arrivé le 29 septembre, trois semaines avant. Si le programme tient, ce sont ces coûts et ces statistiques qui serviront pour le tournoi.

L'image officielle l'appelle Steam Demo Update #2, version 0.7 : c'est la deuxième mise à jour de la démo, après [celle du 21 septembre](/fr/news/demo-patch-notes-0921).

## Tous les changements d'équilibrage {#equilibrage}

Format : mana · Puissance/Santé pour les personnages, mana seul pour les sorts.

| Carte | Avant | Après | Ce qui change |
| --- | --- | --- | --- |
| Bagheera | 1 · 1/1 | 2 · 1/1 | coûte 1 de plus |
| Mind Palace | 2 | 3 | coûte 1 de plus |
| Spellbook | 3 | 4 | coûte 1 de plus ; ses sorts aléatoires ne peuvent plus être Spellbook |
| Twister Toss | 1 | 1 | rework : déplace un allié vers n'importe quelle case et l'échange avec la carte déjà présente |

Aucune Légendaire ne change de coût, de statistiques ni de capacité : Dorothy reçoit seulement une explication plus claire de ses mots-clés.

## Rework de Twister Toss {#twister-toss}

Jusqu'ici Twister Toss, un sort à 1 mana, ne faisait qu'une chose : déplacer un allié. Après le rework, il déplace un allié vers n'importe quelle case et, si une autre carte s'y trouve déjà, les deux échangent leur place.

Il peut aussi cibler des cases occupées. L'équipe donne deux exemples :

- éloigner un personnage puis le ramener à sa place dans la même manche ;
- détruire votre personnage avec Trash for Treasure et déplacer aussitôt un autre personnage sur sa case.

Sur OriginsMeta, Twister Toss est dans trois decks publiés, dont le [Dorothy Combo](/fr/guides/dorothy-combo-guide) : Dorothy grandit chaque fois qu'un allié se déplace. Les notes de patch ne donnent pas le nouveau texte de la carte : sa page affiche l'ancien, avec un avertissement, jusqu'à ce que nous lisions le nouveau dans le jeu.

## Trois cartes coûtent 1 de plus {#couts}

Parmi les 35 decks publiés sur OriginsMeta (décompte à 00:13 CEST le 30 septembre), Mind Palace est dans 22 et Spellbook dans 17 : ce sont les deux cartes les plus jouées du site. Bagheera est dans 13. Le classement complet est dans [les cartes les plus jouées](/fr/tier-list/most-played).

### Bagheera : 2 mana {#bagheera}

Bagheera reste un 1/1 dont la capacité À la révélation lui donne +2⚔️/+2❤️ sur une case centrale. À 1 mana, c'était un 3/3 dès la première manche ; désormais, il arrive au plus tôt à la deuxième manche.

### Mind Palace : 3 mana {#mind-palace}

Le sort qui pioche 2 cartes coûte désormais 3.

### Spellbook : 4 mana {#spellbook}

Pour le reste de la partie, Spellbook ajoute à votre main un sort aléatoire au début de chaque manche, à jouer avant le combat, sinon il est défaussé. La carte coûte désormais 4, et ses sorts aléatoires ne peuvent plus être Spellbook.

## Capacités modifiées et correctifs {#correctifs}

### Humpty et Spellbook ne se donnent plus eux-mêmes {#humpty-spellbook}

Ils ne peuvent plus se donner eux-mêmes comme carte aléatoire. La capacité À la mort de Humpty ajoute une carte aléatoire à votre main : ce ne peut plus être Humpty. Le sort aléatoire que Spellbook ajoute à chaque manche ne peut plus être Spellbook.

### Main pleine : la carte renvoyée brûle {#main-pleine}

Quand une carte est renvoyée dans une main déjà pleine, elle brûle désormais (elle est perdue) au lieu que la capacité échoue. Parmi les cartes de la Demo 2.0, cela concerne celles qui renvoient une carte en main : White Queen et Stroke of Midnight, qui renvoient N'IMPORTE QUEL personnage dans la main de son propriétaire, et Koschei et Dracula, qui se renvoient eux-mêmes.

### Freeze! et Dorothy : mots-clés expliqués {#mots-cles}

Au survol, ils expliquent désormais les mots-clés qu'ils utilisent, et ils apparaissent dans la recherche par mot-clé de la collection.

## Correctifs de bugs {#bugs}

### Heroic Charge {#heroic-charge}

Heroic Charge donne aux alliés +2⚔️ et Piétinement pour cette manche. Si un personnage qu'il a renforcé perd ses capacités, le +2⚔️ reste désormais ; Piétinement est toujours retiré.

### Plusieurs Défenseurs {#defenseurs}

Quand vous avez plusieurs Défenseurs dans un lieu et que l'un d'eux est étourdi, c'est désormais toujours l'autre qui défend à sa place.

## Les lieux ont désormais une rareté {#lieux}

Chaque lieu est désormais commun, rare, très rare ou ultra rare, et la rareté décide de sa fréquence d'apparition. L'équipe le dit ainsi : attendez-vous aux lieux familiers dans la plupart des parties, et à quelques-uns que vous ne verrez que « tous les trente-six du mois ». Les notes de patch ne disent pas quel lieu a quelle rareté : la page des [Lieux](/fr/locations) liste tous les lieux de la Demo 2.0 avec leurs effets, et nous ajouterons la rareté dès que nous la connaîtrons.

## 13 langues dans le jeu {#langues}

Le jeu prend désormais en charge 13 langues : anglais, français, italien, allemand, espagnol (Espagne), japonais, coréen, polonais, portugais (Brésil), portugais (Portugal), russe, chinois simplifié et espagnol (Amérique latine). Le 30 septembre, la page Steam liste les mêmes 13 pour l'interface, avec l'audio complet en anglais seulement.

## Boogeyman {#boogeyman}

Le résumé en tête des notes de patch dit que « Twister Toss, Heroic Charge et Boogeyman se comportent désormais différemment », mais aucune ligne des notes ne dit ce qui change pour Boogeyman. Sa capacité À la révélation détruit l'allié de son lieu qui a la Puissance la plus basse, y compris lui-même. Nous mettrons cet article à jour quand l'équipe l'expliquera.

## Ce que nous ne savons pas encore {#inconnues}

- Quel lieu a quelle rareté.
- Le nouveau texte de Twister Toss, et si un échange compte pour un ou deux déplacements pour Dorothy.
- Ce qui change pour Boogeyman.

## Ce qui change sur OriginsMeta {#sur-le-site}

- Les pages de Bagheera, Mind Palace et Spellbook affichent le nouveau coût, et chaque carte du patch a le changement dans son historique d'équilibrage, avec un lien vers le post Steam.
- La page de Twister Toss affiche encore l'ancien texte, avec un avertissement, jusqu'à ce que nous lisions le nouveau dans le jeu.
- [MetaShifting](/fr/metashifting) place le patch 0.7 en tête, et le [deck builder](/fr/deck-builder) utilise les nouveaux coûts : Bagheera compte désormais comme une carte à 2 dans la courbe de mana.
- Les decks publiés gardent leur liste, avec leur date de création et le patch en vigueur ce jour-là ; leur courbe de mana utilise les nouveaux coûts. Les guides des decks qui contiennent ces cartes sont mis à jour.

## D'où viennent ces notes {#sources}

- Le post officiel Steam du 29 septembre, « A small demo update is about to land! », publié avant l'arrêt des serveurs pour le patch.
- Le numéro 0.7 et le nom Steam Demo Update #2 viennent de l'image officielle de la mise à jour, la couverture de cet article. Certains créateurs de contenu avaient appelé « patch 0.7 » la mise à jour du 21 septembre : sur ce site, celle-ci reste « Démo · 21 sept. ».`,
    faq: [
      {
        q: "Qu'est-ce qui change avec le patch 0.7 d'Origins TCG ?",
        a: "Twister Toss reçoit un rework ; Bagheera (de 1 à 2 mana), Mind Palace (de 2 à 3) et Spellbook (de 3 à 4) coûtent 1 de plus ; les lieux ont désormais une rareté qui décide de leur fréquence d'apparition ; Humpty et Spellbook ne peuvent plus se donner eux-mêmes ; une carte renvoyée dans une main pleine brûle désormais ; Heroic Charge et les Défenseurs multiples sont corrigés ; le jeu prend en charge 13 langues.",
      },
      {
        q: "Le patch 0.7 est-il le dernier patch d'équilibrage avant la Crimson Cup ?",
        a: "Oui : l'équipe l'appelle le dernier patch d'équilibrage avant le tournoi. Il est sorti le 29 septembre 2026 ; la Crimson Cup commence le 20 octobre avec la qualification EMEA, pendant le Steam Next Fest.",
      },
      {
        q: "Comment fonctionne Twister Toss après le patch 0.7 ?",
        a: "Le sort coûte toujours 1 mana. Il déplace un allié vers n'importe quelle case et, si une autre carte s'y trouve déjà, les deux échangent leur place. Il peut aussi cibler des cases occupées : vous pouvez éloigner un personnage et le ramener dans la même manche, ou en détruire un avec Trash for Treasure et déplacer un autre sur sa case.",
      },
    ],
  },
  "upgrade-meta-0929": {
    title: "Upgrade Meta : outils pour les créateurs, abonnements et notifications, guides de la communauté et BD",
    metaTitle: "Upgrade Meta : les outils pour les créateurs",
    description:
      "Nouveau sur OriginsMeta : profils et annuaire des créateurs, !deck et overlay OBS en stream, abonnements, guides de la communauté et BD. Devenez Creator.",
    summary:
      "Cette semaine, OriginsMeta a ouvert toute une section pour ceux qui créent du contenu sur Origins TCG : profils vitrine, annuaire des créateurs, outils pour le stream, statistiques des decks, guides de la communauté et BD publiées directement sur le site. Vous pouvez désormais suivre vos joueurs préférés et recevoir une notification quand ils publient ou passent en direct. Vous voulez devenir Creator ? Écrivez à Pierluigi sur notre Discord.",
    highlights: [
      { label: "Profils des créateurs", text: "une page vitrine, le lien court originsmeta.com/@nom et l'annuaire des créateurs", anchor: "profils" },
      { label: "Outils pour le stream", text: "la commande !deck dans le chat, un overlay OBS, l'image du deck et le badge LIVE", anchor: "stream" },
      { label: "Publiez plus", text: "vidéos et liens sur les decks, statistiques, artwork de la Légendaire, guides, BD et tournois", anchor: "publier" },
      { label: "Devenez Creator", text: "écrivez à Pierluigi sur notre Discord", anchor: "devenir-creator" },
      { label: "Abonnements et notifications", text: "decks, guides, BD et streams des profils que vous suivez", anchor: "suivre" },
      { label: "Rôles et succès", text: "Staff, Creator, Auteur, Pro et Communauté, des succès sur chaque profil, des messages au staff", anchor: "roles" },
      { label: "Decks, tier lists et guides", text: "les meilleurs decks du moment, les tier lists signées, trois nouveaux guides et la date du Kickstarter", anchor: "decks-guides" },
    ],
    body: `## Profils des créateurs {#profils}

Si vous créez du contenu sur Origins TCG (streams, vidéos, guides, decks), OriginsMeta a désormais une place pour vous. Les profils avec le rôle Creator, Auteur, Pro ou Staff ont une **page vitrine** : une couverture (l'un des 8 fonds ou votre propre image), une photo plus grande, une couleur d'accent, une phrase courte, votre Légendaire préférée, un deck et une vidéo à la une, vos horaires de stream (affichés dans le fuseau horaire de chaque visiteur), plus votre bio, vos chaînes et les langues dans lesquelles vous créez. Tout le monde peut ajouter une photo de profil.

Chaque profil a aussi un **lien court** à partager : originsmeta.com/@votrenom. Et la page [Créateurs et auteurs](/fr/creators) rassemble tous ceux qui ont l'un de ces rôles et ont rempli une bio ou ajouté une chaîne, avec des filtres par rôle, langue et plateforme.

## Outils pour le stream {#stream}

- **La commande \`!deck\` dans le chat** : ajoutez-la à Nightbot, StreamElements ou Fossabot et votre chat reçoit votre dernier deck publié, avec sa Légendaire, le lien et le code du jeu.
- **Un overlay OBS** qui affiche votre deck en stream, en vertical ou en horizontal, et se met à jour tout seul quand vous en publiez un nouveau.
- **L'image du deck**, prête pour les réseaux sociaux, les miniatures 16:9 et les stories 9:16.
- **Le badge LIVE** : quand vous streamez Origins TCG sur Twitch, il apparaît à côté de votre nom sur les decks, les profils et dans l'annuaire. La page [Live](/fr/live) montre qui est en direct en ce moment, et le bandeau du calendrier en haut indique « En direct ».

Vous trouverez tout cela sous « Pour les streamers » sur la page de chacun de vos decks.

## Publiez plus {#publier}

- **Vidéos et liens sur les decks** : jusqu'à 3 vidéos YouTube ou Twitch et 5 liens sur chaque deck, avec un lecteur qui ne se charge qu'au clic.
- **Statistiques des decks** : dans votre compte, vous voyez les visites, les copies du code du jeu, les clics sur les liens et les lectures de vidéos de chacun de vos decks, sur 7 jours, 30 jours et au total. Vous et le staff êtes les seuls à les voir.
- **Artwork de la Légendaire** : les Creators peuvent mettre leur propre artwork de la Légendaire sur leurs decks. La carte officielle reste sur la page de la carte.
- **Guides de la communauté** : Auteurs, Creators, joueurs Pro et Staff publient leurs guides directement sur le site, traduits automatiquement dans les deux autres langues. Tous les autres peuvent toujours [nous envoyer un guide](/fr/guides/submit).
- **BD** : les Creators publient leurs BD parmi les actus, avec le texte traduit automatiquement.
- **Tournois** : Creators, joueurs Pro et Staff peuvent inscrire leurs tournois publics au calendrier, avec leur propre couverture.

## Devenez Creator {#devenir-creator}

Le rôle Creator est attribué par le staff d'OriginsMeta. Si vous créez du contenu sur Origins TCG et voulez devenir Creator, **écrivez à Pierluigi sur [notre Discord](https://discord.gg/RAG7nnrNGP)**.

## Abonnements et notifications {#suivre}

Avec un compte, vous pouvez **suivre** les profils qui ont le rôle Creator, Auteur, Pro ou Staff. Quand ils publient un deck, un guide ou une BD, ou passent en direct sur Twitch, vous recevez une notification dans l'enveloppe en haut du site. Vous retrouvez les profils que vous suivez dans [votre compte](/fr/account). Les notifications restent sur le site : pas d'e-mails.

## Rôles et succès {#roles}

- **Cinq rôles**, avec leur tag à côté du nom : Staff, Creator, Auteur, Pro et Communauté.
- **Des succès** sur chaque profil, comme Premier deck, Favori du public, Deck du mois et Tournoi gagné.
- **Messages au staff** : depuis votre compte, vous pouvez nous écrire et lire nos réponses, y compris à vos retours.

## Decks, tier lists et guides {#decks-guides}

- Dans [Decks](/fr/decks), les meilleurs decks d'Origins TCG du moment, classés par les votes de la communauté.
- Dans la [tier list de la communauté](/fr/tier-list/community), les tier lists signées par le Staff, les Creators, les Auteurs et les joueurs Pro.
- Les tier lists, les cartes, les decks et le Deck builder commencent désormais par le contenu, avec des titres plus compacts.
- Trois nouveaux guides : [les 11 Légendaires](/fr/guides/origins-tcg-legendaries), [le mode classé](/fr/guides/origins-tcg-ranked) et [le Conquest](/fr/guides/origins-tcg-conquest).
- Le [guide du Kickstarter](/fr/guides/origins-tcg-kickstarter) a la date confirmée par le PDG de Koin Games : le 27 octobre.

## Participez {#participer}

[Inscrivez-vous](/fr/login) gratuitement avec Discord ou votre e-mail, publiez vos decks et suivez les joueurs que vous aimez. Et [rejoignez notre Discord](https://discord.gg/RAG7nnrNGP) : tout ce qui sort sur le site y est publié aussi.`,
    faq: [
      {
        q: "Comment devenir Creator sur OriginsMeta ?",
        a: "Le rôle Creator est attribué par le staff : si vous créez du contenu sur Origins TCG, écrivez à Pierluigi sur le Discord d'OriginsMeta (discord.gg/RAG7nnrNGP).",
      },
      {
        q: "Comment afficher mon deck en stream ?",
        a: "Ouvrez la page de votre deck et allez dans « Pour les streamers » : vous y trouverez la commande !deck pour Nightbot, StreamElements ou Fossabot, l'overlay OBS et l'image du deck.",
      },
      {
        q: "Qui puis-je suivre sur OriginsMeta ?",
        a: "Avec un compte, vous pouvez suivre les profils qui ont le rôle Creator, Auteur, Pro ou Staff et recevoir une notification sur le site quand ils publient un deck, un guide ou une BD, ou passent en direct sur Twitch.",
      },
    ],
  },
  "upgrade-meta-0925": {
    title: "Upgrade Meta : OriginsMeta parle espagnol, toutes les cartes en trois langues et ce qui arrive",
    metaTitle: "Upgrade Meta : OriginsMeta pour Origins TCG, en espagnol",
    description:
      "OriginsMeta est aussi en espagnol, et chaque carte de la Demo 2.0 a le texte officiel du jeu en trois langues. Plus un aperçu de ce que nous préparons.",
    summary:
      "OriginsMeta parle désormais aussi espagnol, et chaque carte de la Demo 2.0 affiche le texte officiel du jeu en anglais, en italien et en espagnol. Nous travaillons aussi sur un overlay, un outil de jeu pour tous les joueurs, et sur des façons de récompenser ce que vous créez : la première idée est un deck de la semaine choisi par vos votes. Merci de votre soutien : à la fin de l'article, vous trouverez tout ce qu'il faut pour participer.",
    highlights: [
      { label: "L'espagnol est arrivé", text: "tout le site, guides et actus compris, et les guides des decks de la communauté traduits automatiquement", anchor: "espagnol" },
      { label: "Chaque carte en trois langues", text: "les textes officiels du jeu en italien et en espagnol, vérifiés sur les 122 cartes de la Demo 2.0", anchor: "cartes" },
      { label: "Un overlay pour tous", text: "un outil de jeu pour tous les joueurs, en préparation : nous le montrerons quand il sera prêt", anchor: "overlay" },
      { label: "Le deck de la semaine", text: "choisi par vos votes : notre première idée pour récompenser ce que vous créez", anchor: "deck-de-la-semaine" },
      { label: "Merci", text: "à tous ceux qui se sont inscrits, ont publié des decks, voté et nous ont écrit", anchor: "merci" },
      { label: "Participez", text: "inscrivez-vous, construisez un deck, créez votre tier list, rejoignez notre Discord", anchor: "participer" },
    ],
    body: `## L'espagnol est arrivé {#espagnol}

Depuis le 25 septembre 2026, OriginsMeta est aussi en espagnol : cartes, decks, guides, actus, tier lists, Deck builder et tournois. Changez de langue avec EN · IT · ES en haut de chaque page (sur téléphone, dans le Menu). Nous écrivons en espagnol neutre, pour les joueurs d'Espagne et d'Amérique latine, et les noms des cartes restent en anglais, comme dans le jeu.

Les decks de la communauté parlent aussi toutes les langues : l'auteur écrit son guide dans sa langue, le site le traduit dans les deux autres, le signale sur la page et renvoie vers l'original. Un deck publié en italien se lit désormais aussi en anglais et en espagnol.

## Chaque carte en trois langues {#cartes}

Le 25 septembre, nous avons ouvert la démo en espagnol et en italien et lu une par une les 122 cartes de la collection. Les textes italiens et espagnols que vous trouvez maintenant dans la [liste des cartes](/fr/cards) sont les textes officiels du jeu : 101 textes espagnols et 88 textes italiens étaient différents de nos traductions, et ils ont été remplacés.

Les mots-clés utilisent aussi les termes officiels du jeu : On Reveal se dit « Alla rivelazione » en italien et « Al revelar » en espagnol. Sur les pages italiennes et espagnoles, vous retrouverez les mêmes termes dans les étiquettes de mots-clés de chaque page de carte, dans les guides et dans les actus. Les cartes créées et les cartes retirées n'apparaissent pas dans la collection du jeu, et nous n'avons pas encore vérifié les [Lieux](/fr/locations) dans le jeu : leur texte italien et espagnol est le nôtre, écrit avec le glossaire du jeu.

## Un overlay pour tous {#overlay}

Nous travaillons sur un overlay : un outil de jeu pour tous les joueurs d'Origins TCG, pas seulement pour ceux qui streament. Nous préférons le montrer plutôt que le décrire : nous vous en dirons plus dès que nous aurons quelque chose qui vaut le coup d'œil.

## Le deck de la semaine {#deck-de-la-semaine}

Nous voulons récompenser ceux qui créent, et donner plus de visibilité à vos decks, vos guides et vos tier lists. La première idée est un deck de la semaine, choisi d'après vos notes en étoiles. En attendant, si vous essayez un deck de la communauté, notez-le : les decks les mieux notés apparaissent déjà dans la [tier list](/fr/tier-list).

## Merci {#merci}

OriginsMeta est en ligne depuis le 15 septembre. En dix jours, vous vous êtes inscrits, vous avez publié des decks, voté et nous avez écrit avec des idées et des corrections, et plusieurs changements récents sont nés de vos messages. Merci : ce site grandit avec vous.

## Participez {#participer}

- [Inscrivez-vous](/fr/login) : gratuit, avec Discord ou votre e-mail, sans mot de passe. Avec un compte, vous pouvez publier vos decks, voter et enregistrer vos tier lists.
- [Construisez un deck](/fr/deck-builder) : gratuit, même sans compte. Copiez le code du jeu ou, avec un compte, publiez le deck sur le site avec votre guide.
- [Créez votre tier list](/fr/tier-list/create) et consultez la [tier list de la communauté](/fr/tier-list/community), qui devient un vrai classement à partir de 5 listes enregistrées.
- [Rejoignez notre Discord](https://discord.gg/RAG7nnrNGP) : les nouveaux articles et guides y arrivent dès leur publication. Le [Discord officiel d'Origins TCG](https://discord.gg/originstcg) est le serveur de Koin Games, pour les annonces et les inscriptions aux tournois.`,
    faq: [
      {
        q: "OriginsMeta est-il disponible en espagnol ?",
        a: "Oui, depuis le 25 septembre 2026 : tout le site, avec les guides, les actus, les tier lists et le Deck builder. Changez de langue avec EN · IT · ES en haut de la page ; les guides des decks de la communauté sont traduits automatiquement.",
      },
      {
        q: "Les textes italiens et espagnols des cartes sont-ils officiels ?",
        a: "Oui, pour les 122 cartes de la Demo 2.0 : nous les avons lus dans le jeu le 25 septembre 2026. Les cartes créées et retirées ne sont pas dans la collection du jeu et les Lieux n'ont pas encore été vérifiés dans le jeu : leur texte italien et espagnol est notre traduction, avec le glossaire du jeu.",
      },
      {
        q: "Comment publier un deck sur OriginsMeta ?",
        a: "Construisez-le dans le Deck builder, connectez-vous avec Discord ou votre e-mail et appuyez sur Publier sur le site : un court plan de jeu est obligatoire, le reste du guide est facultatif.",
      },
    ],
  },
  "crimson-cup-format-check-in": {
    title: "Règles de la Crimson Cup : Conquest à trois decks, listes cachées jusqu'au top 4 et check-in obligatoire",
    metaTitle: "Crimson Cup d'Origins TCG : règles, dates, prix, check-in",
    description:
      "Crimson Cup d'Origins TCG : Conquest à trois decks, 8 cartes uniques entre les decks, qualifications du 19 au 22 octobre, 10 000 dollars de prix et check-in.",
    summary:
      "Après le sondage auprès des joueurs, Koin Games a fixé les règles de la Crimson Cup : Conquest à trois decks, au moins 8 cartes uniques entre chaque paire de decks, listes cachées jusqu'au top 4 et aucun ban dans les matchs au meilleur des cinq manches. Le check-in ouvre deux heures avant chaque qualification et ferme cinq minutes avant le début, en même temps que la remise des decks : si vous le ratez, vous ne jouez pas. Le tournoi se joue sur la démo, pas sur le playtest.",
    highlights: [
      { label: "Conquest à trois decks", text: "au moins 8 cartes uniques entre chaque paire de decks", anchor: "format" },
      { label: "Listes cachées jusqu'au top 4", text: "au moment du ban, vous ne voyez que la Légendaire", anchor: "listes" },
      { label: "Au meilleur des cinq manches sans ban", text: "il faut gagner avec les trois decks", anchor: "meilleur-des-cinq" },
      { label: "Check-in", text: "ouvre deux heures avant, ferme cinq minutes avant le début avec la remise des decks", anchor: "check-in" },
      { label: "Entraînez-vous sur la démo", text: "le playtest recevra des mises à jour que le tournoi n'aura pas", anchor: "demo-playtest" },
      { label: "Dernier patch d'équilibrage", text: "sorti le 29 septembre : le patch 0.7", anchor: "equilibrage" },
      { label: "Prix", text: "10 000 dollars ; la répartition complète est arrivée le 5 octobre", anchor: "prix" },
    ],
    body: `## Conquest à trois decks {#format}

Il y a quelques jours, Koin Games a mené un sondage auprès des joueurs, et cette annonce tranche la question du format : la Crimson Cup se joue en Conquest avec trois decks. Entre chaque paire de decks, il doit y avoir au moins 8 cartes uniques.

Chaque deck compte 13 cartes différentes : la Légendaire et douze cartes de base, dont le jeu ajoute lui-même la seconde copie. Notre lecture est que deux decks peuvent avoir au plus 5 cartes en commun, mais l'annonce ne précise pas comment les cartes uniques sont comptées. Lors du Big Bob's Playtest Battle, en août, la règle était d'au moins neuf cartes de différence.

## Listes cachées jusqu'au top 4 {#listes}

Les decks restent privés jusqu'au top 4. Quand vous bannissez l'un des decks de votre adversaire, vous ne voyez que sa Légendaire.

## Au meilleur des cinq manches : pas de ban, gagner avec les trois {#meilleur-des-cinq}

Les matchs au meilleur des cinq manches (BO5) se jouent sans ban : pour remporter le match, il faut gagner avec les trois decks. Dans la première annonce, le 9 septembre, le BO5 était réservé à la grande finale, avec des matchs au meilleur des trois manches (BO3) avant.

## Check-in : soyez à l'heure {#check-in}

Le programme prévu pour chaque qualification :

1. Le check-in ouvre deux heures avant le début du tournoi.
2. Le check-in et la remise des decks ferment cinq minutes avant le début officiel.
3. Une courte fenêtre permet aux joueurs en liste d'attente de prendre les places libres, premier arrivé, premier servi.
4. La présentation du tournoi.
5. Les matchs commencent dès la fin de la présentation.

Si vous ne faites pas le check-in, vous ne pouvez pas jouer. Pour la qualification EMEA du 20 octobre, qui commence à 19:00 CEST, cela veut dire faire le check-in entre 17:00 et 18:55 CEST. La qualification AMER a lieu le 21 et l'APAC le 22 : horaires et places sont dans notre [guide du Steam Next Fest](/fr/guides/steam-next-fest-2026).

**Mise à jour du 7 octobre :** il y a désormais cinq qualifications. Le 5 octobre, Koin a ajouté AMER le 19 octobre à 19:00 EST et EMEA le 22 octobre à 19:00 CEST, et son nouveau calendrier place la qualification AMER du 21 à 21:00 EST, avec 32 qualifiés au lieu de 64 et 96 wild cards au lieu de 128. Sept lieux sont aussi hors du pool du tournoi. Tout est dans [notre article sur la cagnotte et les nouvelles qualifications](/fr/news/crimson-cup-prizepool-qualifiers).

## Démo ou playtest : où s'entraîner {#demo-playtest}

- La **démo** a la liste des cartes du tournoi. Le mode classé s'y active pour le Steam Next Fest, avec de nouvelles récompenses de classé. C'est la version sur laquelle s'entraîner.
- Le **playtest** est aujourd'hui identique à la démo, avec le mode classé déjà actif et quelques changements mineurs. Il recevra d'autres mises à jour et sera différent de la version du tournoi.

Vous pouvez jouer aux deux, mais le tournoi se tient sur la démo principale et uniquement avec les cartes qui y sont disponibles.

## Le dernier patch d'équilibrage {#equilibrage}

Le dernier patch d'équilibrage arrivera deux semaines avant le Steam Next Fest, qui commence le 19 octobre. Nous le suivrons carte par carte dans [MetaShifting](/fr/metashifting).

**Mise à jour du 30 septembre :** le dernier patch d'équilibrage est sorti plus tôt qu'annoncé, le 29 septembre. C'est le [patch 0.7](/fr/news/patch-0-7), que l'équipe appelle le dernier patch d'équilibrage avant le tournoi : Twister Toss reçoit un rework, et Bagheera, Mind Palace et Spellbook coûtent 1 de plus.

## Les prix {#prix}

Le post officiel sur X parle d'une cagnotte de 10 000 dollars, et l'annonce sur Discord dit que la cagnotte exacte sera communiquée la semaine prochaine. En septembre, Koin décrivait des prix d'une valeur totale de 10 000 dollars, entre une carte promo 1/1 exclusive, d'autres cartes promo, des boosters numériques, des boîtes et des cases Alpha, et de l'argent ([notre article](/fr/news/biggest-tournament-ever)).

**Mise à jour du 7 octobre :** la répartition est arrivée le 5 octobre. Le vainqueur reçoit une carte promo Dracula 1/1, deux cases de boîtes de boosters et 1 500 dollars en espèces ; les cartes promo vont jusqu'au top 32 et les boosters jusqu'au top 256. Le tableau complet est dans [notre article sur la cagnotte](/fr/news/crimson-cup-prizepool-qualifiers#prix).

## Ce que nous ne savons pas encore {#inconnues}

- La cagnotte exacte, attendue la semaine prochaine : elle est arrivée le 5 octobre, voir la mise à jour ci-dessus.
- Comment sont comptées les cartes uniques entre deux decks.

## D'où vient l'information {#sources}

- Le « Big Crimson Cup announcement » publié sur le Discord officiel d'Origins TCG le 24 septembre, qui renvoie aussi vers une nouvelle vidéo détaillant le tournoi.
- Le [post d'Origins TCG sur X](https://x.com/origins_tcg/status/2103111100321677670) du même jour, avec la cagnotte de 10 000 dollars.`,
    faq: [
      {
        q: "Combien de cartes uniques faut-il entre les decks de la Crimson Cup ?",
        a: "Au moins 8 cartes uniques entre chaque paire de decks, dit l'annonce du 24 septembre. Chaque deck compte 13 cartes différentes : notre lecture est que deux decks peuvent en partager au plus 5.",
      },
      {
        q: "Quand a lieu le check-in de la Crimson Cup ?",
        a: "Il ouvre deux heures avant chaque qualification et ferme cinq minutes avant le début, en même temps que la remise des decks. Si vous le ratez, vous ne pouvez pas jouer : pour la qualification EMEA de 19:00 CEST, faites le check-in entre 17:00 et 18:55 CEST.",
      },
      {
        q: "Sur quelle version se joue la Crimson Cup ?",
        a: "Sur la démo principale, uniquement avec les cartes qui y sont disponibles. Le playtest recevra d'autres mises à jour et sera différent de la version du tournoi.",
      },
    ],
  },
  "upgrade-meta-0924": {
    title: "Upgrade Meta : recherche dans le texte des cartes, tier list refaite, Lieux et notre propre Discord",
    metaTitle: "Upgrade Meta : nouveautés d'OriginsMeta pour Origins TCG",
    description:
      "En trois jours sur OriginsMeta : recherche dans le texte des cartes, tier list refaite, Lieux, profils publics et notre Discord. Merci, coachcronos.",
    summary:
      "OriginsMeta a beaucoup changé en trois jours : le Deck builder cherche désormais dans le texte des cartes, la tier list affiche trois sources côte à côte, et les Lieux, les profils publics et notre propre serveur Discord sont arrivés. Merci à coachcronos pour le stream et à tous ceux qui nous ont écrit : beaucoup de ces changements sont nés de vos demandes.",
    highlights: [
      { label: "Cherchez dans le texte des cartes", text: "dans le Deck builder et la base de cartes : tapez Reveal et il ne reste que les cartes avec une capacité À la révélation", anchor: "recherche" },
      { label: "Une tier list refaite", text: "OriginsMeta, Communauté et Les plus jouées côte à côte, MetaShifting sur sa propre page", anchor: "tier-list" },
      { label: "Les Lieux", text: "les 44 lieux de la Demo 2.0, avec recherche et filtres", anchor: "lieux" },
      { label: "Decks, guides et profils", text: "filtre par type d'auteur, date et patch sur chaque deck, profils publics, quatre nouveaux guides", anchor: "decks" },
      { label: "Cartes vérifiées dans le jeu", text: "les 122 cartes comparées une par une, plus le patch du 21 septembre", anchor: "cartes" },
      { label: "Un site plus lisible", text: "nouveau logo, cartes qui se retournent, calendrier qui défile", anchor: "apparence" },
      { label: "Notre propre Discord", text: "logo dans le menu, nouveaux articles et guides publiés automatiquement", anchor: "discord" },
      { label: "Merci, coachcronos", text: "pour le stream du 23 septembre", anchor: "merci-coachcronos" },
      { label: "Merci de nous écrire", text: "et dès aujourd'hui vous pouvez laisser votre nom dans le formulaire de feedback", anchor: "merci-feedback" },
    ],
    body: `## Cherchez dans le texte des cartes {#recherche}

Le premier message arrivé par le formulaire de feedback demandait quelque chose de précis : en construisant un deck autour de Mulan, la personne qui nous a écrit voulait ne voir que les cartes avec une capacité À la révélation (On Reveal) en tapant « Reveal » dans la recherche, comme on peut le faire dans le jeu. C'est désormais possible.

- La recherche du [Deck builder](/fr/deck-builder) regarde le nom, la saga et le **texte de la carte**. Tapez « Reveal » et il ne reste que les cartes avec une capacité À la révélation : il y en a 33 dans la démo actuelle.
- Les majuscules et les accents ne comptent pas, et avec plusieurs mots vous obtenez les cartes qui les contiennent tous, par exemple « reveal damage ».
- Sous les filtres, vous voyez combien de cartes restent, avec « Effacer les filtres » ; quand rien ne correspond, le Deck builder le dit au lieu d'afficher une liste vide.
- La même recherche fonctionne dans la [base de cartes](/fr/cards) et dans le champ « Rechercher une carte » en haut de chaque page. Sur le site italien, elle lit aussi le texte anglais du jeu, donc « draw » y fonctionne aussi.

## Une tier list refaite {#tier-list}

La [tier list](/fr/tier-list) affiche désormais trois sources côte à côte, chacune avec sa propre page :

- **OriginsMeta** : les tiers viennent uniquement des résultats des tournois, ils arriveront donc après la Crimson Cup ; en attendant, la page montre les decks les mieux notés et les cartes présentes dans le plus de decks.
- **[Communauté](/fr/tier-list/community)** : la moyenne des tier lists enregistrées par les membres, qui devient un classement à partir de 5 listes.
- **[Les plus jouées](/fr/tier-list/most-played)** : dans combien de decks publiés apparaît chaque carte. C'est de la popularité, pas du win rate.

Le suivi des équilibrages a sa propre page, [MetaShifting](/fr/metashifting), avec le patch le plus récent en premier. Dans l'outil [Créez votre tier list](/fr/tier-list/create), les cartes se déplacent vraiment par glisser-déposer ; sur téléphone, il y a la barre S A B C D, et avec un compte vous pouvez enregistrer votre liste, qui compte ensuite dans la tier list de la communauté.

## Les Lieux {#lieux}

Une nouvelle page [Lieux](/fr/locations) : les 44 lieux de la Demo 2.0, avec recherche par nom et par effet, des filtres par famille d'effets (dégâts, mana, déplacement et autres) et les cartes qu'ils mentionnent reliées à leur page. Pour voir comment ils changent une partie, lisez le [guide des Lieux](/fr/guides/origins-tcg-locations).

## Decks, guides et profils {#decks}

- Dans [Decks](/fr/decks), les filtres sont toujours visibles, avec un nouveau filtre par **type d'auteur** : Staff, Pro, Influencer, Communauté. Les decks sont triés du plus récent au plus ancien, et chacun affiche sa date de création et la version du jeu sur laquelle il a été construit.
- Chaque membre a une **page publique** avec ses decks publiés et ses tier lists enregistrées.
- Le Deck builder a quatre boutons : Publier sur le site, Enregistrer en privé (le deck reste dans votre profil et vous seul le voyez), Partager, Vider le deck. Le deck que vous construisez s'enregistre tout seul dans votre navigateur.
- Quatre nouveaux guides sur les decks publiés par Davdas : [On Reveal Mid Range](/fr/guides/on-reveal-midrange-guide) avec Mulan, [King of Value Trade](/fr/guides/king-of-value-trade-guide), [Dorothy Combo](/fr/guides/dorothy-combo-guide) et [The Trick-or-Treat Legion](/fr/guides/trick-or-treat-legion-guide).
- Vous avez écrit un guide ? [Envoyez-le-nous](/fr/guides/submit) : nous le lisons et, avec votre accord, nous le publions sous votre nom.

**Mise à jour du 27 septembre :** le filtre s'appelle désormais **Rôle**, et les rôles sont Staff, Creator, Auteur, Pro et Communauté : le tag Influencer n'existe plus. La personne qui a publié un deck se trouve sous **Publié par**.

## Cartes vérifiées dans le jeu {#cartes}

Le 22 septembre, nous avons comparé une par une les 122 cartes de la Demo 2.0 avec la collection du jeu : coûts, statistiques et alignements correspondaient tous, 16 textes non, et ils sont désormais ceux du jeu. La base contient aussi le [patch de la démo du 21 septembre](/fr/news/demo-patch-notes-0921) avec les 14 cartes qu'il modifie, et le haut du Deck builder indique à quelle version du jeu les cartes sont à jour. Aujourd'hui, nous avons aussi corrigé les mots-clés de Queen of Hearts et de Bagheera, qui étaient en retard sur leur texte.

## Un site plus lisible {#apparence}

Le logo est désormais un lettrage dessiné à la main. Sur les pages des decks, les cartes sont affichées entières et, à la souris, se retournent pour montrer leur texte ; l'aperçu des cartes ne garde que l'essentiel (nom, type, alignement et effet). Le calendrier sous le carrousel défile vraiment maintenant, lentement, et l'en-tête de la page d'accueil est plus court, pour que les actus tiennent sur le premier écran.

## Notre propre Discord {#discord}

OriginsMeta a son propre serveur Discord. Le logo Discord est dans le menu du haut (sur téléphone, dans « Menu ») et l'invitation est à la fin de chaque article. Les nouveaux articles et guides y sont publiés automatiquement dès leur mise en ligne sur le site. Le [Discord officiel d'Origins TCG](https://discord.gg/originstcg) reste le serveur de Koin Games, pour les annonces, les AMA et les inscriptions aux tournois.

## Merci, coachcronos {#merci-coachcronos}

Le 23 septembre, coachcronos nous a reçus en direct sur sa chaîne Twitch, avec Davdas et Pierluigi, pour parler du site et d'Origins TCG avec son chat. Merci du fond du cœur : pour la place qu'il nous a faite, pour l'enthousiasme qu'il met dans le jeu et pour nous avoir présentés à sa communauté. Plusieurs changements de cet article sont nés de ce stream : les filtres des decks toujours visibles, le filtre par type d'auteur et « Envoyez-nous votre guide ».

## Merci de nous écrire {#merci-feedback}

Le formulaire de feedback est ouvert depuis quelques jours et le staff lit chaque message. La recherche dans le texte des cartes est née ainsi, d'un message non signé : merci, qui que vous soyez. Dès aujourd'hui, le formulaire a aussi un champ pour votre nom ou pseudo, facultatif, pour que nous sachions qui remercier (nous ne le publions jamais sans vous le demander). Continuez à nous écrire : depuis le formulaire de feedback en bas à droite, avec [Envoyez-nous votre guide](/fr/guides/submit) ou sur notre Discord.`,
    faq: [
      {
        q: "Comment trouver les cartes avec une capacité À la révélation dans le Deck builder ?",
        a: "Tapez Reveal dans la recherche du Deck builder : il ne reste que les cartes avec une capacité À la révélation. La recherche regarde le nom, la saga et le texte de la carte, et fonctionne de la même façon dans la base de cartes.",
      },
      {
        q: "Comment rejoindre le Discord d'OriginsMeta ?",
        a: "Utilisez le logo Discord dans le menu du haut (sur téléphone, dans Menu) ou le bouton à la fin de chaque article. C'est le serveur d'OriginsMeta, distinct du Discord officiel d'Origins TCG géré par Koin Games.",
      },
      {
        q: "Comment suggérer un changement sur le site ?",
        a: "Utilisez le formulaire de feedback en bas à droite : une phrase suffit, le nom et l'e-mail sont facultatifs. Les guides passent par Envoyez-nous votre guide, dans la section Guides.",
      },
    ],
  },
  "demo-patch-notes-0921": {
    title: "Notes de patch de la démo du 21 septembre : Dorothy coûte 4, 14 cartes changent et The Gallows est corrigé",
    metaTitle: "Origins TCG : notes de patch de la démo du 21 septembre",
    description:
      "Le patch de la démo d'Origins TCG du 21 septembre : Dorothy à 4 mana, statistiques et textes de 14 cartes, deux règles du jeu et le lieu The Gallows.",
    summary:
      "Les changements d'équilibrage de la mise à jour de la démo du 21 septembre, comparés à la dernière version du playtest : Dorothy descend à 4 mana, huit cartes changent de statistiques, Itsy Bitsy Spider devient Evil, six cartes changent d'effet, et deux règles du jeu et The Gallows sont corrigés.",
    highlights: [
      { label: "Dorothy coûte 4", text: "un mana de moins pour la Légendaire qui grandit chaque fois qu'un allié se déplace", anchor: "dorothy" },
      { label: "Wicked Stepmother monte à 4 de Puissance", text: "la Légendaire avec Contact mortel passe de 3/6 à 4/6", anchor: "wicked-stepmother" },
      { label: "Christopher Robin revient à 5/4", text: "les statistiques qu'il avait avant le patch 0.6.3", anchor: "christopher-robin" },
      { label: "Cinq autres changements de statistiques", text: "Guy of Gisborne, Quasimodo, Beauty, Magic Carpet et Roo", anchor: "statistiques" },
      { label: "Itsy Bitsy Spider devient Evil", text: "auparavant Neutral, avec toutes les synergies des personnages Mauvais qui en découlent", anchor: "itsy-bitsy-spider" },
      { label: "Six cartes changent d'effet", text: "Silver Bullet, Don Quixote, Heroic Charge, Frog Prince, Magic Carpet, Wooden Stake", anchor: "effets" },
      { label: "Deux règles du jeu", text: "statistiques conservées au cimetière, Before combat avant les défausses Temporary", anchor: "regles" },
      { label: "The Gallows corrigé", text: "ne détruit plus dans le lieu où un personnage est déplacé", anchor: "the-gallows" },
    ],
    body: `## Tous les changements de statistiques {#statistiques}

Les chiffres sont comparés à la dernière version du playtest, la 0.6.3 : les mêmes statistiques que la base de cartes de ce site utilisait jusqu'à ce patch. Format : mana · Puissance/Santé ; ★ marque les Légendaires.

| Carte | Avant | Après | Ce qui change |
| --- | --- | --- | --- |
| Dorothy ★ | 5 · 1/1 | 4 · 1/1 | coûte 1 de moins |
| Wicked Stepmother ★ | 4 · 3/6 | 4 · 4/6 | +1 Puissance |
| Christopher Robin | 4 · 4/5 | 4 · 5/4 | retour aux statistiques d'avant la 0.6.3 |
| Guy of Gisborne | 6 · 3/3 | 6 · 4/4 | +1 Puissance, +1 Santé |
| Quasimodo | 3 · 2/5 | 3 · 3/4 | +1 Puissance, −1 Santé |
| Beauty | 4 · 1/1 | 4 · 2/1 | +1 Puissance |
| Magic Carpet | 4 · 3/4 | 4 · 4/4 | +1 Puissance, et une nouvelle règle sur ses buffs |
| Roo | 2 · 2/3 | 2 · 2/4 | +1 Santé |
| Itsy Bitsy Spider | 0 · 1/1, Neutral | 0 · 1/1, Evil | change d'alignement |

## Les deux Légendaires {#legendaires}

### Dorothy coûte 4 {#dorothy}

Dorothy peut se Déplacer à chaque manche et a +1/+1 pour chaque fois qu'un allié s'est déplacé dans la partie. À 4 mana, elle arrive une manche plus tôt, avec une manche de plus pour grandir. Dans le même patch, Roo, un personnage à 2 mana avec Déplacer, gagne 1 de Santé.

### Wicked Stepmother monte à 4 de Puissance {#wicked-stepmother}

La Légendaire avec Contact mortel, dont la capacité À la révélation donne Contact mortel à vos personnages Mauvais, passe de 3/6 à 4/6.

## Christopher Robin revient à 5/4 {#christopher-robin}

Le patch 0.6.3 l'avait fait passer de 5/4 à 4/5, plus solide mais frappant moins fort. Le patch de la démo remet les anciennes statistiques. Cette ligne figure dans les notes de patch publiées sur le Discord officiel, pas dans le post Steam.

## Itsy Bitsy Spider devient Evil {#itsy-bitsy-spider}

La 1/1 à 0 mana passe de Neutral à Evil. Cela importe pour toutes les cartes qui comptent les personnages Mauvais : la capacité À la révélation de Wicked Stepmother, par exemple, lui donne désormais aussi Contact mortel.

## Six cartes changent d'effet {#effets}

### Silver Bullet {#silver-bullet}

Elle peut désormais cibler les barrières aussi bien que les personnages.

### Don Quixote {#don-quixote}

Il a gagné Défenseur : c'est tout ce que les notes de patch disent de lui.

### Heroic Charge {#heroic-charge}

Le sort donne aux alliés +2 de Puissance et Piétinement cette manche. Quand il est répété, le buff de +2 de Puissance s'applique désormais de nouveau.

### Frog Prince et Magic Carpet {#frog-prince-magic-carpet}

Les deux ont une capacité À la révélation à choix (« Choose One »). Les buffs qu'ils avaient déjà ne sont plus effacés quand ils sont joués, et s'ils reviennent en main, ils peuvent choisir de nouveau. Magic Carpet gagne aussi 1 de Puissance.

### Wooden Stake {#wooden-stake}

La carte peut désormais cibler des personnages à pleine Santé, mais elle échoue toujours si la cible n'est pas blessée au moment où elle se révèle.

## Deux règles du jeu {#regles}

### Les statistiques restent au cimetière {#cimetiere}

Les statistiques d'un personnage ne sont plus réinitialisées au cimetière. Un personnage buffé avec Renaissance revient sur le plateau encore buffé, mais avec 1 de Santé.

### Before combat, puis les défausses Temporary {#before-combat}

Les capacités « Before combat » se déclenchent désormais avant que les cartes Temporary ne soient défaussées.

## The Gallows {#the-gallows}

Le lieu détruit toujours l'ennemi en face de la case où un personnage est entré. Si une capacité À la révélation déplace ce personnage vers un autre lieu, The Gallows ne détruit plus le personnage adverse dans le nouveau lieu.

## D'où viennent ces notes {#sources}

- Le post officiel sur Steam du 21 septembre, celui qui annonce la mise à jour, liste les changements de statistiques et les six cartes qui changent d'effet, « par rapport à la dernière version du playtest ». Le post de l'équipe sur Reddit dit la même chose.
- La version publiée sur le Discord officiel ajoute Christopher Robin, les deux règles du jeu et The Gallows. Nous la rapportons en entier.

Le patch n'a pas de numéro de version : l'équipe l'appelle les notes de patch de la démo du 21 septembre. Certains créateurs l'ont appelé « patch 0.7 », mais ce numéro n'apparaît pas dans les posts officiels sur cette mise à jour. Sur ce site, il apparaît comme « Démo · 21 sept. ».

**Mise à jour du 25 septembre :** nous avons ajouté la note sur le nom « patch 0.7 », que certains créateurs utilisent pour cette mise à jour.

**Mise à jour du 30 septembre :** le numéro 0.7 appartient officiellement à la mise à jour suivante, la Steam Demo Update #2 du 29 septembre, le dernier patch d'équilibrage avant la Crimson Cup : tous ses changements sont dans [les notes du patch 0.7](/fr/news/patch-0-7). Les statistiques de cet article sont celles d'avant ce patch.

## Ce qui change sur OriginsMeta {#sur-le-site}

- Chaque page de carte affiche les nouvelles statistiques et le changement dans son historique d'équilibrage, avec un lien vers le post Steam.
- [MetaShifting](/fr/metashifting) liste le patch à côté de ceux du playtest.
- Le [Deck builder](/fr/deck-builder) utilise les nouveaux coûts : Dorothy compte désormais comme une carte à 4 dans la courbe de mana.
- Le texte officiel des six cartes qui changent d'effet sera mis à jour quand la base de cartes de la communauté importera le patch. D'ici là, l'historique d'équilibrage de chaque page de carte explique le changement.

Tout le reste de la mise à jour, de la nouvelle interface au mode classé pendant le Steam Next Fest, est dans [l'article sur la première grande mise à jour de la démo](/fr/news/demo-first-big-update).`,
    faq: [
      {
        q: "Qu'est-ce qui change avec le patch de la démo d'Origins TCG du 21 septembre ?",
        a: "Dorothy coûte 4 au lieu de 5 ; Wicked Stepmother, Christopher Robin, Guy of Gisborne, Quasimodo, Beauty, Magic Carpet et Roo changent de statistiques ; Itsy Bitsy Spider devient Evil ; Silver Bullet, Don Quixote, Heroic Charge, Frog Prince, Magic Carpet et Wooden Stake changent d'effet ; deux règles du jeu et le lieu The Gallows sont corrigés.",
      },
      {
        q: "Est-ce le patch 0.7 d'Origins TCG ?",
        a: "Non. Certains créateurs l'ont appelé patch 0.7, mais cette mise à jour n'a pas de numéro de version : l'équipe l'appelle les notes de patch de la démo du 21 septembre 2026, avec les changements comparés à la dernière version du playtest, la 0.6.3. Le patch 0.7 est la mise à jour suivante, la Steam Demo Update #2 du 29 septembre 2026.",
      },
      {
        q: "Dois-je construire mes decks pour la Crimson Cup sur ces statistiques ?",
        a: "Sur celles du patch 0.7, arrivé après : le 29 septembre 2026, l'équipe l'a publié comme dernier patch d'équilibrage avant le tournoi, avec un rework de Twister Toss et un coût de 1 de plus pour Bagheera, Mind Palace et Spellbook. La liste provisoire des cartes de la Crimson Cup est arrivée avec la mise à jour du 21 septembre ; le tournoi se joue du 20 au 25 octobre 2026.",
      },
    ],
  },
  "demo-first-big-update": {
    title: "Première grande mise à jour de la démo d'Origins TCG : boosters de test, mode classé et Crimson Cup",
    metaTitle: "Origins TCG met à jour la démo : interface et classé",
    description: "Démo d'Origins TCG, 21 septembre : nouvelle interface, boosters de test, liste de la Crimson Cup, progression conservée et mode classé au Next Fest.",
    summary: "Le 21 septembre, Koin Games a mis à jour la démo gratuite d'Origins TCG : nouvelle interface et nouveau plateau, un tutoriel pour collectionneurs, des boosters de test et la liste provisoire des cartes de la Crimson Cup, sans que personne ne perde sa progression. Le mode classé s'active avec le Steam Next Fest.",
    body: `## Ce qui change dans la démo {#ce-qui-change}

L'équipe parle de « la première grande mise à jour de la démo d'Origins », et ce *première* laisse entendre que d'autres suivront avant le festival.

### Une nouvelle interface et un nouveau plateau {#nouvelle-interface}

Les écrans autour de la partie ont été revus et le plateau de jeu a un nouveau look.

### Un tutoriel pour collectionneurs {#tutoriel-collectionneurs}

Il explique les points clés de la collection, le côté qui distingue Origins des autres jeux de cartes numériques : des cartes que l'on ouvre, que l'on possède et que l'on échange. Notre [guide de l'économie de collection](/fr/guides/collector-economy) détaille le modèle étape par étape.

### Des boosters de test {#boosters-de-test}

Des boosters à ouvrir dans la démo, pour essayer le côté collection du jeu avant la sortie complète.

### De nouvelles répliques vocales {#repliques}

La mise à jour ajoute de nouvelles répliques vocales ; l'annonce n'en dit pas plus.

### Les changements d'équilibrage {#equilibrage}

Le détail est sorti le soir même, dans le post Steam et sur Discord : Dorothy passe à 4 mana, huit cartes changent de statistiques, Itsy Bitsy Spider devient Evil, six cartes changent d'effet, et deux règles du jeu et le lieu The Gallows sont corrigés. Tout est dans [l'article sur les notes de patch](/fr/news/demo-patch-notes-0921), et déjà dans le [MetaShifting](/fr/metashifting) et dans l'historique d'équilibrage de chaque carte concernée.

## Le mode classé s'ouvre avec le Steam Next Fest {#classe}

L'équipe activera le mode classé « avec le début du Steam Next Fest », avec des récompenses classées exclusives dont les détails n'ont pas été annoncés. Le festival se tient du lundi 19 octobre 2026 à 10:00, heure du Pacifique, au lundi 26 octobre. Quand le ladder s'ouvrira à tous, la première vraie [tier list](/fr/tier-list) d'OriginsMeta démarrera aussi, construite sur les résultats.

## La liste de cartes de la Crimson Cup est dans le jeu {#crimson-cup}

La mise à jour embarque aussi la liste provisoire des cartes de la Crimson Cup, le plus grand tournoi organisé par Koin Games à ce jour, du 20 au 25 octobre : qualifications régionales les 20, 21 et 22, puis playoffs et finales, au format Conquest, au meilleur des trois manches, avec une grande finale au meilleur des cinq. Les lots valent 10 000 dollars en tout, entre argent, cartes promo, boosters et boîtes de l'Alpha Edition : ce n'est pas une cagnotte en espèces.

« Sauf patchs d'équilibrage à venir, vous pouvez commencer à préparer vos decks pour le tournoi », écrit l'équipe. Deux outils pour commencer :

- le [Deck builder](/fr/deck-builder), dont le mode tournoi vérifie les règles du Conquest pendant que vous construisez ;
- le [guide du Steam Next Fest](/fr/guides/steam-next-fest-2026), avec les dates, les horaires et la marche à suivre pour s'inscrire sur Discord.

**Mise à jour du 30 septembre :** le patch d'équilibrage est arrivé le 29 septembre. Le [patch 0.7](/fr/news/patch-0-7), que l'équipe présente comme le dernier patch d'équilibrage avant le tournoi, retravaille Twister Toss et fait coûter 1 de plus à Bagheera, Mind Palace et Spellbook.

## La progression : ce que vous gardez {#progression}

C'était la question restée ouverte. Le 16 septembre, un message du staff sur Discord avait confirmé que [les déblocages de decks et la progression contre les boss passeraient de la Demo 1 à la Demo 2](/fr/news/demo-2-progress-carryover), mais il ne disait rien du playtest fermé. L'équipe est maintenant explicite : qui a joué à la démo, au playtest ou aux deux garde la progression la plus avancée, « pour que personne n'ait à débloquer les cartes une nouvelle fois ».

Cela compte parce que débloquer est lent. Dans le playtest, chaque deck s'ouvre après trois victoires en classé plus une victoire contre un boss IA, le parcours que les joueurs avaient jugé punitif dans les [retours du 14 septembre](/fr/news/playtest-feedback-deck-unlock).

## Et le playtest ? {#playtest}

Qui joue au playtest fermé ne reçoit ni nouveaux decks, ni cartes, ni boss avec cette mise à jour. La partie finition arrive sur le playtest plus tard dans la semaine, avec d'autres changements que l'équipe veut tester avec les joueurs : qui enchaîne les parties classées là-bas devra patienter quelques jours.

## Ce que nous ne savons pas encore {#questions-ouvertes}

- En quoi consistent les récompenses classées exclusives.
- Si la construction de decks est déjà ouverte à tous dans la démo publique : l'annonce ne le dit pas.

**Mise à jour du 22 septembre :** deux réponses sont arrivées. Le détail de l'équilibrage est public (les [notes de patch](/fr/news/demo-patch-notes-0921)), et l'annonce est maintenant aussi sur Steam, où elle a été publiée le 21 septembre à 21:59 UTC.

## La rumeur qui avait vu juste {#rumeur}

La semaine dernière, une phrase circulait sur les réseaux sociaux à propos d'une « Demo Season 2 » prévue la semaine suivante, avec de nouveaux decks, de nouvelles récompenses et un premier aperçu de la collection. Nous l'avions [rapportée comme une rumeur](/fr/news/demo-2-animations-and-fixes), parce qu'aucun post officiel ne la confirmait. Le calendrier et la partie collection se sont révélés exacts.`,
    highlights: [
      { label: "Nouvelle interface et nouveau plateau", text: "les écrans autour de la partie et le plateau sont redessinés", anchor: "nouvelle-interface" },
      { label: "Tutoriel pour collectionneurs", text: "comment fonctionne la collection, expliqué dans le jeu", anchor: "tutoriel-collectionneurs" },
      { label: "Boosters de test", text: "des boosters à ouvrir dans la démo", anchor: "boosters-de-test" },
      { label: "Nouvelles répliques vocales", anchor: "repliques" },
      { label: "Changements d'équilibrage", text: "Dorothy coûte 4 et 14 cartes changent : les notes de patch complètes", anchor: "equilibrage" },
      { label: "Mode classé au Steam Next Fest", text: "dès le 19 octobre, avec des récompenses exclusives", anchor: "classe" },
      { label: "Liste de cartes de la Crimson Cup", text: "provisoire, les decks du tournoi peuvent déjà se construire", anchor: "crimson-cup" },
      { label: "Progression conservée", text: "la plus avancée entre démo et playtest", anchor: "progression" },
      { label: "Playtest", text: "pas de nouveau contenu, mise à jour de finition plus tard dans la semaine", anchor: "playtest" },
    ],
    faq: [
      { q: "Est-ce que je perds ma progression avec la mise à jour de la démo d'Origins TCG ?", a: "Non. Qui a joué à la démo, au playtest fermé ou aux deux garde la progression la plus avancée, donc aucune carte n'est à débloquer une nouvelle fois (annonce de l'équipe du 21 septembre 2026)." },
      { q: "Quand le mode classé démarre-t-il dans la démo d'Origins TCG ?", a: "Avec le début du Steam Next Fest, le lundi 19 octobre 2026, avec des récompenses classées exclusives dont les détails n'ont pas encore été annoncés." },
      { q: "Peut-on déjà construire des decks pour la Crimson Cup ?", a: "Oui : la liste provisoire des cartes du tournoi est dans le jeu depuis la mise à jour du 21 septembre, et le patch 0.7 du 29 septembre est le dernier patch d'équilibrage avant la Crimson Cup, qui se joue du 20 au 25 octobre 2026." },
      { q: "Qu'est-ce qui change pour les joueurs du playtest ?", a: "Ni nouveaux decks, ni cartes, ni boss pour l'instant : la mise à jour de finition arrive sur le playtest plus tard dans la semaine du 21 septembre, avec d'autres changements à tester." },
    ],
  },
  "forum-bugs-before-demo-2": {
    title: "Parties bloquées, l'œuf au Colosseum et un bouton de revanche : les signalements du week-end",
    metaTitle: "Bugs d'Origins TCG : parties bloquées et Golden Egg",
    description: "Trois signalements du forum Origins TCG, 19–20 septembre : partie bloquée sur waiting, Golden Egg au Colosseum et bouton de revanche en partie privée.",
    summary: "Trois nouveaux fils de discussion sur le forum Steam entre le 19 et le 20 septembre, encore sans réponse de l'équipe : une partie qui se fige après le combat, un Golden Egg qui se comporte bizarrement au Colosseum et la demande d'un bouton de revanche dans les parties privées.",
    body: `## Une partie bloquée sur « waiting » {#partie-bloquee}

Le 20 septembre, un joueur a signalé une partie figée après la phase de combat : l'écran est resté sur « waiting » bien au-delà du temps du tour, alors que tout le reste restait cliquable et que la partie pouvait encore être abandonnée.

Un autre joueur a répondu qu'il s'agit d'un bug connu lié à Spellbook et qu'il devrait être corrigé dans la « demo season 2 la semaine prochaine ». Cette réponse venait d'un joueur, pas de l'équipe, et à ce moment-là ce n'était pas une annonce.

**Mise à jour du 21 septembre :** la [première grande mise à jour de la démo](/fr/news/demo-first-big-update) est bien arrivée le lendemain. La liste des correctifs n'a pas encore été publiée, donc nous ne pouvons pas dire si ce bug en fait partie.

## Le Golden Egg au Colosseum {#golden-egg}

Le 19 septembre, un autre joueur a décrit un combat au lieu Colosseum :

1. son Golden Egg a été brisé par la capacité À la révélation de Black Knight, qui inflige 2 dégâts à l'ennemi en face ;
2. l'œuf a invoqué la Golden Goose, une 5/5, sur le même emplacement ;
3. au combat, la Goose n'a infligé aucun dégât : Black Knight, un 2/2, a survécu, et la Goose s'est retrouvée à 5/3.

Cela ressemble à la règle expliquée sur le forum par le développeur Fenchurch le 15 septembre : un personnage invoqué en plein combat, sur la case où il apparaît, n'attaque pas avant la manche suivante. Être invoqué ne le protège pas des dégâts, ce qui explique le 5/3. Ce que le Colosseum ajoute n'est pas encore clair : le fil n'a pas de réponse pour l'instant.

## Un bouton de revanche pour les parties privées {#revanche}

Le troisième fil est une demande : un bouton « rejouer » ou « revanche » à la fin d'une partie privée, et la possibilité de changer de deck sans quitter le salon privé.

## Ce qu'a dit l'équipe jusqu'ici {#equipe}

Les dernières réponses de l'équipe sur le forum datent du 16 septembre : [des animations plus rapides et le bug d'Off With Your Head!](/fr/news/demo-2-animations-and-fixes), et [le rework de l'IA des combats de boss](/fr/news/demo-2-boss-ai-rework).`,
    highlights: [
      { label: "Une partie bloquée sur « waiting »", text: "après le combat, signalée le 20 septembre ; un joueur la relie à Spellbook", anchor: "partie-bloquee" },
      { label: "Le Golden Egg au Colosseum", text: "la Golden Goose invoquée n'a infligé aucun dégât au combat", anchor: "golden-egg" },
      { label: "Un bouton de revanche", text: "demandé pour les parties privées, avec changement de deck dans le salon", anchor: "revanche" },
      { label: "Ce qu'a dit l'équipe", text: "ses dernières réponses sur le forum datent du 16 septembre", anchor: "equipe" },
    ],
  },
  "demo-2-progress-carryover": {
    title: "La Demo 2.0 conserve vos déblocages de decks et de boss de la Demo 1",
    metaTitle: "Origins TCG : la Demo 2.0 conserve vos déblocages",
    description: "Staff de Koin Games sur Discord, 16 septembre : déblocages de decks et progression contre les boss de la Demo 1 d'Origins TCG conservés dans la Demo 2.",
    summary: "Le 16 septembre, un membre du staff de Koin Games a écrit sur le Discord officiel que la Demo 2 conserve les déblocages de decks et la progression contre les boss obtenus dans la Demo 1. Le 21 septembre, l'équipe a étendu la promesse au playtest fermé.",
    body: `## Ce qu'a écrit le staff {#staff}

« Demo V2 deck will carry over your V1 deck unlock/boss progress », c'est-à-dire que la Demo 2 conserve les déblocages de decks et la progression contre les boss de la Demo 1 : c'est le message qu'un membre du staff d'Origins a publié sur le Discord officiel le soir du 16 septembre, en réponse aux joueurs qui demandaient si tout le monde devrait repartir de zéro. Une capture du message a été partagée sur Reddit le lendemain matin.

## Pourquoi cela comptait {#pourquoi}

Dans le playtest, chaque deck se débloque avec trois victoires en classé plus une victoire contre un boss IA, le parcours que les joueurs avaient jugé punitif dans les [retours du 14 septembre](/fr/news/playtest-feedback-deck-unlock). Devoir le refaire depuis le début avec la Demo 2 était la principale inquiétude. Jusqu'à ce message, la réponse qui circulait dans la communauté était l'inverse.

## Ce qui restait ouvert {#ouvert}

Le message ne parlait que de la Demo 1 et de la Demo 2. Aucun post officiel ne disait si la progression obtenue dans le playtest fermé compterait aussi, donc nous avions alors gardé les deux choses séparées.

## Mise à jour du 21 septembre {#mise-a-jour}

La question est close. En annonçant [la première grande mise à jour de la démo](/fr/news/demo-first-big-update), l'équipe a écrit que qui a joué à la démo, au playtest ou aux deux garde la progression la plus avancée, « pour que personne n'ait à débloquer les cartes une nouvelle fois ».`,
    highlights: [
      { label: "Les déblocages de la Demo 1 sont conservés", text: "decks et progression contre les boss, a écrit le staff sur Discord le 16 septembre", anchor: "staff" },
      { label: "Pourquoi cela comptait", text: "dans le playtest, chaque deck demande trois victoires en classé et une contre un boss", anchor: "pourquoi" },
      { label: "Le playtest compte aussi", text: "depuis le 21 septembre, vous gardez la progression la plus avancée", anchor: "mise-a-jour" },
    ],
  },
  "demo-2-boss-ai-rework": {
    title: "Koin va retravailler l'IA des combats de boss dans la Demo 2.0",
    metaTitle: "Origins TCG : Koin va revoir l'IA des boss dans la Demo 2.0",
    description: "Le développeur Fenchurch confirme sur le forum Steam un rework de l'IA des boss d'Origins TCG dans la Demo v2, après un signalement sur le boss Dracula.",
    summary: "Un joueur a décrit le boss Dracula des missions gagnant chaque tirage aléatoire. Fenchurch, développeur de Koin Games, a répondu sur le forum Steam que l'IA des combats de boss est en cours de rework pour la Demo v2, et que les boss et le déblocage des cartes continueront de changer.",
    body: `## Le signalement {#signalement}

Le 15 septembre, un joueur a publié sur le forum Steam le récit de quatre parties contre Dracula, le boss des missions de la démo. Les boss précédents, écrit-il, étaient forts mais corrects : tous battus du premier coup avec les decks préconstruits débloqués juste avant. Dracula, lui, semblait réussir chaque effet « aléatoire » :

- les citrouilles frappaient toujours la barrière avec le moins de Santé ;
- les sorts qui infligent 6 dégâts au hasard tombaient toujours sur le personnage le plus fort avec 6 de Santé ou moins ;
- les défausses aléatoires prenaient toujours la carte la plus dangereuse de la main ;
- les invocations aléatoires arrivaient toujours sur le meilleur emplacement.

## La réponse de l'équipe {#reponse}

Le développeur Fenchurch a répondu le 16 septembre : « Our boss fight AI will be getting a re-work in Demo v2 », c'est-à-dire que l'IA des combats de boss sera retravaillée dans la Demo v2. Il a ajouté que l'équipe continuera d'observer et de modifier le fonctionnement des combats de boss et du déblocage des cartes.

Ce n'est pas le premier changement apporté aux boss. Les notes de patch 0.6.3 du playtest, le 27 août, leur avaient déjà donné une « nouvelle intelligence de bot améliorée », en demandant aux joueurs s'ils étaient devenus plus malins ou plus bêtes.

## Pourquoi c'est important {#pourquoi}

Les boss font partie du parcours de déblocage : dans le playtest, un deck s'ouvre après trois victoires en classé et une victoire contre un boss IA. Un boss qui paraît injuste ralentit toute la collection. C'est la deuxième fois en une semaine que ce parcours revient dans les fils de retours, après [la réponse du 14 septembre](/fr/news/playtest-feedback-deck-unlock) sur l'idée de rendre ces parties uniquement PvE.

## Mise à jour du 21 septembre : ce qui a suivi {#suite}

Le 21 septembre, la [première grande mise à jour de la démo](/fr/news/demo-first-big-update) est arrivée. L'annonce ne mentionne pas les boss : on ne sait pas encore si la nouvelle IA en fait déjà partie.`,
    highlights: [
      { label: "Le signalement", text: "Dracula, le boss des missions, semblait gagner chaque tirage aléatoire", anchor: "signalement" },
      { label: "Rework de l'IA des boss promis pour la Demo v2", text: "confirmé par le développeur Fenchurch le 16 septembre", anchor: "reponse" },
      { label: "Pourquoi c'est important", text: "les boss font partie du parcours qui débloque les decks", anchor: "pourquoi" },
      { label: "Après la mise à jour du 21 septembre", text: "l'annonce ne mentionne pas les boss", anchor: "suite" },
    ],
  },
  "demo-2-animations-and-fixes": {
    title: "Avant la Demo 2.0 : animations plus rapides confirmées, le bug d'Off With Your Head! à corriger",
    metaTitle: "Origins TCG : animations rapides, bug d'Off With Your Head!",
    description: "Confirmé par l'équipe d'Origins TCG le 16 septembre : animations plus rapides, bug d'Off With Your Head! corrigé avec la Demo v2, l'audio et une rumeur.",
    summary: "Le 16 septembre, l'équipe a confirmé sur le forum Steam que les animations seront accélérées et que les copies invisibles d'Off With Your Head! sont un bug connu, corrigé avec la Demo v2. Pendant ce temps, une rumeur sur une « Demo Season 2 » circulait.",
    body: `## Des animations plus rapides {#animations}

« Les animations doivent être accélérées de 100 à 200 % » : le fil ouvert le 11 septembre a reçu surtout des réponses favorables, un joueur trouvant la vitesse correcte telle qu'elle est. Le 16 septembre, un membre du staff a répondu que l'équipe a pris acte du besoin d'accélérer les animations et que « ce sera corrigé dans une prochaine mise à jour ».

## Le bug d'Off With Your Head! {#off-with-your-head}

Un nouveau joueur a décrit des copies de Christopher Robin apparues sans illustration, avec seulement la Puissance et la Santé visibles. Le développeur Fenchurch a identifié la carte en cause : Off With Your Head!, qui détruit un allié et invoque une copie de base de celui-ci dans chaque autre lieu. Les copies semi-invisibles sont un bug connu, et « il sera corrigé quand nous sortirons la Demo v2 ici, très bientôt ».

## Audio {#audio}

À un joueur qui avait listé plusieurs bugs, Fenchurch a répondu que les signalements audio seraient transmis à l'équipe audio.

## La rumeur de la « Demo Season 2 » {#rumeur}

Les mêmes jours, une phrase circulait sur les réseaux sociaux : une « Demo Season 2 » prévue la semaine suivante, avec de nouveaux decks, de nouvelles récompenses et un premier aperçu de la collection. Aucun post officiel sur Steam, sur Discord ou sur origins-tcg.com ne la confirmait, donc nous l'avons rapportée comme une rumeur et nous nous en sommes tenus aux dates officielles, le Steam Next Fest du 19 au 26 octobre.

**Mise à jour du 21 septembre :** la rumeur avait vu juste sur le calendrier. La [première grande mise à jour de la démo](/fr/news/demo-first-big-update) est arrivée le 21 septembre avec un tutoriel pour collectionneurs et des boosters de test. La liste des correctifs n'a pas encore été publiée, donc nous ne pouvons pas dire si le bug d'Off With Your Head! en fait partie.`,
    highlights: [
      { label: "Des animations plus rapides", text: "le staff dit qu'elles seront accélérées dans une prochaine mise à jour", anchor: "animations" },
      { label: "Le bug d'Off With Your Head!", text: "des copies semi-invisibles, un bug connu à corriger avec la Demo v2", anchor: "off-with-your-head" },
      { label: "Audio", text: "les signalements sont transmis à l'équipe audio", anchor: "audio" },
      { label: "La rumeur de la « Demo Season 2 »", text: "elle avait vu juste sur le calendrier : la mise à jour de la démo est arrivée le 21 septembre", anchor: "rumeur" },
    ],
  },
  "davdas-3-pigs-mid-range": {
    title: "3 Pigs Mid Range : un deck midrange Three Not So Little Pigs pour le ladder et le jeu compétitif",
    metaTitle: "Nouveau deck du staff Origins TCG : 3 Pigs Mid Range",
    description: "Deck midrange d'Origins TCG mené par Three Not So Little Pigs, pour le ladder et le compétitif : prenez le plateau, gagnez un lieu, concluez avec En Passant.",
    summary: "Le deuxième deck de Davdas, membre du staff d'OriginsMeta, est une liste midrange menée par Three Not So Little Pigs, étiquetée pour le ladder et le jeu compétitif. Le plan : prendre le plateau dans les premières manches, gagner au moins un lieu, puis conclure avec En Passant, le Piétinement d'Ellen Trechend et les Lightning Strike générés par Impundulu. La page du deck contient la liste complète avec les graphiques de composition, les notes de mulligan de l'auteur, le code du jeu et le bouton pour l'ouvrir dans le Deck builder, et deux guides pour le jouer.",
  },
  "davdas-healing-healsing": {
    title: "Healing Healsing, le premier deck de la communauté : une liste contrôle Van Helsing pour le ladder",
    metaTitle: "Premier deck Origins TCG sur OriginsMeta : Van Helsing",
    description: "Premier deck publié sur OriginsMeta : une liste contrôle Van Helsing pour le ladder d'Origins TCG, qui soigne les dégâts et vide le plateau en fin de partie.",
    summary: "Le premier deck publié sur OriginsMeta est signé Davdas, membre du staff du site : une liste contrôle menée par Van Helsing pour le ladder classé. Le plan : prendre de la valeur tôt avec Spellbook et Ali Baba, encaisser les dégâts à coups de soins pendant que Phuong Hoang grandit à chaque soin, puis atteindre la manche 8 ou 9 et remettre le plateau à zéro avec Forbidden Knowledge. La page du deck contient la liste complète avec les graphiques de composition, les notes de mulligan de l'auteur, le code du jeu et le bouton pour l'ouvrir dans le Deck builder, et deux guides pour le jouer.",
  },
  "playtest-feedback-deck-unlock": {
    title: "Retours du playtest : Koin lit le forum Steam et pourrait passer les déblocages de decks en PvE",
    metaTitle: "Playtest d'Origins TCG : déblocages de decks en PvE ?",
    description: "Retours du playtest d'Origins TCG : un deck se débloque après trois victoires en classé et un boss ; Koin lit le forum et envisage de passer en PvE.",
    summary: "Dans le playtest actuel, un deck se débloque en gagnant trois parties classées puis en battant un boss IA ; les joueurs trouvent cela punitif quand ils affrontent des collections complètes avec un deck de départ. Le développeur Fenchurch a répondu que l'équipe lit chaque post du forum Steam et envisage de rendre les parties de déblocage uniquement PvE. Signalés aussi : les cartes qui génèrent des cartes aléatoires (Humpty, Spellbook) peuvent ajouter des Légendaires supplémentaires à un deck, des demandes de refonte de Spellbook, et la capacité À la révélation d'Asanbosam qui ne se répète pas au lieu Cloning Lab.",
  },
  "kickstarter-ama-pre-registration": {
    title: "AMA Kickstarter : préinscription ouverte, boîtes Alpha Edition en précommande uniquement",
    metaTitle: "AMA Kickstarter : boîtes Alpha en précommande",
    description: "AMA Kickstarter Origins TCG, 10 septembre : 15 % de réduction pour 1 dollar remboursable, boîtes Alpha en précommande seulement. Date et suite dans le guide.",
    summary: "Le 10 septembre, Koin Games a répondu sur le Discord officiel aux questions sur le Kickstarter à venir. La date de la campagne n'est pas encore annoncée ; la page officielle de préinscription offre 15 % de réduction au lancement pour un dépôt de 1 dollar, intégralement remboursable avant le lancement. L'Origins Myths & Legends Alpha Edition se compose de boosters collector de 5 cartes (au moins une Rare ou mieux garantie), de boîtes de 24 boosters et de cases de 6 boîtes ; boîtes et cases sont en précommande uniquement et le tirage ne sera pas réédité. Les cartes s'échangent sur le Marché de la communauté Steam ; l'ouverture de boosters sur mobile est prévue pour 2027.",
  },
  "gameplay-trailer": {
    title: "Bande-annonce de gameplay officielle publiée sur YouTube",
    metaTitle: "Bande-annonce de gameplay d'Origins TCG sur YouTube",
    description: "La première bande-annonce de gameplay d'Origins TCG est sur YouTube : le moyen le plus rapide de voir le rythme d'une partie et l'interface avant la Demo 2.0.",
    summary: "La première bande-annonce consacrée au gameplay est en ligne sur la chaîne YouTube officielle d'Origins TCG : le moyen le plus rapide de voir le rythme d'une partie et l'interface avant que la Demo 2.0 n'arrive au Steam Next Fest.",
  },
  "itzbolt-wins-conquest": {
    title: "itzBolt remporte le Big Bob's Playtest Battle, le premier tournoi Conquest",
    metaTitle: "Origins TCG : itzBolt remporte le premier tournoi Conquest",
    description: "itzBolt a remporté le Big Bob's Playtest Battle, le premier tournoi d'Origins TCG au format Conquest, joué sur le playtest 0.6.3 au meilleur des trois.",
    summary: "Le tournoi communautaire joué sur la build 0.6.3 du playtest, avec construction de decks complète et format Conquest (plusieurs decks aux Légendaires différentes, au meilleur des trois), a été remporté par itzBolt, selon les résultats partagés par la communauté (nous n'avons pas trouvé de post officiel avec le résultat). C'était le premier test public du format que Koin a ensuite choisi pour la Crimson Cup.",
  },
  "biggest-tournament-ever": {
    title: "La Crimson Cup annoncée : le plus grand tournoi jamais organisé pour le Steam Next Fest",
    metaTitle: "La Crimson Cup annoncée pour le Next Fest",
    description: "Crimson Cup d'Origins TCG, annoncée le 9 septembre : 20–25 octobre, qualifications régionales, 10 000 dollars de lots, et les règles finales.",
    summary: "Un événement sur plusieurs jours, du 20 au 25 octobre : des qualifications pour chacune des trois grandes régions les 20, 21 et 22, puis les playoffs et les finales. Des lots d'une valeur de 10 000 dollars : une carte promo 1/1 exclusive, d'autres cartes promo, des boosters numériques, des boîtes et des cases Alpha, et des prix en argent. Inscriptions sur Discord ; les créateurs de contenu peuvent demander une invitation wildcard directement pour les playoffs.",
    body: `Règles, format et check-in, fixés le 24 septembre : [règles de la Crimson Cup](/fr/news/crimson-cup-format-check-in).

## Ce que Koin a annoncé le 9 septembre {#dates}

Le 9 septembre, Koin Games a annoncé sur Steam son plus grand tournoi à ce jour : un événement sur plusieurs jours pendant le Steam Next Fest, du 20 au 25 octobre 2026.

1. **Des qualifications**, une pour chacune des trois grandes régions, les 20, 21 et 22 octobre.
2. **Les playoffs et les finales** après les qualifications.

## Les lots annoncés {#lots}

Les lots valent 10 000 dollars en tout et prennent plusieurs formes :

- une carte promo 1/1 exclusive ;
- d'autres cartes promo ;
- des boosters numériques ;
- des boîtes et des cases Alpha ;
- des prix en argent.

## Inscriptions et wildcards {#inscriptions}

Les inscriptions se font sur le [Discord officiel d'Origins TCG](https://discord.gg/originstcg). Les créateurs de contenu peuvent demander une invitation wildcard qui les envoie directement en playoffs.

## Mise à jour du 25 septembre 2026 {#mise-a-jour}

Cet article rapporte la première annonce, celle du 9 septembre. Le 24 septembre, après un sondage auprès des joueurs, Koin Games a fixé le format : Conquest à trois decks, au moins 8 cartes uniques entre chaque paire de decks, listes cachées jusqu'au top 4 et aucun ban dans les matchs au meilleur des cinq. Le check-in est obligatoire : il ouvre deux heures avant chaque qualification et ferme cinq minutes avant le début, en même temps que la remise des decks. Le tournoi se joue sur la démo principale, et la répartition exacte de la cagnotte a été promise pour la semaine suivante.

Les règles, les horaires du check-in et ce que nous ne savons pas encore sont dans [notre article sur les règles de la Crimson Cup](/fr/news/crimson-cup-format-check-in) ; les dates, les places par région et comment vous préparer, dans notre [guide du Steam Next Fest 2026](/fr/guides/steam-next-fest-2026).`,
    highlights: [
      { label: "Du 20 au 25 octobre", text: "qualifications pour les trois grandes régions les 20, 21 et 22, puis playoffs et finales", anchor: "dates" },
      { label: "Des lots d'une valeur de 10 000 dollars", text: "une carte promo 1/1, d'autres cartes promo, des boosters numériques, des boîtes et cases Alpha, de l'argent", anchor: "lots" },
      { label: "Inscriptions sur Discord", text: "les créateurs peuvent demander une wildcard directement pour les playoffs", anchor: "inscriptions" },
      { label: "Les règles définitives", text: "Conquest à trois decks et check-in obligatoire, fixés le 24 septembre", anchor: "mise-a-jour" },
    ],
  },
  "patch-0-6-3": {
    title: "Patch 0.6.3 du playtest : seize cartes ajustées, King Arthur à 7/7",
    metaTitle: "Patch 0.6.3 d'Origins TCG : King Arthur à 7/7, 16 cartes",
    description: "Patch 0.6.3 du playtest d'Origins TCG, 27 août : buffs de King Arthur, Merlin et Lancelot, nerfs de Bandersnatch et Bigfoot, trois reworks, boss plus malins.",
    summary: "Un patch d'ajustements et de correctifs, utilisé pour le tournoi de Big Bob deux jours plus tard. Buffs pour King Arthur, Merlin, Lancelot, Old MacDonald, Rumple, Thumbelina, White Queen, Bridge Troll et Blow the House Down ; nerfs pour Bandersnatch, Bigfoot, Scarecrow et Merlin's Prophecy ; Bagheera, Christopher Robin et Sandman retravaillés. Les boss ont une IA plus intelligente.",
  },
  "big-bobs-playtest-battle": {
    title: "Big Bob's Playtest Battle inaugure le format Conquest",
    metaTitle: "Big Bob's Playtest Battle : Conquest sur Origins TCG",
    description: "Big Bob's Playtest Battle, 28 août : premier tournoi Conquest d'Origins TCG, au meilleur des trois et à élimination directe, wildcards pour le Next Fest.",
    summary: "Tournoi le 28 août sur la build du playtest avec construction de decks complète. BO3, élimination directe et première utilisation du Conquest : vous soumettez plusieurs decks avec des Légendaires différentes et au moins neuf cartes différentes, et vous bannissez un des decks de votre adversaire. Lots : des wildcards pour le tournoi du Next Fest et des Collector Packs.",
  },
  "patch-0-6-2": {
    title: "Patch 0.6.2 du playtest : passe d'équilibrage sur 23 cartes",
    metaTitle: "Patch 0.6.2 d'Origins TCG : 23 cartes rééquilibrées",
    description: "Patch 0.6.2 du playtest d'Origins TCG, 21 août : Mulan gagne Double attaque, Queen of Hearts à 4 mana, Van Helsing's Tools gratuit. 23 cartes changent.",
    summary: "Huit cartes ont changé de capacité. Mulan gagne Double attaque, la Queen of Hearts passe à 4 Mana 3/3 avec Première frappe, Ellen Trechend devient un 3/3 à 8 Mana qui grandit de +3/+3 par ennemi. Van Helsing's Tools est gratuit mais la Silver Bullet inflige 1. La collection est désormais limitée aux dix decks du playtest.",
  },
  "patch-0-6-1-ranked": {
    title: "Patch 0.6.1 : ladder classé, classement Grandmaster, trois decks retouchés",
    metaTitle: "Patch 0.6.1 : mode classé et Grandmaster",
    description: "Patch 0.6.1 d'Origins TCG, 14 août : mode classé avec classement mondial pour la division Grandmaster, options de confort et Huntsman à 6 mana.",
    summary: "Le mode classé arrive avec un classement mondial pour la division Grandmaster, plus du confort de jeu : passer le tutoriel, voir la Légendaire adverse pendant le mulligan, couper les émotes. Huntsman passe à 6 Mana 6/6 ; Swarm, Evil et Discard échangent une carte chacun.",
  },
  "demo-2-playtest": {
    title: "Playtest de la Demo 2.0 : 5 nouveaux decks, plus de 70 nouvelles cartes, construction de decks",
    metaTitle: "Playtest de la Demo 2.0 d'Origins TCG : 5 decks, 70+ cartes",
    description: "Mise à jour d'Origins TCG pour le Next Fest en playtests dès le 7 août : 5 nouveaux decks, 70+ cartes et construction de decks, ouverts à tous sur Discord.",
    summary: "La mise à jour qui sortira pour le Steam Next Fest d'octobre part en playtests communautaires, à partir du vendredi 7 août à 21:00 UTC avec une game night. Ouvert à tous via Discord.",
  },
  "demo-stats-ama": {
    title: "Premiers chiffres de la démo : plus de 1 000 joueurs, 13 000 parties, médiane 1 h 51",
    metaTitle: "Démo d'Origins TCG : 1 000+ joueurs, 13 000+ parties",
    description: "Six jours après son lancement, la démo d'Origins TCG dépasse 1 000 joueurs et 13 000 parties, médiane 1 h 51. Et un AMA, un premier tournoi et la Card Party.",
    summary: "Six jours après le lancement, l'équipe partage les chiffres de la démo et annonce un AMA avec le CEO Tim Jooste et le responsable du game design Kevin Lambert (22 juillet), le premier tournoi de la démo (24 juillet) et un stand à la Card Party de Fort Lauderdale (24–26 juillet).",
  },
  "demo-live": {
    title: "La démo d'Origins TCG est disponible sur Steam",
    metaTitle: "La démo d'Origins TCG sort avec ses exclusivités",
    description: "La démo gratuite d'Origins TCG est sur Steam, avec des objets de collection exclusifs qui ne reviendront plus et seront échangeables à la sortie du jeu.",
    summary: "Démo gratuite avec des objets de collection exclusifs, qui ne seront plus disponibles ensuite et deviendront échangeables sur la place de marché Steam à la sortie du jeu complet. Soirée de lancement sur Discord le jour même.",
  },
  "creator-program": {
    title: "Creator Program annoncé, les détails dans un AMA sur Discord",
    metaTitle: "Creator Program d'Origins TCG annoncé, AMA sur Discord",
    description: "Koin Games ouvre le Creator Program d'Origins TCG avant le Next Fest : les détails dans l'AMA du 19 août, enregistré sur Discord. OriginsMeta a candidaté.",
    summary: "Koin Games ouvre un programme pour créateurs de contenu avant le Steam Next Fest. Les détails ont été donnés lors d'un AMA le 19 août à 20:00 UTC ; l'enregistrement est sur Discord. OriginsMeta a candidaté.",
  },
  "community-open": {
    title: "Le Discord officiel s'ouvre à tous",
    metaTitle: "Le Discord officiel d'Origins TCG s'ouvre à tous",
    description: "Le Discord officiel d'Origins TCG, qui réunissait les testeurs de l'alpha, s'ouvre à tous : démo annoncée et premier aperçu des objets de collection.",
    summary: "Le serveur qui accueillait les premiers testeurs de l'alpha s'ouvre à tous, avec une démo annoncée pour bientôt et un premier aperçu des objets de collection.",
  },
  "metal-cards-tease": {
    title: "Le CEO dévoile des cartes physiques en métal",
    metaTitle: "Cartes en métal d'Origins TCG : le teaser du CEO",
    description: "Le CEO de Koin Games, Tim Jooste, filmé avec des cartes de collection en métal d'Origins TCG. Ni produit ni date : pour l'instant, un signal d'intention.",
    summary: "Tim Jooste a été filmé avec des cartes de collection en métal basées sur l'univers du jeu. Ni produit ni date annoncés : un signal d'intention de la part d'un studio né dans le numérique.",
  },
  "steam-page-live": {
    title: "Page Steam en ligne : liste de souhaits ouverte, démo en route",
    metaTitle: "Page Steam d'Origins TCG : liste de souhaits ouverte",
    description: "Page Steam d'Origins TCG en ligne, liste de souhaits ouverte. Premier post de l'équipe : parties tactiques rapides et collection inspirée des TCG physiques.",
    summary: "Premier post Steam de l'équipe : un jeu de cartes à collectionner construit autour de parties tactiques rapides et d'un système de collection inspiré des TCG physiques.",
  },
  "digital-lgs-program": {
    title: "Digital LGS Program : Origins TCG veut des tournois hebdomadaires et ses sets dans les boutiques de jeux",
    metaTitle: "Origins TCG en boutique : Digital LGS Program",
    description:
      "Le fondateur de Koin Games présente le Digital LGS Program d'Origins TCG : tournois hebdomadaires, promos exclusives et précommandes de sets en boutique.",
    summary:
      "Le 6 octobre, Tim Jooste, fondateur et CEO de Koin Games, a présenté sur X le Digital LGS Program : les boutiques de jeux locales accueilleront des tournois hebdomadaires d'Origins, vendront des boosters et des promos réservés à la boutique et prendront les précommandes de sets de collection qui ne seront pas disponibles dans le jeu. Les événements en présentiel commencent début 2027 ; le Set 1 arrive sur Kickstarter le 27 octobre, avec les boutiques associées au lancement. Le 8 octobre, le compte officiel d'Origins a ajouté les conditions : les boutiques prennent les précommandes et reçoivent une part des revenus, sans frais ni stock puisque tout est un objet de l'inventaire Steam, et accueillent en échange des événements de jeu organisé.",
    highlights: [
      { label: "Le Digital LGS Program", text: "le fondateur de Koin Games le présente sur X : les sets d'Origins distribués par les boutiques de jeux locales", anchor: "programme" },
      { label: "Tournois, promos, précommandes", text: "tournois hebdomadaires en boutique, boosters et promos réservés aux joueurs sur place, précommandes de sets absents du jeu", anchor: "boutiques" },
      { label: "Comment ça marche pour les boutiques", text: "précommandes avec une part des revenus, ni frais ni stock, jeu organisé en échange (8 octobre)", anchor: "fonctionnement" },
      { label: "Début 2027, Kickstarter le 27 octobre", text: "les événements en présentiel commencent début 2027 ; le Set 1 arrive sur Kickstarter avec les boutiques à bord, plus de 30 déjà intéressées", anchor: "dates" },
      { label: "Les créateurs et un AMA", text: "les streamers et les créateurs ont un programme à eux ; AMA pour les boutiques et les créateurs le 12 octobre à 21:00 UTC", anchor: "createurs" },
      { label: "Ce que nous ne savons pas", text: "quelles boutiques et quels pays, la part des revenus, la fréquence des événements et leur date de départ", anchor: "inconnues" },
    ],
    body: `## Le Digital LGS Program {#programme}

Le 6 octobre 2026, **Tim Jooste**, fondateur et CEO de Koin Games, a publié sur X un long post accompagné d'une courte vidéo. Il y décrit une soirée dans votre boutique de jeux locale (LGS, local game store) avec, pour seul bagage, votre téléphone : une soirée de parties d'Origins contre les joueurs de votre ville, une promo exclusive à la boutique à aller décrocher et un booster du prochain set de collection à précommander. Le studio l'appelle le **Digital LGS Program** et, selon ses mots, il fait d'Origins « le 1er jeu de cartes numérique à distribuer ses sets par les boutiques de jeux locales du monde entier ».

C'est une affirmation du fondateur, pas quelque chose que nous pouvons vérifier. Ce que le post dit clairement, c'est la forme du programme : un jeu de cartes numérique avec un réseau physique de boutiques qui organisent ses événements et vendent ses sets.

**Mise à jour du 11 octobre :** le 8 octobre, le compte officiel d'Origins sur X a expliqué comment le programme fonctionne pour les boutiques. Elles prennent les précommandes et reçoivent une part des revenus, l'adhésion ne coûte rien et il n'y a pas de marchandise à stocker, car les cartes et les boosters sont des objets de l'inventaire Steam. En échange, les boutiques accueillent des événements de jeu organisé, le seul endroit où l'on gagne certaines promos et certains boosters spéciaux. Le compte a aussi annoncé un AMA pour les gérants de boutique et les créateurs le lundi 12 octobre à 21:00 UTC. Les détails sont dans les sections ci-dessous.

## Ce que reçoivent les boutiques et ce que reçoivent les joueurs {#boutiques}

Le post énumère quatre choses :

- **Des tournois hebdomadaires locaux**, joués en boutique.
- **Des boosters et des promos exclusifs, réservés aux joueurs sur place** : des cartes que l'on n'obtient qu'en se déplaçant.
- **Les précommandes des prochains sets de collection**, qui ne seront pas disponibles dans le jeu, avec des récompenses pour qui soutient sa boutique.
- Et, comme l'écrit le post, rencontrer de vraies personnes, jouer et se faire des amis en personne.

Les boutiques intéressées sont invitées à contacter Jooste directement : ses messages privés sur X sont ouverts, et il propose un appel.

## Comment ça marche pour les boutiques : les détails du 8 octobre {#fonctionnement}

Deux jours après le fondateur, le 8 octobre, le compte officiel d'Origins TCG sur X a expliqué le programme dans un post plus long. Son point de départ : dans les jeux de cartes traditionnels, ce sont les boutiques locales qui construisent la communauté, initient les nouveaux joueurs et organisent des événements réguliers, et les tournois locaux sont souvent l'endroit où l'on gagne les plus beaux lots. Origins est numérique par nature, dit le post, mais sa communauté mérite tout de même de vrais lieux où se retrouver. Les conditions :

- **Précommandes et part des revenus.** Les boutiques participantes peuvent prendre les précommandes des produits de collection d'Origins et reçoivent une part des revenus. Le post ne dit pas quelle est cette part.
- **Pas de stock.** Les cartes, les boosters, les boîtes et les cases existeront comme objets de l'inventaire Steam : les boutiques n'achètent pas de marchandise, ne gardent pas de stock, ne réservent pas de place en rayon et n'expédient pas de commandes.
- **Coût zéro.** Adhérer « costs literally $0 », ne coûte littéralement rien, dit le post, et les boutiques profitent des gains autant, sinon plus, qu'avec un jeu de cartes physique. La comparaison est celle de Koin.
- **Du jeu organisé en échange.** Les boutiques participantes accueillent des événements de jeu organisé. Origins orientera les joueurs vers ces boutiques et les soutiendra comme points de rendez-vous locaux du jeu.
- **Des récompenses réservées aux événements.** Des cartes promo uniques et des boosters spéciaux se gagnent en participant et en jouant dans les boutiques participantes. Origins ne vendra pas ces cartes de tournoi et ne les mettra pas dans les boosters normaux.
- **Un réseau qui peut grandir.** Le jeu organisé part d'événements locaux trimestriels et peut aller vers des compétitions plus fréquentes, des événements régionaux et, à terme, une structure avec un championnat du monde.

Un détail ne colle pas encore : le post du fondateur parlait de tournois hebdomadaires en boutique, alors que le post officiel décrit un réseau qui part d'événements locaux trimestriels. Aucun des deux n'explique comment les deux s'articulent.

## Les dates : début 2027, avec le Kickstarter le 27 octobre {#dates}

- Les **événements en présentiel commencent officiellement début 2027**. Les boutiques, dit le post, n'ont pas à attendre jusque-là.
- Le **Set 1 arrive sur Kickstarter le 27 octobre 2026** : la même date que le fondateur avait donnée le 17 septembre et que la démo affiche dans son menu (notre [guide du Kickstarter](/fr/guides/origins-tcg-kickstarter) rassemble tout ce qui est confirmé à ce jour). Contrairement à la plupart des campagnes de jeux de cartes, écrit Jooste, Koin travaille avec les boutiques locales sur le lancement lui-même.
- En **deux mois**, le studio a déjà parlé avec **plus de 30 boutiques** intéressées.

## Les créateurs ont une version à eux {#createurs}

Le post ajoute qu'une version du programme existe pour les streamers et les créateurs de contenu, sans détails. L'appel s'adresse aussi aux joueurs et aux collectionneurs : taguer sous le post sa boutique ou son créateur de TCG préféré.

Le 8 octobre, en réponse dans le même fil, le compte officiel a annoncé un **AMA sur le programme pour les gérants de boutique et les créateurs le lundi 12 octobre à 21:00 UTC**, sur son Discord des créateurs. Pour y participer, envoyez un message privé à @origins_tcg sur X.

## Pourquoi c'est important {#pourquoi}

Origins s'est toujours décrit comme free-to-compete, gratuit pour la compétition, et pensé pour les collectionneurs : le mode classé ne coûte rien et la collection repose sur [deux niveaux de cartes](/fr/guides/collector-economy), compétitives et de collection. Jusqu'ici, la partie collection n'avait été annoncée qu'en numérique : les boosters de l'Alpha Edition sur Kickstarter, les échanges sur le Marché de la communauté Steam ; le seul indice physique était les [cartes en métal](/fr/news/metal-cards-tease) filmées en mars. Un programme pour les boutiques lui donne un lieu physique : le tournoi du mardi soir, la promo que l'on ne gagne que là, le set que l'on précommande au comptoir. Et, d'après le post du 8 octobre, sans produits physiques : ce que la boutique vend reste dans l'inventaire Steam. Pour un jeu numérique, c'est aussi une façon de trouver des joueurs là où l'on joue déjà aux cartes.

Deux réserves. Les conditions viennent de deux posts sur X, celui du fondateur et celui du compte officiel, pas d'une page officielle avec un contrat et la liste des boutiques, et la part des revenus qui revient aux boutiques n'est pas indiquée. Et si vous voulez organiser des tournois avant 2027, vous n'avez pas besoin d'attendre le programme : notre [organisateur de tournois](/fr/tournaments) est gratuit et la communauté l'utilise déjà.

## Ce que nous ne savons pas encore {#inconnues}

- Quels pays et quelles boutiques participent, et s'il y aura une liste publique.
- Quelle est la part des revenus, et comment une précommande faite en boutique arrive dans l'inventaire Steam du joueur : un code, une liaison avec le compte ou autre chose.
- Ce que veut dire « sets non disponibles dans le jeu » pour la collection : le post officiel dit que les produits sont des objets de l'inventaire Steam et que les promos et les boosters spéciaux des tournois ne sont jamais vendus, mais pas si des sets entiers ne seront vendus que par les boutiques.
- À quelle fréquence on joue en boutique (le fondateur a écrit chaque semaine, le post officiel part d'événements locaux trimestriels), quand ont lieu les premiers événements et avec quelles règles : salons privés dans le jeu ou un mode dédié, et si les résultats comptent pour des événements régionaux ou un championnat du monde.
- Les prix, les récompenses pour une précommande en boutique et la façon dont les promos et les boosters spéciaux sont attribués lors des événements.
- Les conditions de la version pour les créateurs. L'AMA du 12 octobre pourrait répondre à certaines de ces questions.

## D'où vient l'information {#source}

Le [post de Tim Jooste sur X](https://x.com/TimothyJooste/status/2107532013687418943) du 6 octobre 2026, avec une vidéo de 15 secondes, et le [post du compte officiel d'Origins TCG](https://x.com/origins_tcg/status/2108281049721491549) du 8 octobre 2026, avec la [réponse qui annonce l'AMA](https://x.com/origins_tcg/status/2108281052212985975). Au 7 octobre, il n'y avait aucun post sur le programme sur la page Steam du jeu ; nous mettrons cet article à jour après l'AMA ou quand Koin Games publiera les conditions officielles.`,
    faq: [
      {
        q: "Qu'est-ce que le Digital LGS Program d'Origins TCG ?",
        a: "Un programme annoncé sur X par le fondateur et CEO de Koin Games, Tim Jooste, le 6 octobre 2026 : les boutiques de jeux locales accueillent des tournois hebdomadaires d'Origins, vendent des boosters et des promos exclusifs réservés aux joueurs sur place et prennent les précommandes des prochains sets de collection, qui ne seront pas disponibles dans le jeu. Le 8 octobre, le compte officiel d'Origins a ajouté les conditions pour les boutiques : précommandes avec une part des revenus, ni frais ni stock, des événements de jeu organisé en échange. Aucune page avec les conditions complètes n'a encore été publiée.",
      },
      {
        q: "Quand commencent les événements Origins TCG en boutique ?",
        a: "D'après le post, les événements en présentiel commencent officiellement début 2027, mais les boutiques peuvent rejoindre le programme avant : le Set 1 arrive sur Kickstarter le 27 octobre 2026 et Koin Games dit travailler avec les boutiques locales sur le lancement.",
      },
      {
        q: "Comment une boutique de jeux peut-elle rejoindre le programme d'Origins TCG ?",
        a: "En contactant directement Koin Games : Tim Jooste écrit que ses messages privés sur X sont ouverts et propose un appel, et le compte officiel demande aux gérants de boutique et aux créateurs de lui envoyer un message privé pour participer à l'AMA sur le programme, le lundi 12 octobre 2026 à 21:00 UTC. En deux mois, selon le fondateur, plus de 30 boutiques s'étaient déjà manifestées. Il existe aussi une version du programme pour les streamers et les créateurs de contenu.",
      },
      {
        q: "Combien coûte l'adhésion d'une boutique au programme d'Origins TCG ?",
        a: "Rien, d'après le compte officiel d'Origins (8 octobre 2026) : les cartes, les boosters, les boîtes et les cases sont des objets de l'inventaire Steam, donc les boutiques n'achètent pas de marchandise, ne gardent pas de stock et n'expédient pas de commandes. Elles prennent les précommandes et reçoivent une part des revenus, dont le montant n'a pas été publié, et accueillent en échange des événements de jeu organisé.",
      },
    ],
  },
  "crimson-cup-prizepool-qualifiers": {
    title: "Crimson Cup : la cagnotte dévoilée, deux qualifications de plus et sept lieux hors du tournoi",
    metaTitle: "Crimson Cup d'Origins TCG : cagnotte et qualifications",
    description:
      "Cagnotte de la Crimson Cup d'Origins TCG : carte promo Dracula 1/1 et 1 500 dollars au vainqueur, boosters jusqu'au top 256, deux qualifications de plus.",
    summary:
      "Le 5 octobre, Koin Games a publié la répartition des lots de la Crimson Cup : le vainqueur remporte une carte promo Dracula 1/1, deux cases de boîtes de boosters et 1 500 dollars en espèces, et tous les joueurs du top 256 reçoivent au moins deux boosters. Le post ajoute aussi deux qualifications, AMER le 19 octobre à 19:00 EST et EMEA le 22 octobre à 19:00 CEST, retire du pool du tournoi sept lieux trop dépendants du hasard et annonce des tournois d'entraînement hebdomadaires.",
    highlights: [
      { label: "La cagnotte", text: "carte promo Dracula 1/1, deux cases et 1 500 dollars au vainqueur ; des boosters jusqu'au top 256", anchor: "prix" },
      { label: "Deux qualifications de plus", text: "AMER le 19 octobre à 19:00 EST et EMEA le 22 octobre à 19:00 CEST, 32 qualifiés dans chacune", anchor: "qualifications" },
      { label: "Ce qui change dans le calendrier", text: "AMER du 21 à 21:00 EST avec 32 qualifiés, 96 wild cards", anchor: "calendrier" },
      { label: "Sept lieux exclus", text: "Junkyard, Cloning Lab, Reflecting Pool et quatre autres, déjà retirés des parties en salon", anchor: "lieux" },
      { label: "Tournois d'entraînement", text: "chaque semaine, rien en jeu, le prochain cette semaine", anchor: "entrainement" },
    ],
    body: `## La cagnotte {#prix}

La cagnotte, selon les mots de l'équipe, « se compose d'une répartition entre prix en argent, objets de collection et cartes promo exclusives ». Tous les joueurs qui atteignent le top 256 ont droit à la première série de lots ; les cartes promo commencent au top 32. Le visuel des récompenses joint au post donne la répartition :

| Place | Carte promo | Produit | Argent |
|---|---|---|---|
| Vainqueur | carte promo Dracula 1/1 | 2 cases de boîtes de boosters | 1 500 dollars |
| 2e | carte promo Dracula 1/8 | 1 case de boîtes de boosters | 750 dollars |
| 3e et 4e | carte promo Dracula 1/8 | 2 boîtes de boosters | 350 dollars |
| Top 8 | carte promo Dracula 1/8 | 1 boîte de boosters | 125 dollars |
| Top 16 | carte Finalist Plus | 1 boîte de boosters | – |
| Top 32 | carte Finalist | 10 boosters | – |
| Top 64 | – | 8 boosters | – |
| Top 128 | – | 4 boosters | – |
| Top 256 | – | 2 boosters | – |

La carte promo du visuel est un Dracula doré portant la mention « Tournament Winner », Myths & Legends #209, présenté dans un boîtier de gradation. La ligne de l'annonce de septembre sur « des lots d'une valeur de 10 000 dollars » figure toujours sur le nouveau visuel du calendrier. Les playoffs ont 256 places : d'après les chiffres de Koin, quiconque passe une qualification ou entre avec une wild card repart déjà avec au moins deux boosters.

## Deux qualifications de plus {#qualifications}

« À la demande générale », Koin ajoute deux qualifications pendant le Steam Next Fest, une pour les fuseaux horaires des Amériques et une pour ceux de l'EMEA :

1. **AMER, lundi 19 octobre à 19:00 EST.**
2. **EMEA, jeudi 22 octobre à 19:00 CEST**, qui clôt les qualifications.

Chacune envoie 32 joueurs en playoffs, comme les trois autres. La demande de l'équipe est la même qu'en septembre : ne vous inscrivez qu'aux tournois auxquels vous pourrez vraiment participer, et laissez les places aux autres joueurs. Les inscriptions se font sur le [Discord officiel](https://discord.gg/originstcg). Le check-in fonctionne comme avant : il ouvre deux heures avant chaque qualification et ferme cinq minutes avant le début, en même temps que la remise des decks ([les règles](/fr/news/crimson-cup-format-check-in#check-in)).

## Ce qui change dans le calendrier {#calendrier}

Le post ne parle que des deux nouvelles qualifications, mais le visuel du calendrier qui l'accompagne change aussi d'autres chiffres. Les cinq qualifications, 512 places chacune et 32 qualifiés dans chacune :

- AMER, 19 octobre à 19:00 EST (nouvelle) ;
- EMEA, 20 octobre à 19:00 CEST ;
- AMER, 21 octobre à 21:00 EST : le visuel de septembre disait 19:00 EST et 64 qualifiés, désormais barrés ;
- APAC, 22 octobre à 19:00 SGT ;
- EMEA, 22 octobre à 19:00 CEST (nouvelle).

Les wild cards passent de 128 à 96 : cinq fois 32 plus 96 font 256, le nombre de places des playoffs. Playoffs et finales ne bougent pas : playoffs le 24 octobre à 10:00 EST (16:00 CEST, 22:00 SGT), quatre joueurs qualifiés pour les finales du 25 octobre à 10:00 EST. Le tournoi commence désormais le 19 octobre, premier jour du Steam Next Fest, au lieu du 20. Les dates et les horaires, comme toujours sur ce site, sont ceux du visuel officiel, sans conversion de notre part.

## Sept lieux hors du tournoi {#lieux}

« Il y a quelques lieux dans Origins qui dépendent très fortement du hasard », dit le post, et sept sont donc désactivés pour le tournoi : [Junkyard](/fr/locations#junkyard), [Cloning Lab](/fr/locations#cloning-lab), [Reflecting Pool](/fr/locations#reflecting-pool), [Amplifying Amphitheatre](/fr/locations#amplifying-amphitheatre), [Giant's Beacon](/fr/locations#giants-beacon), [The Colosseum](/fr/locations#the-colosseum) et [Nostradamus' Call](/fr/locations#nostradamus-call). Ce que fait chacun d'eux est sur notre page des [Lieux](/fr/locations).

Ce pool du tournoi est déjà actif dans la démo dans les parties en salon (Create/Join Room Battle) : c'est là que l'on s'entraîne avec les lieux de la Crimson Cup. Le pool avait été introduit par la [mise à jour du playtest du 1er octobre](/fr/news/playtest-patch-notes-1001#pool-tournois), qui ne disait pas encore quels lieux étaient exclus.

## Tournois d'entraînement {#entrainement}

Comme la plupart des parties de la démo se jouent contre des bots, Koin organise des tournois d'entraînement hebdomadaires : rien en jeu, juste un endroit où jouer contre de vraies personnes et tester vos decks. Le prochain a lieu cette semaine ; le jour et l'heure seront annoncés bientôt, et l'inscription se fait sur le même [Discord](https://discord.gg/originstcg). Si vous voulez organiser le vôtre avec les règles de la Crimson Cup, l'[organisateur de tournois](/fr/tournaments) d'OriginsMeta prend en charge le check-in, les listes cachées et les matchs au meilleur des trois manches.

## Ce que cela change pour les joueurs {#pour-les-joueurs}

- **Plus de places et plus de créneaux.** Cinq qualifications au lieu de trois, deux à des horaires européens et deux à des horaires américains : choisissez celle que vous jouerez vraiment.
- **Tout le monde en playoffs repart avec quelque chose.** Deux boosters à partir du top 256, une carte Finalist à partir du top 32, de l'argent à partir du top 8.
- **Construisez vos decks sans penser aux sept lieux.** Les copies de Cloning Lab et de Reflecting Pool ne seront pas là à la Crimson Cup. Notre [guide du Conquest](/fr/guides/origins-tcg-conquest) et le [deck builder](/fr/deck-builder) vous aident pour les trois decks.

## Ce que nous ne savons pas encore {#inconnues}

- Le jour et l'heure du tournoi d'entraînement de cette semaine.
- Si la ligne Top 8 du visuel des lots désigne les places 5 à 8, avec un lot chacune : c'est ainsi que nous la lisons.
- Pourquoi la qualification AMER du 21 octobre est à 21:00 EST sur le nouveau visuel et à 19:00 EST sur celui de septembre : le post ne le dit pas.
- Comment sont comptées les cartes uniques entre deux decks, question ouverte depuis les [règles du 24 septembre](/fr/news/crimson-cup-format-check-in#format).

## D'où vient l'information {#sources}

- Le [post officiel sur Steam](https://store.steampowered.com/news/app/4429430/view/1845383656394214) du 5 octobre 2026, « Prizepool announcement & key update to our biggest tournament ever », avec ses deux visuels : les récompenses et le calendrier mis à jour.
- L'[annonce du 9 septembre](/fr/news/biggest-tournament-ever) et les [règles du 24 septembre](/fr/news/crimson-cup-format-check-in), pour les chiffres qui ont changé.`,
    faq: [
      {
        q: "Que remporte le vainqueur de la Crimson Cup ?",
        a: "Une carte promo Dracula 1/1, deux cases de boîtes de boosters et 1 500 dollars en espèces, d'après le visuel des récompenses publié par Koin Games le 5 octobre 2026. Le deuxième reçoit une carte promo Dracula 1/8, une case et 750 dollars ; les troisième et quatrième une carte promo 1/8, deux boîtes de boosters et 350 dollars.",
      },
      {
        q: "Quand ont lieu désormais les qualifications de la Crimson Cup ?",
        a: "Cinq qualifications de 512 places chacune : AMER le 19 octobre à 19:00 EST, EMEA le 20 octobre à 19:00 CEST, AMER le 21 octobre à 21:00 EST, APAC le 22 octobre à 19:00 SGT et EMEA le 22 octobre à 19:00 CEST. 32 joueurs se qualifient dans chacune, plus 96 wild cards, pour les playoffs du 24 octobre.",
      },
      {
        q: "Quels lieux sont exclus de la Crimson Cup ?",
        a: "Sept : Junkyard, Cloning Lab, Reflecting Pool, Amplifying Amphitheatre, Giant's Beacon, The Colosseum et Nostradamus' Call, désactivés parce qu'ils dépendent trop du hasard. Les parties en salon de la démo utilisent déjà le pool du tournoi.",
      },
    ],
  },
};
