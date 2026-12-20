import type { NewsCopy } from "./news-fr";

/**
 * Testi in portoghese del Brasile delle news (20/10/2026, portoghese quinta lingua del sito), per slug, con gli stessi
 * campi del francese (`NewsCopy` di news-fr.ts): `title` (H1, entro 110 caratteri), `metaTitle` (con "Origins TCG" entro
 * 60), `description` (120–158), `summary`, `body` in Markdown, `highlights` e `faq` quando l'articolo li ha nelle altre
 * lingue. news.ts li unisce (`withTranslations`) e si rifiuta di compilare se a una news manca il portoghese o se il
 * portoghese ha un campo che l'articolo non ha (o viceversa). Regole, glossario e SEO in docs/portoghese.md; i controlli
 * sono quelli di newsMeta.test.ts (lunghezze, link con /pt/, ancore degli "In breve" presenti nel body, paragrafo
 * "Atualização de …" per gli articoli aggiornati).
 */
export const ptText: Record<string, NewsCopy> = {
  "christmas-clash-stefsot-wins": {
    title: "stefsot vence o Christmas Clash de Origins TCG sem derrotas, com Legion of the Dead e Three Not So Little Pigs",
    metaTitle: "stefsot vence o Christmas Clash de Origins TCG",
    description:
      "stefsot vence o Christmas Clash de Origins TCG sem derrotas, com Legion of the Dead e os Pigs: 2-0 sobre Hinvidia na final. Top 8, os 128 decks e prêmios.",
    summary:
      "stefsot venceu o Christmas Clash, o torneio de Natal de Origins TCG organizado pela Koin Games, sem perder uma única partida de confronto: 7-0 no suíço e depois 2-0 contra hawk, Axel e, na final, Hinvidia. stefsot jogou Legion of the Dead e Three Not So Little Pigs, a dupla escolhida por 82 dos 128 jogadores, e leva a promo Spellbook 1/1.",
    highlights: [
      { label: "stefsot vence", text: "dez confrontos de dez, com Legion of the Dead e Three Not So Little Pigs", anchor: "vitoria" },
      { label: "O Top 8", text: "cinco de oito com a mesma dupla, Robin Hood na final", anchor: "top-8" },
      { label: "Os decks", text: "Legion of the Dead em 107 das 128 formações", anchor: "decks" },
      { label: "Sete rodadas de suíço", text: "um só 7-0, e os sete 6-1 no Top 8", anchor: "suico" },
      { label: "Prêmios", text: "a Spellbook 1/1 e uma caixa de pacotes para o primeiro lugar", anchor: "premios" },
    ],
    faq: [
      { q: "Quem venceu o Christmas Clash de Origins TCG?", a: "stefsot, com Legion of the Dead e Three Not So Little Pigs: 7-0 no suíço e depois 2-0 contra hawk, Axel e, na final, Hinvidia." },
      { q: "Quais Lendárias foram mais jogadas no Christmas Clash?", a: "Legion of the Dead, levada por 107 dos 128 jogadores, e Three Not So Little Pigs, por 97; 82 jogadores levaram exatamente essa dupla. Depois vem Van Helsing, com 27." },
      { q: "O que recebe o primeiro lugar do Christmas Clash?", a: "A promo Spellbook 1/1 de primeiro lugar, pacotes até uma caixa completa, o verso de carta de quem passou por uma classificatória e o do Top 4, conforme a premiação publicada pela Koin em 14 de dezembro." },
    ],
    body: `stefsot venceu o Christmas Clash, o torneio de Origins TCG que a Koin Games organizou de 17 a 20 de dezembro de 2026 no seu próprio Tournament Hub, no patch 0.9.1. Os 128 jogadores que passaram pelas três classificatórias abertas jogaram Conquest: dois decks cada, em melhor de três, e para vencer um confronto é preciso vencer uma partida com cada deck. stefsot venceu os dez confrontos, sete no suíço e três no Top 8, e bateu Hinvidia por 2-0 na final, no domingo, 20 de dezembro.

## stefsot vence sem perder um confronto {#vitoria}

stefsot jogou [Legion of the Dead](/pt/cards/legion-of-the-dead) e [Three Not So Little Pigs](/pt/cards/three-not-so-little-pigs), a dupla mais comum do torneio. O fim de semana de stefsot:

- **Suíço, 7-0.** A única campanha perfeita entre os 128, com quatro partidas perdidas em sete confrontos: primeiro cabeça de chave do Top 8.
- **Quartas de final:** 2-0 contra hawk.
- **Semifinal:** 2-0 contra Axel.
- **Final:** 2-0 contra Hinvidia, que jogava Robin Hood e Legion of the Dead.

As duas listas, públicas no Tournament Hub desde o fechamento dos decks:

- **Legion of the Dead:** Bridge Troll, Count Orlok, Don Quixote, Forbidden Knowledge, Humpty, Li'l Billy Goat Gruff, Mary, Queen Guinevere, Rain of Arrows, Scarecrow, Searing Light e Sherlock. Código do jogo **OTCG26MPBCJ4AC4X6WDCN4K0J1E12H3HS0**.
- **Three Not So Little Pigs:** Boogeyman, Dark Omen, Gargoyle, Golden Egg, Grendel, Jabberwock, Obliterate, Poison Apple, Red Knight, Three Musketeers, Watson e Wicked Witch of the West. Código do jogo **OTCG2DG1H4391N6F7404GR2P2423649C9M**.

Você pode colar os códigos no jogo e no nosso [deck builder](/pt/deck-builder).

## O Top 8 {#top-8}

O Top 8 foi em eliminação simples, com os cabeças de chave da classificação do suíço, e foi jogado no domingo a partir das 15:00 UTC, ao vivo no canal oficial da Twitch.

| Cabeça de chave | Nome | Lendárias | Resultado |
| --- | --- | --- | --- |
| 1 | stefsot | Legion of the Dead, Three Not So Little Pigs | Vitória |
| 2 | Emi | Three Not So Little Pigs, Van Helsing | Semifinal |
| 3 | ragnarosich | Van Helsing, Robin Hood | Quartas |
| 4 | Axel | Three Not So Little Pigs, Legion of the Dead | Semifinal |
| 5 | BRILEV | Three Not So Little Pigs, Legion of the Dead | Quartas |
| 6 | Hinvidia | Robin Hood, Legion of the Dead | Final |
| 7 | GG00 | Legion of the Dead, Three Not So Little Pigs | Quartas |
| 8 | hawk | Legion of the Dead, Three Not So Little Pigs | Quartas |

**Quartas de final**

- stefsot (1) vence hawk (8) por 2-0
- Axel (4) vence BRILEV (5) por 2-0
- Emi (2) vence GG00 (7) por 2-0
- Hinvidia (6) vence ragnarosich (3) por 2-1

**Semifinais**

- stefsot vence Axel por 2-0
- Hinvidia vence Emi por 2-1

**Final**

- stefsot vence Hinvidia por 2-0

Cinco dos oito jogavam Legion of the Dead com Three Not So Little Pigs. [Robin Hood](/pt/cards/robin-hood), escolhido por apenas 6 dos 128 jogadores, teve dois no Top 8 e chegou à final com Hinvidia.

## Os decks dos 128 jogadores {#decks}

Todas as formações ficaram públicas no Tournament Hub quando os decks fecharam. Cada deck é uma Lendária mais 12 cartas base em duas cópias, e os dois decks de um jogador não podiam repetir personagem.

| Lendária | Jogadores | Parte do campo | No Top 8 | Campanha no suíço desses jogadores |
| --- | --- | --- | --- | --- |
| Legion of the Dead | 107 | 84% | 6 | 346-343 (50,2%) |
| Three Not So Little Pigs | 97 | 76% | 6 | 316-308 (50,6%) |
| Van Helsing | 27 | 21% | 2 | 90-85 (51,4%) |
| Robin Hood | 6 | 5% | 2 | 26-14 (65,0%) |
| Wicked Stepmother | 4 | 3% | 0 | 15-13 |
| Mulan | 4 | 3% | 0 | 7-15 |
| Dracula | 4 | 3% | 0 | 8-15 |
| King Arthur | 3 | 2% | 0 | 7-11 |
| Dorothy | 3 | 2% | 0 | 4-12 |
| Queen of Hearts | 1 | 1% | 0 | 1-4 |

A última coluna soma os confrontos do suíço de quem levou aquela Lendária, então cada confronto conta para os dois decks de um jogador: ela mostra como esses jogadores se saíram, não um deck isolado. O Tournament Hub mostra o placar de cada confronto, mas não qual deck venceu cada partida.

82 jogadores, 64% do campo, levaram exatamente Legion of the Dead e Three Not So Little Pigs. Depois vieram Legion of the Dead com [Van Helsing](/pt/cards/van-helsing) (13 jogadores) e Three Not So Little Pigs com Van Helsing (10). Merlin, Dr. Frank, Beowulf e as duas Lendárias do patch 0.9.1, Cinderella e Phantom of the Opera, não estavam em nenhum deck.

Entre as cartas base, Li'l Billy Goat Gruff estava em 124 dos 256 decks, Don Quixote e Obliterate em 121, Forbidden Knowledge em 115, Sherlock em 113 e Watson em 110.

No [Harvest Bowl](/pt/news/harvest-bowl-baine1-wins) de novembro, com um só deck por jogador, Three Not So Little Pigs era a Lendária de 70 dos 128 jogadores e Legion of the Dead a de 19. As mesmas duas lideram nossas [Analytics](/pt/analytics) do patch 0.9.1: em 20 de dezembro, em 3.093 partidas registradas com o OriginsMeta Tracker, Legion of the Dead tinha vencido 57,0% das suas 2.135 partidas e Three Not So Little Pigs 53,5% das suas 1.212.

## Sete rodadas de suíço {#suico}

O torneio principal começou no sábado, 19 de dezembro, às 15:00 UTC, com 128 jogadores: os 44 primeiros da Classificatória 1 e os 42 primeiros das Classificatórias 2 e 3, jogadas em 17 e 18 de dezembro. Sete rodadas de suíço, eliminação após quatro derrotas, sem limite de tempo por rodada.

O único 7-0 foi o de stefsot. Sete jogadores terminaram 6-1 e os sete entraram no Top 8, na ordem dos critérios de desempate: pontos, depois porcentagem de confrontos vencidos pelos adversários, porcentagem de partidas vencidas e porcentagem de partidas vencidas pelos adversários. Outros 21 terminaram 5-2, a uma vitória do corte. A classificação completa e as formações estão na [página do torneio](https://compete.origins-tcg.com/tournaments/christmas-clash/standings) do Tournament Hub, e o nosso calendário guarda a [ficha do evento](/pt/tournaments#christmas-clash).

## Prêmios {#premios}

A Koin publicou a premiação no Steam em 14 de dezembro. Diferente do Harvest Bowl, há uma única carta promo do torneio, [Spellbook](/pt/cards/spellbook), com três selos: Top 32, Top 8 e primeiro lugar. As promos não se somam, então stefsot recebe a Spellbook 1/1 de primeiro lugar. Além disso:

- **Pacotes** a partir do Top 64, até uma caixa completa para o primeiro lugar. Os pacotes ainda não estão ativos no jogo.
- **Um verso de carta exclusivo** para quem passou por uma classificatória, e um segundo para o Top 4: stefsot, Hinvidia, Emi e Axel.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Quando os prêmios chegam às contas e quando os pacotes poderão ser abertos.
- A data do próximo torneio da Koin.
- Qual deck venceu cada partida: o Tournament Hub publica só o placar dos confrontos.

Fontes: as páginas do Christmas Clash no Tournament Hub da Koin Games (visão geral, classificação com a chave do Top 8, jogadores e decks), lidas em 20 de dezembro de 2026 às 19:30 UTC, depois da final; as publicações da Koin no Steam de 7 de dezembro (formato e datas) e de 14 de dezembro (premiação); a publicação oficial de Origins TCG no X que anunciava a final.`,
  },
  "patch-notes-1216-phantom-cinderella": {
    title: "Patch 0.9.1 de Origins TCG: decks de Phantom of the Opera e Cinderella, 19 cartas mudam e cinco locais novos",
    metaTitle: "Patch 0.9.1 de Origins TCG: 2 decks, 19 mudanças",
    description:
      "As notas do patch 0.9.1 de Origins TCG: os decks de Phantom of the Opera e Cinderella, 19 cartas alteradas, cinco locais e uma regra nova.",
    summary:
      "A Koin Games publicou em 16 de dezembro de 2026 as notas da 0.9.1 de Origins TCG e o patch já está no ar. Chegam dois decks, liderados por Phantom of the Opera e Cinderella, que se desbloqueiam vencendo dois novos Bosses; 19 cartas mudam e há cinco locais novos. Uma regra também muda: as habilidades que uma carta perde não voltam mais. O Christmas Clash é jogado com este patch a partir de 17 de dezembro.",
    body: `## A 0.9.1 chegou {#lancamento}

A Koin Games publicou as [notas da 0.9.1 no Steam](https://store.steampowered.com/news/app/4429430/view/1852363463725900) em **16 de dezembro de 2026, às 18:10 UTC** (15:10 em Brasília). Os servidores foram desligados para instalá-la e voltaram no mesmo dia: a Koin anunciou que o patch estava no ar às **20:30 UTC** (17:30 em Brasília).

Os dois decks novos são de dois novos Bosses, **Chaos** e **Bounce**: vença-os para desbloquear as cartas deles. A Koin fala em 24 cartas novas. A lista publicada no Discord em 12 de dezembro, a que você encontra abaixo, tem 22.

## As habilidades perdidas não voltam mais {#habilidades-perdidas}

É a mudança de regra que a Koin destaca primeiro, principalmente para quem joga o Christmas Clash. **Uma carta que perde todas as habilidades as perdeu para sempre**, mesmo que volte para a mão, o deck ou o cemitério.

- Vale para [Holy Water](/pt/cards/holy-water), de Van Helsing's Tools, e para o local [Anti-Magic Vault](/pt/locations#anti-magic-vault), os dois exemplos das notas.
- Devolver um personagem à mão não lhe devolve mais o texto: bom lembrar se você joga o deck de Cinderella.
- Entre as cartas novas, [Prince Charming](/pt/cards/prince-charming) também remove habilidades.

## O deck de Phantom of the Opera: 10 cartas {#phantom}

O primeiro dos dois decks novos se baseia em movimento, o seu e o do oponente. Phantom of the Opera é uma [Lendária](/pt/guides/origins-tcg-legendaries), com este poder: "Início de partida: Adiciona Phantom's Mask à sua mão."

| Carta | Mana | ⚔️/❤️ | Texto |
| --- | --- | --- | --- |
| [Phantom of the Opera](/pt/cards/phantom-of-the-opera) | 4 | 1/7 | Toque mortífero. Quando sobrevivo a dano, me movo um espaço para a direita. |
| [Phantom's Mask](/pt/cards/phantoms-mask) | 1 | feitiço | Move QUALQUER personagem para um espaço aleatório. |
| [Gargoyle](/pt/cards/gargoyle) | 2 | 1/4 | Mover. Quando outro personagem entra em jogo aqui, causa-lhe 1 de dano. |
| [Balor](/pt/cards/balor) | 4 | 3/6 | Quando um inimigo se move, causa-lhe dano igual ao meu ⚔️. |
| [Blue Knight](/pt/cards/blue-knight) | 5 | 4/4 | Antes do combate, se você estiver perdendo aqui, recebo +2⚔️/+2❤️. |
| [Moriarty](/pt/cards/moriarty) | 3 | 2/2 | Antes do combate, se QUALQUER carta se moveu nesta rodada, recebo +2⚔️/+2❤️. |
| [Sherlock](/pt/cards/sherlock) | 4 | 2/2 | Ao revelar: Se um inimigo foi jogado aqui nesta rodada, compra 2 cartas. Quando uma carta entra na sua mão, recebo +1⚔️/+1❤️. |
| [Watson](/pt/cards/watson) | 3 | 3/3 | Depois do combate, se nenhum inimigo foi jogado aqui nesta rodada, compra uma carta. |
| [Jabberwock](/pt/cards/jabberwock) | 6 | 8/8 | Ao revelar: Os inimigos jogados nesta rodada se movem para cá. |
| [Bass Reeves](/pt/cards/bass-reeves) | 4 | 4/4 | Os feitiços do seu oponente custam 2 mais. |

## O deck de Cinderella: 12 cartas {#cinderella}

O segundo deck devolve personagens à mão e ganha com isso. Cinderella também é uma Lendária: "Início de partida: Adiciona um Glass Slipper à sua mão."

| Carta | Mana | ⚔️/❤️ | Texto |
| --- | --- | --- | --- |
| [Cinderella](/pt/cards/cinderella) | 3 | 2/2 | Ao revelar: Adiciona um Glass Slipper à sua mão. Tenho +1⚔️/+1❤️ por cada personagem devolvido do jogo a uma mão nesta partida. |
| [Glass Slipper](/pt/cards/glass-slipper) | 1 | feitiço | Devolve um aliado e o inimigo à frente dele às mãos dos seus donos. |
| [El Charro Negro](/pt/cards/el-charro-negro) | 5 | 5/3 | Ao revelar: Você recebe +2 de mana permanentemente. Ao morrer: Você recebe -2 de mana permanentemente. |
| [Li'l Billy Goat Gruff](/pt/cards/lil-billy-goat-gruff) | 3 | 4/1 | Não posso receber dano de inimigos com Defensor. Ao revelar: Adiciona &#66;illy Goat Gruff [6⚔️/2❤️] à sua mão. |
| [Queen Guinevere](/pt/cards/queen-guinevere) | 5 | 2/3 | Ao revelar: Dá Escudo a todas as suas barreiras. |
| [Prince Charming](/pt/cards/prince-charming) | 3 | 3/1 | Ao revelar: Remove as habilidades de QUALQUER outro personagem. |
| [Tigger](/pt/cards/tigger) | 3 | 1/3 | Depois do combate, volto à sua mão e duplico o meu ⚔️. |
| [Little Miss Muffet](/pt/cards/little-miss-muffet) | 2 | 1/4 | Quando um aliado volta à sua mão, invoca uma Itsy Bitsy Spider [1⚔️/1❤️] no espaço dele. |
| [Barry](/pt/cards/barry) | 3 | 2/3 | Quando QUALQUER outro personagem sobrevive a dano aqui, devolve-a à mão do seu dono. |
| [Butch Cassidy](/pt/cards/butch-cassidy) | 3 | 4/4 | Quando você joga um aliado aqui, devolve-me à sua mão. |
| [Buffalo Bill](/pt/cards/buffalo-bill) | 5 | 4/5 | Tiro certeiro 1. Quando você joga um aliado, causo 1 de dano à barreira inimiga nesse local. |
| [Pied Piper](/pt/cards/pied-piper) | 5 | 2/2 | Ao revelar: Invoca aqui um personagem aleatório do deck do oponente, mas do seu lado. |

## Todas as mudanças de balanceamento {#mudancas}

Formato: mana · Poder/Vida.

| Carta | Antes | Depois | O que muda |
| --- | --- | --- | --- |
| [Ali Baba](/pt/cards/ali-baba) | 3 · 2/3 | 3 · 2/2 | -1 de Vida |
| [Bandersnatch](/pt/cards/bandersnatch) | 8 · 7/7 | 7 · 7/7 | custa 1 a menos |
| [Don Quixote](/pt/cards/don-quixote) | 2 · 2/3 | 2 · 3/3 | +1 de Poder |
| [Dorothy](/pt/cards/dorothy) | 4 · 3/3 | 4 · 3/3 | Poder lendário: Twister Toss custa 1 a menos |
| [Dr. Frank](/pt/cards/dr-frank) | 5 · 2/2 | 5 · 2/2 | recebe Renascimento |
| [Hare](/pt/cards/hare) | 5 · 4/1 | 4 · 4/1 | custa 1 a menos |
| [Humpty](/pt/cards/humpty) | 3 · 4/1 | 2 · 2/1 | custa 1 a menos, -2 de Poder |
| [Jack-in-the-Box](/pt/cards/jack-in-the-box) | 2 · 2/1 | 3 · 3/1 | custa 1 a mais, +1 de Poder |
| [Lady of the Lake](/pt/cards/lady-of-the-lake) | 2 · 2/2 | 2 · 2/3 | +1 de Vida |
| [Merlin](/pt/cards/merlin) | 5 · 5/5 | 5 · 5/5 | Poder lendário: Merlin's Prophecy custa 1 a menos |
| [Morgan le Fay](/pt/cards/morgan-le-fay) | 2 · 1/1 | 2 · 1/2 | +1 de Vida |
| [Obliterate](/pt/cards/obliterate) | 10 · 10 de dano | 10 · 9 de dano | -1 de dano |
| [Paul Bunyan](/pt/cards/paul-bunyan) | 7 · 10/10 | 8 · 10/10 | custa 1 a mais |
| [Phuong Hoang](/pt/cards/phuong-hoang) | 4 · 2/3 | 3 · 2/2 | custa 1 a menos, -1 de Vida |
| [Queen of the Night](/pt/cards/queen-of-the-night) | 3 · 2/3 | 3 · 3/3 | +1 de Poder |
| [Roo](/pt/cards/roo) | 2 · 2/4 | 2 · 2/3 | -1 de Vida |
| [Sandman](/pt/cards/sandman) | 2 · 1/2 | 2 · 1/3 | +1 de Vida, os feitiços não ficam abaixo de 1 de mana |
| [Shahrazad](/pt/cards/shahrazad) | 2 · 1/4 | 2 · 1/5 | +1 de Vida |
| [Toto](/pt/cards/toto) | 1 · 1/1 | 1 · 2/1 | +1 de Poder |

## Quem fica mais fraco {#nerfs}

- **Roo** é a carta mais jogada de Origins, diz a Koin, e deixa pouco espaço para os outros personagens de 2 de mana.
- **Obliterate** vence mais partidas do que a Koin gostaria. Agora causa 9 de dano, e a equipe vai ver como o meta se adapta antes de decidir outras mudanças.
- **Paul Bunyan** tem taxa de vitória e de uso um pouco mais altas do que a Koin gostaria, então custa 8.
- **Ali Baba**, com 2 de Vida, agora morre para [Rain of Arrows](/pt/cards/rain-of-arrows).
- **Humpty** custa menos, mas perde 2 de Poder: para a Koin, era ataque, defesa e vantagem de cartas em uma carta só.

## Quem fica mais forte {#buffs}

- **Personagens de 2 de mana.** Don Quixote, Lady of the Lake, Shahrazad e Morgan le Fay ganham um ponto cada, para competir com Roo. Sobre Morgan, a Koin admite que passar de 1/3 para 1/1 foi uma correção exagerada.
- **Sandman** volta a ser 1/3, mas o desconto dele não pode mais deixar um feitiço abaixo de 1 de mana.
- **Lendárias.** Os poderes de Dorothy e Merlin custam 1 de mana a menos para usar, e Dr. Frank recebe Renascimento, porque era frágil demais para cumprir o seu papel.
- **Feitiços e cura.** Queen of the Night passa a 3/3, em vez de desfazer a [mudança de Glinda](/pt/news/balance-patch-1123-harvest-bowl). Phuong Hoang custa 3, para dar aos decks de cura uma resposta a Obliterate.
- **Hare e Bandersnatch** custam 1 a menos, e **Toto** ganha 1 de Poder.
- **Jack-in-the-Box** passa a 3 de mana e 3/1: um ajuste na curva de mana, escreve a Koin. Depois das dúvidas dos jogadores, a Koin acrescenta que está de olho nos dados desta mudança.

## Cinco locais novos {#locais}

| Local | Efeito |
| --- | --- |
| [Royal Rose Garden](/pt/locations#royal-rose-garden) | Depois que um personagem é invocado aqui, ele recebe +2⚔️/+2❤️. |
| [Midnight Belltower](/pt/locations#midnight-belltower) | No início da rodada 5, devolve todos os personagens daqui às mãos dos seus donos. |
| [Wolf's Doorstep](/pt/locations#wolfs-doorstep) | Depois do combate, causa 1 de dano à sua barreira aqui se você não jogou um personagem aqui nesta rodada. |
| [Enchanted Forest](/pt/locations#enchanted-forest) | Depois que um personagem é jogado aqui, ele recebe uma palavra-chave aleatória (Escudo, Renascimento, Atropelar, Toque mortífero, Defensor, Tiro certeiro, Primeiro golpe, Ataque duplo ou Mover). |
| [Nottingham Battlements](/pt/locations#nottingham-battlements) | O primeiro personagem que você jogar aqui recebe Tiro certeiro 2. |

Eles se juntam aos outros na [página dos locais](/pt/locations).

## O Christmas Clash é jogado com este patch {#christmas-clash}

A primeira classificatória do Christmas Clash começa na **quinta-feira, 17 de dezembro, às 17:00 UTC** (14:00 em Brasília), um dia depois do patch. Outras duas vêm em 18 de dezembro, às 01:00 e às 11:00 UTC, e a fase suíça e o top 8 são em 19 e 20 de dezembro. Cada jogador leva dois decks sem nenhuma carta em comum, sem banimentos, e precisa vencer com os dois. Valem todas as cartas do jogo, inclusive as novas: a Koin já tinha escrito isso no post do Steam sobre o torneio. A inscrição é em [compete.origins-tcg.com](https://compete.origins-tcg.com/).

## Grading: cinco categorias, mesmas probabilidades {#grading}

As categorias das cartas graduadas passam a ser cinco. As probabilidades de consegui-las não mudam, escreve a Koin.

- **Error**: 1
- **Glitched**: 1,5–6,5
- **Clean**: 7–9,5
- **Perfect**: 10
- **Enhanced**: 10 com a etiqueta preta

Ao revelar uma carta graduada, o jogo agora também mostra a probabilidade de conseguir aquela carta com aquela nota.

## As outras melhorias {#melhorias}

- **Loja.** Os itens por tempo limitado mostram uma contagem regressiva, "Gone forever in"; nas últimas 24 horas, as ofertas pagas com moeda do jogo recebem um aviso vermelho, "Last chance".
- **Marketplace.** Os preços estão na moeda da sua carteira do Steam.
- **Ranqueada.** Dá para ver a classificação final da temporada passada, os Grandmasters veem a posição mundial na Home e um botão leva ao fim da classificação.
- **Prestige.** Níveis, Curio Chests e Prestige Point Cards se explicam ao passar o cursor, e o saldo de pontos aparece nas recompensas de fim de partida.
- **Coleção e partida.** As suas cartas vêm primeiro, os estojos de grading não cobrem mais as cartas na mão e na lista do deck, e a mão do oponente brilha quando um efeito devolve uma carta a ela.
- **Honor Crests** em 3D, com cinco níveis de raridade, de Common a Mythic.
- **Desempenho.** O jogo usa menos memória em sessões longas.

## No OriginsMeta {#originsmeta}

- O [banco de dados de cartas](/pt/cards), o [deck builder](/pt/deck-builder), os [locais](/pt/locations) e o [MetaShifting](/pt/metashifting) estão na 0.9.1. Cada carta alterada mostra os valores de antes e de agora.
- Ainda precisamos conferir no jogo as cartas novas e os textos alterados: até lá, as fichas avisam.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Quais são as duas cartas que levam o total a 24: as notas não as citam, e vamos adicioná-las quando pudermos lê-las no jogo.
- Se o desconto de Twister Toss e Merlin's Prophecy vale só para a cópia dada pelo poder lendário, como já acontece com King Arthur, ou também para as cópias do deck.
- As datas exatas das cartas que faltam: a Koin só diz que elas chegam até janeiro.

Fontes: o [post da Koin no Steam sobre a 0.9.1](https://store.steampowered.com/news/app/4429430/view/1852363463725900) (16 de dezembro de 2026, 18:10 UTC); no Discord oficial de Origins TCG, #game-announcements, a lista de cartas novas de Sylvermyst (12 de dezembro, 02:47 UTC); para o torneio, o [post do Steam sobre o Christmas Clash](https://store.steampowered.com/news/app/4429430/view/1851095567589368). Este artigo saiu em 12 de dezembro com a primeira versão das notas; nós o corrigimos no mesmo dia, quando a Koin arrumou a lista de cartas.

Atualização de 16 de dezembro: o patch tem um número, 0.9.1, e as notas definitivas da Koin estão no Steam. Reescrevemos o artigo com base nelas, com os cinco locais novos, as habilidades perdidas para sempre e as categorias do grading.`,
    highlights: [
      { label: "Saiu em 16 de dezembro", text: "dois novos Bosses para vencer, Chaos e Bounce", anchor: "lancamento" },
      { label: "Regra nova", text: "as habilidades que uma carta perde não voltam mais", anchor: "habilidades-perdidas" },
      { label: "Phantom of the Opera", text: "uma Lendária nova e nove cartas baseadas em movimento", anchor: "phantom" },
      { label: "Cinderella", text: "uma Lendária e onze cartas em torno de personagens que voltam para a mão", anchor: "cinderella" },
      { label: "19 cartas mudam", text: "a tabela completa, antes e depois", anchor: "mudancas" },
      { label: "Cinco locais", text: "Royal Rose Garden, Midnight Belltower e mais três", anchor: "locais" },
      { label: "Grading", text: "cinco categorias, com as mesmas probabilidades", anchor: "grading" },
      { label: "Christmas Clash", text: "jogado com este patch a partir de 17 de dezembro, com as cartas novas", anchor: "christmas-clash" },
    ],
    faq: [
      { q: "O que há de novo no patch 0.9.1 de Origins TCG?", a: "Dois decks novos, liderados por Phantom of the Opera e Cinderella, 19 mudanças de balanceamento, cinco locais, cinco categorias para as cartas graduadas e uma regra nova: as habilidades que uma carta perde não voltam mais. A Koin Games publicou as notas em 16 de dezembro de 2026." },
      { q: "Como conseguir as cartas de Phantom of the Opera e Cinderella?", a: "Vencendo os dois novos Bosses, Chaos e Bounce: cada um desbloqueia o seu deck. As cartas listadas pela Koin Games são 22; o post do Steam fala em 24." },
      { q: "Quais cartas de Origins TCG ficam mais fracas na 0.9.1?", a: "Roo passa de 2/4 para 2/3, Obliterate de 10 para 9 de dano, Paul Bunyan de 7 para 8 de mana e Ali Baba de 2/3 para 2/2. Humpty perde 2 de Poder, mas custa 2 de mana em vez de 3." },
      { q: "As habilidades removidas por Holy Water ou Anti-Magic Vault voltam?", a: "Não. A partir do patch 0.9.1, uma carta que perde todas as habilidades as perdeu para sempre, mesmo que volte para a mão, o deck ou o cemitério." },
      { q: "Dá para usar as cartas novas no Christmas Clash?", a: "Sim. A Koin Games permite todas as cartas do jogo, inclusive as que chegam com a 0.9.1. As classificatórias são em 17 e 18 de dezembro de 2026." },
    ],
  },
  "originsmeta-tracker-2-0": {
    title: "OriginsMeta Tracker 2.0 chega com o Origins TCG 0.9: cada carta da partida, ao vivo e na Twitch",
    metaTitle: "OriginsMeta Tracker 2.0 para o Origins TCG 0.9",
    description:
      "OriginsMeta Tracker 2.0 chega com o Origins TCG 0.9: cada carta jogada pelos dois jogadores, cemitérios exatos, mana e barreiras ao vivo e mais para lives.",
    summary:
      "O OriginsMeta Tracker 2.0, nosso app gratuito para Windows dedicado ao Origins TCG, sai junto com a versão 0.9 do jogo. Ele registra sozinho cada partida com todas as cartas jogadas por você e pelo oponente, feitiços incluídos, mantém os dois cemitérios exatos e mostra rodada, mana e vida das barreiras ao vivo: sobre o jogo, no OBS e na extensão da Twitch. Se você já tem o app, ele se atualiza sozinho.",
    highlights: [
      { label: "Cada partida, carta por carta", text: "todas as cartas jogadas por você e pelo oponente, feitiços incluídos", anchor: "cada-partida" },
      { label: "O Deck tracker ao vivo", text: "cartas restantes, compradas e jogadas, cemitérios exatos, mana e barreiras", anchor: "deck-tracker" },
      { label: "Para quem faz live", text: "painéis no estilo do jogo, no OBS e na extensão da Twitch", anchor: "lives" },
      { label: "Mais leve", text: "pesa menos no seu PC com o Origins TCG 0.9", anchor: "mais-leve" },
      { label: "Como conseguir", text: "ele se atualiza sozinho; quem é novo baixa de graça", anchor: "como-conseguir" },
    ],
    body: `## Em resumo {#em-resumo}

O OriginsMeta Tracker 2.0 sai junto com a versão 0.9 do Origins TCG. É a maior atualização do nosso app para Windows desde que ele foi aberto a todos: partidas registradas com mais precisão, um Deck tracker que acompanha cada carta, painéis no estilo do jogo e novidades para quem faz live. Ele é gratuito com uma conta do OriginsMeta e, se você já tem o Tracker, ele se atualiza sozinho. Tudo o que ele faz está na [página do OriginsMeta Tracker 2.0](/pt/tracker-2).

## Cada partida, carta por carta {#cada-partida}

No fim de cada partida, o Tracker a registra sozinho: resultado, deck, se foi ranqueada, a Lendária do oponente e, rodada a rodada, as cartas jogadas por você e pelo oponente. Com a 0.9 ele é mais preciso do que antes: cada carta, feitiços incluídos, com quem a jogou.

- **Mulligan**: as cartas que você devolve saem da sua mão, e a contagem das cartas que restam no seu deck continua certa.
- **Win rate**: suas partidas também entram no win rate anônimo do [Analytics](/pt/analytics), Lendárias, decks e cartas, só totais e nunca quem jogou.

## Um Deck tracker ao vivo que não perde nada {#deck-tracker}

Durante a partida, os painéis sobre o jogo acompanham:

- as cartas que restam no seu deck, as que você comprou e as que você jogou;
- as cartas que o oponente revelou;
- os dois cemitérios, exatos, com as cartas que voltam ao jogo;
- a rodada, a mana e a vida das barreiras;
- os locais, com nome e texto.

## Para quem faz live {#lives}

Os painéis agora têm o estilo do jogo: a carta de detalhe desenhada como você a vê no Origins TCG, com as fontes e as cores do jogo. Os mesmos painéis vão para o OBS e para a extensão da Twitch.

Com a extensão, quem assiste passa o mouse sobre as cartas do tabuleiro para lê-las, abre o seu deck e vê o que o oponente revelou, locais incluídos. Se você prefere que ninguém veja a sua mão, ative **Hide my hand from viewers** ("esconder minha mão dos espectadores") no app. Para preparar o Tracker e a extensão passo a passo, siga [o seu layout da Twitch](/pt/twitch).

## Mais leve no seu PC {#mais-leve}

Com o Origins TCG 0.9, o Tracker pesa menos no seu PC. E se o seu jogo ainda não foi atualizado, o Tracker funciona do mesmo jeito.

## Como conseguir {#como-conseguir}

Se você já tem o OriginsMeta Tracker, ele se atualiza sozinho para a 2.0: quando ele pedir, feche o jogo enquanto ele se atualiza. Se você ainda não tem, baixe na [página Tracker](/pt/tracker) com a sua conta do OriginsMeta: é grátis e funciona no Windows 10 e 11 (64 bits). O [guia de instalação](/pt/tracker#instalacao) mostra cada passo.

## O que ele não faz {#o-que-nao-faz}

- Não registra partidas amistosas nem partidas contra bots: treino, chefes e tutorial ficam de fora.
- Nunca mostra nomes de jogadores nem o rank do oponente, e nunca diz se o oponente é um bot.
- Nunca modifica o jogo.

O OriginsMeta é um site de fãs não oficial, sem afiliação com a Koin Games.`,
    faq: [
      { q: "Preciso baixar o OriginsMeta Tracker 2.0 de novo?", a: "Não: se você já tem o OriginsMeta Tracker, ele se atualiza sozinho para a 2.0; feche o jogo quando o app pedir. Quem é novo baixa na página Tracker com uma conta gratuita do OriginsMeta." },
      { q: "O OriginsMeta Tracker 2.0 funciona antes de o jogo passar para a 0.9?", a: "Sim: ele funciona mesmo que o Origins TCG ainda não tenha sido atualizado. Com a versão 0.9 do jogo, ele registra cada carta da partida, feitiços incluídos, com quem a jogou." },
      { q: "Com a extensão da Twitch do OriginsMeta, quem assiste vê a minha mão?", a: "Só se você quiser: ative Hide my hand from viewers no app e quem assiste não vai ver as cartas da sua mão." },
    ],
  },
  "patch-notes-0-9": {
    title: "Notas do patch 0.9 de Origins TCG: 12 cartas e 20 locais novos, Lancelot e Reflection mudam",
    metaTitle: "Patch 0.9 de Origins TCG: 12 cartas e 20 locais novos",
    description:
      "Notas do patch 0.9 de Origins TCG: 12 cartas e 20 locais novos, mudanças em Lancelot, Reflection e sete locais, o Battle Log e o Collector Pass.",
    summary:
      "Em 8 de dezembro de 2026, a Koin Games publicou as notas da atualização 0.9 de Origins TCG, a maior até agora segundo o estúdio. Ela adiciona 12 cartas e 20 locais, muda Lancelot, Reflection e sete locais que já estavam no jogo, e traz o Battle Log, o Collector Pass e um Marketplace dentro do jogo. O próximo balanceamento está previsto para 16 de dezembro, antes do Christmas Clash.",
    body: `**Atualização de 9 de dezembro:** a 0.9 está no jogo. O artigo agora traz os nomes e os textos das 12 cartas novas, lidos no jogo.

## Quando chega {#quando}

A Koin Games publicou no Steam as notas da atualização 0.9 de Origins TCG em **8 de dezembro de 2026, às 18:07 UTC** (15:07 em Brasília). Os servidores ficam fora do ar enquanto a atualização sai: no post, a Koin previa religá-los em cerca de 4 a 5 horas, ou seja, mais ou menos entre 22:00 e 23:00 UTC (19:00 e 20:00 em Brasília). A atualização saiu no Steam às 22:50 UTC (19:50 em Brasília).

É a atualização que Tim Jooste tinha marcado para 8 de dezembro no [State of Origins](/pt/news/state-of-origins-november-2026#atualizacao-0-9).

## 12 cartas e 20 locais novos {#novidades}

Entram no jogo **doze cartas** e **vinte locais**. As notas não trazem nem os nomes nem os textos: os das cartas nós lemos no jogo, e os locais novos estão na [página de locais](/pt/locations).

| Carta | Mana | ⚔️/❤️ | Texto |
| --- | --- | --- | --- |
| [Beowulf](/pt/cards/beowulf) | 4 | 2/5 | Quando sobrevivo a dano, ganho +2⚔️ e causo 2 de dano à barreira do oponente aqui. |
| [Dragon's Breath](/pt/cards/dragons-breath) | 1 | feitiço | Causa 1 de dano a um aliado. Ele causa dano igual ao seu ⚔️ ao inimigo à frente dele. |
| [Eeyore's Tail](/pt/cards/eeyores-tail) | 1 | feitiço | Causa 1 de dano a um personagem. Se isto não a matar, esta carta volta à sua mão. |
| [Burning Oil](/pt/cards/burning-oil) | 2 | feitiço | Causa 1 de dano a TODOS os personagens. |
| [Magic Lamp](/pt/cards/magic-lamp) | 2 | 0/3 | Quando recebo dano, adiciona um feitiço aleatório à sua mão. |
| [Slime](/pt/cards/slime) | 3 | 2/2 | Quando sobrevivo a dano, invoca um Slime [2⚔️/2❤️] em um espaço aleatório. |
| [Baba Yaga](/pt/cards/baba-yaga) | 4 | 3/3 | Ao revelar: Causa 1 de dano a QUALQUER outro personagem e dá-lhe +3⚔️. |
| [Count Orlok](/pt/cards/count-orlok) | 4 | 3/7 | Toque mortífero. As habilidades Ao morrer e Renascimento não acontecem. |
| [Bell Witch](/pt/cards/bell-witch) | 5 | 1/4 | Duplica todo o seu dano aqui. |
| [Eeyore](/pt/cards/eeyore) | 5 | 3/5 | Atropelar. Quando recebo dano, ganho +3⚔️. |
| [Grendel](/pt/cards/grendel) | 5 | 5/5 | Quando ataco, causa 1 de dano a TODAS as outros personagens e barreiras aqui. |
| [Sinbad](/pt/cards/sinbad) | 5 | 3/5 | Quando recebo dano, você recebe +1 de mana na próxima rodada. |

[Beowulf](/pt/cards/beowulf) é a décima terceira [Lendária](/pt/guides/origins-tcg-legendaries) do jogo. Quando lidera um deck, tem este poder: "Início de partida: Adiciona Dragon's Breath à sua mão."

## Lancelot e Reflection mudam {#cartas}

- **Lancelot** agora fortalece cada aliado Bom que entra em jogo no local dele, inclusive os invocados. O bônus continua +2/+2. Antes, só contavam os personagens Bons que você jogava ali.
- **Reflection** agora repete cada habilidade Ao revelar dos seus aliados que acontecer no resto da rodada. Antes, repetia as dos aliados já revelados, então você a jogava depois deles. Agora você a joga **antes**, como Merlin's Prophecy.

## Os locais que mudam {#locais}

| Local | Antes | Com a 0.9 |
| --- | --- | --- |
| Giant's Beacon | a carta comprada custa 1 | a carta comprada custa 5 |
| Gold Spinning Wheel | todas as cartas custam 1 a menos | só os feitiços custam 1 a menos |
| The Gallows | o seu personagem que entra em jogo destrói o inimigo à frente dele | destrói um inimigo aleatório naquele local |
| The Hill | depois do combate, destrói os personagens empatados com o menor Poder | depois do combate, destrói todos os personagens, menos os empatados com o maior Poder |
| Wonderland | inverte a ordem de combate | dá Movable aos personagens que estão ali |
| Tectonic Decay | | agora se chama London Bridge |
| Training Dojo | | fora dos locais da ranqueada e dos torneios |

**Movable** é a nova palavra-chave para Move; a Koin vai aplicá-la de forma mais ampla na próxima atualização. As notas também citam correções nas interações com Defender, Move, Rebirth, Silence e várias cartas e locais: alguns casos específicos podem funcionar de outro jeito, então confira os seus combos.

## Próximo balanceamento: 16 de dezembro {#balanceamento}

Em geral, a Koin não mistura balanceamento com grandes atualizações, então as próximas mudanças chegam à parte, pouco antes do Christmas Clash, o torneio de 17 a 20 de dezembro. As notas da 0.9 indicavam 15 de dezembro. **Atualização de 12 de dezembro:** agora a Koin prevê as mudanças para **16 de dezembro** e já as publicou, junto com dois decks novos: [todas as mudanças](/pt/news/patch-notes-1216-phantom-cinderella). Sobre o estado do meta, ela escreve que na [Harvest Bowl](/pt/news/harvest-bowl-baine1-wins) todas as cartas disponíveis apareceram em pelo menos um deck.

## Battle Log {#battle-log}

O Battle Log mostra o que aconteceu durante a partida. Você o abre com o botão à esquerda da tela ou com a tecla **L**, e ele tem quatro abas: Log, Played (cartas jogadas), Destroyed (destruídas) e Graveyard (cemitério).

## Temporadas ranqueadas e VP {#ranqueada}

- Cada temporada tem a sua própria classificação e recompensas de edição limitada. Quando ela termina, a tela Home mostra onde você ficou e de onde começa a próxima.
- As ligas abaixo de Arcane têm nomes e cores novos, e o Ranked Track dá molduras de avatar (Avatar Frames).
- **VP e matchmaking.** A Koin dá razão a quem acha frustrante a subida no Grandmaster. A 0.9 traz pequenos ajustes que devem ajudar nas primeiras ligas; para o Grandmaster, uma correção maior está prevista para a próxima atualização.

## Collector Pass, Prestige e Marketplace {#colecao}

A Koin repete que tudo isso é cosmético: todas as cartas competitivas continuam sendo obtidas de graça, jogando.

- **Lifetime Collector Pass.** Uma compra única, sem renovação, já incluída para quem apoiou o Kickstarter.
- **Curio Chests.** Com o passe, você ganha um por semana jogando e subindo de nível. Eles trazem colecionáveis limitados, que podem ser cartas e cosméticos, e o XP para o próximo nível é mantido de uma semana para a outra.
- **Prestige e Honor Crests.** As partidas ranqueadas e as Boss Battles dão Prestige XP, com um bônus semanal que dobra o das ranqueadas até acabar. Ao completar a trilha, você ganha um Honor Crest, que tem seis níveis e aparece ao lado do seu nome na partida. A trilha recomeça a cada expansão; o passe e os brasões ficam.
- **Prestige Point Cards.** Vendidos à parte, até cinco ativos ao mesmo tempo, e todos se enchem juntos. Os pontos são gastos na Prestige Shop, que também tem 48 cartas Prestige disponíveis por tempo limitado.
- **Collection.** Uma página nova para todas as suas cartas, cosméticos e itens: mostra quantas cópias você tem, permite equipar os favoritos e tem uma barra de busca e uma seção para os versos de cartas.
- **Marketplace.** Você compra, vende e troca colecionáveis dentro do jogo, pelo Mercado da Comunidade Steam.
- **Cápsulas e gradação.** As cápsulas temáticas dão um item aleatório de uma série limitada. As cartas dos Curio Chests e da Prestige Shop recebem a nota ao serem reveladas, e há uma nota nova acima do 10, **Enhanced 10**. Um sistema de trade-up de cartas Prestige está previsto para uma atualização futura: a Koin sugere guardar as repetidas.
- **Cosméticos novos.** Commanders 3D com prévia na Prestige Shop, novas skins de Commander e um Robin Hood com gorro de Papai Noel, os avatares Santa Hood e Cyber Queen, emotes animados e lendários, mais títulos de jogador e novos versos de cartas, incluindo as recompensas de Grandmaster do inverno de 2026.

Para o contexto, leia o [guia da Koin sobre colecionar](/pt/news/origins-tcg-collecting-guide-season-2).

## Combate, deck builder e Practice Mode {#melhorias}

- **Combate mais rápido.** Os personagens atacam local por local em uma única onda contínua, e as fases são mais curtas. A Koin ainda está trabalhando na fase de revelação. Undo All fica ao lado de Ready, Ctrl+Z também funciona e o aviso do cronômetro começa aos 15 segundos.
- **Deck builder.** Arrastar e soltar, filtro de Lendárias, até seis cartas por linha, decks que você pode reordenar, cartas favoritas e um botão Edit Deck na seleção rápida de deck. Os **códigos de deck** agora têm cerca de 30 caracteres, e os antigos continuam funcionando.
- **Practice Mode.** Você escolhe o deck que Big Bob joga, até um dos seus, e a dificuldade, Easy ou Hard. A IA também toma decisões melhores e pensa mais rápido, principalmente nas partidas offline.
- **Áudio e correções.** Música adaptativa (as faixas ainda são provisórias), sons de combate melhores e efeitos novos para Commanders, cartas e locais. A Koin também corrigiu problemas de matchmaking e reconexão, itens que faltavam no inventário e problemas de sincronização com a Steam.

## No OriginsMeta {#originsmeta}

As 12 cartas estão no [banco de dados de cartas](/pt/cards) e no [deck builder](/pt/deck-builder), e não mais no [Theory craft](/pt/theory-craft): os decks theory craft que as usam, sem outras cartas fora do jogo, agora estão entre os [decks individuais](/pt/decks). Os [locais](/pt/locations) que já estavam no site têm os efeitos novos.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Quantos são os locais novos: a imagem do post no Steam fala em 22; as notas, em vinte.
- Como será a correção para o Grandmaster e quando sai a próxima atualização.

Fontes: o post "Our biggest update ever is here!" no Steam (8 de dezembro de 2026, 18:07 UTC) e, para as datas do torneio, o post da Koin no Steam sobre o Christmas Clash. Nomes, atributos e textos das 12 cartas: o jogo, versão 0.9, lido em 8 de dezembro de 2026.`,
    highlights: [
      { label: "Conteúdo novo", text: "12 cartas e 20 locais", anchor: "novidades" },
      { label: "Lancelot e Reflection", text: "os aliados invocados também contam, e Reflection agora é jogada antes", anchor: "cartas" },
      { label: "Sete locais", text: "The Hill, The Gallows, Wonderland e outros; Training Dojo sai da ranqueada", anchor: "locais" },
      { label: "Próximo balanceamento", text: "16 de dezembro, antes do Christmas Clash", anchor: "balanceamento" },
      { label: "Battle Log", text: "tecla L durante a partida", anchor: "battle-log" },
      { label: "Coleção", text: "Collector Pass, Curio Chests, Prestige e Marketplace", anchor: "colecao" },
      { label: "Combate e deck builder mais rápidos", text: "códigos de deck mais curtos, e os antigos continuam funcionando", anchor: "melhorias" },
    ],
    faq: [
      {
        q: "O que há de novo na atualização 0.9 de Origins TCG?",
        a: "12 cartas novas, 20 locais novos, o Battle Log, temporadas ranqueadas com classificação própria, o Lifetime Collector Pass com Curio Chests semanais, o sistema Prestige e um Marketplace dentro do jogo. Lancelot, Reflection e sete locais que já existiam mudam.",
      },
      {
        q: "Como funciona Reflection depois da atualização 0.9?",
        a: "Ela repete cada habilidade Ao revelar dos seus aliados que acontecer no resto da rodada. Então você a joga antes das cartas que quer repetir, como Merlin's Prophecy, e não mais depois.",
      },
      {
        q: "Quando é o próximo balanceamento de Origins TCG?",
        a: "A Koin Games prevê para 16 de dezembro de 2026, um dia antes do Christmas Clash, o torneio de 17 a 20 de dezembro. As notas da 0.9 indicavam o dia 15. As mudanças já são públicas.",
      },
      {
        q: "Os códigos de deck antigos de Origins TCG ainda funcionam na 0.9?",
        a: "Sim. Os códigos novos têm cerca de 30 caracteres, e a Koin escreve que os antigos continuam funcionando.",
      },
    ],
  },
  "harvest-bowl-baine1-wins": {
    title: "Baine1 vence a Harvest Bowl de Origins TCG como cabeça de chave número 8, com Legion of the Dead",
    metaTitle: "Baine1 vence a Harvest Bowl de Origins TCG",
    description:
      "Baine1 vence a Harvest Bowl de Origins TCG com Legion of the Dead: de cabeça de chave nº 8 ao 2-1 sobre donbaguar na final. Top 8, prêmios e próximo torneio.",
    summary:
      "Baine1 venceu a Harvest Bowl, que a Koin Games chama de seu primeiro torneio de Origins TCG em Acesso Antecipado, jogando com Legion of the Dead. Cabeça de chave número 8 depois de sete rodadas de suíço, Baine1 derrotou klasu, com o único 7-0 do dia, depois ShinyQB e, na final, donbaguar por 2-1. O título vale a carta troféu Three Not So Little Pigs 1/1, mais três promos de torneio e o verso de carta da Harvest Bowl; o próximo torneio da Koin é em 19 e 20 de dezembro.",
    highlights: [
      { label: "Baine1 vence", text: "com Legion of the Dead, como cabeça de chave número 8", anchor: "vitoria" },
      { label: "Surpresas em todas as quartas", text: "vence sempre quem vinha mais abaixo na classificação, klasu fora depois de fechar o suíço em 7-0", anchor: "top-8" },
      { label: "Os decks", text: "Three Not So Little Pigs para 70 dos 128 jogadores, e a lista de Baine1", anchor: "decks" },
      { label: "Sete rodadas de suíço", text: "no Top 8, o 7-0 e todos os sete 6-1", anchor: "suico" },
      { label: "Prêmios", text: "quatro promos e um verso de carta para Baine1, um formulário da Koin para o Top 128", anchor: "premios" },
      { label: "Próximo torneio", text: "19 e 20 de dezembro, detalhes em breve", anchor: "proximo-torneio" },
    ],
    body: `Baine1 venceu a Harvest Bowl, que a Koin Games chama de seu primeiro torneio de Origins TCG em Acesso Antecipado, disputado em 28 e 29 de novembro de 2026 na plataforma de torneios do OriginsMeta. No domingo, Baine1 fechou as sete rodadas do suíço como cabeça de chave número 8 e depois venceu no Top 8 três confrontos seguidos em melhor de três. A final contra donbaguar terminou em 2-1 pouco depois das 21:30 de 29 de novembro, no horário de Brasília (00:30 UTC de 30 de novembro), e poucos minutos depois a Koin anunciou o resultado no X.

## Baine1 vence com Legion of the Dead {#vitoria}

Baine1 jogou com [Legion of the Dead](/pt/cards/legion-of-the-dead), o feitiço Lendário de 7 de mana que enche o seu tabuleiro de Zombies 2/2, como também mostrava a imagem que a Koin publicou com o resultado. A lista completa, com o sideboard, está mais abaixo, na seção sobre os decks.

O dia de Baine1:

- **Suíço, 6-1.** Duas vitórias, uma derrota por 0-2 para stefsot na rodada 3, depois quatro vitórias seguidas. Pelos critérios de desempate, isso deu a posição de cabeça de chave número 8, a última entre os 6-1.
- **Quartas de final:** 2-0 contra klasu, cabeça de chave número 1, que tinha vencido as sete rodadas do suíço.
- **Semifinal:** 2-1 contra ShinyQB.
- **Final:** 2-1 contra donbaguar.

## O Top 8 {#top-8}

O Top 8 foi em eliminação simples, com o chaveamento definido pela classificação do suíço. Nas quatro quartas de final venceu sempre quem vinha mais abaixo na classificação, e quatro dos sete confrontos foram à terceira partida.

**Quartas de final**

- Baine1 (8) venceu klasu (1) por 2-0
- ShinyQB (5) venceu AlexSexy (4) por 2-0
- ragnarosich (7) venceu joshpaulwalsh (2) por 2-1
- donbaguar (6) venceu simotea3 (3) por 2-0

**Semifinais**

- Baine1 venceu ShinyQB por 2-1
- donbaguar venceu ragnarosich por 2-1

**Final**

- Baine1 venceu donbaguar por 2-1

A classificação, os emparelhamentos de cada rodada e a chave estão na [página do torneio do dia final](/pt/tournaments/harvest-bowl-finals).

## Os decks do dia final {#decks}

Com o encerramento do torneio, as listas dos 128 jogadores do dia final ficaram públicas na [página do torneio](/pt/tournaments/harvest-bowl-finals). Jogava-se com um único deck principal, a Lendária mais 12 cartas base em duas cópias, e um sideboard de até 3 cartas.

**O deck de Baine1:** [Legion of the Dead](/pt/cards/legion-of-the-dead) com [Bagheera](/pt/cards/bagheera), [Roo](/pt/cards/roo), [Rumple](/pt/cards/rumple), [Ali Baba](/pt/cards/ali-baba), [Humpty](/pt/cards/humpty), [Spellbook](/pt/cards/spellbook), [Searing Light](/pt/cards/searing-light), [Boitata](/pt/cards/boitata), [Bridge Troll](/pt/cards/bridge-troll), [Paul Bunyan](/pt/cards/paul-bunyan), [Forbidden Knowledge](/pt/cards/forbidden-knowledge) e [Obliterate](/pt/cards/obliterate). Sideboard: [Jack](/pt/cards/jack), [First Aid](/pt/cards/first-aid) e [Franken Bride](/pt/cards/franken-bride). Você pode [abrir o deck no deck builder](/pt/deck-builder#OM1.eyJuIjoiQmFpbmUxIC0gSGFydmVzdCBCb3dsIiwibCI6ImxlZ2lvbi1vZi10aGUtZGVhZCIsImMiOlsicnVtcGxlIiwic2VhcmluZy1saWdodCIsImh1bXB0eSIsInJvbyIsImFsaS1iYWJhIiwiYnJpZGdlLXRyb2xsIiwic3BlbGxib29rIiwiYm9pdGF0YSIsIm9ibGl0ZXJhdGUiLCJwYXVsLWJ1bnlhbiIsImZvcmJpZGRlbi1rbm93bGVkZ2UiLCJiYWdoZWVyYSJdLCJ4IjpbXX0) e copiar de lá o código do jogo.

As Lendárias do Top 8:

| Cabeça de chave | Nome | Lendária | Resultado |
| --- | --- | --- | --- |
| 1 | klasu | Van Helsing | Quartas |
| 2 | joshpaulwalsh | Three Not So Little Pigs | Quartas |
| 3 | simotea3 | Three Not So Little Pigs | Quartas |
| 4 | AlexSexy | Three Not So Little Pigs | Quartas |
| 5 | ShinyQB | Van Helsing | Semifinal |
| 6 | donbaguar | Three Not So Little Pigs | Final |
| 7 | ragnarosich | Dracula | Semifinal |
| 8 | Baine1 | Legion of the Dead | Vitória |

[Three Not So Little Pigs](/pt/cards/three-not-so-little-pigs) foi a Lendária de 70 dos 128 jogadores, 55% do total. Depois vieram [Van Helsing](/pt/cards/van-helsing) com 20, Legion of the Dead com 19, [King Arthur](/pt/cards/king-arthur) com 7 e [Dracula](/pt/cards/dracula) com 5; Robin Hood e Mulan tiveram dois jogadores cada uma, e Queen of Hearts, Merlin e Dr. Frank, um cada uma. Entre os 19 decks de Legion of the Dead, o mais bem colocado depois do suíço foi o de Baine1, em oitavo lugar; os dois seguintes terminaram em décimo e em décimo primeiro.

Entre as cartas base, Roo estava em 102 dos 128 decks, Boitata em 97, e Bridge Troll e Obliterate em 76. Boitata e Bridge Troll estavam, cada uma, em sete dos oito decks do Top 8.

## Sete rodadas de suíço {#suico}

O dia final começou às 12:00 no horário de Brasília (15:00 UTC), com 128 jogadores: os 64 melhores de cada classificatória do sábado, com os decks que tinham enviado para a sua classificatória. Na rodada 1, os classificados pela chave dos vencedores enfrentaram os que vinham da chave dos perdedores. Todos os confrontos eram em melhor de três: a primeira partida com o deck principal, depois podiam entrar até 3 cartas do sideboard.

Só klasu fechou em 7-0, vencendo na última rodada joshpaulwalsh, cabeça de chave número 2. Sete jogadores fecharam em 6-1 e os sete entraram no Top 8, na ordem dada pelos critérios de desempate definidos para o torneio: os pontos, depois a porcentagem de confrontos vencidos pelos adversários, a porcentagem de partidas vencidas e a porcentagem de partidas vencidas pelos adversários. Outros 21 fecharam em 5-2, a uma vitória do Top 8.

Foi um suíço equilibrado: dos 393 confrontos realmente jogados, sem contar os byes e as vitórias por W.O., 173 foram à terceira partida, 44%.

## Dois dias, 1.024 jogadores {#dois-dias}

No sábado, 28 de novembro, 1.024 jogadores começaram as duas classificatórias, chaves de eliminação dupla de 512 às 12:00 e às 18:00 no horário de Brasília (15:00 e 21:00 UTC), e os 64 melhores de cada uma passaram para o domingo. Contando a lista de espera, Tim Jooste, CEO da Koin Games, escreveu no X que as inscrições passaram de 1.400. No Discord, Tim acrescentou que todos os jogadores tinham todas as cartas à disposição sem gastar um único dólar, e disse que isso é a prova de que passar de um modelo no estilo de Marvel Snap para o que a Koin chama de Free-2-Compete foi a decisão certa.

O dia final foi transmitido ao vivo no canal oficial da Twitch, e a transmissão está no canal oficial do YouTube em dois vídeos: [parte 1](https://www.youtube.com/watch?v=xKYBgdYdgAU) e [parte 2](https://www.youtube.com/watch?v=vvsCTQZjXNQ).

## Prêmios {#premios}

Os prêmios são cartas promo de torneio e se somam, como a Koin escreveu na sua atualização no Kickstarter sobre a Harvest Bowl:

- **Primeiro lugar:** a promo Tournament Winner de [Three Not So Little Pigs](/pt/cards/three-not-so-little-pigs), uma carta troféu 1/1 que só quem venceu vai ter
- **Top 4:** a promo de [Golden Egg](/pt/cards/golden-egg)
- **Top 16:** a promo de [Scarecrow](/pt/cards/scarecrow)
- **Top 32:** a promo de [Dorothy](/pt/cards/dorothy)
- **Top 128**, ou seja, quem chegou ao dia final: o verso de carta da Harvest Bowl

Baine1 leva para casa, então, quatro cartas promo e o verso de carta, como diz a publicação oficial, enquanto donbaguar, ShinyQB e ragnarosich recebem as três cartas promo Golden Egg, Scarecrow e Dorothy. Para receber os prêmios, a Koin pede ao Top 128 que preencha um formulário, com link no canal de anúncios do [Discord oficial](https://discord.gg/originstcg), e pede a quem jogou um feedback sobre o torneio.

## Próximo torneio: 19 e 20 de dezembro {#proximo-torneio}

apix, que organiza os torneios da Koin, anunciou no Discord oficial que o próximo torneio vai ser no último fim de semana antes do Natal, 19 e 20 de dezembro de 2026, com os detalhes ainda por anunciar. No [State of Origins](/pt/news/state-of-origins-november-2026#torneios), Tim disse que a partir de dezembro os torneios da Koin são disputados no site da própria Koin, sem o limite de jogadores da Harvest Bowl. O circuito competitivo, com torneios semanais e mensais, Open Set Cups e o Mundial, começa com o set completo no início de 2027: [os planos da Koin](/pt/news/origins-tcg-competitive-ecosystem-2027).

## O que ainda não sabemos {#o-que-nao-sabemos}

- Quando os prêmios vão chegar às contas dos jogadores.
- Formato, horários e inscrições do torneio de 19 e 20 de dezembro.

Fontes: a publicação oficial de Origins TCG no X com a imagem de Baine1 (30 de novembro de 2026, 00:46 UTC), o anúncio de apix no Discord oficial (30 de novembro), o post e a mensagem de Tim Jooste no X e no Discord (29 de novembro), a atualização da Koin no Kickstarter sobre a Harvest Bowl, para os prêmios, e a classificação, os resultados e as listas dos decks do dia final no OriginsMeta.`,
    faq: [
      {
        q: "Quem venceu a Harvest Bowl de Origins TCG?",
        a: "Baine1, com Legion of the Dead. Cabeça de chave número 8 depois do suíço, Baine1 venceu klasu, ShinyQB e, na final, donbaguar por 2-1.",
      },
      {
        q: "Qual foi a Lendária mais jogada na Harvest Bowl?",
        a: "Three Not So Little Pigs: 70 dos 128 jogadores do dia final e quatro decks do Top 8, incluindo o de donbaguar na final. Depois vieram Van Helsing (20 jogadores) e Legion of the Dead (19).",
      },
      {
        q: "O que tinha o deck de Baine1?",
        a: "Legion of the Dead com duas cópias de Bagheera, Roo, Rumple, Ali Baba, Humpty, Spellbook, Searing Light, Boitata, Bridge Troll, Paul Bunyan, Forbidden Knowledge e Obliterate, mais um sideboard com Jack, First Aid e Franken Bride.",
      },
      {
        q: "Qual é o prêmio do primeiro lugar na Harvest Bowl?",
        a: "Quatro cartas promo de torneio, a Tournament Winner de Three Not So Little Pigs 1/1, Golden Egg, Scarecrow e Dorothy, mais o verso de carta da Harvest Bowl que todo o Top 128 recebe.",
      },
      {
        q: "Quando é o próximo torneio de Origins TCG?",
        a: "Em 19 e 20 de dezembro de 2026, o último fim de semana antes do Natal, como a Koin anunciou no Discord. Formato e inscrições ainda não foram anunciados.",
      },
    ],
  },
  "kickstarter-final-week-promo-box-prestige-points": {
    title: "Kickstarter de Origins TCG, últimos dias: as 21 promos na Promo Box e uma carta Prestige Points para todos",
    metaTitle: "Kickstarter de Origins TCG: todas as 21 promos na caixa",
    description:
      "A Koin pôs as 21 promos na Promo Box a partir do nível Apprentice, dá uma carta Prestige Points a cada apoiador e limita de novo o nível Myth antes do fim.",
    summary:
      "A cinco dias do fim do Kickstarter de Origins TCG, a Koin Games colocou todas as 21 promos dos stretch goals na Alpha Alt Art Promo Box, para todos os níveis a partir de Apprentice, e acrescenta uma carta Prestige Points para cada apoiador. O nível Myth volta a ser limitado, seis promos secretas chegam como add-ons e os pacotes têm 15% de desconto até o fim, em 2 de dezembro às 05:01 no horário de Brasília.",
    highlights: [
      { label: "Promo Box", text: "todas as 21 promos a partir do nível Apprentice", anchor: "promo-box" },
      { label: "Para cada apoiador", text: "uma carta Prestige Points", anchor: "prestige-points" },
      { label: "Nível Myth", text: "de novo limitado a 10 por personagem", anchor: "myth" },
      { label: "Promos secretas", text: "seis cartas em três add-ons, só nesta semana", anchor: "promos-secretas" },
      { label: "15% de desconto", text: "bundles, boxes e cases até 2 de dezembro", anchor: "desconto" },
      { label: "Abrir os pacotes", text: "fevereiro de 2027, com o set completo", anchor: "abrir-pacotes" },
    ],
    body: `A Koin Games anunciou as últimas mudanças do Kickstarter da Alpha Edition em 27 de novembro, a cinco dias do fim, em uma atualização no Kickstarter e no Steam e em um vídeo do seu CEO, Tim Jooste. A campanha termina em **2 de dezembro de 2026 às 05:01 no horário de Brasília** (08:01 UTC, 00:01 no horário do Pacífico). Em 29 de novembro, às 10:10 no horário de Brasília (13:10 UTC), ela estava em 1.060.637 dólares de 3.559 apoiadores; no vídeo, Tim diz que é o sétimo jogo de cartas colecionáveis mais financiado da história do Kickstarter.

## Todas as 21 promos na Promo Box {#promo-box}

A **Alpha Alt Art Promo Box** agora contém todas as 21 promos dos stretch goals, seja qual for o valor que a campanha atingir. Até 27 de novembro, cada carta só entrava quando a campanha alcançava o seu stretch goal, e em 29 de novembro o total ainda estava abaixo de 1,25 milhão de dólares, o stretch goal de Dracula. A Koin escreve que essas cartas são exclusivas da caixa.

A caixa vem com todos os níveis a partir de **Apprentice** (199 dólares; no vídeo, Tim fala do "nível de 200 dólares"): quem está em um nível mais baixo pode passar o apoio para um nível superior e assim recebê-la. Todas as cartas, com os seus ilustradores, estão no nosso [guia do Kickstarter](/pt/guides/origins-tcg-kickstarter#promos-alpha).

## Uma carta Prestige Points para cada apoiador {#prestige-points}

Como agradecimento por ter passado de um milhão de dólares, todo apoiador recebe uma **carta Prestige Points**. No vídeo, Tim explica que ela abre a loja Prestige, onde você compra os itens limitados de cada set, como as cápsulas e as cartas da coleção Prestige. O sistema Prestige chega com a atualização 0.9, em 8 de dezembro, como Tim anunciou no [State of Origins](/pt/news/state-of-origins-november-2026#atualizacao-0-9).

## O nível Myth volta a ser limitado {#myth}

Depois do feedback dos jogadores, a Koin volta a limitar o nível Myth: só **10 vagas Myth por personagem**. Tim cita as cartas de Winnie-the-Pooh, Death e Alice e diz que algumas já se foram. Os níveis Legend, com o avatar dourado, já estavam esgotados.

## Seis promos secretas, só nesta semana {#promos-secretas}

Até o fim, todo apoiador pode acrescentar **seis Secret Alt Art Promos**: três cenas desenhadas à mão, cada uma com um par de personagens dividido em duas cartas, e a cena completa aparece quando você põe as duas cartas lado a lado. No vídeo, Tim cita um dos ilustradores, Daniel.

- Cada add-on traz um set promo de duas cartas e **dois booster bundles**, e cada promo vem em um founders slab preto.
- Cada apoiador pode levar um de cada um dos três bundles, e esses add-ons são a única forma de ter as promos.

## Pacotes com 15% de desconto até o fim {#desconto}

Os add-ons de bundles, boxes e cases têm **15% de desconto** até o encerramento da campanha, então 1º de dezembro é o último dia completo. O limite é de 10 de cada add-on por apoiador. Para acrescentá-los a um apoio que você já fez: Manage Pledge, confirme o seu nível, escolha os add-ons e atualize o apoio.

## Quantos pacotes Alpha vão existir {#quantos-pacotes}

No Discord oficial, em 25 de novembro, Tim estimou que vão existir **cerca de 500.000 pacotes** quando o Kickstarter terminar, contando a Alpha já vendida antes da campanha, os prêmios da Crimson Cup e os giveaways: "menos de meio milhão de pacotes", pouquíssimo para uma primeira tiragem, segundo ele. A Alpha Edition só é vendida pelo Kickstarter, então a tiragem dela se fecha com a campanha, e a Koin vai anunciá-la. A Koin também planeja dados em tempo real sobre quantas cópias de cada carta e quanto produto lacrado existem.

## Quando você pode abrir os pacotes {#abrir-pacotes}

Não antes de **fevereiro de 2027**. No Discord oficial, nos dias 6 e 8 de novembro, Tim escreveu que os pacotes chegam ao jogo no dia em que sair o set completo de Myths & Legends, 218 cartas com os últimos quatro chefes, e deu esta ordem para as recompensas: o Collector Pass em dezembro, outros itens como Big Bob entre dezembro e fevereiro, os **pacotes da Alpha Edition em fevereiro**. O dia exato não foi anunciado.

## O que ainda não sabemos {#o-que-nao-sabemos}

- O número final de apoiadores e de pacotes, que a Koin vai divulgar depois do encerramento.
- Em que dia de fevereiro os pacotes vão poder ser abertos.

Os níveis, os add-ons e o link para a campanha estão na nossa [página do Kickstarter](/pt/kickstarter).

Fontes: a atualização da Koin Games no Kickstarter e no Steam (27 de novembro de 2026), o vídeo de Tim Jooste no canal oficial do YouTube, o post da Koin no X de 27 de novembro e as mensagens de Tim no Discord oficial (6, 8 e 25 de novembro).`,
    faq: [
      {
        q: "Quando termina o Kickstarter de Origins TCG?",
        a: "Em 2 de dezembro de 2026 às 05:01 no horário de Brasília (08:01 UTC, 00:01 no horário do Pacífico). O desconto de 15% nos add-ons vale até lá, então 1º de dezembro é o último dia completo.",
      },
      {
        q: "Quais níveis do Kickstarter recebem a Alpha Alt Art Promo Box?",
        a: "Todos os níveis a partir de Apprentice. Desde 27 de novembro, a caixa contém todas as 21 promos dos stretch goals, seja qual for o valor que a campanha atingir.",
      },
      {
        q: "Quando você pode abrir os pacotes de Origins TCG?",
        a: "Em fevereiro de 2027, no dia em que o set completo de Myths & Legends chegar ao jogo. Os pacotes da Alpha Edition do Kickstarter também chegam então; o dia exato não foi anunciado.",
      },
    ],
  },
  "origins-tcg-competitive-ecosystem-2027": {
    title: "O circuito competitivo de Origins TCG em 2027: desafios semanais, torneios mensais, Open Set Cups e Mundial",
    metaTitle: "Origins TCG competitivo: dos desafios semanais ao Mundial",
    description:
      "O plano da Koin para o Origins TCG competitivo em 2027: desafios semanais, mensais por convite, uma Open Set Cup por set, pontos de torneio e o Mundial.",
    summary:
      "A Koin Games explicou como vai funcionar o Origins TCG competitivo a partir do lançamento do set completo, no início de 2027. Os desafios semanais levam aos torneios mensais por convite, cada set ganha uma grande copa aberta a todos e os pontos de torneio acumulados ao longo do ano levam a um Campeonato Mundial. Os torneios oficiais vão passar para o Tournament Hub, o site da própria Koin.",
    highlights: [
      { label: "Desafios semanais", text: "no jogo, sem horário de início", anchor: "semanais" },
      { label: "Torneios mensais", text: "só por convite, pelos desafios semanais", anchor: "mensais" },
      { label: "Open Set Cups", text: "uma por set, aberta a todos", anchor: "open-set-cups" },
      { label: "Mundial", text: "vencendo uma Open Set Cup ou com os pontos de torneio", anchor: "pontos" },
      { label: "Tournament Hub", text: "o site da Koin para os torneios oficiais", anchor: "hub" },
      { label: "Prêmios por Lendária", text: "uma promo para o melhor jogador com cada Lendária", anchor: "premios-por-lendaria" },
    ],
    body: `Em 25 de novembro, apix, que organiza os torneios da Koin Games, publicou no X "Our vision for the competitive ecosystem of Origins", a visão do estúdio para o jogo competitivo, e a conta oficial compartilhou o texto: o sistema começa oficialmente com o lançamento do set completo, no início de 2027. Até agora, Origins não teve um calendário de torneios, só eventos avulsos como a Crimson Cup e a Harvest Bowl. De certa forma, escreve apix, a cena de torneios também está em Acesso Antecipado.

## Desafios semanais {#semanais}

O degrau mais acessível. O ideal é que aconteçam inteiramente dentro do jogo e pareçam mais um desafio do próprio jogo do que um torneio: ficam abertos por um período definido, sem horário de início, então cada um joga quando quiser. Também são o caminho para os torneios mensais.

## Torneios mensais, só por convite {#mensais}

A única forma de entrar é se classificar pelos desafios semanais. São torneios de verdade, em várias fases, como a Crimson Cup e a Harvest Bowl, com algum tipo de transmissão, cartas promo de torneio e pontos de torneio. Os formatos ainda estão por decidir. Os mensais também são um atalho para pular parte das Open Set Cups.

## Open Set Cups {#open-set-cups}

Um grande torneio aberto para cada set, sem classificatórias: todo mundo joga desde o primeiro dia, então ele pode durar três dias ou mais. É o torneio de maior porte e tem os maiores prêmios: promos e, possivelmente, pacotes e boxes lacrados e dinheiro. Os vencedores ganham um convite direto para o Campeonato Mundial.

## O Campeonato Mundial {#mundial}

Um torneio exclusivo para os melhores jogadores do mundo. O número de jogadores, se vai ser online ou presencial, a premiação, a duração e eventuais eventos paralelos ainda estão por decidir; no [State of Origins](/pt/news/state-of-origins-november-2026#2027), Tim Jooste falou em 32 vagas. Fora alguns convites diretos, os jogadores se classificam pelos pontos de torneio, com bons resultados ao longo do ano.

## Pontos de torneio e a ladder {#pontos}

"Pontos de torneio" é um nome provisório. Todos os torneios dão pontos ao longo do ano, e a ladder também, com fotografias periódicas do ranking: com pontos suficientes, você se classifica para o Mundial. O sistema premia a atividade e a constância e vai ser transparente, para que todos possam acompanhar o próprio progresso. São, portanto, dois caminhos até o Mundial: vencer uma Open Set Cup ou acumular pontos.

## O Tournament Hub da Koin {#hub}

A Koin está construindo um site próprio para os torneios oficiais, com um "perfil de competidor" que registra as conquistas de cada jogador e o seu progresso rumo ao Mundial. Mais adiante, o plano é deixar que outros o usem para organizar os próprios torneios, inclusive as lojas de jogos locais. A partir de dezembro, segundo o [State of Origins](/pt/news/state-of-origins-november-2026#torneios), os torneios da Koin são disputados no site da própria Koin. Para a Harvest Bowl, diz a atualização da Koin no Kickstarter, as inscrições passaram pelo OriginsMeta, um site da comunidade, enquanto o hub estava sendo construído.

## Lojas de jogos locais {#lojas}

As lojas vão receber torneios presenciais, que vão ter um tratamento especial próprio, mas não vão classificar para o Mundial: a Koin não tem como prever quantos torneios uma loja vai organizar nem quantas pessoas vão participar, então por enquanto elas ficam fora do circuito.

## Prêmios por Lendária {#premios-por-lendaria}

Nos torneios maiores, o jogador mais bem colocado com uma certa Lendária poderia ganhar uma promo especial dessa Lendária, seja qual for a sua colocação geral (a Koin chama isso de "best-of-prizing"). Isso premia a variedade, além dos resultados; como vai funcionar nos diferentes formatos ainda está sendo decidido.

## Antes de 2027 {#antes-de-2027}

Até o circuito começar, a Koin continua com torneios avulsos: no State of Origins, Tim anunciou um torneio mensal em dezembro sem limite de jogadores, depois o de janeiro e a próxima copa, em fevereiro. No Discord oficial, em 28 de novembro, Tim escreveu que os próximos torneios são, na verdade, "testes" para eles e que a verdadeira experiência de torneios começa em fevereiro.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Formatos, datas e prêmios de cada tipo de torneio.
- O nome definitivo dos pontos de torneio e quantos vão ser necessários para o Mundial.
- Quando o Tournament Hub vai se abrir à comunidade e às lojas.

apix termina o artigo pedindo feedback e perguntas.

Fontes: o artigo de apix no X (25 de novembro de 2026), compartilhado no mesmo dia por @origins_tcg, a atualização da Koin no Kickstarter sobre a Harvest Bowl e as mensagens de Tim Jooste no Discord oficial (28 de novembro).`,
    faq: [
      {
        q: "Como se classificar para o Campeonato Mundial de Origins TCG?",
        a: "No plano da Koin, há dois caminhos: vencer uma Open Set Cup, que dá um convite direto, ou acumular pontos de torneio suficientes ao longo do ano, com os torneios e as fotografias periódicas da ladder.",
      },
      {
        q: "Quando começa o circuito competitivo de Origins TCG?",
        a: "Com o lançamento do set completo de Myths & Legends, no início de 2027. Até lá, a Koin organiza torneios avulsos: um mensal em dezembro sem limite de jogadores, depois o de janeiro e uma copa em fevereiro.",
      },
      {
        q: "Os torneios nas lojas de jogos contam para o Mundial?",
        a: "Não. As lojas vão receber torneios presenciais com um tratamento especial, mas a Koin não planeja deixar que eles classifiquem jogadores para o Mundial, porque não consegue prever quantos vão acontecer.",
      },
    ],
  },
  "origins-tcg-tier-list-base-cards-patch-replay": {
    title: "A tier list de Origins TCG agora se move patch a patch, e as cartas base ganham seus tiers",
    metaTitle: "Tier list de Origins TCG: cartas base e replay",
    description: "A tier list de Origins TCG no OriginsMeta mostra Lendárias e cartas base patch a patch: as 118 cartas base ganham seus tiers com os números do Tracker.",
    summary: "A tier list do OriginsMeta virou um replay: aperte play e as Lendárias e as cartas base mudam de tier patch a patch, de 29 de setembro a 23 de novembro. As cartas base têm tiers pela primeira vez, contra a média de cada patch: no último, 13 estão no S.",
    highlights: [
      { label: "Cartas base", text: "13 no tier S no patch de 23 de novembro", anchor: "cartas-base" },
      { label: "Como", text: "o win rate dos decks que usam a carta, contra a média do patch", anchor: "metodo" },
      { label: "Lendárias", text: "a tier list de 9 de novembro, depois patch a patch", anchor: "lendarias" },
      { label: "O que ela não diz", text: "só partidas registradas; os decks vêm depois", anchor: "limites" },
    ],
    body: "A partir de hoje a [tier list de Origins TCG](/pt/tier-list) é um replay. Aperte play e as cartas passam de um tier para outro, patch a patch, com as notas do patch ao lado das que mudaram. Toque em uma carta e veja a história dela: win rate, tier em cada patch, por que se moveu, a tier list da comunidade e os votos. E pela primeira vez as cartas base também têm tier.\n\n## As cartas base no último patch {#cartas-base}\n\nNo patch de 23 de novembro de 2026, com os números lidos em 27 de novembro, 13 cartas base estão no tier S:\n\n| Carta | Win rate dos decks que a usam | Partidas |\n| --- | --- | --- |\n| [Itsy Bitsy Spider](/pt/cards/itsy-bitsy-spider) | 66,5% | 215 |\n| [Beauty](/pt/cards/beauty) | 63,6% | 382 |\n| [Beast](/pt/cards/beast) | 63,3% | 431 |\n| [Galahad](/pt/cards/galahad) | 62,9% | 353 |\n| [Banshee](/pt/cards/banshee) | 62,5% | 160 |\n| [Humpty](/pt/cards/humpty) | 60,1% | 466 |\n| [Ali Baba](/pt/cards/ali-baba) | 59,9% | 925 |\n| [Thumbelina](/pt/cards/thumbelina) | 59,7% | 318 |\n| [Aladdin](/pt/cards/aladdin) | 58,7% | 189 |\n| [Three Blind Mice](/pt/cards/three-blind-mice) | 58,3% | 216 |\n| [Tin Woodman](/pt/cards/tin-woodman) | 58,2% | 244 |\n| [Bagheera](/pt/cards/bagheera) | 57,9% | 530 |\n| [Roo](/pt/cards/roo) | 56,2% | 1.487 |\n\nA média do patch é 51,3%. Beauty, Ali Baba e Roo são as únicas cartas base no S nos quatro patches desde 29 de setembro. O patch de 23 de novembro ainda é recente: 58 das 118 cartas base ainda não têm partidas suficientes para um tier, e os números são atualizados a cada poucos minutos. Todas as cartas estão na [seção Cartas base](/pt/tier-list#cards).\n\n## Como as cartas base são classificadas {#metodo}\n\n- **Contra a média do patch, não contra 50%.** Nas cartas, o Tracker só conhece bem o deck de quem registra: do adversário vê apenas as cartas jogadas. O win rate de uma carta é o dos decks que a usam, e quem registra vence mais da metade das partidas: 60,1% no patch de 29 de setembro, 56,2% no de 4 de novembro, 50,5% em 17 de novembro, 51,3% em 23 de novembro. Por isso a linha é a média do patch.\n- **Os mesmos limites das Lendárias.** S se o limite inferior do intervalo de 95% fica acima da média, A a partir da média, B até 5 pontos abaixo, C até 10 abaixo, D mais abaixo. Com menos de 100 partidas: sem tier.\n- **Os decks, não a carta sozinha.** O número também depende da Lendária e das outras cartas do deck.\n\n## As Lendárias patch a patch {#lendarias}\n\nO primeiro quadro continua sendo a tier list publicada em 9 de novembro ([o artigo](/pt/news/origins-tcg-tier-list-legendaries-november-2026)). Os quadros seguintes aplicam a mesma regra aos números do Tracker de cada patch, e a página os marca como regra aplicada, não como uma nova tier list publicada. O maior salto é o de King Arthur: de A para C com o patch de 17 de novembro, depois B com o de 23 de novembro. Three Not So Little Pigs é a única Lendária no S em todos os quadros.\n\n## O que ela não diz {#limites}\n\n- Só contam as partidas registradas com o OriginsMeta Tracker, todas as filas juntas.\n- Um patch recém-lançado tem poucas partidas: os tiers se acomodam nos dias seguintes.\n- Ainda não é uma classificação de decks: ela vem depois. Enquanto isso há [os decks](/pt/decks), cada um com seu win rate quando alguém o joga, e os números do [Analytics](/pt/analytics).",
  },
  "state-of-origins-november-2026": {
    title: "State of Origins: atualização 0.9 com Prestige e Collector Pass em 8 de dezembro, torneios sem limite",
    metaTitle: "Origins TCG 0.9 em 8 de dezembro: o State of Origins",
    description:
      "State of Origins de Tim Jooste: a atualização 0.9 com Prestige e Collector Pass vai para 8 de dezembro, torneios sem limite em dezembro e o que vem em 2027.",
    summary:
      "Em um vídeo de 7 minutos, o CEO da Koin Games, Tim Jooste, explicou o que acontece daqui até o início de 2027. A atualização 0.9, com Prestige e o Collector Pass, passa para 8 de dezembro, para que todos os apoiadores do Kickstarter comecem no primeiro dia. A partir de dezembro, os torneios são disputados no site da própria Koin, sem limite de jogadores, e 2027 traz o mobile, o set completo e eventos nas lojas.",
    body: `Tim Jooste, CEO da Koin Games, publicou "The State of Origins Trading Card Game November 2026 (Unedited)" no canal oficial do YouTube na noite de 24 de novembro, no horário do Pacífico (25 de novembro na Europa), com um resumo no Discord oficial. Em pouco menos de 7 minutos, ele falou da Harvest Bowl, do fim do Kickstarter, da atualização 0.9 e de 2027.

## A atualização 0.9 chega em 8 de dezembro {#atualizacao-0-9}

A grande atualização de conteúdo passa para 8 de dezembro. No Discord, Tim escreveu que ela sai em "12/8, not 12/3", na notação americana: 8 de dezembro, não 3. O motivo é o Kickstarter: a campanha termina em 2 de dezembro e, até lá, o Kickstarter não informa à Koin quem comprou um Collector Pass. Em vez de deixar quem não apoiou o jogo largar na frente nas primeiras cartas Prestige de Myths & Legends, a Koin espera alguns dias, para que todos os apoiadores comecem no primeiro dia.

A atualização 0.9 traz o sistema Prestige, com o Collector Pass e o Prestige Point Pass:

- **Collector Pass.** Os apoiadores que têm o passe ganham colecionáveis toda semana, a partir de 8 de dezembro. Segundo Tim, o Kickstarter é a forma mais vantajosa que vai existir de tê-lo.
- **Prestige.** Com os pontos Prestige, você avança rumo a uma coleção limitada de cápsulas, personagens 3D, emotes e 48 cartas Prestige, disponíveis só na primeira metade do set Myths & Legends. Elas vão das Monochromatic às Black and White, depois as Cyberpunk, com as artist proofs como as cartas mais cobiçadas. Essas cartas nunca aparecem em pacotes, e só dá para ganhá-las nos próximos dois meses, mais ou menos.
- Tim conta que alguns jogadores já planejam acumular cinco passes Prestige ao mesmo tempo.

## Recompensas da demo: os últimos dias {#recompensas-demo}

Tim lembrou que as recompensas da demo vão embora "em uns 7 dias". O [guia da Koin para colecionar, de 20 de novembro](/pt/news/origins-tcg-collecting-guide-season-2), dá a data: 2 de dezembro, quando começa a Season 2 e as recompensas da ranqueada não podem mais ser ganhas.

## A Harvest Bowl e os próximos torneios {#torneios}

Para a Harvest Bowl, a Koin esperava cerca de 500 jogadores. No Discord, Tim conta 1.529 inscritos, e no vídeo cerca de 500 pessoas estão na lista de espera, por um prêmio de 32 cartas e nenhum dinheiro. As 1.024 vagas foram preenchidas em menos de 24 horas, como a Koin escreveu no X em 19 de novembro. As listas de espera das duas classificatórias estão no OriginsMeta: [classificatória 1](/pt/tournaments/harvest-bowl-qualifier-1) e [classificatória 2](/pt/tournaments/harvest-bowl-qualifier-2).

A partir de dezembro, a Koin organiza os seus torneios no próprio site, sem limite de jogadores: o torneio mensal de dezembro, depois o de janeiro, depois a próxima copa, em fevereiro. "Se 3.000 pessoas quiserem competir", disse Tim, a equipe vai tentar atender todo mundo.

## Mercado do Steam e Kickstarter {#kickstarter}

- **Mercado.** Segundo Tim, há 56 cartas negociáveis no jogo, e algumas foram vendidas por mais de US$ 1.000, dentro e fora do Steam.
- **Kickstarter.** É a última semana, e a campanha termina em 2 de dezembro. Tim anunciou três novidades para um vídeo de atualização do Kickstarter que sai em breve: um presente para cada apoiador e algo que vai deixar os apoiadores do nível de US$ 200 "muito, muito animados". Entre os níveis de recompensa, o Apprentice custa US$ 199.

Todos os níveis e datas estão no nosso [guia do Kickstarter](/pt/guides/origins-tcg-kickstarter).

## 2027 {#2027}

- **Cena competitiva.** Torneios semanais e mensais, copas e bowls, depois os Masters, uma vez por ano e os maiores eventos abertos, e por fim o Worlds, com só 32 vagas, grandes premiações, colecionáveis exclusivos e cartas únicas (one-of-one).
- **Lojas.** Mais de 100 lojas manifestaram interesse em participar do lançamento nas lojas. Vem aí um dia "Tell your LGS about Origins", para falar do jogo à sua loja de cartas local, e a Koin vai recrutar uma equipe em campo, os Origins Champions.
- **Mobile.** No Discord, Tim também cita o set completo e a abertura de pacotes.

Os números dados por Tim: 60.000 downloads. Em 24 de novembro, a Koin também anunciou no X que o jogo passou de 1.000 avaliações no Steam.

## O que ainda não sabemos {#o-que-nao-sabemos}

- As três novidades do Kickstarter, que a Koin vai dar em um vídeo à parte.
- Se a Season 2 ainda começa em 2 de dezembro: o vídeo adia a atualização 0.9, não a temporada.
- O horário da atualização de 8 de dezembro.

Fontes: o vídeo de Tim Jooste no canal oficial de Origins Trading Card Game no YouTube (24 de novembro de 2026, horário do Pacífico), a mensagem dele no Discord oficial e os posts da Koin no X de 19 e 24 de novembro.`,
    highlights: [
      { label: "Atualização 0.9 em 8 de dezembro", text: "Prestige e Collector Pass, adiada de 3 de dezembro", anchor: "atualizacao-0-9" },
      { label: "Recompensas da demo", text: "últimos dias para ganhá-las, até 2 de dezembro", anchor: "recompensas-demo" },
      { label: "Torneios sem limite", text: "1.529 inscritos na Harvest Bowl, a partir de dezembro no site da Koin", anchor: "torneios" },
      { label: "Kickstarter", text: "última semana, um presente para cada apoiador", anchor: "kickstarter" },
      { label: "2027", text: "Masters, Worlds, lojas, mobile", anchor: "2027" },
    ],
    faq: [
      {
        q: "Quando sai a atualização 0.9 de Origins TCG?",
        a: "Em 8 de dezembro de 2026. A Koin a adiou de 3 de dezembro para que todos os apoiadores do Kickstarter possam começar o Collector Pass no primeiro dia.",
      },
      {
        q: "O que tem na atualização 0.9 de Origins TCG?",
        a: "O sistema Prestige, com o Collector Pass e o Prestige Point Pass: colecionáveis toda semana para quem tem o Collector Pass e uma coleção limitada de 48 cartas Prestige, cápsulas, personagens 3D e emotes.",
      },
      {
        q: "Os próximos torneios de Origins TCG vão ter limite de jogadores?",
        a: "Não. A partir do torneio mensal de dezembro, a Koin organiza os torneios no próprio site, sem os limites da Harvest Bowl, que preencheu as suas 1.024 vagas em menos de um dia.",
      },
    ],
  },
  "balance-patch-1123-harvest-bowl": {
    title: "Patch de Origins TCG de 23 de novembro: Glinda e Sandman perdem 1 de Vida, Sorcerer's Apprentice custa 6",
    metaTitle: "Patch de Origins TCG de 23/11: Glinda e Sandman nerfados",
    description:
      "Patch de Origins TCG de 23 de novembro, antes da Harvest Bowl: Glinda 2/3, Sandman 1/2, Sorcerer's Apprentice a 6 de mana 4/4 e fim das Lendárias aleatórias.",
    summary:
      "Seis dias depois do patch anterior, em 23 de novembro a Koin Games lançou uma segunda atualização de balanceamento, baseada em enquetes da comunidade e pensada para a Harvest Bowl. Glinda e Sandman perdem 1 de Vida, Sorcerer's Apprentice passa a custar 6 e vira 4/4, e a geração aleatória de cartas não cria mais cartas Lendárias.",
    body: `## Quando chegou {#quando}

A Koin Games instalou o terceiro patch de balanceamento do Acesso Antecipado de Origins TCG na segunda-feira, 23 de novembro de 2026. Os servidores ficaram fora do ar por cerca de uma hora: o Discord oficial anunciou a parada às 17:56 UTC e a volta às 19:19 UTC (18:56 e 20:19 na Europa central), pedindo aos jogadores que reiniciassem o jogo. O post no Steam, "Balance Update... Update", saiu às 17:58 UTC.

Ele chega seis dias depois do [patch de 17 de novembro](/pt/news/balance-patch-1117-sherwood-forest) e cinco dias antes da [Harvest Bowl](/pt/events/harvest-bowl), o torneio de 28 e 29 de novembro. Na mesma noite, a Koin escreveu no X que não haverá mais mudanças antes da Harvest Bowl.

## Por que um segundo patch em uma semana {#por-que}

O patch de 17 de novembro não foi bem recebido. Em 19 de novembro, Tim Jooste, CEO da Koin Games, escreveu no Discord oficial que nesta semana a equipe tinha "pisado na bola", e prometeu enquetes, grupos de teste VIP, diários de desenvolvimento e mais comunicação nos dois sentidos.

Entre 19 e 20 de novembro, a Koin fez quatro enquetes no Discord oficial. Para Glinda (45%), Sorcerer's Apprentice (48%) e Sandman (45%), a resposta vencedora foi que a carta precisava com urgência de um ajuste de balanceamento antes do torneio. Sobre a geração aleatória de cartas, 59% votaram que ela nunca deveria criar cartas Lendárias.

Em 20 de novembro, apix, da equipe da Koin, anunciou as mudanças para segunda-feira, dia 23. A Koin diz que combinou o feedback com os dados das partidas e com os seus objetivos de design, e que testou as propostas com jogadores Grandmaster e criadores de conteúdo antes de lançá-las.

## Todas as mudanças {#mudancas}

Formato: mana · Poder/Vida.

| Carta | Antes | Depois | O que muda |
| --- | --- | --- | --- |
| Glinda | 4 · 2/4 | 4 · 2/3 | -1 de Vida |
| Sandman | 2 · 1/3 | 2 · 1/2 | -1 de Vida |
| Sorcerer's Apprentice | 5 · 3/4 | 6 · 4/4 | custa 1 a mais, +1 de Poder |

Além das três cartas, muda uma regra de jogo: a geração aleatória não cria mais cartas Lendárias. Nenhuma carta muda de texto.

## Glinda: 2/3 {#glinda}

Glinda, uma Rara de 4 de mana, dá +1 de Poder aos seus aliados toda vez que você joga um feitiço. Segundo a Koin, ela dava aos decks agressivos mais fôlego do que o previsto, porque sobrevivia a remoções como [Rain of Arrows](/pt/cards/rain-of-arrows), que causa 2 de dano a todos os inimigos. Com 3 de Vida, isso não acontece mais. A Koin diz que pensou em ir além, mas parou aqui por causa das outras mudanças, e que pode ajustar de novo se for preciso.

## Sandman: 1/2 {#sandman}

Sandman, uma Comum de 2 de mana, faz os seus feitiços custarem 1 a menos. Parece uma mudança pequena, mas segundo a Koin perder 1 de Vida aumenta muito o número de personagens de custo 2 que conseguem lidar com ele na primeira rodada. A Koin quer que ele continue sendo uma ferramenta útil para os decks de feitiços e para os arquétipos que planeja para o futuro.

## Sorcerer's Apprentice: 6 de mana, 4/4 {#sorcerers-apprentice}

Seis dias atrás, Sorcerer's Apprentice tinha passado de 2/3 para 3/4 a 5 de mana. A Koin o pensou como finalizador para decks mais lentos, de controle, mas arquétipos agressivos como Pigs o adotaram. Agora ele custa 6 e é 4/4: menos força no começo e no meio da partida para os decks agressivos, mais impacto como finalizador para os lentos. A habilidade não muda: toda vez que você joga um feitiço, ele invoca uma Broomstick 1/1 em um espaço aleatório.

## Fim das Lendárias aleatórias {#aleatorias}

As cartas que geram cartas aleatórias agora só criam cartas não Lendárias. Entre as cartas de hoje, Humpty é uma delas: Ao morrer, adiciona uma carta aleatória à sua mão. A Koin diz que os jogadores pediram essa mudança e que pode rever a restrição à medida que o conjunto de cartas crescer.

## O que muda no OriginsMeta {#originsmeta}

- O [banco de dados de cartas](/pt/cards), o [Deck builder](/pt/deck-builder) e o [MetaShifting](/pt/metashifting) já mostram os valores novos. Os textos das cartas continuam os lidos no jogo em 11 de novembro.
- Se você publicou um deck antes do patch, a página dele oferece "Atualizar para a versão EA · 23 nov.": você troca as cartas e mantém nome, guia e link.
- O [Analytics](/pt/analytics) continua mostrando os números do patch anterior até este ter as primeiras partidas registradas.
- A nossa [tier list](/pt/tier-list) vai ser relida quando este patch tiver partidas suficientes.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Exatamente quais cartas contam como geração aleatória: as notas do patch não as listam.
- Se Glinda vai mudar de novo depois da Harvest Bowl: a Koin diz que pode ajustar mais se for preciso.

Fontes: o anúncio de 20 de novembro e as enquetes de 19 e 20 de novembro no Discord oficial de Origins TCG, o post "Balance Update... Update" no Steam (23 de novembro de 2026, 17:58 UTC) e o post da Koin no X do mesmo dia.`,
    highlights: [
      { label: "Três cartas mudam", text: "Glinda 2/3, Sandman 1/2, Sorcerer's Apprentice 6 de mana 4/4", anchor: "mudancas" },
      { label: "Fim das Lendárias aleatórias", text: "a geração aleatória só cria cartas não Lendárias", anchor: "aleatorias" },
      { label: "Por que agora", text: "quatro enquetes da comunidade e a Harvest Bowl de 28 e 29 de novembro", anchor: "por-que" },
      { label: "Última mudança antes do torneio", text: "a Koin diz que nada mais muda antes da Harvest Bowl", anchor: "quando" },
      { label: "No OriginsMeta", text: "cartas e Deck builder já atualizados", anchor: "originsmeta" },
    ],
    faq: [
      {
        q: "O que muda no patch de Origins TCG de 23 de novembro?",
        a: "Glinda passa de 2/4 para 2/3 e Sandman de 1/3 para 1/2, enquanto Sorcerer's Apprentice passa de 5 de mana 3/4 para 6 de mana 4/4. A geração aleatória de cartas não cria mais cartas Lendárias.",
      },
      {
        q: "As cartas aleatórias ainda podem ser Lendárias em Origins TCG?",
        a: "Não. Desde o patch de 23 de novembro de 2026, as cartas que geram cartas aleatórias só criam cartas não Lendárias. A Koin pode rever a regra à medida que o conjunto de cartas crescer.",
      },
      {
        q: "Vai haver mais mudanças de balanceamento antes da Harvest Bowl?",
        a: "Não. Em 23 de novembro, a Koin escreveu no X que não haverá mais mudanças antes da Harvest Bowl, o torneio de 28 e 29 de novembro de 2026.",
      },
    ],
  },
  "origins-tcg-collecting-guide-season-2": {
    title: "Guia da Koin para colecionar em Origins TCG: Season 2 em 2 de dezembro, gradação, Prestige e Set 1",
    metaTitle: "Colecionar em Origins TCG: Season 2 e Prestige",
    description:
      "Guia da Koin para colecionar em Origins TCG: o que acaba com a Season 2 em 2 de dezembro, gradação instantânea, Collector Pass, Prestige e Set 1.",
    summary:
      "Em 20 de novembro, a Koin Games publicou o seu guia para colecionar em Origins TCG. A parte mais urgente: a Season 2 começa em 2 de dezembro e, com ela, as recompensas da demo, das missões e da ranqueada desaparecem para sempre. O guia também explica as cartas de coleção, a gradação instantânea de 1 a 10, o Collector Pass, o Prestige e as 218 cartas do Set 1, que sai em fevereiro.",
    body: `Em 20 de novembro de 2026, a Koin Games publicou "Your ultimate guide to collecting in Origins Trading Card Game", um longo artigo no X que reúne num só lugar o que já está no ar e o que vem aí para os colecionadores. Aqui estão os pontos principais, a começar pelas datas.

## O que acaba em 2 de dezembro {#season-2}

A Season 2 começa em 2 de dezembro de 2026. Nesse dia:

- as recompensas da demo e das missões são removidas;
- as recompensas da ranqueada não podem mais ser ganhas;
- os prêmios do ranking da ranqueada mudam, e [Van Helsing](/pt/cards/van-helsing) sai da rotação.

Se você quer as recompensas desta temporada, precisa ganhá-las antes disso. O Kickstarter termina no mesmo dia. Em 24 de novembro, a Koin escreveu no X que faltavam 7 dias para subir no ranking, com Hikkikomori na liderança.

**Atualização de 25 de novembro.** No [State of Origins](/pt/news/state-of-origins-november-2026), Tim Jooste adiou para 8 de dezembro a atualização 0.9, com Prestige e o Collector Pass. A data da Season 2 não mudou.

## Grátis para competir {#gratis}

Segundo a Koin, todo jogador ganha em poucas horas todas as cartas necessárias para competir: você joga algumas partidas, vence um chefe e o deck dele passa a ser seu, com os decks chegando numa ordem fixa. Gastar dinheiro nunca compra cartas mais fortes, e os pacotes são cosméticos e opcionais. O primeiro set, Myths and Legends, tem 218 cartas e sai em fevereiro.

## Cartas de coleção {#colecao}

Uma carta de coleção é o mesmo personagem que você ganha de graça, numa versão melhorada: cerca de 30% maior, saindo da moldura, com efeito de profundidade 3D, uma placa de nome maior e moldura preta. Na partida, ela funciona exatamente como a versão gratuita.

São oito níveis de raridade, até as cartas Storybook, cerca de 1 a cada 1.200 pacotes, cuja arte a Koin não vai mostrar até alguém tirar uma. Cerca de 70 das 218 cartas do Set 1 têm arte alternativa em seis níveis, e o set inclui cartas com erro, uma versão digital dos erros de impressão.

## Gradação instantânea {#gradacao}

Toda carta de coleção recebe a sua nota no momento em que você a tira, sem envio, taxa ou espera. A escala vai de 1 a 10, com PRISTINE no topo, e as notas 10 ganham um efeito especial. As notas baixas mostram falhas digitais em vez de vincos, e uma seed, como em Counter-Strike, define onde o padrão cai e qual é a sua cor. As cartas gradadas ficam em cases cosméticos, e fichários e uma sala de troféus estão a caminho.

## Cinco formas de colecionar {#formas}

- **Pacotes.** Cinco cartas de coleção cada; a arte alternativa só sai dos pacotes.
- **Collector Pass.** Uma compra única, um por conta e não negociável: em toda semana em que você atinge o XP mínimo, ganha uma escolha grátis entre um sorteio no set Prestige de 48 cartas, uma cápsula ou um emote. O guia o previa para o início de dezembro; ele chega em 8 de dezembro com a atualização 0.9. Todos os níveis do Kickstarter o incluem, a partir do Worthy, de US$ 24.
- **Prestige.** Ganho jogando: 48 cartas com o selo "early access" e acabamentos que nunca aparecem em pacotes (Monochromatic, Black and White, Cyberpunk e um quarto nível ainda em segredo). Quando o jogo passar para o Prestige 2, o Prestige 1 não poderá mais ser ganho. Você pode subir até 5 Prestige Passes ao mesmo tempo.
- **Torneios.** Cartas promo que só se ganham vencendo: o vencedor da Crimson Cup levou para casa um Dracula dourado único (one-of-one), e a Harvest Bowl também dá promos.
- **Kickstarter.** Por enquanto, a única forma de ter a edição Alpha.

As cápsulas, com emotes, avatares, versos de carta e uma skin de comandante, mudam com o tempo, e o que era exclusivo de uma cápsula sai junto com ela.

## Alpha e tiragens {#alpha}

A Alpha é a primeira impressão do Set 1 e só é vendida pelo Kickstarter: nunca vai voltar e inclui perto de 30 variantes que nunca serão produzidas no jogo. As recompensas são digitais, entregues pelo Steam, com entrega prevista para fevereiro de 2027. A tiragem de cada variante de arte é igual ao número de apoiadores daquele nível e dos níveis acima, e os níveis Legend, com 10 apoiadores cada, acrescentam uma promo de perfil assinada e numerada. Os próximos sets vão abrir com um período de pré-venda que define a tiragem deles.

## Mercado do Steam, trade-up e dados de população {#mercado}

As skins de cartas e os outros cosméticos são negociados no Mercado da Comunidade Steam, onde os jogadores definem os preços e valem as regras do Steam. Em 2027, um sistema de trade-up inspirado no de Counter-Strike vai transformar vários colecionáveis repetidos em uma carta rara. A Koin também planeja dados de população, para mostrar quantas cópias de cada carta gradada e de cada produto lacrado ainda existem.

## O que ainda não sabemos {#o-que-nao-sabemos}

- O nome do quarto nível Prestige. No vídeo de 25 de novembro, Tim apontou as artist proofs como as cartas mais cobiçadas.
- O preço do Collector Pass comprado sozinho.
- Como são as cartas Storybook.

O nosso [guia da economia de coleção](/pt/guides/collector-economy) explica o básico. Fonte: o artigo da Koin Games no X de 20 de novembro de 2026.`,
    highlights: [
      { label: "O que acaba em 2 de dezembro", text: "recompensas da demo, das missões e da ranqueada; Van Helsing sai da rotação", anchor: "season-2" },
      { label: "Grátis para competir", text: "todas as cartas competitivas em poucas horas, os pacotes são cosméticos", anchor: "gratis" },
      { label: "Cartas de coleção", text: "oito níveis de raridade até as Storybook, 1 a cada 1.200 pacotes", anchor: "colecao" },
      { label: "Gradação instantânea", text: "de 1 a 10, com PRISTINE no topo", anchor: "gradacao" },
      { label: "Collector Pass e Prestige", text: "48 cartas Prestige, nunca nos pacotes", anchor: "formas" },
      { label: "Alpha e o Kickstarter", text: "cerca de 30 variantes que nunca serão produzidas no jogo", anchor: "alpha" },
    ],
    faq: [
      {
        q: "O que acontece em Origins TCG em 2 de dezembro de 2026?",
        a: "Começa a Season 2: as recompensas da demo e das missões são removidas, as da ranqueada não podem mais ser ganhas, os prêmios do ranking mudam e Van Helsing sai da rotação. O Kickstarter termina no mesmo dia.",
      },
      {
        q: "Como funciona a gradação em Origins TCG?",
        a: "Toda carta de coleção recebe uma nota de 1 a 10 no momento em que você a tira, com PRISTINE no topo. As notas baixas mostram falhas digitais, e uma seed define o padrão, então cartas com a mesma nota podem ter aparência diferente.",
      },
      {
        q: "É preciso pagar para competir em Origins TCG?",
        a: "Não. Segundo a Koin, todas as cartas competitivas podem ser ganhas de graça em poucas horas, e os pacotes só contêm versões de coleção cosméticas, que funcionam exatamente como as cartas gratuitas.",
      },
    ],
  },
  "magicofhands-giveaway-kickstarter-bundles": {
    title: "Giveaway do MagicOfHands: 3 bundles do Kickstarter de Origins TCG para as melhores jogadas",
    metaTitle: "Giveaway de Origins TCG: ganhe um bundle do Kickstarter",
    description:
      "MagicOfHands vai dar 3 bundles do Kickstarter de Origins TCG aos melhores clipes de jogo. Como participar no X, os prêmios e o prazo: 2 de dezembro.",
    summary:
      "MagicOfHands, criador da comunidade de Origins TCG, vai dar no X três bundles do Kickstarter da Alpha Edition: um Aspirant de US$ 99 e dois Worthy de US$ 24. Ganham os três melhores clipes de jogo, e você tem até 2 de dezembro.",
    body: `MagicOfHands, criador da comunidade de Origins TCG, lançou no X um giveaway com **três bundles do Kickstarter da Alpha Edition** em jogo: um **Aspirant de US$ 99** e dois **Worthy de US$ 24**. Ganham os três melhores clipes de jogo, escolhidos por ele, e você tem até **2 de dezembro**.

<p class="news-cta"><a class="btn btn-primary" href="https://x.com/magicofhandss/status/2123377556858474857" target="_blank" rel="noopener">Participe no X →</a> <a class="btn btn-ghost" href="https://x.com/magicofhandss" target="_blank" rel="noopener">Siga @magicofhandss</a></p>

## Como participar, em três passos {#como-participar}

1. **Siga [@magicofhandss](https://x.com/magicofhandss) no X.**
2. **Comente no [post do giveaway](https://x.com/magicofhandss/status/2123377556858474857)** para entrar no giveaway.
3. **Vença o concurso**: envie seu melhor clipe de Origins TCG (como, logo abaixo).

Atenção: **só seguir não basta**. Ele mesmo diz isso nos slides: para ganhar, precisa do clipe.

## O concurso de clipes {#concurso}

- **Cite o post** (quote) e anexe seu melhor clipe de gameplay de Origins TCG.
- **Vale tudo**: combos malucos, leituras certeiras, compras de sorte.
- **Os três primeiros ganham**: MagicOfHands escolhe pessoalmente os três melhores clipes.

## Os prêmios {#premios}

| Posição | Prêmio |
| --- | --- |
| 1º | Aspirant Bundle (US$ 99) |
| 2º | Worthy Bundle (US$ 24) |
| 3º | Worthy Bundle (US$ 24) |

**Aspirant** (US$ 99): Alpha Supporter Title, Founder Collector Capsule (avatar, verso de carta, um emote Founder e um slab Founder), o Collector Pass permanente de Origins TCG, uma Alpha Booster Box lacrada com 24 pacotes, Big Bob Commander e o Big Bob Emote Pack com 3 emotes.

**Worthy** (US$ 24): Alpha Supporter Title, o Collector Pass permanente de Origins TCG e um Alpha Booster Bundle lacrado com 6 pacotes.

![Arte da Koin Games do nível Worthy, US$ 24: um Alpha Booster Bundle lacrado com 6 pacotes e o Collector Pass](/media/kickstarter/worthy.webp)

Todos os níveis da campanha estão no nosso artigo sobre os [oito níveis do Kickstarter](/pt/news/kickstarter-alpha-edition-reward-tiers).

## Prazo e entrega {#prazo}

- **Os clipes devem ser enviados até 2 de dezembro**, o mesmo dia em que a campanha do Kickstarter termina.
- **São prêmios de pré-lançamento**: os bundles ainda não estão no jogo.
- **Chegam no lançamento**, junto com as recompensas do Kickstarter.

## Você precisa de uma conta de apoiador do Kickstarter {#kickstarter}

- **Para resgatar o prêmio**, você precisa ser apoiador (backer) do Kickstarter.
- **US$ 1 basta** para ativar sua conta de apoiador.
- **Sem risco**: você só faz o pledge se ganhar.

Como a campanha funciona está no nosso [guia do Kickstarter](/pt/guides/origins-tcg-kickstarter). Dúvidas sobre o giveaway: MagicOfHands responde por DM no X.

<p class="news-cta"><a class="btn btn-primary" href="https://x.com/magicofhandss/status/2123377556858474857" target="_blank" rel="noopener">Participe no X →</a> <a class="btn btn-ghost" href="https://x.com/magicofhandss" target="_blank" rel="noopener">Siga @magicofhandss</a></p>`,
    highlights: [
      { label: "Prêmios", text: "um Aspirant Bundle de US$ 99 e dois Worthy Bundles de US$ 24", anchor: "premios" },
      { label: "Como participar", text: "siga @magicofhandss, comente o post, envie seu melhor clipe", anchor: "como-participar" },
      { label: "Concurso de clipes", text: "cite o post com seu clipe; MagicOfHands escolhe os 3 melhores", anchor: "concurso" },
      { label: "Prazo", text: "2 de dezembro; os bundles chegam no lançamento", anchor: "prazo" },
      { label: "Conta do Kickstarter", text: "para resgatar o prêmio é preciso ser apoiador, US$ 1 basta", anchor: "kickstarter" },
    ],
    faq: [
      {
        q: "Basta seguir o MagicOfHands no X para ganhar?",
        a: "Não. Seguir @magicofhandss e comentar o post coloca você no giveaway, mas os prêmios vão para os três melhores clipes de gameplay de Origins TCG, publicados citando o post dele até 2 de dezembro.",
      },
      {
        q: "Quando os vencedores recebem os bundles?",
        a: "No lançamento do jogo, junto com as recompensas do Kickstarter: os bundles são prêmios de pré-lançamento e ainda não estão no jogo.",
      },
      {
        q: "Preciso apoiar o Kickstarter para ganhar?",
        a: "Para resgatar o prêmio você precisa de uma conta de apoiador do Kickstarter, que se ativa com US$ 1. Segundo o MagicOfHands não há risco: você só faz o pledge se ganhar.",
      },
    ],
  },
  "attrix-showmatch-giveaway-winners": {
    title: "Attrix Showmatch: os 15 vencedores do sorteio do OriginsMeta",
    metaTitle: "Attrix Showmatch: os 15 vencedores do sorteio",
    description:
      "Sorteamos os 15 vencedores entre os participantes do Attrix Showmatch de ontem à noite: eles vão receber no jogo um pacote de cartas de Origins TCG.",
    summary:
      "Sorteamos os 15 vencedores entre os participantes do evento de ontem à noite, o Attrix Showmatch: eles vão receber no jogo um pacote de cartas de Origins. Parabéns!",
    body: `Sorteamos os 15 vencedores entre os participantes do evento de ontem à noite, o Attrix Showmatch: eles vão receber no jogo um pacote de cartas de Origins!

## Parabéns a {#vencedores}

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

Cada vencedor recebeu uma mensagem no site com o seu código, para resgatar na [página do evento](/pt/events/attrix-showmatch).`,
  },
  "balance-patch-1117-sherwood-forest": {
    title: "Patch de Origins TCG de 17 de novembro: Dr. Frank custa 5, Genie cai para 3/2 e Sherwood Forest vira raro",
    metaTitle: "Patch 17/11: Dr. Frank a 5, Sherwood raro",
    description:
      "Notas do patch de Origins TCG de 17 de novembro: Dr. Frank e Imhotep custam 1 a menos, Genie cai para 3/2, Morgan le Fay para 1/1 e Sherwood Forest vira raro.",
    summary:
      "Em 17 de novembro a Koin Games lançou o segundo patch de balanceamento do Acesso Antecipado de Origins TCG, com os servidores fora do ar por uma ou duas horas para instalá-lo. Nove cartas mudam só de custo ou de estatísticas: Dr. Frank, Imhotep e Zombie custam 1 a menos, Sorcerer's Apprentice e Kanga crescem, e Genie, Morgan le Fay, Asanbosam e Broomstick ficam mais fracas. O local Sherwood Forest passa de comum a raro, porque os seus Merry Men enchiam o cemitério.",
    highlights: [
      { label: "Nove cartas mudam", text: "cinco buffs e quatro nerfs, só custo e estatísticas", anchor: "mudancas" },
      { label: "Dr. Frank custa 5", text: "a Lendária do deck Relentless continua 2/2", anchor: "dr-frank" },
      { label: "Genie cai para 3/2", text: "duas semanas depois de ficar mais barato", anchor: "genie" },
      { label: "Imhotep e Zombie custam 1 a menos", anchor: "mais-baratas" },
      { label: "Sorcerer's Apprentice e Kanga crescem", text: "3/4 e 2/4", anchor: "maiores" },
      { label: "Morgan le Fay, Asanbosam e Broomstick ficam mais fracas", anchor: "mais-fracas" },
      { label: "Sherwood Forest vira raro", text: "menos Merry Men no cemitério", anchor: "sherwood" },
      { label: "No OriginsMeta", text: "cartas e Deck builder já atualizados", anchor: "originsmeta" },
    ],
    body: `## Quando chegou {#quando}

A Koin Games publicou as notas do patch de 17 de novembro de 2026 no Discord oficial e no Steam, onde o post saiu às 18:00 UTC (15:00 em Brasília), com os servidores fora do ar por uma ou duas horas para instalar a atualização. É o patch de balanceamento que a Koin tinha anunciado para 17 de novembro no [AMA do roadmap](/pt/news/origins-tcg-roadmap-ama-recap), o segundo do Acesso Antecipado depois do [patch de 4 de novembro](/pt/news/balance-patch-1104-cyber-queen). Como aquele, não tem número de versão.

## Todas as mudanças {#mudancas}

Formato: mana · Poder/Vida.

| Carta | Antes | Depois | O que muda |
| --- | --- | --- | --- |
| Dr. Frank | 6 · 2/2 | 5 · 2/2 | custa 1 a menos |
| Imhotep | 4 · 2/2 | 3 · 2/2 | custa 1 a menos |
| Zombie | 2 · 2/2 | 1 · 2/2 | custa 1 a menos |
| Sorcerer's Apprentice | 5 · 2/3 | 5 · 3/4 | +1 de Poder, +1 de Vida |
| Kanga | 3 · 2/3 | 3 · 2/4 | +1 de Vida |
| Genie | 5 · 4/4 | 5 · 3/2 | -1 de Poder, -2 de Vida |
| Morgan le Fay | 2 · 1/3 | 2 · 1/1 | -2 de Vida |
| Asanbosam | 3 · 5/5 | 3 · 5/4 | -1 de Vida |
| Broomstick | 1 · 1/1 | 2 · 1/1 | custa 1 a mais |

Cinco buffs e quatro nerfs, todos em personagens. Nenhuma carta muda de texto ou de habilidades: só custo e estatísticas. Zombie e Broomstick são cartas criadas, as que outras cartas colocam em jogo. A única outra mudança é a raridade de um local, Sherwood Forest, mais abaixo.

## Dr. Frank custa 5 {#dr-frank}

Dr. Frank, a Lendária do deck Relentless, no jogo desde 4 de novembro com [as suas oito cartas](/pt/news/dr-frank-boss-new-cards), passa de 6 para 5 de mana e continua 2/2. Antes do combate, ele invoca um personagem aleatório do seu cemitério em um espaço aleatório: por 5 de mana, pode entrar em campo uma rodada antes.

Na nossa [primeira tier list](/pt/news/origins-tcg-tier-list-legendaries-november-2026), de 9 de novembro, Dr. Frank estava no tier D, com win rate de 39,8% em 596 partidas registradas com o OriginsMeta Tracker no patch de 4 de novembro. É a primeira mudança dele desde que chegou.

## Genie cai para 3/2 {#genie}

Genie tinha passado de 6 para 5 de mana com o patch de 4 de novembro. Agora mantém esse custo, mas perde 1 de Poder e 2 de Vida: 3/2 em vez de 4/4. A habilidade não muda: Ao revelar, você descarta a sua mão e recebe 3 feitiços aleatórios.

## Imhotep e Zombie custam 1 a menos {#mais-baratas}

Imhotep passa de 4 para 3 de mana e continua 2/2: Ao morrer, causa 2 de dano a todos os inimigos do seu local. Zombie, a carta criada 2/2, agora custa 1. O custo conta quando [Necromancer](/pt/cards/necromancer) adiciona dois Zombies à sua mão, ou seja, quando a carta que ele descarta não é Maligna; já [Legion of the Dead](/pt/cards/legion-of-the-dead) os coloca direto no tabuleiro.

## Sorcerer's Apprentice e Kanga crescem {#maiores}

Sorcerer's Apprentice continua custando 5 e passa de 2/3 para 3/4: toda vez que você joga um feitiço, ele invoca uma Broomstick em um espaço aleatório. Kanga continua custando 3 e ganha 1 de Vida, agora 2/4: antes do combate, ela dá +1 de Poder e +1 de Vida aos aliados que se moveram nesta rodada.

## Morgan le Fay, Asanbosam e Broomstick ficam mais fracas {#mais-fracas}

Morgan le Fay, uma das oito cartas de Dr. Frank, continua custando 2, mas passa de 1/3 para 1/1. Ao revelar, você descarta a sua carta mais à direita e recebe um feitiço aleatório com o custo reduzido em 2. Asanbosam mantém custo e Poder e perde 1 de Vida, agora 5/4: Ao revelar, você descarta uma carta aleatória de custo par. Broomstick, a 1/1 que Sorcerer's Apprentice e [Animate Object](/pt/cards/animate-object) invocam, agora custa 2.

## Sherwood Forest vira raro {#sherwood}

A única mudança que não é numa carta: o local Sherwood Forest passa de comum a raro. É o local que invoca Merry Men, os personagens 1/1 do bando de Robin Hood, e segundo a Koin esses Merry Men estavam enchendo o cemitério. Para os decks que trazem de volta um personagem aleatório do cemitério, como o de Dr. Frank, um cemitério cheio de Merry Men significa mais chances de trazer de volta um 1/1. A Koin escreve que ouviu os jogadores e deixou a floresta mais rala.

No [AMA do roadmap](/pt/news/origins-tcg-roadmap-ama-recap#sherwood), a Koin tinha explicado o problema: hoje poucos locais são comuns, por isso Sherwood aparecia mais ou menos em uma a cada três partidas, e no lançamento haverá mais de 50 locais comuns. Como raro, ele deve aparecer menos vezes. O efeito dele e os outros locais estão na nossa [página dos locais](/pt/locations).

## O que muda no OriginsMeta {#originsmeta}

- O [banco de dados de cartas](/pt/cards), o [Deck builder](/pt/deck-builder) e o [MetaShifting](/pt/metashifting) já mostram os valores novos. Os textos das nove cartas continuam os lidos no jogo em 11 de novembro.
- Se você publicou um deck antes do patch, a página dele oferece "Atualizar para a versão EA · 17 nov.": você troca as cartas e mantém nome, guia e link.
- O [Analytics](/pt/analytics) continua mostrando os números do patch de 4 de novembro até este ter as primeiras partidas registradas.
- A nossa [tier list das Lendárias](/pt/tier-list) se baseia nas partidas do patch de 4 de novembro: vamos reler os números quando este patch tiver partidas suficientes, e explicar cada mudança em uma notícia.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Quanto menos um local raro aparece em relação a um comum.
- Se Sherwood Forest vai voltar a ser comum quando chegarem mais locais: no AMA, a Koin falou em raro por enquanto.
- A data do próximo patch de balanceamento: no AMA, a Koin falou em um a cada duas semanas, mais ou menos.

Fontes: as notas do patch de 17 de novembro no Discord oficial de Origins TCG e o post "Enough with the Merry Men!!!" no Steam, com a sua imagem (17 de novembro de 2026, 18:00 UTC).`,
    faq: [
      { q: "O que muda no patch de Origins TCG de 17 de novembro de 2026?", a: "Nove cartas mudam de custo ou de estatísticas: Dr. Frank, Imhotep e Zombie custam 1 a menos, Sorcerer's Apprentice e Kanga crescem, e Genie, Morgan le Fay, Asanbosam e Broomstick ficam mais fracas. O local Sherwood Forest passa de comum a raro. Nenhuma carta muda de texto." },
      { q: "Quanto custa Dr. Frank depois do patch de 17 de novembro?", a: "5 de mana em vez de 6, e ele continua 2/2. É a primeira mudança dele desde que entrou no jogo em 4 de novembro como Lendária do deck Relentless." },
      { q: "Por que Sherwood Forest virou raro?", a: "A Koin escreve que os Merry Men que ele invoca estavam enchendo o cemitério. No AMA do roadmap, explicou que hoje poucos locais são comuns, por isso Sherwood aparecia mais ou menos em uma a cada três partidas; como raro, deve aparecer menos vezes." },
      { q: "O patch de 17 de novembro muda o texto de alguma carta?", a: "Não. As nove mudanças são de custo, Poder ou Vida, e os textos das cartas continuam os lidos no jogo em 11 de novembro de 2026." },
    ],
  },
  "patch-notes-0-8-2": {
    title: "Patch 0.8.2 de Origins TCG: exploits fechados, menos desconexões e um começo mais justo no PvP",
    metaTitle: "Origins TCG, patch 0.8.2: jogo limpo e desconexões",
    description:
      "O patch 0.8.2 de Origins TCG, de 10 de novembro de 2026, fecha exploits da ranqueada, reduz as desconexões e melhora o matchmaking de quem está começando.",
    summary:
      "Em 10 de novembro de 2026, a Koin Games lançou o patch 0.8.2 de Origins TCG, a atualização contra trapaças e desconexões anunciada no AMA do roadmap. Ele fecha os exploits que alguns jogadores usavam para encurtar as partidas de jogadores honestos, permite voltar a uma partida depois de perder a conexão, melhora o matchmaking de quem está começando no PvP e corrige bugs como a conta zerada ao apagar todos os decks. Nenhuma mudança nas cartas: o patch de balanceamento é esperado para 17 de novembro.",
    highlights: [
      { label: "Jogo limpo", text: "fechados os exploits usados para encurtar partidas, um trapaceiro já foi pego", anchor: "jogo-limpo" },
      { label: "Menos desconexões", text: "servidores mais estáveis, e você pode voltar à partida depois de perder a conexão", anchor: "desconexoes" },
      { label: "Os novatos no PvP", text: "matchmaking das primeiras partidas PvP ajustado, \"é um começo\"", anchor: "pvp" },
      { label: "Apoiadores do Kickstarter", text: "a senha dos pacotes bônus de indicação está no Project Update #4", anchor: "kickstarter" },
      { label: "Correções", text: "apagar todos os decks não zera mais a conta, a ranqueada conta para as missões", anchor: "correcoes" },
      { label: "Dr. Frank", text: "a revelação da Lendária agora aparece inteira", anchor: "dr-frank" },
      { label: "Nenhuma mudança nas cartas", text: "o patch de balanceamento é esperado para 17 de novembro", anchor: "cartas" },
    ],
    body: `## A atualização anunciada no AMA {#atualizacao}

Na terça-feira, 10 de novembro de 2026, a Koin Games lançou a atualização 0.8.2 de Origins TCG. As notas do patch saíram no Discord oficial, junto com o aviso de que os servidores tinham voltado, e no Steam às 18:29 UTC com o título "0.8.2 Hotfix": "uma atualização menor para corrigir bugs, adicionar estabilidade e reforçar a integridade da ladder ranqueada". É a atualização contra desconexões e trapaças que a Koin tinha anunciado para 10 de novembro no [AMA do roadmap](/pt/news/origins-tcg-roadmap-ama-recap).

A arte do post no Steam a chama de "Taking out the trash" ("levando o lixo para fora") e indica as duas frentes em que a equipe trabalhou, desconexões e jogo limpo, com uma linha para os jogadores: "Obrigado pelos relatos. Continuem enviando."

## Jogo limpo: exploits fechados na ranqueada {#jogo-limpo}

A Koin escreveu esta parte como um pirata. Em resumo: a equipe fechou "alguns vazamentos feios" que certos jogadores usavam para encurtar as partidas de jogadores honestos e já pegou um deles ("pôs a ferros"). Os outros estão avisados: se continuarem, vão parar "no baú de Davy Jones". A arte acrescenta que o patch "fecha brechas e reforça a segurança para evitar exploits e ajudar a manter a ladder justa para todos".

Se você vir outras trapaças ou exploits na ranqueada, a Koin pede que você os denuncie no [Discord oficial](https://discord.gg/originstcg). O tom de pirata tem sua explicação: "Você sabia que o Dia Internacional de Falar como um Pirata é 19 de setembro, todo ano? Pois é, nós também não." Como funciona a ladder está no nosso [guia da ranqueada](/pt/guides/origins-tcg-ranked).

## Menos desconexões, e você pode voltar à partida {#desconexoes}

Sobre as desconexões, a arte diz: "Melhoramos o desempenho e a estabilidade dos servidores: você deve ver menos desconexões e ter uma experiência mais confiável." As notas acrescentam três correções:

- Se você perder a conexão no meio de uma partida, pode voltar, e o jogo continua de onde parou, desde que o jogo não seja fechado. Voltar a uma partida depois de reiniciar o jogo "ainda vai chegar no futuro".
- As partidas não congelam mais por alguns segundos depois do combate.
- A primeira inicialização está mais confiável: um download que falha ou trava agora tenta de novo sozinho em vez de ficar parado.

## Os novatos no PvP {#pvp}

"Mesmo dando TODAS as cartas para TODOS os jogadores de graça", escreve a Koin, ninguém gosta de enfrentar alguém que tem todas as cartas quando acabou de começar no PvP. Por isso a equipe ajustou o matchmaking das primeiras partidas PvP: "Ainda temos chão pela frente, mas é um começo." As notas não dizem como ele mudou. Se você está começando agora, o nosso [guia para jogar no Steam](/pt/guides/play-the-demo) explica o download e as primeiras partidas.

## Apoiadores do Kickstarter: onde está a senha {#kickstarter}

A senha dos pacotes bônus de indicação dos apoiadores está no Project Update #4 da campanha do Kickstarter, não em um e-mail, e só quem apoia o jogo vê essa atualização. A Koin verifica todos os apoiadores quando a campanha termina: quem não estiver mais apoiando o jogo nesse momento perde todas as recompensas, então a Koin pede para não inserir a senha se você não apoia o jogo no Kickstarter. Dúvidas vão para o Discord oficial. A campanha vai até 2 de dezembro de 2026, e o nosso [guia do Kickstarter](/pt/guides/origins-tcg-kickstarter) tem os níveis, as promos e as datas.

## As outras correções {#correcoes}

- Apagar todos os seus decks não zera mais a sua conta. Nas palavras da Koin: "Nossa, dá para acreditar que isso estava no jogo?"
- O progresso das missões nas partidas ranqueadas agora é aplicado corretamente.
- Os antigos versos de carta exclusivos de quem jogou a demo não aparecem mais em oponentes que não deveriam tê-los ("Foi mal, mas nem tanto!").

## A revelação de Dr. Frank aparece inteira {#dr-frank}

A revelação da Lendária Dr. Frank agora vai até o fim: até aqui o seu "grande momento" era cortado e, segundo a Koin, ele não gostou nada disso. Dr. Frank chegou ao jogo em 4 de novembro com o chefe Cyber Queen: o deck e as cartas dele estão no [nosso artigo](/pt/news/dr-frank-boss-new-cards).

## Nenhuma mudança nas cartas {#cartas}

As notas da 0.8.2 não citam mudanças de balanceamento, cartas novas nem textos novos: como a Koin disse no AMA, o balanceamento não coube nesta atualização. As estatísticas das cartas no OriginsMeta continuam as do [patch de 4 de novembro](/pt/news/balance-patch-1104-cyber-queen), então o [banco de dados de cartas](/pt/cards), o [Deck builder](/pt/deck-builder) e a [tier list](/pt/tier-list) estão em dia. O próximo patch de balanceamento é esperado para terça-feira, 17 de novembro.

## O que ainda não sabemos {#a-saber}

- Quais exploits eram usados e o que aconteceu com o jogador que foi pego.
- Como mudou o matchmaking das primeiras partidas PvP.
- Quando será possível voltar a uma partida depois de reiniciar o jogo.

Fontes: as "0.8.2 patch notes" no Discord oficial de Origins TCG e o post "0.8.2 Hotfix" no Steam, com a sua arte (10 de novembro de 2026, 18:29 UTC). As citações foram traduzidas por nós.`,
    faq: [
      {
        q: "O que muda o patch 0.8.2 de Origins TCG?",
        a: "É uma atualização de correções de 10 de novembro de 2026: fecha exploits usados na ranqueada, melhora a estabilidade dos servidores, permite voltar a uma partida depois de perder a conexão, ajusta o matchmaking de quem está começando no PvP e corrige vários bugs. Não muda nenhuma carta.",
      },
      {
        q: "O patch 0.8.2 mudou alguma carta?",
        a: "Não. As notas não citam mudanças de balanceamento, cartas novas nem textos novos; o próximo patch de balanceamento é esperado para 17 de novembro de 2026.",
      },
      {
        q: "Dá para voltar a uma partida depois de uma desconexão em Origins TCG?",
        a: "Sim, desde o patch 0.8.2, desde que o jogo continue aberto: a partida continua de onde parou. Voltar depois de reiniciar o jogo vai chegar mais tarde.",
      },
      {
        q: "Onde está a senha do Kickstarter para os pacotes bônus?",
        a: "No Project Update #4 da campanha do Kickstarter, que só os apoiadores veem, não em um e-mail. A Koin verifica os apoiadores quando a campanha termina, e quem não apoia mais o jogo perde todas as recompensas.",
      },
    ],
  },
  "origins-tcg-tier-list-legendaries-november-2026": {
    title: "A primeira tier list de Origins TCG do OriginsMeta: as Lendárias, novembro de 2026",
    metaTitle: "Tier list de Origins TCG: as Lendárias, novembro de 2026",
    description: "A primeira tier list de Origins TCG do OriginsMeta classifica as Lendárias de S a D pelo win rate do patch de 4 de novembro e pela Crimson Cup.",
    summary: "O OriginsMeta publicou a sua primeira tier list de Origins TCG: onze das doze Lendárias classificadas de S a D, com Three Not So Little Pigs, Dracula e Van Helsing no topo. Os tiers vêm do win rate do patch atual, contando os dois lados de cada partida registrada, e da Crimson Cup.",
    highlights: [
      { label: "Tier S", text: "Three Not So Little Pigs, Dracula e Van Helsing", anchor: "tiers" },
      { label: "Os números", text: "win rate do patch atual e ban rate na Crimson Cup, Lendária por Lendária", anchor: "numeros" },
      { label: "Como classificamos", text: "os dois lados de cada partida, tiers pelo intervalo de 95%, um degrau a mais pela Crimson Cup", anchor: "metodo" },
      { label: "O que ela não diz", text: "Lendárias, não listas; só partidas registradas", anchor: "limites" },
      { label: "Próxima atualização", text: "depois do patch de balanceamento de 17 de novembro", anchor: "proxima" },
    ],
    body: `O OriginsMeta publicou a sua primeira tier list: as doze Lendárias de Origins TCG no patch atual, o de 4 de novembro de 2026. Onze estão classificadas de S a D; a décima segunda, Wicked Stepmother, tem poucas partidas demais para um tier. Decks e cartas base vêm depois.

## A tier list {#tiers}

| Tier | Lendárias |
| --- | --- |
| S, define o meta | Three Not So Little Pigs, Dracula, Van Helsing |
| A, escolha competitiva de ponta | King Arthur, Legion of the Dead |
| B, sólida, depende do deck | Mulan |
| C, de nicho ou superada | Queen of Hearts, Robin Hood, Merlin |
| D, precisa de ajustes | Dr. Frank, Dorothy |

Sem classificação: Wicked Stepmother, 23 partidas. A tier list está na sua página, [tier list de Origins TCG](/pt/tier-list), e cada página de carta mostra o seu tier.

## Os números por trás dos tiers {#numeros}

| Lendária | Win rate | Partidas | Ban rate na Crimson Cup | Tier |
| --- | --- | --- | --- | --- |
| Three Not So Little Pigs | 56,7% | 1.488 | 34,3% | S |
| Dracula | 53,2% | 1.647 | 12,9% | S |
| Van Helsing | 50,5% | 505 | 50,5% | S (A, sobe com a Crimson Cup) |
| King Arthur | 51,0% | 439 | 18,2% | A |
| Legion of the Dead | 50,1% | 379 | 13,7% | A |
| Mulan | 47,5% | 202 | 17,5% | B |
| Queen of Hearts | 44,2% | 337 | 12,9% | C |
| Robin Hood | 41,5% | 390 | 14,8% | C |
| Merlin | 38,4% | 138 | 43,2% | C (D, sobe com a Crimson Cup) |
| Dr. Frank | 39,8% | 596 | ainda não estava no jogo | D |
| Dorothy | 38,0% | 150 | 23,5%, não conta | D |
| Wicked Stepmother | 21,7% | 23 | 11,4% | sem classificação |

O win rate é o do patch de 4 de novembro de 2026, lido em 9 de novembro de 2026 nas 3.147 partidas registradas com o OriginsMeta Tracker em que a Lendária adversária é conhecida; os mesmos números, atualizados, estão no [Analytics](/pt/analytics). As partidas são presenças: cada partida conta para as duas Lendárias. O ban rate vem dos números oficiais da Koin Games para as quatro qualificatórias da Crimson Cup que os têm (patch 0.7): os bans sobre as partidas em que a Lendária foi levada.

## Como classificamos {#metodo}

- **Primeiro a ladder.** Cada partida conta para os dois lados: a vitória de uma Lendária é a derrota da outra, então a média é 50% por construção e uma Lendária não parece mais forte só porque quem registra as partidas a usa.
- **Os tiers pelo intervalo.** S se uma Lendária fica acima de 50% mesmo no limite inferior do intervalo de confiança de 95%; A a partir de 50%, B de 45%, C de 40%, D abaixo. Com menos de 100 partidas, não é classificada.
- **Depois, a Crimson Cup.** Uma Lendária banida em pelo menos 30% das suas partidas do torneio e que chegou às finais sobe um tier, nunca acima de S: Van Helsing (banida em 50,5% das suas partidas, nos decks de três dos quatro finalistas) e Merlin (43,2%, um finalista). Three Not So Little Pigs cumpria a mesma regra, mas já era S. O torneio não conta para Dorothy, que mudou com o patch de 4 de novembro, nem para Dr. Frank, que ainda não estava no jogo.

## O que ela não diz {#limites}

- Ela classifica a Lendária, não uma lista: a mesma Lendária lidera decks muito diferentes. Para as listas, veja [os decks](/pt/decks), cada um com o seu win rate quando alguém o joga.
- As partidas são as registradas com o OriginsMeta Tracker, cujos usuários vencem mais que a média (54,8% das suas 4.004 partidas neste patch). Contar os dois lados corrige boa parte disso, não tudo.
- Todas as filas contam: ranqueadas e normais não são separadas.
- A Crimson Cup foi jogada no patch 0.7, antes do Acesso Antecipado: ela só pode subir uma Lendária, nunca descê-la.

## Quando ela muda {#proxima}

A Koin Games anunciou um patch de balanceamento para 17 de novembro de 2026 ([AMA Preview](/pt/news/origins-tcg-roadmap-ama-preview)). Depois desse patch, relemos os números, atualizamos a tier list e explicamos cada mudança num novo artigo. Enquanto isso, os números ao vivo estão no [Analytics](/pt/analytics), e os outros rankings são a [tier list da comunidade](/pt/tier-list/community), os [votos nas cartas](/pt/tier-list/votes) e as [cartas mais jogadas](/pt/tier-list/most-played).`,
  },
  "origins-tcg-roadmap-ama-recap": {
    title: "AMA do roadmap de Origins TCG, o resumo completo: Prestige, raridades, torneios e novas mecânicas",
    metaTitle: "AMA do roadmap de Origins TCG: o resumo completo",
    description:
      "O resumo completo do AMA de Origins TCG: Prestige e Collector Pass, raridades e preços, torneios, lojas, novas mecânicas e melhorias a caminho.",
    summary:
      "Duas horas de AMA no Discord oficial, com todo o roadmap do Acesso Antecipado: como funcionam o Collector Pass e o Prestige, as raridades e os preços dos pacotes, os torneios até o Mundial, o programa para lojas, novas mecânicas como a comida e as cartas viradas para baixo, e as melhorias a caminho.",
    highlights: [
      { label: "Como está o jogo", text: "até 9.800 jogadores por dia, Kickstarter perto de US$ 1 milhão", anchor: "estado" },
      { label: "O ritmo de seis semanas", text: "temporadas, chefes, patches, o set completo em fevereiro", anchor: "ritmo" },
      { label: "Collector Pass e Prestige", text: "a escolha semanal, os Prestige Points, as cápsulas e as 48 cartas", anchor: "prestige" },
      { label: "Pacotes, caixas e cases", text: "as chances de 1 em 12 a 1 em 1.200 e os preços", anchor: "pacotes" },
      { label: "Torneios", text: "eventos mensais, o Open e depois semanais até o Mundial", anchor: "torneios" },
      { label: "Lojas", text: "mais de 100 interessadas, check-in com QR e promos presenciais", anchor: "lojas" },
      { label: "Novas mecânicas", text: "comida, cartas viradas, First Reveal, barreiras com escudo", anchor: "mecanicas" },
      { label: "Sherwood Forest e fichas", text: "o local vira raro por enquanto, as fichas seguem no cemitério", anchor: "sherwood" },
      { label: "Melhorias", text: "Battle Energy, arrastar e soltar, registro de batalha, desfazer", anchor: "melhorias" },
      { label: "Ranqueada, bots e trapaças", text: "Elo nos bastidores, títulos em 2 de dezembro", anchor: "ranqueada" },
      { label: "Criadores e comunidade", text: "Origins Drops, co-streaming, indicações", anchor: "criadores" },
    ],
    body: `A Koin Games fez o "Super Secret Early Access Roadmap AMA" no Discord oficial em 6 de novembro, por cerca de duas horas. No palco estavam o fundador e CEO Tim Jooste, o Studio Head Mike "Mawr" Marr, o cofundador e Chief Product Officer Kevin e Alex para os torneios. Este é o resumo completo; para a versão curta, há o nosso [AMA Preview](/pt/news/origins-tcg-roadmap-ama-preview). Preços e chances são os ditos ao vivo, vários com um "acho que".

## Como está o jogo {#estado}

Tim abriu com os números. Origins está em desenvolvimento há quase cinco anos e a demo saiu há cerca de três meses, com uma comunidade de pouco mais de cem pessoas. Antes do Next Fest estava em cerca de 20.000 downloads. O Next Fest em si foi pior do que o esperado: segundo Tim, as ferramentas de IA levaram quase 4.000 jogos a mais para a edição de outubro.

O que mudou tudo foi a semana do torneio: cerca de 2.100 inscrições de quase 1.800 jogadores diferentes, pico de 610 jogadores simultâneos no sábado, 317 transmissões, pico de 5.500 espectadores e cerca de 1.000 em média naquele sábado. Três dos quatro primeiros eram italianos e o quarto veio do Chipre. O Acesso Antecipado agora fica entre cerca de 7.000 e 9.800 jogadores por dia.

Sobre o Kickstarter, perto de US$ 1 milhão, Tim disse que há um mês a equipe recusou um acordo de licenciamento e publicação com uma grande empresa, para seguir no caminho do jogo gratuito e da posse dos itens. A Koin tem hoje mais de 40 pessoas.

## O ritmo de seis semanas {#ritmo}

- **Terça, 10 de novembro:** uma atualização sobre desconexões e trapaças, sem balanceamento.
- **Terça, 17 de novembro:** patch de balanceamento.
- **2 de dezembro:** termina a temporada e chega a primeira grande atualização, com os sistemas de coleção, locais novos e títulos.
- **Fevereiro:** o set completo Myths and Legends, cerca de 218 cartas, com todas as recompensas do Kickstarter.

Uma temporada dura seis semanas, com um chefe no início e outro na terceira semana, como foi Dr. Frank. Cada chefe traz um deck novo, com cerca de dez cartas novas. Depois de dezembro há uma temporada até meados de janeiro e outra de meados de janeiro a fevereiro. As atualizações de balanceamento chegam mais ou menos a cada duas semanas, com hotfixes quando necessário. Mawr dividiu o trabalho em uma equipe de jogo para cartas e locais, uma equipe para os grandes recursos e um fluxo constante de melhorias no meio.

Também em desenvolvimento estão o mobile, que segundo Mawr começa agora, e o modo draft, em paralelo porque usa desenvolvedores diferentes. Nenhum dos dois tem data. O servidor de playtest reabre em dezembro para apoiadores com rank alto, com todas as cartas. Em segundo plano, a Koin trabalha nos slabs e em tabuleiros que poderão ser possuídos.

## Collector Pass, Prestige e cápsulas {#prestige}

O **Collector Pass** é um upgrade da conta, de compra única e vitalício. Quem apoiou o Kickstarter em qualquer nível recebe em 2 de dezembro; depois ele estará à venda na Steam, por US$ 15 ou 20 segundo Tim. Há um por conta e ele não é trocável. Não é necessário para usar o mercado, entrar em torneios nem, durante o Acesso Antecipado, competir na classificação.

Com o passe, em cada semana em que você alcança um mínimo de XP, abre um baú e **escolhe uma coisa entre três**, como em Counter-Strike: uma rolagem nas 48 cartas Prestige, uma cápsula ou um terceiro item, como um emote.

O **Prestige Pass**, que a Koin pode renomear porque dois passes confundem (talvez "Prestige Point Card"), é um consumível: cerca de US$ 5 cada, até cinco por vez, ou seja, cerca de US$ 25 por semana no máximo. Ele enche jogando e dá Prestige Points para gastar na loja Prestige: rolagens extras, cápsulas, emotes e pacotes avulsos. Um passe dá 20 pontos, cinco dão 100. Tim lembrou que isso pode mudar.

As **cartas Prestige** usam a arte base com tratamentos especiais, em quatro níveis:

1. Monocromático, umas vinte cartas
2. Preto e branco, cerca de doze
3. Cyberpunk, de três a cinco
4. Artist proof, uma ou duas

Esses tratamentos nunca estão nos pacotes. O primeiro grupo tem um selo Early Access e sai antes de fevereiro, para sempre. Uma carta cyberpunk como Van Helsing seria uma rolagem de cerca de 1%, pela estimativa de Tim. Os grupos rodam a cada poucos meses, assim como as **cápsulas**: primeiro Death, com o avatar de Death, e Goldilocks. Uma cápsula pode ser aberta ou guardada lacrada e vendida no mercado da Steam. No ano novo chega um **sistema de trade-up**: cartas suficientes de nível 1 dão uma rolagem de nível 2, e cartas suficientes de nível 2, uma de nível 3.

Mawr também mostrou uma versão provisória no editor do Unity, com arte provisória, e os **honor crests**, parecidos com as service medals de Counter-Strike, que levam muito tempo.

## Pacotes, caixas e cases {#pacotes}

Um pacote tem cinco cartas: três cartas base melhoradas e dois hits no fim. As cartas base dos pacotes mantêm a arte gratuita, mas com moldura preta, personagem saindo da moldura, paralaxe 3D, placa de nome maior e personagem cerca de 30% maior. Elas vêm graduadas e trocáveis. Os estojos de graduação podem ser trocados. A edição Alpha só existe no Kickstarter; a edição padrão, sem a marca Alpha, chega às lojas em fevereiro.

| Raridade | Chance |
| --- | --- |
| Alt art | 1 a cada 11 ou 12 pacotes |
| Alt art plus | 1 a cada 28 |
| Alt art spell | 1 a cada 50 |
| Secret alt | 1 a cada 150 |
| Special alt (cinco personagens em estilo anime) | 1 a cada 450 |
| Storybook | 1 a cada 1.200 |

As alternate arts só vêm dos pacotes: cerca de 70 no primeiro set. As Storybook ficam ocultas até serem abertas em fevereiro. No varejo, um pacote custa US$ 4, uma caixa de 24 pacotes US$ 96 e um case de seis caixas, 144 pacotes, US$ 576.

**Caixas e cases nunca serão vendidos no jogo.** Eles são reservados em pré-venda, em lojas e diretamente com a Koin, em uma janela de três semanas antes de cada set. Essa janela define a tiragem: a Koin a dobra, e dos pacotes avulsos restantes cerca de 45% vão para o jogo, para comprar com Prestige Points, enquanto o resto serve para sorteios e criadores. O que sobra no jogo no fim da temporada é queimado. A Koin promete ainda dados de população no jogo para cartas, pacotes e cases lacrados.

## Torneios {#torneios}

Durante o Acesso Antecipado haverá **um torneio por mês**, a partir de novembro, no formato Conquest e com cerca de 400 vagas. Os prêmios são cartas promo que não voltarão, e se classificar bem dá vaga automática no **Myths and Legends Open** do fim do Acesso Antecipado, que Alex descreveu como uma Copa Crimson 2.0. Os detalhes do primeiro saem na semana que vem.

Depois do Acesso Antecipado o plano segue os jogos físicos: semanais, mensais, trimestrais e Mundial, com um evento aberto na mesma semana. Os grandes eventos terão prêmios "best of", ligados ao deck jogado, para estimular a variedade. Um AMA dedicado aos torneios virá mais perto do lançamento.

Kevin explicou que o jogo tem dois grupos de locais, um para a ranqueada e outro para as competições. A lista de competição será publicada antes, sem os locais que distorcem as partidas. O co-streaming dos torneios também está a caminho.

## Lojas {#lojas}

Mais de 100 lojas responderam nas últimas duas semanas, um número que Tim esperava alcançar só no lançamento. As lojas podem receber torneios, onde você faz check-in com um QR no celular quando o mobile estiver pronto, joga uma chave e ganha promos que não existem no jogo. Elas também podem vender as pré-vendas de caixas e cases ficando com uma parte da receita, e uma loja pode fazer só isso. Cada loja escolhe a frequência dos eventos. Tim citou a Duke City Games, no Novo México, com sete unidades, e uma loja de Grand Rapids com 1.200 lugares. Está previsto um "Tell Your LGS About Origins Day".

## Novas mecânicas {#mecanicas}

Kevin adiantou o que chega nos próximos meses:

- **Comida:** uma ficha em um espaço que dá +2/+2 ao personagem que a toca. Mais adiante vira **itens** para colocar a partir da mão. Winnie the Pooh começa com uma comida no tabuleiro e dobra todo bônus que recebe.
- **Cartas viradas para baixo:** Wizard of Oz começa com Behind the Curtain na mão, que vira um personagem para baixo. Feitiços de dano não podem mirá-lo, e ele desvira depois de todas as revelações, ativando de novo seu efeito de revelação.
- **Cartas que não começaram no deck:** um tema novo, com Geppetto. Essas cartas custam 2 a menos.
- **First Reveal (set 2):** uma carta que se revela primeiro, seja qual for a ordem do turno. Serve de resposta a feitiços como Obliterate.
- **Barreiras com escudo:** chegam mais adiante, reveladas por acidente.

## Sherwood Forest, fichas e atributos {#sherwood}

Os Merry Men de Sherwood Forest entopem os decks de cemitério. Os locais são menos da metade dos finais e poucos são comuns, então Sherwood aparece cerca de uma vez a cada três partidas; no lançamento haverá mais de 50 locais comuns. A próxima atualização de balanceamento provavelmente o deixará raro por enquanto. As fichas continuam indo para o cemitério: a Koin prefere não ensinar uma regra à parte.

Sobre os bônus persistentes, as mudanças de atributos ficam na carta mesmo no cemitério, na mão ou no deck, porque há arquétipos que as usam. Habilidades como escudo e double strike são apagadas. Se os atributos virarem um problema nos decks de Dr. Frank, a Koin corrigiria cartas específicas, não a regra.

## Melhorias {#melhorias}

Chegam com a próxima grande build:

- **Battle Energy:** uma fase de combate refeita. Os espaços de um local se resolvem juntos, então é bem mais rápida, com efeitos extras.
- **Arrastar e soltar** no deck builder.
- O **histórico de partidas** mostra a Lendária do oponente.
- Digite **new** na busca da coleção para ver suas cartas novas.
- O botão **Desfazer** vai para perto de Ready.
- **Registro de batalha:** turno a turno, com cartas jogadas e destruídas. A aba de destruídas funciona como visualizador provisório do cemitério até chegar o de verdade, o maior item da lista de Kevin.

## Ranqueada, bots e trapaças {#ranqueada}

O Elo já funciona nos bastidores no matchmaking. Um sistema +10/-15 na classificação Grandmaster está em discussão, mas não foi decidido, e não se esperam grandes mudanças em dezembro. O pity bot não está mais no Grandmaster e o bot novo vence o antigo cerca de 70% das vezes. No futuro a classificação Grandmaster pode exigir o acesso vitalício de US$ 15, contra bots, mas não durante o Acesso Antecipado. A Koin é contra o rank camping e diz ter uma solução a caminho; contra trapaceiros também usa shadow bans. Os títulos chegam em 2 de dezembro, as conquistas mais adiante. O modo espectador existe em versão para desenvolvedores, e o acesso a API e logs está previsto depois do visualizador do cemitério: "quando, não se".

## Criadores e comunidade {#criadores}

Na semana que vem há um AMA para criadores sobre os **Origins Drops**, a versão da Koin dos Twitch Drops, com os Twitch Drops oficiais mais adiante. Os detalhes estão no Discord dos criadores. Tim contou 173 pessoas que fizeram vídeos ou transmissões sobre o jogo. O programa de indicações atual, em que os dois jogadores desbloqueiam um pacote Myths and Legends, termina em poucas semanas e depois muda.

## O que ainda não sabemos {#nao-sabemos}

- A data exata e as regras do torneio de novembro.
- O preço final do Collector Pass e o nome final do Prestige Pass.
- As datas do mobile, do draft e do visualizador do cemitério.
- Qual mudança Sherwood Forest recebe em 17 de novembro: "provavelmente" raro, por enquanto.`,
  },
  "origins-tcg-roadmap-ama-preview": {
    title: "AMA Preview: os sistemas de coleção de Origins TCG chegam em 2 de dezembro, o set completo em fevereiro",
    metaTitle: "AMA Preview de Origins TCG: 2 de dezembro e set de fevereiro",
    description:
      "AMA Preview de Origins TCG: Prestige e cápsulas em 2 de dezembro, o set completo em fevereiro, torneios mensais e o que muda em 10 e 17 de novembro.",
    summary:
      "A Koin Games apresentou o roadmap do Acesso Antecipado em um AMA no Discord: atualização dos servidores em 10 de novembro, patch de balanceamento no dia 17, sistemas de coleção em 2 de dezembro e set completo em fevereiro. Esta é a prévia com as maiores novidades; o resumo completo já saiu.",
    highlights: [
      { label: "O calendário", text: "10 e 17 de novembro, 2 de dezembro, o set completo em fevereiro", anchor: "calendario" },
      { label: "2 de dezembro", text: "Collector Pass, drops semanais, Prestige e cápsulas", anchor: "2-dezembro" },
      { label: "Pacotes e raridades", text: "alternate arts só nos pacotes, Storybook 1 a cada 1.200", anchor: "pacotes" },
      { label: "Torneios", text: "eventos mensais de Conquest e depois o Myths and Legends Open", anchor: "torneios" },
      { label: "Lojas", text: "mais de 100 demonstraram interesse", anchor: "lojas" },
      { label: "Mobile e draft", text: "em desenvolvimento, sem data", anchor: "depois" },
      { label: "Os números", text: "de 7.000 a 9.800 jogadores por dia", anchor: "numeros" },
    ],
    body: `**Atualização de 7 de novembro:** o [resumo completo](/pt/news/origins-tcg-roadmap-ama-recap) já saiu.

**Isto é uma prévia.** A Koin Games fez o AMA sobre o roadmap do Acesso Antecipado no Discord oficial na noite de 6 de novembro, por cerca de duas horas, com o fundador e CEO Tim Jooste e o Studio Head Mawr. Aqui estão os pontos maiores; o resumo completo, com as novidades de jogo e as perguntas e respostas, já saiu.

## O calendário {#calendario}

- **Terça, 10 de novembro:** uma atualização contra desconexões e trapaças. Sem mudanças de balanceamento: não couberam.
- **Terça, 17 de novembro:** patch de balanceamento, com uma mudança esperada em Sherwood Forest.
- **2 de dezembro:** termina a temporada ranqueada atual e chega a grande atualização, com os sistemas de coleção e locais novos. É antes da "semana de 7 de dezembro" indicada em outubro.
- **Fevereiro:** o set completo, com todas as recompensas do Kickstarter. Mawr falou em cerca de 218 cartas ("não me cobrem por isso"), mais Big Bob.

A partir de agora a Koin trabalha em blocos de seis semanas: uma temporada ranqueada dura seis semanas, com um chefe no início e outro na metade, como Dr. Frank. Os patches de balanceamento chegam mais ou menos a cada duas semanas. Depois de dezembro há uma temporada até meados de janeiro e outra de meados de janeiro a fevereiro.

## 2 de dezembro: os sistemas de coleção {#2-dezembro}

Quem apoiou o Kickstarter recebe o Collector Pass em 2 de dezembro; depois ele estará à venda na Steam por um preço mais alto. Com o passe vem um **drop semanal**, como em Counter-Strike: você escolhe um item de coleção entre três.

O **Prestige Pass** rende Prestige Points, para gastar na loja Prestige em pacotes e **cápsulas**, como as de Death e Goldilocks, que podem ser abertas ou guardadas lacradas e trocadas. Também dá para rolar em um grupo de 48 cartas Prestige em quatro níveis, do mais comum: monocromático, preto e branco, cyberpunk e artist proof. Os artist proofs nunca estão nos pacotes. As cartas Prestige rodam: quando um grupo termina, essas cartas não voltam.

Até 2 de dezembro ainda dá para ganhar as recompensas da demo, que depois dessa data se tornam trocáveis. Durante o Acesso Antecipado o Collector Pass não é necessário para competir na classificação. Mais adiante a Koin pode colocar a classificação Grandmaster atrás do acesso vitalício de US$ 15, contra bots, mas não durante o Acesso Antecipado.

## Pacotes e raridades {#pacotes}

Os pacotes têm dez níveis de raridade e **as alternate arts só existem ali**, nunca no sistema Prestige: cerca de 70 no primeiro set. A carta mais rara é a **Storybook**, 1 a cada 1.200 pacotes. Os pacotes Alpha só se conseguem pelo Kickstarter. No ano novo chega um sistema de trade-up para as cartas repetidas, como o de Counter-Strike.

## Torneios {#torneios}

O Acesso Antecipado terá torneios mensais no formato Conquest, com cerca de 400 vagas cada, e cartas promo como prêmio. Os melhores se classificam para o **Myths and Legends Open**, no fim do Acesso Antecipado. Os detalhes do torneio de novembro saem na semana que vem.

## Lojas {#lojas}

Mais de 100 lojas pelo mundo demonstraram interesse nas últimas duas semanas. O programa tem duas partes: receber torneios presenciais, com promos exclusivas, e oferecer as pré-vendas dos sets. Caixas de boosters e cases nunca serão vendidas no jogo: são só em pré-venda.

## Mobile, draft e o resto {#depois}

O trabalho no mobile começa agora e o modo draft anda em paralelo, com desenvolvedores diferentes. Nenhum dos dois tem data. O servidor de playtest reabre em dezembro para apoiadores com rank alto, com todas as cartas. O Elo já funciona nos bastidores no matchmaking; um sistema +10/-15 na classificação Grandmaster está em discussão, mas não foi decidido. O pity bot não está mais no Grandmaster.

## Os números {#numeros}

Tim Jooste deu os números da semana da Crimson Cup: cerca de 2.100 inscrições de quase 1.800 jogadores diferentes, pico de 610 jogadores simultâneos, 317 transmissões e pico de 5.500 espectadores. Três dos quatro primeiros eram italianos. Desde a abertura do Acesso Antecipado o jogo tem entre cerca de 7.000 e 9.800 jogadores por dia.`,
  },
  "coachcrono-crimson-cup-interview": {
    title: "Uma conversa com CoachCrono, campeão da Crimson Cup: a lineup vencedora e o futuro de Origins TCG",
    metaTitle: "Entrevista: CoachCrono, campeão Crimson Cup de Origins TCG",
    description:
      "CoachCrono, campeão da Crimson Cup de Origins TCG, fala da lineup com Pigs, Van Helsing e Legion of the Dead, de Obliterate e do futuro do jogo.",
    summary:
      "CoachCrono venceu a Crimson Cup, o primeiro grande torneio de Origins TCG: ele se recuperou pela chave dos perdedores e derrotou SouL numa grande final toda italiana. Nesta conversa ele conta a lineup com Pigs, Van Helsing e Legion of the Dead, por que não mexeria em Obliterate e para onde acha que o jogo está indo. As três listas dele viraram um deck de torneio, com os códigos do jogo para copiar.",
    body: `CoachCrono é o **campeão da Crimson Cup**, o maior torneio de Origins TCG até agora: ele se recuperou pela chave dos perdedores, fechou o dia das finais com 9-3 e derrotou SouL na grande final, levando para casa a carta promo Dracula 1/1 ([aqui está a campanha dele](/pt/news/crimson-cup-coachcrono-wins)). Ele é streamer e, no OriginsMeta, tem a função Creator: os canais e os decks dele estão no [seu perfil](/pt/u/coachcrono).

Nós nos falamos com frequência, ultimamente quase só sobre Origins, e, mais do que uma entrevista, esta é uma conversa entre amigos, um pequeno podcast gravado poucos dias depois da abertura do [Kickstarter da Alpha Edition](/pt/kickstarter). As perguntas são de Luigi "[Davdas](/pt/authors/davdas)" Ragoni.

As três listas com que ele venceu, as que a Koin Games publicou no dia das finais, viraram um [deck de torneio](/pt/decks/tournament/coachcrono-crimson-cup-lineup): **você as encontra mais abaixo, com os códigos do jogo para copiar**.

## O primeiro torneio de Origins {#primeiro-torneio}

**Davdas:** Olá, Coach, que prazer ter você aqui comigo. Tenho que dizer a verdade: nós nos falamos muito, sobre muitas coisas, mas ultimamente sempre sobre Origins, e isso é um prazer a mais. É uma loucura receber você no que, sejamos sinceros, não vai ser bem uma entrevista, e sim uma conversa particular, uma espécie de pequeno podcast entre amigos. A primeira coisa que eu queria perguntar é: o que significa para você, hoje, participar de um torneio, do primeiro torneio de Origins?

**CoachCrono:** Bom, é uma pergunta interessante, porque a primeira coisa que eu disse assim que o torneio começou foi: "Relaxem, pessoal, a gente faz 0-2 e vai castar o torneio." Eu sabia que estava jogando um torneio por diversão: nem tinha colocado delay na live e fiz de tudo para que parecesse um show, e não um torneio competitivo, da minha parte, claro. Depois ele acabou virando competitivo.

Começou muito por diversão, mais como streamer, obviamente, do que como jogador profissional. Mas, no meio do caminho, as coisas mudaram. Quanto mais as partidas avançavam, quanto mais rodadas eu vencia em sequência, **mais voltava a vontade de jogar para valer que eu tinha quando era garoto**, uma vontade que tinha adormecido um pouco desde a época de Marvel Snap e The Bazaar, que infelizmente nunca foram tão competitivos assim, e The Bazaar nem um pouco.

## O que é Origins para o Coach {#origins}

**Davdas:** Origins é um jogo com bases e raízes conhecidas, porque bebe de vários outros títulos e nos lembra muitos jogos que já jogamos, mas tem uma alma nova, e isso faz a gente sorrir um pouco, porque é uma alma extremamente competitiva e envolvente também do ponto de vista artístico, com esse conceito das cartas. Então: o que é Origins, hoje, para o Coach?

**CoachCrono:** Para mim, neste momento, Origins é um lugar onde eu posso relaxar com a minha comunidade, é **a minha principal fonte de streaming** e é o jogo que eu sinto que mais combina comigo e também com a minha comunidade, porque, como streamer, obviamente também penso neles, não só em mim. E acho que é muito divertido: **eu acordo de manhã sabendo que vou jogar umas partidas de Origins** e me divertir.

## A lineup: Pigs, Van Helsing e Legion of the Dead {#lineup}

> "A pior lista é, sem sombra de dúvida, Legion of the Dead. Eu nunca gostei dela, mas dos três foi o deck que teve o melhor desempenho."

**Davdas:** Então vamos entrar no torneio que você venceu. Você fez escolhas, testou muito, nós acompanhamos você nos seus canais: você tentou até ideias absurdas, encaixou as lineups de um jeito e depois de outro, às vezes com resultados desastrosos, outras vezes incríveis. E no fim? O que você escolheu, e por quê? Você está totalmente satisfeito?

**CoachCrono:** As escolhas que fizemos se baseiam nas minhas ideias, mas também nas de muitas outras pessoas que me ajudaram nos testes. Como era o primeiro torneio, era meio imprevisível o que os outros iam fazer, então escolhi levar simplesmente **a lineup mais forte e mais consistente possível**. Também avaliamos outros caminhos, muito mais arriscados, como as lineups que counteram as lineups mais fortes, mas no fim, como era o primeiro torneio, escolhi o caminho mais simples.

**Davdas:** Você conta para a gente as listas que levou? O que você mudou, do que gostou? E talvez também a melhor e a pior das três: olhando para trás, você teria mudado alguma coisa?

**CoachCrono:** A pior lista é, sem sombra de dúvida, Legion of the Dead. Eu nunca quis jogar com ela e nunca gostei dela, mas no fim ela era forte de verdade no meta e teve um desempenho muito, muito bom: **dos três, foi o deck que mais rendeu**.

[![Legion of the Dead, a lista de que o Coach nunca gostou e que no torneio rendeu mais que as outras](/cards/cover/legion-of-the-dead.webp)](/pt/cards/legion-of-the-dead)

Acho que a chave para ler as lineups, no fim, era muito simples: counterar Van Helsing, que está dominando o meta. Só que eu fiz uma escolha diferente, buscando counterar **Three Not So Little Pigs**: para mim os Pigs eram mais chatos que Van Helsing e, no fim, tenho que dizer, deu certo.

O Coach não era o único a temê-los: nas finais **Three Not So Little Pigs estava nas quatro lineups**, Van Helsing em três. As doze listas dos finalistas estão na nossa [página da Crimson Cup](/pt/analytics/crimson-cup#finals).

## As três listas do Coach {#listas}

Estas são as listas jogadas em 25 de outubro. O [patch de 4 de novembro](/pt/news/balance-patch-1104-cyber-queen) depois mudou quatro das cartas delas: Obliterate e Baby Bear custam 1 a mais, Guy of Gisborne tem 1 de Poder a menos e Searing Light custa 1 a menos.

{{decklists}}

## A final contra SouL {#final}

> "Eu nunca pensei que fosse vencer um único matchup com Van Helsing, e, no entanto, na primeira partida aquele Van Helsing passou."

**Davdas:** Na final você enfrentou outro italiano, SouL, que aqui no OriginsMeta nos contou [a experiência dele](/pt/news/soul-crimson-cup-interview): ele falou muito bem das partidas de vocês, de partidas totalmente relaxadas, porque quando você joga com um amigo que conhece, mesmo que o prêmio seja importante, você também respeita a alma do outro. Vocês até trocaram algumas gentilezas durante o confronto, mas ainda assim era uma final. Como foi do ponto de vista do Coach?

**CoachCrono:** Do meu ponto de vista a final foi terrível, porque eu cheguei nela sabendo que a gente já tinha se enfrentado nos playoffs no dia anterior: ele tinha me vencido por um 2-0 seco, eu praticamente não joguei, **ele me mandou para o lower bracket sem chance de resposta**. Então eu sabia que tinha a pior lineup contra ele: ele levou uma lineup muito, muito inteligente e eu estava claramente em desvantagem.

Mas na final eu pude aproveitar a ajuda dos locais para **roubar a primeira partida, o matchup com Van Helsing**, e vencê-la justamente com o deck que ele queria derrotar a qualquer custo. Depois disso, tudo ficou um pouco mais fácil. Eu nunca pensei que fosse vencer um único matchup com Van Helsing, e, no entanto, na primeira partida aquele Van Helsing passou.

[![Van Helsing, o deck com que o Coach roubou a primeira partida da final](/cards/cover/van-helsing.webp)](/pt/cards/van-helsing)

O 2-0 está na [chave dos playoffs](/pt/analytics/crimson-cup/playoffs): dali o Coach caiu para a chave dos perdedores e subiu de novo até a grande final. A final vista por SouL está na [entrevista dele](/pt/news/soul-crimson-cup-interview#final): depois daquela primeira partida a série chegou ao 2-2 e foi decidida na última partida.

## O Dracula 1/1 {#dracula}

**Davdas:** Você ganhou um Dracula especial, uma carta que neste momento não é muito jogada no meta, mas que tem uma história incrível: é a primeira 1 de 1 deste jogo, com uma versão totalmente dourada. Ganhá-la deve ser algo especial, e imagino que para você também seja. O que você sentiu, como jogador competitivo já veterano, ao ganhar mais do que um objeto, mais do que uma carta, mais do que um valor: o símbolo de um jogo novo, antes mesmo do seu lançamento de verdade?

**CoachCrono:** Com certeza foi uma grande honra e muito divertido vencer, e fazer isso junto com a comunidade: **essa foi a coisa mais importante, a presença da minha comunidade**. Mas também é preciso dizer que vencer é sempre bom, e, se tem prêmio, melhor ainda.

[![A imagem oficial da Koin Games para CoachCrono, campeão da Crimson Cup: a carta promo Dracula 1/1, dois cases de caixas de boosters e 1.500 dólares](/media/news-crimson-cup-winner.webp)](/pt/news/crimson-cup-coachcrono-wins)

## Obliterate e o meta {#meta}

> "Eu não mudaria absolutamente nada no meta: depois seria preciso mexer de novo assim que saísse o counter, e isso criaria um loop infinito."

**Davdas:** Aqui no OriginsMeta também vimos muitíssimas análises que nos falam de cartas jogadas mais do que outras e de combos muito mais usados. O estado atual do jogo fala de um set, digamos, manco, na metade do seu crescimento: as cartas que vão completar o set inicial ainda estão por chegar. Há situações ou cartas que você mudaria? O que está deixando o meta de Origins um pouco opressivo? Como você o mudaria?

**CoachCrono:** Com certeza há algumas cartas que estão rendendo acima do esperado. Me vem à cabeça **Obliterate**: é uma carta que deveria ser jogada nos decks control combo e, em vez disso, é usada simplesmente nos aggro e nos midrange, porque é forte demais e não tem counter.

Mas acho que isso vai se ajeitar e evoluir naturalmente quando sair o resto do set. Hoje eu não vejo isso como um problema, de jeito nenhum: acho simplesmente que é preciso esperar e dar tempo ao tempo. Então não, **eu não mudaria absolutamente nada no meta**, porque depois seria preciso mexer de novo assim que saísse o counter, e isso criaria um loop infinito.

[![As cartas mais presentes nas 12 listas dos quatro finalistas, da página da Crimson Cup do OriginsMeta: Obliterate está em 6](/media/news-coachcrono-obliterate-pt.webp)](/pt/analytics/crimson-cup#finals)

Nas finais Obliterate está em **6 das 12 listas**, como Golden Egg, Mind Palace e Tin Woodman, e só Baby Bear aparece em mais listas (7): Obliterate está nos quatro Three Not So Little Pigs, no Legion of the Dead do Coach e no Merlin de SouL. As contagens de todas as cartas estão na nossa [página da Crimson Cup](/pt/analytics/crimson-cup#finals); as estatísticas do ladder, das partidas registradas com o OriginsMeta Tracker, estão em [Analytics](/pt/analytics).

A Koin pensou diferente: com o [patch de 4 de novembro](/pt/news/balance-patch-1104-cyber-queen), lançado no mesmo dia desta entrevista, que foi gravada antes, Obliterate agora custa 10 em vez de 9.

## O futuro de Origins {#futuro}

> "Se não cederem às propostas que vão receber e mantiverem o jogo competitivo, eles podem fazer sucesso com facilidade."

**Davdas:** Isso é interessante, porque nos leva ao que o Coach pensa de Origins hoje. Origins lançou o Kickstarter há poucos dias, muitíssimas pessoas estão começando a se interessar pelo jogo e já temos comunidades ativas: os números dos nossos streamers, do nosso site e dos torneios nos dizem que ele está crescendo, que está em clara expansão. Como você vê o futuro próximo de Origins, rumo ao lançamento oficial? E o que você acha que pode acontecer daí em diante?

**CoachCrono:** Eu acho que Origins tem um grande futuro pela frente, com certeza com algumas grandes incógnitas. Mas é preciso dizer que, até agora, eles fizeram tudo o que tinham que fazer para deixar o jogo divertido e acessível para cada vez mais gente, começando, claro, pelo free-to-play, a marca registrada deles: **qualquer um pode jogar de graça e competir de graça**, e recriar um pouco aquele sonho americano que eu, na verdade, vivi ao vencer o primeiro torneio.

[![A imagem "Zero pay to win" da Koin Games: cada jogador recebe todas as cartas vencendo partidas, sem gastar](/media/ls-zero-pay-to-win.webp)](/pt/kickstarter)

Acho que esse é o caminho certo. **Se não cederem às propostas** que as grandes empresas com certeza vão fazer a eles e mantiverem o jogo competitivo, eles podem fazer sucesso com facilidade. Só precisam continuar fazendo o que estão fazendo, com muita constância, e melhorar os aspectos que, naturalmente, ainda faltam, como a experiência de organização durante os torneios.

O Kickstarter é o da Alpha Edition: recompensas, probabilidades e datas estão na nossa [página do Kickstarter](/pt/kickstarter).

## Por que jogar, sendo iniciante ou experiente {#iniciantes}

**Davdas:** Por que você recomendaria Origins para quem está começando nos jogos de cartas? E por que, por outro lado, para um jogador experiente, que já conhece o gênero?

**CoachCrono:** Para quem não tem experiência com esses jogos, eu recomendaria com certeza, por dois motivos principais. O primeiro é a falta, entre aspas, de um sistema de combate: **as cartas combatem sozinhas**, então você não precisa pensar desde o início em trocas e correntes, como no Magic ou no Yu-Gi-Oh!, e isso facilita a entrada. O segundo é que ele é **free-to-play**: você não precisa investir dinheiro para entrar no mundo dos card games, como aconteceria com um jogo de cartas físico.

Para os jogadores mais experientes eu também recomendo, na verdade pelo motivo oposto: como é um jogo de fácil acesso, tem muita gente começando, e para um jogador profissional isso se traduz, neste momento, em **mais prêmios, e mais fáceis de conquistar**.

## Os contos de fadas como roupagem {#contos-de-fadas}

**Davdas:** Você acha que Origins também escolheu a roupagem certa para contar a sua história? Uma lore baseada nos contos de fadas já está deixando muitos jogadores loucos, mas faz outros torcerem o nariz: ela pode conquistar o coração de quem ama jogos de cartas?

**CoachCrono:** Para mim, sim. Basta entrar no jogo e ver Winnie-the-Pooh, A Bela e a Fera e outras marcas importantes readaptadas com um estilo muito particular, completamente transformadas: **Winnie-the-Pooh deixa de ser um ursinho indefeso e vira um fisiculturista de 200 quilos**. Isso deixa tudo muito divertido, mas ao mesmo tempo muito familiar, porque continua sendo o Winnie-the-Pooh, o ursinho que você conhecia quando era criança. Então sim, acho que a escolha de marketing deles foi muito acertada: **custo mínimo, resultado máximo**.

[![Winnie-the-Pooh na versão de Origins TCG: o ursinho da infância transformado em um gigante](/cards/cover/winnie-the-pooh.webp)](/pt/cards/winnie-the-pooh)

## O OriginsMeta segundo o Coach {#originsmeta}

**Davdas:** Você conhece o projeto OriginsMeta desde que ele nasceu, porque sempre falamos dele: eu envolvi você antes mesmo de virmos a público, e você sempre foi um aliado precioso para fazer o nosso produto crescer. Estamos sempre em expansão, criamos novas ferramentas e novas páginas para visitar, e as pessoas nos agradecem muitíssimo pelas estatísticas, pelos dados e por muito mais; nós nunca vamos parar de agradecer a elas por nos escolherem todos os dias. O que mais podemos fazer para melhorar? Para deixar a comunidade de Origins cada vez mais feliz em visitar o OriginsMeta?

**CoachCrono:** Eu acho que o OriginsMeta está fazendo um trabalho enorme, sobretudo em acessibilidade, e eu continuaria nesse caminho: **estar do lado das pessoas**, como vocês já estão fazendo, e deixar o OriginsMeta o mais simples e intuitivo possível. É preciso dizer que, nesse aspecto, já foi feito um trabalho incrível, mas, como tudo na vida, sempre dá para melhorar. Talvez no tracker ainda haja algum pequeno trabalho a fazer, mas acho que o grosso já foi feito, então, mais do que conselhos, eu só posso dar muitos parabéns a vocês. **Eu sei com quanta paixão e dedicação vocês trabalham**, sempre ouvindo os jogadores, e isso faz a diferença.

O tracker é o [OriginsMeta Tracker](/pt/tracker), o app para Windows que registra as partidas sozinho e alimenta as estatísticas em [Analytics](/pt/analytics).

**Davdas:** Você é gentil demais, meu amigo: vamos continuar dando o nosso melhor. Convido todo mundo a seguir o Coach em [todos os canais dele](/pt/u/coachcrono): ele faz live com frequência, e com Origins, para nos contar cada vez mais sobre este jogo magnífico. Coach, um abraço e obrigado.

**CoachCrono:** Igualmente. Amo vocês, pessoal.

## Fora do ar {#fora-do-ar}

Com os microfones desligados, o Coach nos contou uma história, "se quiser fazer meme":

**CoachCrono:** Uns dois meses atrás, talvez dois meses e meio ou até três, quando saiu a primeira demo de Origins, o Senit me disse: "Olha, tem esse TCG novo, acho que ele é muito promissor." Eu respondi: "Pare de me recomendar joguinhos meia-boca." Voltei a testar dois meses depois, quando estava menos frustrado com The Bazaar, e me apaixonei por Origins na hora. Olhando para trás, é engraçado que o maior representante de Origins neste momento seja justamente aquele que disse a ele: "Não me recomende esse joguinho meia-boca."`,
    faq: [
      { q: "Onde encontro as listas de CoachCrono da Crimson Cup com os códigos do jogo?", a: "Neste artigo e no deck de torneio dele no OriginsMeta: Three Not So Little Pigs, Van Helsing e Legion of the Dead, as listas Conquest publicadas pela Koin Games no dia das finais, com os códigos do jogo para copiar." },
      { q: "Qual deck da lineup dele teve o melhor desempenho?", a: "Legion of the Dead: a lista de que ele menos gostava, mas forte no meta e, dos três, a que mais rendeu. A lineup buscava neutralizar Three Not So Little Pigs mais do que Van Helsing." },
      { q: "O que CoachCrono pensa de Obliterate?", a: "Que ela está rendendo acima do esperado: é pensada para decks control combo, mas é jogada nos aggro e nos midrange porque é forte demais e não tem counter. Mesmo assim, ele não mexeria nela: para ele, isso vai se ajeitar quando sair o resto do set. Mesmo assim, a Koin aumentou o custo dela de 9 para 10 de mana no patch de 4 de novembro." },
    ],
  },
  "balance-patch-1104-cyber-queen": {
    title: "Notas do patch de Origins TCG de 4 de novembro: dez cartas rebalanceadas, Cyber Queen é o chefe n.º 11",
    metaTitle: "Patch 4/11: Obliterate a 10, ursos mais caros",
    description:
      "Notas do patch de Origins TCG de 4 de novembro: Obliterate vai a 10 de mana, os três ursos custam 1 a mais e Dorothy vira 3/3. Cyber Queen é o chefe n.º 11.",
    summary:
      "O primeiro patch de balanceamento do acesso antecipado de Origins TCG chega hoje, 4 de novembro, por volta das 14:00 UTC, sem atualizar o cliente. Dez cartas mudam: Obliterate vai a 10 de mana, Baby Bear, Mama Bear e Papa Bear custam 1 a mais, Dorothy vira 3/3, e Genie e Searing Light ficam mais baratas. Com ele chega o chefe n.º 11, Cyber Queen, pilotando o deck Relentless com Dr. Frank.",
    highlights: [
      { label: "Chega hoje por volta das 14:00 UTC", text: "sem atualizar o cliente", anchor: "quando" },
      { label: "Chefe n.º 11: Cyber Queen", text: "pilota o deck Relentless, com Dr. Frank como Lendária", anchor: "cyber-queen" },
      { label: "Dez cartas mudam", text: "cinco nerfs e cinco buffs, só custo e estatísticas", anchor: "mudancas" },
      { label: "Os três ursos custam 1 a mais", text: "Baby Bear foi a carta mais jogada da Crimson Cup", anchor: "ursos" },
      { label: "Obliterate vai a 10 de mana", anchor: "obliterate" },
      { label: "Dorothy vira 3/3", text: "ainda por 4 de mana", anchor: "dorothy" },
    ],
    body: `## Quando chega {#quando}

A Koin Games publicou as notas do patch no Discord oficial em 4 de novembro, às 09:08 UTC: a atualização "deve chegar" cerca de cinco horas depois, ou seja, por volta das 14:00 UTC, e não exige atualizar o cliente. É o primeiro patch de balanceamento do acesso antecipado, o que a Koin tinha prometido para o dia de Dr. Frank ([nossa notícia de 2 de novembro](/pt/news/balance-patch-dr-frank-roadmap-ama)).

As cartas e o deck builder do OriginsMeta já mostram os valores novos.

## Chefe n.º 11: Cyber Queen e o deck Relentless {#cyber-queen}

O novo chefe é Cyber Queen, que pilota o deck Relentless. Sua Lendária é Dr. Frank, e o plano de jogo gira em torno de trazer personagens de volta do cemitério: um arquétipo novo, com um punhado de cartas novas para testar. Apresentamos cada uma em [as oito cartas novas de Dr. Frank](/pt/news/dr-frank-boss-new-cards).

Uma correção: até hoje chamávamos Dr. Frank de novo chefe. As notas do patch deixam claro que o chefe é Cyber Queen e que Dr. Frank é a Lendária do deck dela.

## Todas as mudanças {#mudancas}

Formato: mana · Poder/Vida para os personagens, só mana para os feitiços.

| Carta | Antes | Depois | O que muda |
| --- | --- | --- | --- |
| Baby Bear | 2 · 1/1 | 3 · 1/1 | custa 1 a mais |
| Mama Bear | 6 · 6/6 | 7 · 6/6 | custa 1 a mais |
| Papa Bear | 4 · 4/4 | 5 · 4/4 | custa 1 a mais |
| Obliterate | 9 | 10 | custa 1 a mais |
| Guy of Gisborne | 6 · 4/4 | 6 · 3/4 | -1 de Poder |
| Dorothy | 4 · 1/1 | 4 · 3/3 | +2 de Poder, +2 de Vida |
| Banshee | 2 · 1/1 | 2 · 2/1 | +1 de Poder |
| Esmeralda | 2 · 2/2 | 2 · 2/3 | +1 de Vida |
| Genie | 6 · 4/4 | 5 · 4/4 | custa 1 a menos |
| Searing Light | 4 | 3 | custa 1 a menos |

Cinco nerfs e cinco buffs. Nenhuma carta muda de texto ou de habilidades: só custo e estatísticas. A equipe conta que as mudanças vêm depois de "muitas discussões apaixonadas" sobre essas cartas.

## Os três ursos custam mais {#ursos}

Baby Bear, Mama Bear e Papa Bear custam 1 de mana a mais cada um. Os três punem o inimigo que causa dano à sua barreira onde estão: Baby Bear causa 1 de dano a ele, Papa Bear 3, e Mama Bear o destrói.

Baby Bear foi a carta mais jogada nas quatro classificatórias da Crimson Cup: nas tabelas oficiais da Koin, estava em 46% a 50% dos decks. Por 3 de mana, deixa de ser uma escolha quase automática.

## Obliterate vai a 10 de mana {#obliterate}

Obliterate, o feitiço mais caro do jogo, agora custa 10. Nas classificatórias da Crimson Cup, estava em 21% a 24% dos decks. A equipe brinca: depois de todas as curtidas no post no X que pedia o nerf, quase colocaram o dano dele em -12, mas o motor do jogo não lida com dano negativo.

## Dorothy vira 3/3 {#dorothy}

Dorothy, uma Lendária, continua custando 4, mas passa de 1/1 para 3/3: já não morre com um único ponto de dano. Banshee ganha 1 de Poder e Esmeralda 1 de Vida, enquanto Genie (5) e Searing Light (3) custam 1 a menos. Guy of Gisborne é a única carta que perde estatísticas sem mudar de custo: 3/4 em vez de 4/4.

## E agora {#agora}

Se seus decks usam Obliterate, os ursos ou Guy of Gisborne, revise sua curva de mana: o [MetaShifting](/pt/metashifting) mostra cada mudança patch a patch, e no [Theory craft](/pt/theory-craft) você pode refazer uma lista com os custos novos agora mesmo. A Koin pede opiniões depois de algumas partidas: demais, de menos ou, como diria Cachinhos Dourados, na medida certa.`,
  },
  "dr-frank-boss-new-cards": {
    title: "Dr. Frank chega a Origins TCG em 4 de novembro: a Lendária do novo chefe e oito cartas novas",
    metaTitle: "Dr. Frank em Origins TCG: Lendária e 8 cartas novas",
    description:
      "Dr. Frank, Lendária do deck Relentless do chefe Cyber Queen, chega a Origins TCG em 4 de novembro com um patch de balanceamento e oito cartas novas.",
    summary:
      "Dr. Frank, a Lendária do deck de Cyber Queen, o novo chefe de Origins TCG, chega na quarta-feira, 4 de novembro de 2026, uma semana antes do previsto porque os jogadores chegaram às 500 avaliações no Steam. Ele traz oito cartas novas, que a Koin Games revelou por meio dos seus criadores: o próprio Dr. Frank é uma Lendária, e seis das oito são Malignas. No mesmo dia chega um patch de balanceamento.",
    highlights: [
      { label: "Quarta-feira, 4 de novembro", text: "Dr. Frank chega com cartas novas, no deck do chefe Cyber Queen", anchor: "chegada" },
      { label: "Uma semana antes", text: "os jogadores chegaram às 500 avaliações no Steam que a Koin pediu", anchor: "avaliacoes" },
      { label: "Oito cartas novas", text: "uma Lendária, um feitiço e seis personagens; seis cartas são Malignas", anchor: "cartas" },
      { label: "O cemitério volta", text: "Dr. Frank e It's Alive invocam personagens do seu cemitério", anchor: "cemiterio" },
      { label: "Uma palavra-chave nova", text: "Red Knight traz Ongoing, que hoje nenhuma carta do jogo tem", anchor: "red-knight" },
      { label: "Patch de balanceamento", text: "o Studio Head da Koin diz que ele chega com Dr. Frank", anchor: "balanceamento" },
      { label: "Monte seu deck agora", text: "as oito cartas estão no jogo e no nosso deck builder", anchor: "theory-craft" },
    ],
    body: `**Atualização de 5 de novembro:** as oito cartas estão no jogo desde o [patch de 4 de novembro](/pt/news/balance-patch-1104-cyber-queen), e no OriginsMeta agora são cartas do jogo: estão no [banco de dados de cartas](/pt/cards) e no [deck builder](/pt/deck-builder), e não mais no [Theory craft](/pt/theory-craft). Os decks de theory craft montados com elas, sem nenhuma outra carta fora do jogo, passaram para os [decks individuais](/pt/decks). Alinhamos quatro textos em inglês com as cartas oficiais (It's Alive, Franken Bride, Necromancer e Red Knight); ainda não lemos as oito cartas no jogo, e as páginas delas dizem isso.

## Dr. Frank chega na quarta-feira, 4 de novembro {#chegada}

"O próximo chefe, Dr. Frank, chega a Origins na semana que vem, com um deck cheio de cartas novas." A Koin Games anunciou isso no Steam em 31 de outubro de 2026, dia de Halloween, no post "Happy Halloween, Dr. Frank is coming": a data é **quarta-feira, 4 de novembro**. Até as notas do patch, escrevemos que Dr. Frank é o chefe da missão 12, a próxima das missões contra a IA do jogo: as notas do patch de 4 de novembro deixam claro que o chefe é Cyber Queen, o chefe n.º 11, e que Dr. Frank é a Lendária do deck Relentless dela ([as notas do patch](/pt/news/balance-patch-1104-cyber-queen#cyber-queen)). Quando publicamos este artigo, a Koin ainda não tinha dito a que horas chega a atualização.

## Uma semana antes, graças às avaliações {#avaliacoes}

Dr. Frank ia chegar uma semana depois. Em 29 de outubro, no Discord oficial, apix, da Koin, fez uma proposta aos jogadores: no dia anterior cerca de 10.000 pessoas tinham jogado, mas só 200 tinham deixado uma avaliação no Steam; com 500 avaliações até o fim da semana, a missão 12 sairia na semana seguinte, "antes do previsto". A meta foi alcançada em menos de dois dias. Em 31 de outubro Mawr, Studio Head da Koin, escreveu: "Vocês conseguiram! 500 avaliações! O chefe chega uma semana antes." A arte do post no Steam diz o mesmo: "Como vocês bateram a meta, Dr. Frank chega com uma semana inteira de antecedência."

## As oito cartas novas {#cartas}

Em 2 de novembro a Koin deu aos seus criadores acesso antecipado a "todas as oito novas cartas de Origins", com as imagens oficiais para revelá-las: são as cartas das imagens abaixo. Seis das oito são Malignas. As oito já estavam no nosso banco de dados, entre as cartas removidas do jogo, com o mesmo custo e as mesmas estatísticas.

| Carta | Custo | Estatísticas | Tipo e palavras-chave |
|---|---|---|---|
| [Dr. Frank](/pt/cards/dr-frank) | 6 | 2/2 | Lendária, Evil |
| [It's Alive](/pt/cards/its-alive) | 3 | – | Feitiço |
| [Frank's Monster](/pt/cards/franks-monster) | 6 | 5/4 | Evil, Renascimento |
| [Franken Bride](/pt/cards/franken-bride) | 5 | 4/4 | Evil, Renascimento |
| [Morgan le Fay](/pt/cards/morgan-le-fay) | 2 | 1/3 | Evil, Ao revelar |
| [Doppelganger](/pt/cards/doppelganger) | 4 | 2/2 | Evil |
| [Necromancer](/pt/cards/necromancer) | 4 | 2/2 | Evil, Ao revelar |
| [Red Knight](/pt/cards/red-knight) | 2 | 4/1 | Atropelar, Ongoing |

As imagens são as cartas em inglês da Koin; os textos em português abaixo são uma tradução nossa com o glossário do jogo, que vamos comparar com os textos do jogo assim que lermos as cartas lá.

### Dr. Frank e It's Alive: o cemitério volta ao jogo {#cemiterio}

![As cartas oficiais de Dr. Frank e It's Alive, da Koin Games: Dr. Frank, Lendária, 6 de mana, 2/2; It's Alive, feitiço de 3 de mana](/media/news-dr-frank-graveyard.webp)

Dr. Frank é uma Lendária: "Antes do combate, invoca um personagem aleatório do seu cemitério em um espaço aleatório." It's Alive é um feitiço de 3 de mana que faz a mesma coisa uma vez: "Invoca um personagem aleatório do seu cemitério em um espaço aleatório." A Koin não disse se It's Alive é a carta que Dr. Frank coloca na sua mão no início da partida: ZulsoiD a apresenta assim no vídeo dele, e Robip acha provável.

### Frank's Monster e Franken Bride: Renascimento {#renascimento}

![As cartas oficiais de Frank's Monster e Franken Bride, da Koin Games, Malignas e com Renascimento](/media/news-dr-frank-rebirth.webp)

As duas têm **Renascimento**, a palavra-chave de Mummy e Phuong Hoang, e as duas fazem algo quando voltam. Frank's Monster, 6 de mana por um 5/4: "Quando entro em jogo a partir do cemitério, duplico o meu ⚔️." Franken Bride, 5 de mana por um 4/4: "Quando entro em jogo a partir do cemitério, cura 4 de dano da sua barreira aqui." Nos vídeos dos criadores, o Monster volta como um 10/1 e a Bride como um 4/1.

### Morgan le Fay, Doppelganger e Necromancer: o descarte {#descarte}

![As cartas oficiais de Morgan le Fay, Doppelganger e Necromancer, da Koin Games: três personagens Malignos para decks de descarte](/media/news-dr-frank-discard.webp)

Três cartas para os decks de descarte, os que são montados em torno de Dracula, Koschei e Aladdin.

- [Morgan le Fay](/pt/cards/morgan-le-fay), 2 de mana por um 1/3: "Ao revelar: Descarta a carta mais à direita da sua mão. Adiciona um feitiço aleatório à sua mão e reduz o custo dele em 2."
- [Doppelganger](/pt/cards/doppelganger), 4 de mana por um 2/2: "Quando você descarta um personagem, me transformo em uma cópia desse personagem."
- [Necromancer](/pt/cards/necromancer), 4 de mana por um 2/2: "Ao revelar: Descarta uma carta aleatória para adicionar 2 Zombies [2⚔️/2❤️] à sua mão. Se você descartou uma carta Maligna, invoca esses Zombies em vez disso."

### Red Knight traz Ongoing {#red-knight}

![A carta oficial de Red Knight, da Koin Games: 2 de mana, 4/1, Atropelar e Ongoing](/media/news-dr-frank-red-knight.webp)

[Red Knight](/pt/cards/red-knight), 2 de mana por um 4/1: "Atropelar. Ongoing: O personagem à minha frente tem Atropelar." **Ongoing** indica uma habilidade sempre ativa enquanto a carta está em jogo, e hoje nenhuma carta do jogo a tem: enquanto Red Knight estiver no tabuleiro, o personagem à frente dele também tem Atropelar.

## Um patch de balanceamento no mesmo dia {#balanceamento}

"O patch de balanceamento chega amanhã, com Dr. Frank": foi o que Mawr escreveu no Discord em 3 de novembro. As notas do patch saíram em 4 de novembro: dez cartas mudam, de Obliterate aos três ursos, e estão todas no [nosso artigo sobre as notas do patch](/pt/news/balance-patch-1104-cyber-queen); o [MetaShifting](/pt/metashifting) as mostra carta por carta, e as estatísticas no OriginsMeta já são as novas. As outras datas da semana, do AMA sobre o roadmap na sexta-feira, 6 de novembro, ao fim da temporada ranqueada 1, estão no [nosso artigo de 2 de novembro](/pt/news/balance-patch-dr-frank-roadmap-ama).

## O que dizem os criadores {#criadores}

No [vídeo de 3 de novembro](https://www.youtube.com/watch?v=tU9muG1MZts), ZulsoiD analisa as oito cartas. As primeiras impressões dele, que são opiniões e não dados:

- Dr. Frank e It's Alive valem a pena para decks midrange e controle: trazer de volta um personagem de 4 de mana ou mais com um feitiço de 3 já é lucro. Um personagem invocado assim não ativa a sua habilidade Ao revelar, então Boogeyman e Asanbosam voltam sem a desvantagem deles.
- Frank's Monster é "agora a carta com Renascimento mais forte": um 5/4 que bloqueia duas vezes.
- Franken Bride pode ocupar o lugar de Bridge Troll nos decks que querem segurar o dano.
- Morgan le Fay vale mais pelo descarte do que pelo feitiço, mesmo que um Obliterate por 7 ou um Rain of Arrows por 3 caiam bem. Jogue Ugly Duckling e depois Morgan le Fay descartando Aladdin: Aladdin entra no tabuleiro e Ugly Duckling se transforma.
- Doppelganger quer personagens de 4 de mana ou mais, sobretudo Dracula e Koschei.
- Necromancer o convence menos: os decks de descarte de hoje jogam poucas cartas Malignas (King Shahryar, Dracula, Koschei), e por um mana a mais Three Musketeers dá um tabuleiro parecido, com Primeiro golpe.
- Red Knight é uma carta para decks aggro que cresce a cada buff, por exemplo com Glinda, mas pode sofrer contra Baby Bear, Bagheera e Musketeer, muito jogadas neste momento.

Robip também apresentou as oito cartas, [em italiano](https://www.youtube.com/watch?v=L5CfgUtIYA4).

## Teste agora no OriginsMeta {#theory-craft}

Como a atualização já está no jogo, as oito cartas também são cartas do jogo no OriginsMeta: estão no [banco de dados de cartas](/pt/cards) e no [deck builder](/pt/deck-builder), e um deck que você publicar com elas vai para os [decks individuais](/pt/decks), com o seu código do jogo. Os decks de theory craft montados com elas antes da atualização passaram para lá sozinhos. Ainda não lemos as oito cartas no jogo: enquanto não fizermos isso, as páginas delas avisam, e os textos delas em português são uma tradução nossa com o glossário do jogo.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Como se desbloqueiam Dr. Frank e as cartas dele, e se dá para usá-las na ranqueada desde o primeiro dia.
- Se It's Alive é a carta que Dr. Frank dá a você no início da partida.

Fontes: o post no Steam "Happy Halloween, Dr. Frank is coming" (31 de outubro de 2026) e a sua arte; as mensagens de apix (29 de outubro) e de Mawr (31 de outubro e 3 de novembro) no Discord oficial de Origins TCG; as imagens das cartas que a Koin Games deu aos seus criadores para revelá-las (2 de novembro); o vídeo de ZulsoiD (3 de novembro). As citações foram traduzidas por nós. Ilustrações: Don Flores (Dr. Frank, It's Alive, Frank's Monster, Necromancer), Alina Kapustina (Franken Bride), Lucas Machado (Doppelganger, Red Knight), Koin Team (Morgan le Fay).`,
    faq: [
      { q: "Quando Dr. Frank chega a Origins TCG?", a: "Na quarta-feira, 4 de novembro de 2026, uma semana antes do previsto porque os jogadores chegaram às 500 avaliações no Steam. A atualização chegou nesse dia, com o patch de balanceamento." },
      { q: "Quais são as cartas novas de Dr. Frank?", a: "Oito: Dr. Frank (Lendária, 6 de mana, 2/2), It's Alive (feitiço, 3), Frank's Monster (6, 5/4), Franken Bride (5, 4/4), Morgan le Fay (2, 1/3), Doppelganger (4, 2/2), Necromancer (4, 2/2) e Red Knight (2, 4/1)." },
      { q: "Tem patch de balanceamento com Dr. Frank?", a: "Sim: saiu com Dr. Frank em 4 de novembro e muda dez cartas, de Obliterate (10 de mana) aos três ursos; estão todas no nosso artigo sobre as notas do patch." },
      { q: "Já posso montar um deck com as cartas novas?", a: "Sim: desde o patch de 4 de novembro as oito cartas estão no jogo, e no OriginsMeta estão no deck builder; os decks que você publicar com elas vão para os decks individuais." },
    ],
  },
  "balance-patch-dr-frank-roadmap-ama": {
    title: "Origins TCG: patch de balanceamento e Dr. Frank na quarta, AMA sobre o roadmap na sexta",
    metaTitle: "Origins TCG: patch na quarta, AMA do roadmap na sexta",
    description:
      "Origins TCG: o primeiro patch de balanceamento do Acesso Antecipado e o novo chefe chegam na quarta, 4 de novembro; o AMA do roadmap é na sexta, dia 6.",
    summary:
      "Origins TCG tem duas datas nesta semana. Na quarta-feira, 4 de novembro, chega o primeiro patch de balanceamento do Acesso Antecipado, junto com um chefe novo, Cyber Queen, com um deck cheio de cartas novas e Dr. Frank como Lendária; na sexta-feira, 6 de novembro, às 18h de Brasília, a Koin Games faz um AMA sobre o roadmap no Discord oficial. As notas do patch saíram em 4 de novembro.",
    highlights: [
      { label: "Patch de balanceamento na quarta", text: "4 de novembro, o primeiro do Acesso Antecipado; notas publicadas no mesmo dia", anchor: "patch-balanceamento" },
      { label: "Chega Dr. Frank", text: "a Lendária do deck do chefe novo, Cyber Queen, uma semana antes", anchor: "dr-frank" },
      { label: "AMA do roadmap na sexta", text: "6 de novembro às 18h de Brasília no Discord oficial", anchor: "ama-roadmap" },
      { label: "Temporada ranqueada 1", text: "termina na semana de 7 de dezembro", anchor: "ranqueada" },
      { label: "Em preparação", text: "animações mais rápidas, mais torneios, o Collector Pass no jogo", anchor: "a-caminho" },
    ],
    body: `**Atualização de 4 de novembro:** as notas do patch saíram ([nosso artigo](/pt/news/balance-patch-1104-cyber-queen)): dez cartas mudam, e o chefe novo é Cyber Queen, o chefe n.º 11, que pilota o deck Relentless com Dr. Frank como Lendária. Mais abaixo, onde chamamos Dr. Frank de chefe novo, leia-se: a Lendária do deck do chefe.

## Quarta-feira, 4 de novembro: o patch de balanceamento {#patch-balanceamento}

O primeiro patch de balanceamento do Acesso Antecipado de Origins TCG chega na quarta-feira, 4 de novembro de 2026. Na segunda-feira, 2 de novembro, em #the-courtyard no Discord oficial, o moderador Senith repassou uma mensagem de Mawr, Studio Head da Koin Games: "Acho que vocês vão gostar das atualizações de balanceamento que chegam na quarta-feira, 4 de novembro." Na mesma noite, apix, da equipe da Koin, escreveu no X que "o primeiro patch de balanceamento de verdade está logo ali" ([o post dele](https://x.com/apixtwts/status/2117383252478456012)).

É a primeira mudança nas cartas desde o [patch 0.7](/pt/news/patch-0-7) de 29 de setembro de 2026: a [atualização 0.8](/pt/news/origins-tcg-early-access-0-8), que abriu o Acesso Antecipado em 27 de outubro, não mexeu nas cartas. As notas do patch ainda não saíram, então não sabemos quais cartas mudam nem a que horas a atualização chega. Assim que forem publicadas, vamos contar tudo com o antes e o depois de cada carta, e o [banco de dados de cartas](/pt/cards), o [deck builder](/pt/deck-builder) e o [MetaShifting](/pt/metashifting) vão mostrar os valores novos.

## No mesmo dia: Dr. Frank e o chefe novo {#dr-frank}

Na quarta chega também o próximo chefe, Dr. Frank. A Koin anunciou no Steam em 31 de outubro ("[Happy Halloween, Dr. Frank is coming](https://store.steampowered.com/news/app/4429430/view/1847920302242676)"): o chefe "vai ter um deck cheio de cartas novas" e chega uma semana antes do previsto. O motivo está na arte do post e no Discord: a comunidade chegou às 500 avaliações no Steam, e naquela noite a Koin escreveu em #announcements que "o chefe vem uma semana antes". Em 2 de novembro, apix confirmou no Discord: "chefe novo na quarta".

Os chefes são os adversários das Missões, jogadas contra a IA. Nosso banco de dados já tem uma Lendária [Dr. Frank](/pt/cards/dr-frank), que não está mais no jogo: a página dela mostra os últimos dados conhecidos, não verificados no jogo, e o chefe pode não ser igual. A Koin não disse se as cartas novas do deck dele também vão entrar na coleção dos jogadores.

## Sexta-feira, 6 de novembro: o AMA sobre o roadmap {#ama-roadmap}

Na sexta-feira, 6 de novembro, às 18h de Brasília (21h UTC), a Koin faz o "Super Secret Early Access Roadmap AMA", uma sessão de perguntas e respostas sobre o roadmap do Acesso Antecipado. É um evento do Discord oficial, no canal #live-events, criado por apix. Tim Jooste, fundador e CEO da Koin Games, tinha colocado o AMA em primeiro lugar entre as próximas novidades na mensagem dele em #announcements de 1º de novembro, sem outros detalhes.

Na mesma mensagem ele anunciou mais duas coisas, ainda sem data: um "Tell Your Local TCG Shop About Origins Day", o dia de apresentar Origins à sua loja de cartas, com detalhes "em breve", e um panorama da cena competitiva, com torneios, recompensas e formatos. O último AMA, em 2 de outubro, deu as datas da ranqueada e os primeiros números sobre cartas novas ([nosso artigo](/pt/news/building-origins-ama-design-balance)); as datas confirmadas até agora estão no nosso [roadmap](/pt/guides/roadmap-and-dates). Vamos contar o AMA depois da transmissão.

## A temporada ranqueada 1 termina na semana de 7 de dezembro {#ranqueada}

Outra data chegou em 31 de outubro em #game-announcements: a primeira temporada ranqueada do Acesso Antecipado termina no começo de dezembro, "na semana de 7 de dezembro". A Koin explica que ainda não consegue encerrar uma temporada: a tecnologia para isso chega com a grande atualização que vai acompanhar o fim da temporada, então o dia exato ainda pode mudar. A data vai aparecer no jogo em breve. Como funcionam a escalada e o Grandmaster está no nosso [guia da ranqueada](/pt/guides/origins-tcg-ranked).

## O que mais a Koin está preparando {#a-caminho}

No post de 2 de novembro, apix listou as atualizações em andamento: animações mais rápidas, mais torneios, o patch de balanceamento, cartas novas ("cartas cartas cartas"), o Collector Pass no jogo, a próxima temporada ranqueada e "muito polimento". Ele também escreveu que hoje está disponível cerca de 60-70% das cartas do primeiro set. Tirando o patch, nenhuma dessas novidades tem data.

## O que ainda não sabemos {#pendente}

- Quais cartas o patch de balanceamento muda, e a que horas ele chega na quarta.
- Se as cartas novas de Dr. Frank vão entrar na coleção e no deck builder.
- Do que vai tratar o AMA sobre o roadmap, e se ele vai ficar gravado.
- O último dia exato da temporada ranqueada 1.

Fontes: as mensagens em #the-courtyard (2 de novembro de 2026, 18h11 UTC), #announcements (31 de outubro, 01h41 UTC, e 1º de novembro, 00h05 UTC) e #game-announcements (31 de outubro, 22h56 UTC) no Discord oficial de Origins TCG, o evento "Super Secret Early Access Roadmap AMA" no mesmo servidor, consultado em 3 de novembro, o post no Steam de 31 de outubro (16h41 UTC) e o post de apix no X de 2 de novembro. As citações foram traduzidas por nós.`,
    faq: [
      { q: "Quando sai o próximo patch de balanceamento de Origins TCG?", a: "Na quarta-feira, 4 de novembro de 2026, como anunciou no Discord oficial Mawr, Studio Head da Koin. É o primeiro desde o patch 0.7 de 29 de setembro; as notas ainda não saíram." },
      { q: "Quando é o AMA sobre o roadmap de Origins TCG?", a: "Na sexta-feira, 6 de novembro de 2026, às 18h de Brasília (21h UTC), no canal #live-events do Discord oficial." },
      { q: "O que é Dr. Frank em Origins TCG?", a: "A Lendária do deck de Cyber Queen, o novo chefe das Missões: chegam em 4 de novembro com um deck cheio de cartas novas, uma semana antes porque o jogo chegou às 500 avaliações no Steam." },
      { q: "Quando termina a temporada ranqueada 1?", a: "Na semana de 7 de dezembro de 2026, segundo a Koin; o dia exato ainda pode mudar." },
    ],
  },
  "soul-crimson-cup-interview": {
    title: "Uma conversa com SouL, finalista da Crimson Cup: a lineup anti Van Helsing e o futuro de Origins TCG",
    metaTitle: "Entrevista com SouL, finalista da Crimson Cup de Origins TCG",
    description:
      "SouL, vice-campeão da Crimson Cup de Origins TCG, fala da lineup Pigs, Mulan e Merlin montada contra Van Helsing, com as três listas para copiar.",
    summary:
      "SouL ficou em segundo na Crimson Cup, parado só na grande final por CoachCrono. Nesta conversa ele conta a lineup montada com Nimer e Lord Von para vencer Van Helsing, por que para ele Merlin precisa de um nerf e por que Origins TCG tem tudo para crescer. As três listas dele viraram um deck de torneio, com os códigos do jogo para copiar.",
    body: `SouL é um dos **três italianos que chegaram às finais** da [Crimson Cup](/pt/analytics/crimson-cup), o maior torneio de Origins TCG até agora: ele fechou a chave dos vencedores sem derrotas e só parou na grande final, contra [CoachCrono](/pt/news/crimson-cup-coachcrono-wins). No OriginsMeta ele tem a função Pro: os canais e os decks dele estão no [seu perfil](/pt/u/soulontwitch).

Nós nos conhecemos há anos, de outros jogos competitivos, e mais do que uma entrevista esta é uma conversa entre apaixonados, gravada nos dias logo depois da final, no dia em que começava o [Kickstarter da Alpha Edition](/pt/kickstarter). As perguntas são de Luigi "[Davdas](/pt/authors/davdas)" Ragoni.

As três listas de SouL, as que a Koin Games publicou no dia das finais, viraram um [deck de torneio](/pt/decks/tournament/soul-crimson-cup-lineup): **você as encontra mais abaixo, com os códigos do jogo para copiar**.

![SouL, finalista da Crimson Cup e Pro no OriginsMeta](/media/news-soul-photo.webp)

## O torneio, no calor do momento {#torneio}

**Davdas:** Olá, SouL, estou felicíssimo de reencontrar você depois de tantas vezes em que nos cruzamos no mundo dos games, e de ter você aqui depois de um grande resultado: você chegou a disputar a final do primeiro torneio de um jogo novo. Como foi?

**SouL:** Olá, Luigi! Foi um pouco como voltar àqueles jogos antigos em que nos cruzamos tantas vezes, porque aqueles também eram jogos competitivos digitais.

Hoje eu migrei um pouco mais para as cartas físicas, mas **Origins me levou de volta aos tempos em que se competia nos títulos online**.

**Davdas:** Vamos analisar as suas listas e as suas escolhas, e vamos falar também um pouco do jogo, porque estamos diante de uma cortina ainda entreaberta: eu queria tentar espiar por trás dela e imaginar o que ele pode se tornar, para nós e para você. Mas antes, no calor do momento, poucas horas depois do fim: como foi o torneio? O evento, a duração, as partidas?

**SouL:** Muito bonito, na minha opinião, para ser o primeiro torneio organizado por uma empresa nova no setor, que justamente hoje, no dia em que estamos gravando, lança o seu Kickstarter de verdade: estamos no começo de um jogo que está fazendo muito sucesso antes mesmo de sair.

Tirando alguns pequenos problemas técnicos que todos os participantes conhecem, uma lentidão do bot porque havia muitíssimas pessoas e muitíssimas partidas, foi realmente muito bom. Havia nomes muito interessantes, gente internacional famosa, streamers de Hearthstone do calibre do Thijs, e um núcleo sólido de jogadores de cartas italianos.

E podemos dizer logo: **nós, italianos, ocupamos três dos quatro lugares do top 4**. Isso foi extremamente bonito. Havia gente que eu conhecia, gente que eu considerava forte, e com o resultado que eu fiz diria que foi muito bem.

[![A imagem oficial da Crimson Cup, da Koin Games: classificatórias, playoffs, finais e 10.000 dólares em prêmios](/media/news-crimson-cup.webp)](/pt/analytics/crimson-cup)

## Origins TCG na Itália {#italianos}

**Davdas:** É um grande sucesso para o nosso país: une as pessoas e reforça a ideia de Origins, que justamente agora começa a se mover nos mercados estrangeiros, rumo aos vários países do mundo. O que você espera do mercado italiano diante de um jogo assim? Os italianos podem fazer dele um jogo de ponta?

**SouL:** Para mim, sim. Paradoxalmente, nós sempre fomos **uma das comunidades mais ativas da Europa**, pelo menos nos jogos de cartas online.

Ainda hoje temos uma das maiores comunidades no Magic: The Gathering Online, e no Hearthstone a italiana também sempre esteve entre as maiores, com grandes talentos, grandes jogadores que formamos ao longo dos anos, e não vou citar todos, mas também criadores de conteúdo importantes. Não existe um único jogo de cartas digital que não tenha feito sucesso no nosso país.

Origins, na minha opinião, tem todas as chances: **não fica devendo nada a um Hearthstone dos tempos de ouro**, se quisermos. Os tempos mudaram, claro, mas tenho certeza de que ele pode agradar a muita gente. Aliás, é evidente: já está agradando a muita gente. Não adianta tapar o sol com a peneira.

## A lineup: Pigs, Mulan e Merlin {#lineup}

> "Em 6 rodadas de 7 encontrei jogadores que levavam Van Helsing: simplesmente sem banir o Van Helsing deles, sempre passei por cima."

**Davdas:** Tomara. Como você sabe, eu tenho uma trajetória particular com a Blizzard justamente no Hearthstone, e estou revendo algumas semelhanças. Vamos dizer para quem nos lê: isto é mais uma conversa entre amigos do que uma entrevista.

Mas eu não queria perder a parte do torneio: vamos ficar nas listas, depois voltamos ao que Origins vai ser e ao que esperamos. Você fez uma escolha importante, porque levou Three Not So Little Pigs, Mulan e Merlin, três decks diferentes entre si: um aggro, um midrange e um control. Pelo que você pensou e testou nessas semanas, por que justamente essas três listas?

**SouL:** Exato. Vou dizer a verdade logo: eu fico com pouco mérito pela ideia da lineup, porque quem a testou de verdade foram dois amigos meus. Eles treinaram juntos, são dois jogadores italianos que fizeram um bom resultado os dois: **Nimer e Lord Von**.

Escolhemos esses decks porque, como você disse, na identidade eles são um aggro, um midrange e um control, mas **nós os modificamos com a ideia precisa de transformá-los em decks combo**. O nosso alvo era **Van Helsing healing, que para nós era o deck top tier do meta**, e aliás é o deck com que eu me classifiquei na classificatória que depois me fez jogar o Invitational de sábado.

Eu tinha levado uma lineup toda de control e cura, com Van Helsing e depois decks que fingiam ser outra coisa e na verdade eram praticamente Van Helsing healing sem Van Helsing. Então pensei: o pessoal vai se inspirar no que eu fiz, e eu não fui o único a teorizar isso, então o torneio vai estar cheio de Van Helsing. E a nossa call estava certa.

[![Van Helsing, o deck a ser batido na Crimson Cup: a lineup de SouL nasceu para passar por cima dele](/cards/cover/van-helsing.webp)](/pt/cards/van-helsing)

### Merlin: mais dano constante e menos dependência dos Obliterate {#merlin}

A ideia inicial era do Nimer. Quando eu descobri, disse para ele: acho que você tem toda a razão, me mostra as ideias que você tem. Vi os decks dele e fiz algumas modificações.

O Merlin, por exemplo, do jeito que ele tinha montado, era meio "brickado", digamos: faltava a possibilidade de empurrar um pouco mais de dano e **ele dependia só da possibilidade de jogar dois Obliterate um depois do outro**. Eu não gosto dessas coisas, porque se os seus dois Obliterate estão no fundo do deck... você perde a partida!

Então **coloquei Puck, Jekyll e First Aid**, para ter aquelas curas que ajudam a controlar mas que, em combo com Puck, acertam o oponente e ajudam a fechar as partidas.

### Pigs: Glinda e Sandman para o board monstruoso {#pigs}

Three Not So Little Pigs é o menos combo dos três, porque joga de um jeito bem aggro, mas o objetivo do deck, sobretudo contra Van Helsing, é **segurar os recursos na mão para colocar Glinda e Sandman quando o oponente revela as cartas dele**.

Depois você enche o tabuleiro em um só turno, talvez com dois Reinforcements mais outros feitiços de custo 1, e o deck está cheio deles, para **ativar Glinda cinco, seis, sete vezes ao longo de dois turnos** e criar um board monstruoso. Normalmente você faz isso quando o oponente tem só 7 de mana, para que ele não possa responder com Forbidden Knowledge, obviamente.

A escolha foi ótima: em 6 rodadas de 7 encontrei jogadores que levavam Van Helsing, então, simplesmente sem banir o Van Helsing deles, sempre passei por cima. Venci todas as rodadas por 2-0 menos uma, vencida por 2-1 porque o oponente não tinha Van Helsing: foi a única série melhor de três equilibrada que joguei. Todas as outras foram um massacre.

## As três listas de SouL {#listas}

{{decklists}}

## O melhor deck e o que mudar {#decks}

> "Esse Merlin não pode perder: ele precisa de um nerf, sem dúvida."

**Davdas:** Além das estatísticas, que sempre contam até certo ponto, e do que se sente com as cartas na mão, se você me permite a comparação: qual foi o deck que rendeu melhor e qual dos três você teria querido mudar?

**SouL:** A verdade é que **os três renderam muito bem**. Nenhum dos três travou, nem mesmo na final que depois perdi contra o Crono.

A derrota grave foi a da Mulan, que perdeu contra o Van Helsing do Crono, coisa que não devia acontecer: nós queríamos vencer Van Helsing, e inclusive na última rodada do suíço eu estava contra o Crono e venci por 2-0, passando por cima do Van Helsing dele. Na final eu perco a primeira partida da série melhor de cinco justamente contra Van Helsing, porque saiu uma combinação de locais muito azarada para a minha lineup.

Nenhum dos três decks ficou abaixo das expectativas. O único que talvez eu não quisesse é o deck da Mulan: baniram muito os meus Pigs, baniram muito o meu Merlin, **a Mulan nunca baniram**. Então provavelmente era o deck menos forte dos três, mas era o que fechava o círculo da lineup combo.

**O melhor deck só pode ser o Merlin**: além de ser o meu deck favorito do jogo, foi com certeza o mais sólido de todos. Esse Merlin não pode perder, para mim ele precisa de um nerf, sem dúvida: é insano.

[![Merlin, o deck favorito de SouL e, segundo ele, o mais sólido da lineup](/cards/cover/merlin.webp)](/pt/cards/merlin)

## A final contra CoachCrono {#final}

**Davdas:** Como foi a final com o Coach? Uma final, em certos aspectos, quase amistosa, apesar do que estava em jogo e da vontade de disputá-la até o fim: dava para sentir a competição, mas vocês foram super corretos um com o outro. Há um conhecimento, há um apoio, há também o senso de comunidade de vocês dois serem streamers, e ainda uma final toda italiana. O que deu errado?

**SouL:** Antes, duas palavras sobre o Crono, porque ele me fez rir muito. Eu e o Crono nos conhecemos desde sempre: começamos a fazer stream juntos na época do Teamfight Tactics. Não somos amigos que se falam por outros motivos, mas por jogo, colaborações e raids na Twitch sempre estivemos em contato, e na final estávamos muito tranquilos.

Antes da final eu fui no Discord dele conversar com ele e com o chat dele, porque **o Crono se recusava a colocar delay na live**. Ele jogou o torneio inteiro "snipável", e isso é terrível, porque Origins é um daqueles jogos em que, se fazem stream sniping em você e o oponente prevê todas as suas jogadas, é uma tragédia. Mas ele não ligava.

Quando na final ficamos nós dois, eu disse: "Crono, por favor, você pode colocar delay? Pode colocar pelo menos uma faixa preta para esconder a sua mão? Eu não vou fazer snipe em você, mas todo mundo conhece a gente: você sabe quantas pessoas poderiam me passar informações? Eu me fecho, fico offline, mas vão chegar pombos-correio pela janela!" E ele: **"Não, não me importo nem um pouco, eu confio em você"**. Foi muito divertido.

### A primeira partida, os locais e o 2-2 {#serie}

Na verdade não há muito o que dizer: **o Crono jogou muito bem**. Os locais da primeira partida foram com certeza muito favoráveis para ele, ele também reconheceu isso ao vivo, mas era evidente, porque a minha lineup era feita para destruir a dele.

Eu estava objetivamente em vantagem, e ele conseguiu levar porque jogou muito bem sobretudo a primeira partida: apostou todas as fichas naqueles locais, azarados para mim e favoráveis para ele. Ele começava em desvantagem, ficou muito concentrado, sabia que estava montado no cavalo mais fraco na corrida final, mas se agarrou a ele e conseguiu roubar a vitória justamente na primeiríssima partida.

Aquela partida virou completamente as probabilidades, porque no momento em que o meu oponente conseguiu fazer passar o seu Van Helsing, **de repente quem estava atrás era eu**. A partir daí me defendi bem, consegui levar duas partidas e esticamos o espetáculo **até o 2-2**.

Na partida decisiva ele encontrou uma curva espetacular com o seu deck aggro e me devastou: não havia mesmo como vencer aquela, e assim ele levou para casa o famoso Dracula de ouro.

[![A imagem oficial da Koin Games para CoachCrono, campeão da Crimson Cup: a carta promo Dracula 1/1, dois cases de caixas de boosters e 1.500 dólares](/media/news-crimson-cup-winner.webp)](/pt/news/crimson-cup-coachcrono-wins)

## Por que Origins pode dar certo {#por-que-origins}

> "É um jogo nascido para ser competitivo. Eu dou seis meses para ele explodir."

**Davdas:** Antes de tudo, renovo os parabéns pela partida, pelo espírito esportivo e pelo resultado, a você e ao Crono, que em breve teremos como convidado. Quais são hoje os valores de Origins? O que faz dele um possível concorrente no mercado e algo especial nas mãos dos jogadores?

**SouL:** Jogos de cartas online existem e não existem, porque de jogos que apostam de verdade no competitivo, do jeito que eu vejo, talvez só tenha sobrado o Hearthstone. E é um jogo muito antigo, que muita gente já experimentou: muitos se cansaram do competitivo dele, muitos voltaram.

Mas num cenário em que existe praticamente só o Hearthstone, **há com certeza espaço para um segundo jogo**, e a ideia em que Origins se baseia é completamente diferente. Então, para mim, o panorama para fazê-lo funcionar, pelas ideias dele, existe.

### Free to compete {#free-to-compete}

Falando de gosto pessoal: o jogo é totalmente **"free to compete"**, como eles definem. **Eles dão todas as cartas para você e você pode jogar todos os decks**: depois de literalmente duas horas de tutorial você já desbloqueou tudo, nem dá tempo de ler todas e você já as tem na mão.

Você pode competir no nível mais alto, jogar de casa um torneio como a Crimson Cup, que não custa nada, e ganhar um prêmio como o do Crono, **uma carta serial 1 de 1**. Ok, é digital, mas os mesmos seriais das cartas físicas valem 30, 40, 50, até 100.000 dólares.

Se essa carta chegar a valer nem que seja um décimo das cartas que valem mais em absoluto, e o Crono conseguir vendê-la para um colecionador, ou ficar com ela, não sei o que ele quer fazer, mas se o valor dela chegar a 10.000 dólares, **ele ganhou esse prêmio sentado na casa dele**. É algo que não tem preço, e muita gente, sobretudo os jovens, vai querer ter acesso a isso.

[![A imagem "Zero pay to win" da Koin Games: cada jogador recebe todas as cartas vencendo partidas, sem gastar](/media/ls-zero-pay-to-win.webp)](/pt/kickstarter)

### O círculo virtuoso do colecionismo {#colecionismo}

Eu jogo muito jogos de cartas físicos, compito nesses títulos e viajo muito, mas as viagens custam e as cartas físicas custam: nem todo mundo pode se dar esse luxo.

**Os jogos online são um sopro de ar fresco**: posso jogar a qualquer momento, no celular, com os amigos no Discord, sem precisar encontrar alguém pessoalmente, até com os amigos distantes, porque Origins não me impõe limites.

É grátis, é um videogame e tem por trás gente com o know-how para levá-lo adiante, com uma parte de colecionismo que, a gente sabe, é o que hoje sustenta o competitivo, porque dar prêmios em dinheiro é sempre um problema para qualquer um, tanto para as empresas de jogos físicos quanto para as digitais.

Mas se eu posso dar cartas seriais únicas, fazer ilustrações incríveis, pagar um artista excelente por uma ilustração única de Winnie-the-Pooh ou de Merlin, sabendo que um dia ela vai ser jogada num torneio por pessoas interessadas na competição e comprada por colecionadores interessados nesse tipo de produto, **estamos criando o círculo virtuoso de que vivem há anos também os jogos de cartas físicos**.

[![A imagem da Koin Games sobre os Collector Packs: ilustrações alternativas, cartas Frame Broken e Storybook com as suas probabilidades](/media/ls-collector-pack.webp)](/pt/kickstarter)

Para mim existem todos os fatores para este jogo nascer, crescer e viver uma longa vida competitiva, que é a que os seus criadores querem dar a ele. O que mais me agrada em Origins é justamente isso: é um jogo nascido para ser competitivo.

Como sempre diz o Timothy, o criador: queremos fazer o melhor jogo de cartas competitivo online, porque ele não existe. Eu dou seis meses para ele explodir.

## O conselho para a Koin Games {#conselhos}

**Davdas:** O que você aconselha hoje a Origins? Por natureza, o jogo bebe de jogos que já conhecemos, mas faz isso muito bem: constrói uma trama de jogabilidade, rejogabilidade, continuidade e diversão pegando o melhor, ou pelo menos as melhores ideias, de outros títulos. À primeira vista pensei no Hearthstone, que você citou, no Artifact, no Snap, jogos que tiveram o seu grande momento no mercado, uns por mais tempo, outros com mais jogadores, cada um com a sua história.

Origins está nos agradando muitíssimo e nos conquistando com as suas ideias, mas ainda não saiu: lá fora muitíssimos jogadores nem sabem que ele existe, temos um set que não é um verdadeiro primeiro set e jogamos torneios com algo que ainda sentimos incompleto em algumas cartas e em algumas mecânicas. Mas ele já tem uma identidade fortíssima. Se você pudesse aconselhar os próximos passos de Origins, quais seriam?

**SouL:** Vou de novo pelo gosto bem pessoal, porque tudo o que você disse está certíssimo. Para mim eles estão numa fase de transição, e a transição está acontecendo justamente hoje, com o lançamento do Kickstarter.

O meu conselho para um jogo assim é **nunca mudar**, porque um dos grandes erros que, na minha opinião, muitos jogos cometeram foi justamente mudar. Eles têm que construir o seu público, e o público deles é diferente: **é um público de competidores e de colecionadores**. Se daqui para a frente eles nunca mudarem a sua visão, para mim eles têm um futuro brilhante.

Talvez não tenham um crescimento explosivo, como teriam se se vendessem um pouco mais ao que o mercado pede no curto prazo, mas se continuarem fiéis à sua identidade podem criar **um público fiel que potencialmente nunca vai parar de jogar**.

No fim, estamos falando de um jogo que quer competição e colecionismo, então é preciso tempo, muito tempo: para produzir as ilustrações, para construir a comunidade competitiva, para fazer torneios, para atrair os jogadores competitivos que existem no mundo, inclusive os que hoje não jogam Origins mas que com a sua opinião podem mover os outros dizendo: "Este jogo é demais, venham testar um torneio, vocês jogam de casa, é completamente grátis". É isso que eles têm que divulgar como identidade do seu produto, e para mim eles conseguem, se nunca mudarem.

O Kickstarter de que SouL fala é o da Alpha Edition: recompensas, probabilidades e datas estão na nossa [página do Kickstarter](/pt/kickstarter).

## O que um jogador procura num site como o OriginsMeta {#originsmeta}

**Davdas:** Obrigado por ter estado conosco nas páginas do OriginsMeta. Para mim é um prazer e uma honra reencontrar você e conversar de novo com você depois de um tempo, e espero que isso possa acontecer mais vezes.

**SouL:** Assim que eu ficar em segundo em outro torneio, eu volto! *(risos)*

**Davdas:** Vamos convidar você para muito mais, pode acreditar. O OriginsMeta, o site em que estamos agora, é um hub que quer dar a este jogo um apoio total. Estamos em contato direto com o pessoal da Koin Games, que está distribuindo o jogo e apresentando-o ao mundo, e estamos fazendo de tudo para dar ao jogo um apoio de ferramentas e de comunidade. Do seu ponto de vista, o que você espera encontrar quando entra num site que fala tão a fundo de um jogo de que você gosta? O que você gostaria de ter, além de uma zona de conforto para consultar a lista das cartas?

**SouL:** Vou parecer parcial, mas quero dizer a verdade: **vocês já têm isso**. Usei o site de vocês para o torneio, para as estatísticas. Tenho formação em engenharia, mas tirando isso sempre fui um apaixonado por estatística: **para mim as estatísticas são tudo**.

A minha lineup nasceu justamente do fato de que Van Helsing era claramente o deck mais forte de todos, então eu queria uma lineup que o vencesse. E descobri isso olhando as estatísticas dos outros torneios e do ranking, **com os dados reunidos pelo site de vocês**. Então o que para mim não pode faltar nunca é isso.

Um jogo competitivo precisa de estatísticas e de gente que saiba lê-las, e um apoio que vocês podem dar aos jogadores é não só apresentar as estatísticas, mas também **apresentar uma leitura delas por meio de artigos como este**, convidando pessoas que dão a sua leitura do meta. Para mim esse é o valor agregado incrível que não pode faltar num jogo de que eu participo.

[![O ban rate das Lendárias nas quatro classificatórias da Crimson Cup, da página do OriginsMeta: Van Helsing é a mais banida em todas](/media/news-soul-ban-rate-pt.webp)](/pt/analytics/crimson-cup#across)

Os números de que SouL fala estão na nossa [página da Crimson Cup](/pt/analytics/crimson-cup#across): nas quatro classificatórias com as tabelas oficiais da Koin, **Van Helsing foi sempre a Lendária mais banida**, Merlin a segunda no total, Mulan muito mais abaixo. As estatísticas do ladder, das partidas registradas com o OriginsMeta Tracker, estão em [Analytics](/pt/analytics).

**Davdas:** Obrigado, SouL, obrigado de verdade pelas suas palavras e pelos seus conselhos, e sobretudo parabéns de novo pelo belíssimo resultado.

**SouL:** Obrigado a você e obrigado ao OriginsMeta.`,
    faq: [
      { q: "Com quais decks SouL jogou a Crimson Cup?", a: "Three Not So Little Pigs, Mulan e Merlin, no formato Conquest. As três listas, publicadas pela Koin Games no dia das finais, estão no OriginsMeta como deck de torneio, com os códigos do jogo para copiar." },
      { q: "Por que SouL escolheu Pigs, Mulan e Merlin?", a: "Para vencer Van Helsing, segundo ele o deck top tier do meta: um aggro, um midrange e um control modificados para jogar como combo. A ideia é de Nimer, testada com Lord Von e refinada por SouL." },
      { q: "Qual deck da sua lineup SouL considera o mais forte?", a: "Merlin: o mais sólido dos três e o seu favorito, que \"precisa de um nerf, sem dúvida\". O menos forte, segundo ele, era o deck de Mulan, que no torneio nunca foi banido contra ele." },
    ],
  },
  "origins-tcg-early-access-0-8": {
    title: "Adeus, demo: Origins TCG está em Acesso Antecipado no Steam com o patch 0.8",
    metaTitle: "Origins TCG em Acesso Antecipado: o patch 0.8",
    description:
      "A demo de Origins TCG acabou: desde 27 de outubro de 2026 o jogo é grátis no Steam em Acesso Antecipado, com Grandmaster, gradação e Mercado do Steam.",
    summary:
      "Em 27 de outubro de 2026 a Koin Games encerrou a demo de Origins TCG e lançou o jogo em Acesso Antecipado no Steam com a versão 0.8. Ele continua grátis, e a sua conta e a sua coleção vieram junto; abre-se a divisão Grandmaster com um ranking mundial, a gradação das cartas chega ao jogo e as cartas de coleção podem ser negociadas no Mercado da Comunidade Steam. As notas do patch não citam mudanças nas cartas.",
    highlights: [
      { label: "Adeus, demo", text: "Origins TCG é grátis no Steam em Acesso Antecipado desde 27 de outubro", anchor: "acesso-antecipado" },
      { label: "Você não perde nada", text: "conta, coleção e progresso passaram para o Acesso Antecipado", anchor: "progresso" },
      { label: "O Grandmaster está aberto", text: "ranking mundial, primeira temporada prevista até o início de dezembro", anchor: "grandmaster" },
      { label: "Cartas gradadas", text: "graus de 1 a 10 visíveis nas cartas de coleção", anchor: "gradacao" },
      { label: "Negociação no Mercado do Steam", text: "as cartas de coleção podem ser compradas, vendidas e anunciadas", anchor: "mercado" },
      { label: "Nenhuma mudança nas cartas", text: "as estatísticas continuam as do patch 0.7", anchor: "cartas" },
      { label: "Rumo à 1.0", text: "a Koin quer sair do Acesso Antecipado por volta de 17 de março de 2027", anchor: "rumo-a-1-0" },
    ],
    body: `## Adeus, demo; olá, Acesso Antecipado {#acesso-antecipado}

Na terça-feira, 27 de outubro de 2026, a Koin Games encerrou a demo de Origins TCG e lançou o jogo em Acesso Antecipado no Steam, com a versão 0.8. As notas do patch saíram no Discord oficial às 18:06 UTC (15:06 no horário de Brasília) e no Steam dois minutos depois, com o título "Goodbye Demo, Welcome Early Access": "Esta atualização marca o fim oficial da demo de Origins TCG e o começo da nossa reta final rumo à 1.0!"

Origins TCG continua grátis: a [página do Steam](https://store.steampowered.com/app/4429430/Origins_TCG/) o lista como Free To Play, e a Koin escreve que o jogo "vai continuar free-to-play e free-to-compete para sempre", durante o Acesso Antecipado e depois do lançamento completo, acrescentando que "o Acesso Antecipado terá alguns recursos premium pagos". A antiga página da demo no Steam não existe mais: o nosso [guia para jogar no Steam](/pt/guides/play-the-demo) explica o download e as primeiras partidas.

## A sua conta e a sua coleção vieram junto {#progresso}

"A sua conta, a sua coleção, o seu progresso e todo o resto agora estão na versão em Acesso Antecipado de Origins." No Discord, Mawr, Studio Head da Koin, acrescentou que todo o progresso foi transferido e que a demo pode ser desinstalada. Uma coisa não veio junto: a nota das avaliações da demo, zerada para o Acesso Antecipado. Em 28 de outubro a página do jogo mostrava 100% de avaliações positivas em 22.

## O Grandmaster está aberto {#grandmaster}

O topo da ranqueada se abre com a versão 0.8: agora dá para subir para a divisão Grandmaster, e o ranking Grandmaster está ativo, uma classificação mundial contra todos os outros jogadores Grandmaster. A primeira temporada ranqueada do Acesso Antecipado tem recompensas de edição limitada para quem terminar nas posições mais altas, incluindo recompensas que celebram a colocação. A Koin pretende encerrar a temporada 1 "no início de dezembro" e vai confirmar a data. Como funciona a escalada está no nosso [guia da ranqueada](/pt/guides/origins-tcg-ranked).

## A gradação das cartas chega ao jogo {#gradacao}

As cartas de coleção podem ter um grau de 1 a 10, e agora a aparência delas mostra isso "com várias imperfeições e efeitos". A Koin chama isso de "claramente um primeiro passo" e pede que os jogadores digam no Discord o que funciona e o que não funciona.

## As cartas de coleção no Mercado do Steam {#mercado}

"As cartas de coleção agora podem ser compradas, vendidas e anunciadas no Mercado da Comunidade Steam." As cartas iniciais de jogo continuam suas para sempre; as versões de coleção são as que você pode possuir, gradar, colecionar e agora negociar. Os cosméticos de coleção que não são cartas ainda não podem ser negociados: isso vai chegar numa atualização futura, sem data. Como coleção e jogo se encaixam está explicado no nosso [guia da economia de coleção](/pt/guides/collector-economy).

## Nenhuma mudança nas cartas na 0.8 {#cartas}

As notas do patch 0.8 não citam mudanças de balanceamento, cartas novas nem textos novos. As estatísticas das cartas no OriginsMeta continuam as do [patch 0.7](/pt/news/patch-0-7) de 29 de setembro de 2026, então o [banco de dados de cartas](/pt/cards), o [Deck builder](/pt/deck-builder) e as [tier lists](/pt/tier-list) estão atualizados.

## Rumo à 1.0 {#rumo-a-1-0}

"A 0.8 não é a linha de chegada": a Koin prevê que Origins "mude bastante" antes da 1.0, com sistemas ampliados, interfaces refeitas e experimentos que "não vão sobreviver". A página do Steam dá uma data aproximada para a saída do Acesso Antecipado, "por volta de 17 de março de 2027", que "pode mudar". No mesmo dia, 27 de outubro, a Koin também abriu o [Kickstarter da Alpha Edition](/pt/news/kickstarter-alpha-edition-reward-tiers).

## O que ainda não sabemos {#o-que-nao-sabemos}

- A data exata do fim da temporada ranqueada 1 e a lista completa das suas recompensas.
- Quando os cosméticos de coleção que não são cartas vão poder ser negociados.
- Quais serão os "recursos premium pagos" do Acesso Antecipado.

Fontes: as "0.8 patch notes" em #game-announcements no Discord oficial de Origins TCG (27 de outubro de 2026, 18:06 UTC), o mesmo texto no post do Steam "Goodbye Demo, Welcome Early Access" (18:08 UTC) e a página de Origins TCG no Steam, consultada em 28 de outubro de 2026. As citações foram traduzidas por nós.`,
    faq: [
      {
        q: "Origins TCG continua grátis?",
        a: "Sim. Desde 27 de outubro de 2026 ele é grátis no Steam em Acesso Antecipado; a Koin diz que vai continuar free-to-play e free-to-compete, com alguns recursos premium pagos durante o Acesso Antecipado.",
      },
      {
        q: "Eu perco o progresso da demo?",
        a: "Não. Segundo as notas do patch 0.8, conta, coleção e progresso passaram para o Acesso Antecipado, e a demo pode ser desinstalada.",
      },
      {
        q: "O patch 0.8 mudou alguma carta?",
        a: "As notas do patch não citam mudanças nas cartas: as estatísticas continuam as do patch 0.7 de 29 de setembro de 2026.",
      },
      {
        q: "Quando Origins TCG sai do Acesso Antecipado?",
        a: "A Koin quer sair por volta de 17 de março de 2027, uma data que a página do Steam chama de aproximada.",
      },
    ],
  },
  "kickstarter-alpha-edition-reward-tiers": {
    title: "Kickstarter de Origins TCG: os oito níveis da Alpha Edition, de 24 a 9.999 dólares",
    metaTitle: "Kickstarter de Origins TCG: todos os oito níveis",
    description:
      "Os oito níveis do Kickstarter da Alpha Edition de Origins TCG, de 24 a 9.999 dólares: pacotes, caixas e cases lacrados, Big Bob Commander e Golden Slabs.",
    summary:
      "O Kickstarter da Alpha Edition tem oito níveis de recompensa, de Worthy, por 24 dólares, a Legend: Winnie-the-Pooh, por 9.999 dólares. Todos incluem o Alpha Supporter Title e o Collector Pass permanente; a partir de Aspirant (99 dólares) vêm caixas e cases lacrados, o Big Bob Commander exclusivo do Kickstarter e, mais acima, as promos Golden Slab. Todas as recompensas são digitais.",
    highlights: [
      { label: "Oito níveis, de 24 a 9.999 dólares", text: "do bundle de 6 pacotes a 30 cases lacrados", anchor: "niveis" },
      { label: "Em todos os níveis", text: "o Alpha Supporter Title e o Collector Pass permanente", anchor: "em-todos" },
      { label: "Exclusivos do Kickstarter", text: "Big Bob Commander a partir de Aspirant, Golden Big Bob a partir de Apprentice", anchor: "exclusivos" },
      { label: "Promos e slabs", text: "Alt Art Promo Box, Golden Slabs de Van Helsing e Rapunzel, Winnie-the-Pooh no topo", anchor: "promos" },
      { label: "Tudo digital", text: "a Koin escreve isso em cada nível: as recompensas são produtos digitais", anchor: "digitais" },
      { label: "Ainda por saber", text: "a data de encerramento da campanha e eventuais limites nos níveis", anchor: "o-que-nao-sabemos" },
    ],
    body: `## Oito níveis, de 24 a 9.999 dólares {#niveis}

O Kickstarter da Koin Games para a **Alpha Edition de Myths and Legends** tem oito níveis de recompensa. Do mais barato ao mais caro:

| Nível | Preço | Produto lacrado | Pacotes |
| --- | --- | --- | --- |
| Worthy | US$ 24 | 1 Alpha Booster Bundle | 6 |
| Aspirant | US$ 99 | 1 Alpha Booster Box | 24 |
| Apprentice | US$ 199 | 2 Alpha Booster Boxes | 48 |
| Hero | US$ 499 | 1 Alpha Booster Box Case | 144 |
| Champion | US$ 999 | 2 Alpha Booster Box Cases | 288 |
| Icon | US$ 2.499 | 6 Alpha Booster Box Cases | 864 |
| Myth: Winnie-the-Pooh | US$ 4.999 | 30 Alpha Booster Box Case | 4.320 |
| Legend: Winnie-the-Pooh | US$ 9.999 | 30 Alpha Booster Box Cases | 4.320 |

Preços em dólares americanos. As imagens abaixo são as artes oficiais da Koin Games para cada nível. Os nomes dos níveis e das recompensas ficam em inglês, como a Koin os escreve.

### Worthy, 24 dólares {#worthy}

![Arte da Koin Games do nível Worthy, 24 dólares: um Alpha Booster Bundle lacrado de 6 pacotes e o Collector Pass](/media/kickstarter/worthy.webp)

A porta de entrada: um **Alpha Booster Bundle** lacrado com 6 pacotes, o **Alpha Supporter Title** e o **Collector Pass permanente** de Origins TCG.

### Aspirant, 99 dólares {#aspirant}

![Arte da Koin Games do nível Aspirant, 99 dólares: uma caixa de boosters Alpha lacrada, os emotes de Big Bob, o Collector Pass, a cápsula Founder e Big Bob Commander](/media/kickstarter/aspirant.webp)

Uma **Alpha Booster Box** lacrada de 24 pacotes. Em relação a Worthy, acrescenta a **Founder Collector Capsule** (avatar, verso de carta, um emote Founder e um slab Founder), o **Big Bob Commander** exclusivo do Kickstarter e o **Big Bob Emote Pack** com 3 emotes.

### Apprentice, 199 dólares {#apprentice}

![Arte da Koin Games do nível Apprentice, 199 dólares: duas caixas de boosters Alpha lacradas, Big Bob Commander, a Alpha Alt Art Promo Box, o Collector Pass e Golden Big Bob Commander](/media/kickstarter/apprentice.webp)

Duas caixas lacradas, 48 pacotes. Acrescenta o **Golden Big Bob Commander** exclusivo do Kickstarter, o **Golden Big Bob Emote Pack** e a **Alpha Alt Art Promo Box**.

### Hero, 499 dólares {#hero}

![Arte da Koin Games do nível Hero, 499 dólares: um case de caixas de boosters lacrado, a Alpha Alt Art Promo Box, o Alpha Gameboard, os dois Big Bob Commanders e a promo Golden Slab de Van Helsing](/media/kickstarter/hero.webp)

Um **Alpha Booster Box Case** lacrado, 144 pacotes. Acrescenta o **Alpha Gameboard** e a **Van Helsing Golden Slab Promo**.

### Champion, 999 dólares {#champion}

![Arte da Koin Games do nível Champion, 999 dólares: dois cases lacrados e as promos Golden Slab de Van Helsing e Rapunzel](/media/kickstarter/champion.webp)

Dois cases lacrados, 288 pacotes, com as **Golden Slab Promos de Van Helsing e Rapunzel**.

### Icon, 2.499 dólares {#icon}

![Arte da Koin Games do nível Icon, 2.499 dólares: seis cases lacrados, os slabs de Van Helsing e Rapunzel e um set de slabs promo Alternate Art](/media/kickstarter/icon.webp)

Seis cases lacrados, 864 pacotes. Acrescenta o **Guaranteed Premium Alternate Art Promo Set**.

### Myth: Winnie-the-Pooh, 4.999 dólares {#myth}

![Arte da Koin Games do nível Myth: Winnie-the-Pooh, 4.999 dólares: cases lacrados, o set promo Alternate Art e um slab promo de Winnie-the-Pooh com o seu emote dourado](/media/kickstarter/myth.webp)

O primeiro nível com o nome de um personagem. Além de tudo o que vem em Icon, acrescenta a **Golden Commander Skin**, um **Golden Emote** e a **Serialized Character Profile Promo**. Segundo a lista de recompensas da sua arte, tem 30 cases lacrados, 4.320 pacotes.

### Legend: Winnie-the-Pooh, 9.999 dólares {#legend}

![Arte da Koin Games do nível Legend: Winnie-the-Pooh, 9.999 dólares: trinta cases lacrados e dois slabs promo de Winnie-the-Pooh, um deles dourado](/media/kickstarter/legend.webp)

O nível mais alto: 30 cases lacrados, 4.320 pacotes, tudo o que vem em Myth e a **Serialized Signature Character Profile Promo**.

## O que todos os níveis incluem {#em-todos}

- **Todos os níveis**, Worthy incluído: o **Alpha Supporter Title** e o **Collector Pass permanente** de Origins TCG.
- **A partir de Aspirant**: a **Founder Collector Capsule** (avatar, verso de carta, um emote Founder, um slab Founder), o **Big Bob Commander** e o seu pacote de emotes.
- **A partir de Apprentice**: o **Golden Big Bob Commander**, o seu pacote de emotes e a **Alpha Alt Art Promo Box**.
- **A partir de Hero**: o **Alpha Gameboard**.

## Os exclusivos do Kickstarter {#exclusivos}

A Koin marca duas recompensas como **Kickstarter Exclusive**: o **Big Bob Commander**, em todos os níveis a partir de Aspirant, e o **Golden Big Bob Commander**, a partir de Apprentice. Cada um vem com o seu pacote de 3 emotes.

## Promos e slabs {#promos}

Os níveis mais altos acrescentam promos que não saem nos pacotes: a **Alpha Alt Art Promo Box** a partir de Apprentice, o **Golden Slab de Van Helsing** a partir de Hero, **Van Helsing e Rapunzel** a partir de Champion, o **Guaranteed Premium Alternate Art Promo Set** a partir de Icon e as promos numeradas de **Winnie-the-Pooh** em Myth e Legend.

## Todas as recompensas são digitais {#digitais}

Cada arte traz a mesma frase da Koin: "All Kickstarter rewards are a digital product", todas as recompensas do Kickstarter são produtos digitais. Pacotes, caixas e cases são itens do inventário do Steam que você pode abrir, manter lacrados ou trocar, segundo a página oficial da Koin, e a Alpha Edition nunca será reimpressa. As probabilidades oficiais de cada raridade estão na nossa [página do Kickstarter](/pt/kickstarter), e tudo sobre a campanha, com datas e fontes, no nosso [guia do Kickstarter](/pt/guides/origins-tcg-kickstarter).

## Como apoiar {#como-apoiar}

A nossa [página do Kickstarter](/pt/kickstarter) resume a Alpha Edition, e o botão dela leva você à campanha com o nosso link de indicação: se você apoiar a partir dali, a Koin Games paga uma comissão ao OriginsMeta, e o seu preço continua o mesmo. Se você fez o pré-cadastro como VIP, use o link VIP que a Koin enviou a você: o seu desconto de 15% está ligado a ele.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Quando a campanha termina e se algum nível tem um número limitado de apoiadores.
- Quando as recompensas chegam ao inventário do Steam.`,
    faq: [
      {
        q: "Quanto custa o nível mais barato do Kickstarter de Origins TCG?",
        a: "Worthy, por 24 dólares: um Alpha Booster Bundle lacrado de 6 pacotes, o Alpha Supporter Title e o Collector Pass permanente de Origins TCG.",
      },
      {
        q: "Quais níveis incluem uma caixa de boosters ou um case lacrados?",
        a: "Aspirant (99 dólares) tem uma caixa de 24 pacotes, e Apprentice (199 dólares), duas. A partir de Hero (499 dólares) há cases lacrados: um em Hero, dois em Champion, seis em Icon e trinta em Legend.",
      },
      {
        q: "As recompensas do Kickstarter são físicas?",
        a: "Não. Em cada arte dos níveis, a Koin Games escreve que todas as recompensas do Kickstarter são produtos digitais.",
      },
    ],
  },
  "crimson-cup-coachcrono-wins": {
    title: "CoachCrono vence a Crimson Cup de Origins TCG: três italianos entre os quatro finalistas",
    metaTitle: "CoachCrono vence a Crimson Cup de Origins TCG",
    description:
      "CoachCrono vence a Crimson Cup de Origins TCG pela chave dos perdedores: três italianos entre os quatro finalistas, os decks deles e o resumo do torneio.",
    summary:
      "CoachCrono venceu a Crimson Cup, o maior torneio de Origins TCG até agora: ele se recuperou pela chave dos perdedores e derrotou SouL na grande final, levando para casa a carta promo Dracula 1/1. Três dos quatro finalistas são italianos: CoachCrono, SouL e Felixnxx. Aqui estão a campanha dele, os decks das finais e o resumo de uma semana de torneio.",
    highlights: [
      { label: "CoachCrono é o campeão", text: "pela chave dos perdedores, 9-3 no dia das finais segundo a publicação oficial", anchor: "vitoria" },
      { label: "Três italianos de quatro", text: "CoachCrono, SouL e Felixnxx; o quarto finalista é OrdinaryHarry", anchor: "italianos" },
      { label: "Uma só derrota antes da grande final", text: "contra SouL, o jogador que ele depois venceu para ficar com o título", anchor: "campanha" },
      { label: "Pigs em todos os trios", text: "Three Not So Little Pigs nos quatro, Van Helsing em três", anchor: "decks" },
      { label: "Uma semana de torneio", text: "cinco classificatórias, playoffs em eliminação dupla e as finais ao vivo", anchor: "torneio" },
      { label: "O que ainda falta", text: "o placar da grande final e as tabelas da Koin dos playoffs e das finais", anchor: "o-que-nao-sabemos" },
    ],
    body: `## CoachCrono é o campeão da Crimson Cup {#vitoria}

Parabéns, Coach. No domingo, 25 de outubro, [CoachCrono](/pt/u/coachcrono) venceu a Crimson Cup, o torneio com que a Koin Games encerrou a semana do Steam Next Fest. Quem anunciou foi apix, da Koin Games, no Discord oficial ("Congrats to @CoachCrono for winning our Origins Crimson Cup"), e a publicação oficial de Origins TCG no X resume assim: ele veio da chave dos perdedores, com um 9-3 no dia ("going 9-3 today").

O prêmio é o da imagem oficial do vencedor: a carta promo Dracula 1/1, dois cases de caixas de boosters e 1.500 dólares. CoachCrono também é Creator no OriginsMeta: os canais e os decks dele estão no seu perfil.

## Três italianos entre os quatro finalistas {#italianos}

Quatro jogadores chegaram às finais e três deles são italianos: CoachCrono, SouL e Felixnxx. O quarto é OrdinaryHarry. Num torneio aberto a todos, com classificatórias nas Américas, na Europa e na Ásia, é um resultado enorme para a cena italiana de Origins TCG.

A classificação final, segundo a chave dos playoffs no Tourney Bot e o anúncio da Koin:

1. CoachCrono
2. SouL
3. Felixnxx
4. OrdinaryHarry

## Como ele chegou lá {#campanha}

Os playoffs do sábado, 24 de outubro, foram em eliminação dupla, com partidas em melhor de três: quem perde uma vez cai para a chave dos perdedores, quem perde duas vezes está fora. CoachCrono venceu as suas seis primeiras partidas na chave dos vencedores, uma delas contra agraveinstream, outro creator do OriginsMeta, e parou na semifinal contra SouL, 0-2. Dali em diante não perdeu mais: 2-1 contra eotboltyou para entrar entre os quatro, depois, nas finais, 2-0 contra OrdinaryHarry, 2-0 contra Felixnxx e a grande final vencida contra SouL, que até então não tinha perdido nenhuma partida.

Do outro lado, SouL passou pela chave dos vencedores sem derrotas, com um 2-1 contra Felixnxx na final dos vencedores. Felixnxx tinha vencido OrdinaryHarry por 2-1 na outra semifinal. Toda a campanha, partida por partida, está na nossa [chave dos playoffs](/pt/analytics/crimson-cup/playoffs).

## Os decks das finais {#decks}

A Koin publicou as listas dos quatro finalistas no dia das finais: a partir do top 4 as decklists ficam públicas, como dizem as regras. O trio vencedor de CoachCrono:

- [Three Not So Little Pigs](/pt/cards/three-not-so-little-pigs): Bullseye, Glinda, Golden Egg, Guy of Gisborne, Mind Palace, Mummy, Obliterate, Reinforcements, Sandman, Stroke of Midnight, Three Blind Mice, Trash for Treasure;
- [Van Helsing](/pt/cards/van-helsing): Ali Baba, Baby Bear, Bridge Troll, Dark Omen, First Aid, Forbidden Knowledge, Phuong Hoang, Puck, Searing Light, Shahrazad, Spellbook, Tin Woodman;
- [Legion of the Dead](/pt/cards/legion-of-the-dead): Asanbosam, Baby Bear, Boogeyman, Bridge Troll, Dark Omen, En Passant, Golden Egg, Morgiana, Mummy, Obliterate, Paul Bunyan, Trash for Treasure.

Os trios dos outros: SouL levou Merlin, Mulan e Three Not So Little Pigs; Felixnxx, Van Helsing, Legion of the Dead e Three Not So Little Pigs; OrdinaryHarry, Mulan, Van Helsing e Three Not So Little Pigs.

Alguns números das 12 listas. Three Not So Little Pigs está no trio dos quatro, Van Helsing em três, Legion of the Dead e [Mulan](/pt/cards/mulan) em dois, [Merlin](/pt/cards/merlin) em um: as outras seis Lendárias não chegaram às finais. [Baby Bear](/pt/cards/baby-bear) é a carta mais presente (7 decks de 12), seguida de Golden Egg, Mind Palace, Obliterate e Tin Woodman (6). As listas completas, com o código do jogo e o link para o deck builder, estão na nossa [página da Crimson Cup](/pt/analytics/crimson-cup#finals).

## O torneio em resumo {#torneio}

A Crimson Cup foi o maior torneio de todos os tempos da Koin Games, como apix o chamou: cinco classificatórias abertas a todos entre 19 e 22 de outubro (AMER #1, EMEA #1, AMER #2, APAC e EMEA #2), 32 classificados de cada uma mais 96 wild cards, playoffs com 256 vagas em 24 de outubro e as finais em 25 de outubro, tudo ao vivo. O formato era Conquest: três decks com pelo menos 8 cartas únicas diferentes entre cada par, uma fase de ban e decklists ocultas até o top 4. Prêmios no valor total de 10.000 dólares. As regras em detalhe estão nas nossas [regras da Crimson Cup](/pt/news/crimson-cup-format-check-in).

Nas quatro classificatórias com tabelas oficiais da Koin, Van Helsing foi sempre a Lendária mais banida (de 44,4% na AMER #1 a 55,1% na EMEA #2), Three Not So Little Pigs a mais levada e Baby Bear a carta mais usada. As finais mostraram o mesmo meta: Pigs em todos os trios, Van Helsing em três, Baby Bear em sete decks de doze. Todos os números das classificatórias estão na nossa [página da Crimson Cup](/pt/analytics/crimson-cup).

## O que ainda não sabemos {#o-que-nao-sabemos}

- O placar da grande final: no Tourney Bot ela ficou sem resultado e a Koin não o publicou; a publicação oficial só dá o 9-3 do dia.
- As tabelas dos playoffs e das finais (bans, decks levados, cartas mais usadas): a Koin as publicou no Discord oficial depois das classificatórias, mas para os playoffs e as finais ainda não. Quando chegarem, vão para a nossa página da Crimson Cup.`,
    faq: [
      {
        q: "Quem venceu a Crimson Cup de Origins TCG?",
        a: "CoachCrono, em 25 de outubro de 2026: ele se recuperou pela chave dos perdedores e derrotou SouL na grande final. Quem anunciou foram a Koin Games, no Discord oficial, e Origins TCG, no X.",
      },
      {
        q: "Com quais decks CoachCrono venceu a Crimson Cup?",
        a: "Three Not So Little Pigs, Van Helsing e Legion of the Dead, no formato Conquest. As três listas completas, com o código do jogo, estão na página da Crimson Cup do OriginsMeta.",
      },
      {
        q: "Quem foram os finalistas da Crimson Cup?",
        a: "CoachCrono (primeiro), SouL (segundo), Felixnxx (terceiro) e OrdinaryHarry (quarto). Três dos quatro são italianos: CoachCrono, SouL e Felixnxx.",
      },
      {
        q: "O que CoachCrono ganhou?",
        a: "A carta promo Dracula 1/1, dois cases de caixas de boosters e 1.500 dólares, segundo a imagem oficial do vencedor.",
      },
    ],
  },
  "crimson-cup-meta-report-emea-1-amer-2": {
    title: "Meta Report da Crimson Cup: Van Helsing ainda é a mais banida, King Arthur divide a Europa e as Américas",
    metaTitle: "Crimson Cup de Origins TCG: números da EMEA #1 e da AMER #2",
    description:
      "Crimson Cup de Origins TCG, EMEA #1 e AMER #2 nos números da Koin: Van Helsing banida em 51,1% e 48,4%, King Arthur 6,3% na Europa, 24% nas Américas.",
    summary:
      "A Koin Games publicou os números oficiais de mais duas classificatórias da Crimson Cup, a EMEA #1 e a AMER #2. Van Helsing é de novo a Lendária mais banida (51,1% e 48,4%), Three Not So Little Pigs de novo a mais levada e Baby Bear de novo a carta mais usada. A novidade é King Arthur: banida em 6,3% das vezes na Europa, em 24% nas Américas. A nossa página da Crimson Cup agora coloca todas as classificatórias lado a lado.",
    highlights: [
      { label: "Van Helsing, banida em todo lugar", text: "a mais banida nas três classificatórias, 51,1% na EMEA #1 e 48,4% na AMER #2", anchor: "bans" },
      { label: "King Arthur divide as regiões", text: "6,3% de bans na Europa, 22,7% e 24% nas duas classificatórias das Américas", anchor: "king-arthur" },
      { label: "Robin Hood agora dá medo", text: "de 11,8% na AMER #1 a quase um ban a cada cinco", anchor: "robin-hood" },
      { label: "Pigs, de novo a mais levada", text: "cerca de um quarto dos decks, e banida um pouco mais a cada vez", anchor: "levadas" },
      { label: "Baby Bear em primeiro nas três", text: "50,1% e 46,1%; Bagheera e Stroke of Midnight entram no top 20", anchor: "cartas" },
      { label: "Todas as classificatórias comparadas", text: "uma seção nova da nossa página da Crimson Cup", anchor: "pagina" },
    ],
    body: `## Mais duas classificatórias, as mesmas tabelas {#numeros}

Depois da EMEA #1 (20 de outubro) e da AMER #2 (21 de outubro), a Koin Games publicou no seu Discord oficial as mesmas duas tabelas da primeira classificatória: a fase de ban de cada Lendária e as 20 cartas mais usadas nos decks entregues. Com três classificatórias de cinco, os números já podem ser comparados: o que se mantém de uma classificatória para a outra e o que muda entre a Europa e as Américas. Sobre a primeira, a AMER #1, está o nosso [Meta Report de 20 de outubro](/pt/news/crimson-cup-meta-report-amer-1).

## Van Helsing em primeiro, Merlin em segundo, três de três {#bans}

O ban rate diz quantas vezes uma Lendária foi banida nas vezes em que um adversário a encontrou no ban (as listas ficam ocultas até o top 4, então no ban só se veem as Lendárias: [as regras](/pt/news/crimson-cup-format-check-in#listas)).

| Lendária | AMER #1 | EMEA #1 | AMER #2 |
|---|---|---|---|
| Van Helsing | 44,4% | 51,1% | 48,4% |
| Merlin | 42,2% | 48,6% | 47,5% |
| Three Not So Little Pigs | 32,8% | 34,9% | 36,1% |
| Dorothy | 23,1% | 10,0% | 33,3% |
| King Arthur | 22,7% | 6,3% | 24,0% |
| Robin Hood | 11,8% | 19,6% | 18,6% |
| Mulan | 20,3% | 15,3% | 14,0% |
| Legion of the Dead | 19,2% | 15,4% | 10,6% |
| Queen of Hearts | 21,0% | 8,0% | 12,0% |
| Dracula | 14,1% | 14,5% | 9,2% |
| Wicked Stepmother | 11,1% | 0% | 8,3% |

Van Helsing foi banida 139 vezes em 272 na EMEA #1 e 90 em 186 na AMER #2: na Europa, mais de uma vez a cada duas. Merlin é a segunda nas três classificatórias, mesmo estando em menos de um deck a cada dez. Dorothy e Wicked Stepmother foram vistas no ban menos de 30 vezes por classificatória (Dorothy, 9 vezes na AMER #2): os números delas oscilam muito e dizem pouco.

## King Arthur: banida nas Américas, quase nunca na Europa {#king-arthur}

A maior diferença entre as classificatórias é King Arthur: banida 15 vezes em 66 na AMER #1 (22,7%), 4 em 63 na EMEA #1 (6,3%) e 18 em 75 na AMER #2 (24,0%). As amostras são parecidas, então não é acaso: nas duas classificatórias das Américas os jogadores a baniram mais ou menos uma vez a cada quatro; na Europa, quase nunca. Queen of Hearts mostra uma diferença menor no mesmo sentido (21,0% e 12,0% nas Américas, 8,0% na Europa). A nossa leitura: nas Américas o deck de King Arthur dá mais medo; a EMEA #2 vai dizer se a Europa o vê de outro jeito.

## Robin Hood não é mais a menos temida {#robin-hood}

Depois da AMER #1, Robin Hood era a menos banida entre as Lendárias vistas pelo menos 30 vezes (11,8%). Nas duas classificatórias seguintes ela foi banida quase uma vez a cada cinco: 20 vezes em 102 na EMEA #1 e 8 em 43 na AMER #2. Agora as menos temidas são outras: King Arthur na Europa (6,3%), Dracula (9,2%) e Legion of the Dead (10,6%) na AMER #2. Legion é banida cada vez menos (19,2%, 15,4%, 10,6%) e continua em cerca de um deck a cada dez.

## Pigs, a mais levada, e banida um pouco mais a cada vez {#levadas}

Parcela dos decks da tabela da Koin com cada Lendária:

| Lendária | AMER #1 | EMEA #1 | AMER #2 |
|---|---|---|---|
| Three Not So Little Pigs | 23,3% | 23,4% | 24,0% |
| Van Helsing | 18,7% | 19,7% | 20,1% |
| Legion of the Dead | 9,3% | 9,7% | 9,8% |
| Merlin | 9,8% | 9,7% | 9,0% |
| Dracula | 7,4% | 5,8% | 7,2% |
| Mulan | 6,7% | 8,3% | 7,0% |
| King Arthur | 6,4% | 5,7% | 6,5% |
| Robin Hood | 7,2% | 7,7% | 6,5% |
| Queen of Hearts | 6,5% | 6,7% | 6,5% |
| Dorothy | 3,2% | 2,3% | 2,2% |
| Wicked Stepmother | 1,5% | 0,9% | 1,2% |

Three Not So Little Pigs está em quase um deck a cada quatro em todas as classificatórias (216 decks na EMEA #1, 214 na AMER #2), e o ban rate dela sobe a cada vez: 32,8%, 34,9%, 36,1%. Pigs e Van Helsing juntas estão em mais de quatro decks a cada dez. A ordem das outras quase não se mexe: o meta do torneio é estável.

## As cartas: Baby Bear em primeiro, 15 cartas sempre no top 20 {#cartas}

Parcela de todos os decks entregues que têm a carta, como a Koin a publica, na ordem da AMER #2. O traço quer dizer que a carta não está no top 20 daquela classificatória: não é zero, e não a estimamos.

| # | Carta | AMER #2 | EMEA #1 | AMER #1 |
|---|---|---|---|---|
| 1 | Baby Bear | 46,1% | 50,1% | 47,2% |
| 2 | Mind Palace | 33,8% | 33,0% | 31,7% |
| 3 | Spellbook | 32,5% | 32,5% | 32,4% |
| 4 | Roo | 31,3% | 32,6% | 33,7% |
| 5 | Trash for Treasure | 29,0% | 31,0% | 29,9% |
| 6 | Golden Egg | 27,9% | 29,3% | 30,2% |
| 7 | Ali Baba | 26,9% | 28,8% | 28,2% |
| 8 | Scarecrow | 25,9% | 25,6% | 22,1% |
| 9 | Dark Omen | 25,7% | 28,7% | 27,4% |
| 10 | Impundulu | 24,7% | 21,1% | 22,3% |
| 11 | Bagheera | 23,5% | 22,7% | — |
| 12 | Tin Woodman | 23,3% | 25,4% | 21,6% |
| 13 | Sandman | 23,2% | 22,8% | 23,9% |
| 14 | Mummy | 22,2% | 26,6% | 24,9% |
| 15 | Bullseye | 21,8% | — | 21,6% |
| 16 | Defense Matrix | 21,2% | — | 22,1% |
| 17 | Forbidden Knowledge | 21,1% | 23,2% | 22,3% |
| 18 | En Passant | 21,0% | 23,5% | 21,7% |
| 19 | Shahrazad | 20,8% | — | 20,3% |
| 20 | Stroke of Midnight | 20,5% | 23,1% | — |

Baby Bear é a carta mais usada nas três classificatórias, em metade dos decks na Europa (50,1%). Spellbook não se mexe (32,4%, 32,5%, 32,5%). Quinze cartas estão no top 20 de todas as classificatórias. Bagheera e Stroke of Midnight entraram na EMEA #1 e ficaram na AMER #2; na EMEA #1 o top 20 também tinha Obliterate (23,8%), Jekyll (21,2%) e Reinforcements (21,0%), que não estão na tabela da AMER #2.

## O que isso significa para a APAC e a EMEA #2 {#proximas}

As duas últimas classificatórias, APAC e EMEA #2, são jogadas em 22 de outubro. A nossa leitura:

- Van Helsing e Merlin são banidas quase uma vez a cada duas em todo lugar: quem as leva deve contar com jogar com os outros dois decks;
- Pigs é a Lendária mais levada e a que é banida cada vez mais: quanto mais a levam, mais ela atrai o ban;
- na Europa, até agora, King Arthur quase nunca foi banida: se a EMEA #2 confirmar, lá ela é a Lendária com mais chances de ficar na mesa.

## Todas as classificatórias comparadas {#pagina}

A nossa [página da Crimson Cup](/pt/analytics/crimson-cup) tem uma seção nova, [as classificatórias comparadas](/pt/analytics/crimson-cup#across): ban rate, decks levados e cartas mais usadas com uma coluna por classificatória, todas juntas e a variação de uma classificatória para a outra. A página de cada classificatória continua como estava, com a comparação com a ladder; as páginas das cartas, como [King Arthur](/pt/cards/king-arthur) e [Baby Bear](/pt/cards/baby-bear), mostram os números da última classificatória.

## De onde vêm os números {#fontes}

- As tabelas que a Koin Games publicou no [Discord oficial](https://discord.gg/originstcg) depois da EMEA #1 (lidas em 21 de outubro de 2026) e depois da AMER #2 (lidas em 22 de outubro de 2026).
- Para a AMER #1, as tabelas lidas em 20 de outubro de 2026, no nosso [primeiro Meta Report](/pt/news/crimson-cup-meta-report-amer-1).`,
    faq: [
      {
        q: "Qual é a Lendária mais banida nas classificatórias da Crimson Cup?",
        a: "Van Helsing, nas três classificatórias com números oficiais: 44,4% na AMER #1, 51,1% na EMEA #1 e 48,4% na AMER #2, segundo a Koin Games. Merlin é a segunda todas as vezes (42,2%, 48,6%, 47,5%).",
      },
      {
        q: "O meta da Crimson Cup é diferente na Europa e nas Américas?",
        a: "Em geral, não: são banidas e levadas as mesmas Lendárias, e Baby Bear é a carta mais usada em todo lugar. A exceção é King Arthur, banida em 6,3% das vezes na EMEA #1 contra 22,7% e 24,0% nas duas classificatórias das Américas.",
      },
      {
        q: "Onde vejo os números de cada classificatória da Crimson Cup?",
        a: "Na nossa página da Crimson Cup no Analytics: uma aba por classificatória, com as tabelas da Koin e a comparação com a ladder, e uma seção que coloca todas as classificatórias lado a lado.",
      },
    ],
  },
  "crimson-cup-meta-report-amer-1": {
    title: "Meta Report da Crimson Cup: Van Helsing a mais banida, Pigs a mais levada na AMER #1",
    metaTitle: "Meta Report da Crimson Cup de Origins TCG: AMER #1",
    description:
      "Crimson Cup de Origins TCG, a AMER #1 nos números oficiais da Koin: Van Helsing banida em 44,4%, Pigs em 168 decks, Baby Bear em 47,2% e a ladder.",
    summary:
      "A Koin Games publicou os primeiros números oficiais da Crimson Cup, da classificatória AMER #1: quais Lendárias foram banidas, quais os jogadores levaram e as cartas mais usadas. Van Helsing é a mais banida (44,4%), Three Not So Little Pigs a mais levada (168 decks) e Baby Bear está em 47,2% dos decks. Todos os números, classificatória por classificatória e ao lado da ladder, estão na nossa nova página da Crimson Cup.",
    highlights: [
      { label: "Van Helsing, a que se bane", text: "banida em 44,4% das vezes em que foi vista, Merlin logo atrás com 42,2%", anchor: "bans" },
      { label: "Pigs, a mais levada", text: "168 decks, 23,3% dos entregues, e mesmo assim banida em 32,8%", anchor: "levadas" },
      { label: "Robin Hood, a menos temida", text: "banida só em 11,8%, e mesmo assim entre as mais fortes na ladder", anchor: "robin-hood" },
      { label: "Baby Bear em quase metade dos decks", text: "47,2%, depois Roo, Spellbook e Mind Palace", anchor: "cartas" },
      { label: "Torneio contra ladder", text: "Pigs e Van Helsing levadas mais do que são jogadas, Legion o contrário", anchor: "ladder" },
      { label: "Uma página para a Crimson Cup", text: "os números da Koin classificatória por classificatória, no Analytics e nas páginas das cartas", anchor: "pagina" },
    ],
    body: `## Os números que a Koin publicou {#numeros}

Depois da primeira classificatória da Crimson Cup, a AMER #1 de 19 de outubro, a Koin Games publicou no seu Discord oficial duas tabelas: a fase de ban de cada Lendária e as cartas mais usadas nos decks entregues. São totais: as listas ficam ocultas até o top 4 ([as regras](/pt/news/crimson-cup-format-check-in#listas)), então não mostram as listas individuais, mas dizem o que os jogadores temeram e em que confiaram. Reunimos esses números, ao lado da ladder, numa página nova: [os números da Crimson Cup](/pt/analytics/crimson-cup).

## O ban: primeiro Van Helsing, logo atrás Merlin {#bans}

Na Crimson Cup você só vê as três Lendárias do adversário e depois bane um dos decks dele. O ban rate diz quantas vezes uma Lendária foi banida nas vezes em que um adversário a encontrou no ban.

| Lendária | Ban rate | Banida / vista | Decks | Rodada mais avançada |
|---|---|---|---|---|
| Van Helsing | 44,4% | 96/216 | 135 | 4 |
| Merlin | 42,2% | 38/90 | 71 | 4 |
| Three Not So Little Pigs | 32,8% | 86/262 | 168 | 4 |
| Dorothy | 23,1% | 6/26 | 23 | 4 |
| King Arthur | 22,7% | 15/66 | 46 | 4 |
| Queen of Hearts | 21,0% | 13/62 | 47 | 4 |
| Mulan | 20,3% | 13/64 | 48 | 4 |
| Legion of the Dead | 19,2% | 19/99 | 67 | 4 |
| Dracula | 14,1% | 9/64 | 53 | 4 |
| Robin Hood | 11,8% | 8/68 | 52 | 4 |
| Wicked Stepmother | 11,1% | 1/9 | 11 | 3 |

Van Helsing foi banida quase uma vez a cada duas. A surpresa é Merlin: levada muito menos (71 decks), mas quando aparecia era banida em 42,2% das vezes, mesmo vencendo 48,1% na ladder. Dez Lendárias de onze tiveram um deck na rodada 4, a dos 32 classificados: só Wicked Stepmother parou na rodada 3.

## Pigs, a mais levada {#levadas}

Three Not So Little Pigs está em 168 decks, 23,3% dos contados na tabela da Koin: quase um deck a cada quatro, mais do que qualquer outra Lendária. Mesmo assim é banida em 32,8% das vezes, então quem a leva muitas vezes precisa vencer com os outros dois. Depois vem Van Helsing com 135 decks (18,7%), então Merlin (71) e Legion of the Dead (67); lá embaixo, Dorothy (23) e Wicked Stepmother (11).

## Robin Hood, a menos temida {#robin-hood}

Robin Hood é a menos banida entre as Lendárias vistas pelo menos 30 vezes: 8 bans em 68, 11,8%. E mesmo assim, na ladder, é uma das três mais fortes: vence 60,6%, ao lado de Pigs (60,7%) e Van Helsing (59,8%), e no nosso [Meta Report de 19 de outubro](/pt/news/meta-report-2026-10-19#triangulo) era a que vence Van Helsing. No torneio foi menos levada (52 decks, 7,2%) e quase nunca banida. A nossa leitura: neste momento é a Lendária que mais vezes fica na mesa.

## As cartas em quase metade dos decks {#cartas}

Parcela de todos os decks entregues que têm a carta, como a Koin publicou: conta todos os inscritos, não só quem jogou uma partida.

| # | Carta | Parcela dos decks | Decks |
|---|---|---|---|
| 1 | Baby Bear | 47,2% | 341 |
| 2 | Roo | 33,7% | 244 |
| 3 | Spellbook | 32,4% | 234 |
| 4 | Mind Palace | 31,7% | 229 |
| 5 | Golden Egg | 30,2% | 218 |
| 6 | Trash for Treasure | 29,9% | 216 |
| 7 | Ali Baba | 28,2% | 204 |
| 8 | Dark Omen | 27,4% | 198 |
| 9 | Mummy | 24,9% | 180 |
| 10 | Sandman | 23,9% | 173 |
| 11 | Impundulu | 22,3% | 161 |
| 12 | Forbidden Knowledge | 22,3% | 161 |
| 13 | Scarecrow | 22,1% | 160 |
| 14 | Defense Matrix | 22,1% | 160 |
| 15 | En Passant | 21,7% | 157 |
| 16 | Bullseye | 21,6% | 156 |
| 17 | Tin Woodman | 21,6% | 156 |
| 18 | Reinforcements | 21,3% | 154 |
| 19 | Obliterate | 20,9% | 151 |
| 20 | Shahrazad | 20,3% | 147 |

Baby Bear já era a carta mais usada do patch 0.7 na ladder, e no torneio está em quase metade dos decks. A Koin publica as 20 primeiras: as outras cartas não estão na tabela e não as estimamos.

## Torneio contra ladder {#ladder}

Ao lado da ladder, isto é, das partidas registradas com o OriginsMeta Tracker no patch 0.7 (lidas em 20 de outubro), as diferenças dizem em que os jogadores confiam quando importa:

- **Pigs e Van Helsing** são levadas ao torneio mais do que são jogadas na ladder: 23,3% dos decks contra 17,4% das aparições na ladder, e 18,7% contra 13,2%.
- **Legion of the Dead** vai ao contrário: 15,3% na ladder, 9,3% dos decks do torneio; Dracula, 10,6% contra 7,4%.
- Entre as cartas, quem mais cai é **Obliterate** (34,9% na ladder, 20,9% no torneio), **Golden Egg** e **Mummy**; sobem **Shahrazad** e **Scarecrow**. As duas medidas são diferentes (decks entregues, partidas registradas), então vale mais comparar as cartas entre si do que cada diferença isolada.

## O que isso muda para as próximas classificatórias {#proximas}

A nossa leitura para EMEA #1, AMER #2, APAC e EMEA #2:

- levar Van Helsing ou Pigs é contar com um ban, quase uma vez a cada duas com Van Helsing: o terceiro deck pesa tanto quanto os dois primeiros;
- Robin Hood é pouco banida e na ladder vence Van Helsing: é a Lendária com mais chances de ficar na mesa;
- Merlin atrai bans muito além dos seus resultados na ladder: num trio, ela pode tirar o ban dos seus outros dois decks.

## Uma página para a Crimson Cup {#pagina}

A partir de hoje o Analytics tem uma [página da Crimson Cup](/pt/analytics/crimson-cup) com os números oficiais da Koin classificatória por classificatória: ban rate, decks, cartas mais usadas e a comparação com a ladder. As páginas das Lendárias e das cartas mais usadas também mostram os seus números da Crimson Cup, como [Van Helsing](/pt/cards/van-helsing) e [Baby Bear](/pt/cards/baby-bear). Acrescentamos cada classificatória quando a Koin publica os números dela.

## De onde vem {#fontes}

- As tabelas que a Koin Games publicou no [Discord oficial](https://discord.gg/originstcg) depois da classificatória AMER #1, lidas em 20 de outubro de 2026.
- A ladder: partidas registradas com o OriginsMeta Tracker no patch 0.7, normais e ranqueadas juntas, lidas na nossa [página da Crimson Cup](/pt/analytics/crimson-cup) em 20 de outubro de 2026.`,
    faq: [
      {
        q: "Qual é a Lendária mais banida da Crimson Cup?",
        a: "Van Helsing: na classificatória AMER #1 de 19 de outubro de 2026 os adversários a baniram 96 vezes em 216 (44,4%), segundo os números oficiais da Koin Games. Em seguida vêm Merlin com 42,2% e Three Not So Little Pigs com 32,8%.",
      },
      {
        q: "Quais são as cartas mais usadas da Crimson Cup?",
        a: "Baby Bear, em 47,2% dos decks entregues para a AMER #1, depois Roo (33,7%), Spellbook (32,4%), Mind Palace (31,7%) e Golden Egg (30,2%). A Koin publica as 20 primeiras.",
      },
      {
        q: "As listas da Crimson Cup são públicas?",
        a: "Ainda não: elas ficam ocultas até o top 4. A Koin publica totais (bans, Lendárias e cartas mais usadas), que reunimos classificatória por classificatória na nossa página da Crimson Cup no Analytics.",
      },
    ],
  },
  "meta-report-2026-10-19": {
    title: "Meta Report de 19 de outubro: Pigs, Van Helsing e Robin Hood no topo do patch 0.7 no início da Crimson Cup",
    metaTitle: "Meta Report de Origins TCG de 19 de outubro: o meta",
    description:
      "O meta de Origins TCG em 19 de outubro com 2.478 partidas: o triângulo Pigs, Van Helsing e Robin Hood, os melhores arquétipos e cartas e o Conquest.",
    summary:
      "Nosso primeiro Meta Report, que vai sair toda segunda-feira: o estado do patch 0.7 a partir das 2.478 partidas registradas com o OriginsMeta Tracker, no dia em que começam as classificatórias da Crimson Cup. Três Lendárias vencem perto de 60% e se derrotam em círculo, o Controle é o arquétipo mais jogado e o Descarte o que mais vence, e nenhum patch de balanceamento vai chegar antes do torneio.",
    highlights: [
      { label: "Três Lendárias no topo", text: "Pigs 61,2%, Van Helsing 61,0%, Robin Hood 59,9%", anchor: "lendarias" },
      { label: "Um triângulo, não um rei", text: "Van Helsing vence Pigs, Pigs vence Robin Hood, Robin Hood vence Van Helsing", anchor: "triangulo" },
      { label: "Dracula e Legion, duas medidas", text: "abaixo de 50% contando os dois lados, bem mais alto para quem as registra", anchor: "duas-medidas" },
      { label: "Arquétipos e cartas", text: "o Controle é o mais jogado, Descarte e Swarm vencem mais, Obliterate fecha as partidas", anchor: "arquetipos" },
      { label: "Nenhum patch antes da Crimson Cup", text: "e o que os números dizem para os seus três decks do Conquest", anchor: "crimson-cup" },
    ],
    body: `## O que é o Meta Report {#meta-report}

A partir de hoje, toda segunda-feira, olhamos como o meta de Origins TCG está se movendo: quais Lendárias vencem, quais arquétipos e cartas estão subindo e o que os patches mudam. Os números vêm da nossa [página Analytics](/pt/analytics), feita com as partidas que os jogadores registram com o [OriginsMeta Tracker](/pt/tracker); as leituras são nossas, escritas com o que sabemos do jogo.

Esta é a edição zero, o ponto de partida: patch 0.7, com **2.478 partidas** registradas, normais e ranqueadas juntas. Na próxima segunda-feira vamos comparar com estes números.

## Três Lendárias no topo {#lendarias}

| Lendária | Win rate | Partidas |
|---|---|---|
| Three Not So Little Pigs | 61,2% | 709 |
| Van Helsing | 61,0% | 575 |
| Robin Hood | 59,9% | 362 |
| Queen of Hearts | 50,3% | 306 |
| Merlin | 45,9% | 368 |
| Legion of the Dead | 43,6% | 617 |
| Dracula | 43,3% | 436 |
| Mulan | 42,3% | 293 |
| King Arthur | 36,5% | 197 |
| Wicked Stepmother | 28,6% | 105 |
| Dorothy | 20,0% | 85 |

Aqui contam os dois lados de cada partida, então a média é 50%. Pigs, Van Helsing e Robin Hood continuam acima de 50% mesmo no ponto mais baixo da sua faixa provável; Queen of Hearts está exatamente na linha. Lá embaixo, as duas cartas que a Koin fortaleceu em 21 de setembro, Wicked Stepmother e Dorothy, ainda não bastam para fazer seus decks funcionarem. Tudo sobre cada Lendária está no nosso [guia das Lendárias](/pt/guides/origins-tcg-legendaries).

## Um triângulo, não um rei {#triangulo}

As três do topo não dominam umas às outras, elas se derrotam em círculo:

- **Van Helsing vence Pigs**, 56% das partidas entre elas;
- **Pigs vence Robin Hood**, 54% (28–33 do lado de Robin Hood em 61 partidas);
- **Robin Hood vence Van Helsing**, 55%.

Robin Hood também é o deck do confronto mais desequilibrado do patch: **26 vitórias em 30 contra Dracula**. Uma leitura nossa: não existe um melhor deck para copiar, existe um círculo para escolher, e isso pesa muito em um formato de três decks.

## Dracula e Legion: duas medidas que não batem {#duas-medidas}

Dracula (43,3%) e Legion of the Dead (43,6%) estão entre as mais jogadas e, contando os dois lados, abaixo de 50%. Mas, se olhamos só os decks de quem registra as próprias partidas, as mesmas duas Lendárias vencem bem mais: em 18 de outubro Dracula estava com 75,9% e Legion com 74,0% desse lado. Até a versão 0.4.7 de 14 de outubro, o Tracker também registrava as partidas contra bots, e Dracula é o chefe das missões da demo: parte dessas "derrotas de Dracula" provavelmente eram bots. Enquanto não limparmos a amostra, nenhuma das duas medidas pode ser lida sozinha, e não vamos dizer que esses dois decks são fracos.

## Arquétipos e cartas {#arquetipos}

Arquétipos e cartas contam só os decks de quem registra, que vence 66,0% das suas partidas: eles se leem uns contra os outros, não contra 50%.

- O **Controle** é o arquétipo mais jogado (38% das partidas) e vence 66,7%, bem na média.
- O **Descarte** (75,7%, 210 partidas) e o **Swarm** (75,6%, 127) são os que mais vencem; o **Midrange** (63,1%, 33% das partidas) e o **Combo** (61,4%) ficam abaixo.
- **Baby Bear** está em 53% dos decks registrados: a carta mais jogada do patch.
- **Obliterate**, quando é jogada, vence 87,3% das vezes, por volta da rodada 8: é a carta que fecha as partidas.
- **Wicked Stepsisters** passa de 26,7% no deck para 64,5% quando é jogada: uma carta situacional que vence quando encontra o seu momento, não uma carta fraca.

## Patches: nada de novo antes da Crimson Cup {#patch}

O patch 0.7 de 29 de setembro é o último de balanceamento antes do torneio, e a [demo 0.7.1 de 15 de outubro](/pt/news/demo-patch-notes-0-7-1) trouxe a ranqueada, mas nenhuma mudança de balanceamento, então as partidas dela contam como 0.7. No AMA de 2 de outubro, a Koin disse que as cartas não serão mexidas antes da Crimson Cup: se aparecer um problema grave, a carta é banida. O meta que descrevemos aqui é, portanto, o do torneio.

## O que isso significa para a Crimson Cup {#crimson-cup}

A nossa leitura para quem leva três decks ao [Conquest](/pt/guides/origins-tcg-conquest), em que o oponente bane um:

- dois do triângulo são uma base sólida, mas, seja qual for a dupla que você levar, uma das três vence uma das suas;
- o terceiro deck cobre esse buraco: contra Pigs, Van Helsing; contra Van Helsing, Robin Hood;
- o ban é a decisão que mais pesa: procure o deck dele que vence dois dos seus, não o mais forte em termos absolutos.

O calendário das classificatórias e onde assisti-las estão no [artigo de hoje](/pt/news/crimson-cup-qualifiers-where-to-watch).

## Como lemos os números {#metodo}

- Fonte: partidas registradas com o OriginsMeta Tracker no patch 0.7, normais e ranqueadas juntas; lidas em 19 de outubro de 2026.
- Lendárias e confrontos contam os dois jogadores; decks, arquétipos e cartas só quem registra.
- As classificações usam o win rate prudente, a borda inferior da faixa provável, assim 300 partidas contam mais que 30.
- Todos os números estão na [página Analytics](/pt/analytics), atualizada a cada cinco minutos. Se você joga, registre as suas partidas: quanto mais houver, mais fiel será o report da próxima segunda-feira.`,
    faq: [
      {
        q: "Qual é a Lendária mais forte de Origins TCG agora?",
        a: "Em 19 de outubro de 2026, no patch 0.7, três Lendárias vencem perto de 60% contando os dois lados de cada partida: Three Not So Little Pigs (61,2%), Van Helsing (61,0%) e Robin Hood (59,9%). Elas se derrotam em círculo, então nenhuma é a melhor contra todas.",
      },
      {
        q: "De onde vêm os números do Meta Report?",
        a: "Das partidas que os jogadores registram com o OriginsMeta Tracker, o nosso app para Windows, mostradas na página Analytics do OriginsMeta. Lendárias e confrontos contam os dois jogadores; decks, arquétipos e cartas contam só quem registra.",
      },
      {
        q: "Vai haver um patch de balanceamento antes da Crimson Cup?",
        a: "Não. O patch 0.7 de 29 de setembro de 2026 é o último de balanceamento antes do torneio, e a Koin disse que as cartas não serão mexidas antes da Crimson Cup: uma carta com um problema grave seria banida.",
      },
    ],
  },
  "crimson-cup-qualifiers-where-to-watch": {
    title: "Classificatórias da Crimson Cup: datas e horários, onde assistir e o Broadcasting OM para quem transmite",
    metaTitle: "Crimson Cup de Origins TCG: datas e onde assistir",
    description:
      "Classificatórias da Crimson Cup de Origins TCG de 19 a 22 de outubro: datas, horários, check-in, onde assistir na Twitch e o Broadcasting OM, nosso overlay.",
    summary:
      "A Crimson Cup começa hoje à noite, 19 de outubro, com a classificatória AMER às 19:00 EST: cinco classificatórias até 22 de outubro, depois os playoffs no dia 24 e as finais no dia 25. A Koin Games transmite todos os eventos no seu canal oficial da Twitch, que também aparece na página inicial do OriginsMeta enquanto está ao vivo, e qualquer pessoa pode fazer co-stream. Para quem faz, criamos o Broadcasting OM: um overlay gratuito para o OBS com nomes, placar, os três decks e as cartas que restam em cada lista.",
    highlights: [
      { label: "Cinco classificatórias, de 19 a 22 de outubro", text: "a primeira é AMER hoje às 19:00 EST, a última EMEA na quinta-feira às 19:00 CEST", anchor: "calendario" },
      { label: "Check-in e inscrições", text: "o check-in abre duas horas antes e fecha cinco minutos antes do início, junto com os seus decks", anchor: "check-in" },
      { label: "Onde assistir", text: "o canal oficial da Koin na Twitch, na nossa página inicial enquanto está ao vivo, e os co-streams dos creators", anchor: "onde-assistir" },
      { label: "Broadcasting OM", text: "o nosso overlay gratuito para transmitir uma partida: nomes, placar, três decks, cartas restantes, patrocinadores", anchor: "broadcasting-om" },
      { label: "Como configurar no OBS", text: "um painel de controle e uma fonte de navegador, em cinco minutos", anchor: "obs" },
    ],
    body: `## Datas e horários das classificatórias {#calendario}

A Crimson Cup (Copa Crimson no jogo), o torneio da Koin Games para o Steam Next Fest, começa hoje à noite. São cinco classificatórias, cada uma com 512 vagas, abertas a todos, de qualquer lugar do mundo, e 32 jogadores avançam de cada uma:

| Dia | Horário oficial | Região |
|---|---|---|
| Segunda-feira, 19 de outubro | 19:00 EST | AMER (adicionada em 5 de outubro) |
| Terça-feira, 20 de outubro | 19:00 CEST | EMEA |
| Quarta-feira, 21 de outubro | 21:00 EST | AMER |
| Quinta-feira, 22 de outubro | 19:00 SGT | APAC |
| Quinta-feira, 22 de outubro | 19:00 CEST | EMEA (adicionada em 5 de outubro, fecha as classificatórias) |

Aos 160 classificados se juntam 96 wild cards: 256 jogadores nos **playoffs de sábado, 24 de outubro, às 10:00 EST** (16:00 CEST, 22:00 SGT), e quatro deles chegam às **finais de domingo, 25 de outubro, às 10:00 EST**. Os horários são os da arte oficial da Koin, sem conversões nossas. A premiação, com a carta promocional 1/1 de Dracula, está no nosso [artigo sobre prêmios e classificatórias](/pt/news/crimson-cup-prizepool-qualifiers#premios).

## Check-in, inscrições e formato {#check-in}

- As **inscrições** são feitas no [Discord oficial](https://discord.gg/originstcg). Você pode se inscrever em mais de uma classificatória, mas a Koin pede que você se inscreva só naquelas em que realmente pode estar.
- O **check-in** abre duas horas antes de cada classificatória e fecha cinco minutos antes do início, junto com o envio dos decks: quem perde o check-in não joga ([as regras](/pt/news/crimson-cup-format-check-in#check-in)).
- **Formato**: [Conquest](/pt/guides/origins-tcg-conquest) com três decks, partidas em melhor de três, decklists ocultas até o top 4 (no ban você só vê a Lendária), grande final em melhor de cinco. Sete locais estão fora do pool: a lista está no [artigo da premiação](/pt/news/crimson-cup-prizepool-qualifiers#locais).
- A página 8 do regulamento trata de problemas técnicos e do acompanhamento dos decks: leia antes da sua primeira partida ([o que mudou em 14 de outubro](/pt/news/playtest-closing-crimson-cup-twitch#regulamento)).

Se você ainda está escolhendo os seus três decks, comece pelos [decks de torneio](/pt/decks/tournament) e pelo [deck builder](/pt/deck-builder), que verifica a regra do Conquest para você.

## Onde assistir às partidas {#onde-assistir}

- **O canal oficial da Koin na Twitch**, [twitch.tv/originstcg](https://www.twitch.tv/originstcg): a Koin anunciou em 14 de outubro que vai transmitir ali todos os eventos da Crimson Cup.
- **A [página inicial](/pt) do OriginsMeta**: enquanto o canal oficial está ao vivo em Origins TCG, a transmissão oficial ocupa o lugar do nosso slider, que volta quando a transmissão termina.
- **Os co-streams dos creators**: a Koin permite que qualquer pessoa faça co-stream da Crimson Cup ou transmita as próprias partidas. Na nossa [página Ao vivo](/pt/live) você encontra os creators que estão ao vivo em Origins TCG agora, com o player de cada um.

## Broadcasting OM: o nosso overlay para transmitir uma partida {#broadcasting-om}

Se você vai fazer co-stream da Crimson Cup, ou narrar um torneio seu, o OriginsMeta oferece um overlay gráfico gratuito para colocar sobre o jogo: o **Broadcasting OM**. Ele tem duas páginas:

- o **painel de controle**, [originsmeta.com/broadcast](https://originsmeta.com/broadcast), onde você preenche a partida;
- o **overlay**, [originsmeta.com/broadcast/live](https://originsmeta.com/broadcast/live), com fundo transparente, feito para uma fonte de navegador do OBS em 1920 × 1080.

O que ele mostra na transmissão:

- as **placas com os nomes dos dois jogadores**, com Deck 1, 2 e 3 e um ponto no deck em jogo;
- o **placar da série**, com o nome do torneio, a fase (classificatória, playoffs, finais) e o formato (Bo1, Bo3, Bo5);
- as **decklists**, à esquerda, à direita ou ocultas, com as **cópias restantes** de cada carta: no painel de controle, um clique em uma carta marca uma cópia como jogada, e "Next game" devolve todas;
- a **carta inteira ao passar o mouse**, com custo, poder, vida, tipo e texto no idioma do overlay (inglês, italiano, espanhol ou francês), e um botão **Copy deck** com o código do jogo;
- um **espaço para patrocinadores** opcional, que se alterna com o placar (20 segundos de placar e 7 de patrocinador por padrão, ambos ajustáveis), com até três logos ou banners para enviar;
- a frase "não afiliado à Koin Games", sempre na tela.

A partida pode ser preenchida de quatro jeitos: com a tag de um torneio do [organizador de torneios do OriginsMeta](/pt/tournaments) (OM-XXXX), com o link de um [deck de torneio](/pt/decks/tournament) publicado no site, colando o código do deck do jogo ou à mão. "Demo match" carrega um exemplo para testar.

**Uma regra da Crimson Cup para respeitar**: as decklists ficam ocultas até o top 4. Até lá, mantenha as listas ocultas e use só as placas com os nomes e o placar; a partir do top 4 você pode mostrá-las.

## Como configurar no OBS {#obs}

1. Abra [originsmeta.com/broadcast](https://originsmeta.com/broadcast) como dock no OBS: Docks → Custom Browser Docks, cole o endereço.
2. Adicione o overlay como fonte: Fontes → + → Navegador, endereço [originsmeta.com/broadcast/live](https://originsmeta.com/broadcast/live), largura 1920, altura 1080, acima da captura do jogo.
3. Preencha a partida no dock: o overlay se atualiza na hora, porque os dois estão no mesmo OBS.

Se o overlay roda em outro lugar (outro PC, um co-narrador), copie o endereço do overlay no painel de controle: ele leva o estado daquele momento, então copie de novo depois de cada mudança. Para os decks das suas próprias partidas também existem o comando de chat !deck e o overlay do deck, explicados no nosso [guia para transmissões](/pt/guides/streaming-tools).

## Ainda em teste: o que falta {#em-teste}

O Broadcasting OM é uma primeira versão, lançada a tempo da Crimson Cup. Nada fica salvo nos nossos servidores: o estado, imagens dos patrocinadores incluídas, fica no seu navegador. Os espectadores na Twitch ainda não podem clicar no overlay (isso precisa de uma extensão da Twitch, que virá depois), e placar e cópias são atualizados à mão no painel de controle. Se você usar durante as classificatórias, conte o que falta no [nosso Discord](https://discord.gg/54EctHTZzM).

## De onde vem {#fontes}

- O post da Koin Games no Steam de 5 de outubro de 2026, ["Prizepool announcement & key update to our biggest tournament ever"](https://store.steampowered.com/news/app/4429430/view/1845383656394214), e a sua arte oficial com o calendário.
- As regras anunciadas no [Discord oficial](https://discord.gg/originstcg) em 24 de setembro e o anúncio da Twitch de 14 de outubro de 2026.
- O Broadcasting OM é uma ferramenta do OriginsMeta, não da Koin Games.`,
    faq: [
      {
        q: "Quando são as classificatórias da Crimson Cup?",
        a: "Cinco classificatórias de 19 a 22 de outubro de 2026: AMER na segunda-feira, 19, às 19:00 EST, EMEA na terça-feira, 20, às 19:00 CEST, AMER na quarta-feira, 21, às 21:00 EST, APAC na quinta-feira, 22, às 19:00 SGT e EMEA na quinta-feira, 22, às 19:00 CEST. Playoffs em 24 de outubro e finais em 25 de outubro, ambos às 10:00 EST.",
      },
      {
        q: "Onde posso assistir à Crimson Cup?",
        a: "No canal oficial da Koin Games na Twitch, twitch.tv/originstcg, que transmite todos os eventos; enquanto ele está ao vivo, a transmissão também aparece na página inicial do OriginsMeta. Os creators podem fazer co-stream, e a página Ao vivo do OriginsMeta lista os que estão ao vivo em Origins TCG.",
      },
      {
        q: "O que é o Broadcasting OM?",
        a: "Um overlay gratuito do OriginsMeta para transmitir uma partida de Origins TCG no OBS: nomes, placar da série, os três decks com as cartas restantes, prévia das cartas, código do deck e espaço para patrocinadores. Você preenche em originsmeta.com/broadcast e adiciona originsmeta.com/broadcast/live como fonte de navegador. Não é uma ferramenta da Koin Games.",
      },
    ],
  },
  "demo-patch-notes-0-7-1": {
    title: "Demo 0.7.1 de Origins TCG: o modo ranqueado chega antes do Steam Next Fest, com cerca de 100 bugs corrigidos",
    metaTitle: "Demo 0.7.1 de Origins TCG: chega o modo ranqueado",
    description:
      "Demo 0.7.1 de Origins TCG de 15 de outubro: a ranqueada abre quatro dias antes do Steam Next Fest, você vê o mulligan do oponente e há cerca de 100 correções.",
    summary:
      "Em 15 de outubro, a Koin Games atualizou a demo de Origins TCG no Steam para a versão 0.7.1, no dia em que o playtest fechou. A grande novidade é o modo ranqueado, quatro dias antes do Steam Next Fest: por enquanto a escada para no Grandmaster. A atualização também traz uma nova tela inicial e novos tapetes de jogo, mostra quantas cartas o seu oponente trocou no mulligan e corrige cerca de 100 bugs. Não há mudanças de balanceamento: as estatísticas das cartas continuam as do patch 0.7.",
    highlights: [
      { label: "O modo ranqueado chegou", text: "quatro dias antes do Steam Next Fest; por enquanto a escada para no Grandmaster", anchor: "ranqueada" },
      { label: "Missões na ranqueada ou em PvE", text: "você escolhe onde completá-las", anchor: "missoes" },
      { label: "O mulligan do oponente", text: "você vê quantas cartas ele trocou", anchor: "mulligan-do-oponente" },
      { label: "Nova tela inicial e tapetes de jogo", text: "ainda em construção, com uma pista sobre o futuro", anchor: "tela-inicial-tapetes" },
      { label: "O seu idioma, bots mais rápidos, cerca de 100 correções", text: "mais uma busca mais esperta na coleção e vozes novas", anchor: "melhorias" },
      { label: "Problemas conhecidos", text: "velocidade do jogo, visuais do grading ainda ausentes, traduções em andamento", anchor: "problemas-conhecidos" },
      { label: "Nenhuma mudança de balanceamento", text: "as estatísticas das cartas no OriginsMeta não mudam", anchor: "o-que-nao-muda" },
    ],
    body: `## Uma pequena atualização antes do Steam Next Fest {#atualizacao}

Em 15 de outubro, a Koin Games atualizou a demo principal de Origins TCG no Steam para a versão 0.7.1. O post no Steam, com o título "Ranked is here!", saiu às 20:52 UTC; o número da versão está na imagem oficial da atualização, "Steam Demo Update 0.7.1". "Esta atualização é pequena", escreve a equipe, mas ela quis colocar na demo algumas correções e recursos de qualidade de vida antes do Steam Next Fest, que começa em 19 de outubro.

Ela chega no mesmo dia em que o playtest fechou ([nosso artigo](/pt/news/playtest-closing-crimson-cup-twitch)): de agora em diante a demo é a única build para jogar, e também é a build da Crimson Cup ([nosso guia do Next Fest e do torneio](/pt/guides/steam-next-fest-2026)). Várias mudanças são as que o playtest recebeu com a [versão 0.7.1 de 8 de outubro](/pt/news/playtest-patch-notes-0-7-1); a ranqueada, a nova tela inicial, os tapetes de jogo e o idioma na abertura são novos.

## O modo ranqueado chegou {#ranqueada}

"Já se passaram 84 anos... mas o modo ranqueado finalmente chegou!", escreve a equipe. Você sobe na escada e ganha prêmios, junto com "a dura constatação de que todo mundo acima de você é, de algum jeito, melhor neste jogo". Por enquanto a escada para no Grandmaster, a divisão mais alta, e a Koin diz que vai "abrir essas portas em breve".

Em 21 de setembro a Koin tinha escrito que a ranqueada seria ligada com o início do Steam Next Fest: ela chegou quatro dias antes. No AMA de 2 de outubro, a equipe tinha dado datas "escritas a lápis": uma temporada de 19 de outubro a 4 de dezembro e um ranking Grandmaster fechado durante o festival e aberto a partir de 27 de outubro, para que todos comecem ao mesmo tempo ([nosso artigo](/pt/news/building-origins-ama-design-balance#ranqueada)). As notas do patch confirmam que o Grandmaster está fechado por enquanto, mas não dizem se a temporada conta a partir de hoje ou começa em 19 de outubro. Como a ranqueada funciona, divisões e Pontos de Vitória incluídos, está no [nosso guia da ranqueada](/pt/guides/origins-tcg-ranked).

### Missões na ranqueada ou em PvE {#missoes}

As missões agora podem ser completadas em PvE, pela seção Missões, ou em PvP, pela ranqueada: você escolhe. É a mesma escolha que o playtest recebeu em 8 de outubro, depois que a build de 1º de outubro tinha deixado as missões só em PvE.

## As novidades {#novidades}

### O mulligan do oponente {#mulligan-do-oponente}

Durante a fase de mulligan, agora você vê quantas cartas o seu oponente trocou. Os jogadores pediram isso no Discord, e a equipe diz que a ideia era tão boa que a implementou já no dia seguinte.

### Nova tela inicial e tapetes de jogo {#tela-inicial-tapetes}

- **Tela inicial:** "um bom número" de melhorias na interface. A equipe diz que ainda está em construção.
- **Tapetes de jogo:** a tela inicial e a partida têm um tapete novo. "Ah, o que será que isso pode significar no futuro?", acrescenta a equipe, sem dizer mais nada.

### Commanders, tabuleiro e introdução {#commanders-tabuleiro}

- Os **Commanders**, como as notas os chamam, agora dizem uma fala e mostram a sua placa com o nome quando você os inspeciona.
- **Efeitos no tabuleiro:** clicar pelo tabuleiro dispara efeitos visuais e sonoros. Os dois são provisórios, e a equipe pede aos jogadores que os "julguem só mais ou menos".
- **Cinemática de introdução:** um filme de introdução é exibido uma vez. Ele ainda precisa de acabamento, e a equipe quer opiniões no Discord.

## As melhorias {#melhorias}

### A busca na coleção {#busca-na-colecao}

A busca na coleção aceita frases com várias palavras, e procurar algo que uma carta invoca também encontra a carta que o invoca. No OriginsMeta, a busca em [Cartas](/pt/cards) e no [deck builder](/pt/deck-builder) já olha os nomes e o texto das cartas.

### Emotes e vozes {#emotes-vozes}

- No seletor de emotes agora você pode esvaziar um espaço, então montar o seu conjunto de emotes ficou um pouco mais fácil.
- Huck Finn e Christopher Robin têm vozes novas: "não soam mais como homens de meia-idade assustadores". Os jogadores tinham dito isso, e a equipe escreve que internamente todo mundo dizia o mesmo.

### O jogo abre no seu idioma {#idioma}

Agora o jogo deve abrir no seu idioma, se o seu sistema estiver configurado em um que o jogo suporta. O patch 0.7 tinha levado o jogo a 13 idiomas ([nosso artigo](/pt/news/patch-0-7)).

### Bots mais rápidos {#bots}

Os oponentes controlados pelo computador não jogam mais tão devagar. A equipe diz que ainda há o que fazer, mas espera que a diferença apareça.

### Cerca de 100 bugs corrigidos {#bugs-corrigidos}

Pelas contas da equipe, a atualização corrige cerca de 100 bugs. As notas não os listam.

## Problemas conhecidos {#problemas-conhecidos}

- **Velocidade do jogo e animações.** Algumas coisas estão mais rápidas, mas ainda há "MUITO a fazer": continua sendo uma das maiores prioridades da equipe.
- **Visuais do grading.** Eles não entraram nesta atualização; a Koin diz que deve ter algo para mostrar "muito em breve". O que é o grading, com os sets e a Alpha Edition, está no [nosso artigo](/pt/news/origins-sets-alpha-edition-grading).
- **Outros idiomas.** Se você joga em um idioma que não seja o inglês, as traduções ainda estão em andamento e há muito texto provisório.

## O que não muda {#o-que-nao-muda}

- **Nenhuma mudança de balanceamento.** As estatísticas das cartas continuam as do [patch 0.7](/pt/news/patch-0-7) de 29 de setembro, o último de balanceamento antes da Crimson Cup: as páginas das cartas, o [deck builder](/pt/deck-builder) e o [MetaShifting](/pt/metashifting) não mudam, e os decks publicados não precisam ser atualizados.
- **Como jogar a demo** continua igual: o nosso [guia para jogar a demo](/pt/guides/play-the-demo).

## O que ainda não sabemos {#o-que-nao-sabemos}

- Se a temporada ranqueada conta a partir de 15 de outubro ou recomeça em 19 de outubro com o Steam Next Fest.
- Quais prêmios a ranqueada dá, e quando exatamente as portas do Grandmaster se abrem: o AMA disse 27 de outubro, a lápis.
- O que os novos tapetes de jogo significam.
- Quando chegam os visuais do grading, e quais bugs foram corrigidos.

## De onde vêm estas notas {#fontes}

O post "Ranked is here!" que a Koin Games publicou na [página de Origins TCG no Steam](https://store.steampowered.com/news/app/4429430/view/1846651706679257) em 15 de outubro de 2026, e a sua imagem oficial, que dá o número da versão 0.7.1.`,
    faq: [
      {
        q: "O modo ranqueado está disponível na demo de Origins TCG?",
        a: "Sim, desde a demo 0.7.1 de 15 de outubro de 2026, quatro dias antes do Steam Next Fest. Por enquanto a escada para no Grandmaster: a Koin diz que vai abrir essa divisão em breve, e no AMA de 2 de outubro a equipe tinha marcado, a lápis, 27 de outubro.",
      },
      {
        q: "A demo 0.7.1 muda as estatísticas das cartas?",
        a: "Não. Ela não tem mudanças de balanceamento: as estatísticas das cartas continuam as do patch 0.7 de 29 de setembro de 2026, o último de balanceamento antes da Crimson Cup, e as páginas das cartas no OriginsMeta não mudam.",
      },
      {
        q: "As partidas ranqueadas contam para as missões na demo de Origins TCG?",
        a: "Sim. Desde a demo 0.7.1 você pode completar as missões em PvP pela ranqueada, ou em PvE pela seção Missões.",
      },
    ],
  },
  "originsmeta-one-month": {
    title: "Um mês atrás, à uma da manhã: o OriginsMeta completa trinta dias",
    metaTitle: "Origins TCG: o OriginsMeta faz um mês, obrigado",
    description:
      "O OriginsMeta, o fan site de Origins TCG, faz um mês: 6.800 visitantes, 1.900 códigos de deck copiados, quatro idiomas e o que vem por aí. Obrigado.",
    summary:
      "Em 15 de setembro, à uma da manhã, colocamos o OriginsMeta no ar. Achávamos que tínhamos feito um banco de dados de cartas com um deck builder. Um mês depois, temos milhares de pessoas que passaram por aqui, quatro idiomas, um app que registra partidas e uma Crimson Cup logo ali. Este é o nosso obrigado, com alguns números e algumas promessas.",
    highlights: [
      { label: "Uma noite de setembro", text: "uma ideia em 14 de setembro, o site no ar à uma da manhã, o primeiro deck da comunidade à tarde", anchor: "inicio" },
      { label: "Os seus números", text: "mais de 6.800 pessoas, 47.000 páginas, 1.900 códigos de deck copiados, 850 partidas registradas", anchor: "numeros" },
      { label: "O que construímos", text: "metade nasceu de uma mensagem no Discord ou de um feedback", anchor: "ferramentas" },
      { label: "O que vem por aí", text: "Steam Next Fest, Crimson Cup, a primeira tier list do OriginsMeta, o Kickstarter e uma extensão para a Twitch", anchor: "o-que-vem" },
      { label: "Obrigado", anchor: "obrigado" },
    ],
    body: `## Uma noite de setembro {#inicio}

O OriginsMeta nasceu de uma nota no celular, na noite de 14 de setembro: "ideia para um site". Compramos o domínio na mesma noite. À uma da manhã a primeira versão estava no ar, às oito e meia já havia o deck builder e, à tarde, o banco de dados de cartas estava completo.

Às 17:30 aconteceu algo que nos fez pensar que talvez tivéssemos feito a coisa certa: Luigi "[Davdas](/pt/authors/davdas)" Ragoni publicou o primeiro deck da comunidade, Healing Healsing. Um site de decks sem decks é uma vitrine vazia, mas a partir daquele momento o nosso site começou a funcionar: a vitrine nunca mais ficaria vazia.

## O que vocês nos deram em trinta dias {#numeros}

Não esperávamos esses números. Não queremos dizer se são muitos ou poucos: queremos dizer que são os "nossos" números, de toda a comunidade.

- Mais de 6.800 pessoas passaram por aqui e, até agora, mais de 47.000 páginas foram abertas. Nos melhores dias, mais de 350 usuários únicos visitaram o site.
- Vocês copiaram 1.900 vezes um código de deck para levá-lo ao jogo. É o número que mais nos importa: quer dizer que o site ajuda os jogadores a jogar.
- Vocês nos leem sobretudo da Itália (45%), mas também dos Estados Unidos (14%), da Espanha (6%), da França (5%), da Alemanha (4%), de Singapura (4%) e do Brasil (2%), e todo dia chega gente de outros países.

Por isso o espanhol chegou no fim de setembro e o francês em 8 de outubro.

Há mais de 60 [decks](/pt/decks) no banco de dados e, com o [OriginsMeta Tracker](/pt/tracker), vocês registraram mais de 850 partidas, que hoje formam todos os dados do nosso [Analytics](/pt/analytics).

Por trás de tudo isso há também mais de 400 atualizações do site, 122 cartas conferidas uma a uma no jogo e algumas boas noites sem dormir.

## O que construímos {#ferramentas}

Relendo as anotações deste mês, o que chama a atenção é que metade dos recursos do site, o Tracker, o Analytics e muitas outras ideias, nasceu de uma mensagem no Discord ou de um feedback. Nunca vamos agradecer o suficiente por isso! Continuem mandando!

## E agora? {#o-que-vem}

As próximas duas semanas são as mais importantes desde que Origins existe, e queremos estar lá.

- A partir de 19 de outubro tem o Steam Next Fest, com a ranqueada e a Crimson Cup. Vamos acompanhar o torneio dia a dia: o calendário está no nosso [guia do Next Fest](/pt/guides/steam-next-fest-2026).
- Depois da Crimson Cup vai sair a primeira [tier list](/pt/tier-list) do OriginsMeta, feita com os resultados do torneio e não com as nossas opiniões.
- Em 27 de outubro começa o [Kickstarter da Alpha Edition](/pt/guides/origins-tcg-kickstarter), e vamos contar tudo aqui.
- Um pequeno spoiler: estamos trabalhando dia e noite no nosso primeiro overlay para a Twitch, uma extensão que vai deixar você ver o deck e as cartas do seu streamer favorito quando quiser, ao vivo, durante as partidas dele.
- Mais adiante, sem datas, porque não queremos prometer o que ainda não sabemos se conseguimos entregar: um site mais fácil de usar no celular e no tablet, talvez um app próprio? Deixa a gente cozinhar!

## Obrigado, de verdade {#obrigado}

A todos que publicaram um deck, a quem votou, a quem nos escreveu "isso aqui não funciona" a qualquer hora do dia e da noite, a quem instalou um app feito por uns desconhecidos para nos ajudar a contar partidas: o OriginsMeta também é, e sobretudo, de vocês. Continuem nos dizendo o que falta no [nosso Discord](https://discord.gg/RAG7nnrNGP). A lista de tarefas do segundo mês já está longa… e gostamos que seja assim!

*Luigi, Pierluigi e toda a equipe do OriginsMeta*`,
  },
  "playtest-closing-crimson-cup-twitch": {
    title: "O playtest de Origins TCG fecha em 15 de outubro: Crimson Cup na Twitch, co-streaming e regulamento atualizado",
    metaTitle: "Origins TCG: fim do playtest, Crimson Cup na Twitch",
    description:
      "O playtest de Origins TCG fecha em 15 de outubro depois de mais de 100.000 partidas. A Koin abre um canal na Twitch para a Crimson Cup e libera o co-stream.",
    summary:
      "Em 14 de outubro, a Koin Games anunciou no Discord oficial que o playtest de Origins TCG fecha no dia seguinte, depois de mais de 100.000 partidas, e que uma atualização da demo principal está a caminho. Todos os eventos da Crimson Cup serão transmitidos em um novo canal oficial da Twitch, qualquer pessoa pode fazer co-stream deles, e a página 8 do regulamento agora explica como lidar com problemas técnicos e com o acompanhamento dos decks.",
    highlights: [
      { label: "O playtest fecha em 15 de outubro", text: "mais de 100.000 partidas jogadas, e vem aí uma atualização da demo principal", anchor: "playtest" },
      { label: "Um canal na Twitch para a Crimson Cup", text: "todos os eventos transmitidos, mais uma página de prévia do Kickstarter para seguir", anchor: "twitch" },
      { label: "Co-streaming aberto a todos", text: "retransmita a transmissão oficial ou assista a outros streamers como espectador, e avise a Koin pelo formulário", anchor: "co-streaming" },
      { label: "Regulamento, página 8", text: "novas orientações sobre problemas técnicos e acompanhamento dos decks", anchor: "regulamento" },
    ],
    body: `## O playtest fecha em 15 de outubro {#playtest}

Em 14 de outubro, a equipe da Koin Games abriu o seu anúncio no [Discord oficial](https://discord.gg/originstcg) com uma notícia triste: o playtest "vai nos deixar amanhã", então a build do playtest fecha em 15 de outubro. Nas palavras da equipe, os jogadores "jogaram mais de 100 mil partidas" nela e "nos ajudaram muito". A [atualização 0.7.1 de 8 de outubro](/pt/news/playtest-patch-notes-0-7-1) foram as suas últimas notas do patch.

Com o fim do playtest, vem aí uma atualização da demo principal, a gratuita no Steam, de que trata o nosso [guia da demo](/pt/guides/play-the-demo). A Koin diz que ela "deve deixar a maioria de vocês muito feliz", mas não diz o que traz, então não vamos chutar: vamos contar quando saírem as notas do patch.

A Koin também avisou que "estas são SEMANAS GRANDES para Origins", com mais anúncios por vir. O calendário está no nosso [guia do Steam Next Fest](/pt/guides/steam-next-fest-2026): a ranqueada e a Crimson Cup começam com o festival, em 19 de outubro, e o [Kickstarter da Alpha Edition](/pt/guides/origins-tcg-kickstarter) está previsto para 27 de outubro.

## Um canal na Twitch para a Crimson Cup, e a página do Kickstarter {#twitch}

A Koin abriu um novo canal oficial na Twitch, onde "vai transmitir TODOS os eventos da Crimson Cup", e pede aos jogadores que sigam a página de prévia do Kickstarter antes de a campanha entrar no ar. Os dois links estão no anúncio no [Discord oficial](https://discord.gg/originstcg). As datas das classificatórias e a premiação estão no nosso [artigo sobre a Crimson Cup](/pt/news/crimson-cup-prizepool-qualifiers).

## O co-streaming da Crimson Cup {#co-streaming}

Qualquer pessoa pode fazer co-stream da Crimson Cup ou transmitir as próprias partidas. Além da transmissão oficial de todos os eventos, há duas formas de narrá-la você mesmo:

- retransmitir a transmissão oficial da Koin;
- assistir diretamente a outros streamers como espectador.

A Koin gostaria de trabalhar com alguns streamers da Twitch para alcançar mais gente, e pede a quem pretende transmitir um evento da Crimson Cup que avise pelo formulário indicado no anúncio, para poder se organizar.

Se você transmite com um deck de torneio, o OriginsMeta tem ferramentas gratuitas para isso: um link curto para dizer na transmissão, o comando de chat !deck e um overlay para o OBS com os seus três decks, tudo explicado no nosso [guia para transmissões](/pt/guides/streaming-tools).

## O regulamento atualizado: problemas técnicos e acompanhamento dos decks {#regulamento}

A Koin acrescentou uma seção curta ao regulamento da Crimson Cup, na página 8, com orientações mais claras sobre como lidar com problemas técnicos e com o acompanhamento dos decks. O anúncio não a resume: se você vai jogar uma classificatória, leia essa página antes das suas partidas. O formato, com três decks e Conquest, está no nosso artigo sobre [as regras da Crimson Cup](/pt/news/crimson-cup-format-check-in).

## O que ainda não sabemos {#o-que-nao-sabemos}

- O que a atualização da demo principal traz, e quando ela chega.
- O texto exato da nova seção do regulamento.
- Com quais streamers a Koin vai fazer parceria para as transmissões.

## De onde vem {#fontes}

- O anúncio da equipe da Koin Games no [Discord oficial de Origins TCG](https://discord.gg/originstcg), em 14 de outubro de 2026, com os links para o canal da Twitch, a página de prévia do Kickstarter, o formulário de co-streaming e o regulamento.`,
    faq: [
      {
        q: "Quando fecha o playtest de Origins TCG?",
        a: "Em 15 de outubro de 2026. A Koin Games anunciou isso no Discord oficial no dia anterior, depois de mais de 100.000 partidas jogadas na build do playtest, e disse que uma atualização da demo principal está a caminho.",
      },
      {
        q: "Onde posso assistir à Crimson Cup?",
        a: "No novo canal oficial da Koin Games na Twitch, que vai transmitir todos os eventos da Crimson Cup. O link está no anúncio de 14 de outubro de 2026 no Discord oficial de Origins TCG.",
      },
      {
        q: "Posso transmitir ou fazer co-stream da Crimson Cup?",
        a: "Sim. Qualquer pessoa pode fazer co-stream da Crimson Cup ou transmitir as próprias partidas, retransmitindo a transmissão oficial ou assistindo a outros streamers como espectador. A Koin pede aos streamers que avisem pelo formulário do anúncio, para poder se organizar.",
      },
    ],
  },
  "building-origins-ama-design-balance": {
    title: "AMA Building Origins: ranqueada até 4 de dezembro, 22 cartas novas em novembro e por que Bagheera custa mais",
    metaTitle: "AMA de Origins TCG: ranqueada, cartas e balanceamento",
    description:
      "AMA Building Origins de Origins TCG: ranqueada de 19 de outubro a 4 de dezembro, 22 cartas em novembro, collector pass de uns 20 dólares e o porquê do 0.7.",
    summary:
      "No AMA Building Origins, transmitido ao vivo em 2 de outubro e publicado no YouTube em 5 de outubro, a Koin Games deu datas que chamou de \"escritas a lápis\": a ranqueada de 19 de outubro a 4 de dezembro, o ranking Grandmaster a partir de 27 de outubro e pelo menos 22 cartas novas em novembro. A equipe de design também explicou por que Bagheera, Mind Palace e Spellbook custam mais desde o patch 0.7, por que Christopher Robin voltou a 5/4 e como ela balanceia o jogo.",
    highlights: [
      { label: "Ranqueada de 19 de outubro a 4 de dezembro", text: "o ranking Grandmaster abre em 27 de outubro, para todos ao mesmo tempo", anchor: "ranqueada" },
      { label: "Novembro", text: "um playtest da monetização, pelo menos 22 cartas novas, cartas e locais novos a cada duas semanas", anchor: "novembro" },
      { label: "As próximas cartas", text: "20 Lendárias, mais de 90 locais criados e uma mecânica de comida", anchor: "primeiro-set" },
      { label: "Collector pass, cápsulas e comandantes", text: "uma compra única de uns 20 dólares, comandantes negociáveis", anchor: "colecionaveis" },
      { label: "Modo espectador, replays e tabuleiros", text: "o modo espectador na Crimson Cup só para contas aprovadas", anchor: "recursos" },
      { label: "Por que três cartas custam mais", text: "Bagheera, Mind Palace e Spellbook; nenhuma mudança para Ellen Trechend", anchor: "patch-0-7" },
      { label: "Christopher Robin e Axe Throw", text: "os motivos do vaivém 5/4, 4/5, 5/4", anchor: "christopher-robin" },
      { label: "Como a Koin cria o jogo", text: "faixas de força, dados mais a percepção dos jogadores, \"net positive joy\"", anchor: "design" },
    ],
    body: `## Ranqueada: de 19 de outubro a 4 de dezembro, Grandmaster a partir do dia 27 {#ranqueada}

A equipe deu as datas com um aviso: "estão escritas a lápis, e eu carrego muito corretivo". A temporada ranqueada começa em 19 de outubro, o primeiro dia do Steam Next Fest, e vai até 4 de dezembro. O ranking Grandmaster fica fechado durante o festival e deve abrir na terça-feira, 27 de outubro, para que "todo mundo comece ao mesmo tempo".

Os melhores prêmios vão para o topo desse ranking, incluindo recompensas exclusivas "1 de 1 ou 1 de 25" que Mike, da equipe da Koin, chamou de "provavelmente os melhores prêmios do jogo inteiro". Esta temporada tem recompensas da ranqueada antes de chegar a monetização completa, "talvez a única vez", e os itens que você ganha agora na demo vão estar fora de circulação no lançamento. Mais no nosso [guia da ranqueada](/pt/guides/origins-tcg-ranked).

## Novembro: um playtest da monetização e cartas novas a cada duas semanas {#novembro}

As builds de novembro são playtests da monetização. Se os planos se mantiverem, novembro também traz "pelo menos 22 cartas novas", com cartas e locais novos a cada duas semanas durante a temporada da ladder. Mais adiante, Mike disse que a equipe está "caminhando para lançar o jogo no ano que vem" e que a interface, que ainda parece de celular, vai ficar "muito mais com cara de PC" até o fim do ano; Kevin disse que a versão para celular vem "em breve", sem data. As datas confirmadas estão no nosso [roadmap](/pt/guides/roadmap-and-dates).

## As próximas cartas: 20 Lendárias, mais de 90 locais e comida {#primeiro-set}

A demo tem "a primeira metade" do primeiro set; a segunda metade acrescenta palavras-chave e conceitos novos. Ben, o lead card designer, disse que estão previstas 20 Lendárias e que "mais de 90" locais estão criados, contra os cerca de 40 que os jogadores viram. Muitos dos locais atuais favorecem decks agressivos como o de Three Not So Little Pigs; isso deve se equilibrar à medida que chegarem mais.

A nova mecânica que o deixa "bem empolgado" é a **comida**, adiada porque é "um pouco avançada": um item no tabuleiro que não é um personagem. Um personagem jogado em cima dele ganha um bônus, "agora é mais dois, mais dois", então o posicionamento pesa mais. Vem também outro subtema, "cartas criadas custam menos". Nenhuma carta nova foi citada pelo nome.

Os sets seguintes vão visitar outras mitologias: está previsto um set de mitologia grega, com algumas cartas já criadas. A Koin também prometeu colaborações e disse ter sido procurada por estúdios "número um do mundo nas suas categorias", sem dizer quais.

## Collector pass, cápsulas e comandantes {#colecionaveis}

Origins continua free-to-compete: todo jogador recebe todas as cartas de jogo, ninguém deve se sentir "obrigado a gastar nada", e o dinheiro vai para variantes limitadas, como em Counter-Strike. As peças:

- o **collector pass** (nome provisório): uma compra única de "uns 20 dólares", não um passe de batalha mensal, que dá cerca de dois colecionáveis por semana jogando, nunca de um tipo que se encontra nos pacotes;
- **créditos da loja** ganhos jogando, para outros colecionáveis exclusivos;
- **cápsulas**, um segundo tipo de item: os pacotes só têm cartas, enquanto os comandantes vêm das cápsulas;
- **comandantes**, negociáveis e com tiragem limitada; no acesso antecipado todos recebem quatro não negociáveis, com emotes e avatares, como "dotação inicial".

A Koin também estuda estojos colecionáveis e personalizáveis e fichários para folhear as coleções de outros jogadores. Sets e grading estão no nosso [artigo sobre os sets](/pt/news/origins-sets-alpha-edition-grading) e no [guia da economia dos colecionáveis](/pt/guides/collector-economy); quanto ao Kickstarter, "os preços vão ser revelados em breve".

## Modo espectador, replays e tabuleiros {#recursos}

- O **modo espectador** existe, mas "não está pronto": na [Crimson Cup](/pt/news/crimson-cup-prizepool-qualifiers) só algumas contas aprovadas para transmitir vão usá-lo.
- Os **replays** funcionam internamente, mas não estão prontos para os jogadores; está previsto um **histórico turno a turno**.
- Ver quantas cartas o oponente trocou no mulligan, uma ideia da comunidade, já estava na build interna: saiu com o [playtest 0.7.1](/pt/news/playtest-patch-notes-0-7-1#mulligan-do-oponente).
- O **tabuleiro atual é provisório**, "sci-fi demais e sem graça": estão em produção tabuleiros inspirados em cada chefe, e virão tabuleiros cosméticos.
- **Bots**: "no pico, temos uns 200 jogadores simultâneos", disse Mike, então algumas partidas ranqueadas são contra bots por enquanto; as missões são explicitamente PvE.

## Por que Bagheera, Mind Palace e Spellbook custam mais {#patch-0-7}

O [patch 0.7](/pt/news/patch-0-7#custos) aumentou as três em 1 de mana. Ben disse que a equipe não planejava mudanças, mas as cartas que os jogadores não paravam de apontar "começaram a ter taxas de jogo maiores", até os números deixarem de ser saudáveis. Ele não deu win rates, só disse que estavam "em faixas saudáveis".

- **Bagheera** é uma carta "muito importante de acertar": ela define o ritmo do começo e ensina aos jogadores novos onde uma ameaça vai aparecer, "nos mesmos três lugares", os espaços centrais em que a sua habilidade Ao revelar a faz crescer. Como 3/3 de 1 de mana, estava em decks demais, sobretudo no de Three Not So Little Pigs. A Koin quer que ela seja uma carta para Mulan, que repete as habilidades Ao revelar, então manteve o bônus grande e subiu o custo. Um deck de Mulan mais forte, observou Ben, poderia por sua vez fortalecer Ellen Trechend.
- **Spellbook** é a que mais vai mudar quando o pool de cartas dobrar, porque os seus feitiços vêm desse pool. Kevin contou uns 22 feitiços hoje, então um Legion of the Dead sai mais ou menos "uma vez em 22", probabilidades que "não vão durar muito".
- **Ellen Trechend**: "nenhuma ação", e nada a esperar "no futuro imediato".

Antes da Crimson Cup, a Koin está "comprometida" a deixar as cartas como estão; em um caso "catastrófico", "simplesmente baniríamos a carta em vez de mudá-la".

## Christopher Robin e Axe Throw {#christopher-robin}

Christopher Robin passou de 5/4 para 4/5 porque estava em muitos decks com um bom win rate, e nas partidas de introdução os jogadores novos davam de cara com Golden Egg à frente dele sem outra saída além da troca; como 4/5, um Galahad jogado depois mudava os combates. A equipe voltou atrás ([patch da demo de 21 de setembro](/pt/news/demo-patch-notes-0921#christopher-robin)) porque estava pensando em levar Axe Throw "de volta a cinco" de dano, ainda não estava pronta para isso e queria que Axe Throw, com 4 de dano hoje, continuasse boa contra as cartas mais jogadas. "Não era necessariamente só uma questão de nível de força", disse Ben. O [rework de Twister Toss](/pt/news/patch-0-7#twister-toss) também tira um momento desajeitado: o movimento não falha mais se outra carta entrar antes no espaço.

## Como a Koin cria o jogo {#design}

- **Faixas, não força igual**: "não estamos muito focados em garantir que toda carta tenha o mesmo nível de força", disse Ben; a equipe intervém quando uma carta sai das faixas saudáveis.
- **Dados e sensações**: números mais feedback, porque "a percepção dos jogadores também é um dado" (Kevin), e um objetivo que eles chamam de "net positive joy": quem vence uma interação se sente bem sem que quem perde se sinta péssimo.
- **Poucas decisões, e pesadas**: 12 cartas base mais uma Lendária fazem "13 decisões", então mudar o custo em mana pesa mais do que em decks maiores.
- **Turnos simultâneos, três locais e uma Lendária que você "não precisa comprar"**, em um jogo pensado para ser divertido de assistir "desde o começo".
- **Regras mais amigáveis de propósito**: remover um buff contínuo nunca mata um personagem, e o Escudo para o Atropelar por completo.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Todas as datas estão "escritas a lápis" e podem mudar.
- Quais são as recompensas da ladder e os prêmios 1 de 1: a Koin ainda está "na cozinha".
- Quando chegam a comida, as outras Lendárias e o set grego, e com quais cartas.
- Os preços do Kickstarter, e quantos comandantes e cápsulas vão existir.

## De onde vem {#fontes}

A [gravação do AMA Building Origins](https://www.youtube.com/watch?v=bEb5RuwY7tg) no canal oficial de Origins TCG no YouTube, ao vivo em 2 de outubro de 2026 e publicada em 5 de outubro (2 horas e 22 minutos), com Kevin Lambert, chief product officer e head of design da Koin Games, Ben "Benny Beatdowns", lead card designer e ex-Wizards of the Coast em Magic, e outras pessoas da equipe. Usamos as legendas automáticas em inglês do YouTube, que deformam alguns nomes (os nomes das cartas foram conferidos com o nosso banco de dados): as citações são transcrição e tradução nossas.`,
    faq: [
      {
        q: "Quando começa e termina a temporada ranqueada de Origins TCG?",
        a: "No AMA Building Origins, a Koin Games disse que a temporada ranqueada começa em 19 de outubro de 2026, o primeiro dia do Steam Next Fest, e vai até 4 de dezembro. O ranking Grandmaster deve abrir na terça-feira, 27 de outubro, para todos ao mesmo tempo. A equipe frisou que essas datas estão \"escritas a lápis\".",
      },
      {
        q: "Por que Bagheera, Mind Palace e Spellbook custam 1 de mana a mais?",
        a: "As suas taxas de jogo continuaram subindo depois que os jogadores as apontaram, até a Koin considerar os números pouco saudáveis e aumentá-las em 1 de mana no patch 0.7. Bagheera, com custo 1, estava em decks demais, sobretudo no de Three Not So Little Pigs, enquanto a Koin quer que ela seja uma carta para Mulan. Os win rates não foram divulgados.",
      },
      {
        q: "A Koin vai mudar cartas antes da Crimson Cup?",
        a: "Não, a menos que aconteça algo catastrófico: nesse caso, disse a Koin, ela baniria a carta em vez de mudá-la. Ben também disse que não há nenhuma ação prevista para Ellen Trechend no futuro imediato.",
      },
      {
        q: "O que é a mecânica de comida em Origins TCG?",
        a: "Uma mecânica que o lead card designer Ben descreveu entre as que virão no futuro: um item que vai para o tabuleiro sem ser um personagem, e um personagem jogado em cima dele ganha um bônus, +2/+2 por enquanto. Ela foi adiada porque é um pouco avançada, e nenhuma data foi dada.",
      },
    ],
  },
  "bot-deck-challenge-practice-tournaments": {
    title: "A Koin quer os seus decks para os bots da demo, e torneios de treino semanais antes da Crimson Cup",
    metaTitle: "Origins TCG: os seus decks para os bots da demo",
    description:
      "A Koin Games pede aos jogadores de Origins TCG decks para os bots da demo, com um prêmio secreto para os melhores. Mais: torneios de treino e números da demo.",
    summary:
      "Em 6 de outubro, a Koin Games lançou um desafio no Discord oficial: monte decks, envie pelo formulário e os bots da demo começam a jogar com eles, com um \"prêmio supersecreto\" para os decks que se saírem melhor. Nos mesmos dias, a Koin fez os dois primeiros torneios de treino semanais antes da Crimson Cup, convidou os fãs a organizar os próprios torneios e divulgou números novos: mais de 20.000 downloads da demo e mais de 300.000 partidas jogadas.",
    highlights: [
      { label: "O desafio dos decks para os bots", text: "envie decks pelo formulário da Koin, os bots da demo jogam com eles, um prêmio secreto para os melhores", anchor: "desafio-dos-bots" },
      { label: "Como participar", text: "quantos decks você quiser, nenhuma regra anunciada", anchor: "como-participar" },
      { label: "Torneios de treino", text: "os dois primeiros em 3 e 10 de outubro; a comunidade prefere as noites de dias de semana, no horário europeu", anchor: "torneios-de-treino" },
      { label: "Organize o seu", text: "a Koin oferece apoio aos torneios feitos pelos fãs, e o OriginsMeta tem um organizador gratuito", anchor: "organize-o-seu" },
      { label: "A gravação do AMA", text: "Building Origins, 2 horas e 22 minutos no YouTube", anchor: "ama" },
      { label: "A demo em números", text: "mais de 20.000 downloads e mais de 300.000 partidas", anchor: "numeros" },
    ],
    body: `## A Koin quer decks melhores para os seus bots {#desafio-dos-bots}

Em 6 de outubro, às 18:17 UTC, a equipe da Koin Games publicou "um pequeno desafio" em #announcements no [Discord oficial](https://discord.gg/originstcg): "Queremos melhorar os decks que os nossos bots usam, então vamos fazer disso um joguinho". Funciona em quatro passos:

1. monte decks;
2. envie pelo [formulário oficial](https://forms.gle/zY1WeRTPLQzKAEs26);
3. os bots começam a usá-los nas partidas;
4. "os decks com melhor desempenho ganham um prêmio supersecreto".

Você pode enviar mais de um deck e, nas palavras da equipe, "não há regras": o objetivo é "montar os melhores decks possíveis".

Por que isso importa: no [post sobre a Crimson Cup de 5 de outubro](/pt/news/crimson-cup-prizepool-qualifiers#treino), a Koin escreveu que a maioria das partidas da demo é contra bots. As listas que saírem deste desafio são as que os jogadores vão encontrar nessas partidas, nas semanas antes da [Crimson Cup](/pt/guides/steam-next-fest-2026).

## Como participar {#como-participar}

O anúncio não pede nada além do formulário: nenhum prazo, nenhum formato, nenhum limite de decks. Se você quer um ponto de partida:

- monte e confira a sua lista no nosso [deck builder](/pt/deck-builder), que segue as regras de deck da demo (uma Lendária mais 12 cartas base duas vezes, 25 cartas) e dá o código do jogo para copiar;
- procure ideias entre os [decks publicados no OriginsMeta](/pt/decks), cada um com o seu guia e os votos da comunidade;
- como você pode enviar mais de uma lista, teste arquétipos diferentes em vez de apostar em um deck só.

## Torneios de treino semanais {#torneios-de-treino}

Os torneios de treino anunciados em 5 de outubro começaram. A Koin perguntou antes: em uma enquete de 30 de setembro, 265 de 293 votantes (90%) disseram sim a torneios de treino sem prêmios.

- O **torneio de treino #1**, no sábado, 3 de outubro, às 16:00 CEST, anunciado em 2 de outubro, foi jogado com as regras da Crimson Cup, então os decks tinham de ser enviados antes do início ([o formato](/pt/news/crimson-cup-format-check-in#formato), e o nosso [guia do Conquest](/pt/guides/origins-tcg-conquest)).
- O **torneio de treino #2**, no sábado, 10 de outubro, às 16:00 CEST (14:00 UTC), anunciado em #game-announcements em 6 de outubro, manteve o formato do primeiro, cinco rodadas suíças, partidas em melhor de três e nenhuma eliminação, mas sem Conquest: nenhum deck para enviar e escolha livre do que jogar. As inscrições eram em #tournaments-to-join.

Em 6 de outubro a Koin também perguntou quando os jogadores preferem jogar. A opção vencedora, com 40% dos votos, foi "Weekdays - evening EU time (7pm CEST, 1pm EST)", ou seja, dias de semana à noite no horário europeu. O dia e o horário do próximo torneio de treino ainda não foram anunciados, e os resultados do segundo não foram publicados nos canais de anúncios.

## Outros torneios, e como organizar o seu {#organize-o-seu}

Em 8 de outubro a Koin indicou aos jogadores um torneio de Origins organizado no mesmo dia, às 16:30 CEST, pelo Collector Club, um site de terceiros, que pretende fazer torneios semanais no seu próprio Discord, com inscrições no seu canal de anúncios.

Na mesma mensagem, a equipe fez um convite aberto: "Se você é fã de Origins e quer organizar os seus próprios torneios, adoraríamos apoiar você. Fique à vontade para entrar em contato para fazermos isso acontecer!" A mensagem não diz o que esse apoio inclui.

Se você quer começar agora, o [Tournament Organizer](/pt/tournaments/new) do OriginsMeta é gratuito para quem fez login: chave de eliminação simples, Conquest ou escolha livre de deck, melhor de uma, de três ou de cinco, decks enviados antes do início, check-in e decklists ocultas, público ou privado com convite, com um link curto para compartilhar. Ele ainda não faz rodadas suíças.

## O AMA Building Origins, no YouTube {#ama}

A gravação do primeiro evento Building Origins, o AMA com Kevin e Ben, apresentados pela Koin como as cabeças por trás de Origins, está no canal oficial de Origins TCG no YouTube: ["Building Origins AMA"](https://www.youtube.com/watch?v=bEb5RuwY7tg), publicado em 5 de outubro de 2026, com 2 horas e 22 minutos. O que foi dito, das datas da temporada ranqueada aos motivos das mudanças de balanceamento do 0.7, está no [nosso artigo sobre o AMA](/pt/news/building-origins-ama-design-balance).

## A demo em números {#numeros}

- **Mais de 20.000 downloads.** A conta oficial no X escreveu em 7 de outubro que a demo "já foi baixada mais de 20000 vezes"; em 24 de setembro falava em 15.000.
- **Mais de 300.000 partidas.** Em 29 de setembro, o fundador e CEO da Koin Games, Tim Jooste, escreveu que mais de 300.000 partidas tinham sido concluídas na demo em 11 semanas, com quase 1.000 jogadores com mais de 20 horas de jogo.
- **1.500 inscritos na Crimson Cup.** Em 1º de outubro, ele acrescentou que 1.500 jogadores tinham se inscrito na Crimson Cup em três semanas.

São números da Koin: não temos como conferi-los.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Quanto tempo dura o desafio dos decks para os bots: o anúncio não dá prazo.
- O que é o "prêmio supersecreto", e quantos decks o ganham.
- Como o "melhor desempenho" é medido (vitórias, win rate, número de partidas) e se os resultados serão publicados.
- Quando os decks enviados começam a aparecer nas partidas, e em quais modos.
- Se o "não há regras" vale também para a montagem dos decks, ou só para quantos decks você pode enviar.
- O dia e o horário do próximo torneio de treino, se ele vai passar para as noites de dias de semana que a enquete escolheu, e os resultados do segundo.

## De onde vem {#fontes}

- O [Discord oficial de Origins TCG](https://discord.gg/originstcg): o desafio em #announcements em 6 de outubro de 2026; os torneios de treino em #announcements (2 de outubro) e #game-announcements (6 de outubro), com as duas enquetes; o torneio do Collector Club e o convite para organizar torneios em #game-announcements (8 de outubro); o primeiro evento Building Origins em #announcements.
- A [gravação do AMA](https://www.youtube.com/watch?v=bEb5RuwY7tg) no canal oficial do YouTube.
- Os posts no X de [Origins TCG em 7 de outubro](https://x.com/origins_tcg/status/2107853622897705015) e [em 24 de setembro](https://x.com/origins_tcg/status/2103203061707477242), e de Tim Jooste em [29 de setembro](https://x.com/TimothyJooste/status/2104979201707192617) e [1º de outubro](https://x.com/TimothyJooste/status/2105506219679264901).`,
    faq: [
      {
        q: "Como envio um deck para os bots da demo de Origins TCG?",
        a: "Pelo formulário indicado no anúncio da Koin Games de 6 de outubro de 2026 no Discord oficial (forms.gle/zY1WeRTPLQzKAEs26). Você pode enviar quantos decks quiser: os bots começam a usá-los nas partidas e os decks com melhor desempenho ganham um prêmio secreto.",
      },
      {
        q: "Há um prazo ou um prêmio conhecido para o desafio dos decks para os bots?",
        a: "Ainda não. O anúncio não dá prazo, não diz o que é o \"prêmio supersecreto\" e não explica como os decks com melhor desempenho são escolhidos.",
      },
      {
        q: "Quando são os torneios de treino de Origins TCG?",
        a: "Eles são semanais e anunciados no Discord oficial. O primeiro foi em 3 de outubro de 2026, com as regras da Crimson Cup, o segundo em 10 de outubro às 16:00 CEST, sem Conquest. Em uma enquete de 6 de outubro, a comunidade escolheu as noites de dias de semana, no horário europeu (19:00 CEST).",
      },
      {
        q: "Posso organizar o meu próprio torneio de Origins TCG?",
        a: "Sim. A Koin Games convida os fãs que querem organizar torneios a entrar em contato para receber apoio, e no OriginsMeta qualquer pessoa que fez login pode criar um com o Tournament Organizer, com Conquest ou decks livres e partidas em melhor de uma, de três ou de cinco.",
      },
    ],
  },
  "origins-sets-alpha-edition-grading": {
    title: "Sets de Origins TCG: Alpha Edition, um set a cada 3 a 4 meses, grading e cartas de jogo grátis para todos",
    metaTitle: "Sets de Origins TCG: Alpha Edition, grading e tiragens",
    description:
      "Como vão funcionar os sets de Origins TCG: Alpha Edition só no Kickstarter, um set a cada 3–4 meses, lacrados no Steam, notas de 1 a 10 e cartas grátis.",
    summary:
      "Em três posts no X entre 29 de setembro e 9 de outubro, a Koin Games explicou como vão funcionar os sets e o colecionismo de Origins TCG. O primeiro set, Myths and Legends, tem 218 personagens; a sua Alpha Edition só vai ser vendida pelo Kickstarter e nunca será reimpressa, e estão previstos sets novos a cada 3 a 4 meses, com uma janela de venda de 3 meses, cartas colecionáveis com nota de grading e promos exclusivas de torneios. As cartas de jogo continuam grátis para todos: o sistema de colecionáveis, previsto para depois do Steam Next Fest, é opcional.",
    highlights: [
      { label: "Dois sistemas de cartas", text: "cartas de jogo grátis para todos a cada temporada e não negociáveis; as cartas colecionáveis são itens do Steam à parte, que você pode negociar", anchor: "dois-sistemas" },
      { label: "Alpha Edition", text: "a primeira edição de Myths and Legends (218 personagens): só no Kickstarter, com uma marca Alpha, nunca reimpressa", anchor: "alpha-edition" },
      { label: "Um set a cada 3 a 4 meses", text: "uma janela de venda de 3 meses, depois só as cópias que os colecionadores já têm", anchor: "ciclo-dos-sets" },
      { label: "Produtos lacrados no Steam", text: "pacotes, caixas de boosters e cases como itens do inventário; caixas e cases só em pré-venda", anchor: "lacrados" },
      { label: "Raridade e grading", text: "cinco camadas de raridade, cartas com erro, notas de 1 a 10 com meios pontos: em 2 de outubro a Koin disse que ainda está estudando o sistema", anchor: "raridade-grading" },
      { label: "Cartas de torneio", text: "nunca nos pacotes: quem vencer a Crimson Cup ganha um Dracula 1/1", anchor: "cartas-de-torneio" },
      { label: "Escassez não é valor", text: "a Koin cita as primeiras edições de Pokémon e Magic, depois diz que elas não são uma fórmula", anchor: "escassez" },
    ],
    body: `## Três posts, um só sistema {#tres-posts}

Entre 29 de setembro e 9 de outubro de 2026, a conta oficial de Origins TCG no X publicou três posts longos sobre como vão funcionar os sets e o colecionismo. A Koin Games diz que tira o seu modelo antes de tudo dos jogos de cartas físicos: produto lacrado, tiragens limitadas, períodos de lançamento definidos e lojas locais de jogos.

O nosso [guia da economia dos colecionáveis](/pt/guides/collector-economy) já trata dos formatos da Alpha Edition e dos seus sete níveis de raridade, a partir da página oficial de pré-registro. O que estes posts acrescentam: o tamanho do primeiro set, a marca Alpha, o ritmo dos sets seguintes, os produtos lacrados como itens do Steam, as camadas de raridade, como o grading deve funcionar e as cartas de torneio.

## Dois sistemas de cartas {#dois-sistemas}

Origins tem dois tipos de carta que compartilham personagens e desenhos, mas não o acesso, a posse nem a tiragem:

- **Cartas de jogo.** Todas as cartas de jogo base vão ser grátis para todos os jogadores, em todas as temporadas. Elas não podem ser negociadas e existem para jogar. Nas palavras da Koin, "um jogador nunca vai precisar comprar um pacote ou ter uma versão colecionável para montar um deck competitivo": o estúdio chama isso de free-to-compete.
- **Cartas colecionáveis.** Itens do inventário do Steam à parte, que são seus e que você pode negociar. Até a versão colecionável padrão tem um visual diferente da carta de jogo, com outra moldura e uma visualização que põe a ilustração em primeiro plano.

A escassez que a Koin descreve vale só para o lado colecionável: edições, tratamentos de arte, notas, produtos lacrados e procedência de torneio. Ela "nunca vai limitar o acesso ao pool de cartas competitivo", e o fim de uma edição nunca tira uma carta do jogo. O que o dinheiro compra e o que não compra está no [nosso guia do free-to-compete](/pt/guides/is-origins-tcg-pay-to-win).

## Myths and Legends e a Alpha Edition {#alpha-edition}

O primeiro set é **Myths and Legends**, com **218 personagens**. O seu primeiro lançamento colecionável é a **Alpha Edition**, que só vai estar disponível pelo Kickstarter, em 27 de outubro segundo o CEO (o nosso [guia do Kickstarter](/pt/guides/origins-tcg-kickstarter) tem os detalhes). Toda carta Alpha leva uma **marca Alpha** na frente, assim a edição continua reconhecível. Um personagem pode voltar em um set posterior, mas não na sua versão Alpha: quando a janela fechar, a Koin diz que não vai emitir mais cartas, pacotes, caixas de boosters nem cases Alpha.

O sistema de colecionáveis está previsto para estrear **depois do Steam Next Fest** (19–26 de outubro), e o post de 9 de outubro diz que tudo vai ser negociável pelo Steam desde o "dia 1".

## Um set novo a cada 3 a 4 meses {#ciclo-dos-sets}

A Koin prevê um set novo a cada 3 a 4 meses. Cada set padrão tem uma **janela de venda de 3 meses**, durante a qual as cartas colecionáveis e os produtos lacrados são vendidos pelo Origins, pelas lojas locais de jogos participantes (o [Digital LGS Program](/pt/news/digital-lgs-program) apresentado em 6 de outubro) e por parceiros online aprovados. Depois disso, as únicas cópias que restam são as que os colecionadores já têm, negociáveis no Mercado da Comunidade Steam.

## Os produtos lacrados continuam lacrados {#lacrados}

Pacotes, caixas de boosters e cases vão ser itens individuais do inventário do Steam: você pode abri-los, negociá-los ou mantê-los lacrados. Caixas de boosters e cases são **só em pré-venda**, então nenhuma unidade lacrada nova é acrescentada depois que essa janela fecha. Nas palavras da Koin, o produto lacrado continua fazendo parte da coleção "em vez de virar uma tela de compra temporária que some depois de aberta".

## Raridade, tratamentos e grading {#raridade-grading}

Uma carta colecionável pode variar em cinco camadas: edição, raridade, nota, condição digital e status de promo. Nenhuma delas muda o que a carta faz em uma partida. Os pacotes de colecionador podem conter cartas colecionáveis padrão, variantes de **arte alternativa**, cartas **Storybook** animadas e **cartas com erro** digitais.

Sobre o grading, os dois posts não soam iguais. Em 29 de setembro, a Koin o descreve como decidido: o conteúdo de um pacote é definido antes de ser aberto, e quando uma carta colecionável é revelada "o sistema sorteia a sua nota". O grading é "automático, instantâneo e gratuito", com base em centralização, cantos, bordas e superfície, com defeitos digitais visíveis que explicam o resultado. Em 2 de outubro o tom é mais cauteloso: "Estamos estudando um sistema de grading digital" em que vários parâmetros compõem a nota e os defeitos variam de carta para carta. Os dois posts dão a mesma escala, **de 1 a 10 com meios pontos**; o resto ainda pode mudar, e na atualização do playtest de 1º de outubro a equipe pediu aos jogadores que [ignorassem a tela "How Grading Works"](/pt/news/playtest-patch-notes-1001#gradacao) por enquanto. A nota é separada da raridade e da arte e, segundo a Koin, notas baixas também podem ser colecionáveis, porque tornam uma cópia mais específica.

## Cartas de torneio: o Dracula 1/1 {#cartas-de-torneio}

Algumas cartas colecionáveis nunca vão estar em pacotes nem em lojas: promos de torneio ultrarraras, que só se ganham competindo. O primeiro exemplo é a Crimson Cup, cujo vencedor ganha uma **carta promocional 1/1 de Dracula** e vai ser, nas palavras da Koin, a única pessoa a tê-la, para sempre. Os outros prêmios estão na nossa [tabela de prêmios da Crimson Cup](/pt/news/crimson-cup-prizepool-qualifiers#premios).

## Primeiras edições e escassez, segundo a Koin {#escassez}

O post de 9 de outubro argumenta que, nos jogos de cartas físicos, a primeira tiragem fica escassa porque é aberta e jogada antes de o público chegar. Como exemplos, cita uma caixa de boosters de Pokémon Base Set 1st Edition de 1999, vendida por cerca de 100 a 120 dólares e cujas cópias lacradas teriam sido vendidas por algo entre 10.000 e mais de 250.000 dólares, e uma caixa de boosters de Magic Alpha de 1993, cerca de 88 dólares no varejo, cujos pacotes lacrados seriam negociados por 8.000 a 12.000 dólares. São números da Koin, não nossos.

A própria Koin acrescenta que esses resultados levaram décadas, dependeram de os dois jogos se tornarem enormes e "não são uma fórmula", e o post de 29 de setembro afirma que a tiragem limitada "não garante demanda, valor de mercado nem valorização". Relatamos o que o estúdio diz: nada aqui é um motivo para comprar. Colecionar é opcional, e você pode jogar Origins de forma competitiva sem gastar nada.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Os preços e o tamanho das tiragens da Alpha Edition e dos sets seguintes.
- Se o grading vai funcionar exatamente como descrito em 29 de setembro, e como a "condição digital" se diferencia da nota.
- Que dia é o "dia 1" das trocas no Steam, e como os colecionáveis atuais da demo se encaixam no novo sistema.
- O nome e a data do segundo set, e as probabilidades das artes alternativas, das Storybook animadas e das cartas com erro.
- Como funciona a janela de 3 meses entre o Origins, as lojas e os parceiros online.

## De onde vem {#fontes}

Três posts da conta oficial de Origins TCG no X: [29 de setembro](https://x.com/origins_tcg/status/2105048221139747258) (sets, Alpha Edition, grading), [2 de outubro](https://x.com/origins_tcg/status/2106087343895486639) (os dois sistemas de cartas e o sistema de colecionáveis) e [9 de outubro de 2026](https://x.com/origins_tcg/status/2108619922586898629) (primeiras edições e tiragens). Até 11 de outubro não há nenhum post no Steam sobre esses temas.`,
    faq: [
      {
        q: "Preciso comprar pacotes para competir em Origins TCG?",
        a: "Não. Segundo a Koin Games, todas as cartas de jogo base vão ser grátis para todos os jogadores, em todas as temporadas, e um jogador nunca vai precisar comprar um pacote ou ter uma versão colecionável para montar um deck competitivo. As cartas colecionáveis são itens do Steam à parte e negociáveis, e os pacotes são opcionais.",
      },
      {
        q: "O que é a Alpha Edition de Origins TCG?",
        a: "O primeiro lançamento colecionável de Myths and Legends, o primeiro set de Origins, com 218 personagens. Ela só vai estar disponível pelo Kickstarter, toda carta Alpha leva uma marca Alpha na frente e, quando a janela fechar, a Koin diz que não vai emitir mais cartas, pacotes, caixas de boosters nem cases Alpha.",
      },
      {
        q: "Como vai funcionar o grading das cartas em Origins TCG?",
        a: "Toda carta colecionável recebe uma nota automaticamente quando é aberta, em uma escala de 1 a 10 com meios pontos. Em 29 de setembro, a Koin descreveu o grading como automático, instantâneo e gratuito, com base em centralização, cantos, bordas e superfície; em 2 de outubro, disse que ainda está estudando o sistema, então os detalhes podem mudar.",
      },
      {
        q: "Com que frequência Origins TCG vai lançar sets novos?",
        a: "A Koin Games prevê um set novo a cada 3 a 4 meses. Os sets padrão têm uma janela de venda de 3 meses pelo Origins, pelas lojas de jogos participantes e por parceiros online aprovados; depois disso, as cópias só vêm dos colecionadores, pelo Mercado da Comunidade Steam.",
      },
    ],
  },
  "playtest-patch-notes-0-7-1": {
    title: "Playtest 0.7.1 de Origins TCG: a ranqueada volta a contar para as missões e o mulligan do oponente aparece",
    metaTitle: "Notas do patch do playtest 0.7.1 de Origins TCG",
    description:
      "Playtest 0.7.1 de Origins TCG de 8 de outubro: a ranqueada volta a contar para as missões, o mulligan do oponente aparece e cerca de 20 bugs são corrigidos.",
    summary:
      "Em 8 de outubro, a Koin Games atualizou o playtest de Origins TCG para a versão 0.7.1, uma atualização pequena feita de correções e mudanças de qualidade de vida. As partidas ranqueadas voltam a contar para o progresso das missões, você pode ver quantas cartas o seu oponente trocou no mulligan, e a busca na coleção, o seletor de emotes e as vozes de três personagens melhoram. Não há mudanças de balanceamento: as estatísticas das cartas continuam as do patch 0.7.",
    highlights: [
      { label: "A ranqueada volta a contar para as missões", text: "e você ainda pode jogar as missões em PvE", anchor: "missoes-ranqueada" },
      { label: "O mulligan do oponente", text: "você vê quantas cartas ele trocou", anchor: "mulligan-do-oponente" },
      { label: "Uma busca na coleção mais esperta", text: "frases com várias palavras, e uma carta invocada encontra a carta que a invoca", anchor: "busca-na-colecao" },
      { label: "Emotes e vozes", text: "espaços de emote que se esvaziam, vozes novas para Hansel and Gretel, Huck Finn e Christopher Robin", anchor: "emotes-vozes" },
      { label: "Missões, tela inicial, tabuleiro", text: "mudanças de qualidade de vida e alguns elementos provisórios", anchor: "novidades" },
      { label: "Nenhuma mudança de balanceamento", text: "as estatísticas das cartas no OriginsMeta não mudam", anchor: "o-que-nao-muda" },
    ],
    body: `## Uma pequena atualização para o playtest {#atualizacao}

Em 8 de outubro, a Koin Games atualizou o playtest, a build separada da Demo 2.0 em que se entra pelo Discord oficial, para a versão 0.7.1. A equipe publicou as notas no canal game-announcements do [Discord oficial](https://discord.gg/originstcg) às 16:54 UTC e tirou a build do ar por algumas horas para subir a atualização. "Nada de importante, só algumas correções e melhorias de qualidade de vida", escreve a equipe: não há mudanças de balanceamento, mas várias das mudanças são coisas que os jogadores tinham pedido. Ela chega uma semana depois da [atualização do playtest de 1º de outubro](/pt/news/playtest-patch-notes-1001), cujo anúncio não tinha número de versão.

## As novidades {#novidades}

### O mulligan do oponente {#mulligan-do-oponente}

Durante a fase de mulligan, agora você pode ver quantas cartas o seu oponente trocou. Os jogadores pediram isso no Discord, e a equipe diz que a ideia era tão boa que a implementou já no dia seguinte. O [patch 0.6.1](/pt/news/patch-0-6-1-ranked) já tinha acrescentado uma prévia da Lendária do oponente durante o mulligan.

### Missões, tela inicial e o resto {#missoes-tela-inicial}

- **Missões, Chefes e Recompensas** recebem algumas melhorias de qualidade de vida, assim como a **tela inicial**. As notas não dizem quais.
- Os **Commanders**, como as notas os chamam, agora dizem uma fala e mostram a sua placa com o nome quando você os inspeciona.
- **Efeitos no tabuleiro:** clicar pelo tabuleiro agora dispara efeitos visuais e sonoros. A equipe diz que os dois são provisórios e pede aos jogadores que não os julguem com muita severidade.
- **Cinemática de introdução:** é exibido um filme de introdução provisório, e a equipe sabe que ele ainda está muito em construção.

## As melhorias {#melhorias}

### A ranqueada volta a contar para as missões {#missoes-ranqueada}

Com a atualização de 1º de outubro as missões passaram a ser só PvE, e naquela build as missões de deck não podiam ser completadas pela ranqueada: a equipe tinha prometido reativar isso em uma build futura ([nosso artigo](/pt/news/playtest-patch-notes-1001#missoes-ranqueada)). Com a 0.7.1, as partidas ranqueadas PvP voltam a contar para o progresso das missões. Se você preferir, ainda pode jogar as missões em PvE pela seção Missões: a escolha é sua. Como a ranqueada funciona na demo está no [nosso guia da ranqueada](/pt/guides/origins-tcg-ranked).

### A busca na coleção {#busca-na-colecao}

A busca na coleção agora aceita frases com várias palavras, e procurar algo que uma carta invoca também encontra a carta que o invoca. No OriginsMeta, a busca em [Cartas](/pt/cards) e no [deck builder](/pt/deck-builder) já olha os nomes e o texto das cartas.

### Emotes e vozes {#emotes-vozes}

- No seletor de emotes agora você pode esvaziar um espaço, o que deixa a configuração dos seus emotes um pouco mais fácil.
- Hansel and Gretel, Huck Finn e Christopher Robin têm vozes novas. Os jogadores tinham dito que elas soavam velhas demais para os personagens, e a equipe escreve que internamente todo mundo dizia o mesmo.

### Cerca de 20 bugs corrigidos {#bugs-corrigidos}

Pelas contas da equipe, cerca de 20 bugs foram corrigidos. As notas não os listam, e a equipe pede feedback e qualquer coisa que tenha deixado passar no Discord.

## O que não muda {#o-que-nao-muda}

- **Nenhuma mudança de balanceamento.** As estatísticas das cartas continuam as do [patch 0.7](/pt/news/patch-0-7) de 29 de setembro, o último de balanceamento antes da Crimson Cup: as páginas das cartas, o [deck builder](/pt/deck-builder) e o [MetaShifting](/pt/metashifting) não mudam.
- **O playtest não é a demo principal.** Estas mudanças estão na build do playtest; a demo no Steam, a que explicamos no [nosso guia para jogar a demo](/pt/guides/play-the-demo), mantém a sua própria versão até a Koin atualizá-la.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Quando as mudanças da 0.7.1 vão chegar à demo principal no Steam.
- Quais bugs foram corrigidos: as notas só dão a contagem, cerca de 20.
- O que muda exatamente em Missões, Chefes, Recompensas e na tela inicial.
- Quando os efeitos no tabuleiro e a cinemática de introdução, os dois provisórios por enquanto, vão ficar definitivos.

## Também naquela semana: o torneio de treino #2 {#torneio-de-treino}

No mesmo canal, a equipe anunciou o segundo torneio de treino para o sábado, 10 de outubro, às 14:00 UTC (16:00 CEST): cinco rodadas suíças, melhor de três, ninguém eliminado e, ao contrário do primeiro, sem Conquest, então nenhum deck para enviar. A Koin anunciou os torneios de treino semanais em 5 de outubro ([nosso artigo](/pt/news/crimson-cup-prizepool-qualifiers#treino)).

## De onde vêm estas notas {#fontes}

As notas do patch 0.7.1 que a equipe publicou no [Discord oficial de Origins TCG](https://discord.gg/originstcg) em 8 de outubro de 2026, no canal game-announcements. Até 11 de outubro não há nenhum post no Steam sobre esta atualização: o mais recente é de 5 de outubro.`,
    faq: [
      {
        q: "As partidas ranqueadas contam para as missões no playtest de Origins TCG?",
        a: "Sim, de novo, desde o playtest 0.7.1 de 8 de outubro de 2026: as partidas ranqueadas PvP fazem as missões avançarem. Você ainda pode jogar as missões em PvE pela seção Missões. Na build de 1º de outubro, as missões de deck não podiam ser completadas pela ranqueada.",
      },
      {
        q: "O playtest 0.7.1 muda as estatísticas das cartas?",
        a: "Não. Ele não tem mudanças de balanceamento: as estatísticas das cartas continuam as do patch 0.7 de 29 de setembro de 2026, o último de balanceamento antes da Crimson Cup, e as páginas das cartas no OriginsMeta não mudam.",
      },
      {
        q: "Dá para ver o mulligan do oponente em Origins TCG?",
        a: "No playtest, desde a 0.7.1, você vê quantas cartas o seu oponente trocou durante a fase de mulligan. Ainda não sabemos quando a mudança vai chegar à demo principal no Steam.",
      },
    ],
  },
  "upgrade-meta-1013": {
    title: "Upgrade Meta: obrigado pelas quase 200 partidas, e o OriginsMeta Tracker 0.4.1 deixa você criar o seu layout",
    metaTitle: "OriginsMeta Tracker 0.4.1 para Origins TCG",
    description:
      "Obrigado pelo feedback e pelas quase 200 partidas em um dia. O OriginsMeta Tracker 0.4.1 para Origins TCG traz quatro layouts, Setup e correções.",
    summary:
      "Obrigado: no dia 12 de outubro vocês nos mandaram muito feedback e registraram quase 200 partidas com o OriginsMeta Tracker, mesmo com os servidores do jogo caindo e voltando durante boa parte do dia. Essas partidas já estão no Analytics. Saiu a versão 0.4.1 com o que vocês pediram: quatro layouts de painéis para escolher, painéis só durante a partida, uma página Setup e as correções que vocês relataram.",
    highlights: [
      { label: "Obrigado", text: "quase 200 partidas registradas em 12 de outubro", anchor: "obrigado" },
      { label: "Crie o seu layout", text: "quatro estilos para os painéis: Classic, Minimal, Structured e Custom", anchor: "layout" },
      { label: "Só durante a partida", text: "painéis que aparecem na primeira rodada e somem no final", anchor: "na-partida" },
      { label: "Setup", text: "a página principal mostra só o seu jogo", anchor: "setup" },
      { label: "Correções", text: "nada de casa vazia no Deck tracker, decks alterados lidos na hora", anchor: "correcoes" },
    ],
    body: `## Obrigado {#obrigado}

Em um só dia vocês nos mandaram muito feedback, no nosso Discord e pelo site, e no dia 12 de outubro registraram **quase 200 partidas** com o OriginsMeta Tracker, mesmo com os servidores do jogo caindo e voltando durante boa parte do dia. Cada partida entra nos win rates do [Analytics](/pt/analytics): Lendárias, decks da comunidade, arquétipos e cartas, patch a patch, só totais. Muitas das novidades abaixo saíram direto das mensagens de vocês.

## Crie o seu layout {#layout}

Os painéis sobre o jogo agora têm quatro estilos, a partir do novo botão **Create your layout** ao lado do nome do seu deck (o app está em inglês):

- **Classic**: o seu deck em uma coluna à esquerda, com a Lendária em faixa como no nosso [deck builder](/pt/deck-builder); a Lendária e as cartas reveladas do oponente em uma faixa no canto superior direito.
- **Minimal**: duas faixas, as suas 12 cartas e a Lendária embaixo à esquerda, ao lado da sua mão, e as do oponente em cima à direita.
- **Structured**: duas colunas nas laterais; à direita, sobre o painel de mana do jogo, as cartas do oponente, as que ainda restam no deck dele e a mana dos dois jogadores com a direção do combate.
- **Custom**: você escolhe vertical ou horizontal, cartas ilustradas ou só os nomes em linhas, cartas por linha, opacidade do fundo, se as cartas esgotadas somem e o que cada painel mostra.

Cada estilo lembra onde você colocou os painéis dele, e a fonte do OBS segue o estilo que você escolher.

## Painéis só durante a partida {#na-partida}

Uma nova opção mostra os painéis só enquanto você joga: eles aparecem na primeira rodada e somem uns 30 segundos depois do fim, também na fonte do OBS. Ela usa o scanner de tela: com o scanner desligado, os painéis continuam visíveis.

## Setup e uma página principal mais limpa {#setup}

A página principal do app agora mostra só o seu jogo: o deck que você escolheu, os seus números, as suas partidas e os resultados. A conta, o scanner de tela, os painéis e as opções do app ficam atrás do botão **Setup**. O tutorial recomeça uma vez para todo mundo, para mostrar para onde as coisas foram.

## Correções e atualizações {#correcoes}

- Acabou a casa vazia no fim do Deck tracker: era um marcador que o jogo guarda em alguns decks, não uma carta.
- Um deck que você muda no jogo se atualiza na hora no tracker, sem esperar a próxima partida.
- Quando sai uma versão nova, um aviso em destaque pede que você espere antes de abrir o jogo: o app só se atualiza com o jogo fechado.

O [guia de instalação](/pt/tracker#instalacao) da página Tracker agora tem cinco passos curtos.

## Como atualizar {#como-atualizar}

Se você já tem o OriginsMeta Tracker, ele se atualiza sozinho para a 0.4.1 com o jogo fechado. Se você é novo, baixe na [página Tracker](/pt/tracker): a conta OriginsMeta é gratuita.

O OriginsMeta é um site de fãs não oficial, não afiliado à Koin Games.`,
    faq: [
      { q: "Como mudo o estilo dos painéis do OriginsMeta Tracker?", a: "Aperte Create your layout, ao lado do nome do seu deck na página principal do app: ele abre o Setup nos quatro estilos (Classic, Minimal, Structured e Custom). Os painéis abertos reabrem no estilo novo." },
      { q: "Preciso baixar o OriginsMeta Tracker 0.4.1 de novo?", a: "Não: se você já tem o app, ele se atualiza sozinho para a 0.4.1 com o jogo fechado. Quem é novo baixa na página Tracker com uma conta OriginsMeta gratuita." },
    ],
  },
  "upgrade-meta-1012": {
    title: "Upgrade Meta: OriginsMeta Tracker 0.4.0 para todos, win rates abertos no Analytics e um menu novo",
    metaTitle: "OriginsMeta Tracker 0.4.0 para Origins TCG",
    description:
      "O OriginsMeta Tracker 0.4.0 é para todos com uma conta gratuita: registra as suas partidas de Origins TCG, e os win rates estão abertos a todos no Analytics.",
    summary:
      "O OriginsMeta Tracker, o nosso app para Windows que registra as suas partidas de Origins TCG, agora está disponível para todos com uma conta OriginsMeta gratuita: a versão 0.4.0 é baixada na página Tracker. Os win rates que ele coleta estão abertos a todos na nova seção Analytics, e o menu muda: Guias, Cartas e Locais agora ficam em Database.",
    highlights: [
      { label: "OriginsMeta Tracker para todos", text: "a versão 0.4.0, o novo nome do OriginsMeta Analytics, na página Tracker", anchor: "tracker" },
      { label: "Só com uma conta", text: "a conta é gratuita, e o app só funciona vinculado a ela", anchor: "conta" },
      { label: "Win rates no Analytics", text: "Lendárias, decks, arquétipos e cartas, abertos a todos", anchor: "analytics" },
      { label: "Um menu novo", text: "Database com Guias, Cartas e Locais; Analytics com o Tracker", anchor: "menu" },
    ],
    body: `## OriginsMeta Tracker para todos {#tracker}

Até ontem o OriginsMeta Analytics, o nosso app para Windows dedicado a Origins TCG, estava em teste com Creators, Autores, jogadores Pro e o Staff ([a versão de 11 de outubro](/pt/news/upgrade-meta-1011)). A partir de hoje ele se chama **OriginsMeta Tracker** e qualquer pessoa pode baixar: a versão 0.4.0 está na [página Tracker](/pt/tracker), com o [guia de instalação passo a passo](/pt/tracker#instalacao).

Ele faz o que já fazia: registra as suas partidas sozinho poucos segundos depois do fim, lê as cartas jogadas na janela do jogo com o scanner de tela, mostra o Deck tracker ao vivo com as cartas do oponente e adiciona um overlay para o OBS. Ele nunca mexe no jogo, e nenhuma imagem sai do seu PC.

## Só com uma conta OriginsMeta {#conta}

Para baixar o app, você faz login no OriginsMeta: a conta é gratuita. O app só funciona vinculado à sua conta: depois de instalar, crie um código na [página Tracker da sua conta](/pt/account/tracker) e digite no app. O app confere a vinculação ao abrir e a cada 4 horas, enviando só o token dele.

Se você já tem o app, não precisa baixar de novo: ele se atualiza sozinho para a versão 0.4.0 e depois pede que você vincule a sua conta, se ainda não tiver feito isso.

## Win rates, abertos a todos no Analytics {#analytics}

Os win rates calculados com as partidas registradas pelo app agora estão abertos a todos no [Analytics](/pt/analytics): Lendárias, decks da comunidade, arquétipos, cartas, confrontos entre Lendárias e as Lendárias que você mais enfrenta, patch a patch. Só totais: nunca nomes, partidas avulsas nem quem jogou. Os decks da comunidade mostram o win rate da sua lista exata na página deles e na [lista de decks](/pt/decks).

Até ontem esses números eram a aba "Win rate" da tier list: o endereço antigo agora leva ao Analytics.

## Um menu novo {#menu}

O menu do topo muda para abrir espaço: **Database** reúne [Guias](/pt/guides), [Cartas](/pt/cards) e [Locais](/pt/locations), e **Analytics** tem os win rates e a página [Tracker](/pt/tracker). No celular, você encontra tudo no Menu.

O OriginsMeta é um site de fãs não oficial, não afiliado à Koin Games.`,
    faq: [
      { q: "Como baixo o OriginsMeta Tracker?", a: "Faça login no OriginsMeta (a conta é gratuita), abra a página Tracker e aperte o botão de download. O guia de instalação na mesma página explica cada passo, desde extrair o zip até vincular o app à sua conta." },
      { q: "Dá para usar o OriginsMeta Tracker sem conta?", a: "Não: desde a versão 0.4.0 o app só funciona vinculado a uma conta OriginsMeta. Ele confere a vinculação ao abrir e a cada 4 horas, enviando só o token dele." },
      { q: "Onde ficam os win rates de Origins TCG no OriginsMeta?", a: "No Analytics, no menu do topo: os win rates de Lendárias, decks da comunidade, arquétipos e cartas, patch a patch, a partir das partidas registradas com o OriginsMeta Tracker." },
    ],
  },
  "upgrade-meta-1011": {
    title: "Upgrade Meta: OriginsMeta Analytics 0.3.4, o tracker de partidas de Origins TCG com um Deck tracker ao vivo",
    metaTitle: "OriginsMeta Analytics 0.3.4: tracker de Origins TCG",
    description:
      "OriginsMeta Analytics 0.3.4: o app para Windows que registra suas partidas de Origins TCG, com Deck tracker ao vivo e cartas do oponente. Em breve para todos.",
    summary:
      "Saiu o OriginsMeta Analytics 0.3.4, a versão que fecha esta semana de trabalho no nosso app para Windows dedicado a Origins TCG. Ele registra as suas partidas sozinho enquanto você joga, lê as cartas na janela do jogo e mostra um Deck tracker ao vivo: o seu deck com as cartas que você já comprou, as cartas que restam no deck, a vida do seu herói e as cartas do oponente à medida que aparecem. Hoje ele está em teste com Creators, Autores, jogadores Pro e o Staff; em breve estará disponível para todos.",
    highlights: [
      { label: "As suas partidas, registradas", text: "resultado, deck, rodadas, as cartas jogadas pelos dois lados e a Lendária do oponente, sozinho, poucos segundos depois do fim", anchor: "partidas" },
      { label: "Deck tracker ao vivo", text: "as suas 12 cartas que escurecem quando você as compra, a Lendária, as cartas que restam no deck e a vida do seu herói", anchor: "deck-tracker" },
      { label: "As cartas do oponente", text: "a Lendária dele, a vida dele e as cartas que ele revela, uma a uma", anchor: "oponente" },
      { label: "Tela cheia ou janela", text: "qualquer tamanho, demo e playtest, e ele se atualiza sozinho", anchor: "tela" },
      { label: "Em breve para todos", text: "hoje está em teste com Creators, Autores, jogadores Pro e o Staff", anchor: "para-todos" },
    ],
    body: `## Versão 0.3.4 {#versao}

O OriginsMeta Analytics é o nosso app para Windows dedicado a Origins TCG: ele registra as suas partidas enquanto você joga e mostra, ao vivo, o que está acontecendo no seu deck. A versão 0.3.4, lançada em 11 de outubro de 2026, fecha uma semana de trabalho em que o app aprendeu a ler as partidas na janela do jogo, já que o patch 0.7 não salva mais os dados da partida no seu PC. Ainda é uma versão de teste: o screenshot da capa vem de uma partida real da Demo 2.0, com os dois painéis do app por cima mostrando o que eles liam naquele momento (rodada 7) e os nomes dos jogadores removidos.

## As suas partidas, registradas sozinhas {#partidas}

Você abre o app, joga, e poucos segundos depois do fim a partida está no seu histórico: resultado, o deck que você escolheu no jogo, as rodadas, as cartas jogadas por você e pelo oponente rodada a rodada e a Lendária do oponente, vista na tela do VS. Se você vincular o app à sua conta OriginsMeta, as suas partidas também aparecem no site.

Para ler as cartas, o app usa o **scanner de tela**: ele olha só a janela de Origins TCG, reconhece as cartas no seu PC e nunca envia imagens para lugar nenhum. Ao site chegam só os IDs das cartas, nunca os nomes dos jogadores. Ele nunca mexe no jogo: nenhum arquivo gravado, nenhuma memória lida, nada que mude o funcionamento do jogo.

## O Deck tracker ao vivo {#deck-tracker}

O novo Deck tracker, desenhado por Davdas para uma olhada rápida e não para leitura: as suas 12 cartas em tamanho grande, em uma grade 4 × 3 por custo. Uma carta fica apagada quando você comprou uma das duas cópias ("1/2") e escurece quando comprou as duas: o app também lê as cartas da sua mão. Embaixo, a sua Lendária sozinha (ela escurece, com um zoom, no momento em que você a compra), as cartas que ainda estão no seu deck e a vida do seu herói, os dois segmentos do anel embaixo do herói.

![O Deck tracker durante uma partida da Demo 2.0: cartas compradas escurecidas, 8 cartas restantes no deck, 2 segmentos de vida](/media/analytics/deck-tracker-me.webp)

## As cartas do oponente {#oponente}

Um segundo painel, um pouco menor, para o oponente: a Lendária dele, a vida dele e as cartas que ele revela, que aparecem uma a uma ao longo da partida. Ele começa vazio e nunca mostra casas vazias.

![O painel do oponente: Dracula, um segmento de vida restante, Quasimodo e Captain Ahab revelados](/media/analytics/deck-tracker-opp.webp)

Os dois painéis ficam sobre o jogo, sem a moldura do Windows: arraste para onde quiser, alargue pelas bordas e eles nunca precisam de rolagem. Os mesmos painéis também são uma fonte de navegador para o OBS, para quem faz live.

## Tela cheia ou janela, demo e playtest {#tela}

O app funciona com Origins TCG em tela cheia ou em uma janela de qualquer tamanho e formato, em qualquer escala do Windows, com a Demo do Steam e com o playtest. Quando publicamos uma versão nova, ele baixa e reinicia atualizado sozinho, nunca durante uma partida.

## Em breve para todos {#para-todos}

Hoje o OriginsMeta Analytics está em teste com Creators, Autores, jogadores Pro e o Staff do site: eles jogam com ele todos os dias e nos contam o que não funciona. Em breve ele estará disponível para todos baixarem, junto com as páginas de win rate que vão usar as partidas de quem vincular o app (só totais, nunca quem jogou). Vamos anunciar a data aqui e no [nosso Discord](https://discord.gg/RAG7nnrNGP).

O OriginsMeta é um site de fãs não oficial, não afiliado à Koin Games.`,
    faq: [
      { q: "Quando o OriginsMeta Analytics vai estar disponível para todos?", a: "Em breve: hoje ele está em teste com Creators, Autores, jogadores Pro e o Staff. Vamos anunciar a data nas notícias e no Discord do OriginsMeta." },
      { q: "O OriginsMeta Analytics altera ou lê o jogo?", a: "Ele nunca mexe no jogo: lê só a imagem da janela de Origins TCG e os arquivos que o jogo salva no seu PC, sem gravar nada. As imagens ficam no seu PC e ao site chegam só os IDs das cartas, nunca os nomes dos jogadores." },
      { q: "Funciona em tela cheia e em janela?", a: "Sim, desde a versão 0.3.4: tela cheia ou uma janela de qualquer tamanho e formato, em qualquer escala do Windows, com a Demo do Steam e com o playtest." },
    ],
  },
  "upgrade-meta-1007": {
    title: "Upgrade Meta: o OriginsMeta fala francês, a quarta língua do site, com todas as cartas, guias e notícias",
    metaTitle: "Upgrade Meta: OriginsMeta para Origins TCG em francês",
    description:
      "O OriginsMeta agora está em francês: interface, notícias, guias, 230 cartas, 44 locais, deck builder e tier lists, com os textos das cartas lidos no jogo.",
    summary:
      "Desde 7 de outubro de 2026, o OriginsMeta também está em francês: interface, notícias, os 20 guias, as 230 cartas, os 44 locais, FAQ, eventos, MetaShifting, deck builder, tier lists e páginas da comunidade, em originsmeta.com/fr com os mesmos endereços das outras línguas. Desde 8 de outubro os textos das cartas em francês são os oficiais do jogo, lidos no jogo carta por carta. Guias de decks, guias da comunidade e quadrinhos são traduzidos para o francês automaticamente, e se você lê francês e encontrar um erro, escreva para nós.",
    highlights: [
      { label: "O francês chegou", text: "o site inteiro em /fr: interface, notícias, guias, cartas, locais, FAQ, eventos, MetaShifting, deck builder, tier lists e comunidade", anchor: "frances" },
      { label: "Textos das cartas, agora os do jogo", text: "desde 8 de outubro as páginas das cartas em francês mostram o texto oficial, lido no jogo, e o site inteiro usa as palavras-chave do jogo", anchor: "textos-das-cartas" },
      { label: "Comunidade em francês", text: "guias de decks, guias da comunidade e quadrinhos traduzidos automaticamente, torneios em francês, Discord com o link em francês", anchor: "comunidade" },
      { label: "Por que francês", text: "o jogo é traduzido para o francês e, depois do espanhol, ele é a quarta língua do site", anchor: "por-que-frances" },
      { label: "Ajude a gente", text: "se você lê francês e encontrar um erro, escreva para nós: o botão Feedback ou o nosso Discord", anchor: "ajuda" },
    ],
    body: `## O francês chegou {#frances}

Desde 7 de outubro de 2026, o OriginsMeta também está em francês, a quarta língua do site depois do inglês, do italiano e do espanhol. Você troca de língua com EN · IT · ES · FR no topo de cada página (no celular, dentro do Menu). Cada página mantém o mesmo endereço das outras línguas, com o prefixo /fr/: originsmeta.com/fr/cards, /fr/guides, /fr/deck-builder. Se o seu navegador está em francês, originsmeta.com leva direto à versão francesa, e hreflang e sitemap listam as quatro versões de cada página.

O que está em francês: a interface, as 32 notícias publicadas até agora, os 20 [guias](/pt/guides), as páginas das 230 [cartas](/pt/cards) (texto da carta e nota de origem), os 44 [locais](/pt/locations), o [FAQ](/pt/faq), os [eventos](/pt/tournaments), o histórico de balanceamento ([MetaShifting](/pt/metashifting)), o [deck builder](/pt/deck-builder), as [tier lists](/pt/tier-list) e as páginas da comunidade. Escrevemos em francês padrão, legível em todos os países francófonos, e os nomes das cartas continuam em inglês, como no jogo.

O francês já tinha aparecido na primeira versão do site, em setembro de 2026, e foi retirado em 15 de setembro: ele volta reconstruído do zero, com as mesmas regras de SEO das outras línguas (um H1 por página, title e description próprios, links internos, dados estruturados).

## Os textos das cartas em francês: os do jogo, desde 8 de outubro {#textos-das-cartas}

Atualização de 8 de outubro: lemos as cartas no jogo em francês. As 122 cartas da coleção da Demo 2.0 agora mostram o texto oficial em francês nas suas páginas, como em italiano e espanhol, e o site inteiro (páginas das cartas, tags das palavras-chave, guias, notícias, deck builder) usa as palavras-chave do jogo. Três são diferentes do glossário provisório com que começamos: First Strike é "Première frappe" (não "Initiative"), um espaço no tabuleiro é uma "case" e os personagens Evil, no texto das regras, são "Mauvais". As cartas criadas e as cartas removidas, que a coleção do jogo não mostra, continuam sendo uma tradução nossa, agora com o glossário do jogo, e as páginas delas dizem isso. Os 44 locais ainda não foram conferidos no jogo em nenhuma língua.

Quando o francês chegou, em 7 de outubro, os textos das cartas eram uma tradução do OriginsMeta, escrita com um glossário provisório das palavras-chave (On Reveal "À la révélation", Shield "Bouclier", Trample "Piétinement", Deathtouch "Contact mortel", Defender "Défenseur", First Strike "Initiative"), e cada página de carta em francês dizia isso.

## A comunidade em francês {#comunidade}

O que a comunidade publica também é traduzido para o francês, automaticamente, depois da publicação, como já acontece entre inglês, italiano e espanhol: os guias dos decks publicados (decks individuais e decks de torneio), os guias da comunidade e os quadrinhos dos creators. As traduções do que já está no ar chegam nos próximos dias. Os torneios também podem ser criados em francês, e o [nosso Discord](https://discord.gg/RAG7nnrNGP) anuncia os conteúdos novos também com o link para a página em francês.

## Por que francês {#por-que-frances}

Origins TCG é traduzido para o francês: a página do jogo no Steam lista o francês entre as suas 13 línguas da interface (o áudio completo é só em inglês). Depois do [espanhol, que chegou em 25 de setembro](/pt/news/upgrade-meta-0925), o francês é a quarta língua do OriginsMeta, pelo mesmo motivo: ser lido nas línguas que o jogo fala.

## Ajude a gente a acertar {#ajuda}

Se você lê francês e encontrar um erro, uma frase estranha ou uma palavra-chave que não bate com o jogo, conte para nós: com o botão Feedback, em todas as páginas, ou no nosso Discord. Lemos tudo e corrigimos na próxima atualização.`,
    faq: [
      { q: "O OriginsMeta está disponível em francês?", a: "Sim, desde 7 de outubro de 2026: o site inteiro, com guias, notícias, cartas, locais, tier lists e o deck builder. Você troca de língua com EN · IT · ES · FR no topo da página; os guias dos decks da comunidade, os guias e os quadrinhos são traduzidos automaticamente." },
      { q: "Os textos das cartas em francês são oficiais?", a: "Sim, desde 8 de outubro de 2026: lemos no jogo em francês as 122 cartas da coleção da Demo 2.0, e as páginas delas mostram o texto oficial, como em italiano e espanhol (lidos em 25 de setembro). As cartas criadas e as removidas, que a coleção do jogo não mostra, continuam sendo uma tradução nossa com o glossário do jogo, e as páginas delas dizem isso." },
      { q: "Os decks e os guias da comunidade são traduzidos para o francês?", a: "Sim, automaticamente depois da publicação: os guias dos decks publicados, os guias da comunidade e os quadrinhos dos creators. As traduções do que já está no ar chegam nos próximos dias, e os torneios também podem ser criados em francês." },
    ],
  },
  "upgrade-meta-1005": {
    title: "Upgrade Meta: decks de torneio, três decks do Conquest publicados juntos com um só guia",
    metaTitle: "Upgrade Meta: decks de torneio de Origins TCG",
    description:
      "Novidade no OriginsMeta: decks de torneio, três decks do Conquest de Origins TCG publicados juntos com um só guia, e as regras da Crimson Cup conferidas.",
    summary:
      "A seção Decks agora tem duas partes: decks individuais e decks de torneio. Um deck de torneio é um conjunto de três decks do Conquest publicados juntos com um só guia, que explica como eles funcionam em equipe, e o site confere as regras da Crimson Cup para você antes de publicar.",
    highlights: [
      { label: "Decks de torneio", text: "três decks do Conquest e um guia em uma só página, em Decks", anchor: "decks-de-torneio" },
      { label: "Como publicar", text: "modo Torneio no deck builder, depois “Publicar os 3 decks”", anchor: "publicar" },
      { label: "Regras do Conquest", text: "três Lendárias diferentes e pelo menos 8 cartas diferentes entre dois decks quaisquer", anchor: "regras" },
      { label: "A página de um conjunto", text: "o papel de cada deck, os três códigos do jogo, votos e guia traduzido", anchor: "pagina-do-conjunto" },
      { label: "Para streamers", text: "link curto, comando de chat !deck, overlay para o OBS e imagem do seu conjunto", anchor: "streamers" },
    ],
    body: `## Decks de torneio {#decks-de-torneio}

Em um torneio Conquest como a Crimson Cup você não leva um deck, leva três. Até agora o OriginsMeta só tinha decks individuais, então um conjunto de três precisava ser publicado como três páginas separadas, cada uma com o seu guia. Agora o menu [Decks](/pt/decks) tem duas partes: **Decks individuais** e **[Decks de torneio](/pt/decks/tournament)**.

Um deck de torneio são três decks publicados juntos, com **um só guia** para o conjunto inteiro: o plano de jogo dos três decks e o papel de cada um (quando escolher, quais confrontos ele cobre), mais pontos fortes, pontos fracos, confrontos e notas, se você quiser adicionar.

## Como publicar um deck de torneio {#publicar}

1. Abra o [deck builder](/pt/deck-builder) e passe para **Torneio (3 decks)**. O botão "Publicar um deck de torneio" na página [Decks de torneio](/pt/decks/tournament) já abre nesse modo.
2. Monte os decks A, B e C. A tabela embaixo dos decks mostra quantas cartas diferentes cada par tem.
3. Quando os três decks estiverem completos e seguirem as regras, aperte **Publicar os 3 decks**.
4. Dê um nome ao conjunto, escreva o plano de jogo e o papel de cada deck, e publique.

Você precisa estar [logado](/pt/login). Os seus decks de torneio ficam na [sua conta](/pt/account), onde você pode editar, ocultar ou excluir, e no seu perfil público. Cada conta pode publicar tantos decks de torneio quanto decks individuais (5 para contas da comunidade, 20 para Autores, sem limite para Creators, jogadores Pro e Staff), contados separadamente.

## As regras do Conquest, conferidas para você {#regras}

Cada conjunto segue as regras da Crimson Cup, as mesmas que o deck builder já usa:

- **três Lendárias diferentes**, uma por deck;
- **pelo menos 8 cartas únicas diferentes entre dois decks quaisquer**: cada carta conta uma vez, Lendária incluída, então dois decks podem compartilhar no máximo 5 cartas.

Se um conjunto não segue essas regras, o botão fica desligado e o deck builder diz o que está errado; o site confere de novo na hora de publicar. O nosso [guia do Conquest](/pt/guides/origins-tcg-conquest) explica como montar três decks que se sustentam juntos.

## A página de um conjunto {#pagina-do-conjunto}

- O plano de jogo no topo, depois **os três decks**: para cada um, o papel no conjunto, as cartas completas, o **código do jogo** para colar em Origins TCG e "Abrir no deck builder".
- Um quadro com as regras do Conquest e as cartas diferentes entre cada par de decks.
- **Votos** de 1 a 5 estrelas, como nos decks individuais (nunca no seu próprio conjunto).
- O guia é escrito em uma língua e **traduzido automaticamente** para as outras duas.
- Quando você publica, o conjunto é anunciado na hora no nosso [Discord](https://discord.gg/RAG7nnrNGP), em #community-decks, e quem segue você recebe uma notificação se você for Creator, Autor, jogador Pro ou Staff.
- Na sua conta você vê as visitas, os códigos copiados e os cliques dos seus conjuntos: são estimativas, como as dos decks individuais.

## Para streamers {#streamers}

Cada deck de torneio tem as mesmas ferramentas dos decks individuais, no menu "Para streamers" da página dele:

- um **link curto**, originsmeta.com/d/ seguido do código do conjunto, para falar na live;
- o **comando de chat !deck** para Nightbot, StreamElements e Fossabot, que escreve no chat o conjunto e as suas três Lendárias;
- um **overlay para o OBS** com os três decks, vertical ou horizontal;
- uma **imagem** do conjunto para baixar em 16:9 ou 9:16.

Comando e overlay aparecem só para quem publicou o conjunto. O [guia de ferramentas para lives](/pt/guides/streaming-tools) explica passo a passo como adicionar.

## Participe {#participe}

Monte os seus três decks no [deck builder](/pt/deck-builder), publique e mande o link para o seu time antes do torneio. Esteja entre os primeiros a publicar em [Decks de torneio](/pt/decks/tournament).`,
    faq: [
      { q: "Como publico três decks do Conquest juntos no OriginsMeta?", a: "No deck builder, passe para o modo Torneio, monte os decks A, B e C com três Lendárias diferentes e pelo menos 8 cartas diferentes entre dois decks quaisquer, depois aperte \"Publicar os 3 decks\" e escreva um só guia para o conjunto." },
      { q: "Os decks de torneio seguem as regras da Crimson Cup?", a: "Sim. Cada conjunto tem três Lendárias diferentes e pelo menos 8 cartas únicas diferentes entre dois decks quaisquer, Lendária incluída. O deck builder e o site conferem isso antes de o conjunto ir ao ar." },
    ],
  },
  "upgrade-meta-1003": {
    title: "Upgrade Meta: draft contra o Cérebro, versões dos decks, decks salvos e novos filtros de cartas",
    metaTitle: "Upgrade Meta: draft e versões dos decks de Origins TCG",
    description:
      "Novidade no OriginsMeta: draft de Origins TCG contra o nosso bot ou um amigo, decks atualizados para o patch 0.7, decks salvos e em alta, novos filtros.",
    summary:
      "Nos últimos dias o OriginsMeta ganhou um draft gratuito de Origins TCG, contra o nosso bot ou contra um amigo, e agora você pode atualizar os seus decks publicados para o patch 0.7 sem perder nome, guia e votos. Você também pode salvar os decks de que gosta, encontrar os que estão em alta, filtrar as cartas por custo, palavra-chave, Poder e Vida e ver o antes e depois das cartas alteradas em cada patch.",
    highlights: [
      { label: "Draft", text: "três formatos contra o Cérebro, o nosso bot, ou contra um amigo em uma sala on-line", anchor: "draft" },
      { label: "Versões dos decks", text: "atualize um deck publicado para o patch 0.7 e mantenha nome, guia e link", anchor: "versoes-dos-decks" },
      { label: "Decks salvos e em alta", text: "o botão Salvar, as ordens Em alta e Mais salvos e o filtro por versão do jogo", anchor: "decks-salvos" },
      { label: "Cartas e MetaShifting", text: "filtros por custo, palavra-chave, Poder e Vida, e o antes e depois de cada patch", anchor: "cartas" },
      { label: "OriginsMeta Analytics", text: "o nosso tracker de partidas, em pausa desde o patch 0.7: diga se você quer", anchor: "analytics" },
      { label: "Login e perfil", text: "o código do e-mail ao lado do link e uma página só para o seu perfil público", anchor: "conta" },
      { label: "Guias e quadrinhos", text: "o guia das ferramentas para lives e quadrinhos desenhados em mais de uma língua", anchor: "guias-quadrinhos" },
    ],
    body: `## Draft contra o Cérebro ou um amigo {#draft}

O [Draft](/pt/draft) é um jeito gratuito de montar um deck de Origins TCG com cartas que você escolhe uma de cada vez. Você escolhe a sua Lendária e as suas cartas e depois monta um deck com as regras do jogo (1 Lendária e 12 cartas, cada uma contando duas vezes: 25 cartas). São três formatos:

- **Troca**: você vê 3 cartas, fica com uma, dá uma ao oponente e a terceira é queimada.
- **Trio**: 3 cartas em comum, um jogador escolhe, depois o outro, e a terceira é queimada. Você vê tudo o que o oponente pega.
- **Pacotes**: pacotes de 6 cartas que vocês passam de um para o outro, como em um TCG de papel. Você não vê as escolhas do oponente.

**Contra o Cérebro** você joga na hora, sem conta: o Cérebro é o nosso bot e ele só sabe o que um jogador no lugar dele saberia. **Contra um amigo** você cria uma sala e manda o link ou o código: o draft começa assim que o seu amigo entra, com um cronômetro em cada escolha (quando o tempo acaba, o Cérebro escolhe por quem não escolheu). Os dois precisam estar logados.

No fim o Cérebro dá o veredito sobre os dois decks, de Excelente a Fraco, com base na curva, nas remoções e nas sinergias: é a opinião do bot, a partida de verdade é jogada no jogo. Você pode copiar o código do jogo, abrir o deck no [deck builder](/pt/deck-builder) ou desafiar um amigo no mesmo draft, com as mesmas cartas na mesma ordem.

## Versões dos decks {#versoes-dos-decks}

Depois do [patch 0.7](/pt/news/patch-0-7) muitos decks publicados tinham cartas que agora custam mais. Agora você pode **atualizar as cartas de um deck publicado** e manter o nome, o guia, os vídeos e o link: na página do seu deck, ou na [sua conta](/pt/account), aperte "Atualizar para a versão 0.7", mude as cartas no deck builder e salve. Antes de salvar você vê o que entra e o que sai.

As versões anteriores ficam na página do deck, em "Versões deste deck", com as mudanças e a avaliação de cada uma. Os votos nunca são apagados: a avaliação mostrada é a da versão atual, enquanto os votos antigos ficam com a versão que receberam.

## Decks salvos e em alta {#decks-salvos}

- **Salvar**: na página de cada deck há um botão para salvá-lo. Os seus decks salvos ficam na [sua conta](/pt/account), em "Decks salvos". Só você vê a lista.
- **Novas ordens** em [Decks](/pt/decks): **Em alta**, os decks que receberam mais atenção nesta semana (visitas, códigos copiados, votos e salvamentos), e **Mais salvos**.
- **Versão do jogo**: o painel de filtros de Decks agora tem a versão do jogo, com o número de decks de cada uma. Cada deck mostra o patch para o qual foi montado.

## Cartas e MetaShifting {#cartas}

- Em [Cartas](/pt/cards) há uma linha de filtros de custo (de 0 a 6, e 7+) sempre à vista, e em "Mais filtros" a palavra-chave e as faixas de Poder e Vida, além de um botão para limpar tudo.
- No [MetaShifting](/pt/metashifting), cada patch agora começa com "Antes e depois": cada carta cujo custo, Poder ou Vida mudou, lado a lado, com os valores alterados em destaque.

## OriginsMeta Analytics {#analytics}

O OriginsMeta Analytics é o nosso app para Windows que registra as suas partidas de Origins TCG sozinho enquanto você joga: o deck, o resultado, as Lendárias que você enfrentou, com um overlay sobre o jogo e para o OBS. Ele está pronto e funciona, mas desde o patch 0.7 o jogo não salva mais no seu PC os dados da partida que o app lia, então por enquanto ele está em pausa, e as páginas de win rate estão desligadas.

Queremos mostrá-lo ao time da Koin Games e perguntar se esses dados podem voltar a ficar disponíveis. Se você tem interesse, aperte **"Sim, eu quero"** na página: quanto mais jogadores pedirem, mais o pedido pesa.

## Login e perfil {#conta}

- **Código do e-mail**: o e-mail de login agora traz um código ao lado do link. Se o link abrir em outro navegador (no celular, no app do Gmail) ou não funcionar, digite o código no painel de login, em "Já tem o código do e-mail?".
- **A sua página pública**: na sua conta, embaixo da sua página pública, o botão "Editar minha página pública" leva a uma página só dela, com a sua bio, os canais, a foto e, para Creators, Autores, jogadores Pro e Staff, a vitrine.
- **Menu**: no computador, Tier list e Deck builder abrem um submenu, com as páginas da tier list, o Analytics e o Draft.

## Guias e quadrinhos {#guias-quadrinhos}

- Um guia novo: [fazer live de Origins TCG](/pt/guides/streaming-tools), com o overlay para o OBS, o comando de chat !deck, os links curtos e o selo LIVE, passo a passo.
- Os quadrinhos agora podem ter versões desenhadas em cada língua: quem lê vê a versão desenhada na sua língua em vez da tradução automática.
- Os guias dos decks publicados antes do patch 0.7 mantêm a estratégia como foi escrita, com uma nota no topo: as tabelas de cartas mostram os custos novos.

## Participe {#participe}

[Cadastre-se](/pt/login) de graça com o Discord ou o seu e-mail, experimente o [Draft](/pt/draft) e atualize os seus decks para o patch 0.7. E [entre no nosso Discord](https://discord.gg/RAG7nnrNGP): tudo o que entra no ar no site é postado lá.`,
    faq: [
      { q: "Existe um modo draft para Origins TCG?", a: "Ainda não no jogo, mas o OriginsMeta tem um gratuito em originsmeta.com/pt/draft: três formatos contra o Cérebro, o nosso bot, sem conta, ou contra um amigo em uma sala on-line. No fim você pode copiar o código do jogo do seu deck." },
      { q: "Como atualizo o meu deck publicado para o patch 0.7?", a: "Na página do seu deck ou na sua conta, aperte \"Atualizar para a versão 0.7\", mude as cartas no deck builder e salve. Nome, guia, vídeos e link continuam os mesmos, e a versão anterior fica na página com a sua avaliação." },
      { q: "Por que os win rates estão desligados?", a: "Desde o patch 0.7 o jogo não salva mais no seu PC os dados da partida que o OriginsMeta Analytics lia. O app está em pausa: se você quer, diga isso na página do Analytics, e nós vamos mostrar à Koin Games." },
    ],
  },
  "playtest-patch-notes-1001": {
    title: "Notas do playtest de Origins TCG: missões separadas da ranqueada, dois locais novos, animações mais rápidas",
    metaTitle: "Notas do playtest de Origins TCG: missões e ranqueada",
    description:
      "Atualização do playtest de Origins TCG de 1º de outubro: missões PvE separadas da ranqueada, filtros no deck builder, dois locais novos e um pool de torneio.",
    summary:
      "A Koin Games atualizou a build de playtest da Demo 2.0, a maior atualização dela desde a 0.6.3. As missões passam a ser só PvE e não ficam mais entre você e a ranqueada, o construtor de decks ganha mais filtros e chegam dois locais. As dez mudanças de balanceamento são as que a demo principal já tem.",
    highlights: [
      { label: "Missões e ranqueada separadas", text: "missões só PvE, matchmaking da ranqueada quando você quiser", anchor: "missoes-ranqueada" },
      { label: "Um construtor de decks com mais filtros", text: "palavras-chave ao passar o mouse, uma ou duas cópias bem visíveis", anchor: "deck-builder" },
      { label: "Ranking mundial na tela do VS", text: "para os jogadores Grandmaster", anchor: "grandmaster" },
      { label: "Animações mais rápidas", text: "e um controle separado para o volume das vozes", anchor: "velocidade-audio" },
      { label: "Dez mudanças de balanceamento", text: "todas já na demo principal e no OriginsMeta", anchor: "balanceamento" },
      { label: "Cinco mudanças de cartas novas nestas notas", text: "En Passant, Atordoado, Toque mortífero, Boitata, Reflection", anchor: "mudancas-novas" },
      { label: "Dois locais novos, um removido", text: "entram Ballroom e Tectonic Decay, sai Ashen Grove", anchor: "locais-novos" },
      { label: "Um pool de locais para os torneios", text: "as batalhas em sala também o usam", anchor: "pool-de-torneio" },
    ],
    body: `## O playtest alcança a demo {#playtest}

A Koin Games atualizou o playtest da Demo 2.0, a build separada em que você entra pelo Discord oficial. "Esta é a nossa maior atualização desde a 0.6.3", escreve o time, e avisa que a build acabou de sair do desenvolvimento: vai haver bugs e coisas provisórias. Muitas das mudanças, acrescenta o time, já tinham chegado à demo principal com [a atualização de 21 de setembro](/pt/news/demo-patch-notes-0921) e com o [patch 0.7](/pt/news/patch-0-7).

## Missões e ranqueada separadas {#missoes-ranqueada}

As missões e os chefes agora são totalmente PvE: você enfrenta só bots, e eles servem só para desbloquear decks. Eles têm o seu próprio botão Jogar na tela Missões, então o botão Jogar da tela inicial agora é só para o matchmaking de verdade, que você pode usar quando quiser.

- Você não precisa mais terminar todas as missões para o matchmaking da ranqueada encontrar um adversário: ele tenta achar um oponente adequado toda vez que você joga a ranqueada. O time ainda está trabalhando nisso.
- **Neste playtest, as missões dos decks não podem ser concluídas pelo modo ranqueado.** O time vai reativar isso em uma build futura. Se você ainda tem decks para desbloquear, jogue as missões pela área Missões.
- A trilha de recompensas distribui os prêmios por mais missões, e a tela Missões tem uma troca de deck para mudar o seu deck.

Como a ranqueada funciona na demo, e o que sabemos da ladder, está no [nosso guia da ranqueada](/pt/guides/origins-tcg-ranked).

**Atualização de 11 de outubro:** com a atualização 0.7.1 do playtest, de 8 de outubro, as partidas ranqueadas voltam a contar para as missões dos decks, e as missões continuam podendo ser jogadas em PvE pela área Missões ([as notas do patch 0.7.1](/pt/news/playtest-patch-notes-0-7-1#missoes-ranqueada)).

## Construtor de decks, feed de notícias e Grandmaster {#interface}

### Um construtor de decks com mais filtros {#deck-builder}

Uma nova barra de ferramentas com mais filtros. Ao passar o mouse sobre uma carta da coleção, aparecem as palavras-chave dela. O deck agora mostra claramente de quais cartas você tem duas cópias e de quais só uma: os jogadores novos tinham dificuldade com isso.

### Um feed de notícias no jogo {#feed-de-noticias}

O jogo tem o seu próprio feed de notícias: se você está lendo as notas lá, escreve o time, você já viu.

### Ranking mundial na tela do VS {#grandmaster}

Os jogadores da divisão Grandmaster, a mais alta, agora mostram o seu ranking mundial na tela do VS.

### Gradação das cartas: ainda não {#gradacao}

Os visuais da gradação das cartas não estão nesta atualização, e as informações de "How Grading Works" que você vai encontrar são provisórias: o time pede para ignorar. Ele pede, sim, feedback sobre a experiência de abrir pacotes, no Discord.

## Velocidade e áudio {#velocidade-audio}

As animações e as pausas entre elas estão mais rápidas. "Isso ainda precisa de muito mais trabalho", escreve o time: a velocidade continua sendo uma das suas maiores prioridades. As vozes estão mais profissionais e mais bem mixadas, e há um controle separado para o volume das vozes.

## Balanceamento das cartas: tudo já no OriginsMeta {#balanceamento}

As dez mudanças de balanceamento das notas são as que a demo principal recebeu com a atualização de 21 de setembro e com o patch 0.7: as páginas das cartas, o [deck builder](/pt/deck-builder) e o [MetaShifting](/pt/metashifting) já as usam. Formato: mana · Poder/Vida para os personagens, só mana para os feitiços.

| Carta | Antes | Depois | Na demo desde |
| --- | --- | --- | --- |
| Dorothy | 5 · 1/1 | 4 · 1/1 | 21 de setembro |
| Wicked Stepmother | 4 · 3/6 | 4 · 4/6 | 21 de setembro |
| Beauty | 4 · 1/1 | 4 · 2/1 | 21 de setembro |
| Christopher Robin | 4 · 4/5 | 4 · 5/4 | 21 de setembro |
| Magic Carpet | 4 · 3/4 | 4 · 4/4 | 21 de setembro |
| Quasimodo | 3 · 2/5 | 3 · 3/4 | 21 de setembro |
| Roo | 2 · 2/3 | 2 · 2/4 | 21 de setembro |
| Bagheera | 1 · 1/1 | 2 · 1/1 | patch 0.7 |
| Spellbook | 3 | 4 | patch 0.7 |
| Mind Palace | 2 | 3 | patch 0.7 |

## Cartas que mudam o que fazem {#mudancas-de-cartas}

### Novidades nestas notas {#mudancas-novas}

Cinco mudanças não aparecem nas notas do patch da demo de 21 e 29 de setembro:

- **En Passant** agora pode mirar espaços ocupados: se o espaço estiver ocupado, o seu aliado fica onde está, mas causa o dano mesmo assim.
- **Atordoado** agora é removido no fim do combate.
- **Toque mortífero** não destrói mais personagens com Escudo.
- **Boitata** deve se comportar melhor, principalmente quando os dois jogadores têm uma.
- **Reflection** tem um texto um pouco mais claro; o time admite que a carta talvez precise de uma cirurgia para ficar mais intuitiva.

Ainda não sabemos se elas já estão na demo principal: vamos conferir no jogo antes de mudar as páginas das cartas.

### Já na demo {#ja-na-demo}

- Don Quixote tem Defensor ele mesmo, além de dá-lo aos inimigos no seu local (21 de setembro: as notas da demo diziam só que ele ganhava Defensor).
- Twister Toss pode mover um aliado para um espaço ocupado, e os dois trocam de lugar (patch 0.7).
- Van Helsing's Tools: Silver Bullet pode atingir barreiras; Wooden Stake pode mirar personagens sem dano, mas só funciona se o personagem estiver com dano quando ela se resolve (21 de setembro).
- Heroic Charge se acumula direito quando é jogada mais de uma vez (21 de setembro).
- Spellbook e Humpty não podem mais gerar a si mesmas como carta aleatória (patch 0.7).
- Os personagens com Escolhe uma podem escolher de novo se voltarem para a sua mão, e mantêm as suas estatísticas (21 de setembro, para Frog Prince e Magic Carpet).
- As cartas mantêm as suas estatísticas no cemitério: uma Mummy com buff volta com todo o seu Poder (21 de setembro).

## Locais {#locais}

### Dois novos, um removido {#locais-novos}

- **Ballroom** (novo): depois do combate, para os dois jogadores, um personagem aleatório aqui volta à mão do seu dono.
- **Tectonic Decay** (novo): depois do combate, causa 1 de dano às duas barreiras aqui.
- **Ashen Grove** (removido): quando você jogava um personagem aqui, descartava a sua carta mais à direita e depois comprava uma carta.

As notas comparam o playtest com a build anterior dele. A nossa [página de Locais](/pt/locations), a lista da Demo 2.0 de 21 de setembro, já tem Ballroom e ainda tem Ashen Grove, enquanto Tectonic Decay não está lá: vamos atualizá-la quando virmos quais locais estão na demo principal.

### Raridade e um pool de torneio {#pool-de-torneio}

A raridade dos locais agora é uma raridade de verdade, comum, rara, muito rara ou ultrarrara, que não depende mais de quantos locais existem no jogo: a mesma mudança que a demo recebeu com o patch 0.7.

Os torneios agora têm o seu próprio pool de locais, então os locais podem ser incluídos nas competições ou deixados de fora sem mudar as partidas do dia a dia. O primeiro exemplo é a [Crimson Cup](/pt/news/crimson-cup-format-check-in): alguns dos locais mais imprevisíveis estão fora do pool dela. O time diz que a lista completa está no seu último anúncio; vamos trazê-la assim que a lermos.

**Atualização de 7 de outubro:** a lista veio com o post do Steam de 5 de outubro: Junkyard, Cloning Lab, Reflecting Pool, Amplifying Amphitheatre, Giant's Beacon, The Colosseum e Nostradamus' Call estão fora do pool da Crimson Cup ([o nosso artigo](/pt/news/crimson-cup-prizepool-qualifiers#locais)).

Nesta build, as batalhas em sala (Create/Join Room Battle) usam o pool de torneio: são o jeito de treinar com os locais da Crimson Cup.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Se as cinco mudanças novas de cartas, Tectonic Decay e a remoção de Ashen Grove já estão na demo principal.
- Quais locais estão fora do pool da Crimson Cup: respondido em 5 de outubro, veja a atualização acima.
- O novo texto de Reflection.

## O que muda no OriginsMeta {#no-site}

- As estatísticas das cartas não mudam: as dez mudanças de balanceamento estão no banco de dados de cartas, no deck builder e no MetaShifting desde 21 e 29 de setembro.
- As páginas de En Passant, Boitata e Reflection mantêm o texto atual até lermos o novo no jogo.
- A página [Locais](/pt/locations) fica como está até conferirmos os locais novos na demo principal.

## De onde vêm estas notas {#fontes}

As notas do patch que o time postou no [Discord oficial de Origins TCG](https://discord.gg/originstcg) em 1º de outubro, com a atualização do playtest; como entrar no playtest está explicado no canal do Discord demo-v2-playtest-instructions. Em 1º de outubro elas não estão no Steam.`,
    faq: [
      { q: "É preciso terminar as missões para jogar a ranqueada no playtest de Origins TCG?", a: "Não. Desde a atualização do playtest de 1º de outubro de 2026 as missões são só PvE e servem para desbloquear decks, e o matchmaking da ranqueada encontra um adversário toda vez que você joga a ranqueada. Neste playtest, porém, as missões dos decks não podem ser concluídas pela ranqueada: jogue-as pela tela Missões." },
      { q: "A atualização do playtest muda as estatísticas das cartas para a Crimson Cup?", a: "Não. As suas dez mudanças de balanceamento, como Dorothy a 4 de mana e Bagheera a 2, são as que a demo principal já recebeu em 21 e 29 de setembro de 2026; o patch 0.7 é o último patch de balanceamento antes do torneio." },
      { q: "Como treinar com os locais da Crimson Cup?", a: "Na build de playtest, as batalhas em sala (Create/Join Room Battle) usam o pool de locais do torneio, do qual alguns dos locais mais imprevisíveis foram tirados para a Crimson Cup." },
    ],
  },
  "patch-0-7": {
    title: "Patch 0.7, o último de balanceamento antes da Crimson Cup: rework de Twister Toss, três cartas mais caras",
    metaTitle: "Notas do patch 0.7 de Origins TCG: Twister Toss e nerfs",
    description:
      "Patch 0.7 de Origins TCG, o último de balanceamento antes da Crimson Cup: rework de Twister Toss, e Bagheera, Mind Palace e Spellbook custam 1 a mais.",
    summary:
      "O patch 0.7, a segunda atualização da demo, é o último patch de balanceamento antes da Crimson Cup. Twister Toss ganha um rework, Bagheera, Mind Palace e Spellbook custam 1 de mana a mais e os locais agora aparecem por raridade. Ele também corrige Humpty, Spellbook, Heroic Charge e os Defensores múltiplos, e leva o jogo a 13 línguas.",
    highlights: [
      { label: "O último patch de balanceamento antes da Crimson Cup", text: "saiu em 29 de setembro, três semanas antes da primeira classificatória", anchor: "crimson-cup" },
      { label: "Rework de Twister Toss", text: "move um aliado para qualquer espaço e troca de lugar com a carta que já está lá", anchor: "twister-toss" },
      { label: "Três cartas custam 1 a mais", text: "Bagheera 2, Mind Palace 3, Spellbook 4", anchor: "custos" },
      { label: "Humpty e Spellbook não dão mais a si mesmas", anchor: "humpty-spellbook" },
      { label: "Mão cheia", text: "uma carta devolvida agora é queimada, em vez de a habilidade falhar", anchor: "mao-cheia" },
      { label: "Heroic Charge e Defensor corrigidos", anchor: "correcoes-de-bugs" },
      { label: "Os locais têm uma raridade", text: "comum, rara, muito rara ou ultrarrara", anchor: "locais" },
      { label: "13 línguas no jogo", anchor: "linguas" },
      { label: "Boogeyman", text: "as notas dizem que muda, não como", anchor: "boogeyman" },
    ],
    body: `## O último patch de balanceamento antes da Crimson Cup {#crimson-cup}

"Este é o patch de balanceamento FINAL antes do torneio", escreve o time. A Crimson Cup começa em 20 de outubro com a classificatória EMEA, durante o Steam Next Fest, e é jogada em Conquest com três decks ([as regras](/pt/news/crimson-cup-format-check-in)). Em 24 de setembro o time tinha dito que o último patch de balanceamento chegaria duas semanas antes do festival: ele chegou em 29 de setembro, três semanas antes. Se o plano se mantiver, estes são os custos e as estatísticas com que o torneio vai ser jogado.

A imagem oficial o chama de Steam Demo Update #2, versão 0.7: é a segunda atualização da demo, depois [da de 21 de setembro](/pt/news/demo-patch-notes-0921).

## Todas as mudanças de balanceamento {#balanceamento}

Formato: mana · Poder/Vida para os personagens, só mana para os feitiços.

| Carta | Antes | Depois | O que muda |
| --- | --- | --- | --- |
| Bagheera | 1 · 1/1 | 2 · 1/1 | custa 1 a mais |
| Mind Palace | 2 | 3 | custa 1 a mais |
| Spellbook | 3 | 4 | custa 1 a mais; os seus feitiços aleatórios não podem mais ser Spellbook |
| Twister Toss | 1 | 1 | rework: move um aliado para qualquer espaço, trocando de lugar com a carta que já está lá |

Nenhuma Lendária muda custo, estatísticas ou habilidade: Dorothy só ganha uma explicação mais clara das suas palavras-chave.

## Rework de Twister Toss {#twister-toss}

Até agora Twister Toss, um feitiço de 1 de mana, fazia uma coisa só: mover um aliado. Depois do rework ele move um aliado para qualquer espaço, e se já houver outra carta lá, as duas trocam de lugar.

Ele também pode mirar espaços ocupados. O time dá dois exemplos:

- tirar um personagem do lugar e trazê-lo de volta na mesma rodada;
- destruir o seu personagem com Trash for Treasure e logo mover outro personagem para o espaço dele.

No OriginsMeta Twister Toss está em três decks publicados, entre eles o [Dorothy Combo](/pt/guides/dorothy-combo-guide): Dorothy cresce cada vez que um aliado se move. As notas do patch não trazem o novo texto da carta: a página dela mostra o antigo, com um aviso, até lermos o novo no jogo.

## Três cartas custam 1 a mais {#custos}

Entre os 35 decks publicados no OriginsMeta (contagem às 00:13 CEST de 30 de setembro), Mind Palace está em 22 e Spellbook em 17: são as duas cartas mais jogadas do site. Bagheera está em 13. O ranking completo está em [as cartas mais jogadas](/pt/tier-list/most-played).

### Bagheera: 2 de mana {#bagheera}

Bagheera continua sendo um 1/1 cuja habilidade Ao revelar dá a ele +2⚔️/+2❤️ em um espaço central. Com 1 de mana ele era um 3/3 desde a primeira rodada; agora ele entra na segunda rodada, no mínimo.

### Mind Palace: 3 de mana {#mind-palace}

O feitiço que compra 2 cartas agora custa 3.

### Spellbook: 4 de mana {#spellbook}

Durante o resto da partida, Spellbook adiciona um feitiço aleatório à sua mão no início de cada rodada, para ser jogado antes do combate, senão é descartado. Agora ele custa 4, e os seus feitiços aleatórios não podem mais ser Spellbook.

## Mudanças de habilidades e correções {#correcoes}

### Humpty e Spellbook não dão mais a si mesmas {#humpty-spellbook}

As cartas aleatórias que elas dão não podem mais ser elas mesmas. A habilidade Ao morrer de Humpty adiciona uma carta aleatória à sua mão: ela não pode mais ser Humpty. O feitiço aleatório que Spellbook adiciona a cada rodada não pode mais ser Spellbook.

### Mão cheia: uma carta devolvida é queimada {#mao-cheia}

Quando uma carta é devolvida a uma mão que já está cheia, agora ela é queimada (é perdida), em vez de a habilidade falhar. Entre as cartas da Demo 2.0, isso vale para as que devolvem uma carta à mão: White Queen e Stroke of Midnight, que devolvem QUALQUER personagem à mão do seu dono, e Koschei e Dracula, que voltam elas mesmas.

### Freeze! e Dorothy: palavras-chave explicadas {#palavras-chave}

Ao passar o mouse sobre elas, agora aparece a explicação das palavras-chave que usam, e elas aparecem na busca por palavra-chave da coleção.

## Correções de bugs {#correcoes-de-bugs}

### Heroic Charge {#heroic-charge}

Heroic Charge dá aos aliados +2⚔️ e Atropelar nesta rodada. Se um personagem que ela fortaleceu perde as suas habilidades, os +2⚔️ agora ficam; o Atropelar continua sendo removido.

### Mais de um Defensor {#defensores}

Quando você tem mais de um Defensor em um local e um deles está atordoado, agora o outro sempre defende no lugar dele.

## Os locais agora têm uma raridade {#locais}

Cada local agora é comum, raro, muito raro ou ultrarraro, e a raridade decide com que frequência ele aparece. O time explica assim: espere ver os conhecidos na maioria das partidas, e alguns que você só vai ver "uma vez na vida e outra na morte". As notas do patch não dizem que local tem que raridade: a página [Locais](/pt/locations) lista todos os locais da Demo 2.0 com os seus efeitos, e vamos adicionar a raridade assim que a soubermos.

## 13 línguas no jogo {#linguas}

O jogo agora tem 13 línguas: inglês, francês, italiano, alemão, espanhol (Espanha), japonês, coreano, polonês, português (Brasil), português (Portugal), russo, chinês simplificado e espanhol (América Latina). Em 30 de setembro a página do Steam lista as mesmas 13 para a interface, com áudio completo só em inglês.

## Boogeyman {#boogeyman}

O resumo no topo das notas do patch diz que "Twister Toss, Heroic Charge e Boogeyman agora se comportam de forma diferente", mas nenhuma linha das notas diz o que muda para Boogeyman. A sua habilidade Ao revelar destrói o aliado no seu local com o menor Poder, mesmo que seja ele. Vamos atualizar este artigo quando o time explicar.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Que local tem que raridade.
- O novo texto de Twister Toss, e se uma troca conta como um movimento ou dois para Dorothy.
- O que muda para Boogeyman.

## O que muda no OriginsMeta {#no-site}

- As páginas de Bagheera, Mind Palace e Spellbook mostram o custo novo, e cada carta do patch tem a mudança no seu histórico de balanceamento, com um link para o post do Steam.
- A página de Twister Toss ainda mostra o texto antigo, com um aviso, até lermos o novo no jogo.
- O [MetaShifting](/pt/metashifting) lista o patch 0.7 no topo, e o [deck builder](/pt/deck-builder) usa os custos novos: Bagheera agora é uma carta de 2 na curva de mana.
- Os decks publicados mantêm a sua lista, com a data em que foram criados e o patch em vigor naquele dia; a curva de mana deles usa os custos novos. Os guias dos decks com essas cartas foram atualizados.

## De onde vêm estas notas {#fontes}

- O post oficial do Steam de 29 de setembro, "A small demo update is about to land!", publicado antes de os servidores saírem do ar para o patch.
- O número 0.7 e o nome Steam Demo Update #2 vêm da imagem oficial da atualização, a capa deste artigo. Alguns creators tinham chamado a atualização de 21 de setembro de "patch 0.7": neste site ela continua sendo "Demo · 21 set".`,
    faq: [
      { q: "O que mudou no patch 0.7 de Origins TCG?", a: "Twister Toss ganhou um rework; Bagheera (1 → 2 de mana), Mind Palace (2 → 3) e Spellbook (3 → 4) custam 1 a mais; os locais agora têm uma raridade que decide com que frequência aparecem; Humpty e Spellbook não podem mais dar a si mesmas; uma carta devolvida a uma mão cheia agora é queimada; Heroic Charge e os Defensores múltiplos foram corrigidos; o jogo tem 13 línguas." },
      { q: "O patch 0.7 é o último patch de balanceamento antes da Crimson Cup?", a: "Sim: o time o chama de patch de balanceamento final antes do torneio. Ele saiu em 29 de setembro de 2026; a Crimson Cup começa em 20 de outubro com a classificatória EMEA, durante o Steam Next Fest." },
      { q: "Como funciona Twister Toss depois do patch 0.7?", a: "Ele continua custando 1 de mana. Move um aliado para qualquer espaço, e se já houver outra carta lá, as duas trocam de lugar. Ele também pode mirar espaços ocupados: você pode tirar um personagem do lugar e trazê-lo de volta na mesma rodada, ou destruir um com Trash for Treasure e mover outro para o espaço dele." },
    ],
  },
  "upgrade-meta-0929": {
    title: "Upgrade Meta: ferramentas para creators, seguir e notificações, guias da comunidade e quadrinhos",
    metaTitle: "Upgrade Meta: ferramentas para creators de Origins TCG",
    description:
      "Novidade no OriginsMeta: perfis e diretório de creators, ferramentas para lives com !deck e overlay para o OBS, seguir, guias e quadrinhos. Vire Creator.",
    summary:
      "Nesta semana o OriginsMeta ganhou uma seção inteira para quem faz conteúdo sobre Origins TCG: perfis com vitrine, o diretório de creators, ferramentas para lives, estatísticas dos decks, guias da comunidade e quadrinhos publicados direto no site. Agora você pode seguir os seus jogadores favoritos e ser avisado quando eles publicam ou entram ao vivo. Quer virar Creator? Escreva para o Pierluigi no nosso Discord.",
    highlights: [
      { label: "Perfis dos creators", text: "uma página com vitrine, o link curto originsmeta.com/@nome e o diretório de creators", anchor: "perfis" },
      { label: "Ferramentas para lives", text: "o comando de chat !deck, um overlay para o OBS, a imagem do deck e o selo LIVE", anchor: "lives" },
      { label: "Publique mais", text: "vídeos e links nos decks, estatísticas dos decks, artwork da Lendária, guias, quadrinhos e torneios", anchor: "publique" },
      { label: "Vire Creator", text: "escreva para o Pierluigi no nosso Discord", anchor: "vire-creator" },
      { label: "Seguir e notificações", text: "decks, guias, quadrinhos e lives dos perfis que você segue", anchor: "seguir" },
      { label: "Funções e conquistas", text: "Staff, Creator, Autor, Pro e Comunidade, conquistas em todos os perfis, mensagens para o staff", anchor: "funcoes" },
      { label: "Decks, tier lists e guias", text: "os melhores decks do momento, tier lists assinadas, três guias novos e a data do Kickstarter", anchor: "decks-guias" },
    ],
    body: `## Perfis dos creators {#perfis}

Se você faz conteúdo sobre Origins TCG (lives, vídeos, guias, decks), o OriginsMeta agora tem um lugar para você. Os perfis com a função Creator, Autor, Pro ou Staff ganham uma **página com vitrine**: uma capa (um de 8 fundos ou uma imagem sua), uma foto maior, uma cor de destaque, uma frase curta, a sua Lendária favorita, um deck e um vídeo em destaque, os horários das suas lives (mostrados no fuso horário de cada visitante), além da sua bio, dos canais e das línguas em que você cria. Todo mundo pode enviar uma foto de perfil.

Cada perfil também tem um **link curto** para compartilhar: originsmeta.com/@seunome. E a página [Creators e autores](/pt/creators) reúne todos os que têm uma dessas funções e preencheram uma bio ou um canal, com filtros por função, língua e plataforma.

## Ferramentas para lives {#lives}

- **O comando de chat \`!deck\`**: adicione ao Nightbot, ao StreamElements ou ao Fossabot e o seu chat recebe o seu último deck publicado, com a Lendária, o link e o código do jogo.
- **Um overlay para o OBS** que mostra o seu deck na live, vertical ou horizontal, e se atualiza sozinho quando você publica um novo.
- **A imagem do deck**, pronta para posts nas redes, thumbnails em 16:9 e stories em 9:16.
- **O selo LIVE**: quando você faz live de Origins TCG na Twitch, ele aparece ao lado do seu nome nos decks, nos perfis e no diretório. A página [Live](/pt/live) mostra quem está ao vivo agora, e a faixa do calendário no topo diz "Ao vivo agora".

Você encontra tudo em "Para streamers", na página de cada um dos seus decks.

## Publique mais {#publique}

- **Vídeos e links nos decks**: até 3 vídeos do YouTube ou da Twitch e 5 links em cada deck, com um player que só carrega quando você clica.
- **Estatísticas dos decks**: na sua conta você vê visitas, cópias do código do jogo, cliques nos links e vídeos reproduzidos de cada um dos seus decks, em 7 dias, 30 dias e no total. Só você e o staff veem.
- **Artwork da Lendária**: os Creators podem colocar o seu próprio artwork da Lendária nos seus decks. A carta oficial continua na página da carta.
- **Guias da comunidade**: Autores, Creators, jogadores Pro e Staff publicam guias direto no site, traduzidos automaticamente para as outras duas línguas. Todos os outros ainda podem [nos mandar um guia](/pt/guides/submit).
- **Quadrinhos**: os Creators publicam os seus quadrinhos entre as notícias, com o texto traduzido automaticamente.
- **Torneios**: Creators, jogadores Pro e Staff podem colocar os seus torneios públicos no calendário, com uma capa própria.

## Vire Creator {#vire-creator}

A função Creator é atribuída pelo staff do OriginsMeta. Se você faz conteúdo sobre Origins TCG e quer virar Creator, **escreva para o Pierluigi no [nosso Discord](https://discord.gg/RAG7nnrNGP)**.

## Seguir e notificações {#seguir}

Com uma conta você pode **seguir** os perfis com a função Creator, Autor, Pro ou Staff. Quando eles publicam um deck, um guia ou um quadrinho, ou entram ao vivo na Twitch, você recebe uma notificação no envelope no topo do site. Os perfis que você segue ficam na [sua conta](/pt/account). As notificações ficam no site: nada de e-mails.

## Funções e conquistas {#funcoes}

- **Cinco funções**, com a tag ao lado do nome: Staff, Creator, Autor, Pro e Comunidade.
- **Conquistas** em todos os perfis, como Primeiro deck, Favorito do público, Deck do mês e Torneio vencido.
- **Mensagens para o staff**: pela sua conta você pode escrever para nós e ler as nossas respostas, feedback incluído.

## Decks, tier lists e guias {#decks-guias}

- Em [Decks](/pt/decks), os melhores decks de Origins TCG do momento, ordenados pelos votos da comunidade.
- Na [tier list da comunidade](/pt/tier-list/community), as tier lists assinadas por Staff, Creators, Autores e jogadores Pro.
- Tier lists, cartas, decks e o deck builder agora começam pelo conteúdo, com títulos mais compactos.
- Três guias novos: [as 11 Lendárias](/pt/guides/origins-tcg-legendaries), [a ranqueada](/pt/guides/origins-tcg-ranked) e [o Conquest](/pt/guides/origins-tcg-conquest).
- O [guia do Kickstarter](/pt/guides/origins-tcg-kickstarter) tem a data confirmada pelo CEO da Koin Games: 27 de outubro.

## Participe {#participe}

[Cadastre-se](/pt/login) de graça com o Discord ou o seu e-mail, publique os seus decks e siga os jogadores de que você gosta. E [entre no nosso Discord](https://discord.gg/RAG7nnrNGP): tudo o que entra no ar no site é postado lá.`,
    faq: [
      { q: "Como viro Creator no OriginsMeta?", a: "A função Creator é atribuída pelo staff: se você faz conteúdo sobre Origins TCG, escreva para o Pierluigi no Discord do OriginsMeta (discord.gg/RAG7nnrNGP)." },
      { q: "Como mostro o meu deck na live?", a: "Abra a página do seu deck e vá em \"Para streamers\": lá estão o comando de chat !deck para Nightbot, StreamElements ou Fossabot, o overlay para o OBS e a imagem do deck." },
      { q: "Quem posso seguir no OriginsMeta?", a: "Com uma conta você pode seguir os perfis com a função Creator, Autor, Pro ou Staff e receber uma notificação no site quando eles publicam um deck, um guia ou um quadrinho, ou entram ao vivo na Twitch." },
    ],
  },
  "upgrade-meta-0925": {
    title: "Upgrade Meta: o OriginsMeta fala espanhol, todas as cartas em três línguas e o que vem por aí",
    metaTitle: "Upgrade Meta: OriginsMeta para Origins TCG em espanhol",
    description:
      "O OriginsMeta agora também está em espanhol, e cada carta da Demo 2.0 tem o texto oficial do jogo em três línguas. E uma primeira olhada no que vem por aí.",
    summary:
      "O OriginsMeta agora também fala espanhol, e cada carta da Demo 2.0 mostra o texto oficial do jogo em inglês, italiano e espanhol. Também estamos trabalhando em um overlay, uma ferramenta de jogo para todos os jogadores, e em formas de recompensar o que vocês criam: a primeira ideia é um deck da semana escolhido pelos seus votos. Obrigado pelo apoio: no fim do artigo você encontra tudo o que precisa para participar.",
    highlights: [
      { label: "O espanhol chegou", text: "o site inteiro, guias e notícias incluídos, e os guias dos decks da comunidade traduzidos automaticamente", anchor: "espanhol" },
      { label: "Todas as cartas, três línguas", text: "o texto oficial do jogo em italiano e espanhol, conferido nas 122 cartas da Demo 2.0", anchor: "cartas" },
      { label: "Um overlay para todos", text: "uma ferramenta de jogo para todos os jogadores, em desenvolvimento: vamos mostrar quando estiver pronta", anchor: "overlay" },
      { label: "Deck da semana", text: "escolhido pelos seus votos: a nossa primeira ideia para recompensar o que vocês criam", anchor: "deck-da-semana" },
      { label: "Obrigado", text: "a todos que se cadastraram, publicaram decks, votaram e escreveram para nós", anchor: "obrigado" },
      { label: "Participe", text: "cadastre-se, monte um deck, faça a sua tier list, venha para o nosso Discord", anchor: "participe" },
    ],
    body: `## O espanhol chegou {#espanhol}

Desde 25 de setembro de 2026, o OriginsMeta também está em espanhol: cartas, decks, guias, notícias, tier lists, o deck builder e os torneios. Você troca de língua com EN · IT · ES no topo de cada página (no celular, dentro do Menu). Escrevemos em espanhol neutro, para jogadores da Espanha e da América Latina, e os nomes das cartas continuam em inglês, como no jogo.

Os decks da comunidade também falam todas as línguas: o autor escreve o guia na sua própria língua, o site traduz para as outras duas, diz isso na página e linka o original. Um deck publicado em italiano agora também pode ser lido em inglês e em espanhol.

## Todas as cartas, três línguas {#cartas}

Em 25 de setembro abrimos a demo em espanhol e em italiano e lemos as 122 cartas da coleção uma a uma. Os textos em italiano e espanhol que você encontra agora na [lista de cartas](/pt/cards) são os oficiais do jogo: 101 textos em espanhol e 88 em italiano eram diferentes das nossas traduções, e foram substituídos.

As palavras-chave também usam os termos oficiais do jogo: On Reveal é "Alla rivelazione" em italiano e "Al revelar" em espanhol. Nas páginas em italiano e espanhol você encontra os mesmos termos nas tags das palavras-chave da página de cada carta, nos guias e nas notícias. As cartas criadas e as cartas removidas não aparecem na coleção do jogo, e ainda não conferimos os [Locais](/pt/locations) no jogo: o texto deles em italiano e espanhol é nosso, escrito com o glossário do jogo.

## Um overlay para todos {#overlay}

Estamos trabalhando em um overlay: uma ferramenta de jogo para todos os jogadores de Origins TCG, não só para quem faz live. Preferimos mostrar a descrever: vamos contar mais assim que tivermos algo que valha a pena ver.

## Deck da semana {#deck-da-semana}

Queremos recompensar quem cria, e dar mais visibilidade aos seus decks, guias e tier lists. A primeira ideia é um deck da semana, escolhido pelas suas avaliações em estrelas. Enquanto isso, se você testar um deck da comunidade, avalie: os decks mais bem avaliados já aparecem na [tier list](/pt/tier-list).

## Obrigado {#obrigado}

O OriginsMeta entrou no ar em 15 de setembro. Em dez dias vocês se cadastraram, publicaram decks, votaram e escreveram para nós com ideias e correções, e várias mudanças recentes começaram com as mensagens de vocês. Obrigado: este site cresce com vocês.

## Participe {#participe}

- [Cadastre-se](/pt/login): de graça, com o Discord ou com o seu e-mail, sem precisar de senha. Com uma conta você pode publicar os seus decks, votar e salvar as suas tier lists.
- [Monte um deck](/pt/deck-builder): de graça, mesmo sem conta. Copie o código do jogo ou, com uma conta, publique o deck no site com o seu guia.
- [Faça a sua tier list](/pt/tier-list/create) e veja a [tier list da comunidade](/pt/tier-list/community), que vira um ranking de verdade quando 5 listas forem salvas.
- [Entre no nosso Discord](https://discord.gg/RAG7nnrNGP): os artigos e guias novos chegam lá assim que entram no ar. O [Discord oficial de Origins TCG](https://discord.gg/originstcg) é o servidor da Koin Games, para anúncios e inscrições nos torneios.`,
    faq: [
      { q: "O OriginsMeta está disponível em espanhol?", a: "Sim, desde 25 de setembro de 2026: o site inteiro, com guias, notícias, tier lists e o deck builder. Você troca de língua com EN · IT · ES no topo da página; os guias dos decks da comunidade são traduzidos automaticamente." },
      { q: "Os textos das cartas em italiano e espanhol são oficiais?", a: "Sim, para as 122 cartas da Demo 2.0: lemos todas no jogo em 25 de setembro de 2026. As cartas criadas e as removidas não estão na coleção do jogo e os Locais ainda não foram conferidos no jogo, então o texto deles em italiano e espanhol é uma tradução nossa com o glossário do jogo." },
      { q: "Como publico um deck no OriginsMeta?", a: "Monte o deck no deck builder, faça login com o Discord ou o seu e-mail e aperte Publicar no site: um plano de jogo curto é obrigatório, o resto do guia é opcional." },
    ],
  },
  "crimson-cup-format-check-in": {
    title: "Regras da Crimson Cup: Conquest com três decks, listas ocultas até o top 4 e um check-in imperdível",
    metaTitle: "Crimson Cup de Origins TCG: regras, datas, check-in",
    description:
      "Regras da Crimson Cup de Origins TCG: Conquest com três decks, 8 cartas únicas entre os decks, classificatórias de 19 a 22 de outubro, prêmios e check-in.",
    summary:
      "Depois da pesquisa com os jogadores, a Koin Games definiu as regras da Crimson Cup: Conquest com três decks, pelo menos 8 cartas únicas entre cada par de decks, listas ocultas até o top 4 e nenhum ban nas partidas melhor de cinco. O check-in abre duas horas antes de cada classificatória e fecha cinco minutos antes do início, junto com a entrega dos decks: quem perder fica de fora. O torneio é jogado na demo, não no playtest.",
    highlights: [
      { label: "Conquest com três decks", text: "pelo menos 8 cartas únicas entre cada par de decks", anchor: "formato" },
      { label: "Listas ocultas até o top 4", text: "no ban você só vê a Lendária", anchor: "listas" },
      { label: "Melhor de cinco sem ban", text: "é preciso vencer com os três decks", anchor: "melhor-de-cinco" },
      { label: "Check-in", text: "abre duas horas antes e fecha cinco minutos antes do início, com a entrega dos decks", anchor: "check-in" },
      { label: "Treine na demo", text: "o playtest vai receber atualizações que o torneio não terá", anchor: "demo-playtest" },
      { label: "Último patch de balanceamento", text: "saiu em 29 de setembro: o patch 0.7", anchor: "balanceamento" },
      { label: "Prêmios", text: "10.000 dólares; a divisão completa chegou em 5 de outubro", anchor: "premios" },
    ],
    faq: [
      {
        q: "Quantas cartas únicas os decks da Crimson Cup precisam ter?",
        a: "Pelo menos 8 cartas únicas entre cada par de decks, diz o anúncio de 24 de setembro. Cada deck tem 13 cartas diferentes: a nossa leitura é que dois decks podem compartilhar no máximo 5 delas.",
      },
      {
        q: "Quando é o check-in da Crimson Cup?",
        a: "Abre duas horas antes de cada classificatória e fecha cinco minutos antes do início, junto com a entrega dos decks. Quem perder o check-in não joga: para a classificatória EMEA das 19:00 CEST, faça o check-in entre 17:00 e 18:55 CEST.",
      },
      {
        q: "Em qual versão do jogo a Crimson Cup é disputada?",
        a: "Na demo principal, só com as cartas disponíveis nela. O playtest vai receber mais atualizações e será diferente da versão do torneio.",
      },
    ],
    body: `## Conquest com três decks {#formato}

Há alguns dias a Koin Games fez uma pesquisa com os jogadores, e este anúncio define o formato: a Crimson Cup usa o Conquest com três decks. Entre cada par de decks é preciso haver pelo menos 8 cartas únicas.

Cada deck tem 13 cartas diferentes: a Lendária e doze cartas base, cuja segunda cópia o jogo adiciona sozinho. A nossa leitura é que dois decks podem compartilhar no máximo 5 cartas, mas o anúncio não explica como as cartas únicas são contadas. No Big Bob's Playtest Battle, em agosto, a regra era de pelo menos nove cartas de diferença.

## Listas ocultas até o top 4 {#listas}

Os decks ficam privados até o top 4. Quando você bane um dos decks do oponente, só vê a Lendária dele.

## Melhor de cinco: sem ban, vença com os três {#melhor-de-cinco}

As partidas melhor de cinco (MD5) não têm ban: para levar a partida, você precisa vencer com os três decks. No primeiro anúncio, em 9 de setembro, a melhor de cinco era a grande final, com partidas melhor de três (MD3) antes dela.

## Check-in: chegue na hora {#check-in}

A programação prevista para cada classificatória:

1. O check-in abre duas horas antes do início do torneio.
2. O check-in e a entrega dos decks fecham cinco minutos antes do início oficial.
3. Uma janela curta permite que os jogadores da lista de espera peguem as vagas livres, por ordem de chegada.
4. A apresentação do torneio.
5. As partidas começam assim que a apresentação termina.

Se você não fizer o check-in, não joga. Para a classificatória EMEA de 20 de outubro, que começa às 19:00 CEST, isso significa fazer o check-in entre 17:00 e 18:55 CEST. A classificatória AMER é no dia 21 e a APAC no dia 22: horários e vagas estão no nosso [guia do Steam Next Fest](/pt/guides/steam-next-fest-2026).

**Atualização de 7 de outubro:** agora são cinco classificatórias. Em 5 de outubro a Koin acrescentou AMER em 19 de outubro às 19:00 EST e EMEA em 22 de outubro às 19:00 CEST, e o novo calendário coloca a classificatória AMER do dia 21 às 21:00 EST, com 32 classificados em vez de 64 e 96 wild cards em vez de 128. Sete locais também saem do pool do torneio. Está tudo no [nosso artigo sobre a premiação e as novas classificatórias](/pt/news/crimson-cup-prizepool-qualifiers).

## Demo ou playtest: onde treinar {#demo-playtest}

- A **demo** tem a lista de cartas do torneio. A ranqueada é ativada nela para o Steam Next Fest, com novas recompensas de ranqueada. É a versão em que vale a pena treinar.
- O **playtest** hoje é igual à demo, com a ranqueada já ativa e algumas pequenas mudanças. Vai receber mais atualizações e será diferente da versão do torneio.

Você pode jogar os dois, mas o torneio acontece na demo principal e só com as cartas disponíveis nela.

## O último patch de balanceamento {#balanceamento}

O último patch de balanceamento vai chegar duas semanas antes do Steam Next Fest, que começa em 19 de outubro. Vamos acompanhá-lo carta por carta no [MetaShifting](/pt/metashifting).

**Atualização de 30 de setembro:** o último patch de balanceamento saiu antes do anunciado, em 29 de setembro. É o [patch 0.7](/pt/news/patch-0-7), que a equipe chama de patch de balanceamento final antes do torneio: Twister Toss recebe um rework, e Bagheera, Mind Palace e Spellbook custam 1 a mais.

## Prêmios {#premios}

O post oficial no X fala de uma premiação de 10.000 dólares, e o anúncio no Discord diz que a premiação exata será divulgada na semana seguinte. Em setembro a Koin descreveu prêmios no valor total de 10.000 dólares, entre uma carta promo 1/1 exclusiva, outras cartas promo, pacotes digitais, caixas e cases Alpha e dinheiro ([nosso artigo](/pt/news/biggest-tournament-ever)).

**Atualização de 7 de outubro:** a divisão chegou em 5 de outubro. O campeão leva uma carta promo Dracula 1/1, dois cases de caixas de boosters e 1.500 dólares em dinheiro; as cartas promo vão até o top 32 e os pacotes até o top 256. A tabela completa está no [nosso artigo sobre a premiação](/pt/news/crimson-cup-prizepool-qualifiers#premios).

## O que ainda não sabemos {#o-que-nao-sabemos}

- A premiação exata, prometida para a semana seguinte: chegou em 5 de outubro, veja a atualização acima.
- Como são contadas as cartas únicas entre dois decks.

## De onde vem a informação {#fontes}

- O "Big Crimson Cup announcement" publicado no Discord oficial de Origins TCG em 24 de setembro, que também aponta para um novo vídeo com os detalhes do torneio.
- O [post de Origins TCG no X](https://x.com/origins_tcg/status/2103111100321677670) do mesmo dia, com a premiação de 10.000 dólares.`,
  },

  "upgrade-meta-0924": {
    title: "Upgrade Meta: busca no texto das cartas, tier list refeita, Locais e o nosso próprio Discord",
    metaTitle: "Upgrade Meta: novidades do OriginsMeta para Origins TCG",
    description:
      "Três dias de novidades no OriginsMeta: busca no texto das cartas, tier list refeita, Locais, perfis públicos e o nosso Discord. Obrigado, coachcronos.",
    summary:
      "O OriginsMeta mudou muito em três dias: o Deck builder agora busca no texto das cartas, a tier list mostra três fontes lado a lado, e chegaram os Locais, os perfis públicos e o nosso próprio servidor no Discord. Obrigado ao coachcronos pela live e a todos que nos escreveram: muitas destas mudanças nasceram dos seus pedidos.",
    highlights: [
      { label: "Busca no texto das cartas", text: "no Deck builder e no database de cartas: digite Revelar e ficam as cartas com Ao revelar", anchor: "busca" },
      { label: "Uma tier list refeita", text: "OriginsMeta, Comunidade e As mais jogadas lado a lado, MetaShifting com página própria", anchor: "tier-list" },
      { label: "Locais", text: "os 44 locais da Demo 2.0, com busca e filtros", anchor: "locais" },
      { label: "Decks, guias e perfis", text: "filtro por tipo de autor, data e patch em cada deck, perfis públicos, quatro guias novos", anchor: "decks" },
      { label: "Cartas conferidas no jogo", text: "as 122 cartas comparadas uma a uma, mais o patch de 21 de setembro", anchor: "cartas" },
      { label: "Um site mais fácil de ler", text: "logo novo, cartas que viram, um calendário que rola", anchor: "visual" },
      { label: "O nosso próprio Discord", text: "logo no menu, artigos e guias novos publicados automaticamente", anchor: "discord" },
      { label: "Obrigado, coachcronos", text: "pela live de 23 de setembro", anchor: "obrigado-coachcronos" },
      { label: "Obrigado por nos escrever", text: "e a partir de hoje você pode deixar o seu nome no quadro de feedback", anchor: "obrigado-feedback" },
    ],
    faq: [
      {
        q: "Como encontro as cartas com Ao revelar no Deck builder?",
        a: "Digite Revelar na busca do Deck builder: ficam as cartas com Ao revelar no texto. A busca olha o nome, a saga e o texto da carta, e funciona do mesmo jeito no database de cartas.",
      },
      {
        q: "Como entro no Discord do OriginsMeta?",
        a: "Use o logo do Discord no menu de cima (no celular, dentro de Menu) ou o botão no fim de cada artigo. É o servidor do OriginsMeta, separado do Discord oficial de Origins TCG mantido pela Koin Games.",
      },
      {
        q: "Como posso sugerir uma mudança no site?",
        a: "Use o quadro de feedback no canto inferior direito: basta uma frase, nome e e-mail são opcionais. Os guias passam por Envie o seu guia, na seção Guias.",
      },
    ],
    body: `## Busca no texto das cartas {#busca}

A primeira mensagem que recebemos pelo quadro de feedback pedia algo preciso: enquanto montava um deck em torno de Mulan, quem escreveu queria ver só as cartas com Ao revelar (On Reveal) digitando "Reveal" na busca, como dá para fazer no jogo. Agora dá.

- A busca do [Deck builder](/pt/deck-builder) olha o nome, a saga e o **texto da carta**. Digite "revelar" e ficam as cartas com Ao revelar: são 33 na demo atual.
- Maiúsculas e acentos não importam, e com várias palavras você recebe as cartas que contêm todas elas, por exemplo "reveal damage".
- Abaixo dos filtros você vê quantas cartas sobraram, com "Limpar filtros"; quando nada corresponde, o construtor de decks avisa em vez de mostrar uma lista vazia.
- A mesma busca funciona no [database de cartas](/pt/cards) e no campo "Buscar uma carta" no topo de cada página. No site em italiano ela também lê o texto em inglês do jogo, então "draw" funciona lá também.

## Uma tier list refeita {#tier-list}

A [tier list](/pt/tier-list) agora mostra três fontes lado a lado, cada uma com a sua página:

- **OriginsMeta**: os tiers vêm só dos resultados dos torneios, então chegam depois da Crimson Cup; enquanto isso, a página mostra os decks mais bem avaliados e as cartas que aparecem em mais decks.
- **[Comunidade](/pt/tier-list/community)**: a média das tier lists salvas pelos membros, que vira um ranking a partir de 5 listas.
- **[As mais jogadas](/pt/tier-list/most-played)**: em quantos decks publicados cada carta aparece. Isso é popularidade, não win rate.

O acompanhamento dos balanceamentos tem página própria, o [MetaShifting](/pt/metashifting), com o patch mais recente primeiro. No [criador de tier list](/pt/tier-list/create) as cartas agora arrastam de verdade; no celular há a barra S A B C D e, com uma conta, você pode salvar a sua lista, que passa a contar na tier list da comunidade.

## Locais {#locais}

Uma nova página de [Locais](/pt/locations): os 44 locais da Demo 2.0, com busca por nome e efeito, filtros por família de efeito (dano, mana, movimento e outros) e as cartas que eles citam com link para as suas páginas. Para ver como eles mudam uma partida, leia o [guia dos Locais](/pt/guides/origins-tcg-locations).

## Decks, guias e perfis {#decks}

- Em [Decks](/pt/decks) os filtros ficam sempre visíveis, com um novo para o **tipo de autor**: Staff, Pro, Influencer, Comunidade. Os decks aparecem do mais recente para o mais antigo, e cada um mostra a data de criação e a versão do jogo em que foi montado.
- Cada membro tem uma **página pública** com os decks publicados e as tier lists salvas.
- O Deck builder tem quatro botões: Publicar no site, Salvar em privado (o deck fica no seu perfil e só você o vê), Compartilhar, Esvaziar deck. O deck que você está montando se salva sozinho no navegador.
- Quatro guias novos para os decks que o Davdas publicou: [On Reveal Mid Range](/pt/guides/on-reveal-midrange-guide) com Mulan, [King of Value Trade](/pt/guides/king-of-value-trade-guide), [Dorothy Combo](/pt/guides/dorothy-combo-guide) e [The Trick-or-Treat Legion](/pt/guides/trick-or-treat-legion-guide).
- Escreveu um guia? [Envie para nós](/pt/guides/submit): nós o lemos e, com a sua permissão, o publicamos com o seu nome.

**Atualização de 27 de setembro:** o filtro agora se chama **Função**, e as funções são Staff, Creator, Autor, Pro e Comunidade: a tag Influencer não existe mais. Quem publicou um deck aparece em **Publicado por**.

## Cartas conferidas no jogo {#cartas}

Em 22 de setembro comparamos as 122 cartas da Demo 2.0 com a coleção do jogo, uma a uma: custos, estatísticas e alinhamentos batiam, 16 textos não, e agora eles são os do jogo. O database também tem o [patch da demo de 21 de setembro](/pt/news/demo-patch-notes-0921) com as 14 cartas que ele muda, e o topo do Deck builder diz com qual versão do jogo as cartas estão atualizadas. Hoje também corrigimos as palavras-chave de Queen of Hearts e Bagheera, que tinham ficado para trás em relação ao texto.

## Um site mais fácil de ler {#visual}

O logo agora é um lettering desenhado à mão. Nas páginas dos decks as cartas aparecem inteiras e, com o mouse, viram para mostrar o texto; a prévia da carta mantém só o necessário (nome, tipo, alinhamento e efeito). O calendário abaixo do slider agora rola de verdade, devagar, e o topo da página inicial ficou mais curto, para as notícias caberem na primeira tela.

## O nosso próprio Discord {#discord}

O OriginsMeta tem o seu próprio servidor no Discord. O logo do Discord fica no menu de cima (no celular, dentro de "Menu") e o convite está no fim de cada artigo. Os artigos e guias novos são publicados lá automaticamente assim que entram no site. O [Discord oficial de Origins TCG](https://discord.gg/originstcg) continua sendo o servidor da Koin Games, para anúncios, AMAs e inscrições nos torneios.

## Obrigado, coachcronos {#obrigado-coachcronos}

Em 23 de setembro o coachcronos nos recebeu ao vivo no seu canal da Twitch, com o Davdas e o Pierluigi, para falar do site e de Origins TCG com o chat dele. Obrigado de coração: pelo espaço, pelo entusiasmo que ele traz ao jogo e por nos apresentar à sua comunidade. Várias mudanças deste artigo nasceram naquela live: filtros de decks sempre visíveis, o filtro por tipo de autor e o "Envie o seu guia".

## Obrigado por nos escrever {#obrigado-feedback}

O quadro de feedback está aberto há alguns dias e a staff lê todas as mensagens. A busca no texto das cartas nasceu assim, de uma mensagem sem assinatura: obrigado, seja você quem for. A partir de hoje o quadro também tem um campo para o seu nome ou apelido, opcional, para sabermos a quem agradecer (nunca o publicamos sem perguntar). Continue escrevendo para nós: pelo quadro de feedback no canto inferior direito, com o [Envie o seu guia](/pt/guides/submit) ou no nosso Discord.`,
  },
  "demo-patch-notes-0921": {
    title: "Patch da demo de Origins TCG, 21 de setembro: Dorothy custa 4, 14 cartas mudam e The Gallows é corrigido",
    metaTitle: "Notas do patch da demo de Origins TCG, 21 de setembro",
    description:
      "O patch da demo de Origins TCG de 21 de setembro: Dorothy cai para 4 de mana, mudanças em 14 cartas, duas regras do jogo e o local The Gallows.",
    summary:
      "As mudanças de balanceamento da atualização da demo de 21 de setembro, comparadas com a última versão do playtest: Dorothy cai para 4 de mana, oito cartas mudam de estatísticas, Itsy Bitsy Spider vira Evil, seis cartas mudam o que fazem, e duas regras do jogo e The Gallows são corrigidos.",
    highlights: [
      { label: "Dorothy custa 4", text: "um de mana a menos para a Lendária que cresce cada vez que um aliado se move", anchor: "dorothy" },
      { label: "Wicked Stepmother com 4 de Poder", text: "a Lendária com Toque mortífero passa de 3/6 para 4/6", anchor: "wicked-stepmother" },
      { label: "Christopher Robin volta a 5/4", text: "as estatísticas que tinha antes do patch 0.6.3", anchor: "christopher-robin" },
      { label: "Mais cinco mudanças de estatísticas", text: "Guy of Gisborne, Quasimodo, Beauty, Magic Carpet e Roo", anchor: "estatisticas" },
      { label: "Itsy Bitsy Spider vira Evil", text: "deixa de ser Neutral, com todas as sinergias com personagens Malignos que isso traz", anchor: "itsy-bitsy-spider" },
      { label: "Seis cartas mudam o que fazem", text: "Silver Bullet, Don Quixote, Heroic Charge, Frog Prince, Magic Carpet, Wooden Stake", anchor: "mudancas-de-texto" },
      { label: "Duas regras do jogo", text: "estatísticas mantidas no cemitério, Antes do combate antes dos descartes Temporary", anchor: "regras" },
      { label: "The Gallows corrigido", text: "não destrói mais no local para onde um personagem é movido", anchor: "the-gallows" },
    ],
    faq: [
      {
        q: "O que mudou no patch da demo de Origins TCG de 21 de setembro?",
        a: "Dorothy custa 4 em vez de 5; Wicked Stepmother, Christopher Robin, Guy of Gisborne, Quasimodo, Beauty, Magic Carpet e Roo mudam de estatísticas; Itsy Bitsy Spider vira Evil; Silver Bullet, Don Quixote, Heroic Charge, Frog Prince, Magic Carpet e Wooden Stake mudam o que fazem; duas regras do jogo e o local The Gallows são corrigidos.",
      },
      {
        q: "Este é o patch 0.7 de Origins TCG?",
        a: "Não. Alguns criadores de conteúdo o chamaram de patch 0.7, mas esta atualização não tem número de versão: a equipe a chama de notas do patch da demo de 21 de setembro de 2026, com as mudanças comparadas com a última versão do playtest, a 0.6.3. O patch 0.7 é a atualização seguinte, o Steam Demo Update #2 de 29 de setembro de 2026.",
      },
      {
        q: "Devo montar os meus decks para a Crimson Cup com estas estatísticas?",
        a: "Com as do patch 0.7, que veio depois deste: em 29 de setembro de 2026 a equipe o lançou como o patch de balanceamento final antes do torneio, com o rework de Twister Toss e Bagheera, Mind Palace e Spellbook custando 1 a mais. A lista provisória de cartas da Crimson Cup chegou com a atualização de 21 de setembro; o torneio vai de 20 a 25 de outubro de 2026.",
      },
    ],
    body: `## Todas as mudanças de estatísticas {#estatisticas}

Os números são comparados com a última versão do playtest, a 0.6.3: as mesmas estatísticas que o database de cartas deste site usava até este patch. Formato: mana · Poder/Vida; ★ indica as Lendárias.

| Carta | Antes | Depois | O que muda |
| --- | --- | --- | --- |
| Dorothy ★ | 5 · 1/1 | 4 · 1/1 | custa 1 a menos |
| Wicked Stepmother ★ | 4 · 3/6 | 4 · 4/6 | +1 de Poder |
| Christopher Robin | 4 · 4/5 | 4 · 5/4 | volta às estatísticas de antes da 0.6.3 |
| Guy of Gisborne | 6 · 3/3 | 6 · 4/4 | +1 de Poder, +1 de Vida |
| Quasimodo | 3 · 2/5 | 3 · 3/4 | +1 de Poder, −1 de Vida |
| Beauty | 4 · 1/1 | 4 · 2/1 | +1 de Poder |
| Magic Carpet | 4 · 3/4 | 4 · 4/4 | +1 de Poder, e uma regra nova sobre os seus buffs |
| Roo | 2 · 2/3 | 2 · 2/4 | +1 de Vida |
| Itsy Bitsy Spider | 0 · 1/1, Neutral | 0 · 1/1, Evil | muda de alinhamento |

## As duas Lendárias {#lendarias}

### Dorothy custa 4 {#dorothy}

Dorothy pode se Mover a cada rodada e tem +1/+1 por cada vez que um aliado se moveu na partida. Com 4 de mana ela entra uma rodada antes, com uma rodada a mais para crescer. No mesmo patch Roo, um personagem de 2 de mana com Mover, ganha 1 de Vida.

### Wicked Stepmother com 4 de Poder {#wicked-stepmother}

A Lendária com Toque mortífero, cuja habilidade Ao revelar dá Toque mortífero aos seus personagens Malignos, passa de 3/6 para 4/6.

## Christopher Robin volta a 5/4 {#christopher-robin}

O patch 0.6.3 o tinha transformado de 5/4 em 4/5, mais resistente mas batendo mais fraco. O patch da demo devolve as estatísticas antigas. Esta linha está nas notas do patch publicadas no Discord oficial, não no post do Steam.

## Itsy Bitsy Spider vira Evil {#itsy-bitsy-spider}

A carta 1/1 de 0 de mana deixa de ser Neutral e passa a ser Evil. Isso importa para todas as cartas que contam personagens Malignos: a habilidade Ao revelar de Wicked Stepmother, por exemplo, agora também dá Toque mortífero a ela.

## Seis cartas mudam o que fazem {#mudancas-de-texto}

### Silver Bullet {#silver-bullet}

Agora pode ter como alvo as barreiras, além dos personagens.

### Don Quixote {#don-quixote}

Ganhou Defensor: é tudo o que as notas do patch dizem sobre ele.

### Heroic Charge {#heroic-charge}

O feitiço dá aos aliados +2 de Poder e Atropelar nesta rodada. Quando ele é repetido, o buff de +2 de Poder agora se aplica de novo.

### Frog Prince e Magic Carpet {#frog-prince-magic-carpet}

Os dois têm uma habilidade Ao revelar de escolha ("Escolhe uma"). Os buffs que eles já tinham não são mais apagados quando são jogados e, se voltarem para a mão, podem escolher de novo. Magic Carpet também ganha 1 de Poder.

### Wooden Stake {#wooden-stake}

Agora pode ter como alvo personagens com a Vida cheia, mas continua falhando se o alvo não estiver danificado no momento em que ela se revela.

## Duas regras do jogo {#regras}

### As estatísticas ficam no cemitério {#cemiterio}

As estatísticas de um personagem não são mais zeradas no cemitério. Um personagem com buff e Renascimento volta ao tabuleiro ainda com o buff, mas com 1 de Vida.

### Primeiro Antes do combate, depois os descartes Temporary {#antes-do-combate}

As habilidades "Antes do combate" (Before combat) agora acontecem antes que as cartas Temporary sejam descartadas.

## The Gallows {#the-gallows}

O local sempre destrói o inimigo à frente do espaço em que um personagem entrou. Se uma habilidade Ao revelar move esse personagem para outro local, The Gallows não destrói mais o personagem adversário no novo local.

## De onde vêm estas notas {#fontes}

- O post oficial no Steam de 21 de setembro, o que anuncia a atualização, lista as mudanças de estatísticas e as seis cartas que mudam o que fazem, "em comparação com a última versão do playtest". O post da equipe no Reddit diz o mesmo.
- A versão publicada no Discord oficial acrescenta Christopher Robin, as duas regras do jogo e The Gallows. Nós a reproduzimos por completo.

O patch não tem número de versão: a equipe o chama de notas do patch da demo de 21 de setembro. Alguns criadores de conteúdo o chamaram de "patch 0.7", mas esse número não aparece nos posts oficiais sobre esta atualização. Neste site ele aparece como "Demo · 21 set".

**Atualização de 25 de setembro:** acrescentamos a nota sobre o nome "patch 0.7", que alguns criadores de conteúdo usam para esta atualização.

**Atualização de 30 de setembro:** o número 0.7 pertence oficialmente à atualização seguinte, o Steam Demo Update #2 de 29 de setembro, o último patch de balanceamento antes da Crimson Cup: todas as mudanças dele estão nas [notas do patch 0.7](/pt/news/patch-0-7). As estatísticas deste artigo são as de antes daquele patch.

## O que muda no OriginsMeta {#no-site}

- Cada página de carta mostra as novas estatísticas e a mudança no seu histórico de balanceamento, com link para o post do Steam.
- O [MetaShifting](/pt/metashifting) lista o patch ao lado dos do playtest.
- O [Deck builder](/pt/deck-builder) usa os novos custos: Dorothy agora conta como carta de 4 na curva de mana.
- O texto oficial das seis cartas que mudam o que fazem será atualizado quando o database de cartas da comunidade importar o patch. Até lá, o histórico de balanceamento de cada página de carta explica a mudança.

Todo o resto da atualização, da nova interface à ranqueada no Steam Next Fest, está no [artigo sobre a primeira grande atualização da demo](/pt/news/demo-first-big-update).`,
  },

  "demo-first-big-update": {
    title: "Primeira grande atualização da demo de Origins TCG: nova interface, pacotes de teste, ranqueada, Crimson Cup",
    metaTitle: "Atualização da demo de Origins TCG: interface e ranqueada",
    description:
      "Atualização da demo de Origins TCG de 21 de setembro: nova interface, pacotes de teste, cartas da Crimson Cup, progresso mantido e ranqueada no Next Fest.",
    summary:
      "A Koin Games atualizou a demo gratuita de Origins TCG em 21 de setembro: uma nova interface e um novo tabuleiro, um tutorial para colecionadores, pacotes de teste e a lista provisória de cartas da Crimson Cup, com o progresso de todos mantido. A ranqueada é ativada com o Steam Next Fest.",
    highlights: [
      { label: "Nova interface e novo tabuleiro", text: "as telas em volta da partida e o tabuleiro foram redesenhados", anchor: "nova-interface" },
      { label: "Tutorial para colecionadores", text: "como funciona a coleção, explicado dentro do jogo", anchor: "tutorial-colecionadores" },
      { label: "Pacotes de teste", text: "pacotes para abrir dentro da demo", anchor: "pacotes-de-teste" },
      { label: "Novas falas", anchor: "novas-falas" },
      { label: "Mudanças de balanceamento", text: "Dorothy custa 4 e 14 cartas mudam: notas completas do patch", anchor: "balanceamento" },
      { label: "Ranqueada no Steam Next Fest", text: "a partir de 19 de outubro, com recompensas exclusivas", anchor: "ranqueada" },
      { label: "Cartas da Crimson Cup", text: "lista provisória, já dá para montar os decks do torneio", anchor: "crimson-cup" },
      { label: "Progresso mantido", text: "o que estiver mais adiantado entre demo e playtest", anchor: "progresso" },
      { label: "Playtest", text: "sem conteúdo novo, atualização de polimento mais para o fim da semana", anchor: "playtest" },
    ],
    faq: [
      {
        q: "Perco o meu progresso com a atualização da demo de Origins TCG?",
        a: "Não. Quem jogou a demo, o playtest fechado ou os dois mantém o progresso do que estiver mais adiantado, então nenhuma carta precisa ser desbloqueada de novo (anúncio da equipe de 21 de setembro de 2026).",
      },
      {
        q: "Quando começa a ranqueada na demo de Origins TCG?",
        a: "Com o início do Steam Next Fest, na segunda-feira, 19 de outubro de 2026, com recompensas exclusivas de ranqueada cujos detalhes ainda não foram anunciados.",
      },
      {
        q: "Já posso montar decks para a Crimson Cup?",
        a: "Sim: a lista provisória de cartas do torneio está no jogo desde a atualização de 21 de setembro, e o patch 0.7 de 29 de setembro é o patch de balanceamento final antes da Crimson Cup, que vai de 20 a 25 de outubro de 2026.",
      },
      {
        q: "O que muda para quem joga o playtest?",
        a: "Por enquanto, nenhum deck, carta ou chefe novo: a atualização de polimento chega ao playtest mais para o fim da semana de 21 de setembro, junto com outras mudanças para testar.",
      },
    ],
    body: `## O que muda na demo {#o-que-muda}

A equipe a chama de "a primeira grande atualização da demo de Origins", e a palavra *primeira* sugere que outras virão antes do festival.

### Uma nova interface e um novo tabuleiro {#nova-interface}

As telas em volta da partida foram melhoradas e o tabuleiro ganhou um visual novo.

### Um tutorial para colecionadores {#tutorial-colecionadores}

Explica os aspectos principais da coleção, o lado que diferencia Origins dos outros jogos de cartas digitais: cartas que você abre, possui e troca. O nosso [guia da economia dos colecionadores](/pt/guides/collector-economy) explica o modelo passo a passo.

### Pacotes de teste {#pacotes-de-teste}

Pacotes para abrir dentro da demo, para experimentar o lado colecionável do jogo antes do lançamento completo.

### Novas falas {#novas-falas}

A atualização acrescenta novas falas de voz; o anúncio não diz mais nada sobre elas.

### Mudanças de balanceamento {#balanceamento}

Os detalhes saíram na mesma noite, no post do Steam e no Discord: Dorothy cai para 4 de mana, oito cartas mudam de estatísticas, Itsy Bitsy Spider vira Evil, seis cartas mudam o que fazem, e duas regras do jogo e o local The Gallows são corrigidos. Está tudo no [artigo com as notas do patch](/pt/news/demo-patch-notes-0921), e já no [MetaShifting](/pt/metashifting) e no histórico de balanceamento de cada carta afetada.

## A ranqueada abre com o Steam Next Fest {#ranqueada}

A equipe vai ativar a ranqueada "com o início do Steam Next Fest", com recompensas exclusivas de ranqueada cujos detalhes não foram anunciados. O festival vai de segunda-feira, 19 de outubro de 2026, às 10:00 do horário do Pacífico, até segunda-feira, 26 de outubro. Quando a ladder abrir para todos, começa também a primeira [tier list](/pt/tier-list) de verdade do OriginsMeta, construída com os resultados.

## As cartas da Crimson Cup estão no jogo {#crimson-cup}

A atualização também traz a lista provisória de cartas da Crimson Cup, o maior torneio que a Koin Games já organizou, de 20 a 25 de outubro: classificatórias regionais nos dias 20, 21 e 22, depois playoffs e finais, no formato Conquest, melhor de três, com uma grande final melhor de cinco. Os prêmios valem 10.000 dólares no total, entre dinheiro, cartas promo, pacotes e caixas da Alpha Edition: não é uma premiação só em dinheiro.

"Salvo patches de balanceamento futuros, vocês já podem começar a preparar decks para o torneio", escreve a equipe. Duas ferramentas para começar:

- o [Deck builder](/pt/deck-builder), cujo modo torneio verifica as regras do Conquest enquanto você monta;
- o [guia do Steam Next Fest](/pt/guides/steam-next-fest-2026), com datas, horários e como se inscrever no Discord.

**Atualização de 30 de setembro:** o patch de balanceamento chegou em 29 de setembro. O [patch 0.7](/pt/news/patch-0-7), que a equipe chama de patch de balanceamento final antes do torneio, faz um rework de Twister Toss e deixa Bagheera, Mind Palace e Spellbook custando 1 a mais.

## Progresso: o que você mantém {#progresso}

Esta era a pergunta em aberto. Em 16 de setembro uma mensagem da staff no Discord tinha confirmado que [os desbloqueios de decks e o progresso contra os chefes passariam da Demo 1 para a Demo 2](/pt/news/demo-2-progress-carryover), mas não dizia nada sobre o playtest fechado. Agora a equipe é explícita: quem jogou a demo, o playtest ou os dois mantém o progresso do que estiver mais adiantado, "para que ninguém tenha que desbloquear as cartas de novo".

Isso importa porque desbloquear é lento. No playtest cada deck se abre depois de três vitórias na ranqueada mais uma vitória contra um chefe controlado pela IA, o caminho que os jogadores tinham chamado de punitivo no [feedback de 14 de setembro](/pt/news/playtest-feedback-deck-unlock).

## E o playtest? {#playtest}

Quem joga o playtest fechado não recebe decks, cartas nem chefes novos com esta atualização. A parte de polimento chega ao playtest mais para o fim desta semana, junto com outras mudanças que a equipe quer testar com os jogadores: quem está jogando partidas ranqueadas por lá vai ter que esperar alguns dias.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Quais são as recompensas exclusivas da ranqueada.
- Se a montagem de decks já está aberta para todos na demo pública: o anúncio não diz.

**Atualização de 22 de setembro:** duas perguntas foram respondidas. Os detalhes do balanceamento saíram ([notas do patch](/pt/news/demo-patch-notes-0921)), e o anúncio agora também está no Steam, onde foi publicado às 21:59 UTC de 21 de setembro.

## O boato que acertou {#boato}

Na semana passada circulou nas redes sociais uma frase sobre uma "Demo Season 2" que chegaria na semana seguinte, com decks novos, recompensas novas e um primeiro gostinho da coleção. Nós [a noticiamos como boato](/pt/news/demo-2-animations-and-fixes), porque nenhum post oficial a confirmava. O momento e a parte da coleção se mostraram certos.`,
  },
  "forum-bugs-before-demo-2": {
    title: "Partidas travadas, o ovo no Colosseum e um botão de revanche: os relatos do fim de semana",
    metaTitle: "Bugs de Origins TCG: partidas travadas, Golden Egg",
    description:
      "Três relatos do fórum de Origins TCG de 19 e 20 de setembro: uma partida travada, o Golden Egg no Colosseum e um botão de revanche nas partidas privadas.",
    summary:
      "Três tópicos novos no fórum do Steam entre 19 e 20 de setembro, nenhum respondido pela equipe até agora: uma partida que congela depois do combate, um Golden Egg que se comporta de um jeito estranho no Colosseum e o pedido de um botão de revanche nas partidas privadas.",
    highlights: [
      { label: "Uma partida travada em \"waiting\"", text: "depois do combate, relatada em 20 de setembro; um jogador a ligou a Spellbook", anchor: "partida-travada" },
      { label: "O Golden Egg no Colosseum", text: "o Golden Goose que ele invocou não causou dano no combate", anchor: "golden-egg" },
      { label: "Um botão de revanche", text: "pedido para as partidas privadas, com troca de deck dentro da sala", anchor: "revanche" },
      { label: "O que a equipe disse", text: "as últimas respostas dela no fórum são de 16 de setembro", anchor: "equipe" },
    ],
    body: `## Uma partida travada em "waiting" {#partida-travada}

Em 20 de setembro um jogador relatou uma partida que congelou depois da fase de combate: a tela ficou em "waiting" muito além do tempo do turno, enquanto todo o resto continuava clicável e ainda dava para desistir da partida.

Outro jogador respondeu que é um bug conhecido ligado a Spellbook e que deveria ser corrigido na "demo season 2 na semana que vem". Essa resposta veio de um jogador, não da equipe, e naquele momento não era um anúncio.

**Atualização de 21 de setembro:** a [primeira grande atualização da demo](/pt/news/demo-first-big-update) chegou mesmo no dia seguinte. A lista de correções ainda não foi publicada, então não dá para dizer se este bug está entre elas.

## O Golden Egg no Colosseum {#golden-egg}

Em 19 de setembro outro jogador descreveu um combate no local The Colosseum:

1. o Golden Egg dele foi quebrado pela habilidade Ao revelar de Black Knight, que causa 2 de dano ao inimigo à frente dele;
2. o ovo invocou o Golden Goose, um 5/5, no mesmo espaço;
3. no combate o Goose não causou dano: Black Knight, um 2/2, sobreviveu, e o Goose ficou em 5/3.

Parece ser a regra que o desenvolvedor Fenchurch explicou no fórum em 15 de setembro: um personagem invocado no meio do combate, no espaço em que aparece, só ataca na rodada seguinte. Ser invocado não o protege do dano, o que explica o 5/3. O que o Colosseum acrescenta ainda não está claro: o tópico continua sem resposta.

## Um botão de revanche para as partidas privadas {#revanche}

O terceiro tópico é um pedido: um botão "jogar de novo" ou "revanche" no fim de uma partida privada, e a opção de trocar de deck sem sair da sala privada.

## O que a equipe disse até agora {#equipe}

As últimas respostas da equipe no fórum são de 16 de setembro: [animações mais rápidas e o bug de Off With Your Head!](/pt/news/demo-2-animations-and-fixes), e [o rework da IA dos combates contra chefes](/pt/news/demo-2-boss-ai-rework).`,
  },

  "demo-2-progress-carryover": {
    title: "A Demo 2.0 mantém os decks e o progresso contra os chefes desbloqueados na Demo 1",
    metaTitle: "Origins TCG: a Demo 2.0 mantém os desbloqueios da Demo 1",
    description:
      "Mensagem da staff da Koin Games no Discord, 16 de setembro: os decks e o progresso contra os chefes da Demo 1 de Origins TCG passam para a Demo 2.",
    summary:
      "Em 16 de setembro um membro da staff da Koin Games escreveu no Discord oficial que a Demo 2 mantém os decks desbloqueados e o progresso contra os chefes conquistados na Demo 1. Em 21 de setembro a equipe estendeu a promessa ao playtest fechado.",
    highlights: [
      { label: "Os desbloqueios da Demo 1 continuam", text: "decks desbloqueados e progresso contra os chefes, escreveu um membro da staff no Discord em 16 de setembro", anchor: "staff" },
      { label: "Por que isso importava", text: "no playtest cada deck pede três vitórias na ranqueada e uma vitória contra um chefe", anchor: "por-que-importava" },
      { label: "O playtest também conta", text: "desde 21 de setembro você mantém o progresso do que estiver mais adiantado", anchor: "atualizacao" },
    ],
    body: `## O que a staff escreveu {#staff}

"Demo V2 deck will carry over your V1 deck unlock/boss progress", ou seja, a Demo 2 mantém os decks desbloqueados e o progresso contra os chefes da Demo 1: é a mensagem que um membro da staff de Origins publicou no Discord oficial na noite de 16 de setembro, respondendo aos jogadores que perguntavam se todos teriam que começar do zero. Uma captura da mensagem foi compartilhada no Reddit na manhã seguinte.

## Por que isso importava {#por-que-importava}

No playtest cada deck é desbloqueado com três vitórias na ranqueada mais uma vitória contra um chefe controlado pela IA, o caminho que os jogadores tinham chamado de punitivo no [feedback de 14 de setembro](/pt/news/playtest-feedback-deck-unlock). Ter que repeti-lo do zero com a Demo 2 era a principal preocupação. Até aquela mensagem, a resposta que circulava na comunidade era a oposta.

## O que ainda estava em aberto {#em-aberto}

A mensagem falava só da Demo 1 e da Demo 2. Se o progresso conquistado no playtest fechado também contaria não estava escrito em nenhum post oficial, então naquele momento mantivemos as duas coisas separadas.

## Atualização de 21 de setembro {#atualizacao}

A questão está resolvida. Ao anunciar [a primeira grande atualização da demo](/pt/news/demo-first-big-update), a equipe escreveu que quem jogou a demo, o playtest ou os dois mantém o progresso do que estiver mais adiantado, "para que ninguém tenha que desbloquear as cartas de novo".`,
  },

  "demo-2-boss-ai-rework": {
    title: "A Koin vai refazer a IA dos combates contra chefes na Demo 2.0",
    metaTitle: "Origins TCG: a Koin vai refazer a IA dos chefes na Demo 2.0",
    description:
      "O desenvolvedor Fenchurch confirma no fórum do Steam um rework da IA dos chefes de Origins TCG na Demo v2, após um relato sobre o chefe Dracula.",
    summary:
      "Um jogador descreveu o chefe Dracula das missões vencendo todos os sorteios aleatórios. O desenvolvedor da Koin Games Fenchurch respondeu no fórum do Steam que a IA dos combates contra chefes está sendo refeita para a Demo v2, e que os chefes e o desbloqueio de cartas vão continuar mudando.",
    highlights: [
      { label: "O relato", text: "Dracula, o chefe das missões, parecia vencer todos os sorteios aleatórios", anchor: "relato" },
      { label: "Rework da IA dos chefes prometido para a Demo v2", text: "confirmado pelo desenvolvedor Fenchurch em 16 de setembro", anchor: "resposta" },
      { label: "Por que importa", text: "os chefes fazem parte do caminho que desbloqueia os decks", anchor: "por-que-importa" },
      { label: "Depois da atualização de 21 de setembro", text: "o anúncio não menciona os chefes", anchor: "depois" },
    ],
    body: `## O relato {#relato}

Em 15 de setembro um jogador publicou no fórum do Steam o relato de quatro partidas contra Dracula, o chefe das missões da demo. Os chefes anteriores, escreveu, eram fortes mas justos: todos vencidos na primeira tentativa com os decks pré-montados desbloqueados logo antes. Dracula, ao contrário, parecia acertar todos os efeitos "aleatórios":

- abóboras sempre acertando a barreira com menos vida;
- feitiços que causam 6 de dano de forma aleatória sempre caindo no personagem mais forte com 6 de Vida ou menos;
- descartes aleatórios sempre levando a carta mais perigosa da mão;
- invocações aleatórias sempre no melhor espaço.

## A resposta da equipe {#resposta}

O desenvolvedor Fenchurch respondeu em 16 de setembro: "Our boss fight AI will be getting a re-work in Demo v2", ou seja, a IA dos combates contra chefes será refeita na Demo v2. Ele acrescentou que a equipe vai continuar observando e mudando o funcionamento dos combates contra chefes e do desbloqueio de cartas.

Não é a primeira mudança nos chefes. As notas do patch 0.6.3 do playtest, de 27 de agosto, já tinham dado a eles uma "nova inteligência de bot melhorada", perguntando aos jogadores se tinham ficado mais espertos ou mais burros.

## Por que importa {#por-que-importa}

Os chefes fazem parte do caminho de desbloqueio: no playtest um deck se abre depois de três vitórias na ranqueada e uma vitória contra um chefe controlado pela IA. Um chefe que parece injusto atrasa a coleção inteira. É a segunda vez em uma semana que esse caminho volta nos tópicos de feedback, depois [da resposta de 14 de setembro](/pt/news/playtest-feedback-deck-unlock) sobre tornar essas partidas só PvE.

## Atualização de 21 de setembro: o que veio depois {#depois}

Em 21 de setembro chegou a [primeira grande atualização da demo](/pt/news/demo-first-big-update). O anúncio não menciona os chefes: ainda não se sabe se a nova IA já está nela.`,
  },

  "demo-2-animations-and-fixes": {
    title: "Antes da Demo 2.0: animações mais rápidas confirmadas, bug de Off With Your Head! na lista de correções",
    metaTitle: "Origins TCG: animações mais rápidas, Off With Your Head!",
    description:
      "O que a equipe de Origins TCG confirmou em 16 de setembro: animações mais rápidas, o bug de Off With Your Head! corrigido na Demo v2, áudio e um boato.",
    summary:
      "Em 16 de setembro a equipe confirmou no fórum do Steam que as animações serão aceleradas e que as cópias invisíveis de Off With Your Head! são um bug conhecido, corrigido com a Demo v2. Enquanto isso, circulava um boato sobre uma \"Demo Season 2\".",
    highlights: [
      { label: "Animações mais rápidas", text: "a staff diz que serão aceleradas em uma próxima atualização", anchor: "animacoes" },
      { label: "O bug de Off With Your Head!", text: "cópias semi-invisíveis, um bug conhecido que será corrigido com a Demo v2", anchor: "off-with-your-head" },
      { label: "Áudio", text: "os relatos vão para a equipe de áudio", anchor: "audio" },
      { label: "O boato da \"Demo Season 2\"", text: "acertou o momento: a atualização da demo chegou em 21 de setembro", anchor: "boato" },
    ],
    body: `## Animações mais rápidas {#animacoes}

"As animações precisam ficar 100–200% mais rápidas": o tópico aberto em 11 de setembro recebeu sobretudo respostas a favor, com um jogador dizendo que a velocidade está boa como está. Em 16 de setembro um membro da staff respondeu que a equipe reconheceu a necessidade de acelerar as animações e que "isso será ajustado em uma próxima atualização".

## O bug de Off With Your Head! {#off-with-your-head}

Um jogador novo descreveu cópias de Christopher Robin aparecendo sem ilustração, só com o Poder e a Vida visíveis. O desenvolvedor Fenchurch identificou a carta por trás disso: Off With Your Head!, que destrói um aliado e invoca uma cópia básica dele em cada um dos outros locais. As cópias semi-invisíveis são um bug conhecido, e "será corrigido quando lançarmos a Demo v2 aqui, muito em breve".

## Áudio {#audio}

A um jogador que tinha listado vários bugs, Fenchurch respondeu que os relatos sobre o áudio seriam repassados à equipe de áudio.

## O boato da "Demo Season 2" {#boato}

Nos mesmos dias circulou uma frase nas redes sociais: uma "Demo Season 2" chegando na semana seguinte, com decks novos, recompensas novas e um primeiro gostinho da coleção. Nenhum post oficial no Steam, no Discord ou em origins-tcg.com a confirmava, então a noticiamos como boato e ficamos com as datas oficiais, o Steam Next Fest de 19 a 26 de outubro.

**Atualização de 21 de setembro:** o boato acertou o momento. A [primeira grande atualização da demo](/pt/news/demo-first-big-update) chegou em 21 de setembro com um tutorial para colecionadores e pacotes de teste. A lista de correções ainda não foi publicada, então não dá para dizer se o bug de Off With Your Head! está entre elas.`,
  },

  "davdas-3-pigs-mid-range": {
    title: "3 Pigs Mid Range: um deck midrange de Three Not So Little Pigs para a ladder e o competitivo",
    metaTitle: "Novo deck da staff de Origins TCG: 3 Pigs Mid Range",
    description:
      "Deck midrange de Origins TCG liderado por Three Not So Little Pigs, para ladder e competitivo: domine o tabuleiro, vença um local, feche com En Passant.",
    summary:
      "O segundo deck do Davdas, da staff do OriginsMeta, é uma lista midrange liderada por Three Not So Little Pigs, marcada para a ladder e o jogo competitivo. O plano: dominar o tabuleiro nas primeiras rodadas, vencer pelo menos um local e depois fechar com En Passant, o Atropelar de Ellen Trechend e os Lightning Strikes que Impundulu gera. A página do deck tem a lista completa com os gráficos de composição, as notas de mulligan do autor, o código do jogo e o botão para abri-lo no Deck builder, além de dois guias sobre como jogá-lo.",
  },

  "davdas-healing-healsing": {
    title: "Healing Healsing, o primeiro deck da comunidade: uma lista controle de Van Helsing para a ladder",
    metaTitle: "Primeiro deck de Origins TCG no OriginsMeta: Van Helsing",
    description:
      "O primeiro deck publicado no OriginsMeta: uma lista controle de Van Helsing para a ladder de Origins TCG que cura o dano recebido e limpa o tabuleiro no fim.",
    summary:
      "O primeiro deck publicado no OriginsMeta é do Davdas, da staff do OriginsMeta: uma lista controle liderada por Van Helsing para a ladder ranqueada. O plano: ganhar valor cedo com Spellbook e Ali Baba, curar o dano enquanto Phuong Hoang cresce a cada cura, depois chegar à rodada 8 ou 9 e limpar o tabuleiro com Forbidden Knowledge. A página do deck tem a lista completa com os gráficos de composição, as notas de mulligan do autor, o código do jogo e o botão para abri-lo no Deck builder, além de dois guias sobre como jogá-lo.",
  },

  "playtest-feedback-deck-unlock": {
    title: "Feedback do playtest: a Koin lê o fórum do Steam e pode levar o desbloqueio dos decks para o PvE",
    metaTitle: "Playtest de Origins TCG: desbloqueio dos decks no PvE?",
    description:
      "Feedback do playtest de Origins TCG: um deck pede três vitórias na ranqueada e um chefe; Fenchurch diz que a Koin lê o fórum e pode torná-lo só PvE.",
    summary:
      "No playtest atual você desbloqueia um deck vencendo três partidas ranqueadas e depois derrotando um chefe controlado pela IA; os jogadores chamam isso de punitivo quando enfrentam coleções completas com um deck inicial. O desenvolvedor Fenchurch respondeu que a equipe lê todos os posts do fórum do Steam e está pensando em tornar as partidas de desbloqueio só PvE. Também foram relatados: cartas que geram cartas aleatórias (Humpty, Spellbook) podem colocar Lendárias extras em um deck, pedidos para redesenhar Spellbook e a habilidade Ao revelar de Asanbosam que não se repete no local Cloning Lab.",
  },

  "kickstarter-ama-pre-registration": {
    title: "AMA do Kickstarter realizada: pré-cadastro aberto, caixas da Alpha Edition só em pré-venda",
    metaTitle: "AMA do Kickstarter de Origins TCG: caixas Alpha em pré-venda",
    description:
      "AMA do Kickstarter de Origins TCG, 10 de setembro: 15% de desconto com depósito reembolsável de 1 dólar, caixas Alpha só em pré-venda. Tudo no guia.",
    summary:
      "Em 10 de setembro a Koin Games respondeu a perguntas sobre o próximo Kickstarter no Discord oficial. A data da campanha ainda não foi anunciada; a página oficial de pré-cadastro oferece 15% de desconto no lançamento com um depósito de 1 dólar, totalmente reembolsável antes do lançamento. A Origins Myths & Legends Alpha Edition vem em pacotes de colecionador de 5 cartas (com pelo menos uma Rara ou melhor garantida), caixas de 24 pacotes e cases de 6 caixas; caixas e cases são só em pré-venda e a tiragem não será repetida. As cartas são negociadas no Mercado da Comunidade Steam; a abertura de pacotes no celular está prevista para 2027.",
  },

  "gameplay-trailer": {
    title: "Trailer oficial de gameplay publicado no YouTube",
    metaTitle: "Trailer oficial de gameplay de Origins TCG no YouTube",
    description:
      "O primeiro trailer oficial de gameplay de Origins TCG está no YouTube: o jeito mais rápido de ver o ritmo de uma partida e a interface antes da Demo 2.0.",
    summary:
      "O primeiro trailer dedicado ao gameplay está no canal oficial de Origins TCG no YouTube: o jeito mais rápido de ver o ritmo de uma partida e a interface antes de a Demo 2.0 chegar no Steam Next Fest.",
  },

  "itzbolt-wins-conquest": {
    title: "itzBolt vence o Big Bob's Playtest Battle, o primeiro torneio de Conquest",
    metaTitle: "Origins TCG: itzBolt vence o primeiro torneio de Conquest",
    description:
      "itzBolt venceu o Big Bob's Playtest Battle, o primeiro torneio de Origins TCG no formato Conquest, jogado no playtest 0.6.3 com partidas melhor de três.",
    summary:
      "O torneio da comunidade jogado na versão 0.6.3 do playtest, com montagem de decks completa e o formato Conquest (vários decks com Lendárias diferentes, melhor de 3), foi vencido por itzBolt, segundo os resultados compartilhados pela comunidade (não encontramos um post oficial com o resultado). Foi o primeiro teste público do formato que a Koin escolheu depois para a Crimson Cup.",
  },
  "biggest-tournament-ever": {
    title: "Crimson Cup anunciada: o maior torneio da história para o Steam Next Fest",
    metaTitle: "Crimson Cup anunciada para o Steam Next Fest",
    description:
      "Em 9 de setembro a Koin Games anunciou a Crimson Cup de Origins TCG: 20 a 25 de outubro, classificatórias regionais, 10.000 dólares em prêmios. E as regras.",
    summary:
      "Um evento de vários dias, de 20 a 25 de outubro: classificatórias para cada uma das três grandes regiões nos dias 20, 21 e 22, depois playoffs e finais. Prêmios no valor de 10.000 dólares: uma carta promo 1/1 exclusiva, outras cartas promo, pacotes digitais, caixas e cases Alpha e prêmios em dinheiro. Inscrições no Discord; os criadores de conteúdo podem pedir convites wildcard direto para os playoffs.",
    highlights: [
      { label: "20 a 25 de outubro", text: "classificatórias para as três grandes regiões nos dias 20, 21 e 22, depois playoffs e finais", anchor: "datas" },
      { label: "Prêmios no valor de 10.000 dólares", text: "uma carta promo 1/1, outras cartas promo, pacotes digitais, caixas e cases Alpha, dinheiro", anchor: "premios" },
      { label: "Inscrições no Discord", text: "os criadores de conteúdo podem pedir um wildcard direto para os playoffs", anchor: "inscricoes" },
      { label: "As regras finais", text: "Conquest com três decks e check-in obrigatório, definidos em 24 de setembro", anchor: "atualizacao" },
    ],
    body: `Regras, formato e check-in, como definidos em 24 de setembro: [regras da Crimson Cup](/pt/news/crimson-cup-format-check-in).

## O que a Koin anunciou em 9 de setembro {#datas}

Em 9 de setembro a Koin Games anunciou no Steam o maior torneio da sua história: um evento de vários dias durante o Steam Next Fest, de 20 a 25 de outubro de 2026.

1. **Classificatórias**, uma para cada uma das três grandes regiões, em 20, 21 e 22 de outubro.
2. **Playoffs e finais** depois das classificatórias.

## Os prêmios anunciados {#premios}

Os prêmios valem 10.000 dólares no total e vêm em várias formas:

- uma carta promo 1/1 exclusiva;
- outras cartas promo;
- pacotes digitais;
- caixas e cases Alpha;
- prêmios em dinheiro.

## Inscrições e wildcards {#inscricoes}

As inscrições são feitas no [Discord oficial de Origins TCG](https://discord.gg/originstcg). Os criadores de conteúdo podem pedir um convite wildcard que os leva direto aos playoffs.

## Atualização de 25 de setembro de 2026 {#atualizacao}

Este artigo traz o primeiro anúncio, de 9 de setembro. Em 24 de setembro, depois de uma pesquisa com os jogadores, a Koin Games definiu o formato: Conquest com três decks, pelo menos 8 cartas únicas entre cada par de decks, listas ocultas até o top 4 e nenhum ban nas partidas melhor de cinco. O check-in é obrigatório: abre duas horas antes de cada classificatória e fecha cinco minutos antes do início, junto com a entrega dos decks. O torneio é jogado na demo principal, e a premiação exata foi prometida para a semana seguinte.

As regras, os horários do check-in e o que ainda não sabemos estão no [nosso artigo sobre as regras da Crimson Cup](/pt/news/crimson-cup-format-check-in); datas, vagas por região e como se preparar estão no nosso [guia do Steam Next Fest 2026](/pt/guides/steam-next-fest-2026).`,
  },

  "patch-0-6-3": {
    title: "Patch 0.6.3 do playtest: dezesseis cartas ajustadas, King Arthur sobe para 7/7",
    metaTitle: "Patch 0.6.3 de Origins TCG: King Arthur 7/7, 16 cartas",
    description:
      "Patch 0.6.3 do playtest de Origins TCG, 27 de agosto: buffs a King Arthur, Merlin e Lancelot, nerfs a Bandersnatch e Bigfoot, três reworks, chefes melhores.",
    summary:
      "Um patch de ajustes e correções, usado no torneio do Big Bob dois dias depois. Buffs para King Arthur, Merlin, Lancelot, Old MacDonald, Rumple, Thumbelina, White Queen, Bridge Troll e Blow the House Down; nerfs para Bandersnatch, Bigfoot, Scarecrow e Merlin's Prophecy; rework de Bagheera, Christopher Robin e Sandman. Os chefes ganharam uma IA mais esperta.",
  },

  "big-bobs-playtest-battle": {
    title: "O Big Bob's Playtest Battle traz o formato Conquest",
    metaTitle: "Big Bob's Playtest Battle leva o Conquest a Origins TCG",
    description:
      "Big Bob's Playtest Battle, 28 de agosto: o primeiro torneio de Origins TCG no formato Conquest, eliminação simples em MD3, com wildcards para o Next Fest.",
    summary:
      "Torneio em 28 de agosto na versão do playtest com montagem de decks completa. Melhor de 3, eliminação simples e o primeiro uso do Conquest: você entrega vários decks com Lendárias diferentes e pelo menos nove cartas diferentes, e bane um dos decks do oponente. Prêmios: wildcards para o torneio do Next Fest e Collector Packs.",
  },

  "patch-0-6-2": {
    title: "Patch 0.6.2 do playtest: balanceamento de 23 cartas",
    metaTitle: "Notas do patch 0.6.2 de Origins TCG: 23 cartas mudam",
    description:
      "Patch 0.6.2 do playtest de Origins TCG, 21 de agosto: Mulan ganha Ataque duplo, Queen of Hearts cai para 4 de mana, Van Helsing's Tools grátis. 23 cartas.",
    summary:
      "Oito cartas mudaram o que a sua habilidade faz. Mulan ganha Ataque duplo, Queen of Hearts cai para 4 de mana 3/3 com Primeiro golpe, Ellen Trechend vira uma 3/3 de 8 de mana que cresce +3/+3 por inimigo. Van Helsing's Tools fica grátis, mas Silver Bullet causa 1 de dano. A coleção agora se limita aos dez decks do playtest.",
  },

  "patch-0-6-1-ranked": {
    title: "Patch 0.6.1: ladder ranqueada, ranking Grandmaster, três decks ajustados",
    metaTitle: "Patch 0.6.1: ranqueada e ranking Grandmaster",
    description:
      "Patch 0.6.1 de Origins TCG, 14 de agosto: modo ranqueado com ranking mundial da divisão Grandmaster, qualidade de vida, Huntsman com 6 de mana.",
    summary:
      "Chega o modo ranqueado, com um ranking mundial para a divisão Grandmaster, além de melhorias de qualidade de vida: pular o tutorial, ver a Lendária do oponente durante o mulligan, silenciar os emotes. Huntsman passa a 6 de mana 6/6; Swarm, Evil e Discard trocam uma carta cada.",
  },

  "demo-2-playtest": {
    title: "Playtest da Demo 2.0: 5 decks novos, mais de 70 cartas novas, montagem de decks",
    metaTitle: "Playtest da Demo 2.0 de Origins TCG: 5 decks, 70+ cartas",
    description:
      "A atualização de Origins TCG para o Steam Next Fest vai para os playtests da comunidade a partir de 7 de agosto: 5 decks, mais de 70 cartas, deckbuilding.",
    summary:
      "A atualização que vai sair no Steam Next Fest de outubro vai para os playtests da comunidade, a partir de sexta-feira, 7 de agosto, às 21:00 UTC, com uma noite de jogos. Aberto a todos pelo Discord.",
  },

  "demo-stats-ama": {
    title: "Primeiros números da demo: mais de 1.000 jogadores, mais de 13.000 partidas, mediana de 1h51",
    metaTitle: "Demo de Origins TCG: 1.000 jogadores, 13.000 partidas",
    description:
      "Seis dias após o lançamento, a demo de Origins TCG passou de 1.000 jogadores e 13.000 partidas, com mediana de 1h51. E mais: AMA, torneio e Card Party.",
    summary:
      "Seis dias depois do lançamento, a equipe compartilha os números da demo e anuncia uma AMA com o CEO Tim Jooste e o chefe de game design Kevin Lambert (22 de julho), o primeiro torneio da demo (24 de julho) e um estande na Card Party em Fort Lauderdale (24 a 26 de julho).",
  },

  "demo-live": {
    title: "A demo de Origins TCG está no ar no Steam",
    metaTitle: "Demo de Origins TCG lançada com colecionáveis exclusivos",
    description:
      "A demo gratuita de Origins TCG está no ar no Steam, com colecionáveis exclusivos que não estarão disponíveis depois e serão negociáveis no lançamento do jogo.",
    summary:
      "Demo gratuita com colecionáveis exclusivos que não estarão disponíveis depois e poderão ser negociados no mercado do Steam quando o jogo completo for lançado. Festa de lançamento no Discord no mesmo dia.",
  },

  "creator-program": {
    title: "Creator Program anunciado, detalhes em uma AMA no Discord",
    metaTitle: "Creator Program de Origins TCG anunciado, AMA no Discord",
    description:
      "A Koin Games abre o Creator Program de Origins TCG antes do Steam Next Fest. AMA em 19 de agosto, gravada no Discord. O OriginsMeta se inscreveu.",
    summary:
      "A Koin Games abre um programa para criadores de conteúdo antes do Steam Next Fest. Os detalhes foram dados em uma AMA em 19 de agosto às 20:00 UTC; a gravação está no Discord. O OriginsMeta se inscreveu.",
  },

  "community-open": {
    title: "O Discord oficial abre para todos",
    metaTitle: "O Discord oficial de Origins TCG abre para todos",
    description:
      "O Discord oficial de Origins TCG, casa dos primeiros testadores da alpha, abre para todos, com uma demo anunciada para breve e uma prévia dos colecionáveis.",
    summary:
      "O servidor que recebeu os primeiros testadores da alpha se abre para todos, com uma demo anunciada para breve e um primeiro olhar sobre os colecionáveis.",
  },

  "metal-cards-tease": {
    title: "Cartas físicas de metal mostradas pelo CEO",
    metaTitle: "Cartas físicas de metal de Origins TCG mostradas pelo CEO",
    description:
      "O CEO da Koin Games, Tim Jooste, foi filmado com cartas colecionáveis de metal de Origins TCG. Nenhum produto nem data anunciados: só um sinal de intenção.",
    summary:
      "Tim Jooste foi filmado com cartas colecionáveis de metal baseadas na propriedade intelectual do jogo. Nenhum produto nem data anunciados: um sinal de intenção de um estúdio que nasceu digital.",
  },

  "steam-page-live": {
    title: "Página no Steam no ar: lista de desejos aberta, demo a caminho",
    metaTitle: "Página de Origins TCG no Steam no ar: lista de desejos",
    description:
      "A página de Origins TCG no Steam está no ar e a lista de desejos abre, com o 1º post da equipe: partidas táticas rápidas e coleção como nos TCGs físicos.",
    summary:
      "Primeiro post da equipe no Steam: um jogo de cartas colecionáveis construído em torno de partidas táticas rápidas e de um sistema de colecionáveis inspirado nos TCGs físicos.",
  },
  "digital-lgs-program": {
    title: "Digital LGS Program: Origins TCG quer lojas de jogos locais com torneios semanais e vendendo os seus sets",
    metaTitle: "Digital LGS Program de Origins TCG: lojas de jogos",
    description:
      "O fundador da Koin Games apresenta o Digital LGS Program de Origins TCG: torneios semanais, promos só na loja e pré-venda dos sets nas lojas de jogos locais.",
    summary:
      "Em 6 de outubro Tim Jooste, fundador e CEO da Koin Games, apresentou no X o Digital LGS Program: as lojas de jogos locais vão organizar torneios semanais de Origins, vender pacotes e promos exclusivos da loja e aceitar pré-vendas de sets colecionáveis que não estarão disponíveis no jogo. Os eventos presenciais começam no início de 2027; o Set 1 entra no Kickstarter em 27 de outubro, com as lojas envolvidas no lançamento. Em 8 de outubro a conta oficial de Origins acrescentou as condições: as lojas aceitam pré-vendas em troca de uma parte da receita, sem custo e sem estoque porque tudo é um item do inventário Steam, e em troca organizam eventos de jogo organizado.",
    highlights: [
      { label: "O Digital LGS Program", text: "o fundador da Koin Games o apresenta no X: sets de Origins distribuídos pelas lojas de jogos locais", anchor: "programa" },
      { label: "Torneios, promos, pré-vendas", text: "torneios semanais nas lojas, pacotes e promos só presenciais, pré-venda de sets que não estarão no jogo", anchor: "lojas" },
      { label: "Como funciona para as lojas", text: "pré-vendas com uma parte da receita, sem custo nem estoque, jogo organizado em troca (8 de outubro)", anchor: "condicoes" },
      { label: "Início de 2027, Kickstarter em 27 de outubro", text: "os eventos presenciais começam no início de 2027; o Set 1 estreia no Kickstarter com as lojas a bordo, mais de 30 já interessadas", anchor: "datas" },
      { label: "Criadores e uma AMA", text: "streamers e criadores de conteúdo têm um programa próprio; AMA para lojas e criadores em 12 de outubro às 21:00 UTC", anchor: "criadores" },
      { label: "O que não sabemos", text: "quais lojas e países, a parte da receita, a frequência dos eventos e quando começam", anchor: "o-que-nao-sabemos" },
    ],
    faq: [
      {
        q: "O que é o Digital LGS Program de Origins TCG?",
        a: "Um programa anunciado no X pelo fundador e CEO da Koin Games, Tim Jooste, em 6 de outubro de 2026: as lojas de jogos locais organizam torneios semanais de Origins, vendem pacotes e promos exclusivos só presenciais e aceitam pré-vendas dos próximos sets colecionáveis, que não estarão disponíveis no jogo. Em 8 de outubro a conta oficial de Origins acrescentou as condições para as lojas: pré-vendas com uma parte da receita, sem custo nem estoque, eventos de jogo organizado em troca. Uma página com as condições completas ainda não foi publicada.",
      },
      {
        q: "Quando começam os eventos de Origins TCG nas lojas?",
        a: "Segundo o post, os eventos presenciais começam oficialmente no início de 2027, mas as lojas podem entrar antes: o Set 1 entra no Kickstarter em 27 de outubro de 2026 e a Koin Games diz que está trabalhando com as lojas locais no lançamento.",
      },
      {
        q: "Como uma loja de jogos pode entrar no programa de Origins TCG?",
        a: "Entrando em contato direto com a Koin Games: Tim Jooste diz que as mensagens diretas dele no X estão abertas e oferece uma call, e a conta oficial pede aos donos de lojas e aos criadores que mandem uma mensagem direta para participar da AMA sobre o programa, na segunda-feira, 12 de outubro de 2026, às 21:00 UTC. Em dois meses, segundo o fundador, mais de 30 lojas já tinham entrado em contato. Também existe uma versão do programa para streamers e criadores de conteúdo.",
      },
      {
        q: "Quanto custa para uma loja entrar no programa de Origins TCG?",
        a: "Nada, segundo a conta oficial de Origins (8 de outubro de 2026): cartas, pacotes, caixas e cases são itens do inventário Steam, então as lojas não compram estoque, não guardam mercadoria nem enviam pedidos. Elas aceitam pré-vendas e recebem uma parte da receita, cujo tamanho não foi divulgado, e em troca organizam eventos de jogo organizado.",
      },
    ],
    body: `## O Digital LGS Program {#programa}

Em 6 de outubro de 2026 **Tim Jooste**, fundador e CEO da Koin Games, publicou no X um post longo com um vídeo curto. Ele descreve uma noite na sua loja de jogos local (LGS, local game store) levando só o celular: uma noite de partidas de Origins contra os jogadores da sua cidade, uma promo exclusiva da loja para disputar e um booster do próximo set de colecionador para pré-encomendar. O estúdio o chama de **Digital LGS Program** e, nas palavras dele, ele faz de Origins "o 1º jogo de cartas digital a distribuir sets pelas lojas de jogos locais do mundo todo".

Essa é a afirmação do fundador, não algo que possamos verificar. O que o post diz com clareza é o formato do programa: um jogo de cartas digital com uma rede física de lojas que organizam os seus eventos e vendem os seus sets.

**Atualização de 11 de outubro:** em 8 de outubro a conta oficial de Origins no X explicou como o programa funciona para as lojas. Elas aceitam pré-vendas e recebem uma parte da receita, entrar não custa nada e não há estoque para guardar, porque cartas e pacotes são itens do inventário Steam. Em troca, as lojas organizam eventos de jogo organizado, o único lugar onde algumas promos e pacotes especiais podem ser conquistados. A conta também anunciou uma AMA para donos de lojas e criadores na segunda-feira, 12 de outubro, às 21:00 UTC. Os detalhes estão nas seções abaixo.

## O que as lojas ganham e o que os jogadores ganham {#lojas}

O post lista quatro coisas:

- **Torneios semanais locais**, jogados na loja.
- **Pacotes e promos exclusivos, só presenciais**: cartas que você só consegue indo até lá.
- **Pré-venda dos próximos sets colecionáveis**, que não estarão disponíveis no jogo, com recompensas por apoiar a sua loja.
- E, como diz o post, conhecer pessoas de verdade, jogar e fazer amigos ao vivo.

As lojas interessadas em participar são convidadas a falar diretamente com Jooste: as mensagens diretas dele no X estão abertas, e ele oferece uma call.

## Como funciona para as lojas: os detalhes de 8 de outubro {#condicoes}

Dois dias depois do fundador, em 8 de outubro, a conta oficial de Origins TCG no X explicou o programa em um post mais longo. O ponto de partida: nos jogos de cartas tradicionais, as lojas locais constroem a comunidade, ensinam os jogadores novos e organizam eventos regulares, e os torneios locais muitas vezes são onde se ganham os melhores prêmios. Origins é digital por natureza, diz o post, mas a sua comunidade também merece lugares de verdade para se encontrar. As condições:

- **Pré-vendas e uma parte da receita.** As lojas participantes podem aceitar pré-vendas dos produtos colecionáveis de Origins e receber uma parte da receita. O post não diz qual é o tamanho dessa parte.
- **Sem estoque.** Cartas, pacotes, caixas e cases vão existir como itens do inventário Steam, então as lojas não compram estoque, não guardam mercadoria, não ocupam espaço nas prateleiras nem enviam pedidos.
- **Custo zero.** Entrar "costs literally $0", não custa literalmente nada, diz o post, e as lojas participam dos ganhos tanto quanto, se não mais do que, com um jogo de cartas físico. A comparação é da Koin.
- **Jogo organizado em troca.** As lojas participantes organizam eventos de jogo organizado. Origins vai direcionar os jogadores para essas lojas e apoiá-las como pontos de encontro locais do jogo.
- **Recompensas que só se ganham nos eventos.** Cartas promo únicas e pacotes especiais são conquistados participando e competindo nas lojas participantes. Origins não vai vender essas cartas de torneio nem colocá-las nos pacotes normais.
- **Uma rede que pode crescer.** O jogo organizado começa com eventos locais trimestrais e pode evoluir para competições mais frequentes, eventos regionais e, um dia, uma estrutura de campeonato mundial.

Um detalhe ainda não fecha: o post do fundador falava de torneios semanais nas lojas, enquanto o post oficial descreve a rede começando com eventos locais trimestrais. Nenhum dos dois posts explica como as duas coisas se encaixam.

## Datas: início de 2027, com o Kickstarter em 27 de outubro {#datas}

- Os **eventos presenciais começam oficialmente no início de 2027**. As lojas, diz o post, não precisam esperar até lá.
- **O Set 1 entra no Kickstarter em 27 de outubro de 2026**: a mesma data que o fundador deu em 17 de setembro e que a demo mostra no seu menu (o nosso [guia do Kickstarter](/pt/guides/origins-tcg-kickstarter) reúne tudo o que foi confirmado até agora). Diferente da maioria das campanhas de jogos de cartas, escreve Jooste, a Koin está trabalhando com as lojas locais no próprio lançamento.
- Em **dois meses** o estúdio já conversou com **mais de 30 lojas** interessadas em participar.

## Os criadores têm uma versão própria {#criadores}

O post acrescenta que existe uma versão do programa para streamers e criadores de conteúdo, sem detalhes. O convite vale também para jogadores e colecionadores: marque a sua loja ou o seu criador de TCG favorito embaixo do post.

Em 8 de outubro, respondendo na mesma thread, a conta oficial anunciou uma **AMA sobre o programa para donos de lojas e criadores na segunda-feira, 12 de outubro, às 21:00 UTC**, no seu Discord de criadores. Para participar, mande uma mensagem direta para @origins_tcg no X.

## Por que importa {#por-que-importa}

Origins sempre se apresentou como free-to-compete e feito para colecionadores: a ranqueada não custa nada e a coleção se apoia em [dois níveis de cartas](/pt/guides/collector-economy), competitivo e colecionável. Até agora o lado colecionável só tinha sido anunciado em forma digital: os pacotes da Alpha Edition no Kickstarter, as trocas no Mercado da Comunidade Steam; o único indício físico eram as [cartas de metal](/pt/news/metal-cards-tease) filmadas em março. Um programa para lojas dá a ele um lugar físico: o torneio da terça à noite, a promo que só se ganha ali, o set que você pré-encomenda no balcão. E, segundo o post de 8 de outubro, sem produtos físicos: o que a loja vende fica no inventário Steam. Para um jogo digital, também é uma forma de encontrar jogadores onde os jogos de cartas já são jogados.

Duas ressalvas. As condições vêm de dois posts no X, o do fundador e o da conta oficial, e não de uma página oficial com contrato e lista de lojas, e a parte da receita que vai para as lojas não foi informada. E se você quer organizar torneios antes de 2027, não precisa esperar o programa: o nosso [organizador de torneios](/pt/tournaments) é gratuito e a comunidade já o usa.

## O que ainda não sabemos {#o-que-nao-sabemos}

- Quais países e lojas participam, e se haverá uma lista pública.
- Qual é o tamanho da parte da receita, e como uma pré-venda feita em uma loja chega ao inventário Steam do jogador: um código, um vínculo com a conta ou outra coisa.
- O que "sets que não estarão disponíveis no jogo" significa para a coleção: o post oficial diz que os produtos são itens do inventário Steam e que as promos e os pacotes especiais dos torneios nunca são vendidos, mas não diz se sets inteiros serão vendidos só pelas lojas.
- Com que frequência acontecem os eventos nas lojas (o fundador escreveu semanais, o post oficial parte de eventos locais trimestrais), quando acontecem os primeiros e quais são as regras: salas privadas no jogo ou um modo dedicado, e se os resultados contam para eventos regionais ou para um campeonato mundial.
- Os preços, as recompensas por pré-encomendar em uma loja e como as promos e os pacotes especiais são entregues nos eventos.
- As condições da versão para criadores. A AMA de 12 de outubro pode responder a algumas destas perguntas.

## De onde vem a informação {#fonte}

O [post de Tim Jooste no X](https://x.com/TimothyJooste/status/2107532013687418943) de 6 de outubro de 2026, com um vídeo de 15 segundos, e o [post da conta oficial de Origins TCG](https://x.com/origins_tcg/status/2108281049721491549) de 8 de outubro de 2026, com a [resposta que anuncia a AMA](https://x.com/origins_tcg/status/2108281052212985975). Até 7 de outubro não havia nenhum post sobre o programa na página do jogo no Steam; vamos atualizar este artigo depois da AMA ou quando a Koin Games publicar as condições oficiais.`,
  },

  "crimson-cup-prizepool-qualifiers": {
    title: "Crimson Cup: premiação revelada, mais duas classificatórias e sete locais fora do torneio",
    metaTitle: "Crimson Cup de Origins TCG: premiação e classificatórias",
    description:
      "A Koin revela a premiação da Crimson Cup de Origins TCG: promo Dracula 1/1 e 1.500 dólares ao campeão, pacotes até o top 256 e mais duas classificatórias.",
    summary:
      "Em 5 de outubro a Koin Games publicou a divisão dos prêmios da Crimson Cup: o campeão leva uma carta promo Dracula 1/1, dois cases de caixas de boosters e 1.500 dólares em dinheiro, e todos no top 256 recebem pelo menos dois pacotes. O post também acrescenta duas classificatórias, AMER em 19 de outubro às 19:00 EST e EMEA em 22 de outubro às 19:00 CEST, tira do pool do torneio sete locais que dependem demais da sorte e anuncia torneios de treino semanais.",
    highlights: [
      { label: "A premiação", text: "carta promo Dracula 1/1, dois cases e 1.500 dólares ao campeão; pacotes até o top 256", anchor: "premios" },
      { label: "Mais duas classificatórias", text: "AMER em 19 de outubro às 19:00 EST e EMEA em 22 de outubro às 19:00 CEST, 32 classificados em cada", anchor: "classificatorias" },
      { label: "O que muda no calendário", text: "AMER no dia 21 às 21:00 EST com 32 classificados, 96 wild cards", anchor: "calendario" },
      { label: "Sete locais fora", text: "Junkyard, Cloning Lab, Reflecting Pool e mais quatro, já desativados nas partidas em sala", anchor: "locais" },
      { label: "Torneios de treino", text: "semanais, sem nada em jogo, o próximo nesta semana", anchor: "treino" },
    ],
    faq: [
      {
        q: "O que o campeão da Crimson Cup ganha?",
        a: "Uma carta promo Dracula 1/1, dois cases de caixas de boosters e 1.500 dólares em dinheiro, segundo a imagem das recompensas que a Koin Games publicou em 5 de outubro de 2026. O segundo lugar ganha uma carta promo Dracula 1/8, um case e 750 dólares; o terceiro e o quarto, uma carta promo 1/8, duas caixas de boosters e 350 dólares.",
      },
      {
        q: "Quando são agora as classificatórias da Crimson Cup?",
        a: "Cinco classificatórias de 512 vagas cada: AMER em 19 de outubro às 19:00 EST, EMEA em 20 de outubro às 19:00 CEST, AMER em 21 de outubro às 21:00 EST, APAC em 22 de outubro às 19:00 SGT e EMEA em 22 de outubro às 19:00 CEST. De cada uma passam 32 jogadores, mais 96 wild cards, para os playoffs de 24 de outubro.",
      },
      {
        q: "Quais locais estão fora da Crimson Cup?",
        a: "Sete: Junkyard, Cloning Lab, Reflecting Pool, Amplifying Amphitheatre, Giant's Beacon, The Colosseum e Nostradamus' Call, desativados porque dependem demais da sorte. As partidas em sala da demo já usam o pool do torneio.",
      },
    ],
    body: `## A premiação {#premios}

A premiação, nas palavras da equipe, "é dividida entre dinheiro, colecionáveis e cartas promo exclusivas". Todos que chegam ao top 256 têm direito ao primeiro lote de prêmios; as cartas promo começam no top 32. A imagem das recompensas anexada ao post traz a divisão:

| Colocação | Carta promo | Produto | Dinheiro |
|---|---|---|---|
| Campeão | Carta promo Dracula 1/1 | 2 cases de caixas de boosters | US$ 1.500 |
| 2º | Carta promo Dracula 1/8 | 1 case de caixas de boosters | US$ 750 |
| 3º e 4º | Carta promo Dracula 1/8 | 2 caixas de boosters | US$ 350 |
| Top 8 | Carta promo Dracula 1/8 | 1 caixa de boosters | US$ 125 |
| Top 16 | Carta Finalist Plus | 1 caixa de boosters | – |
| Top 32 | Carta Finalist | 10 pacotes | – |
| Top 64 | – | 8 pacotes | – |
| Top 128 | – | 4 pacotes | – |
| Top 256 | – | 2 pacotes | – |

A carta promo da imagem é um Dracula dourado com a inscrição "Tournament Winner", Myths & Legends #209, mostrado em um slab de gradação. A linha "prêmios no valor de 10.000 dólares" do anúncio de setembro continua na nova imagem do calendário. Os playoffs têm 256 vagas, então, pelos próprios números da Koin, quem passa por uma classificatória ou entra com uma wild card já leva para casa pelo menos dois pacotes.

## Mais duas classificatórias {#classificatorias}

"A pedido do público", a Koin acrescenta duas classificatórias durante o Steam Next Fest, uma para os fusos horários das Américas e uma para os da EMEA:

1. **AMER, segunda-feira, 19 de outubro, às 19:00 EST.**
2. **EMEA, quinta-feira, 22 de outubro, às 19:00 CEST**, que fecha as classificatórias.

Cada uma manda 32 jogadores para os playoffs, como as outras três. O pedido da equipe é o mesmo de setembro: inscreva-se só nos torneios em que você realmente pode estar presente e deixe as vagas para os outros jogadores. As inscrições são feitas no [Discord oficial](https://discord.gg/originstcg). O check-in funciona como antes: abre duas horas antes de cada classificatória e fecha cinco minutos antes do início, junto com a entrega dos decks ([as regras](/pt/news/crimson-cup-format-check-in#check-in)).

## O que muda no calendário {#calendario}

O post só fala das duas classificatórias novas, mas a imagem do calendário anexada a ele muda outros números também. As cinco classificatórias, com 512 vagas cada e 32 classificados em cada uma:

- AMER, 19 de outubro às 19:00 EST (nova);
- EMEA, 20 de outubro às 19:00 CEST;
- AMER, 21 de outubro às 21:00 EST: a imagem de setembro dizia 19:00 EST e 64 classificados, agora riscados;
- APAC, 22 de outubro às 19:00 SGT;
- EMEA, 22 de outubro às 19:00 CEST (nova).

As wild cards caem de 128 para 96: cinco vezes 32 mais 96 dá 256, o total dos playoffs. Playoffs e finais não mudam: playoffs em 24 de outubro às 10:00 EST (16:00 CEST, 22:00 SGT), quatro jogadores seguem para as finais de 25 de outubro às 10:00 EST. O torneio agora começa em 19 de outubro, o primeiro dia do Steam Next Fest, em vez do dia 20. Datas e horários, como sempre neste site, são os da imagem oficial, sem conversões nossas.

## Sete locais fora do torneio {#locais}

"Há alguns poucos locais em Origins que dependem muito da sorte", diz o post, então sete são desativados para o torneio: [Junkyard](/pt/locations#junkyard), [Cloning Lab](/pt/locations#cloning-lab), [Reflecting Pool](/pt/locations#reflecting-pool), [Amplifying Amphitheatre](/pt/locations#amplifying-amphitheatre), [Giant's Beacon](/pt/locations#giants-beacon), [The Colosseum](/pt/locations#the-colosseum) e [Nostradamus' Call](/pt/locations#nostradamus-call). O que cada um faz está na nossa página de [Locais](/pt/locations).

Este pool do torneio já está ativo na demo quando você joga partidas em sala (Create/Join Room Battle): é aí que dá para treinar com os locais da Crimson Cup. O pool foi introduzido pela [atualização do playtest de 1º de outubro](/pt/news/playtest-patch-notes-1001#pool-de-torneio), que ainda não dizia quais locais ficavam de fora.

## Torneios de treino {#treino}

Como a maioria das partidas da demo é contra bots, a Koin vai organizar torneios de treino semanais: nada em jogo, só um lugar para jogar contra pessoas de verdade e testar os seus decks. O próximo é nesta semana; o dia e o horário serão anunciados em breve, e a inscrição é no mesmo [Discord](https://discord.gg/originstcg). Se você quer organizar o seu com as regras da Crimson Cup, o [organizador de torneios](/pt/tournaments) do OriginsMeta tem check-in, listas ocultas e partidas melhor de três.

## O que isso significa para os jogadores {#o-que-significa}

- **Mais vagas e mais horários.** Cinco classificatórias em vez de três, duas em horário europeu e duas em horário americano: escolha a que você vai jogar de verdade.
- **Todos nos playoffs ganham alguma coisa.** Dois pacotes a partir do top 256, uma carta Finalist a partir do top 32, dinheiro a partir do top 8.
- **Monte os seus decks sem contar com os sete locais.** As cópias de Cloning Lab e Reflecting Pool não vão estar na Crimson Cup. O nosso [guia do Conquest](/pt/guides/origins-tcg-conquest) e o [Deck builder](/pt/deck-builder) ajudam com os três decks.

## O que ainda não sabemos {#o-que-nao-sabemos}

- O dia e o horário do torneio de treino desta semana.
- Se a linha Top 8 da imagem dos prêmios significa do 5º ao 8º lugar, um conjunto de prêmios para cada: é assim que a lemos.
- Por que a classificatória AMER de 21 de outubro está às 21:00 EST na imagem nova e às 19:00 EST na de setembro: o post não diz.
- Como são contadas as cartas únicas entre dois decks, uma questão ainda em aberto desde as [regras de 24 de setembro](/pt/news/crimson-cup-format-check-in#formato).

## De onde vem a informação {#fontes}

- O [post oficial no Steam](https://store.steampowered.com/news/app/4429430/view/1845383656394214) de 5 de outubro de 2026, "Prizepool announcement & key update to our biggest tournament ever", com as suas duas imagens: as recompensas e o calendário atualizado.
- O [anúncio de 9 de setembro](/pt/news/biggest-tournament-ever) e as [regras de 24 de setembro](/pt/news/crimson-cup-format-check-in), para os números que mudaram.`,
  },
};
