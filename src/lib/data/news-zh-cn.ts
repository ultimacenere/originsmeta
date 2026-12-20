import type { NewsCopy } from "./news-fr";

/**
 * Testi in cinese semplificato delle news (04/11/2026, ottava lingua del sito), una voce per slug con gli stessi campi
 * della versione inglese di news.ts. A differenza delle altre lingue qui possono mancare news: Pierluigi ha scelto
 * "prima il nucleo, news dopo", quindi si parte dalle news dal 20/10/2026 e una news assente resta fuori da /zh-cn
 * (`untranslated` in news.ts). Regole e glossario in docs/cinese.md.
 *
 * Tradotte dall'inglese il 04/11/2026: le otto news dal 20/10/2026 in poi, più le patch notes del 4/11
 * (balance-patch-1104-cyber-queen), la correzione Cyber Queen / Dr. Frank Leggendaria nelle due news del 2 e 4/11 e
 * l'intervista a CoachCrono del 4/11 (coachcrono-crimson-cup-interview). Ancore in pinyin senza toni; i link alle news
 * più vecchie, che in cinese non ci sono, vanno all'inglese (`/en/news/…`, ammesso da `linkProblem` in newsMeta.ts).
 * Nelle interviste a SouL e a CoachCrono le etichette ("**Davdas:**", "**SouL:**", "**CoachCrono:**")
 * tengono i due punti latini: `markSpeakers` di Markdown.tsx colora solo quelle.
 */
export const zhCnText: Record<string, NewsCopy> = {
  "christmas-clash-stefsot-wins": {
    title: "stefsot 凭 Legion of the Dead 和 Three Not So Little Pigs 全胜夺得 Origins TCG Christmas Clash 冠军",
    metaTitle: "stefsot 夺得 Origins TCG Christmas Clash 冠军",
    description:
      "stefsot 凭 Legion of the Dead 和 Three Not So Little Pigs 全胜赢得 Origins TCG Christmas Clash：决赛 2-0 击败 Hinvidia。本文介绍八强赛的全部比分、128 名玩家的卡组搭配、瑞士轮战绩和各名次的奖励。",
    summary:
      "stefsot 赢得了 Christmas Clash，这是 Koin Games 为 Origins TCG 举办的圣诞锦标赛，而且一场比赛都没有输：瑞士轮 7-0，随后先后以 2-0 击败 hawk、Axel，并在决赛中以 2-0 战胜 Hinvidia。stefsot 使用的是 Legion of the Dead 和 Three Not So Little Pigs，128 名玩家中有 82 人选择了这对组合，冠军奖励是 1/1 的 Spellbook 宣传卡。",
    highlights: [
      { label: "stefsot 夺冠", text: "十场比赛全胜，使用 Legion of the Dead 和 Three Not So Little Pigs", anchor: "duo-guan" },
      { label: "八强", text: "八人中有五人用同一对组合，Robin Hood 打进决赛", anchor: "ba-qiang" },
      { label: "卡组", text: "128 套阵容中有 107 套带 Legion of the Dead", anchor: "ka-zu" },
      { label: "七轮瑞士轮", text: "唯一的 7-0，八强包揽全部七个 6-1", anchor: "rui-shi-lun" },
      { label: "奖励", text: "冠军获得 1/1 的 Spellbook 和一整箱卡包", anchor: "jiang-li" },
    ],
    faq: [
      { q: "谁赢得了 Origins TCG 的 Christmas Clash？", a: "stefsot，使用 Legion of the Dead 和 Three Not So Little Pigs：瑞士轮 7-0，随后以 2-0 先后击败 hawk、Axel，并在决赛中战胜 Hinvidia。" },
      { q: "Christmas Clash 上使用最多的传奇卡牌是哪些？", a: "Legion of the Dead，128 名玩家中有 107 人使用；Three Not So Little Pigs 有 97 人使用；其中 82 人正好使用这对组合。其次是 Van Helsing，27 人。" },
      { q: "Christmas Clash 的冠军能得到什么？", a: "冠军版 1/1 Spellbook 宣传卡、最多一整箱的卡包、所有资格赛晋级者都有的卡背，以及前四名专属卡背，依据 Koin 在 12月14日公布的奖励说明。" },
    ],
    body: `stefsot 赢得了 Christmas Clash。这场 Origins TCG 锦标赛由 Koin Games 于 2026年12月17日至 20日在自己的 Tournament Hub 上举办，使用 0.9.1 补丁。从三场公开资格赛晋级的 128 名玩家进行 Conquest 赛制：每人两套卡组，三局两胜，要赢下一场比赛，必须用每套卡组各赢一局。stefsot 赢下了全部十场比赛，瑞士轮七场、八强三场，并在 12月20日周日的决赛中以 2-0 击败 Hinvidia。

## stefsot 一场未输夺冠 {#duo-guan}

stefsot 使用 [Legion of the Dead](/zh-cn/cards/legion-of-the-dead) 和 [Three Not So Little Pigs](/zh-cn/cards/three-not-so-little-pigs)，这是本次锦标赛最常见的组合。stefsot 的周末：

- **瑞士轮 7-0。** 128 人中唯一的全胜战绩，七场比赛只丢了四局：以 1 号种子进入八强。
- **四分之一决赛：** 2-0 击败 hawk。
- **半决赛：** 2-0 击败 Axel。
- **决赛：** 2-0 击败使用 Robin Hood 和 Legion of the Dead 的 Hinvidia。

两套卡表在卡组提交截止后就已在 Tournament Hub 上公开：

- **Legion of the Dead：** Bridge Troll、Count Orlok、Don Quixote、Forbidden Knowledge、Humpty、Li'l Billy Goat Gruff、Mary、Queen Guinevere、Rain of Arrows、Scarecrow、Searing Light 和 Sherlock。游戏代码 **OTCG26MPBCJ4AC4X6WDCN4K0J1E12H3HS0**。
- **Three Not So Little Pigs：** Boogeyman、Dark Omen、Gargoyle、Golden Egg、Grendel、Jabberwock、Obliterate、Poison Apple、Red Knight、Three Musketeers、Watson 和 Wicked Witch of the West。游戏代码 **OTCG2DG1H4391N6F7404GR2P2423649C9M**。

这些代码可以粘贴到游戏里，也可以粘贴到我们的[卡组构建器](/zh-cn/deck-builder)中。

## 八强 {#ba-qiang}

八强采用单败淘汰，按瑞士轮的积分榜排定种子，于周日北京时间 23:00（15:00 UTC）开始，在官方 Twitch 频道直播。

| 种子 | 选手 | 传奇卡牌 | 成绩 |
| --- | --- | --- | --- |
| 1 | stefsot | Legion of the Dead、Three Not So Little Pigs | 冠军 |
| 2 | Emi | Three Not So Little Pigs、Van Helsing | 四强 |
| 3 | ragnarosich | Van Helsing、Robin Hood | 八强 |
| 4 | Axel | Three Not So Little Pigs、Legion of the Dead | 四强 |
| 5 | BRILEV | Three Not So Little Pigs、Legion of the Dead | 八强 |
| 6 | Hinvidia | Robin Hood、Legion of the Dead | 亚军 |
| 7 | GG00 | Legion of the Dead、Three Not So Little Pigs | 八强 |
| 8 | hawk | Legion of the Dead、Three Not So Little Pigs | 八强 |

**四分之一决赛**

- stefsot（1）2-0 击败 hawk（8）
- Axel（4）2-0 击败 BRILEV（5）
- Emi（2）2-0 击败 GG00（7）
- Hinvidia（6）2-1 击败 ragnarosich（3）

**半决赛**

- stefsot 2-0 击败 Axel
- Hinvidia 2-1 击败 Emi

**决赛**

- stefsot 2-0 击败 Hinvidia

八人中有五人使用 Legion of the Dead 搭配 Three Not So Little Pigs。[Robin Hood](/zh-cn/cards/robin-hood) 在 128 名玩家中只有 6 人选择，却有两人进入八强，并随 Hinvidia 打进了决赛。

## 128 名玩家的卡组 {#ka-zu}

卡组提交截止后，所有阵容都在 Tournament Hub 上公开。每套卡组由一张传奇卡牌和 12 张基础卡牌（每张两份）组成，同一名玩家的两套卡组不能出现相同的角色。

| 传奇卡牌 | 玩家数 | 占比 | 八强人数 | 这些玩家的瑞士轮战绩 |
| --- | --- | --- | --- | --- |
| Legion of the Dead | 107 | 84% | 6 | 346-343（50.2%） |
| Three Not So Little Pigs | 97 | 76% | 6 | 316-308（50.6%） |
| Van Helsing | 27 | 21% | 2 | 90-85（51.4%） |
| Robin Hood | 6 | 5% | 2 | 26-14（65.0%） |
| Wicked Stepmother | 4 | 3% | 0 | 15-13 |
| Mulan | 4 | 3% | 0 | 7-15 |
| Dracula | 4 | 3% | 0 | 8-15 |
| King Arthur | 3 | 2% | 0 | 7-11 |
| Dorothy | 3 | 2% | 0 | 4-12 |
| Queen of Hearts | 1 | 1% | 0 | 1-4 |

最后一列把使用该传奇卡牌的所有玩家在瑞士轮中的比赛相加，因此每场比赛会同时计入一名玩家的两套卡组：它反映的是这些玩家的表现，而不是单独某一套卡组。Tournament Hub 公布每场比赛的比分，但不公布每一局是哪套卡组赢下的。

82 名玩家（占全场 64%）正好使用 Legion of the Dead 和 Three Not So Little Pigs。其次是 Legion of the Dead 搭配 [Van Helsing](/zh-cn/cards/van-helsing)（13 人）和 Three Not So Little Pigs 搭配 Van Helsing（10 人）。Merlin、Dr. Frank、Beowulf，以及 0.9.1 补丁新增的两张传奇卡牌 Cinderella 和 Phantom of the Opera，没有出现在任何卡组中。

基础卡牌方面，256 套卡组中有 124 套带 Li'l Billy Goat Gruff，Don Quixote 和 Obliterate 各 121 套，Forbidden Knowledge 115 套，Sherlock 113 套，Watson 110 套。

在 11月的 [Harvest Bowl](/zh-cn/news/harvest-bowl-baine1-wins) 上，每人只用一套卡组，128 名玩家中有 70 人使用 Three Not So Little Pigs，19 人使用 Legion of the Dead。在 0.9.1 补丁上，这两张卡也位居我们[数据分析](/zh-cn/analytics)的前列：截至 12月20日，在 OriginsMeta Tracker 记录的 3,093 局对局中，Legion of the Dead 在其 2,135 局中赢下 57.0%，Three Not So Little Pigs 在其 1,212 局中赢下 53.5%。

## 七轮瑞士轮 {#rui-shi-lun}

正赛于 12月19日周六北京时间 23:00（15:00 UTC）开始，共 128 名玩家：12月17日和 18日进行的资格赛 1 的前 44 名，以及资格赛 2 和 3 各自的前 42 名。七轮瑞士轮，输满四场即出局，每轮不设时间限制。

只有 stefsot 打出 7-0。七名玩家打出 6-1，七人全部进入八强，按排名规则排序：先比积分，再依次比较对手胜率、小局胜率和对手小局胜率。另有 21 名玩家打出 5-2，距离八强只差一场胜利。完整积分榜和全部阵容见 Tournament Hub 上的[赛事页面](https://compete.origins-tcg.com/tournaments/christmas-clash/standings)，我们的日历中也保留了[赛事卡片](/zh-cn/tournaments#christmas-clash)。

## 奖励 {#jiang-li}

Koin 于 12月14日在 Steam 上公布了奖励说明。与 Harvest Bowl 不同，本次锦标赛只有一张宣传卡 [Spellbook](/zh-cn/cards/spellbook)，分三种印章：前 32 名、八强和冠军。宣传卡不叠加，所以 stefsot 获得的是冠军版 1/1 Spellbook。此外：

- **卡包**：前 64 名起均有，冠军最多可得一整箱。卡包目前还未在游戏中开放。
- **专属卡背**：所有从资格赛晋级的玩家都有一款，前四名（stefsot、Hinvidia、Emi 和 Axel）另有一款。

## 我们还不知道的 {#hai-bu-zhi-dao}

- 奖励何时发放到账户，卡包何时可以开启。
- Koin 下一场锦标赛的日期。
- 每一局是哪套卡组赢的：Tournament Hub 只公布每场比赛的比分。

来源：Koin Games 的 Tournament Hub 上 Christmas Clash 的各个页面（概览、含八强对阵的积分榜、玩家和卡组），于决赛结束后的北京时间 2026年12月21日 03:30 读取；Koin 在 Steam 上 12月7日（赛制和日期）与 12月14日（奖励）的公告；Origins TCG 在 X 上预告决赛的官方帖子。`,
  },
  "patch-notes-1216-phantom-cinderella": {
    title: "Origins TCG 0.9.1 补丁说明：Phantom of the Opera 与 Cinderella 卡组、19 张卡牌改动、五个新地点",
    metaTitle: "Origins TCG 0.9.1 补丁说明：两套新卡组与 19 项改动",
    description:
      "Origins TCG 0.9.1 补丁说明：Phantom of the Opera 和 Cinderella 两副新卡组的全部卡牌与官方文本、19 张卡牌的费用与数值改动、五个新地点，以及角色失去的能力即使回到手牌、牌库或墓地也不再恢复的新规则，另附 Christmas Clash 赛事须知。",
    summary:
      "Koin Games 于 2026年12月16日发布了 Origins TCG 0.9.1 的补丁说明，补丁现已上线。两套新卡组分别由 Phantom of the Opera 和 Cinderella 领衔，击败两位新 Boss 即可解锁；另有 19 张卡牌改动和五个新地点。规则也有变化：卡牌失去的能力不会再恢复。Christmas Clash 从 12月17日起在这个补丁上进行。",
    body: `## 0.9.1 来了 {#yi-shang-xian}

Koin Games 在**北京时间 2026年12月17日 02:10**（UTC 时间 12月16日 18:10）于 Steam 发布了 [0.9.1 补丁说明](https://store.steampowered.com/news/app/4429430/view/1852363463725900)。服务器为安装更新而关闭，Koin 于**北京时间 12月17日 04:30**（UTC 时间 12月16日 20:30）宣布补丁已上线。

两套新卡组属于两位新 Boss：**Chaos** 和 **Bounce**。击败他们即可解锁对应的卡牌。Koin 说有 24 张新卡，而 12月12日在 Discord 公布的列表（见下文）共有 22 张。

## 失去的能力不再恢复 {#shi-qu-neng-li}

这是 Koin 特别提醒的规则变化，尤其是对参加 Christmas Clash 的玩家。**一张卡牌一旦失去所有能力，就永久失去**，即使它回到手牌、卡组或墓地。

- 补丁说明举了两个例子：Van Helsing's Tools 的 [Holy Water](/zh-cn/cards/holy-water)，以及地点 [Anti-Magic Vault](/zh-cn/locations#anti-magic-vault)。
- 把角色移回手牌不会再恢复它的能力文本：使用 Cinderella 卡组时请记住这一点。
- 新卡中的 [Prince Charming](/zh-cn/cards/prince-charming) 也会移除能力。

## Phantom of the Opera 卡组：10 张卡牌 {#phantom}

两套新卡组中的第一套围绕移动展开，既包括你的移动，也包括对手的移动。Phantom of the Opera 是一张[传奇卡牌](/zh-cn/guides/origins-tcg-legendaries)，它的传奇之力是：“对战开始：将 Phantom's Mask 加入你的手牌。”

| 卡牌 | 法力 | ⚔️/❤️ | 文本 |
| --- | --- | --- | --- |
| [Phantom of the Opera](/zh-cn/cards/phantom-of-the-opera) | 4 | 1/7 | 死触。我在承受伤害后存活时，向右移动一个格子。 |
| [Phantom's Mask](/zh-cn/cards/phantoms-mask) | 1 | 法术 | 将任意角色移动到一个随机格子上。 |
| [Gargoyle](/zh-cn/cards/gargoyle) | 2 | 1/4 | 移动。当另一个角色在此处进入战场时，对它造成 1 点伤害。 |
| [Balor](/zh-cn/cards/balor) | 4 | 3/6 | 当敌方角色移动时，对它造成等同于我 ⚔️ 的伤害。 |
| [Blue Knight](/zh-cn/cards/blue-knight) | 5 | 4/4 | 战斗前，如果你在此处处于劣势，我获得 +2⚔️/+2❤️。 |
| [Moriarty](/zh-cn/cards/moriarty) | 3 | 2/2 | 战斗前，如果本回合有任意卡牌移动过，我获得 +2⚔️/+2❤️。 |
| [Sherlock](/zh-cn/cards/sherlock) | 4 | 2/2 | 展示时：如果本回合有敌方角色在此处被打出，抽 2 张牌。当有卡牌进入你的手牌时，我获得 +1⚔️/+1❤️。 |
| [Watson](/zh-cn/cards/watson) | 3 | 3/3 | 战斗后，如果本回合没有敌方角色在此处被打出，抽一张牌。 |
| [Jabberwock](/zh-cn/cards/jabberwock) | 6 | 8/8 | 展示时：本回合打出的敌方角色移动到此处。 |
| [Bass Reeves](/zh-cn/cards/bass-reeves) | 4 | 4/4 | 你对手的法术费用增加 2 点。 |

## Cinderella 卡组：12 张卡牌 {#cinderella}

第二套卡组把角色移回手牌，并从中获益。Cinderella 同样是传奇卡牌：“对战开始：将一张 Glass Slipper 加入你的手牌。”

| 卡牌 | 法力 | ⚔️/❤️ | 文本 |
| --- | --- | --- | --- |
| [Cinderella](/zh-cn/cards/cinderella) | 3 | 2/2 | 展示时：将一只 Glass Slipper 加入你的手牌。本局中每有一个角色从场上返回手牌，我就获得 +1⚔️/+1❤️。 |
| [Glass Slipper](/zh-cn/cards/glass-slipper) | 1 | 法术 | 将一个友方角色及其正对面的敌方角色送回各自拥有者的手牌。 |
| [El Charro Negro](/zh-cn/cards/el-charro-negro) | 5 | 5/3 | 展示时：你永久获得 +2 法力。死亡时：你永久获得 -2 法力。 |
| [Li'l Billy Goat Gruff](/zh-cn/cards/lil-billy-goat-gruff) | 3 | 4/1 | 我不会受到拥有守护者的敌方角色的伤害。展示时：将 &#66;illy Goat Gruff [6⚔️/2❤️] 加入你的手牌。 |
| [Queen Guinevere](/zh-cn/cards/queen-guinevere) | 5 | 2/3 | 展示时：使你所有的屏障获得护盾。 |
| [Prince Charming](/zh-cn/cards/prince-charming) | 3 | 3/1 | 展示时：移除任意其他角色的能力。 |
| [Tigger](/zh-cn/cards/tigger) | 3 | 1/3 | 战斗后，我返回你的手牌，并使我的 ⚔️ 翻倍。 |
| [Little Miss Muffet](/zh-cn/cards/little-miss-muffet) | 2 | 1/4 | 当友方角色被送回你的手牌时，在它的格子上召唤一个 Itsy Bitsy Spider [1⚔️/1❤️]。 |
| [Barry](/zh-cn/cards/barry) | 3 | 2/3 | 当此处任意其他角色承受伤害后存活时，将它送回其拥有者的手牌。 |
| [Butch Cassidy](/zh-cn/cards/butch-cassidy) | 3 | 4/4 | 当你在此处打出友方角色时，将我送回你的手牌。 |
| [Buffalo Bill](/zh-cn/cards/buffalo-bill) | 5 | 4/5 | 狙击 1。当你打出友方角色时，我对该处的敌方屏障造成 1 点伤害。 |
| [Pied Piper](/zh-cn/cards/pied-piper) | 5 | 2/2 | 展示时：从对手的卡组中召唤一个随机角色到此处，但归你所有。 |

## 所有平衡改动 {#suo-you-gai-dong}

格式：法力 · 力量/生命。

| 卡牌 | 改动前 | 改动后 | 改了什么 |
| --- | --- | --- | --- |
| [Ali Baba](/zh-cn/cards/ali-baba) | 3 · 2/3 | 3 · 2/2 | 生命 -1 |
| [Bandersnatch](/zh-cn/cards/bandersnatch) | 8 · 7/7 | 7 · 7/7 | 费用减少 1 |
| [Don Quixote](/zh-cn/cards/don-quixote) | 2 · 2/3 | 2 · 3/3 | 力量 +1 |
| [Dorothy](/zh-cn/cards/dorothy) | 4 · 3/3 | 4 · 3/3 | 传奇之力：Twister Toss 费用减少 1 |
| [Dr. Frank](/zh-cn/cards/dr-frank) | 5 · 2/2 | 5 · 2/2 | 获得重生 |
| [Hare](/zh-cn/cards/hare) | 5 · 4/1 | 4 · 4/1 | 费用减少 1 |
| [Humpty](/zh-cn/cards/humpty) | 3 · 4/1 | 2 · 2/1 | 费用减少 1，力量 -2 |
| [Jack-in-the-Box](/zh-cn/cards/jack-in-the-box) | 2 · 2/1 | 3 · 3/1 | 费用增加 1，力量 +1 |
| [Lady of the Lake](/zh-cn/cards/lady-of-the-lake) | 2 · 2/2 | 2 · 2/3 | 生命 +1 |
| [Merlin](/zh-cn/cards/merlin) | 5 · 5/5 | 5 · 5/5 | 传奇之力：Merlin's Prophecy 费用减少 1 |
| [Morgan le Fay](/zh-cn/cards/morgan-le-fay) | 2 · 1/1 | 2 · 1/2 | 生命 +1 |
| [Obliterate](/zh-cn/cards/obliterate) | 10 · 10 点伤害 | 10 · 9 点伤害 | 伤害 -1 |
| [Paul Bunyan](/zh-cn/cards/paul-bunyan) | 7 · 10/10 | 8 · 10/10 | 费用增加 1 |
| [Phuong Hoang](/zh-cn/cards/phuong-hoang) | 4 · 2/3 | 3 · 2/2 | 费用减少 1，生命 -1 |
| [Queen of the Night](/zh-cn/cards/queen-of-the-night) | 3 · 2/3 | 3 · 3/3 | 力量 +1 |
| [Roo](/zh-cn/cards/roo) | 2 · 2/4 | 2 · 2/3 | 生命 -1 |
| [Sandman](/zh-cn/cards/sandman) | 2 · 1/2 | 2 · 1/3 | 生命 +1，法术费用最低为 1 法力 |
| [Shahrazad](/zh-cn/cards/shahrazad) | 2 · 1/4 | 2 · 1/5 | 生命 +1 |
| [Toto](/zh-cn/cards/toto) | 1 · 1/1 | 1 · 2/1 | 力量 +1 |

## 哪些卡牌变弱 {#xue-ruo}

- **Roo**：Koin 说它是 Origins 中使用最多的卡牌，挤占了其他 2 法力角色的空间。
- **Obliterate**：赢下的对局比 Koin 希望的要多。现在造成 9 点伤害，团队会先观察环境如何变化，再决定是否继续调整。
- **Paul Bunyan**：胜率和使用率都比 Koin 希望的略高，因此费用变为 8。
- **Ali Baba**：生命变为 2 后，会被 [Rain of Arrows](/zh-cn/cards/rain-of-arrows) 击杀。
- **Humpty**：费用降低，但力量减少 2。在 Koin 看来，它一张卡就兼顾了进攻、防守和卡牌优势。

## 哪些卡牌变强 {#zeng-qiang}

- **2 法力角色。** Don Quixote、Lady of the Lake、Shahrazad 和 Morgan le Fay 各增加一点属性，好与 Roo 竞争。关于 Morgan，Koin 承认从 1/3 降到 1/1 是矫枉过正。
- **Sandman** 恢复为 1/3，但它的减费不能再让法术低于 1 法力。
- **传奇卡牌。** Dorothy 和 Merlin 的传奇之力使用费用减少 1 法力；Dr. Frank 获得重生，因为他太脆弱，难以发挥作用。
- **法术与治疗。** Queen of the Night 变为 3/3，Koin 以此增强法术卡组，而不是撤回[对 Glinda 的改动](/zh-cn/news/balance-patch-1123-harvest-bowl)。Phuong Hoang 费用变为 3，让治疗卡组有办法应对 Obliterate。
- **Hare 和 Bandersnatch** 费用减少 1，**Toto** 力量 +1。
- **Jack-in-the-Box** 变为 3 法力 3/1：Koin 写道，这是对法力曲线的调整。针对玩家的担忧，Koin 补充说会密切关注这张卡的数据。

## 五个新地点 {#di-dian}

| 地点 | 效果 |
| --- | --- |
| [Royal Rose Garden](/zh-cn/locations#royal-rose-garden) | 在角色于此处被召唤后，它获得 +2⚔️/+2❤️。 |
| [Midnight Belltower](/zh-cn/locations#midnight-belltower) | 第 5 回合开始时，将此处所有角色送回各自拥有者的手牌。 |
| [Wolf's Doorstep](/zh-cn/locations#wolfs-doorstep) | 战斗后，若本回合你未在此处打出角色，对你在此处的屏障造成 1 点伤害。 |
| [Enchanted Forest](/zh-cn/locations#enchanted-forest) | 在角色于此处被打出后，它获得一个随机关键字（护盾、重生、践踏、死触、守护者、狙击、先攻、双重攻击或移动）。 |
| [Nottingham Battlements](/zh-cn/locations#nottingham-battlements) | 你在此处打出的第一个角色获得狙击 2。 |

它们已收录在[地点页面](/zh-cn/locations)中。

## Christmas Clash 将在这个补丁上进行 {#christmas-clash}

Christmas Clash 的第一场资格赛于**北京时间 12月18日（周五）01:00**（UTC 时间 12月17日 17:00，补丁计划上线的次日）开始。另外两场在北京时间 12月18日 09:00 和 19:00 举行，瑞士轮和八强赛在 12月19日和 20日。每位玩家携带两套没有任何重复卡牌的卡组，没有禁用环节，必须用两套卡组各赢一局。游戏中的所有卡牌都可以使用，包括新卡：Koin 早已在 Steam 上关于该赛事的帖子中说明。报名请前往 [compete.origins-tcg.com](https://compete.origins-tcg.com/)。

## 评级：五个类别，概率不变 {#grading}

评级卡牌的类别改为五个。Koin 写道，抽到它们的概率没有变化。

- **Error**: 1
- **Glitched**: 1.5–6.5
- **Clean**: 7–9.5
- **Perfect**: 10
- **Enhanced**: 黑标 10 分

揭开评级卡牌时，游戏现在还会显示以该评分抽到这张卡牌的概率。

## 其他改进 {#gai-jin}

- **商店。** 限时商品会显示“Gone forever in”倒计时；最后 24 小时内，用游戏内货币购买的商品会出现红色的“Last chance”提示。
- **Marketplace。** 价格以你的 Steam 钱包货币显示。
- **排位。** 可以查看上赛季的最终排行榜，Grandmaster 玩家能在 Home 看到自己的世界排名，还有一个按钮可直接跳到排行榜底部。
- **Prestige。** 将鼠标悬停在等级、Curio Chest 和 Prestige Point Card 上会显示说明，点数余额会出现在对局结束的奖励中。
- **收藏与对局。** 已拥有的卡牌排在前面，评级卡盒不再遮挡手牌和卡组列表中的卡牌；当效果将卡牌移回对手手牌时，对手的手牌会发光。
- **Honor Crests** 改为 3D，共有从 Common 到 Mythic 的五个稀有度等级。
- **性能。** 长时间游戏时占用的内存更少。

## OriginsMeta 上的变化 {#originsmeta}

- [卡牌数据库](/zh-cn/cards)、[卡组构筑器](/zh-cn/deck-builder)、[地点](/zh-cn/locations)和 [MetaShifting](/zh-cn/metashifting) 均已更新到 0.9.1。每张改动的卡牌都会显示改动前后的数值。
- 新卡和改动后的文本仍需在游戏中核对，在此之前卡牌页面会注明。

## 我们还不知道的 {#hai-bu-zhi-dao}

- 让总数达到 24 的另外两张卡牌是什么：补丁说明没有提到，等能在游戏中读到时我们会补上。
- Twister Toss 和 Merlin's Prophecy 的减费是只适用于传奇之力给的那一张（King Arthur 目前就是如此），还是也适用于卡组中的同名卡牌。
- 其余卡牌的具体日期：Koin 只说会在一月底前陆续推出。

来源：[Koin 在 Steam 上关于 0.9.1 的帖子](https://store.steampowered.com/news/app/4429430/view/1852363463725900)（UTC 时间 2026年12月16日 18:10）；Origins TCG 官方 Discord #game-announcements 频道中 Sylvermyst 发布的新卡列表（UTC 时间 12月12日 02:47）；赛事信息来自 [Steam 上关于 Christmas Clash 的帖子](https://store.steampowered.com/news/app/4429430/view/1851095567589368)。本文于 12月12日根据第一版说明发布；当天 Koin 更正卡牌列表后我们随即修正。

12月16日更新：补丁的版本号为 0.9.1，Koin 的最终说明已发布在 Steam 上。我们据此重写了本文，加入了五个新地点、永久失去的能力和评级类别。`,
    highlights: [
      { label: "12月16日发布", text: "两位新 Boss：Chaos 和 Bounce", anchor: "yi-shang-xian" },
      { label: "新规则", text: "卡牌失去的能力不再恢复", anchor: "shi-qu-neng-li" },
      { label: "Phantom of the Opera", text: "一张新传奇卡牌和九张围绕移动的卡牌", anchor: "phantom" },
      { label: "Cinderella", text: "一张传奇卡牌和十一张围绕角色返回手牌的卡牌", anchor: "cinderella" },
      { label: "19 张卡牌改动", text: "改动前后的完整表格", anchor: "suo-you-gai-dong" },
      { label: "五个地点", text: "Royal Rose Garden、Midnight Belltower 等", anchor: "di-dian" },
      { label: "评级", text: "五个类别，概率与之前相同", anchor: "grading" },
      { label: "Christmas Clash", text: "12月17日起在此补丁上进行，可使用新卡", anchor: "christmas-clash" },
    ],
    faq: [
      { q: "Origins TCG 0.9.1 补丁有哪些新内容？", a: "由 Phantom of the Opera 和 Cinderella 领衔的两套新卡组、19 项平衡改动、五个新地点、五个评级类别，以及一条新规则：卡牌失去的能力不再恢复。Koin Games 于 2026年12月16日发布了补丁说明。" },
      { q: "如何获得 Phantom of the Opera 和 Cinderella 的卡牌？", a: "击败两位新 Boss，Chaos 和 Bounce，每位都会解锁自己的卡组。Koin Games 列出了 22 张卡牌；Steam 帖子则说有 24 张。" },
      { q: "0.9.1 削弱了哪些 Origins TCG 卡牌？", a: "Roo 从 2/4 变为 2/3，Obliterate 的伤害从 10 点降为 9 点，Paul Bunyan 从 7 法力变为 8 法力，Ali Baba 从 2/3 变为 2/2。Humpty 减少 2 点力量，但费用从 3 法力降为 2 法力。" },
      { q: "被 Holy Water 或 Anti-Magic Vault 移除的能力会恢复吗？", a: "不会。从 0.9.1 起，失去所有能力的卡牌会永久失去它们，即使回到手牌、卡组或墓地。" },
      { q: "Christmas Clash 可以使用新卡吗？", a: "可以。Koin Games 允许使用游戏中的所有卡牌，包括 0.9.1 新增的卡牌。资格赛在 2026年12月17日和 18日（UTC 时间）举行。" },
    ],
  },
  "originsmeta-tracker-2-0": {
    title: "OriginsMeta Tracker 2.0 随 Origins TCG 0.9 推出：对局中的每一张牌，实时呈现，也能上 Twitch",
    metaTitle: "OriginsMeta Tracker 2.0：适配 Origins TCG 0.9",
    description:
      "OriginsMeta Tracker 2.0 随 Origins TCG 0.9 推出：记录双方打出的每一张牌，墓地精确无误，法力和屏障的生命实时显示，还为主播带来了新功能。下面介绍它能为玩家和主播做些什么、已安装的用户如何自动更新，以及新用户如何免费获取。",
    summary:
      "OriginsMeta Tracker 2.0 是我们为 Origins TCG 打造的免费 Windows 应用，与游戏的 0.9 版本同时推出。它会自动记录每一局对局，包括你和对手打出的每一张牌（法术也不例外），准确记录双方墓地，并实时显示回合、法力和屏障的生命：在游戏画面上方、在 OBS 里，也在 Twitch 扩展里。如果你已经装了它，它会自动更新。",
    highlights: [
      { label: "每一局，逐张记录", text: "你和对手打出的所有牌，法术也包括在内", anchor: "mei-yi-ju" },
      { label: "实时 Deck tracker", text: "剩余、抽到和打出的牌，精确的墓地，法力和屏障", anchor: "shi-shi-ka-zu" },
      { label: "为主播准备", text: "游戏风格的面板，可用于 OBS 和 Twitch 扩展", anchor: "zhu-bo" },
      { label: "更轻快", text: "搭配 Origins TCG 0.9，对电脑的负担更小", anchor: "geng-qing" },
      { label: "如何获取", text: "已安装的会自动更新；新用户可免费下载", anchor: "ru-he-huo-qu" },
    ],
    body: `## 简而言之 {#jian-er-yan-zhi}

OriginsMeta Tracker 2.0 与 Origins TCG 的 0.9 版本同时推出。这是我们的 Windows 应用自向所有人开放以来最大的一次更新：对局记录更精确，Deck tracker 会跟踪每一张牌，面板换上了游戏的风格，还为直播的玩家带来了新功能。只要有 OriginsMeta 账号就能免费使用；如果你已经装了 Tracker，它会自动更新。它能做的一切都在 [OriginsMeta Tracker 2.0 页面](/zh-cn/tracker-2)上。

## 每一局，逐张记录 {#mei-yi-ju}

每局对局结束时，Tracker 会自动把它记录下来：胜负、卡组、是否为排位赛、对手的传奇卡牌，以及每个回合你和对手打出的牌。搭配 0.9，它比以前更精确：每一张牌，包括法术，以及是谁打出的。

- **调度**：你换掉的牌会离开手牌，卡组里剩余牌的数量始终准确。
- **胜率**：你的对局也会进入 [Analytics](/zh-cn/analytics) 的匿名胜率统计，包括传奇卡牌、卡组和卡牌，只有总数，绝不显示是谁打的。

## 什么都不漏的实时 Deck tracker {#shi-shi-ka-zu}

对局中，游戏画面上方的面板会实时跟踪：

- 你卡组里剩下的牌、抽到的牌和打出的牌；
- 对手已经展示的牌；
- 双方墓地，准确无误，包括重新回到场上的牌；
- 回合、法力和屏障的生命；
- 地点，以及它们的名称和文字。

## 为主播准备 {#zhu-bo}

面板现在采用游戏的风格：详情卡牌的样子和你在 Origins TCG 里看到的一样，使用游戏的字体和配色。同样的面板也可以用在 OBS 和 Twitch 扩展里。

装上扩展后，观众把鼠标移到场上的卡牌上就能阅读，还可以打开你的卡组，查看对手已经展示的牌，地点也包括在内。如果你不想让观众看到你的手牌，在应用里打开 **Hide my hand from viewers**（对观众隐藏我的手牌）。想一步一步设置 Tracker 和扩展，请看 [你的 Twitch 直播布局](/zh-cn/twitch)。

## 对电脑更轻快 {#geng-qing}

搭配 Origins TCG 0.9，Tracker 对电脑的负担更小。即使你的游戏还没有更新，Tracker 也照样能用。

## 如何获取 {#ru-he-huo-qu}

如果你已经装了 OriginsMeta Tracker，它会自动更新到 2.0：它提示时，请在更新期间关闭游戏。如果你还没有装，请用你的 OriginsMeta 账号在 [Tracker 页面](/zh-cn/tracker)下载：完全免费，支持 Windows 10 和 11（64 位）。[安装指南](/zh-cn/tracker#an-zhuang)会一步一步带你完成。

## 它不会做的事 {#bu-hui-zuo-de-shi}

- 不记录友谊赛，也不记录与机器人的对局：练习、首领战和教程都不算在内。
- 绝不显示玩家名字或对手的段位，也绝不说明对手是不是机器人。
- 绝不修改游戏。

非官方粉丝网站，与 Koin Games 无关联。`,
    faq: [
      { q: "需要重新下载 OriginsMeta Tracker 2.0 吗？", a: "不需要：如果你已经装了 OriginsMeta Tracker，它会自动更新到 2.0；应用提示时请关闭游戏。新用户可以用免费的 OriginsMeta 账号在 Tracker 页面下载。" },
      { q: "游戏更新到 0.9 之前，OriginsMeta Tracker 2.0 能用吗？", a: "能：即使 Origins TCG 还没有更新，它也能用。搭配游戏的 0.9 版本，它会记录对局中的每一张牌，包括法术，以及是谁打出的。" },
      { q: "用 OriginsMeta 的 Twitch 扩展，观众能看到我的手牌吗？", a: "只有你愿意时才能：在应用里打开 Hide my hand from viewers，观众就看不到你手里的牌。" },
    ],
  },
  "patch-notes-0-9": {
    title: "Origins TCG 0.9 补丁说明：12 张新卡牌、20 个新地点，Lancelot 和 Reflection 改动",
    metaTitle: "Origins TCG 0.9 补丁说明：12 张新卡牌和 20 个新地点",
    description:
      "Origins TCG 0.9 补丁说明，2026年12月8日公布：新增 12 张卡牌和 20 个地点，Lancelot、Reflection 和七个地点改动，加入对战记录 Battle Log、Collector Pass、Prestige 和游戏内 Marketplace，下一次平衡更新定于 12月16日。",
    summary:
      "2026年12月8日，Koin Games 公布了 Origins TCG 0.9 更新的补丁说明，并称这是迄今最大的一次更新。更新新增 12 张卡牌和 20 个地点，改动了 Lancelot、Reflection 和七个现有地点，并带来 Battle Log、Collector Pass 和游戏内的 Marketplace。下一次平衡更新计划于 12月16日上线，赶在 Christmas Clash 之前。",
    body: `**12月9日更新：**0.9 已经上线。本文现在列出了 12 张新卡牌的名称和文本，均读取自游戏。

## 何时上线 {#he-shi-shang-xian}

Koin Games 于 **2026年12月8日 UTC 时间 18:07**（北京时间 12月9日 02:07）在 Steam 上公布了 Origins TCG 0.9 更新的补丁说明。更新部署期间服务器停机：Koin 在帖子中预计约 4–5 小时后恢复，也就是大约 UTC 时间 22:00 到 23:00 之间（北京时间 12月9日 06:00 到 07:00）。更新于 UTC 时间 22:50（北京时间 12月9日 06:50）在 Steam 上推出。

这就是 Tim Jooste 在 [State of Origins](/zh-cn/news/state-of-origins-november-2026#0-9-geng-xin) 中定在 12月8日的那次更新。

## 12 张新卡牌和 20 个新地点 {#xin-nei-rong}

游戏新增**十二张卡牌**和**二十个地点**。补丁说明没有列出它们的名称和文本：卡牌的内容是我们在游戏中读取的，新地点可在[地点页面](/zh-cn/locations)查看。

| 卡牌 | 法力 | ⚔️/❤️ | 文本 |
| --- | --- | --- | --- |
| [Beowulf](/zh-cn/cards/beowulf) | 4 | 2/5 | 我在承受伤害后存活时，我获得 +2⚔️，并对此处对手的屏障造成 2 点伤害。 |
| [Dragon's Breath](/zh-cn/cards/dragons-breath) | 1 | 法术 | 对一个友方角色造成 1 点伤害。它对正对面的敌方角色造成等同于其 ⚔️ 的伤害。 |
| [Eeyore's Tail](/zh-cn/cards/eeyores-tail) | 1 | 法术 | 对一个角色造成 1 点伤害。如果这没有击杀它，将这张牌返回你的手牌。 |
| [Burning Oil](/zh-cn/cards/burning-oil) | 2 | 法术 | 对所有角色造成 1 点伤害。 |
| [Magic Lamp](/zh-cn/cards/magic-lamp) | 2 | 0/3 | 当我受到伤害时，将一个随机法术加入你的手牌。 |
| [Slime](/zh-cn/cards/slime) | 3 | 2/2 | 我在承受伤害后存活时，在一个随机格子上召唤一个 Slime [2⚔️/2❤️]。 |
| [Baba Yaga](/zh-cn/cards/baba-yaga) | 4 | 3/3 | 展示时：对任意其他角色造成 1 点伤害，并使它获得 +3⚔️。 |
| [Count Orlok](/zh-cn/cards/count-orlok) | 4 | 3/7 | 死触。死亡时与重生能力不会触发。 |
| [Bell Witch](/zh-cn/cards/bell-witch) | 5 | 1/4 | 使你在此处的所有伤害翻倍。 |
| [Eeyore](/zh-cn/cards/eeyore) | 5 | 3/5 | 践踏。当我受到伤害时，我获得 +3⚔️。 |
| [Grendel](/zh-cn/cards/grendel) | 5 | 5/5 | 我攻击时，对此处所有其他角色和屏障造成 1 点伤害。 |
| [Sinbad](/zh-cn/cards/sinbad) | 5 | 3/5 | 当我受到伤害时，你在下个回合获得 +1 法力。 |

[Beowulf](/zh-cn/cards/beowulf) 是游戏中的第十三张[传说卡牌](/zh-cn/guides/origins-tcg-legendaries)。作为卡组的传说卡牌时，它拥有这项能力：“对战开始：将一张Dragon's Breath加入你的手牌。”

## Lancelot 和 Reflection 的改动 {#ka-pai}

- **Lancelot** 现在会强化每个在他所在地点进场的善良友方角色，包括被召唤的角色。加成仍是 +2/+2。之前只计算你在此处打出的善良角色。
- **Reflection** 现在会重复本回合剩余时间内触发的每个友方展示时能力。之前它重复的是已展示友方角色的能力，所以要在它们之后打出。现在要**先**打出它，就像 Merlin's Prophecy 一样。

## 有改动的地点 {#di-dian}

| 地点 | 改动前 | 0.9 |
| --- | --- | --- |
| Giant's Beacon | 抽到的牌费用变为 1 | 抽到的牌费用变为 5 |
| Gold Spinning Wheel | 所有牌费用减少 1 | 只有法术费用减少 1 |
| The Gallows | 你的角色进场时，消灭其对面的敌人 | 改为消灭此处一个随机敌人 |
| The Hill | 战斗后，消灭力量最低的角色 | 战斗后，消灭除力量最高者（含并列）以外的所有角色 |
| Wonderland | 反转战斗顺序 | 使此处的角色获得 Movable |
| Tectonic Decay | | 更名为 London Bridge |
| Training Dojo | | 移出排位和锦标赛的地点池 |

**Movable** 是 Move 的新关键词，Koin 将在下次更新中更全面地使用它。补丁说明还提到修复了与 Defender、Move、Rebirth、Silence 以及若干卡牌和地点有关的互动：某些特殊情况的表现可能有变化，请重新检查你的连招。

## 下一次平衡更新：12月16日 {#ping-heng}

Koin 通常不会把平衡改动和大型功能更新放在一起，所以下一批改动会单独上线，就在 12月17日至 20日的锦标赛 Christmas Clash 之前。0.9 补丁说明给出的日期是 12月15日。**12月12日更新**：Koin 现计划于 **12月16日**上线，并已公布全部改动和两套新卡组：[查看所有改动](/zh-cn/news/patch-notes-1216-phantom-cinderella)。关于当前环境，Koin 写道，在 [Harvest Bowl](/zh-cn/news/harvest-bowl-baine1-wins) 上，每一张可用卡牌都至少出现在一套卡组中。

## Battle Log {#battle-log}

Battle Log 会显示对局中发生了什么。点击屏幕左侧的按钮或按 **L** 键即可打开，共有四个标签页：Log（事件记录）、Played（已打出的牌）、Destroyed（被消灭的牌）和 Graveyard（墓地）。

## 排位赛季和 VP {#pai-wei}

- 每个赛季都有自己的排行榜和限定奖励。赛季结束后，Home 界面会显示你的最终名次和下赛季的起点。
- Arcane 以下的段位有了新的名称和颜色，Ranked Track 还会奖励头像框（Avatar Frames）。
- **VP 和匹配。** 有玩家觉得 Grandmaster 冲分令人沮丧，Koin 表示认同。0.9 做了一些小调整，应该能改善较低段位的体验；针对 Grandmaster 的更大修正计划在下次更新推出。

## Collector Pass、Prestige 和 Marketplace {#shou-cang}

Koin 重申，这些内容全是外观：所有竞技卡牌仍然可以通过游玩免费获得。

- **Lifetime Collector Pass。** 一次性购买，无需续费；Kickstarter 支持者的档位已经包含它。
- **Curio Chest。** 拥有通行证后，只要游玩并升级，每周就能获得一个。里面是限定收藏品，可能包括卡牌和外观；升到下一级所需的 XP 进度会逐周保留。
- **Prestige 和 Honor Crest。** 排位对局和 Boss Battle 会给予 Prestige XP，每周还有一份奖励，在用完之前使排位获得的 XP 翻倍。完成整条进度可获得 Honor Crest，它共有六个等级，对战时显示在你的名字旁边。每个资料片开始时进度重置；通行证和徽章会保留。
- **Prestige Point Card。** 单独出售，最多可同时激活五张，并且会一起累积。点数在 Prestige Shop 中使用，那里还有 48 张限时提供的 Prestige 卡牌。
- **Collection。** 集中展示你所有卡牌、外观和物品的新页面：可以查看拥有的数量、装备喜爱的物品，还有搜索栏和专门的卡背分区。
- **Marketplace。** 你可以在游戏内通过 Steam 社区市场购买、出售和交易收藏品。
- **胶囊和评级。** 主题胶囊会随机给出限定系列中的一件物品。来自 Curio Chest 和 Prestige Shop 的卡牌会在揭示时评级，而且 10 分之上新增了 **Enhanced 10**。Prestige 卡牌的 trade-up（合成升级）系统计划在未来的更新中推出：Koin 建议留着重复的卡。
- **新外观。** 可在 Prestige Shop 预览的 3D Commander、新的 Commander 皮肤和戴圣诞帽的 Robin Hood、Santa Hood 和 Cyber Queen 头像、动态和传奇贴纸表情、更多玩家称号，以及新卡背，其中包括 2026 年冬季的 Grandmaster 奖励。

背景介绍见 [Koin 的收藏指南](/zh-cn/news/origins-tcg-collecting-guide-season-2)。

## 战斗、卡组构筑器和 Practice Mode {#gai-jin}

- **战斗更快。** 角色按地点依次进攻，形成一波连续的攻势，各阶段也更短。展示阶段 Koin 仍在改进。Undo All 现在位于 Ready 旁边，Ctrl+Z 也可以使用，计时器从剩余 15 秒开始提醒。
- **卡组构筑器。** 支持拖放卡牌、传奇卡牌筛选、每行最多显示六张卡、调整卡组顺序和标记喜爱的卡牌，快速选择卡组时还新增了 Edit Deck 按钮。**卡组代码**现在约 30 个字符，旧代码仍然有效。
- **Practice Mode。** 你可以选择 Big Bob 使用的卡组，包括你自己的卡组，也可以选择难度：Easy 或 Hard。AI 的决策也更好、思考更快，离线对局中尤其明显。
- **音效和修复。** 自适应音乐（曲目仍是临时版本）、更好的战斗音效，以及 Commander、卡牌和地点的新特效。Koin 还修复了匹配和重新连接的问题、库存物品缺失以及 Steam 同步问题。

## OriginsMeta 上的变化 {#originsmeta}

这 12 张卡牌已收录在[卡牌数据库](/zh-cn/cards)和[卡组构筑器](/zh-cn/deck-builder)中，不再属于 [Theory craft](/zh-cn/theory-craft)：使用它们且不含其他游戏外卡牌的 theory craft 卡组，现在归入[单个卡组](/zh-cn/decks)。本站已有的[地点](/zh-cn/locations)已换成新效果。

## 我们还不知道的 {#hai-bu-zhi-dao}

- 新地点到底有多少个：Steam 帖子的配图写的是 22 个，补丁说明写的是二十个。
- Grandmaster 的修正具体是什么，以及下次更新何时推出。

来源：Steam 上的帖子“Our biggest update ever is here!”（2026年12月8日，UTC 时间 18:07）；锦标赛日期来自 Koin 在 Steam 上关于 Christmas Clash 的帖子。12 张卡牌的名称、数值和文本：游戏 0.9 版本，读取于 2026年12月8日。`,
    highlights: [
      { label: "新内容", text: "12 张卡牌和 20 个地点", anchor: "xin-nei-rong" },
      { label: "Lancelot 和 Reflection", text: "被召唤的友方角色也算，Reflection 现在要先打出", anchor: "ka-pai" },
      { label: "七个地点", text: "The Hill、The Gallows、Wonderland 等；Training Dojo 移出排位", anchor: "di-dian" },
      { label: "下一次平衡更新", text: "12月16日，赶在 Christmas Clash 之前", anchor: "ping-heng" },
      { label: "Battle Log", text: "对局中按 L 键打开", anchor: "battle-log" },
      { label: "收藏", text: "Collector Pass、Curio Chest、Prestige 和 Marketplace", anchor: "shou-cang" },
      { label: "战斗和构筑更快", text: "卡组代码更短，旧代码仍然有效", anchor: "gai-jin" },
    ],
    faq: [
      {
        q: "Origins TCG 0.9 更新有什么新内容？",
        a: "12 张新卡牌、20 个新地点、Battle Log、拥有独立排行榜的排位赛季、附带每周 Curio Chest 的 Lifetime Collector Pass、Prestige 系统和游戏内的 Marketplace。Lancelot、Reflection 和七个现有地点也有改动。",
      },
      {
        q: "0.9 更新后 Reflection 怎么用？",
        a: "它会重复本回合剩余时间内触发的每个友方展示时能力。所以要在想重复的卡牌之前打出它，就像 Merlin's Prophecy 一样，而不再是之后。",
      },
      {
        q: "Origins TCG 下一次平衡更新是什么时候？",
        a: "Koin Games 计划于 2026年12月16日上线，即 12月17日至 20日的锦标赛 Christmas Clash 开赛前一天。0.9 补丁说明原定为 15日。改动内容已经公布。",
      },
      {
        q: "Origins TCG 的旧卡组代码在 0.9 中还能用吗？",
        a: "能。新的卡组代码约 30 个字符，Koin 写道旧代码仍然有效。",
      },
    ],
  },
  "harvest-bowl-baine1-wins": {
    title: "Baine1 凭 Legion of the Dead 从 8 号种子一路夺得 Origins TCG Harvest Bowl 冠军",
    metaTitle: "Baine1 夺得 Origins TCG Harvest Bowl 冠军",
    description:
      "Baine1 凭 Legion of the Dead 赢得 Origins TCG Harvest Bowl：从 8 号种子起步，在决赛中以 2-1 击败 donbaguar。本文介绍八强赛的全部比分、七轮瑞士轮、各名次的奖励，以及 Koin 的下一场锦标赛。",
    summary:
      "Baine1 凭 Legion of the Dead 赢得了 Harvest Bowl，这是 Koin Games 在 Origins TCG 抢先体验阶段举办的第一场锦标赛。七轮瑞士轮结束时，Baine1 是 8 号种子，随后先后击败唯一一位 7-0 全胜的 klasu 和 ShinyQB，并在决赛中以 2-1 战胜 donbaguar。冠军可获得 1/1 的 Three Not So Little Pigs 奖杯卡、另外三张锦标赛宣传卡和 Harvest Bowl 卡背；Koin 的下一场锦标赛定于 12月19日和 20日。",
    highlights: [
      { label: "Baine1 夺冠", text: "凭 Legion of the Dead，从 8 号种子起步", anchor: "duo-guan" },
      { label: "四分之一决赛场场爆冷", text: "四场都是低种子获胜，klasu 在瑞士轮 7-0 后出局", anchor: "ba-qiang" },
      { label: "卡组", text: "128 名玩家中有 70 人使用 Three Not So Little Pigs，另附 Baine1 的完整卡表", anchor: "ka-zu" },
      { label: "七轮瑞士轮", text: "八强由唯一的 7-0 和全部七个 6-1 战绩组成", anchor: "rui-shi-lun" },
      { label: "奖励", text: "Baine1 获得四张宣传卡和卡背，前 128 名需填写 Koin 的表单", anchor: "jiang-li" },
      { label: "下一场锦标赛", text: "12月19日和 20日，详情待公布", anchor: "xia-yi-chang" },
    ],
    body: `Baine1 赢得了 Harvest Bowl，Koin Games 称之为自己在 Origins TCG 抢先体验阶段的第一场锦标赛，比赛于 2026年11月28日和 29日在 OriginsMeta 的锦标赛平台上进行。在周日的决赛日，Baine1 以 8 号种子的身份打完七轮瑞士轮，随后在八强淘汰赛中连胜三场三局两胜的比赛。与 donbaguar 的决赛以 2-1 结束，时间是北京时间 11月30日 08:30 刚过（00:30 UTC 后不久），几分钟后 Koin 在 X 上公布了结果。

## Baine1 凭 Legion of the Dead 夺冠 {#duo-guan}

Baine1 使用的是 [Legion of the Dead](/zh-cn/cards/legion-of-the-dead)，这张 7 法力的传奇法术会用 2/2 的 Zombie 填满你的场地，Koin 随结果发布的宣传图也显示了这一点。包括备牌在内的完整卡表见下文的卡组部分。

Baine1 这一天的战绩：

- **瑞士轮，6-1。** 先赢两场，第 3 轮以 0-2 负于 stefsot，之后连赢四场。按同分排名规则，这一成绩是 8 号种子，也是 6-1 战绩中排名最后的一个。
- **四分之一决赛：** 2-0 击败在瑞士轮中七轮全胜的头号种子 klasu。
- **半决赛：** 2-1 击败 ShinyQB。
- **决赛：** 2-1 击败 donbaguar。

## 八强 {#ba-qiang}

八强采用单败淘汰，按瑞士轮的积分榜排定种子。四场四分之一决赛全部由种子排位较低的一方获胜，七场比赛中有四场打满了三局。

**四分之一决赛**

- Baine1（8）2-0 击败 klasu（1）
- ShinyQB（5）2-0 击败 AlexSexy（4）
- ragnarosich（7）2-1 击败 joshpaulwalsh（2）
- donbaguar（6）2-0 击败 simotea3（3）

**半决赛**

- Baine1 2-1 击败 ShinyQB
- donbaguar 2-1 击败 ragnarosich

**决赛**

- Baine1 2-1 击败 donbaguar

积分榜、每一轮的配对和对阵表都在[决赛日的锦标赛页面](/zh-cn/tournaments/harvest-bowl-finals)上。

## 决赛日的卡组 {#ka-zu}

锦标赛关闭后，决赛日全部 128 名玩家的卡表都已在[锦标赛页面](/zh-cn/tournaments/harvest-bowl-finals)上公开。本次比赛使用一套主卡组：一张传奇卡牌加 12 张基础卡，每张两份，另有最多 3 张备牌。

**Baine1 的卡组**：[Legion of the Dead](/zh-cn/cards/legion-of-the-dead)，搭配 [Bagheera](/zh-cn/cards/bagheera)、[Roo](/zh-cn/cards/roo)、[Rumple](/zh-cn/cards/rumple)、[Ali Baba](/zh-cn/cards/ali-baba)、[Humpty](/zh-cn/cards/humpty)、[Spellbook](/zh-cn/cards/spellbook)、[Searing Light](/zh-cn/cards/searing-light)、[Boitata](/zh-cn/cards/boitata)、[Bridge Troll](/zh-cn/cards/bridge-troll)、[Paul Bunyan](/zh-cn/cards/paul-bunyan)、[Forbidden Knowledge](/zh-cn/cards/forbidden-knowledge) 和 [Obliterate](/zh-cn/cards/obliterate)。备牌：[Jack](/zh-cn/cards/jack)、[First Aid](/zh-cn/cards/first-aid) 和 [Franken Bride](/zh-cn/cards/franken-bride)。你可以[在卡组构筑器中打开这套卡组](/zh-cn/deck-builder#OM1.eyJuIjoiQmFpbmUxIC0gSGFydmVzdCBCb3dsIiwibCI6ImxlZ2lvbi1vZi10aGUtZGVhZCIsImMiOlsicnVtcGxlIiwic2VhcmluZy1saWdodCIsImh1bXB0eSIsInJvbyIsImFsaS1iYWJhIiwiYnJpZGdlLXRyb2xsIiwic3BlbGxib29rIiwiYm9pdGF0YSIsIm9ibGl0ZXJhdGUiLCJwYXVsLWJ1bnlhbiIsImZvcmJpZGRlbi1rbm93bGVkZ2UiLCJiYWdoZWVyYSJdLCJ4IjpbXX0)，并在那里复制游戏代码。

八强的传奇卡牌：

| 种子 | 选手 | 传奇卡牌 | 成绩 |
| --- | --- | --- | --- |
| 1 | klasu | Van Helsing | 八强 |
| 2 | joshpaulwalsh | Three Not So Little Pigs | 八强 |
| 3 | simotea3 | Three Not So Little Pigs | 八强 |
| 4 | AlexSexy | Three Not So Little Pigs | 八强 |
| 5 | ShinyQB | Van Helsing | 四强 |
| 6 | donbaguar | Three Not So Little Pigs | 亚军 |
| 7 | ragnarosich | Dracula | 四强 |
| 8 | Baine1 | Legion of the Dead | 冠军 |

在 128 名玩家中，有 70 人使用 [Three Not So Little Pigs](/zh-cn/cards/three-not-so-little-pigs)，占 55%。其后是 [Van Helsing](/zh-cn/cards/van-helsing)（20 人）、Legion of the Dead（19 人）、[King Arthur](/zh-cn/cards/king-arthur)（7 人）和 [Dracula](/zh-cn/cards/dracula)（5 人）；Robin Hood 和 Mulan 各 2 人，Queen of Hearts、Merlin 和 Dr. Frank 各 1 人。在 19 套 Legion of the Dead 卡组中，瑞士轮后排名最高的是 Baine1 的卡组，位列第 8；其后两套分别排在第 10 和第 11。

基础卡中，Roo 出现在 128 套卡组中的 102 套里，Boitata 在 97 套里，Bridge Troll 和 Obliterate 各在 76 套里。八强的八套卡组中，Boitata 和 Bridge Troll 各出现在其中七套里。

## 七轮瑞士轮 {#rui-shi-lun}

决赛日于北京时间 11月29日 23:00（15:00 UTC）开始，共有 128 名玩家：周六两场资格赛各自的前 64 名，使用的是为各自资格赛提交的卡组。第 1 轮由从胜者组晋级的玩家对阵从败者组晋级的玩家。所有比赛均为三局两胜：第一局使用主卡组，之后最多可以换入 3 张备牌。

klasu 是唯一一位打出 7-0 战绩的玩家，在最后一轮击败了 2 号种子 joshpaulwalsh。七名玩家打出 6-1，七人全部进入八强，按本次锦标赛规定的排名规则排序：先比积分，再依次比较对手胜率、小局胜率和对手小局胜率。另有 21 名玩家打出 5-2，离八强只差一场胜利。

比赛打得很胶着：在实际进行的 393 场瑞士轮比赛中（不计轮空和以弃权判定的比赛），有 173 场打满三局，占 44%。

## 两天，1,024 名玩家 {#liang-tian}

11月28日（周六），1,024 名玩家参加了两场资格赛，均为 512 人的双败淘汰，分别于北京时间 28日 23:00 和 29日 05:00（15:00 和 21:00 UTC）开赛，每场的前 64 名进入周日的决赛日。Koin Games 的 CEO Tim Jooste 在 X 上写道，算上候补名单，报名人数超过了 1,400。Tim 还在 Discord 上补充说，每位玩家无需花一美元就能使用所有卡牌，并称这证明了从 Marvel Snap 式的模式转向 Koin 所说的 Free-2-Compete 是正确的决定。

决赛日在官方 Twitch 频道进行了直播，直播录像分为两个视频，发布在官方 YouTube 频道上：[第一部分](https://www.youtube.com/watch?v=xKYBgdYdgAU)和[第二部分](https://www.youtube.com/watch?v=vvsCTQZjXNQ)。

## 奖励 {#jiang-li}

奖励是锦标赛宣传卡，而且可以叠加，正如 Koin 在 Kickstarter 上关于 Harvest Bowl 的更新中所写：

- **冠军：** [Three Not So Little Pigs](/zh-cn/cards/three-not-so-little-pigs) 的 Tournament Winner 宣传卡，一张只有冠军才会拥有的 1/1 奖杯卡
- **前 4 名：** [Golden Egg](/zh-cn/cards/golden-egg) 宣传卡
- **前 16 名：** [Scarecrow](/zh-cn/cards/scarecrow) 宣传卡
- **前 32 名：** [Dorothy](/zh-cn/cards/dorothy) 宣传卡
- **前 128 名**，也就是所有进入决赛日的玩家：Harvest Bowl 卡背

因此，正如官方帖子所说，Baine1 将获得四张宣传卡和卡背，而 donbaguar、ShinyQB 和 ragnarosich 都会获得 Golden Egg、Scarecrow 和 Dorothy。为了领取奖励，Koin 请前 128 名填写一份表单，表单链接在[官方 Discord](https://discord.gg/originstcg) 的公告频道中；Koin 还请所有参赛的玩家对这次锦标赛提出反馈。

## 下一场锦标赛：12月19日和 20日 {#xia-yi-chang}

负责 Koin 锦标赛的 apix 在官方 Discord 上宣布，下一场锦标赛将在圣诞节前的最后一个周末举行，即 2026年12月19日和 20日，具体细节尚待公布。Tim 在 [State of Origins](/zh-cn/news/state-of-origins-november-2026#jin-biao-sai) 中说，从 12 月起，Koin 将在自己的网站上举办锦标赛，不再有 Harvest Bowl 那样的人数上限。包括每周和每月锦标赛、Open Set Cup 和世界赛在内的竞技赛事体系，将随 2027年初的完整系列一起启动：[Koin 的计划](/zh-cn/news/origins-tcg-competitive-ecosystem-2027)。

## 我们还不知道的 {#hai-bu-zhi-dao}

- 奖励何时发放到玩家的账户。
- 12月19日至 20日锦标赛的赛制、时间和报名方式。

来源：Origins TCG 在 X 上附有 Baine1 宣传图的官方帖子（2026年11月30日 00:46 UTC）、apix 在官方 Discord 上的公告（11月30日）、Tim Jooste 在 X 上的帖子和在 Discord 上的消息（11月29日）、Koin 在 Kickstarter 上关于 Harvest Bowl 的更新（奖励信息），以及 OriginsMeta 上决赛日的积分榜、结果和卡表。`,
    faq: [
      {
        q: "谁赢得了 Origins TCG Harvest Bowl？",
        a: "Baine1，使用 Legion of the Dead。瑞士轮结束后，Baine1 是 8 号种子，随后先后击败了 klasu 和 ShinyQB，并在决赛中以 2-1 战胜 donbaguar。",
      },
      {
        q: "Harvest Bowl 上使用最多的传奇卡牌是哪张？",
        a: "Three Not So Little Pigs：决赛日 128 名玩家中有 70 人使用，八强中也有四套卡组使用它，包括决赛中 donbaguar 的卡组。其后是 Van Helsing（20 人）和 Legion of the Dead（19 人）。",
      },
      {
        q: "Baine1 的卡组里有哪些卡？",
        a: "传奇卡牌 Legion of the Dead，搭配 Bagheera、Roo、Rumple、Ali Baba、Humpty、Spellbook、Searing Light、Boitata、Bridge Troll、Paul Bunyan、Forbidden Knowledge 和 Obliterate 各两张，另有 Jack、First Aid 和 Franken Bride 三张备牌。",
      },
      {
        q: "Harvest Bowl 的冠军能获得什么？",
        a: "四张锦标赛宣传卡：1/1 的 Tournament Winner Three Not So Little Pigs、Golden Egg、Scarecrow 和 Dorothy，外加前 128 名都能获得的 Harvest Bowl 卡背。",
      },
      {
        q: "Origins TCG 的下一场锦标赛是什么时候？",
        a: "2026年12月19日和 20日，即圣诞节前的最后一个周末，这是 Koin 在 Discord 上宣布的。赛制和报名方式尚未公布。",
      },
    ],
  },
  "kickstarter-final-week-promo-box-prestige-points": {
    title: "Origins TCG Kickstarter 最后几天：21 张宣传卡全部进入 Promo Box，每位支持者获赠 Prestige Points 卡",
    metaTitle: "Origins TCG Kickstarter：21 张宣传卡全部进入 Promo Box",
    description:
      "Origins TCG 的 Kickstarter 结束前，Koin 把全部 21 张延伸目标宣传卡放进 Apprentice 档起都有的 Alpha Alt Art Promo Box，为每位支持者加送一张 Prestige Points 卡，并再次限制 Myth 档：每个角色只有 10 个名额。",
    summary:
      "在 Origins TCG 的 Kickstarter 结束前五天，Koin Games 把全部 21 张延伸目标宣传卡放进了 Alpha Alt Art Promo Box，Apprentice 档及以上的每个档位都能获得，还为每位支持者加送一张 Prestige Points 卡。Myth 档再次限量，六张秘密宣传卡以加购项的形式推出，卡包在众筹结束前享 15% 折扣，众筹于北京时间 12月2日 16:01 结束。",
    highlights: [
      { label: "Promo Box", text: "Apprentice 档起包含全部 21 张宣传卡", anchor: "promo-box" },
      { label: "每位支持者", text: "一张 Prestige Points 卡", anchor: "prestige-points" },
      { label: "Myth 档", text: "再次限量，每个角色 10 个名额", anchor: "myth" },
      { label: "秘密宣传卡", text: "三个加购项中的六张卡，仅限本周", anchor: "mi-mi-xuan-chuan-ka" },
      { label: "15% 折扣", text: "bundle、box 和 case，截至 12月2日", anchor: "zhe-kou" },
      { label: "开包", text: "2027年2月，随完整系列一起", anchor: "kai-bao" },
    ],
    body: `11月27日，也就是众筹结束前五天，Koin Games 通过 Kickstarter 和 Steam 上的一篇更新以及 CEO Tim Jooste 的一段视频，宣布了 Alpha Edition Kickstarter 的最后几项变化。众筹将于**北京时间 2026年12月2日 16:01**（08:01 UTC，太平洋时间 00:01）结束。北京时间 11月29日 21:10，众筹金额为 1,060,637 美元，来自 3,559 名支持者；Tim 在视频中称，在 Kickstarter 上获得支持最多的集换式卡牌游戏中，它排名第七。

## 全部 21 张宣传卡都进入 Promo Box {#promo-box}

**Alpha Alt Art Promo Box** 现在包含全部 21 张延伸目标宣传卡，无论众筹最终筹到多少。11月27日之前，每张卡都要等众筹达到对应的延伸目标才会加入，而在 11月29日，总额仍低于 Dracula 的 125 万美元目标。Koin 写道，这些卡牌是这个盒子独占的。

从 **Apprentice** 档（199 美元；Tim 在视频中说的是“200 美元档”）起，每个档位都包含这个盒子：选择了较低档位的支持者可以升级赞助来获得它。所有卡牌及其画师见我们的 [Kickstarter 攻略](/zh-cn/guides/origins-tcg-kickstarter#alpha-xuan-chuan-ka)。

## 每位支持者一张 Prestige Points 卡 {#prestige-points}

为了感谢众筹突破 100 万美元，每位支持者都会获得一张 **Prestige Points 卡**。Tim 在视频中解释说，它可以开启 Prestige 商店，在那里可以购买每个系列的限量物品，比如胶囊和 Prestige 收藏中的卡牌。正如 Tim 在 [State of Origins](/zh-cn/news/state-of-origins-november-2026#0-9-geng-xin) 中宣布的，Prestige 系统将随 12月8日的 0.9 更新上线。

## Myth 档再次限量 {#myth}

根据玩家的反馈，Koin 恢复了 Myth 档的限量：每个角色只有 **10 个 Myth 名额**。Tim 提到了 Winnie-the-Pooh、Death 和 Alice 的卡牌，并说已经有几个名额没了。带金色头像的 Legend 档此前已经售罄。

## 六张秘密宣传卡，仅限本周 {#mi-mi-xuan-chuan-ka}

在众筹结束前，每位支持者都可以加购**六张 Secret Alt Art Promo**：三幅手绘场景，每幅画着一对角色，分在两张卡上，把两张卡并排摆放，就能看到完整的画面。Tim 在视频中提到了其中一位画师 Daniel。

- 每个加购项（add-on）包含一套两张的宣传卡和**两个 booster bundle**，每张宣传卡都装在黑色的 founders slab 中。
- 三个加购组合每位支持者各限一个，这些加购项也是获得这些宣传卡的唯一途径。

## 卡包在众筹结束前享 15% 折扣 {#zhe-kou}

众筹结束前，bundle、box 和 case 加购项享 **15% 折扣**，因此 12月1日是最后一整天。每位支持者每种加购项最多 10 个。要加到已经完成的赞助中：Manage Pledge，确认你的档位，选择加购项，更新赞助。

## 会有多少 Alpha 卡包 {#ka-bao-shu-liang}

11月25日，Tim 在官方 Discord 上估计，Kickstarter 结束后将有**约 50 万包**，包括众筹前已经售出的 Alpha、Crimson Cup 的奖品和赠送活动：“不到 50 万包”，他认为对首印来说这个数量非常小。Alpha Edition 只通过 Kickstarter 销售，所以它的印量在众筹结束时确定，Koin 会公布这个数字。Koin 还计划提供实时数据，显示每张卡有多少份、未拆封产品有多少。

## 什么时候可以开包 {#kai-bao}

不会早于 **2027年2月**。11月6日和 8日，Tim 在官方 Discord 上写道，卡包将在完整的 Myths & Legends 系列推出当天进入游戏，这个系列共 218 张卡，包括最后四个首领；他还给出了奖励的顺序：12 月是 Collector Pass，12 月到 2 月之间是 Big Bob 等其他物品，2 月是 **Alpha Edition 卡包**。具体日期尚未公布。

## 我们还不知道的 {#hai-bu-zhi-dao}

- 支持者和卡包的最终数量，Koin 会在众筹结束后公布。
- 2 月的哪一天可以开包。

档位、加购项和众筹链接见我们的 [Kickstarter 页面](/zh-cn/kickstarter)。

来源：Koin Games 在 Kickstarter 和 Steam 上的更新（2026年11月27日）、Tim Jooste 在官方 YouTube 频道发布的视频、Koin 11月27日在 X 上的帖子，以及 Tim 在官方 Discord 上的消息（11月6日、8日和 25日）。`,
    faq: [
      {
        q: "Origins TCG 的 Kickstarter 什么时候结束？",
        a: "北京时间 2026年12月2日 16:01（08:01 UTC，太平洋时间 00:01）。加购项的 15% 折扣持续到那时，所以 12月1日是最后一整天。",
      },
      {
        q: "Kickstarter 的哪些档位包含 Alpha Alt Art Promo Box？",
        a: "Apprentice 档及以上的所有档位。自 11月27日起，这个盒子包含全部 21 张延伸目标宣传卡，无论众筹最终筹到多少。",
      },
      {
        q: "Origins TCG 的卡包什么时候可以打开？",
        a: "2027年2月，完整的 Myths & Legends 系列进入游戏的那一天。Kickstarter 的 Alpha Edition 卡包也会在那时到来；具体日期尚未公布。",
      },
    ],
  },
  "origins-tcg-competitive-ecosystem-2027": {
    title: "Origins TCG 2027年起的竞技赛事体系：每周挑战、月度锦标赛、Open Set Cup 和世界赛",
    metaTitle: "Origins TCG 竞技赛事：从每周挑战到世界赛",
    description:
      "Koin 公布的 Origins TCG 2027年起竞技计划：游戏内的每周挑战、邀请制的月度锦标赛、每个系列一届向所有人开放的 Open Set Cup、全年累积的锦标赛积分、通往世界赛的两条路，以及 Koin 为官方锦标赛搭建的自有网站 Tournament Hub。",
    summary:
      "Koin Games 介绍了从 2027年初完整系列上线起，Origins TCG 的竞技赛事将如何运作。每周挑战通往邀请制的月度锦标赛，每个系列都有一届向所有人开放的大型杯赛，全年累积的锦标赛积分则通往世界锦标赛。官方锦标赛将迁移到 Koin 自己的 Tournament Hub。",
    highlights: [
      { label: "每周挑战", text: "在游戏内进行，没有开始时间", anchor: "mei-zhou-tiao-zhan" },
      { label: "月度锦标赛", text: "邀请制，通过每周挑战晋级", anchor: "yue-du-jin-biao-sai" },
      { label: "Open Set Cup", text: "每个系列一届，向所有人开放", anchor: "open-set-cup" },
      { label: "世界赛", text: "赢下一届 Open Set Cup 或凭锦标赛积分", anchor: "ji-fen" },
      { label: "Tournament Hub", text: "Koin 自己的官方锦标赛网站", anchor: "tournament-hub" },
      { label: "按传奇卡牌颁奖", text: "每张传奇卡牌的最佳玩家可获一张宣传卡", anchor: "an-chuan-qi-ban-jiang" },
    ],
    body: `11月25日，负责 Koin Games 锦标赛的 apix 在 X 上发布了“Our vision for the competitive ecosystem of Origins”（我们对 Origins 竞技生态的愿景），官方账号也转发了这篇文章：这套体系将随 2027年初完整系列的上线正式启动。到目前为止，Origins 还没有锦标赛日程，只有 Crimson Cup 和 Harvest Bowl 这样的单次赛事。apix 写道，从某种意义上说，锦标赛这一块也还处于抢先体验阶段。

## 每周挑战 {#mei-zhou-tiao-zhan}

门槛最低的一级。理想情况下，它们完全在游戏内进行，感觉更像游戏里的挑战，而不是锦标赛：它们在一段固定的时间内开放，没有开始时间，每个人都可以在方便的时候参加。它们也是进入月度锦标赛的途径。

## 邀请制的月度锦标赛 {#yue-du-jin-biao-sai}

唯一的参赛途径是通过每周挑战获得资格。这些是真正的锦标赛，分为多个阶段，就像 Crimson Cup 和 Harvest Bowl 一样，有某种形式的直播、锦标赛宣传卡和锦标赛积分。赛制仍有待确定。月度锦标赛也是一条快速通道，可以让你跳过 Open Set Cup 的一部分赛程。

## Open Set Cup {#open-set-cup}

每个系列一届的大型公开赛，无需资格：所有人从第一天开始比赛，所以可能持续三天甚至更久。这是规模最大的锦标赛，奖品也最丰厚：宣传卡，还可能有未拆封的卡包、box 和奖金。获胜者可直接受邀参加世界锦标赛。

## 世界锦标赛 {#shi-jie-jin-biao-sai}

一项只属于世界顶尖玩家的锦标赛。参赛人数、线上还是线下、奖池、赛期以及可能的周边活动都还有待确定；在 [State of Origins](/zh-cn/news/state-of-origins-november-2026#2027) 中，Tim Jooste 提到过 32 个席位。除了少数直接邀请外，玩家要通过锦标赛积分获得资格，也就是全年都要打出好成绩。

## 锦标赛积分和天梯 {#ji-fen}

“锦标赛积分”只是暂定的名称。全年的所有锦标赛都会发放积分，天梯也会，方式是定期截取排名快照：积分足够就能获得世界赛资格。这套系统奖励活跃度和稳定性，而且会公开透明，每个人都能跟踪自己的进度。因此通往世界赛的路有两条：赢下一届 Open Set Cup，或者攒够积分。

## Koin 的 Tournament Hub {#tournament-hub}

Koin 正在为官方锦标赛搭建自己的网站，其中会有“选手档案”，记录每位玩家的成绩和迈向世界赛的进度。之后的计划是开放给其他人举办自己的锦标赛，包括本地卡牌店。根据 [State of Origins](/zh-cn/news/state-of-origins-november-2026#jin-biao-sai)，从 12 月起，Koin 的锦标赛将在它自己的网站上进行。Koin 在 Kickstarter 的更新中写道，Harvest Bowl 的报名通过社区网站 OriginsMeta 进行，当时 Tournament Hub 还在建设中。

## 本地卡牌店 {#ka-pai-dian}

卡牌店将举办线下锦标赛，这些比赛会有专属的特别安排，但不会带来世界赛资格：Koin 无法预测一家店会举办多少场锦标赛、会有多少人参加，所以目前它们不在这个赛事体系之内。

## 按传奇卡牌颁奖 {#an-chuan-qi-ban-jiang}

在大型锦标赛中，使用某张传奇卡牌的玩家里排名最高的一位，无论总名次如何，都可能赢得这张传奇卡牌的一张特别宣传卡（Koin 称之为“best-of-prizing”）。这样奖励的不只是成绩，还有多样性；在不同赛制中如何运作仍在讨论中。

## 2027年之前 {#2027-nian-zhi-qian}

在这套体系启动之前，Koin 会继续举办单次锦标赛：Tim 在 State of Origins 中宣布了 12 月不设人数上限的月度锦标赛，之后是 1 月，以及 2 月的下一个杯赛。11月28日，Tim 在官方 Discord 上称接下来的锦标赛“对我们来说其实是测试”，并写道真正的锦标赛体验从 2 月开始。

## 我们还不知道的 {#hai-bu-zhi-dao}

- 每种锦标赛的赛制、日期和奖品。
- 锦标赛积分的正式名称，以及获得世界赛资格需要多少积分。
- Tournament Hub 何时向社区和卡牌店开放。

apix 在文章结尾征求大家的意见和问题。

来源：apix 在 X 上发布的文章（2026年11月25日），同日由 @origins_tcg 转发；Koin 在 Kickstarter 上关于 Harvest Bowl 的更新；以及 Tim Jooste 在官方 Discord 上的消息（11月28日）。`,
    faq: [
      {
        q: "如何获得 Origins TCG 世界锦标赛的参赛资格？",
        a: "按照 Koin 的计划，有两条路：赢下一届 Open Set Cup，直接获得邀请；或者在一年中通过锦标赛和天梯排名快照攒够锦标赛积分。",
      },
      {
        q: "Origins TCG 的竞技赛事体系什么时候启动？",
        a: "随 2027年初完整的 Myths & Legends 系列上线而启动。在此之前，Koin 会举办单次锦标赛：12 月不设人数上限的月度锦标赛，之后是 1 月，以及 2 月的一个杯赛。",
      },
      {
        q: "本地卡牌店的锦标赛会计入世界赛资格吗？",
        a: "不会。卡牌店将举办有专属特别安排的线下锦标赛，但 Koin 不打算让它们提供世界赛资格，因为无法预测会举办多少场。",
      },
    ],
  },
  "origins-tcg-tier-list-base-cards-patch-replay": {
    title: "Origins TCG 强度榜现在逐个补丁变化，基础卡也有了档位",
    metaTitle: "Origins TCG 强度榜：基础卡分档与补丁回放",
    description: "OriginsMeta 上的 Origins TCG 强度榜现在逐个补丁展示传说卡和基础卡：118 张基础卡依据 Tracker 数据分档，与每个补丁的平均胜率比较，并附有回放、卡牌改动说明和完整的分档规则，方便查看每张卡在各个补丁中的变化和原因。",
    summary: "OriginsMeta 的强度榜变成了回放：点击播放，传说卡和基础卡从 9 月 29 日到 11 月 23 日逐个补丁换档。基础卡第一次有了档位，与每个补丁的平均胜率比较：最新补丁中有 13 张在 S 档。",
    highlights: [
      { label: "基础卡", text: "11 月 23 日补丁中 13 张在 S 档", anchor: "jichu-ka" },
      { label: "方法", text: "带这张卡的卡组胜率，与补丁平均胜率比较", anchor: "fangfa" },
      { label: "传说卡", text: "11 月 9 日的强度榜，之后逐个补丁", anchor: "chuanshuo-ka" },
      { label: "它没说什么", text: "只计入记录的对局；卡组随后推出", anchor: "juxian" },
    ],
    body: "从今天起，[Origins TCG 强度榜](/zh-cn/tier-list)变成了回放。点击播放，卡牌逐个补丁在各档之间移动，有改动的卡旁边附有补丁说明。点击一张卡，就能看到它的变化：胜率、每个补丁的档位、为什么移动、社区强度榜和评分。基础卡也第一次有了档位。\n\n## 最新补丁中的基础卡 {#jichu-ka}\n\n在 2026 年 11 月 23 日的补丁中（数据读取于 11 月 27 日），有 13 张基础卡在 S 档：\n\n| 卡牌 | 带这张卡的卡组胜率 | 对局 |\n| --- | --- | --- |\n| [Itsy Bitsy Spider](/zh-cn/cards/itsy-bitsy-spider) | 66.5% | 215 |\n| [Beauty](/zh-cn/cards/beauty) | 63.6% | 382 |\n| [Beast](/zh-cn/cards/beast) | 63.3% | 431 |\n| [Galahad](/zh-cn/cards/galahad) | 62.9% | 353 |\n| [Banshee](/zh-cn/cards/banshee) | 62.5% | 160 |\n| [Humpty](/zh-cn/cards/humpty) | 60.1% | 466 |\n| [Ali Baba](/zh-cn/cards/ali-baba) | 59.9% | 925 |\n| [Thumbelina](/zh-cn/cards/thumbelina) | 59.7% | 318 |\n| [Aladdin](/zh-cn/cards/aladdin) | 58.7% | 189 |\n| [Three Blind Mice](/zh-cn/cards/three-blind-mice) | 58.3% | 216 |\n| [Tin Woodman](/zh-cn/cards/tin-woodman) | 58.2% | 244 |\n| [Bagheera](/zh-cn/cards/bagheera) | 57.9% | 530 |\n| [Roo](/zh-cn/cards/roo) | 56.2% | 1,487 |\n\n该补丁的平均胜率为 51.3%。Beauty、Ali Baba 和 Roo 是 9 月 29 日以来在全部四个补丁中都位于 S 档的仅有的基础卡。11 月 23 日的补丁还很新：118 张基础卡中有 58 张的对局还不足以分档，数据每隔几分钟更新一次。所有卡牌都在[基础卡部分](/zh-cn/tier-list#cards)。\n\n## 基础卡如何分档 {#fangfa}\n\n- **与补丁平均胜率比较，而不是与 50% 比较。** 对卡牌来说，Tracker 只清楚记录者自己的卡组：对手那边只能看到打出的卡。一张卡的胜率是带这张卡的卡组的胜率，而记录者赢下了一半以上的对局：9 月 29 日补丁为 60.1%，11 月 4 日补丁为 56.2%，11 月 17 日为 50.5%，11 月 23 日为 51.3%。所以基准线是补丁的平均胜率。\n- **与传说卡相同的门槛。** 95% 区间的下限高于平均为 S，达到平均为 A，低于平均 5 个百分点以内为 B，10 个百分点以内为 C，更低为 D。不足 100 局：不分档。\n- **是卡组，不是单张卡。** 这个数字也取决于传说卡和卡组中的其他卡牌。\n\n## 逐个补丁的传说卡 {#chuanshuo-ka}\n\n第一帧仍是 11 月 9 日发布的强度榜（[文章](/zh-cn/news/origins-tcg-tier-list-legendaries-november-2026)）。之后各帧把同一规则用于每个补丁的 Tracker 数据，页面将它们标为按规则计算，而不是新发布的强度榜。最大的跳跃来自 King Arthur：在 11 月 17 日补丁从 A 变为 C，随后在 11 月 23 日补丁变为 B。Three Not So Little Pigs 是唯一在每一帧都位于 S 档的传说卡。\n\n## 它没说什么 {#juxian}\n\n- 只计入用 OriginsMeta Tracker 记录的对局，所有队列合并计算。\n- 刚发布的补丁对局很少：档位会在之后几天稳定下来。\n- 这还不是卡组排名：卡组随后推出。在此之前，可以看[卡组](/zh-cn/decks)（有人使用时会显示各自的胜率）和 [Analytics](/zh-cn/analytics) 中的数据。",
  },
  "state-of-origins-november-2026": {
    title: "State of Origins：带来 Prestige 和 Collector Pass 的 0.9 更新定于 12月8日，12 月起锦标赛不限人数",
    metaTitle: "Origins TCG 0.9 更新 12月8日上线：State of Origins",
    description:
      "Koin Games 的 CEO Tim Jooste 在 State of Origins 中宣布：带来 Prestige 和 Collector Pass 的 0.9 更新推迟到 12月8日，12 月起锦标赛不设人数上限，2027年还将推出手机版、完整系列和实体店活动。",
    summary:
      "Koin Games 的 CEO Tim Jooste 在一段 7 分钟的视频中，讲解了从现在到 2027年初会发生什么。带来 Prestige 和 Collector Pass 的 0.9 更新推迟到 12月8日，好让每位 Kickstarter 支持者都能从第一天开始。从 12 月起，锦标赛将在 Koin 自己的网站上进行，不设人数上限；2027年则会带来手机版、完整系列和实体店活动。",
    body: `Koin Games 的 CEO Tim Jooste 于太平洋时间 11月24日晚（欧洲时间 11月25日）在官方 YouTube 频道发布了“The State of Origins Trading Card Game November 2026 (Unedited)”，并在官方 Discord 上发布了摘要。在不到 7 分钟的时间里，他谈到了 Harvest Bowl、Kickstarter 的结束、0.9 更新和 2027年。

## 0.9 更新将于 12月8日上线 {#0-9-geng-xin}

大型内容更新推迟到 12月8日。Tim 在 Discord 上写道，更新的上线日期是“12/8, not 12/3”，也就是 12月8日，而不是 12月3日。原因在于 Kickstarter：众筹于 12月2日结束，在此之前 Kickstarter 不会告诉 Koin 谁购买了 Collector Pass。为了不让非支持者在第一批 Myths & Legends Prestige 卡牌上抢先一步，Koin 选择多等几天，好让每位支持者都从第一天开始。

0.9 更新带来 Prestige 系统，包括 Collector Pass 和 Prestige Point Pass：

- **Collector Pass。** 拥有它的支持者从 12月8日起每周都能获得收藏品。据 Tim 说，通过 Kickstarter 购买是它今后最划算的价格。
- **Prestige。** 用 Prestige 点数，你可以逐步获取一套限量收藏：胶囊、3D 角色、表情和 48 张 Prestige 卡牌，仅在 Myths & Legends 系列的前半段提供。它们从 Monochromatic 到 Black and White，再到 Cyberpunk，最受追捧的是艺术家样卡（artist proof）。这些卡牌从不出现在卡包中，只能在接下来大约两个月内获得。
- Tim 说，有些玩家已经打算同时叠加五个 Prestige pass。

## 试玩版奖励：最后几天 {#shi-wan-ban-jiang-li}

Tim 提醒观众，试玩版奖励“大约 7 天后”就会消失。Koin [11月20日的收藏指南](/zh-cn/news/origins-tcg-collecting-guide-season-2)给出了具体日期：12月2日，届时 Season 2 开始，排位奖励将无法再获得。

## Harvest Bowl 和接下来的锦标赛 {#jin-biao-sai}

Koin 原本预计 Harvest Bowl 会有约 500 名玩家。Tim 在 Discord 上称报名人数为 1,529 人，视频中则说约有 500 人在候补名单上，而奖品是 32 张卡牌，没有现金奖励。正如 Koin 11月19日在 X 上所写，1,024 个名额在不到 24 小时内就被抢光。两场资格赛的候补名单都在 OriginsMeta 上：[资格赛 1](/zh-cn/tournaments/harvest-bowl-qualifier-1)和[资格赛 2](/zh-cn/tournaments/harvest-bowl-qualifier-2)。

从 12 月起，Koin 将在自己的网站上举办锦标赛，不设人数上限：先是 12 月的月度锦标赛，然后是 1 月，再然后是 2 月的下一个杯赛。Tim 说，“如果有 3,000 人想参赛”，团队也会尽量容纳所有人。

## Steam 市场和 Kickstarter {#kickstarter}

- **市场。** 据 Tim 说，游戏中有 56 张可交易的卡牌，其中有几张在 Steam 内外以超过 1,000 美元的价格售出。
- **Kickstarter。** 现在是最后一周，众筹于 12月2日结束。Tim 预告，即将发布的 Kickstarter 更新视频会有三条消息：每位支持者都有一份礼物，还有一件会让 200 美元档支持者“非常、非常兴奋”的事。在回报档位中，Apprentice 档为 199 美元。

所有档位和日期见我们的 [Kickstarter 攻略](/zh-cn/guides/origins-tcg-kickstarter)。

## 2027年 {#2027}

- **竞技赛事。** 周赛、月赛、杯赛和 bowl 赛，然后是 Masters：每年一次，也是规模最大的公开赛事；最后是 Worlds，只有 32 个席位，奖池丰厚，还有独家收藏品和独一无二的卡牌。
- **实体店。** 已有超过 100 家门店表示有兴趣参与实体店首发。“Tell your LGS about Origins”日（向你常去的本地卡牌店介绍 Origins）即将到来，Koin 还将招募一支线下团队：Origins Champions。
- **手机版。** Tim 在 Discord 上还提到了完整系列和开包。

Tim 给出的数字：60,000 次下载。11月24日，Koin 还在 X 上宣布，游戏在 Steam 上的评测已超过 1,000 篇。

## 我们还不知道的 {#hai-bu-zhi-dao}

- Kickstarter 的三条消息：Koin 会在另一个视频中公布。
- Season 2 是否仍于 12月2日开始：视频推迟的是 0.9 更新，而不是赛季。
- 12月8日更新的具体时间。

来源：Tim Jooste 在 Origins Trading Card Game 官方 YouTube 频道发布的视频（2026年11月24日，太平洋时间）、他在官方 Discord 上的消息，以及 Koin 11月19日和 24日在 X 上的帖子。`,
    highlights: [
      { label: "0.9 更新 12月8日上线", text: "Prestige 和 Collector Pass，从 12月3日推迟", anchor: "0-9-geng-xin" },
      { label: "试玩版奖励", text: "最后几天可以获得，截至 12月2日", anchor: "shi-wan-ban-jiang-li" },
      { label: "不限人数的锦标赛", text: "Harvest Bowl 报名 1,529 人，12 月起在 Koin 的网站上进行", anchor: "jin-biao-sai" },
      { label: "Kickstarter", text: "最后一周，每位支持者都有礼物", anchor: "kickstarter" },
      { label: "2027年", text: "Masters、Worlds、实体店、手机版", anchor: "2027" },
    ],
    faq: [
      {
        q: "Origins TCG 的 0.9 更新什么时候上线？",
        a: "2026年12月8日。Koin 把它从 12月3日推迟，好让每位 Kickstarter 支持者都能从第一天开始使用 Collector Pass。",
      },
      {
        q: "Origins TCG 的 0.9 更新有什么内容？",
        a: "Prestige 系统，包括 Collector Pass 和 Prestige Point Pass：Collector Pass 持有者每周获得收藏品，还有一套限量收藏，包括 48 张 Prestige 卡牌、胶囊、3D 角色和表情。",
      },
      {
        q: "Origins TCG 以后的锦标赛会限制人数吗？",
        a: "不会。从 12 月的月度锦标赛起，Koin 将在自己的网站上举办锦标赛，没有 Harvest Bowl 那样的限制；Harvest Bowl 的 1,024 个名额不到一天就满了。",
      },
    ],
  },
  "balance-patch-1123-harvest-bowl": {
    title: "Origins TCG 11月23日补丁说明：Glinda 和 Sandman 生命 -1，Sorcerer's Apprentice 改为 6 费",
    metaTitle: "Origins TCG 11月23日补丁：Glinda 和 Sandman 削弱",
    description:
      "Origins TCG 2026年11月23日平衡补丁说明，赶在 Harvest Bowl 之前上线：Glinda 变为 2/3，Sandman 变为 1/2，Sorcerer's Apprentice 改为 6 法力 4/4，随机生成不再产生传奇卡牌。",
    summary:
      "上一个补丁之后仅六天，Koin Games 于 11月23日推出了第二次平衡更新，依据社区投票制定，瞄准的是 Harvest Bowl。Glinda 和 Sandman 生命 -1，Sorcerer's Apprentice 改为 6 费并变为 4/4，随机生成卡牌也不再产生传奇卡牌。",
    body: `## 何时上线 {#he-shi-shang-xian}

Koin Games 于 2026年11月23日（周一）安装了 Origins TCG 抢先体验阶段的第三个平衡补丁。服务器停机约一小时：官方 Discord 在 UTC 时间 17:56 宣布停机，19:19 宣布恢复（中欧时间 18:56 和 20:19），并请玩家重启游戏。Steam 帖子“Balance Update... Update”发布于 UTC 时间 17:58。

这次补丁距离 [11月17日补丁](/zh-cn/news/balance-patch-1117-sherwood-forest)仅六天，距离 11月28日和 29日的锦标赛 [Harvest Bowl](/zh-cn/events/harvest-bowl) 还有五天。当天晚上，Koin 在 X 上写道，Harvest Bowl 之前不会再有任何改动。

## 为什么一周内再出一个补丁 {#wei-shen-me}

11月17日的补丁反响不佳。11月19日，Koin Games 的 CEO Tim Jooste 在官方 Discord 上写道，团队“这周掉了链子”，并承诺推出问卷调查、VIP 测试小组、开发日志，以及更多双向沟通。

11月19日至20日，Koin 在官方 Discord 上发起了四次投票。对于 Glinda（45%）、Sorcerer's Apprentice（48%）和 Sandman（45%），胜出的选项都是：这张卡急需在锦标赛前进行平衡调整。关于随机生成卡牌，59% 的人投票认为它永远不应产生传奇卡牌。

11月20日，Koin 团队的 apix 宣布了将于周一（23日）推出的改动。Koin 表示，他们把玩家反馈与对局数据和自身的设计目标结合起来，并在发布前与 Grandmaster 玩家和内容创作者测试了这些方案。

## 所有改动 {#suo-you-gai-dong}

格式：法力 · 力量/生命。

| 卡牌 | 改动前 | 改动后 | 改了什么 |
| --- | --- | --- | --- |
| Glinda | 4 · 2/4 | 4 · 2/3 | 生命 -1 |
| Sandman | 2 · 1/3 | 2 · 1/2 | 生命 -1 |
| Sorcerer's Apprentice | 5 · 3/4 | 6 · 4/4 | 费用增加 1，力量 +1 |

除了这三张卡，还有一条玩法规则改动：随机生成不再产生传奇卡牌。没有任何卡牌改动文本。

## Glinda：2/3 {#glinda}

Glinda 是一张 4 法力的稀有卡，每当你打出法术时，使你的友方角色获得力量 +1。据 Koin 说，她让快攻卡组的续航超出了预期，因为她能扛住 [Rain of Arrows](/zh-cn/cards/rain-of-arrows) 这样的解场卡，而 Rain of Arrows 会对所有敌方角色造成 2 点伤害。生命降到 3 之后，情况就不同了。Koin 说曾考虑削得更狠，但考虑到其他改动，决定到此为止，如有需要还可以再调整。

## Sandman：1/2 {#sandman}

Sandman 是一张 2 法力的普通卡，使你的法术费用减少 1。看起来改动不大，但据 Koin 说，生命 -1 会让第一回合就能对付他的 2 费角色大大增加。Koin 希望他仍然是法术卡组的好用工具，也能服务于未来计划中的流派。

## Sorcerer's Apprentice：6 法力，4/4 {#sorcerers-apprentice}

六天前，Sorcerer's Apprentice 仍是 5 法力，从 2/3 变成了 3/4。Koin 原本把它设计为节奏较慢的控制卡组的终结手段，但 Pigs 这样的快攻流派用上了它。现在它是 6 费 4/4：快攻卡组在前期和中期能从它身上得到的强度变少了，慢速卡组用它收尾时则更有力。它的能力不变：每当你打出法术时，它会在一个随机格子上召唤一个 1/1 的 Broomstick。

## 不再随机生成传奇卡牌 {#sui-ji-chuan-qi}

会生成随机卡牌的卡，今后只会产生非传奇卡牌。在现有卡牌中，Humpty 就是其中之一：死亡时，将一张随机卡牌加入你的手牌。Koin 表示这是玩家要求的改动，并且随着卡池扩大，可能会重新考虑这条限制。

## OriginsMeta 上的变化 {#originsmeta}

- [卡牌数据库](/zh-cn/cards)、[卡组构筑器](/zh-cn/deck-builder)和 [MetaShifting](/zh-cn/metashifting) 已经显示新数值。卡牌文本仍是 11月11日在游戏中读取的版本。
- 如果你在补丁前发布过卡组，它的页面会提供“更新到版本 EA · 11月23日”：你可以更换卡牌，同时保留名称、攻略和链接。
- [Analytics](/zh-cn/analytics) 会继续显示上一个补丁的数据，直到这个补丁有了第一批记录的对局。
- 等这个补丁有了足够的对局，我们会重新解读我们的[强度榜](/zh-cn/tier-list)。

## 我们还不知道的 {#hai-bu-zhi-dao}

- 到底哪些卡牌算作随机生成：补丁说明没有列出。
- Harvest Bowl 之后 Glinda 是否还会改动：Koin 说如有需要可以进一步调整。

来源：Origins TCG 官方 Discord 上 11月20日的公告以及 11月19日和 20日的投票、Steam 上的帖子“Balance Update... Update”（2026年11月23日，UTC 时间 17:58），以及 Koin 同一天在 X 上的帖子。`,
    highlights: [
      { label: "三张卡牌有改动", text: "Glinda 2/3，Sandman 1/2，Sorcerer's Apprentice 6 法力 4/4", anchor: "suo-you-gai-dong" },
      { label: "不再随机生成传奇卡牌", text: "随机生成只会产生非传奇卡牌", anchor: "sui-ji-chuan-qi" },
      { label: "为什么是现在", text: "四次社区投票，以及 11月28–29日的 Harvest Bowl", anchor: "wei-shen-me" },
      { label: "锦标赛前的最后一次改动", text: "Koin 表示 Harvest Bowl 之前不会再有其他改动", anchor: "he-shi-shang-xian" },
      { label: "OriginsMeta 上的变化", text: "卡牌和卡组构筑器已经更新", anchor: "originsmeta" },
    ],
    faq: [
      {
        q: "Origins TCG 11月23日的补丁改了什么？",
        a: "Glinda 从 2/4 变为 2/3，Sandman 从 1/3 变为 1/2，Sorcerer's Apprentice 则从 5 法力 3/4 变为 6 法力 4/4。随机生成卡牌不再产生传奇卡牌。",
      },
      {
        q: "Origins TCG 中随机生成的卡牌还会是传奇卡牌吗？",
        a: "不会。自 2026年11月23日的补丁起，会生成随机卡牌的卡只会产生非传奇卡牌。随着卡池扩大，Koin 可能会重新考虑这条规则。",
      },
      {
        q: "Harvest Bowl 之前还会有平衡改动吗？",
        a: "不会。11月23日，Koin 在 X 上写道，在 2026年11月28日和 29日的锦标赛 Harvest Bowl 之前不会再有任何改动。",
      },
    ],
  },
  "origins-tcg-collecting-guide-season-2": {
    title: "Koin 的 Origins TCG 收藏指南：12月2日 Season 2 开始，评级、Prestige 和 2 月推出的 Set 1",
    metaTitle: "Origins TCG 收藏指南：Season 2 与 Prestige",
    description:
      "Koin Games 11月20日发布的 Origins TCG 收藏指南：12月2日 Season 2 开始时哪些奖励会消失，从 1 到 10 的即时评级、Collector Pass、Prestige，以及 2 月推出、共 218 张卡的 Set 1。",
    summary:
      "11月20日，Koin Games 发布了 Origins TCG 收藏指南。最紧迫的部分：Season 2 于 12月2日开始，试玩版、任务和排位奖励将随之永久消失。指南还介绍了收藏卡、从 1 到 10 的即时评级、Collector Pass、Prestige，以及 2 月推出的 Set 1 的 218 张卡牌。",
    body: `2026年11月20日，Koin Games 发布了“Your ultimate guide to collecting in Origins Trading Card Game”。这是一篇发在 X 上的长文，把面向收藏者的已上线内容和即将推出的内容集中到了一起。以下是要点，先从日期说起。

## 12月2日结束的内容 {#season-2}

Season 2 于 2026年12月2日开始。当天：

- 试玩版和任务奖励将被移除；
- 排位奖励将无法再获得；
- 排位排行榜的奖品轮换，[Van Helsing](/zh-cn/cards/van-helsing) 轮换出局。

如果你想要本赛季的奖励，就必须在那之前拿到。Kickstarter 也在同一天结束。11月24日，Koin 在 X 上写道，冲榜还剩 7 天，目前领先的是 Hikkikomori。

**11月25日更新。** 在 [State of Origins](/zh-cn/news/state-of-origins-november-2026) 中，Tim Jooste 把带来 Prestige 和 Collector Pass 的 0.9 更新推迟到 12月8日。Season 2 的日期没有改变。

## 免费竞技 {#mian-fei-jing-ji}

据 Koin 说，每位玩家都能在几小时内获得竞技所需的全部卡牌：打几场对局，击败一个首领，它的卡组就归你了，卡组按固定顺序解锁。花钱永远买不到更强的卡牌，卡包只是外观，并且完全可选。第一个系列 Myths and Legends 共有 218 张卡，于 2 月推出。

## 收藏卡 {#shou-cang-ka}

收藏卡就是你免费获得的同一个角色的升级版：尺寸大约大 30%，人物突破卡框，带有 3D 景深效果、更大的名牌和黑色卡框。在对局中，它的效果与免费版本完全相同。

共有八个稀有度等级，最高为 Storybook 卡牌，大约每 1,200 包出 1 张；在有人抽到之前，Koin 不会公开它们的卡图。Set 1 的 218 张卡中约有 70 张拥有异画，分布在六个等级中，系列中还包括错误卡，也就是数字版的印刷错误卡。

## 即时评级 {#ji-shi-ping-ji}

每张收藏卡在你抽到的那一刻就会完成评级，无需寄送、费用或等待。评级从 1 到 10，最高为 PRISTINE，10 分卡带有特殊效果。低评级显示的是数字故障效果，而不是折痕；和 Counter-Strike 一样，种子（seed）决定图案出现的位置和颜色。评级卡放在外观卡壳中，卡册和奖杯室也即将推出。

## 五种收藏方式 {#wu-zhong-fang-shi}

- **卡包。** 每包 5 张收藏卡；异画只能从卡包中获得。
- **Collector Pass。** 一次性购买，每个账号限一个，不可交易：每周只要达到最低 XP，你就能免费选择一项：在 48 张卡的 Prestige 系列中抽一次、一个胶囊或一个表情。指南原本计划在 12 月初推出；它将于 12月8日随 0.9 更新上线。Kickstarter 的每个档位都包含它，最低为 24 美元的 Worthy 档。
- **Prestige。** 通过游玩获得：48 张带有“early access”标志的卡牌，其特殊工艺从不出现在卡包中（Monochromatic、Black and White、Cyberpunk，以及一个尚未公开的第四等级）。游戏进入 Prestige 2 后，Prestige 1 将无法再获得。你最多可以同时升级 5 个 Prestige Pass。
- **锦标赛。** 只能赢取的宣传卡：Crimson Cup 冠军带走了一张独一无二的金色 Dracula，Harvest Bowl 也会颁发宣传卡。
- **Kickstarter。** 目前获得 Alpha 版本的唯一途径。

胶囊包含表情、头像、卡背和一款指挥官皮肤，会随时间轮换，胶囊独占的内容也会随之下架。

## Alpha 和印量 {#alpha}

Alpha 是 Set 1 的首印，只通过 Kickstarter 销售：它不会再回归，并包含近 30 种永远不会在游戏中生产的变体。奖励为数字形式，通过 Steam 发放，计划于 2027年2月交付。每种卡图变体的数量等于该档位及更高档位的支持者人数；Legend 档每档限 10 名支持者，还会额外获得一张带编号的签名头像宣传卡。未来的系列将先开放预购窗口，由此决定印量。

## Steam 市场、合成升级和存世量数据 {#shi-chang}

卡牌皮肤和其他外观物品在 Steam 社区市场交易，价格由玩家决定，并适用 Steam 的规则。2027年，一个仿照 Counter-Strike 的 trade-up（合成升级）系统将把多张多余的普通收藏品合成为一张稀有卡。Koin 还计划提供存世量数据（population data），显示每种评级卡和未拆封产品还剩多少。

## 我们还不知道的 {#hai-bu-zhi-dao}

- Prestige 第四等级的名称。在 11月25日的视频中，Tim 称艺术家样卡（artist proof）是最受追捧的。
- 单独购买 Collector Pass 的价格。
- Storybook 卡牌长什么样。

我们的[收藏经济攻略](/zh-cn/guides/collector-economy)介绍了基础知识。来源：Koin Games 2026年11月20日发布在 X 上的文章。`,
    highlights: [
      { label: "12月2日结束的内容", text: "试玩版、任务和排位奖励；Van Helsing 轮换出局", anchor: "season-2" },
      { label: "免费竞技", text: "几小时内获得所有竞技卡牌，卡包只是外观", anchor: "mian-fei-jing-ji" },
      { label: "收藏卡", text: "八个稀有度等级，最高为 Storybook，每 1,200 包出 1 张", anchor: "shou-cang-ka" },
      { label: "即时评级", text: "从 1 到 10，最高为 PRISTINE", anchor: "ji-shi-ping-ji" },
      { label: "Collector Pass 和 Prestige", text: "48 张 Prestige 卡牌，从不出现在卡包中", anchor: "wu-zhong-fang-shi" },
      { label: "Alpha 和 Kickstarter", text: "约 30 种永远不会在游戏中生产的变体", anchor: "alpha" },
    ],
    faq: [
      {
        q: "2026年12月2日 Origins TCG 会发生什么？",
        a: "Season 2 开始：试玩版和任务奖励将被移除，排位奖励将无法再获得，排行榜奖品轮换，Van Helsing 轮换出局。Kickstarter 也在同一天结束。",
      },
      {
        q: "Origins TCG 的评级是怎么运作的？",
        a: "每张收藏卡在你抽到的那一刻就会获得 1 到 10 的评级，最高为 PRISTINE。低评级会显示数字故障效果，图案由种子决定，所以同一评级的卡牌外观也可能不同。",
      },
      {
        q: "在 Origins TCG 中竞技需要花钱吗？",
        a: "不需要。据 Koin 说，所有竞技卡牌都能在几小时内免费获得，卡包里只有外观收藏版，在对局中的效果与免费卡牌完全相同。",
      },
    ],
  },
  "magicofhands-giveaway-kickstarter-bundles": {
    title: "MagicOfHands 赠送活动：凭你的最佳操作赢取 3 份 Origins TCG Kickstarter 礼包",
    metaTitle: "Origins TCG 赠送活动：赢取 Kickstarter 礼包",
    description:
      "MagicOfHands 将向最佳游戏片段送出 3 份 Origins TCG 的 Kickstarter 礼包（bundle）。本文介绍如何在 X 上参加、奖品内容和截止日期：12月2日。整理自他在 X 上发布的活动帖子和全部五张规则说明图。",
    summary:
      "Origins TCG 社区创作者 MagicOfHands 在 X 上送出三份 Alpha Edition 的 Kickstarter 礼包：一份 99 美元的 Aspirant 和两份 24 美元的 Worthy。三个最佳游戏片段获胜，截止日期为 12月2日。",
    body: `Origins TCG 社区创作者 MagicOfHands 在 X 上发起了赠送活动，奖品是**三份 Alpha Edition 的 Kickstarter 礼包**：一份 **99 美元的 Aspirant** 和两份 **24 美元的 Worthy**。由他亲自挑选的三个最佳游戏片段获胜，截止日期为 **12月2日**。

<p class="news-cta"><a class="btn btn-primary" href="https://x.com/magicofhandss/status/2123377556858474857" target="_blank" rel="noopener">在 X 上参加 →</a> <a class="btn btn-ghost" href="https://x.com/magicofhandss" target="_blank" rel="noopener">关注 @magicofhandss</a></p>

## 三步参加 {#canjia}

1. **在 X 上关注 [@magicofhandss](https://x.com/magicofhandss)。**
2. **在[活动帖子](https://x.com/magicofhandss/status/2123377556858474857)下留言**，即可参加赠送活动。
3. **赢得比赛**：提交你最好的 Origins TCG 游戏片段（方法见下文）。

注意：**只关注是不够的**。他在说明图里写得很清楚：想获奖，必须提交片段。

## 片段比赛 {#bisai}

- **引用转发（quote）这条帖子**，并附上你最好的 Origins TCG 游戏片段。
- **什么都可以**：疯狂连招、精准预判、幸运抽牌。
- **前三名获奖**：MagicOfHands 会亲自挑选三个最佳片段。

## 奖品 {#jiangpin}

| 名次 | 奖品 |
| --- | --- |
| 第 1 名 | Aspirant Bundle（99 美元） |
| 第 2 名 | Worthy Bundle（24 美元） |
| 第 3 名 | Worthy Bundle（24 美元） |

**Aspirant**（99 美元）：Alpha Supporter Title、Founder Collector Capsule（头像、卡背、一个 Founder 表情和一个 Founder slab）、永久的 Origins TCG Collector Pass、一个密封的 24 包 Alpha Booster Box、Big Bob Commander，以及含 3 个表情的 Big Bob Emote Pack。

**Worthy**（24 美元）：Alpha Supporter Title、永久的 Origins TCG Collector Pass 和一个密封的 6 包 Alpha Booster Bundle。

![Koin Games 的 Worthy 档位图（24 美元）：一个密封的 6 包 Alpha Booster Bundle 和 Collector Pass](/media/kickstarter/worthy.webp)

活动的全部档位见我们的文章：[Kickstarter 的八个支持档位](/zh-cn/news/kickstarter-alpha-edition-reward-tiers)。

## 截止日期和发放 {#jiezhi}

- **片段须在 12月2日前提交**，Kickstarter 众筹也在同一天结束。
- **这些是上线前的奖品**：礼包目前还不在游戏里。
- **游戏上线时发放**，与 Kickstarter 回报一起到账。

## 需要 Kickstarter 支持者账号 {#kickstarter}

- **领取奖品**需要成为 Kickstarter 的支持者（backer）。
- **只需 1 美元**即可激活支持者账号。
- **没有风险**：只有获奖了才需要 pledge。

众筹怎么运作，请看我们的 [Kickstarter 指南](/zh-cn/guides/origins-tcg-kickstarter)。关于赠送活动的任何问题，都可以在 X 上私信 MagicOfHands。

<p class="news-cta"><a class="btn btn-primary" href="https://x.com/magicofhandss/status/2123377556858474857" target="_blank" rel="noopener">在 X 上参加 →</a> <a class="btn btn-ghost" href="https://x.com/magicofhandss" target="_blank" rel="noopener">关注 @magicofhandss</a></p>`,
    highlights: [
      { label: "奖品", text: "一份 99 美元的 Aspirant Bundle 和两份 24 美元的 Worthy Bundle", anchor: "jiangpin" },
      { label: "如何参加", text: "关注 @magicofhandss，在帖子下留言，提交你最好的片段", anchor: "canjia" },
      { label: "片段比赛", text: "引用转发帖子并附上片段；前三名由 MagicOfHands 挑选", anchor: "bisai" },
      { label: "截止日期", text: "12月2日；礼包在游戏上线时发放", anchor: "jiezhi" },
      { label: "Kickstarter 账号", text: "领奖需要成为支持者，1 美元即可", anchor: "kickstarter" },
    ],
    faq: [
      {
        q: "只在 X 上关注 MagicOfHands 就能获奖吗？",
        a: "不能。关注 @magicofhandss 并在帖子下留言可以参加赠送活动，但奖品归于三个最佳 Origins TCG 游戏片段，片段需在 12月2日前以引用转发他的帖子的方式发布。",
      },
      {
        q: "获奖者什么时候拿到礼包？",
        a: "游戏上线时，与 Kickstarter 回报一起发放：这些礼包是上线前的奖品，目前还不在游戏里。",
      },
      {
        q: "必须支持 Kickstarter 才能获奖吗？",
        a: "领取奖品需要一个 Kickstarter 支持者账号，1 美元即可激活。MagicOfHands 表示没有风险：只有获奖了才需要 pledge。",
      },
    ],
  },
  "attrix-showmatch-giveaway-winners": {
    title: "Attrix Showmatch：OriginsMeta 抽奖的 15 位获奖者",
    metaTitle: "Attrix Showmatch：15 位抽奖获奖者",
    description:
      "我们从昨晚 Attrix Showmatch 活动的参与者中抽出了 15 位获奖者，他们将在游戏中收到一包 Origins TCG 卡牌。恭喜所有获奖者！本文列出全部 15 位获奖者的名字；每位获奖者都已在 OriginsMeta 网站上收到一条附有兑换代码的消息，可以在活动页面兑换，兑换时请使用自己的账号。",
    summary:
      "我们从昨晚活动 Attrix Showmatch 的参与者中抽出了 15 位获奖者：他们将在游戏中收到一包 Origins 卡牌。恭喜！",
    body: `我们从昨晚活动 Attrix Showmatch 的参与者中抽出了 15 位获奖者：他们将在游戏中收到一包 Origins 卡牌！

## 恭喜 {#gong-xi}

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

每位获奖者都已在网站上收到一条附有代码的消息，可以在[活动页面](/zh-cn/events/attrix-showmatch)兑换。`,
  },
  "balance-patch-1117-sherwood-forest": {
    title: "Origins TCG 11月17日补丁说明：Dr. Frank 降到 5 费，Genie 变为 3/2，Sherwood Forest 改为稀有",
    metaTitle: "Origins TCG 11月17日补丁：Dr. Frank 5 费，Sherwood 变稀有",
    description:
      "Origins TCG 2026年11月17日平衡补丁说明：Dr. Frank 和 Imhotep 费用减少 1，Genie 变为 3/2，Morgan le Fay 变为 1/1，Sorcerer's Apprentice 和 Kanga 变强，地点 Sherwood Forest 从普通改为稀有。",
    summary:
      "2026年11月17日，Koin Games 推出了 Origins TCG 抢先体验的第二个平衡补丁，服务器为安装更新停机一到两小时。九张卡牌只改了费用或数值：Dr. Frank、Imhotep 和 Zombie 费用减少 1，Sorcerer's Apprentice 和 Kanga 变强，Genie、Morgan le Fay、Asanbosam 和 Broomstick 变弱。地点 Sherwood Forest 从普通改为稀有，因为它召唤的 Merry Men 把墓地塞满了。",
    highlights: [
      { label: "九张卡牌有改动", text: "五个增强、四个削弱，只改费用和数值", anchor: "suo-you-gai-dong" },
      { label: "Dr. Frank 降到 5 费", text: "Relentless 卡组的传奇卡牌，仍是 2/2", anchor: "dr-frank" },
      { label: "Genie 变为 3/2", text: "两周前刚降过费用", anchor: "genie" },
      { label: "Imhotep 和 Zombie 费用减少 1", anchor: "geng-pian-yi" },
      { label: "Sorcerer's Apprentice 和 Kanga 变强", text: "3/4 和 2/4", anchor: "bian-qiang" },
      { label: "Morgan le Fay、Asanbosam 和 Broomstick 变弱", anchor: "bian-ruo" },
      { label: "Sherwood Forest 改为稀有", text: "墓地里的 Merry Men 会变少", anchor: "sherwood" },
      { label: "OriginsMeta 上的变化", text: "卡牌和卡组构筑器已经更新", anchor: "originsmeta" },
    ],
    body: `## 何时上线 {#he-shi-shang-xian}

Koin Games 于 2026年11月17日在官方 Discord 和 Steam 上发布了补丁说明，Steam 帖子发布于 UTC 时间 18:00（北京时间 11月18日 02:00），服务器为安装更新停机一到两小时。这就是 Koin 在[路线图 AMA](/zh-cn/news/origins-tcg-roadmap-ama-recap) 中预告在 11月17日推出的平衡补丁，也是抢先体验阶段继 [11月4日补丁](/zh-cn/news/balance-patch-1104-cyber-queen)之后的第二个平衡补丁。和上一个一样，它没有版本号。

## 所有改动 {#suo-you-gai-dong}

格式：法力 · 力量/生命。

| 卡牌 | 改动前 | 改动后 | 改了什么 |
| --- | --- | --- | --- |
| Dr. Frank | 6 · 2/2 | 5 · 2/2 | 费用减少 1 |
| Imhotep | 4 · 2/2 | 3 · 2/2 | 费用减少 1 |
| Zombie | 2 · 2/2 | 1 · 2/2 | 费用减少 1 |
| Sorcerer's Apprentice | 5 · 2/3 | 5 · 3/4 | 力量 +1，生命 +1 |
| Kanga | 3 · 2/3 | 3 · 2/4 | 生命 +1 |
| Genie | 5 · 4/4 | 5 · 3/2 | 力量 -1，生命 -2 |
| Morgan le Fay | 2 · 1/3 | 2 · 1/1 | 生命 -2 |
| Asanbosam | 3 · 5/5 | 3 · 5/4 | 生命 -1 |
| Broomstick | 1 · 1/1 | 2 · 1/1 | 费用增加 1 |

五个增强、四个削弱，全部是角色。没有任何卡牌改动文本或能力，只改了费用和数值。Zombie 和 Broomstick 是衍生卡，由其他卡牌放入场上。唯一的另一项改动是一个地点的稀有度，也就是下文的 Sherwood Forest。

## Dr. Frank 降到 5 费 {#dr-frank}

Dr. Frank 是 Relentless 卡组的传奇卡牌，11月4日随[他的八张卡](/zh-cn/news/dr-frank-boss-new-cards)一起进入游戏。这次他从 6 法力降到 5 法力，仍是 2/2。战斗前，他会从你的墓地召唤一个随机角色到一个随机格子上：降到 5 费后，他可以早一个回合登场。

在我们 11月9日的[第一份强度榜](/zh-cn/news/origins-tcg-tier-list-legendaries-november-2026)中，Dr. Frank 位于 D 级：在 11月4日补丁中用 OriginsMeta Tracker 记录的 596 场对局里，胜率为 39.8%。这是他登场以来的第一次改动。

## Genie 变为 3/2 {#genie}

11月4日的补丁让 Genie 从 6 法力降到了 5 法力。这次费用不变，但力量 -1、生命 -2：从 4/4 变为 3/2。能力没有变：展示时，弃掉你的手牌，并将 3 个随机法术加入你的手牌。

## Imhotep 和 Zombie 费用减少 1 {#geng-pian-yi}

Imhotep 从 4 法力降到 3 法力，仍是 2/2：死亡时，对此处所有敌方角色造成 2 点伤害。2/2 的衍生卡 Zombie 现在只要 1 费。当 [Necromancer](/zh-cn/cards/necromancer) 把两个 Zombie 加入你的手牌时，也就是它弃掉的牌不是邪恶卡牌时，这个费用才有意义；[Legion of the Dead](/zh-cn/cards/legion-of-the-dead) 则会直接把它们放到场上。

## Sorcerer's Apprentice 和 Kanga 变强 {#bian-qiang}

Sorcerer's Apprentice 仍是 5 法力，从 2/3 变为 3/4：每当你打出法术时，它会在一个随机格子上召唤一个 Broomstick。Kanga 仍是 3 法力，生命 +1，变为 2/4：战斗前，她使本回合移动过的友方角色获得力量 +1、生命 +1。

## Morgan le Fay、Asanbosam 和 Broomstick 变弱 {#bian-ruo}

Morgan le Fay 是 Dr. Frank 的八张卡之一，仍是 2 法力，但从 1/3 变为 1/1。展示时，弃掉你最右边的一张牌，并将一个随机法术加入你的手牌，其费用减少 2 点。Asanbosam 费用和力量不变，生命 -1，变为 5/4：展示时，随机弃掉一张费用为偶数的牌。Sorcerer's Apprentice 和 [Animate Object](/zh-cn/cards/animate-object) 召唤的 1/1 Broomstick 现在需要 2 费。

## Sherwood Forest 改为稀有 {#sherwood}

唯一一项与卡牌无关的改动：地点 Sherwood Forest 从普通改为稀有。这个地点会召唤 Merry Men，也就是 Robin Hood 一伙的 1/1 角色；据 Koin 说，这些 Merry Men 把墓地塞满了。对于像 Dr. Frank 这样从墓地随机召回角色的卡组来说，墓地里满是 Merry Men，就意味着更有可能召回一个 1/1。Koin 写道，他们听取了玩家的意见，让这片森林变得稀疏了。

在[路线图 AMA](/zh-cn/news/origins-tcg-roadmap-ama-recap#sherwood) 中，Koin 曾解释过这个问题：目前普通地点很少，所以大约每三场对局就有一场会出现 Sherwood，而正式上线时普通地点会超过 50 个。改为稀有后，它出现的次数应该会减少。它的效果和其他地点都在我们的[地点页面](/zh-cn/locations)上。

## OriginsMeta 上的变化 {#originsmeta}

- [卡牌数据库](/zh-cn/cards)、[卡组构筑器](/zh-cn/deck-builder)和 [MetaShifting](/zh-cn/metashifting) 已经显示新数值。这九张卡的文本仍是 11月11日在游戏中读取的版本。
- 如果你在补丁前发布过卡组，它的页面会提供“更新到版本 EA · 11月17日”：你可以更换卡牌，同时保留名称、攻略和链接。
- [Analytics](/zh-cn/analytics) 会继续显示 11月4日补丁的数据，直到新补丁有了第一批记录的对局。
- 我们的[传奇卡牌强度榜](/zh-cn/tier-list)基于 11月4日补丁的对局：等这个补丁有了足够的对局，我们会重新读取数据，并在新闻中解释每一次变动。

## 我们还不知道的 {#hai-bu-zhi-dao}

- 稀有地点比普通地点少出现多少。
- 等更多地点加入后，Sherwood Forest 会不会改回普通：在 AMA 中，Koin 说的是暂时改为稀有。
- 下一个平衡补丁的日期：在 AMA 中，Koin 说平衡补丁大约每两周一次。

来源：Origins TCG 官方 Discord 上的 11月17日补丁说明，以及 Steam 上的帖子“Enough with the Merry Men!!!”及其配图（2026年11月17日，UTC 18:00）。`,
    faq: [
      { q: "Origins TCG 2026年11月17日的补丁改了什么？", a: "九张卡牌改动了费用或数值：Dr. Frank、Imhotep 和 Zombie 费用减少 1，Sorcerer's Apprentice 和 Kanga 变强，Genie、Morgan le Fay、Asanbosam 和 Broomstick 变弱。地点 Sherwood Forest 从普通改为稀有。没有卡牌改动文本。" },
      { q: "11月17日补丁后 Dr. Frank 多少费？", a: "5 法力，原来是 6 法力，仍是 2/2。这是他 11月4日作为 Relentless 卡组的传奇卡牌进入游戏以来的第一次改动。" },
      { q: "Sherwood Forest 为什么改为稀有？", a: "Koin 写道，它召唤的 Merry Men 把墓地塞满了。在路线图 AMA 中，Koin 解释过目前普通地点很少，所以大约每三场对局就有一场会出现 Sherwood；改为稀有后，它出现的次数应该会减少。" },
      { q: "11月17日的补丁改动了卡牌文本吗？", a: "没有。九项改动都只涉及费用、力量或生命，卡牌文本仍是 2026年11月11日在游戏中读取的版本。" },
    ],
  },
  "patch-notes-0-8-2": {
    title: "Origins TCG 0.8.2 补丁：封堵漏洞、减少掉线，新玩家的 PvP 起步更公平",
    metaTitle: "Origins TCG 0.8.2 补丁说明：公平竞技与掉线修复",
    description:
      "Origins TCG 0.8.2 补丁于 2026年11月10日上线：封堵了有人用来提前结束诚实玩家对局的漏洞，提升了服务器稳定性、减少掉线，断线后可以重新加入对局，还改进了刚开始玩 PvP 的新玩家的匹配。这次更新没有任何卡牌改动，平衡补丁预计在 11月17日推出。",
    summary:
      "2026年11月10日，Koin Games 推出了 Origins TCG 的 0.8.2 补丁，也就是路线图 AMA 中预告的针对作弊和掉线的更新。它封堵了一些玩家用来提前结束诚实玩家对局的漏洞，让你在断线后可以重新加入对局，改进了刚开始玩 PvP 的玩家的匹配，还修复了删除全部卡组会重置账号等问题。卡牌没有改动：平衡补丁预计在 11月17日推出。",
    highlights: [
      { label: "公平竞技", text: "封堵了用来提前结束对局的漏洞，已经抓到一名作弊者", anchor: "gong-ping-jing-ji" },
      { label: "掉线更少", text: "服务器更稳定，断线后可以重新加入对局", anchor: "diao-xian" },
      { label: "PvP 新玩家", text: "调整了 PvP 初期的匹配，“这是个开始”", anchor: "pvp" },
      { label: "Kickstarter 支持者", text: "推荐奖励卡包的密码在 Project Update #4 里", anchor: "kickstarter" },
      { label: "问题修复", text: "删除全部卡组不再重置账号，排位对局计入任务进度", anchor: "wen-ti-xiu-fu" },
      { label: "Dr. Frank", text: "传说卡的揭示现在会完整播放", anchor: "dr-frank" },
      { label: "没有卡牌改动", text: "平衡补丁预计在 11月17日推出", anchor: "ka-pai" },
    ],
    body: `## AMA 中预告的更新 {#ama-yu-gao}

2026年11月10日（周二），Koin Games 推出了 Origins TCG 的 0.8.2 更新。补丁说明发布在官方 Discord 上，同时宣布服务器已恢复运行；Steam 上的帖子发布于 UTC 时间 18:29（北京时间 11月11日 02:29），标题为“0.8.2 Hotfix”：“这是一次小型更新，旨在修复错误、提升稳定性，并加强排位天梯的公正性”。这正是 Koin 在[路线图 AMA](/zh-cn/news/origins-tcg-roadmap-ama-recap) 中预告的 11月10日针对掉线和作弊的更新。

Steam 帖子的配图把这次更新称为“Taking out the trash”（倒垃圾），并列出团队专注的两个方向：掉线和公平竞技，还有一句写给玩家的话：“感谢大家的反馈，请继续提交。”

## 公平竞技：封堵排位中的漏洞 {#gong-ping-jing-ji}

Koin 用海盗的口吻写了这一部分。说白了就是：团队封堵了“几个讨厌的漏洞”，有些玩家曾利用它们提前结束诚实玩家的对局；其中一人已经被抓（“戴上了镣铐”）。其他人也被警告了：如果继续这样做，就会被送进“戴维·琼斯的箱子”。配图还补充说，这个补丁“堵住了漏洞并加强了安全措施，以防止漏洞利用，让天梯对所有人保持公平”。

如果你发现排位中还有其他作弊或漏洞利用，Koin 请你到[官方 Discord](https://discord.gg/originstcg) 举报。海盗口吻也有它的解释：“你知道每年的 9月19日是国际像海盗一样说话日吗？是的，我们之前也不知道。”天梯怎么运作，可以看我们的[排位指南](/zh-cn/guides/origins-tcg-ranked)。

## 掉线更少，还能重新加入对局 {#diao-xian}

关于掉线，配图写道：“我们提升了服务器的性能和稳定性，你应该会遇到更少的掉线，体验也更可靠。”补丁说明还列出了三项修复：

- 如果你在对局中途断线，可以重新加入，游戏会从中断的地方继续，前提是游戏没有关闭。重启游戏后重新加入对局的功能“将在未来推出”。
- 战斗结束后，对局不再卡顿几秒。
- 首次启动更可靠：下载失败或卡住时，现在会自动重试，而不是一直停在那里。

## PvP 新玩家 {#pvp}

Koin 写道：“虽然我们把所有卡牌免费送给所有玩家”，但刚开始玩 PvP 就被匹配到拥有全部卡牌的对手，谁都不会喜欢。所以团队调整了 PvP 初期的匹配：“这方面还有很长的路要走，但这是个开始。”补丁说明没有说匹配具体是怎么改的。如果你现在才开始玩，我们的 [Steam 游玩指南](/zh-cn/guides/play-the-demo)介绍了下载和最初几局。

## Kickstarter 支持者：密码在哪里 {#kickstarter}

支持者的推荐奖励卡包（bonus referral packs）的密码在 Kickstarter 众筹的 Project Update #4 里，而不是在邮件里；只有支持这款游戏的人才能看到这篇更新。众筹结束时，Koin 会核实所有支持者：届时已不再支持这款游戏的人将失去全部奖励，所以如果你没有在 Kickstarter 上支持这款游戏，Koin 请你不要输入这个密码。有问题可以去官方 Discord 询问。众筹持续到 2026年12月2日，我们的 [Kickstarter 指南](/zh-cn/guides/origins-tcg-kickstarter)整理了档位、宣传卡和日期。

## 其他问题修复 {#wen-ti-xiu-fu}

- 删除自己的全部卡组不再会重置账号。Koin 说：“天哪，你能相信游戏里居然有这个问题吗？”
- 排位对局的任务进度现在可以正确计入。
- 原本只属于试玩版玩家的旧卡背，不会再出现在不该拥有它们的对手身上（“抱歉，不过也没那么抱歉！”）。

## Dr. Frank 的揭示完整播放 {#dr-frank}

传说卡 Dr. Frank 的揭示现在会完整播放：此前他的“高光时刻”一直被截断，据 Koin 说，他对此非常不满。Dr. Frank 于 11月4日随首领 Cyber Queen 进入游戏：他的卡组和卡牌见[我们的文章](/zh-cn/news/dr-frank-boss-new-cards)。

## 没有卡牌改动 {#ka-pai}

0.8.2 的补丁说明没有列出任何平衡调整、新卡或新的卡牌文字：正如 Koin 在 AMA 中所说，这次更新放不下平衡调整。OriginsMeta 上的卡牌数值仍是 [11月4日补丁](/zh-cn/news/balance-patch-1104-cyber-queen)的数值，所以[卡牌数据库](/zh-cn/cards)、[卡组构筑器](/zh-cn/deck-builder)和[强度榜](/zh-cn/tier-list)都是最新的。下一个平衡补丁预计在 11月17日（周二）推出。

## 我们还不知道的 {#hai-bu-zhi-dao}

- 被利用的是哪些漏洞，被抓到的玩家受到了什么处理。
- PvP 初期的匹配具体是怎么改的。
- 什么时候才能在重启游戏后重新加入对局。

来源：Origins TCG 官方 Discord 上的“0.8.2 patch notes”，以及 Steam 上带配图的“0.8.2 Hotfix”帖子（2026年11月10日，UTC 时间 18:29）。引文由我们翻译。`,
    faq: [
      {
        q: "Origins TCG 0.8.2 补丁改了什么？",
        a: "这是 2026年11月10日推出的修复更新：封堵了排位中被利用的漏洞，提升了服务器稳定性，断线后可以重新加入对局，调整了 PvP 新玩家的匹配，并修复了多个问题。它没有改动任何卡牌。",
      },
      {
        q: "0.8.2 补丁改动了卡牌吗？",
        a: "没有。补丁说明没有列出平衡调整、新卡或新文字；下一个平衡补丁预计在 2026年11月17日推出。",
      },
      {
        q: "在 Origins TCG 中断线后还能回到对局吗？",
        a: "可以。从 0.8.2 补丁开始，只要游戏没有关闭，对局就会从中断的地方继续。重启游戏后重新加入的功能会在之后推出。",
      },
      {
        q: "Kickstarter 支持者的奖励卡包密码在哪里？",
        a: "在 Kickstarter 众筹的 Project Update #4 里，只有支持者能看到，不在邮件里。Koin 会在众筹结束时核实支持者，届时不再支持这款游戏的人将失去全部奖励。",
      },
    ],
  },
  "origins-tcg-tier-list-legendaries-november-2026": {
    title: "OriginsMeta 第一版 Origins TCG 强度榜：传说卡，2026年11月",
    metaTitle: "Origins TCG 强度榜：传说卡分档，2026年11月",
    description: "OriginsMeta 发布第一版 Origins TCG 强度榜：根据 11月4日补丁的胜率（OriginsMeta Tracker 记录的对局，双方都计入）和 Crimson Cup 官方禁用率，把传说卡分为 S 到 D 五档，并公开全部数字、分档方法和局限，便于你核对与引用。",
    summary: "OriginsMeta 发布了第一版 Origins TCG 强度榜：十二张传说卡中有十一张分为 S 到 D 档，Three Not So Little Pigs、Dracula 和 Van Helsing 位居 S 档。档位依据当前补丁的胜率（每局记录的对局双方都计入）以及 Crimson Cup 的结果。",
    highlights: [
      { label: "S 档", text: "Three Not So Little Pigs、Dracula 和 Van Helsing", anchor: "fen-dang" },
      { label: "数据", text: "当前补丁胜率和 Crimson Cup 禁用率，逐张传说卡列出", anchor: "shu-ju" },
      { label: "分档方法", text: "每局双方都计入，按 95% 区间分档，Crimson Cup 可上调一档", anchor: "fang-fa" },
      { label: "局限", text: "只针对传说卡而非卡表；只统计记录过的对局", anchor: "ju-xian" },
      { label: "下次更新", text: "11月17日平衡补丁之后", anchor: "geng-xin" },
    ],
    body: `OriginsMeta 发布了第一版强度榜：当前补丁（2026年11月4日）下 Origins TCG 的十二张传说卡。其中十一张分为 S 到 D 档；第十二张 Wicked Stepmother 对局太少，暂不分档。卡组和基础卡随后推出。

## 强度榜 {#fen-dang}

| 档位 | 传说卡 |
| --- | --- |
| S，定义环境 | Three Not So Little Pigs、Dracula、Van Helsing |
| A，顶级竞技选择 | King Arthur、Legion of the Dead |
| B，稳定，取决于卡组 | Mulan |
| C，小众或已被超越 | Queen of Hearts、Robin Hood、Merlin |
| D，需要调整 | Dr. Frank、Dorothy |

暂不分档：Wicked Stepmother，23 局。强度榜见专门页面 [Origins TCG 强度榜](/zh-cn/tier-list)，每张卡牌页面也会显示其档位。

## 档位背后的数据 {#shu-ju}

| 传说卡 | 胜率 | 对局 | Crimson Cup 禁用率 | 档位 |
| --- | --- | --- | --- | --- |
| Three Not So Little Pigs | 56.7% | 1,488 | 34.3% | S |
| Dracula | 53.2% | 1,647 | 12.9% | S |
| Van Helsing | 50.5% | 505 | 50.5% | S（A，因 Crimson Cup 上调） |
| King Arthur | 51.0% | 439 | 18.2% | A |
| Legion of the Dead | 50.1% | 379 | 13.7% | A |
| Mulan | 47.5% | 202 | 17.5% | B |
| Queen of Hearts | 44.2% | 337 | 12.9% | C |
| Robin Hood | 41.5% | 390 | 14.8% | C |
| Merlin | 38.4% | 138 | 43.2% | C（D，因 Crimson Cup 上调） |
| Dr. Frank | 39.8% | 596 | 当时还不在游戏中 | D |
| Dorothy | 38.0% | 150 | 23.5%，不计入 | D |
| Wicked Stepmother | 21.7% | 23 | 11.4% | 暂不分档 |

胜率为 2026年11月4日补丁的数据，于 2026年11月9日读取，来自 OriginsMeta Tracker 记录、且已知对手传说卡的 3,147 局对局；同样的数据实时更新在 [Analytics](/zh-cn/analytics)。对局数按出场计：每局对两张传说卡都计一次。禁用率来自 Koin Games 公布的 Crimson Cup 四场有数据的资格赛（0.7 补丁）：被禁次数除以该传说卡被带上的对局数。

## 分档方法 {#fang-fa}

- **先看天梯。** 每局对双方都计入：一张传说卡的胜利就是另一张的失败，所以平均值按构造就是 50%，传说卡不会仅因为记录对局的玩家常用它而显得更强。
- **按区间分档。** 即使取 95% 置信区间的下限仍高于 50% 为 S；50% 起为 A，45% 起为 B，40% 起为 C，低于 40% 为 D。不足 100 局不分档。
- **再看 Crimson Cup。** 在锦标赛中至少 30% 的对局被禁用、并且进入决赛的传说卡上调一档，最高到 S：Van Helsing（50.5% 的对局被禁，出现在四名决赛选手中三人的卡组里）和 Merlin（43.2%，一名决赛选手）。Three Not So Little Pigs 同样符合规则，但本来就是 S。对于在 11月4日补丁中改动过的 Dorothy 和当时还不在游戏中的 Dr. Frank，锦标赛不计入。

## 它不说明什么 {#ju-xian}

- 它为传说卡分档，而不是卡表：同一张传说卡可以带领截然不同的卡组。卡表请看[卡组](/zh-cn/decks)，有人使用时每个卡组都有自己的胜率。
- 对局来自使用 OriginsMeta Tracker 记录的玩家，他们的胜率高于平均水平（在本补丁的 4,004 局中赢下 54.8%）。双方都计入能修正大部分偏差，但不是全部。
- 所有队列都计入：排位赛和普通对局没有分开。
- Crimson Cup 是在抢先体验之前的 0.7 补丁上进行的：它只会让传说卡上调，不会下调。

## 何时更新 {#geng-xin}

Koin Games 已宣布将于 2026年11月17日推出平衡补丁（[AMA Preview](/zh-cn/news/origins-tcg-roadmap-ama-preview)）。补丁之后，我们会重新读取数据、更新强度榜，并在新文章中说明每一项变动。在此之前，实时数据见 [Analytics](/zh-cn/analytics)，其他榜单还有[社区强度榜](/zh-cn/tier-list/community)、[卡牌评分](/zh-cn/tier-list/votes)和[使用率最高的卡牌](/zh-cn/tier-list/most-played)。`,
  },
  "origins-tcg-roadmap-ama-recap": {
    title: "Origins TCG 路线图 AMA 完整回顾：Prestige、稀有度、锦标赛和新机制",
    metaTitle: "Origins TCG 路线图 AMA：完整回顾",
    description:
      "Origins TCG 路线图 AMA 完整回顾：Collector Pass 和 Prestige 如何运作，卡包稀有度和价格，从每月赛事到世界赛的锦标赛计划，实体店项目，食物和翻面卡等新机制，以及下一版本的改进。这里汇总了两小时直播的全部要点。",
    summary:
      "在官方 Discord 上进行了两小时的 AMA，公布了完整的抢先体验路线图：Collector Pass 和 Prestige 如何运作，卡包的稀有度和价格，直到世界赛的锦标赛，实体店项目，食物和翻面卡等新机制，以及即将到来的改进。",
    highlights: [
      { label: "游戏现状", text: "每天最多 9,800 名玩家，Kickstarter 接近 100 万美元", anchor: "xian-zhuang" },
      { label: "六周节奏", text: "赛季、首领、补丁，2 月推出完整系列", anchor: "jie-zou" },
      { label: "Collector Pass 和 Prestige", text: "每周选择、Prestige Points、胶囊和 48 张卡", anchor: "prestige" },
      { label: "卡包、卡盒和整箱", text: "从 12 包出 1 张到 1,200 包出 1 张的概率，以及价格", anchor: "ka-bao" },
      { label: "锦标赛", text: "每月赛事、Open，之后是直到世界赛的周赛", anchor: "jin-biao-sai" },
      { label: "实体店", text: "100 多家有意向，二维码签到和线下宣传卡", anchor: "shi-ti-dian" },
      { label: "新机制", text: "食物、翻面卡、First Reveal、带护盾的屏障", anchor: "xin-ji-zhi" },
      { label: "Sherwood Forest 和衍生物", text: "该地点暂时改为稀有，衍生物仍进入墓地", anchor: "sherwood" },
      { label: "体验改进", text: "Battle Energy、拖放、战斗日志、撤销", anchor: "gai-jin" },
      { label: "排位、机器人和作弊", text: "后台 Elo，12月2日推出称号", anchor: "pai-wei" },
      { label: "创作者和社区", text: "Origins Drops、联合直播、推荐计划", anchor: "chuang-zuo-zhe" },
    ],
    body: `Koin Games 于 11月6日在官方 Discord 举行了“Super Secret Early Access Roadmap AMA”，时长约两小时。出席的有创始人兼 CEO Tim Jooste、Studio Head Mike“Mawr”Marr、联合创始人兼首席产品官 Kevin，以及负责锦标赛的 Alex。这是完整回顾；简短版本见我们的 [AMA Preview](/zh-cn/news/origins-tcg-roadmap-ama-preview)。价格和概率都是直播中给出的，其中不少带有“我记得”的说法。

## 游戏现状 {#xian-zhuang}

Tim 先公布了数据。Origins 已开发近五年，试玩版约三个月前推出，当时社区只有一百多人。Next Fest 之前下载量约为 20,000。Next Fest 本身不如预期：Tim 说，AI 工具让 10 月这一届多出了近 4,000 款游戏。

真正改变局面的是锦标赛那一周：约 2,100 份报名，来自近 1,800 名不同的玩家，周六同时在线峰值 610 人，317 场直播，观众峰值 5,500 人，当天平均约 1,000 人。前四名中有三名是意大利人，第四名来自塞浦路斯。现在抢先体验每天约有 7,000 至 9,800 名玩家。

关于接近 100 万美元的 Kickstarter，Tim 说团队一个月前拒绝了与一家大公司的授权和发行协议，以坚持免费竞技和真正拥有物品的方向。Koin 现在有 40 多人。

## 六周节奏 {#jie-zou}

- **11月10日（周二）：** 针对掉线和作弊的更新，不含平衡调整。
- **11月17日（周二）：** 平衡补丁。
- **12月2日：** 赛季结束，第一次大型更新上线，带来收藏系统、新地点和称号。
- **2 月：** 完整的 Myths and Legends 系列，约 218 张卡，同时发放所有 Kickstarter 奖励。

一个赛季持续六周，开始时有一个首领，第三周再来一个，比如 Dr. Frank。每个首领带来一副新卡组，约有十张新卡。12 月之后有一个赛季持续到 1 月中旬，另一个从 1 月中旬到 2 月。平衡更新大约每两周一次，必要时有热修复。Mawr 把工作分为负责卡牌和地点的玩法团队、负责大型系统的功能团队，以及穿插其间的持续改进。

同样在开发中的还有移动版（Mawr 说现在开始）和轮抽模式，后者由其他开发者同步推进。两者都没有日期。测试服务器将在 12 月为高段位的支持者重新开放，所有卡都可用。后台还在开发 slab 和可拥有的游戏棋盘。

## Collector Pass、Prestige 和胶囊 {#prestige}

**Collector Pass** 是一次性的终身账号升级。任何档位的 Kickstarter 支持者都会在 12月2日收到；之后它将在 Steam 上出售，Tim 说价格是 15 或 20 美元。每个账号一个，不可交易。使用市场、参加锦标赛，以及抢先体验期间参与排行榜都不需要它。

有了通行证，每周达到最低经验值后可以打开一个宝箱，并**从三样中选一样**，和 Counter-Strike 一样：在 48 张 Prestige 卡上抽一次、一个胶囊，或第三种物品，比如表情。

**Prestige Pass** 是消耗品，Koin 可能会改名，因为两个通行证容易混淆（也许叫“Prestige Point Card”）：每张约 5 美元，最多同时五张，因此每周最多约 25 美元。它通过游戏填满，提供 Prestige Points，可在 Prestige 商店使用：额外抽取、胶囊、表情和散包。一张给 20 点，五张给 100 点。Tim 提醒这可能会变。

**Prestige 卡**使用基础卡面加上特殊处理，分四个等级：

1. 单色，约二十张
2. 黑白，约十二张
3. 赛博朋克，三到五张
4. Artist proof，一到两张

这些处理永远不会出现在卡包里。第一组带有 Early Access 徽章，会在 2 月前永久退出。按 Tim 的估计，像 Van Helsing 这样的赛博朋克卡抽中概率约为 1%。卡池每几个月轮换一次，**胶囊**也一样：最先是 Death（含 Death 头像）和 Goldilocks。胶囊可以打开，也可以保持密封并在 Steam 市场出售。新的一年将加入 **trade-up 系统**：足够的 1 级卡可换一次 2 级抽取，足够的 2 级卡可换一次 3 级抽取。

Mawr 还在 Unity 编辑器中展示了使用占位美术的早期版本，以及类似 Counter-Strike 服役勋章的 **honor crest**，需要很长时间才能获得。

## 卡包、卡盒和整箱 {#ka-bao}

一包有五张卡：三张强化基础卡，最后是两张好卡。卡包中的基础卡沿用免费卡面，但有黑色边框、破框效果、3D 视差、更大的名牌，角色大约放大 30%。它们带评级，可以交易。评级外壳可以更换。Alpha 版只在 Kickstarter 上提供；没有 Alpha 标记的标准版 2 月进入实体店。

| 稀有度 | 概率 |
| --- | --- |
| Alt art | 每 11 或 12 包 1 张 |
| Alt art plus | 每 28 包 1 张 |
| Alt art spell | 每 50 包 1 张 |
| Secret alt | 每 150 包 1 张 |
| Special alt（五个动漫风格角色） | 每 450 包 1 张 |
| Storybook | 每 1,200 包 1 张 |

Alternate art 只来自卡包：第一个系列约 70 张。Storybook 在 2 月开包之前都不公开。零售价方面，一包 4 美元，24 包的补充盒 96 美元，六盒 144 包的整箱 576 美元。

**补充盒和整箱永远不会在游戏内出售。** 它们只能在每个系列之前三周的窗口内，通过实体店或直接向 Koin 预购。这个窗口决定印量：Koin 会将其翻倍，剩下的散包中约 45% 进入游戏，可用 Prestige Points 购买，其余用于赠送和创作者。赛季结束时游戏内剩余的部分会被销毁。Koin 还承诺在游戏内提供卡、密封卡包和整箱的数量数据。

## 锦标赛 {#jin-biao-sai}

抢先体验期间从 11 月开始**每月一场锦标赛**，采用 Conquest 赛制，约 400 个名额。奖品是不会再出现的宣传卡，取得名次可自动晋级抢先体验结束时的 **Myths and Legends Open**，Alex 称之为 Crimson Cup 2.0。第一场的细节下周公布。

抢先体验之后，计划向实体卡牌游戏看齐：周赛、月赛、季赛和世界赛，同一周还有一场公开赛。大型赛事将设“best of”奖励，与使用的卡组挂钩，以鼓励多样性。临近正式推出时还会有一场专门讲锦标赛的 AMA。

Kevin 解释说，游戏有两组地点，一组用于排位，一组用于比赛。比赛名单会提前公布，不包含会破坏对局的地点。锦标赛的联合直播也在路上。

## 实体店 {#shi-ti-dian}

过去两周有 100 多家实体店回复，Tim 原本希望到正式推出时才达到这个数字。实体店可以举办锦标赛：移动版就绪后用手机扫二维码签到，打一轮对阵，赢取游戏里没有的宣传卡。它们也可以销售补充盒和整箱的预购并获得部分收入，实体店也可以只做这一项。每家店自行决定举办赛事的频率。Tim 提到了新墨西哥州有七家门店的 Duke City Games，以及 Grand Rapids 一家有 1,200 个座位的店。还计划举办“Tell Your LGS About Origins Day”。

## 新机制 {#xin-ji-zhi}

Kevin 预告了接下来几个月的内容：

- **食物：** 放在格子上的标记，碰到它的角色获得 +2/+2。之后会扩展为可以从手牌放置的**物品**。Winnie the Pooh 开局棋盘上有一个食物，并且他受到的所有增益都翻倍。
- **翻面卡：** Wizard of Oz 开局手牌中有 Behind the Curtain，可以把一个角色翻成背面。伤害法术无法以其为目标，所有揭示结束后它会翻回正面，并再次触发揭示效果。
- **不在初始卡组中的卡：** 新主题，代表卡是 Geppetto。这些卡的费用减 2。
- **First Reveal（第二系列）：** 无论回合顺序如何都最先揭示的卡，用来应对 Obliterate 这样的法术。
- **带护盾的屏障：** 之后推出，这次是不小心说漏了嘴。

## Sherwood Forest、衍生物和属性 {#sherwood}

Sherwood Forest 的 Merry Men 堵塞了墓地卡组。现有地点不到最终数量的一半，普通地点也很少，所以 Sherwood 大约每三局出现一次；正式推出时普通地点将超过 50 个。下一次平衡更新可能会暂时把它改为稀有。衍生物仍然进入墓地：Koin 不想额外教玩家一条规则。

关于持续增益，属性变化即使在墓地、手牌或卡组中也会保留，因为有些流派要用到。护盾和 double strike 这样的能力会被清除。如果属性在 Dr. Frank 卡组中成为问题，Koin 会调整单张卡，而不是改规则。

## 体验改进 {#gai-jin}

这些将在下一个大版本中推出：

- **Battle Energy：** 重做的战斗阶段。一个地点的格子同时结算，速度快得多，还增加了效果。
- 卡组构筑器支持**拖放**。
- **对战历史**显示对手的传说卡。
- 在收藏搜索中输入 **new** 可查看新卡。
- **撤销**按钮移到 Ready 旁边。
- **战斗日志：** 逐回合显示打出和被摧毁的卡。被摧毁标签页可暂时充当墓地查看器，真正的查看器是 Kevin 清单上最大的一项。

## 排位、机器人和作弊 {#pai-wei}

Elo 已在后台用于匹配。Grandmaster 排行榜采用 +10/-15 的方案仍在讨论，尚未决定，12 月预计不会有大改动。Grandmaster 中已经没有保底机器人，新机器人对旧机器人的胜率约 70%。将来 Grandmaster 排行榜可能需要 15 美元的终身权限，用来防止机器人，但抢先体验期间不会。Koin 反对 rank camping，表示解决方案正在开发；对作弊者也使用影子封禁。称号 12月2日推出，成就要更晚。观战模式已有开发者版本，API 和日志访问排在墓地查看器之后：“是何时的问题，不是会不会的问题”。

## 创作者和社区 {#chuang-zuo-zhe}

下周将为创作者举行一场 AMA，介绍 **Origins Drops**，这是 Koin 版的 Twitch Drops，官方 Twitch Drops 之后推出。详情见创作者 Discord。Tim 统计有 173 人制作过关于游戏的视频或直播。当前的推荐计划让双方都解锁一个 Myths and Legends 卡包，将在几周后结束，之后会调整。

## 我们还不知道的 {#wei-zhi}

- 11 月锦标赛的确切日期和规则。
- Collector Pass 的最终价格和 Prestige Pass 的最终名称。
- 移动版、轮抽和墓地查看器的日期。
- Sherwood Forest 在 11月17日会有什么变化：“可能”暂时改为稀有。`,
  },
  "origins-tcg-roadmap-ama-preview": {
    title: "AMA Preview：Origins TCG 的收藏系统 12月2日上线，完整系列 2 月推出",
    metaTitle: "Origins TCG AMA Preview：12月2日与 2 月的完整系列",
    description:
      "Origins TCG AMA Preview：12月2日上线 Prestige 和胶囊，2 月推出完整系列，每月举办锦标赛，以及 11月10日和 17 日的变化。这里是路线图 AMA 中最重要的消息，涵盖日期、卡包、稀有度、锦标赛和实体店计划。完整回顾已发布。",
    summary:
      "Koin Games 在 Discord 的 AMA 中公布了抢先体验路线图：11月10日更新服务器，11月17日推出平衡补丁，12月2日上线收藏系统，2 月推出完整系列。这是最重要消息的预览，完整回顾已发布。",
    highlights: [
      { label: "日程", text: "11月10日和 17 日、12月2日，2 月推出完整系列", anchor: "ri-cheng" },
      { label: "12月2日", text: "Collector Pass、每周掉落、Prestige 和胶囊", anchor: "12-yue-2-ri" },
      { label: "卡包与稀有度", text: "alternate art 只在卡包中，Storybook 为 1,200 包出 1 张", anchor: "ka-bao" },
      { label: "锦标赛", text: "每月的 Conquest 赛事，之后是 Myths and Legends Open", anchor: "jin-biao-sai" },
      { label: "实体店", text: "已有 100 多家表示兴趣", anchor: "shi-ti-dian" },
      { label: "移动版与轮抽", text: "正在开发，暂无日期", anchor: "hou-xu" },
      { label: "数据", text: "每天 7,000 至 9,800 名玩家", anchor: "shu-ju" },
    ],
    body: `**11月7日更新：** [完整回顾](/zh-cn/news/origins-tcg-roadmap-ama-recap)已发布。

**这是一篇预览。** Koin Games 于 11月6日晚在官方 Discord 举行了抢先体验路线图 AMA，时长约两小时，由创始人兼 CEO Tim Jooste 和 Studio Head Mawr 主持。下面是最重要的几点；包含玩法新内容和问答的完整回顾已发布。

## 日程 {#ri-cheng}

- **11月10日（周二）：** 针对掉线和作弊的更新。这次不含平衡调整。
- **11月17日（周二）：** 平衡补丁，预计会调整 Sherwood Forest。
- **12月2日：** 当前排位赛季结束，大型更新上线，带来收藏系统和新地点。这比 10 月公布的“12月7日那一周”更早。
- **2 月：** 完整系列推出，同时发放所有 Kickstarter 奖励。Mawr 说大约有 218 张卡（“别把这个数字当成承诺”），外加 Big Bob。

今后 Koin 以六周为一个周期：一个排位赛季持续六周，开始时有一个首领，中途再来一个，比如 Dr. Frank。平衡补丁大约每两周一次。12 月之后有一个赛季持续到 1 月中旬，另一个从 1 月中旬到 2 月。

## 12月2日：收藏系统 {#12-yue-2-ri}

Kickstarter 支持者将在 12月2日收到 Collector Pass；之后它会在 Steam 上以更高的价格出售。通行证带来**每周掉落**，和 Counter-Strike 一样：从三件收藏品中选一件。

**Prestige Pass** 可以赚取 Prestige Points，用于在 Prestige 商店购买卡包和**胶囊**，比如 Death 和 Goldilocks 胶囊，胶囊可以打开，也可以保持密封并交易。你还可以在 48 张 Prestige 卡的卡池中抽取，共分四个等级，从最常见开始依次是：单色、黑白、赛博朋克和 artist proof。Artist proof 永远不会出现在卡包里。Prestige 卡会轮换：一个卡池结束后，这些卡不再回归。

在 12月2日之前仍可赚取试玩版奖励，此后它们将可以交易。抢先体验期间，参与排行榜竞争不需要 Collector Pass。以后 Koin 可能会把 Grandmaster 排行榜放在 15 美元的终身权限之后，用来防止机器人，但抢先体验期间不会这样做。

## 卡包与稀有度 {#ka-bao}

卡包有十个稀有度等级，**alternate art 只在卡包中出现**，绝不会进入 Prestige 系统：第一个系列约有 70 张。最稀有的卡是 **Storybook**，1,200 包出 1 张。Alpha 卡包只能通过 Kickstarter 获得。新的一年将加入 trade-up 系统，可以用多余的卡升级，类似 Counter-Strike。

## 锦标赛 {#jin-biao-sai}

抢先体验期间每月都有 Conquest 赛制的锦标赛，每场约 400 个名额，奖品是宣传卡。成绩最好的玩家将晋级抢先体验结束时的 **Myths and Legends Open**。11 月锦标赛的细节下周公布。

## 实体店 {#shi-ti-dian}

过去两周，全球已有 100 多家实体店表示兴趣。计划分两部分：举办线下锦标赛并提供独家宣传卡，以及提供系列预购。补充盒和整箱永远不会在游戏内出售，只能预购。

## 移动版、轮抽和其他 {#hou-xu}

移动版的开发现在开始，轮抽模式由其他开发者同步推进。两者都没有日期。测试服务器将在 12 月为高段位的支持者重新开放，所有卡都可用。Elo 已在后台用于匹配；Grandmaster 排行榜采用 +10/-15 的方案仍在讨论，尚未决定。Grandmaster 中已经没有保底机器人。

## 数据 {#shu-ju}

Tim Jooste 公布了 Crimson Cup 那一周的数据：约 2,100 份报名，来自近 1,800 名不同的玩家，同时在线峰值 610 人，317 场直播，观众峰值 5,500 人。前四名中有三名是意大利人。抢先体验开放以来，游戏每天有约 7,000 至 9,800 名玩家。`,
  },
  "coachcrono-crimson-cup-interview": {
    title: "与 Crimson Cup 冠军 CoachCrono 聊聊：夺冠阵容和 Origins TCG 的未来",
    metaTitle: "CoachCrono 专访：Origins TCG Crimson Cup 冠军",
    description:
      "Origins TCG Crimson Cup 冠军 CoachCrono 讲述他由 Pigs、Van Helsing 和 Legion of the Dead 组成的阵容，聊聊 Obliterate 和这款游戏的未来，并附上三份卡表和可以直接复制的游戏代码。",
    summary:
      "CoachCrono 赢得了 Origins TCG 的第一场大型锦标赛 Crimson Cup：他从败者组一路杀回，在一场全意大利人的总决赛中击败了 SouL。在这次对谈中，他聊了由 Pigs、Van Helsing 和 Legion of the Dead 组成的阵容，为什么他不会去动 Obliterate，以及他眼中这款游戏的走向。他的三份卡表现已成为一套锦标赛卡组，游戏代码可以直接复制。",
    faq: [
      {
        q: "在哪里可以找到 CoachCrono 在 Crimson Cup 上用的卡表和游戏代码？",
        a: "就在这篇文章里，以及他在 OriginsMeta 上的锦标赛卡组中：Three Not So Little Pigs、Van Helsing 和 Legion of the Dead，也就是 Koin Games 在决赛日公布的 Conquest 卡表，游戏代码可以直接复制。",
      },
      {
        q: "他的阵容中哪副卡组表现最好？",
        a: "Legion of the Dead：这是他最不喜欢的一份卡表，但它在环境中很强，也是三副中表现最好的。这套阵容针对 Three Not So Little Pigs 多于针对 Van Helsing。",
      },
      {
        q: "CoachCrono 怎么看 Obliterate？",
        a: "他认为它强度超标：它本该用在控制组合技卡组里，却因为太强、又没有克制手段，被用在了快攻和中速卡组中。不过他不会去动它：在他看来，等系列的其余卡牌推出后，问题会自然解决。尽管如此，Koin 还是在 11月4日的补丁中把它从 9 法力调到了 10 法力。",
      },
    ],
    body: `CoachCrono 是 **Crimson Cup 冠军**，赢下了 Origins TCG 迄今为止规模最大的锦标赛：他从败者组杀回，在决赛日打出 9-3 的战绩，并在总决赛中击败 SouL，带走了 1/1 的 Dracula 宣传卡（[他的夺冠之路在这里](/zh-cn/news/crimson-cup-coachcrono-wins)）。他是一名主播，在 OriginsMeta 上拥有 Creator 身份：他的频道和卡组都在[他的个人主页](/zh-cn/u/coachcrono)上。

我们经常聊天，最近几乎只聊 Origins，所以这与其说是一次采访，不如说是朋友之间的闲聊，一期小小的播客，录制于 [Alpha Edition Kickstarter](/zh-cn/kickstarter) 上线几天之后。提问者是 Luigi “[Davdas](/zh-cn/authors/davdas)” Ragoni。

他夺冠时用的三份卡表，也就是 Koin Games 在决赛日公布的那三份，现在已成为一套[锦标赛卡组](/zh-cn/decks/tournament/coachcrono-crimson-cup-lineup)：**你可以在下文找到它们，游戏代码可以直接复制**。

## Origins 的第一场锦标赛 {#di-yi-chang-jin-biao-sai}

**Davdas:** 你好 Coach，能请你来和我一起聊聊，真的很开心。我得坦白说：我们经常聊天，聊很多事情，但最近聊的总是 Origins，所以今天就更开心了。能邀请你来做客，真是太不可思议了，咱们实话实说，这与其说是一次采访，不如说是一次私下的闲聊，算是朋友之间的一期小播客。我想问你的第一个问题是：如今对你来说，参加一场锦标赛，而且是 Origins 的第一场锦标赛，意味着什么？

**CoachCrono:** 嗯，这个问题很有意思，因为锦标赛一开始，我说的第一句话就是：“放轻松，兄弟们，我们打个 0-2，然后就去解说比赛。”我知道自己打这场锦标赛是为了好玩：我连直播延迟都没加，还想尽办法让它看起来像一场表演，而不是一场竞技锦标赛，当然是就我这边而言。后来，它还真成了一场竞技比赛。

一开始完全是为了好玩，当然更多是以主播的身份，而不是职业选手。不过打到一半，情况变了。比赛越往后打，我连赢的轮次越多，**我小时候那种想认真打比赛的劲头就越是被重新点燃**。自从 Marvel Snap 和 The Bazaar 的那段日子以来，这股劲头一直有点沉睡，可惜这两款游戏从来都不算太有竞技性，The Bazaar 更是完全没有。

## Origins 对 Coach 意味着什么 {#yi-wei-zhe-shen-me}

**Davdas:** Origins 的根基和渊源都让人很熟悉，因为它借鉴了好几款其他作品，让我们想起很多玩过的游戏，但它有一个全新的灵魂，这让人不禁会心一笑，因为这是一个极具竞技性的灵魂，而且凭借这一整套卡牌理念，在美术上也同样引人入胜。那么：如今的 Origins 对 Coach 来说是什么？

**CoachCrono:** 对我来说，现在的 Origins 是一个可以和我的社区一起放松的地方，是**我直播的主要内容**，也是我觉得最适合我、也最适合我的社区的游戏，因为作为主播，我当然也会为他们着想，而不只是为我自己。而且我觉得它真的很好玩：**早上一醒来，我就知道自己要去打几局 Origins**，好好享受一番。

## 阵容：Pigs、Van Helsing 和 Legion of the Dead {#zhen-rong}

> “最差的卡表毫无疑问是 Legion of the Dead。我从来不喜欢它，但它是三副中表现最好的卡组。”

**Davdas:** 那我们就来聊聊你赢下的这场锦标赛吧。你做了不少选择，测试了很多，我们也在你的频道上一路关注：你还试过一些很疯狂的想法，把阵容这样搭一遍，又那样搭一遍，有时结果惨不忍睹，有时又令人惊艳。那最后呢？你选了什么，为什么？你完全满意吗？

**CoachCrono:** 我们的选择基于我的想法，也基于很多帮我测试的伙伴们的想法。因为这是第一场锦标赛，别人会怎么选有点难以预料，所以我决定干脆带上**尽可能强、尽可能稳定的阵容**。我们也考虑过其他路线，风险要大得多，比如专门克制最强阵容的阵容，但最后，因为这是第一场锦标赛，我还是决定走简单路线。

**Davdas:** 能给我们讲讲你带的卡表吗？你改了什么，喜欢什么？也许再说说三副里最好的和最差的：回头看，你会改动什么吗？

**CoachCrono:** 最差的卡表毫无疑问是 Legion of the Dead。我从来不想玩它，也从来不喜欢它，但最后它在环境中确实很强，表现得非常非常好：**它是三副中表现最好的卡组**。

[![Legion of the Dead，Coach 从来不喜欢、却在锦标赛中表现最好的那份卡表](/cards/cover/legion-of-the-dead.webp)](/zh-cn/cards/legion-of-the-dead)

我觉得，解读这些阵容的关键说到底非常简单：克制正在统治环境的 Van Helsing。不过我做了一个不同的选择，目标是克制 **Three Not So Little Pigs**：对我来说，Pigs 比 Van Helsing 更烦人，而最后，我得说，结果还不错。

提防它们的不只 Coach 一个：决赛中，**四套阵容里都有 Three Not So Little Pigs**，三套有 Van Helsing。决赛选手的十二份卡表都在我们的 [Crimson Cup 页面](/zh-cn/analytics/crimson-cup#finals)上。

## Coach 的三份卡表 {#ka-biao}

这些是 10月25日使用的卡表。此后，[11月4日的补丁](/zh-cn/news/balance-patch-1104-cyber-queen)改动了其中的四张卡牌：Obliterate 和 Baby Bear 的费用增加 1，Guy of Gisborne 的力量减少 1，Searing Light 的费用减少 1。

{{decklists}}

## 对阵 SouL 的决赛 {#jue-sai}

> “我从没想过自己能用 Van Helsing 赢下哪怕一场对局，可第一局，那副 Van Helsing 偏偏就赢了。”

**Davdas:** 决赛中你的对手是另一位意大利人 SouL，他在 OriginsMeta 上给我们讲过[他的经历](/zh-cn/news/soul-crimson-cup-interview)：他对你们的比赛评价很高，说那些对局非常轻松，因为和一位熟识的朋友对战时，即使奖品很重要，你也会尊重对方的灵魂。你们在对决中甚至还互相示好，但那毕竟是决赛。从 Coach 的角度看，决赛打得怎么样？

**CoachCrono:** 在我看来，这场决赛糟透了，因为我是带着这样的认知走进决赛的：前一天我们已经在季后赛里交过手了，他干脆利落地 2-0 赢了我，我几乎没怎么打，**他把我送进了败者组，我连还手的机会都没有**。所以我知道，对上他，我的阵容更吃亏：他带了一套非常非常聪明的阵容，我明显处于劣势。

但在决赛里，我借助地点的帮助，**偷下了第一局，也就是 Van Helsing 的那场对局**，而且赢下它的恰恰是他不惜一切代价想要击败的那副卡组。拿下这一局之后，一切都变得容易了一些。我从没想过自己能用 Van Helsing 赢下哪怕一场对局，可第一局，那副 Van Helsing 偏偏就赢了。

[![Van Helsing，Coach 用来偷下决赛第一局的卡组](/cards/cover/van-helsing.webp)](/zh-cn/cards/van-helsing)

季后赛的那场 2-0 在[对阵表](/zh-cn/analytics/crimson-cup/playoffs)里：Coach 从那里掉进败者组，又一路打回了总决赛。SouL 眼中的决赛在[他的专访](/zh-cn/news/soul-crimson-cup-interview#jue-sai)里：第一局之后，系列赛打到 2-2，并在最后一局决出胜负。

## 1/1 的 Dracula {#dracula}

**Davdas:** 你赢得了一张特别的 Dracula，这张卡目前在环境中出场不多，但它有一段了不起的故事：它是这款游戏第一张编号 1/1 的卡牌，带有全金色的版本。赢下它一定是件很特别的事，我想对你来说也是。作为一名身经百战的竞技玩家，你赢下的不只是一件物品、一张卡牌、一份价值，而是一款新游戏的象征，甚至是在它正式推出之前：这是什么感觉？

**CoachCrono:** 能赢下来，而且是和社区一起赢下来，这绝对是一种莫大的荣誉，也非常开心：**最重要的就是这个，有我的社区在身边**。不过也得说，赢总是让人开心的，如果还有奖品，那就更好了。

[![Koin Games 为 Crimson Cup 冠军 CoachCrono 制作的官方宣传图：1/1 的 Dracula 宣传卡、两整箱补充包和 1,500 美元](/media/news-crimson-cup-winner.webp)](/zh-cn/news/crimson-cup-coachcrono-wins)

## Obliterate 和环境 {#huan-jing}

> “环境里的东西我一点都不会改：等克制它的卡一出来，又得再改一遍，那就成了无限循环。”

**Davdas:** 在 OriginsMeta 上，我们也看到了大量分析数据：有些卡牌比别的卡牌用得多，有些组合技用得多得多。游戏目前的状态说明这个系列，怎么说呢，还有点“跛脚”，正处在成长的半路上：补全初始系列的卡牌都还没推出。有没有哪些情况或卡牌是你想改的？是什么让 Origins 的环境变得有点让人喘不过气？你会怎么改？

**CoachCrono:** 肯定有一些卡牌强度超标了。我首先想到的是 **Obliterate**：这张卡本该用在控制组合技卡组里，结果却被直接用在快攻和中速卡组中，因为它太强了，而且没有克制手段。

但我认为，等系列的其余卡牌推出后，一切都会自然而然地理顺、演变。现在我完全不觉得这是个问题：我只是觉得需要等一等，给它一些时间。所以不，**环境里的东西我一点都不会改**，因为等克制它的卡一出来，又得再改一遍，那就会陷入无限循环。

[![四名决赛选手的 12 份卡表中出现最多的卡牌，来自 OriginsMeta 的 Crimson Cup 页面：Obliterate 出现在其中 6 份](/media/news-coachcrono-obliterate-zh-cn.webp)](/zh-cn/analytics/crimson-cup#finals)

决赛中，Obliterate 出现在 **12 份卡表中的 6 份**里，和 Golden Egg、Mind Palace、Tin Woodman 一样多，只有 Baby Bear 更多（7 份）：Obliterate 出现在全部四份 Three Not So Little Pigs 卡表里，也出现在 Coach 的 Legion of the Dead 和 SouL 的 Merlin 里。每张卡牌的统计都在我们的 [Crimson Cup 页面](/zh-cn/analytics/crimson-cup#finals)上；天梯数据来自用 OriginsMeta Tracker 记录的对局，在 [Analytics](/zh-cn/analytics) 中。

Koin 的看法不同：在 [11月4日的补丁](/zh-cn/news/balance-patch-1104-cyber-queen)中，Obliterate 的费用从 9 变成了 10。这个补丁与这篇采访在同一天发布，而采访是在此之前录制的。

## Origins 的未来 {#wei-lai}

> “只要他们不在别人开出的妥协条件面前让步，并保持游戏的竞技性，就能轻松取得成功。”

**Davdas:** 这很有意思，因为这就引出了 Coach 如今对 Origins 的看法。Origins 几天前开启了 Kickstarter 众筹，很多人开始对这款游戏产生兴趣，我们也已经有了活跃的社区：我们的主播、我们的网站和锦标赛的数据都告诉我们，它在成长，而且明显在扩张。在走向正式上线的路上，你怎么看 Origins 的近期未来？你觉得从那以后又会发生什么？

**CoachCrono:** 我认为 Origins 前途远大，当然也有一些很大的未知数。但必须说，到目前为止，为了让游戏好玩、让越来越多的人能玩上，他们该做的都做了，首先当然是免费游玩（free-to-play），这是他们的招牌：**任何人都可以免费玩、免费竞技**，体验一点那种美国梦，而我赢下第一场锦标赛，其实就亲身经历了一回。

[![Koin Games 的“Zero pay to win”宣传图：每位玩家都能通过赢得对局获得所有卡牌，无需花钱](/media/ls-zero-pay-to-win.webp)](/zh-cn/kickstarter)

我认为这是正确的道路。大公司肯定会向他们开出各种妥协条件，**只要他们不让步**，并保持游戏的竞技性，就能轻松取得成功。他们只需要持之以恒地继续做他们正在做的事，再改进那些理所当然还欠缺的地方，比如锦标赛期间的组织体验。

文中提到的 Kickstarter 就是 Alpha Edition 的那一个：奖励、概率和日期都在我们的 [Kickstarter 页面](/zh-cn/kickstarter)上。

## 新手和老手为什么都值得一玩 {#xin-shou-he-lao-shou}

**Davdas:** 你为什么会向刚接触卡牌游戏的玩家推荐 Origins？又为什么会推荐给已经熟悉这类游戏的老玩家？

**CoachCrono:** 对于没玩过这类游戏的人，我绝对会推荐，主要有两个原因。第一个是它，打个引号，“没有”战斗系统：**卡牌会自己战斗**，所以你不用像在 Magic 或 Yu-Gi-Oh! 里那样，一上来就要考虑交换和连锁，这让入门变得更容易。第二个是它**免费游玩**，所以你不需要像玩实体卡牌游戏那样花钱，就能进入卡牌游戏的世界。

我也会推荐给更有经验的玩家，其实理由正好相反：因为这是一款很容易上手的游戏，有很多人才刚刚起步，而对职业选手来说，这在现阶段就意味着**奖品更多，也更容易赢到**。

## 童话外衣 {#tong-hua-wai-yi}

**Davdas:** 你觉得 Origins 也为讲述自己选对了外衣吗？以童话为基础的世界观已经让很多玩家为之疯狂，却也让另一些人不以为然：它能打动卡牌游戏爱好者的心吗？

**CoachCrono:** 我觉得能。你只要进入游戏，就会看到 Winnie-the-Pooh、《美女与野兽》和其他大品牌，以一种非常独特的风格被重新演绎，彻底变了样：**Winnie-the-Pooh 从一只弱小无助的小熊变成了 200 公斤的健美运动员**。这让一切都非常有趣，同时又非常熟悉，因为它终究还是 Winnie-the-Pooh，那只你小时候就认识的小熊。所以没错，我认为他们的营销选择真的非常精准：**最小的成本，最大的效果**。

[![Origins TCG 版本的 Winnie-the-Pooh：童年的小熊变成了庞然大物](/cards/cover/winnie-the-pooh.webp)](/zh-cn/cards/winnie-the-pooh)

## Coach 眼中的 OriginsMeta {#originsmeta}

**Davdas:** 你从 OriginsMeta 这个项目诞生起就了解它，因为我们一直在聊它：我们还没公开之前，我就让你参与进来了，在让我们的产品成长这件事上，你一直是一位宝贵的伙伴。我们一直在扩展，不断推出新工具和可以访问的新页面，大家非常感谢我们提供的统计、数据等等，而我们也永远会感谢他们每天选择我们。我们还能做些什么来改进？怎样才能让 Origins 社区越来越乐于访问 OriginsMeta？

**CoachCrono:** 我觉得 OriginsMeta 做得非常好，尤其是在易用性方面，我会沿着这条路继续走下去：**站在大家这一边**，就像你们现在做的那样，让 OriginsMeta 尽可能简单直观。必须说，在这方面你们已经做得非常出色了，但就像生活中的一切一样，总还有改进的空间。也许 Tracker 还有一点小地方要完善，但我觉得大头已经完成了，所以比起建议，我能给你们的只有满满的称赞。**我知道你们投入了多少热情和心血**，一直在倾听玩家的声音，这就是不一样的地方。

这里说的 Tracker 就是 [OriginsMeta Tracker](/zh-cn/tracker)，一款能自动记录对局、为 [Analytics](/zh-cn/analytics) 提供统计数据的 Windows 应用。

**Davdas:** 你太客气了，朋友：我们会继续尽最大努力。我邀请大家在[他的所有频道](/zh-cn/u/coachcrono)上关注 Coach：他经常直播，而且播的就是 Origins，带我们越来越深入地了解这款精彩的游戏。Coach，给你一个大大的拥抱，谢谢你。

**CoachCrono:** 我也是。爱你们，兄弟们。

## 关麦之后 {#guan-mai-zhi-hou}

关掉麦克风之后，Coach 给我们讲了一件趣事，“如果你想拿来玩梗的话”：

**CoachCrono:** 大概两个月前，也可能是两个半月，甚至三个月前，Origins 的第一个试玩版刚出来的时候，Senit 跟我说：“你看，有一款新的 TCG，我觉得很有前途。”我回他：“别再给我推荐这些破小游戏了。”两个月后，等我对 The Bazaar 没那么烦了，我又试了一次，一下子就爱上了它。现在回头看还挺好笑的：如今 Origins 最具代表性的人物，恰恰就是当初跟他说“别给我推荐这种破小游戏”的那个家伙。`,
  },
  "balance-patch-1104-cyber-queen": {
    title: "Origins TCG 11月4日补丁说明：十张卡牌平衡调整，Cyber Queen 成为第 11 位首领",
    metaTitle: "Origins TCG 11月4日补丁：Obliterate 10 费，三熊涨价",
    description:
      "Origins TCG 11月4日补丁说明：Obliterate 涨到 10 法力，三只熊的费用各增加 1，Dorothy 变为 3/3，Genie 和 Searing Light 变便宜。第 11 位首领 Cyber Queen 同时登场，带来以 Dr. Frank 为传说卡的 Relentless 卡组。",
    summary:
      "Origins TCG 抢先体验的第一个平衡补丁于今天 11月4日 UTC 时间 14:00 左右（北京时间 22:00）上线，无需更新客户端。十张卡牌有改动：Obliterate 涨到 10 法力，Baby Bear、Mama Bear 和 Papa Bear 的费用各增加 1，Dorothy 变为 3/3，Genie 和 Searing Light 费用降低。同时到来的还有第 11 位首领 Cyber Queen，她使用 Relentless 卡组，传说卡是 Dr. Frank。",
    highlights: [
      { label: "今天 UTC 14:00 左右上线", text: "无需更新客户端", anchor: "he-shi-shang-xian" },
      { label: "第 11 位首领：Cyber Queen", text: "使用 Relentless 卡组，传说卡是 Dr. Frank", anchor: "cyber-queen" },
      { label: "十张卡牌有改动", text: "五个削弱、五个增强，只改费用和数值", anchor: "suo-you-gai-dong" },
      { label: "三只熊的费用各加 1", text: "Baby Bear 是 Crimson Cup 中使用率最高的卡", anchor: "san-zhi-xiong" },
      { label: "Obliterate 涨到 10 法力", anchor: "obliterate" },
      { label: "Dorothy 变为 3/3", text: "仍然是 4 法力", anchor: "dorothy" },
    ],
    body: `## 何时上线 {#he-shi-shang-xian}

Koin Games 于 11月4日 UTC 时间 09:08（北京时间 17:08）在官方 Discord 上发布了补丁说明：更新“应该会在”大约五小时后上线，也就是 UTC 时间 14:00 左右（北京时间 22:00），而且无需更新客户端。这是抢先体验的第一个平衡补丁，也就是 Koin 承诺在 Dr. Frank 到来当天推出的那个（[我们 11月2日的新闻](/zh-cn/news/balance-patch-dr-frank-roadmap-ama)）。

OriginsMeta 上的卡牌和卡组构筑器已经显示新的数值。

## 第 11 位首领：Cyber Queen 和 Relentless 卡组 {#cyber-queen}

新首领是 Cyber Queen，她使用 Relentless 卡组。这副卡组的传说卡是 Dr. Frank，玩法围绕从墓地带回角色展开：一个全新的流派，还有几张新卡可以尝试。我们在 [Dr. Frank 的八张新卡](/zh-cn/news/dr-frank-boss-new-cards)中逐一介绍过它们。

更正：直到今天，我们一直把 Dr. Frank 称为新首领。补丁说明明确指出，首领是 Cyber Queen，Dr. Frank 是她卡组中的传说卡。

## 所有平衡改动 {#suo-you-gai-dong}

格式：角色为“法力 · 力量/生命值”，法术只列法力。

| 卡牌 | 改动前 | 改动后 | 改了什么 |
| --- | --- | --- | --- |
| Baby Bear | 2 · 1/1 | 3 · 1/1 | 费用增加 1 |
| Mama Bear | 6 · 6/6 | 7 · 6/6 | 费用增加 1 |
| Papa Bear | 4 · 4/4 | 5 · 4/4 | 费用增加 1 |
| Obliterate | 9 | 10 | 费用增加 1 |
| Guy of Gisborne | 6 · 4/4 | 6 · 3/4 | 力量 -1 |
| Dorothy | 4 · 1/1 | 4 · 3/3 | 力量 +2，生命值 +2 |
| Banshee | 2 · 1/1 | 2 · 2/1 | 力量 +1 |
| Esmeralda | 2 · 2/2 | 2 · 2/3 | 生命值 +1 |
| Genie | 6 · 4/4 | 5 · 4/4 | 费用减少 1 |
| Searing Light | 4 | 3 | 费用减少 1 |

五个削弱，五个增强。没有任何卡牌改动文本或能力：只改费用和数值。团队表示，这些改动来自围绕这些卡牌的“大量热烈讨论”。

## 三只熊全部涨价 {#san-zhi-xiong}

Baby Bear、Mama Bear 和 Papa Bear 的费用各增加 1 法力。三者都会惩罚伤害你在其所在地点屏障的敌人：Baby Bear 对它造成 1 点伤害，Papa Bear 造成 3 点，Mama Bear 则消灭它。

Baby Bear 是 Crimson Cup 全部四场资格赛中使用率最高的卡：在 Koin 的官方统计表中，46% 到 50% 的卡组都带了它。涨到 3 法力后，它不再是几乎必带的选择。

## Obliterate 涨到 10 法力 {#obliterate}

Obliterate 是游戏中最贵的法术，现在需要 10 法力。在 Crimson Cup 资格赛中，21% 到 24% 的卡组使用了它。团队开玩笑说，X 上那条要求削弱它的帖子收获了那么多点赞，他们差点把它的伤害改成 -12，可惜游戏引擎处理不了负数伤害。

## Dorothy 变为 3/3 {#dorothy}

传说卡 Dorothy 仍然是 4 法力，但从 1/1 变为 3/3：她不会再被 1 点伤害打死。Banshee 获得 +1 力量，Esmeralda 获得 +1 生命值，Genie（5）和 Searing Light（3）的费用各减少 1。Guy of Gisborne 是唯一一张费用不变却丢了数值的卡：从 4/4 变为 3/4。

## 接下来 {#jie-xia-lai}

如果你的卡组里有 Obliterate、三只熊或 Guy of Gisborne，检查一下你的法力曲线：[MetaShifting](/zh-cn/metashifting) 会逐个补丁显示每一项改动，在 [Theory craft](/zh-cn/theory-craft) 中你可以马上按新费用重组卡表。Koin 希望大家打几局之后反馈意见：改过头了、改得不够，还是像金发姑娘说的那样，刚刚好。`,
  },
  "dr-frank-boss-new-cards": {
    title: "Dr. Frank 将于 11月4日登陆 Origins TCG：新首领的传说卡和八张新卡",
    metaTitle: "Origins TCG 的 Dr. Frank：传说卡和 8 张新卡一览",
    description:
      "Dr. Frank 是首领 Cyber Queen 的 Relentless 卡组中的传说卡，将于 11月4日（周三）登陆 Origins TCG，同时到来的还有一个平衡补丁和八张新卡。我们逐一介绍这八张卡牌的费用、数值和效果，整理创作者们的第一印象，并告诉你如何提前用它们组建卡组。",
    summary:
      "Dr. Frank 是 Origins TCG 新首领 Cyber Queen 卡组中的传说卡，将于 2026年11月4日（周三）登场，比原计划提前了一周，因为玩家们在 Steam 上达到了 500 条评测。他带来了八张新卡，Koin Games 让旗下的创作者们公开了这些卡牌：Dr. Frank 本身是一张传说卡，八张中有六张属于 Evil 阵营。同一天还会推出一个平衡补丁。",
    highlights: [
      { label: "11月4日（周三）", text: "Dr. Frank 带着新卡到来，出现在首领 Cyber Queen 的卡组中", anchor: "dao-lai" },
      { label: "提前一周", text: "玩家们达到了 Koin 要求的 500 条 Steam 评测", anchor: "ti-qian-yi-zhou" },
      { label: "八张新卡", text: "一张传说卡、一张法术和六个角色，其中六张是 Evil", anchor: "ba-zhang-xin-ka" },
      { label: "墓地回归", text: "Dr. Frank 和 It's Alive 从你的墓地召唤角色", anchor: "mu-di" },
      { label: "新关键词", text: "Red Knight 带来了持续，目前游戏中没有任何卡牌拥有它", anchor: "red-knight" },
      { label: "平衡补丁", text: "Koin 的工作室负责人说它会和 Dr. Frank 一起推出", anchor: "ping-heng" },
      { label: "现在就用它们构筑", text: "这八张卡已经进入游戏，也加入了我们的卡组构筑器", anchor: "theory-craft" },
    ],
    faq: [
      {
        q: "Dr. Frank 什么时候登陆 Origins TCG？",
        a: "2026年11月4日（周三），比原计划提前一周，因为玩家们在 Steam 上达到了 500 条评测。更新当天就已上线，同时推出的还有平衡补丁。",
      },
      {
        q: "Dr. Frank 的新卡有哪些？",
        a: "共八张：Dr. Frank（传说卡，6 法力，2/2）、It's Alive（法术，3）、Frank's Monster（6，5/4）、Franken Bride（5，4/4）、Morgan le Fay（2，1/3）、Doppelganger（4，2/2）、Necromancer（4，2/2）和 Red Knight（2，4/1）。",
      },
      {
        q: "Dr. Frank 会和平衡补丁一起来吗？",
        a: "是的：它于 11月4日随 Dr. Frank 一起推出，改动了十张卡牌，从 Obliterate（10 法力）到三只熊；所有改动都在我们关于补丁说明的文章里。",
      },
      {
        q: "我现在就能用新卡组建卡组吗？",
        a: "可以：自 11月4日的补丁起，这八张卡已经进入游戏，在 OriginsMeta 上它们也在卡组构筑器中；你用它们发布的卡组会进入单个卡组。",
      },
    ],
    body: `**11月5日更新：**自 [11月4日的补丁](/zh-cn/news/balance-patch-1104-cyber-queen)起，这八张卡已经进入游戏，在 OriginsMeta 上它们现在也是游戏卡牌：它们已经收录在[卡牌数据库](/zh-cn/cards)和[卡组构筑器](/zh-cn/deck-builder)中，不再归入 [Theory craft](/zh-cn/theory-craft)。用它们组建、且不含其他不在游戏中的卡牌的 Theory craft 卡组，已经移到了[单个卡组](/zh-cn/decks)中。我们按官方卡牌校正了其中四张卡的英文文本（It's Alive、Franken Bride、Necromancer 和 Red Knight）；我们还没有在游戏中读到这八张卡，它们的页面上也注明了这一点。

## Dr. Frank 于 11月4日（周三）到来 {#dao-lai}

“下一位首领 Dr. Frank 将于下周来到 Origins，他的卡组里满是新卡。”Koin Games 于 2026年10月31日万圣节在 Steam 上发布了这条消息，帖子标题为“Happy Halloween, Dr. Frank is coming”：日期是 **11月4日（周三）**。在补丁说明发布之前，我们写的是 Dr. Frank 是第 12 个任务的首领，也就是对战游戏 AI 的任务中的下一个：11月4日的补丁说明明确指出，首领是第 11 位首领 Cyber Queen，Dr. Frank 是她的 Relentless 卡组中的传说卡（[补丁说明](/zh-cn/news/balance-patch-1104-cyber-queen#cyber-queen)）。在我们发布这篇文章时，Koin 还没有公布更新的具体时间。

## 多亏了评测，提前一周 {#ti-qian-yi-zhou}

Dr. Frank 原本要晚一周才来。10月29日，Koin 的 apix 在官方 Discord 上向玩家们提出了一个约定：前一天大约有 10,000 人玩过游戏，但只有 200 人在 Steam 上留下了评测；如果到周末能有 500 条评测，第 12 个任务就会在下周推出，“比计划更早”。目标不到两天就达成了。10月31日，Koin 的工作室负责人 Mawr 写道：“你们做到了！500 条评测！首领将提前一周到来。”Steam 上的宣传图也是这么说的：“因为你们达成了目标，Dr. Frank 将整整提前一周上线。”

## 八张新卡 {#ba-zhang-xin-ka}

11月2日，Koin 让旗下创作者提前看到了“全部八张新的 Origins 卡牌”，并提供了用于公开它们的官方图片：就是下面图片中的这些卡。八张中有六张是 Evil。这八张卡原本就已经在我们的数据库中，属于已从游戏中移除的卡牌，费用和数值也都相同。

| 卡牌 | 费用 | 数值 | 类型与关键词 |
|---|---|---|---|
| [Dr. Frank](/zh-cn/cards/dr-frank) | 6 | 2/2 | 传说卡，Evil |
| [It's Alive](/zh-cn/cards/its-alive) | 3 | – | 法术 |
| [Frank's Monster](/zh-cn/cards/franks-monster) | 6 | 5/4 | Evil，重生 |
| [Franken Bride](/zh-cn/cards/franken-bride) | 5 | 4/4 | Evil，重生 |
| [Morgan le Fay](/zh-cn/cards/morgan-le-fay) | 2 | 1/3 | Evil，揭示时 |
| [Doppelganger](/zh-cn/cards/doppelganger) | 4 | 2/2 | Evil |
| [Necromancer](/zh-cn/cards/necromancer) | 4 | 2/2 | Evil，揭示时 |
| [Red Knight](/zh-cn/cards/red-knight) | 2 | 4/1 | 践踏，持续 |

### Dr. Frank 和 It's Alive：墓地回归 {#mu-di}

![Koin Games 官方的 Dr. Frank 和 It's Alive 卡牌：Dr. Frank，传说卡，6 法力，2/2；It's Alive，3 法力的法术](/media/news-dr-frank-graveyard.webp)

Dr. Frank 是一张传说卡：“战斗前，从你的墓地召唤一个随机角色到一个随机格位。”It's Alive 是一张 3 法力的法术，效果相同但只生效一次：“从你的墓地召唤一个随机角色到一个随机格位。”Koin 没有说明 It's Alive 是否就是 Dr. Frank 在对局开始时放入你手牌的那张卡：ZulsoiD 在他的视频里是这样介绍的，Robip 也认为很有可能。

### Frank's Monster 和 Franken Bride：重生 {#chong-sheng}

![Koin Games 官方的 Frank's Monster 和 Franken Bride 卡牌，两者都是 Evil 并拥有重生](/media/news-dr-frank-rebirth.webp)

两张卡都有**重生**，也就是 Mummy 和 Phuong Hoang 的关键词，而且两者在回来时都会触发效果。Frank's Monster，6 法力 5/4：“当我从墓地进场时，我的 ⚔️ 翻倍。”Franken Bride，5 法力 4/4：“当我从墓地进场时，治疗你此处屏障的 4 点伤害。”在创作者们的视频中，Monster 回来时是 10/1，Bride 回来时是 4/1。

### Morgan le Fay、Doppelganger 和 Necromancer：弃牌 {#qi-pai}

![Koin Games 官方的 Morgan le Fay、Doppelganger 和 Necromancer 卡牌：三个适合弃牌卡组的 Evil 角色](/media/news-dr-frank-discard.webp)

三张适合弃牌卡组的卡，也就是围绕 Dracula、Koschei 和 Aladdin 构筑的卡组。

- [Morgan le Fay](/zh-cn/cards/morgan-le-fay)，2 法力 1/3：“揭示时：弃掉你最右边的一张牌。将一张随机法术加入你的手牌，并使其费用减少 2。”
- [Doppelganger](/zh-cn/cards/doppelganger)，4 法力 2/2：“当你弃掉一个角色时，我变成该角色的复制品。”
- [Necromancer](/zh-cn/cards/necromancer)，4 法力 2/2：“揭示时：随机弃一张牌，将 2 个 Zombie [2⚔️/2❤️] 加入你的手牌。如果你弃掉的是一张 Evil 卡牌，改为召唤这些 Zombie。”

### Red Knight 带来了持续 {#red-knight}

![Koin Games 官方的 Red Knight 卡牌：2 法力，4/1，践踏和持续](/media/news-dr-frank-red-knight.webp)

[Red Knight](/zh-cn/cards/red-knight)，2 法力 4/1：“践踏。持续：我对面的角色拥有践踏。”**持续**表示一项只要卡牌在场上就始终生效的能力，而目前游戏中没有任何卡牌拥有它：只要 Red Knight 在场，它对面的角色也拥有践踏。

## 同一天的平衡补丁 {#ping-heng}

“平衡补丁将在明天 Dr. Frank 到来时推出”，Mawr 于 11月3日在 Discord 上写道。补丁说明已于 11月4日发布：十张卡牌有改动，从 Obliterate 到三只熊，全部整理在[我们关于补丁说明的文章](/zh-cn/news/balance-patch-1104-cyber-queen)中；[MetaShifting](/zh-cn/metashifting) 逐张显示这些改动，OriginsMeta 上的数据也已经是新的数值。本周的其他日期，从 11月6日（周五）的路线图 AMA 到排位第 1 赛季的结束，都在[我们 11月2日的文章](/zh-cn/news/balance-patch-dr-frank-roadmap-ama)里。

## 创作者怎么说 {#chuang-zuo-zhe}

ZulsoiD 在他 [11月3日的视频](https://www.youtube.com/watch?v=tU9muG1MZts)中逐一介绍了全部八张卡。以下是他的第一印象，属于个人观点而非数据：

- Dr. Frank 和 It's Alive 能为中速和控制卡组带来价值：用一张 3 法力的法术带回一个费用 4 或以上的角色，本身就已经赚了。以这种方式召唤的角色不会触发揭示时效果，所以 Boogeyman 和 Asanbosam 回来时没有它们的副作用。
- Frank's Monster 是“目前最强的重生卡”：一个能阻挡两次的 5/4。
- 在想要拖慢伤害节奏的卡组里，Franken Bride 可以取代 Bridge Troll 的位置。
- Morgan le Fay 的价值更多在于弃牌而不是法术，虽然 7 费的 Obliterate 或 3 费的 Rain of Arrows 也都很不错。先打出 Ugly Duckling，再打出 Morgan le Fay 弃掉 Aladdin：Aladdin 进场，Ugly Duckling 随之变身。
- Doppelganger 需要费用 4 或以上的角色，尤其是 Dracula 和 Koschei。
- Necromancer 他不太看好：目前的弃牌卡组很少使用 Evil 卡（King Shahryar、Dracula、Koschei），而多花一点法力，Three Musketeers 就能提供类似的场面，还带先攻。
- Red Knight 是适合快攻卡组的卡，每次增益都会让它变强，例如配合 Glinda，但它可能难以对付 Baby Bear、Bagheera 和 Musketeer，这几张卡目前都非常常见。

Robip 也[用意大利语](https://www.youtube.com/watch?v=L5CfgUtIYA4)介绍了这八张卡。

## 现在就在 OriginsMeta 上试试 {#theory-craft}

更新上线后，这八张卡在 OriginsMeta 上也成了游戏卡牌：它们已经收录在[卡牌数据库](/zh-cn/cards)和[卡组构筑器](/zh-cn/deck-builder)中，你用它们发布的卡组会进入[单个卡组](/zh-cn/decks)，并附带游戏代码。更新之前用它们组建的 Theory craft 卡组已经自动移到了那里。我们还没有在游戏中读到这八张卡：在读到之前，它们的页面会注明这一点，它们的中文文本也是我们自己的翻译。

## 我们还不知道的 {#hai-bu-zhi-dao}

- Dr. Frank 和他的卡牌如何解锁，以及第一天能否在排位赛中使用。
- It's Alive 是否就是 Dr. Frank 在对局开始时给你的那张卡。

来源：Steam 帖子“Happy Halloween, Dr. Frank is coming”（2026年10月31日）及其宣传图；apix（10月29日）和 Mawr（10月31日和 11月3日）在 Origins TCG 官方 Discord 上的消息；Koin Games 提供给创作者用于公开卡牌的卡图（11月2日）；ZulsoiD 的视频（11月3日）。插画：Don Flores（Dr. Frank、It's Alive、Frank's Monster、Necromancer），Alina Kapustina（Franken Bride），Lucas Machado（Doppelganger、Red Knight），Koin Team（Morgan le Fay）。`,
  },
  "balance-patch-dr-frank-roadmap-ama": {
    title: "Origins TCG：周三迎来平衡补丁和 Dr. Frank，周五举行路线图 AMA",
    metaTitle: "Origins TCG：周三平衡补丁，周五路线图 AMA",
    description:
      "Origins TCG 抢先体验的第一个平衡补丁和新首领将于 11月4日（周三）到来，路线图 AMA 则于 11月6日（周五）在官方 Discord 举行。这里汇总了本周的所有日期、排位第 1 赛季的结束时间，以及 Koin 正在开发的内容。",
    summary:
      "Origins TCG 本周有两个重要日期。11月4日（周三）将推出抢先体验的第一个平衡补丁，同时到来的还有新首领 Cyber Queen 和她满是新卡的卡组，卡组的传说卡是 Dr. Frank；11月6日（周五）UTC 时间 21:00，Koin Games 将在官方 Discord 举办路线图 AMA。补丁说明已于 11月4日发布。",
    highlights: [
      { label: "周三的平衡补丁", text: "11月4日，抢先体验的第一个；补丁说明已在当天发布", anchor: "ping-heng-bu-ding" },
      { label: "Dr. Frank 到来", text: "新首领 Cyber Queen 卡组中的传说卡，提前一周登场", anchor: "dr-frank" },
      { label: "周五的路线图 AMA", text: "11月6日 UTC 21:00，在官方 Discord", anchor: "lu-xian-tu-ama" },
      { label: "排位第 1 赛季", text: "在 12月7日那一周结束", anchor: "pai-wei" },
      { label: "开发中", text: "更快的动画、更多锦标赛、游戏内的 Collector Pass", anchor: "kai-fa-zhong" },
    ],
    faq: [
      {
        q: "Origins TCG 的下一个平衡补丁什么时候推出？",
        a: "2026年11月4日（周三），Koin 的工作室负责人 Mawr 在官方 Discord 上宣布。这是自 9月29日 0.7 补丁以来的第一个平衡补丁；补丁说明尚未发布。",
      },
      {
        q: "Origins TCG 的路线图 AMA 什么时候举行？",
        a: "2026年11月6日（周五）UTC 时间 21:00（中欧时间 22:00，北京时间 11月7日 05:00），在官方 Discord 的 #live-events 频道。",
      },
      {
        q: "Origins TCG 里的 Dr. Frank 是什么？",
        a: "任务模式新首领 Cyber Queen 卡组中的传说卡：它们将于 11月4日带着满是新卡的卡组到来，因为游戏达到了 500 条 Steam 评测，所以提前了一周。",
      },
      {
        q: "排位第 1 赛季什么时候结束？",
        a: "据 Koin 所说，在 2026年12月7日那一周；具体日期仍可能变动。",
      },
    ],
    body: `**11月4日更新：**补丁说明已经发布（[我们的文章](/zh-cn/news/balance-patch-1104-cyber-queen)）：十张卡牌有改动，新首领是第 11 位首领 Cyber Queen，她使用 Relentless 卡组，传说卡是 Dr. Frank。下文中凡是把 Dr. Frank 称为新首领的地方，请理解为首领卡组中的传说卡。

## 11月4日（周三）：平衡补丁 {#ping-heng-bu-ding}

Origins TCG 抢先体验的第一个平衡补丁将于 2026年11月4日（周三）推出。11月2日（周一），版主 Senith 在官方 Discord 的 #the-courtyard 频道转达了 Koin Games 工作室负责人 Mawr 的一条消息：“我想你们会对 11月4日周三到来的平衡更新感到满意。”当天晚上，Koin 团队的 apix 在 X 上写道，“第一个真正的平衡补丁就要来了”（[他的帖子](https://x.com/apixtwts/status/2117383252478456012)）。

这是自 2026年9月29日 [0.7 补丁](/en/news/patch-0-7)以来卡牌的第一次改动：10月27日开启抢先体验的 [0.8 更新](/zh-cn/news/origins-tcg-early-access-0-8)没有改动任何卡牌。补丁说明尚未发布，所以我们还不知道哪些卡牌会改动，也不知道更新几点上线。补丁说明一发布，我们就会整理出每张卡改动前后的对比，[卡牌数据库](/zh-cn/cards)、[卡组构筑器](/zh-cn/deck-builder)和 [MetaShifting](/zh-cn/metashifting) 也会显示新的数值。

## 同一天：Dr. Frank 和新首领 {#dr-frank}

周三还会迎来下一位首领 Dr. Frank。Koin 于 10月31日在 Steam 上宣布了这一消息（“[Happy Halloween, Dr. Frank is coming](https://store.steampowered.com/news/app/4429430/view/1847920302242676)”）：这位首领“会带来一副满是新卡的卡组”，并且比原计划提前一周到来。原因写在帖子的宣传图里，Discord 上也有：社区达到了 500 条 Steam 评测，当晚 Koin 在 #announcements 中写道“首领将提前一周到来”。11月2日，apix 在 Discord 上确认：“周三上新首领”。

首领是任务模式中的对手，由 AI 操控。我们的数据库中已经有一张 [Dr. Frank](/zh-cn/cards/dr-frank) 传说卡，它已不在游戏中：其页面显示的是最后已知的数据，未在游戏中核实，首领版本可能与之不同。Koin 还没有说明他卡组中的新卡是否也会进入玩家的收藏。

## 11月6日（周五）：路线图 AMA {#lu-xian-tu-ama}

11月6日（周五）UTC 时间 21:00（美国东部时间 16:00，中欧时间 22:00，北京时间 11月7日 05:00），Koin 将举办“Super Secret Early Access Roadmap AMA”，一场关于抢先体验路线图的问答。这是官方 Discord 上的一个活动，在 #live-events 频道，由 apix 创建。Koin Games 的创始人兼 CEO Tim Jooste 在 11月1日发布于 #announcements 的帖子中，把它列为“What's next”的第一项，但没有更多细节。

在同一个帖子里，他还宣布了另外两件事，同样没有日期：一个“Tell Your Local TCG Shop About Origins Day”，详情“即将公布”；以及一份竞技赛事的概览，涵盖锦标赛、奖励和赛制。上一次 AMA 是在 10月2日，公布了排位赛的日期和关于新卡的第一批数字（[我们的文章](/en/news/building-origins-ama-design-balance)）；目前已确认的日期都在我们的[路线图](/zh-cn/guides/roadmap-and-dates)中。直播结束后我们会整理 AMA 的内容。

## 排位第 1 赛季在 12月7日那一周结束 {#pai-wei}

10月31日，#game-announcements 中又公布了一个日期：抢先体验的第一个排位赛季将于 12 月初结束，“在 12月7日那一周”。Koin 解释说，目前还无法结束一个赛季：实现这一功能的技术将随赛季结束时的大型更新一起推出，所以具体日期仍可能变动。这个日期很快会在游戏中显示。天梯和 Grandmaster 如何运作，见我们的[排位赛攻略](/zh-cn/guides/origins-tcg-ranked)。

## Koin 还在开发什么 {#kai-fa-zhong}

apix 在 11月2日的帖子中列出了正在进行的更新：更快的动画、更多锦标赛、平衡补丁、新卡（“cards cards cards”）、游戏内的 Collector Pass、下一个排位赛季，以及“大量打磨”。他还写道，第一套卡牌中大约 60-70% 目前已经可用。除了补丁之外，这些都还没有日期。

## 我们还不知道的 {#hai-bu-zhi-dao}

- 平衡补丁改动哪些卡牌，以及周三几点上线。
- Dr. Frank 的新卡是否会进入收藏和卡组构筑器。
- 路线图 AMA 会涉及哪些内容，以及是否会有录像。
- 排位第 1 赛季的确切最后一天。

来源：Origins TCG 官方 Discord 上 #the-courtyard（2026年11月2日，18:11 UTC）、#announcements（10月31日 01:41 UTC 和 11月1日 00:05 UTC）以及 #game-announcements（10月31日 22:56 UTC）中的消息；同一服务器上的“Super Secret Early Access Roadmap AMA”活动（11月3日查阅）；10月31日的 Steam 帖子（16:41 UTC）；apix 11月2日在 X 上的帖子。`,
  },
  "origins-tcg-early-access-0-8": {
    title: "告别试玩版：Origins TCG 以 0.8 补丁登陆 Steam 抢先体验",
    metaTitle: "Origins TCG 抢先体验：0.8 补丁说明",
    description:
      "Origins TCG 的试玩版已经结束：自 2026年10月27日起，游戏以抢先体验的形式在 Steam 上免费开放，新增 Grandmaster 段位和全球排行榜、卡牌评级以及 Steam 市场交易，你的账号、收藏和进度都已完整保留下来。",
    summary:
      "2026年10月27日，Koin Games 结束了 Origins TCG 的试玩版，并以 0.8 版本在 Steam 上推出抢先体验。游戏仍然免费，你的账号和收藏都已转移过来；Grandmaster 段位已经开放并配有全球排行榜，评级卡牌出现在游戏中，收藏卡牌可以在 Steam 市场交易。补丁说明没有列出任何卡牌改动。",
    highlights: [
      { label: "告别试玩版", text: "自 10月27日起，Origins TCG 在 Steam 上以抢先体验免费开放", anchor: "qiang-xian-ti-yan" },
      { label: "什么都没丢", text: "账号、收藏和进度都已转移到抢先体验", anchor: "jin-du" },
      { label: "Grandmaster 开放", text: "全球排行榜，第一个赛季计划在 12 月初结束", anchor: "grandmaster" },
      { label: "卡牌评级", text: "收藏卡牌现在会显示 1 到 10 的评级", anchor: "ping-ji" },
      { label: "Steam 市场交易", text: "收藏卡牌可以购买、出售和挂牌", anchor: "shi-chang" },
      { label: "没有卡牌改动", text: "卡牌数值仍是 0.7 补丁的数值", anchor: "ka-pai" },
      { label: "通往 1.0 之路", text: "Koin 的目标是在 2027年3月17日左右结束抢先体验", anchor: "tong-wang-1-0" },
    ],
    faq: [
      {
        q: "Origins TCG 还是免费的吗？",
        a: "是的。自 2026年10月27日起，它以抢先体验的形式在 Steam 上免费开放；Koin 表示它将保持免费游玩、免费竞技，抢先体验期间会有一些付费的高级功能。",
      },
      {
        q: "我会失去试玩版的进度吗？",
        a: "不会。根据 0.8 补丁说明，账号、收藏和进度都已转移到抢先体验版，试玩版可以卸载。",
      },
      {
        q: "0.8 补丁改动了卡牌吗？",
        a: "补丁说明没有列出任何卡牌改动：数值仍是 2026年9月29日 0.7 补丁的数值。",
      },
      {
        q: "Origins TCG 什么时候结束抢先体验？",
        a: "Koin 的目标大约是 2027年3月17日，Steam 页面称这是一个大致日期。",
      },
    ],
    body: `## 告别试玩版，迎来抢先体验 {#qiang-xian-ti-yan}

2026年10月27日（周二），Koin Games 关闭了 Origins TCG 的试玩版，并以 0.8 版本在 Steam 上推出了抢先体验。补丁说明于 UTC 时间 18:06（中欧时间 19:06）发布在官方 Discord 上，两分钟后发布在 Steam 上，标题为“Goodbye Demo, Welcome Early Access”：“这次更新标志着 Origins TCG 试玩版正式结束，也是我们迈向 1.0 的最后冲刺的开始！”

Origins TCG 仍然免费：[Steam 页面](https://store.steampowered.com/app/4429430/Origins_TCG/)将其标注为免费游玩，Koin 写道，无论在抢先体验期间还是正式发售之后，游戏都“将永远保持免费游玩、免费竞技”，并补充说“抢先体验期间会有一些付费的高级功能”。Steam 上原来的试玩版页面已经不存在了：下载和第一场对局的内容见我们的 [Steam 游玩指南](/zh-cn/guides/play-the-demo)。

## 你的账号和收藏都已转移 {#jin-du}

“你的账号、收藏、进度以及其他一切，现在都在 Origins 的抢先体验版中。”在 Discord 上，Koin 的工作室负责人 Mawr 补充说，所有进度都已迁移，试玩版可以卸载。只有一样东西没有带过来：试玩版的评测分数，抢先体验重新开始计算。10月28日，游戏页面显示 22 条评测中 100% 为好评。

## Grandmaster 开放 {#grandmaster}

排位天梯的顶端随 0.8 开放：玩家现在可以晋升到 Grandmaster 段位，Grandmaster 排行榜也已启用，这是与所有其他 Grandmaster 玩家一起竞争的全球排名。抢先体验的第一个排位赛季为最终排名最高的玩家准备了限量版奖励，其中包括纪念其名次的奖励。Koin 计划在“12 月初的某个时候”结束第 1 赛季，并会确认具体日期。天梯如何运作，见我们的[排位赛攻略](/zh-cn/guides/origins-tcg-ranked)。

## 卡牌评级登陆游戏 {#ping-ji}

收藏卡牌可以拥有 1 到 10 的评级，它们的外观现在会“通过各种瑕疵和效果”体现这一评级。Koin 称这“还只是第一版”，并请玩家在 Discord 上反馈哪些地方好、哪些地方不好。

## Steam 市场上的收藏卡牌 {#shi-chang}

“收藏卡牌现在可以在 Steam 市场上购买、出售和挂牌。”初始的游戏卡牌永远归你所有，可以一直用来游玩；收藏版本则是你可以拥有、评级、收集，并且现在还可以交易的版本。不是卡牌的收藏类外观物品暂时还不能交易：它们会在未来的更新中开放，尚无日期。收藏和游玩如何结合，见我们的[收藏经济攻略](/zh-cn/guides/collector-economy)。

## 0.8 没有卡牌改动 {#ka-pai}

0.8 补丁说明没有列出平衡改动、新卡或新的卡牌文本。OriginsMeta 上的卡牌数值仍是 2026年9月29日 [0.7 补丁](/en/news/patch-0-7)的数值，因此[卡牌数据库](/zh-cn/cards)、[卡组构筑器](/zh-cn/deck-builder)和[强度榜](/zh-cn/tier-list)都是最新的。

## 通往 1.0 之路 {#tong-wang-1-0}

“0.8 不是终点”：Koin 预计 Origins 在 1.0 之前还会“发生相当大的变化”，系统会扩展，界面会重做，还会有一些“留不下来”的实验。Steam 页面给出了结束抢先体验的大致日期，“大约 2027年3月17日”，并说明“可能会变动”。同一天，也就是 10月27日，Koin 还开启了 [Alpha Edition 的 Kickstarter](/zh-cn/news/kickstarter-alpha-edition-reward-tiers)。

## 我们还不知道的 {#hai-bu-zhi-dao}

- 排位第 1 赛季的确切结束日期及其完整奖励列表。
- 不是卡牌的收藏类外观物品何时可以交易。
- 抢先体验的“付费高级功能”会是什么。

来源：Origins TCG 官方 Discord #game-announcements 中的“0.8 patch notes”（2026年10月27日，18:06 UTC），Steam 上内容相同的帖子“Goodbye Demo, Welcome Early Access”（18:08 UTC），以及 2026年10月28日查阅的 Origins TCG Steam 页面。`,
  },
  "kickstarter-alpha-edition-reward-tiers": {
    title: "Origins TCG Kickstarter：Alpha Edition 的八个支持档位，从 24 美元到 9,999 美元",
    metaTitle: "Origins TCG Kickstarter：全部八个支持档位",
    description:
      "Origins TCG Alpha Edition Kickstarter 的全部八个档位，从 24 美元到 9,999 美元：密封卡包、补充包盒和整箱，Kickstarter 独占的 Big Bob Commander，以及 Golden Slab 宣传卡。所有奖励均为数字产品。",
    summary:
      "Alpha Edition 的 Kickstarter 共有八个支持档位，从 24 美元的 Worthy 到 9,999 美元的 Legend: Winnie-the-Pooh。每个档位都包含 Alpha Supporter Title 和永久的 Collector Pass；从 Aspirant（99 美元）起会有密封的补充包盒和整箱、Kickstarter 独占的 Big Bob Commander，更高的档位还有 Golden Slab 宣传卡。所有奖励都是数字产品。",
    highlights: [
      { label: "八个档位，24 至 9,999 美元", text: "从 6 包的卡包组合到 30 箱密封整箱", anchor: "dang-wei" },
      { label: "每个档位都有", text: "Alpha Supporter Title 和永久的 Collector Pass", anchor: "mei-ge-dang-wei" },
      { label: "Kickstarter 独占", text: "Aspirant 起有 Big Bob Commander，Apprentice 起有 Golden Big Bob", anchor: "du-zhan" },
      { label: "宣传卡和 slab", text: "Alt Art Promo Box，Van Helsing 和 Rapunzel 的 Golden Slab，顶端是 Winnie-the-Pooh", anchor: "xuan-chuan-ka" },
      { label: "全部为数字产品", text: "Koin 在每个档位上都写明：奖励是数字产品", anchor: "shu-zi" },
      { label: "仍待确认", text: "众筹的结束日期，以及档位是否限量", anchor: "hai-bu-zhi-dao" },
    ],
    faq: [
      {
        q: "Origins TCG Kickstarter 最便宜的档位是多少钱？",
        a: "Worthy，24 美元：一个密封的 6 包 Alpha Booster Bundle、Alpha Supporter Title 和永久的 Origins TCG Collector Pass。",
      },
      {
        q: "哪些档位包含密封的补充包盒或整箱？",
        a: "Aspirant（99 美元）有一盒 24 包，Apprentice（199 美元）有两盒。从 Hero（499 美元）起是密封整箱：Hero 一箱，Champion 两箱，Icon 六箱，Legend 三十箱。",
      },
      {
        q: "Kickstarter 的奖励是实体的吗？",
        a: "不是。Koin Games 在每张奖励图上都写明，所有 Kickstarter 奖励都是数字产品。",
      },
    ],
    body: `## 八个档位，从 24 美元到 9,999 美元 {#dang-wei}

Koin Games 的 **Myths and Legends Alpha Edition** Kickstarter 共有八个支持档位。从最便宜到最贵：

| 档位 | 价格 | 密封产品 | 卡包数 |
| --- | --- | --- | --- |
| Worthy | $24 | 1 个 Alpha Booster Bundle | 6 |
| Aspirant | $99 | 1 盒 Alpha Booster Box | 24 |
| Apprentice | $199 | 2 盒 Alpha Booster Box | 48 |
| Hero | $499 | 1 箱 Alpha Booster Box Case | 144 |
| Champion | $999 | 2 箱 Alpha Booster Box Case | 288 |
| Icon | $2,499 | 6 箱 Alpha Booster Box Case | 864 |
| Myth: Winnie-the-Pooh | $4,999 | 30 箱 Alpha Booster Box Case | 4,320 |
| Legend: Winnie-the-Pooh | $9,999 | 30 箱 Alpha Booster Box Case | 4,320 |

价格单位为美元。下面的图片是 Koin Games 为每个档位制作的奖励卡。档位和奖励的名称保留英文，与 Koin 的写法一致。

### Worthy，24 美元 {#worthy}

![Koin Games 的 Worthy 档位宣传图，24 美元：一个 6 包的密封 Alpha Booster Bundle 和 Collector Pass](/media/kickstarter/worthy.webp)

入门档位：一个 6 包的密封 **Alpha Booster Bundle**、**Alpha Supporter Title** 和**永久的 Origins TCG Collector Pass**。

### Aspirant，99 美元 {#aspirant}

![Koin Games 的 Aspirant 档位宣传图，99 美元：一盒密封的 Alpha 补充包、Big Bob 表情、Collector Pass、Founder 礼包和 Big Bob Commander](/media/kickstarter/aspirant.webp)

一盒 24 包的密封 **Alpha Booster Box**。在 Worthy 的基础上，它还增加了 **Founder Collector Capsule**（头像、卡背、一个 Founder 表情和一个 Founder slab）、Kickstarter 独占的 **Big Bob Commander**，以及包含 3 个表情的 **Big Bob Emote Pack**。

### Apprentice，199 美元 {#apprentice}

![Koin Games 的 Apprentice 档位宣传图，199 美元：两盒密封的 Alpha 补充包、Big Bob Commander、Alpha Alt Art Promo Box、Collector Pass 和 Golden Big Bob Commander](/media/kickstarter/apprentice.webp)

两盒密封补充包，48 包。增加了 Kickstarter 独占的 **Golden Big Bob Commander**、**Golden Big Bob Emote Pack** 和 **Alpha Alt Art Promo Box**。

### Hero，499 美元 {#hero}

![Koin Games 的 Hero 档位宣传图，499 美元：一箱密封的补充包整箱、Alpha Alt Art Promo Box、Alpha Gameboard、两个 Big Bob Commander 和 Van Helsing Golden Slab 宣传卡](/media/kickstarter/hero.webp)

一箱密封的 **Alpha Booster Box Case**，144 包。增加了 **Alpha Gameboard** 和 **Van Helsing Golden Slab Promo**。

### Champion，999 美元 {#champion}

![Koin Games 的 Champion 档位宣传图，999 美元：两箱密封的补充包整箱，以及 Van Helsing 和 Rapunzel 的 Golden Slab 宣传卡](/media/kickstarter/champion.webp)

两箱密封整箱，288 包，附带 **Van Helsing 和 Rapunzel Golden Slab Promo**。

### Icon，2,499 美元 {#icon}

![Koin Games 的 Icon 档位宣传图，2,499 美元：六箱密封的补充包整箱、Van Helsing 和 Rapunzel 的 slab，以及一套 Alternate Art 宣传 slab](/media/kickstarter/icon.webp)

六箱密封整箱，864 包。增加了 **Guaranteed Premium Alternate Art Promo Set**。

### Myth: Winnie-the-Pooh，4,999 美元 {#myth}

![Koin Games 的 Myth: Winnie-the-Pooh 档位宣传图，4,999 美元：密封的补充包整箱、Alternate Art 宣传卡套装，以及一张 Winnie-the-Pooh 宣传 slab 和他的金色表情](/media/kickstarter/myth.webp)

第一个以角色命名的档位。除了 Icon 的全部内容，它还增加了 **Golden Commander Skin**、一个 **Golden Emote** 和 **Serialized Character Profile Promo**。根据其宣传图上的奖励列表，它包含 30 箱密封整箱，4,320 包。

### Legend: Winnie-the-Pooh，9,999 美元 {#legend}

![Koin Games 的 Legend: Winnie-the-Pooh 档位宣传图，9,999 美元：三十箱密封的补充包整箱和两张 Winnie-the-Pooh 宣传 slab，其中一张是金色的](/media/kickstarter/legend.webp)

最高档位：30 箱密封整箱，4,320 包，包含 Myth 的全部内容以及 **Serialized Signature Character Profile Promo**。

## 每个档位都包含什么 {#mei-ge-dang-wei}

- **每个档位**，包括 Worthy：**Alpha Supporter Title** 和**永久的 Origins TCG Collector Pass**。
- **Aspirant 及以上**：**Founder Collector Capsule**（头像、卡背、一个 Founder 表情、一个 Founder slab）、**Big Bob Commander** 及其表情包。
- **Apprentice 及以上**：**Golden Big Bob Commander**、它的表情包和 **Alpha Alt Art Promo Box**。
- **Hero 及以上**：**Alpha Gameboard**。

## Kickstarter 独占 {#du-zhan}

Koin 将两项奖励标为 **Kickstarter Exclusive**：**Big Bob Commander**，从 Aspirant 起每个档位都有；以及 **Golden Big Bob Commander**，从 Apprentice 起。两者各自附带一个包含 3 个表情的表情包。

## 宣传卡和 slab {#xuan-chuan-ka}

较高的档位会增加无法从卡包中开出的宣传卡：Apprentice 起的 **Alpha Alt Art Promo Box**，Hero 起的 **Van Helsing Golden Slab**，Champion 起的 **Van Helsing 和 Rapunzel**，Icon 起的 **Guaranteed Premium Alternate Art Promo Set**，以及 Myth 和 Legend 中带编号的 **Winnie-the-Pooh** 宣传卡。

## 所有奖励都是数字产品 {#shu-zi}

每张宣传图上都有 Koin 的同一句话：“All Kickstarter rewards are a digital product”（所有 Kickstarter 奖励均为数字产品）。根据 Koin 的官方页面，卡包、补充包盒和整箱都是 Steam 库存物品，你可以打开、保持密封或进行交易，而且 Alpha Edition 永远不会再版。每种稀有度的官方开出概率在我们的 [Kickstarter 页面](/zh-cn/kickstarter)上，关于这次众筹的一切，包括日期和来源，都在我们的 [Kickstarter 攻略](/zh-cn/guides/origins-tcg-kickstarter)中。

## 如何支持 {#ru-he-zhi-chi}

我们的 [Kickstarter 页面](/zh-cn/kickstarter)总结了 Alpha Edition 的内容，页面上的按钮会通过我们的推荐链接带你前往众筹页面：如果你从那里支持，Koin Games 会向 OriginsMeta 支付一笔佣金，而你的价格不变。如果你以 VIP 身份预注册过，请使用 Koin 发给你的 VIP 链接：你的 15% 折扣与它绑定。

## 我们还不知道的 {#hai-bu-zhi-dao}

- 众筹何时结束，以及是否有档位限制支持人数。
- 奖励何时到达你的 Steam 库存。`,
  },
  "crimson-cup-coachcrono-wins": {
    title: "CoachCrono 赢得 Origins TCG Crimson Cup：四名决赛选手中有三名意大利人",
    metaTitle: "CoachCrono 赢得 Origins TCG Crimson Cup",
    description:
      "CoachCrono 从败者组一路杀回，在总决赛中击败 SouL，赢得 Origins TCG Crimson Cup 冠军；四名决赛选手中有三名意大利人。这里有他的晋级之路、四名决赛选手的完整卡组，以及整整一周锦标赛的回顾和预选赛的各项数据。",
    summary:
      "CoachCrono 赢得了 Crimson Cup，这是 Origins TCG 迄今为止规模最大的锦标赛：他从败者组杀回，在总决赛中击败 SouL，带走了 1/1 的 Dracula 宣传卡。四名决赛选手中有三名是意大利人：CoachCrono、SouL 和 Felixnxx。下面是他的晋级之路、决赛的卡组，以及一周锦标赛的回顾。",
    highlights: [
      { label: "CoachCrono 夺冠", text: "从败者组杀回，据官方帖子，决赛日战绩 9-3", anchor: "duo-guan" },
      { label: "四人中有三名意大利人", text: "CoachCrono、SouL 和 Felixnxx；第四名决赛选手是 OrdinaryHarry", anchor: "yi-da-li" },
      { label: "总决赛前只输一场", text: "输给了 SouL，而他随后正是击败 SouL 夺冠", anchor: "jin-ji" },
      { label: "每套阵容都有 Pigs", text: "四套阵容都有 Three Not So Little Pigs，三套有 Van Helsing", anchor: "ka-zu" },
      { label: "一周的锦标赛", text: "五场预选赛、双败淘汰的季后赛和全程直播的决赛", anchor: "jin-biao-sai" },
      { label: "仍然缺少", text: "总决赛比分，以及 Koin 的季后赛和决赛数据表", anchor: "hai-bu-zhi-dao" },
    ],
    faq: [
      {
        q: "谁赢得了 Origins TCG Crimson Cup？",
        a: "CoachCrono，2026年10月25日：他从败者组杀回，在总决赛中击败了 SouL。Koin Games 在官方 Discord 上宣布了这一消息，Origins TCG 也在 X 上发了帖。",
      },
      {
        q: "CoachCrono 用哪些卡组赢得了 Crimson Cup？",
        a: "Three Not So Little Pigs、Van Helsing 和 Legion of the Dead，赛制为 Conquest。三份完整卡表及游戏代码都在 OriginsMeta 的 Crimson Cup 页面上。",
      },
      {
        q: "Crimson Cup 的决赛选手有哪些？",
        a: "CoachCrono（第一）、SouL（第二）、Felixnxx（第三）和 OrdinaryHarry（第四）。四人中有三名意大利人：CoachCrono、SouL 和 Felixnxx。",
      },
      {
        q: "CoachCrono 赢得了什么？",
        a: "根据官方冠军宣传图，奖品是 1/1 的 Dracula 宣传卡、两整箱补充包和 1,500 美元。",
      },
    ],
    body: `## CoachCrono 是 Crimson Cup 冠军 {#duo-guan}

恭喜你，Coach。10月25日（周日），[CoachCrono](/zh-cn/u/coachcrono) 赢得了 Crimson Cup，这是 Koin Games 为 Steam Next Fest 那一周收官的锦标赛。Koin Games 的 apix 在官方 Discord 上宣布了这一消息（“Congrats to @CoachCrono for winning our Origins Crimson Cup”），Origins TCG 在 X 上的官方帖子这样总结：他从败者组打上来，“今天战绩 9-3”。

奖品与官方冠军宣传图上的一致：1/1 的 Dracula 宣传卡、两整箱补充包和 1,500 美元。CoachCrono 也是 OriginsMeta 上的 Creator：他的频道和卡组都在他的个人主页上。

## 四名决赛选手中的三名意大利人 {#yi-da-li}

四名选手进入了决赛，其中三名是意大利人：CoachCrono、SouL 和 Felixnxx。第四名是 OrdinaryHarry。在一场对所有人开放、预选赛覆盖美洲、欧洲和亚洲的锦标赛中，这对意大利的 Origins TCG 玩家圈子来说是一个了不起的成绩。

最终排名，来自 Tourney Bot 上的季后赛对阵表和 Koin 的公告：

1. CoachCrono
2. SouL
3. Felixnxx
4. OrdinaryHarry

## 他的晋级之路 {#jin-ji}

10月24日（周六）的季后赛采用双败淘汰、三局两胜：输一场掉入败者组，输两场就被淘汰。CoachCrono 在胜者组赢下了前六场比赛，其中一场的对手是另一位 OriginsMeta 创作者 agraveinstream，随后在半决赛中以 0-2 输给了 SouL。从那以后他再也没输过：2-1 击败 eotboltyou 进入四强，接着在决赛中 2-0 击败 OrdinaryHarry、2-0 击败 Felixnxx，并在总决赛中战胜了此前一场未输的 SouL。

另一边，SouL 在胜者组一路不败，在胜者组决赛中 2-1 击败 Felixnxx。Felixnxx 则在另一场半决赛中 2-1 击败了 OrdinaryHarry。完整的晋级过程，一场一场都在我们的[季后赛对阵表](/zh-cn/analytics/crimson-cup/playoffs)中。

## 决赛的卡组 {#ka-zu}

Koin 在决赛日公布了四名决赛选手的卡表：按照规则，从前 4 名开始卡表会公开。CoachCrono 的夺冠阵容：

- [Three Not So Little Pigs](/zh-cn/cards/three-not-so-little-pigs)：Bullseye、Glinda、Golden Egg、Guy of Gisborne、Mind Palace、Mummy、Obliterate、Reinforcements、Sandman、Stroke of Midnight、Three Blind Mice、Trash for Treasure；
- [Van Helsing](/zh-cn/cards/van-helsing)：Ali Baba、Baby Bear、Bridge Troll、Dark Omen、First Aid、Forbidden Knowledge、Phuong Hoang、Puck、Searing Light、Shahrazad、Spellbook、Tin Woodman；
- [Legion of the Dead](/zh-cn/cards/legion-of-the-dead)：Asanbosam、Baby Bear、Boogeyman、Bridge Troll、Dark Omen、En Passant、Golden Egg、Morgiana、Mummy、Obliterate、Paul Bunyan、Trash for Treasure。

其他阵容：SouL 带了 Merlin、Mulan 和 Three Not So Little Pigs；Felixnxx 带了 Van Helsing、Legion of the Dead 和 Three Not So Little Pigs；OrdinaryHarry 带了 Mulan、Van Helsing 和 Three Not So Little Pigs。

12 份卡表中的几个数字。四套阵容都有 Three Not So Little Pigs，三套有 Van Helsing，两套有 Legion of the Dead 和 [Mulan](/zh-cn/cards/mulan)，一套有 [Merlin](/zh-cn/cards/merlin)：其余六张传说卡都没有进入决赛。[Baby Bear](/zh-cn/cards/baby-bear) 是最常见的卡牌（12 副卡组中有 7 副），其次是 Golden Egg、Mind Palace、Obliterate 和 Tin Woodman（各 6 副）。完整卡表、游戏代码和卡组构筑器链接都在我们的 [Crimson Cup 页面](/zh-cn/analytics/crimson-cup#finals)上。

## 锦标赛回顾 {#jin-biao-sai}

用 apix 的话说，Crimson Cup 是 Koin Games 有史以来规模最大的锦标赛：10月19日至22日之间进行了五场对所有人开放的预选赛（AMER #1、EMEA #1、AMER #2、APAC 和 EMEA #2），每场晋级 32 人，另有 96 个外卡名额，10月24日进行 256 人的季后赛，10月25日进行决赛，全程直播。赛制为 Conquest：三副卡组，每两副之间至少有 8 张不同的独有卡牌，设有禁用阶段，卡表在前 4 名之前不公开。奖励总价值 10,000 美元。详细规则见我们的 [Crimson Cup 规则](/en/news/crimson-cup-format-check-in)。

在 Koin 公布了官方数据表的四场预选赛中，Van Helsing 始终是被禁用最多的传说卡（从 AMER #1 的 44.4% 到 EMEA #2 的 55.1%），Three Not So Little Pigs 是被带得最多的，Baby Bear 是使用最多的卡牌。决赛呈现了同样的环境：每套阵容都有 Pigs，三套有 Van Helsing，12 副卡组中有 7 副带 Baby Bear。所有预选赛的数据都在我们的 [Crimson Cup 页面](/zh-cn/analytics/crimson-cup)上。

## 我们还不知道的 {#hai-bu-zhi-dao}

- 总决赛的比分：Tourney Bot 上没有结果，Koin 也没有写；官方帖子只给出了当天的 9-3。
- 季后赛和决赛的数据表（禁用、带入的卡组、使用最多的卡牌）：Koin 在预选赛之后于官方 Discord 公布了这些数据，但季后赛和决赛的还没有。数据一出，就会放到我们的 Crimson Cup 页面上。`,
  },
  "crimson-cup-meta-report-emea-1-amer-2": {
    title: "Crimson Cup 环境报告：Van Helsing 仍是禁用最多的传说卡，King Arthur 在欧洲和美洲待遇迥异",
    metaTitle: "Origins TCG Crimson Cup：EMEA #1 与 AMER #2 数据",
    description:
      "Origins TCG Crimson Cup 的 EMEA #1 和 AMER #2 预选赛官方数据：Van Helsing 的禁用率分别为 51.1% 和 48.4%，King Arthur 在欧洲只有 6.3%，在美洲却达到 24%。所有预选赛并排对比。",
    summary:
      "Koin Games 公布了 Crimson Cup 另外两场预选赛 EMEA #1 和 AMER #2 的官方数据。Van Helsing 再次成为禁用最多的传说卡（51.1% 和 48.4%），Three Not So Little Pigs 依然是被带得最多的，Baby Bear 依然是使用最多的卡牌。新的变化来自 King Arthur：它在欧洲的禁用率为 6.3%，在美洲却是 24%。我们的 Crimson Cup 页面现在把所有预选赛并排对比。",
    highlights: [
      { label: "Van Helsing，处处被禁", text: "三场预选赛中禁用最多，EMEA #1 为 51.1%，AMER #2 为 48.4%", anchor: "jin-yong" },
      { label: "King Arthur 区分了两个赛区", text: "欧洲禁用率 6.3%，美洲两场预选赛为 22.7% 和 24%", anchor: "king-arthur" },
      { label: "Robin Hood 开始让人忌惮", text: "从 AMER #1 的 11.8% 升到接近五分之一", anchor: "robin-hood" },
      { label: "Pigs 依然被带得最多", text: "约占四分之一的卡组，禁用率每次都略有上升", anchor: "dai-ru" },
      { label: "Baby Bear 三场都排第一", text: "50.1% 和 46.1%；Bagheera 和 Stroke of Midnight 进入前 20", anchor: "ka-pai" },
      { label: "所有预选赛并排对比", text: "我们 Crimson Cup 页面的新栏目", anchor: "ye-mian" },
    ],
    faq: [
      {
        q: "在 Crimson Cup 各场预选赛中，哪张传说卡被禁用最多？",
        a: "Van Helsing，在三场有官方数据的预选赛中都是如此：根据 Koin Games 的数据，AMER #1 为 44.4%，EMEA #1 为 51.1%，AMER #2 为 48.4%。Merlin 每次都排第二（42.2%、48.6%、47.5%）。",
      },
      {
        q: "Crimson Cup 的环境在欧洲和美洲有区别吗？",
        a: "基本没有：被禁用和被带入的传说卡相同，Baby Bear 在各地都是使用最多的卡牌。例外是 King Arthur，它在 EMEA #1 的禁用率为 6.3%，而在美洲两场预选赛中为 22.7% 和 24.0%。",
      },
      {
        q: "在哪里可以看到 Crimson Cup 每场预选赛的数据？",
        a: "在我们 Analytics 中的 Crimson Cup 页面：每场预选赛一个标签页，有 Koin 的数据表和与天梯的对比，还有一个把所有预选赛并排对比的栏目。",
      },
    ],
    body: `## 又两场预选赛，同样的数据表 {#shu-ju}

在 EMEA #1（10月20日）和 AMER #2（10月21日）之后，Koin Games 在官方 Discord 上公布了与第一场预选赛之后相同的两张数据表：每张传说卡在禁用阶段的表现，以及提交的卡组中使用最多的 20 张卡牌。五场预选赛已经进行了三场，现在可以对比这些数字了：哪些从一场预选赛延续到下一场，哪些在欧洲和美洲之间有所不同。第一场 AMER #1 的数据，见我们 [10月20日的环境报告](/zh-cn/news/crimson-cup-meta-report-amer-1)。

## 三场中三次：Van Helsing 第一，Merlin 第二 {#jin-yong}

禁用率是指一张传说卡在被对手于禁用阶段看到的次数中，被禁用的比例（卡表在前 4 名之前不公开，所以禁用时你只能看到传说卡：[规则](/en/news/crimson-cup-format-check-in#decklists)）。

| 传说卡 | AMER #1 | EMEA #1 | AMER #2 |
|---|---|---|---|
| Van Helsing | 44.4% | 51.1% | 48.4% |
| Merlin | 42.2% | 48.6% | 47.5% |
| Three Not So Little Pigs | 32.8% | 34.9% | 36.1% |
| Dorothy | 23.1% | 10.0% | 33.3% |
| King Arthur | 22.7% | 6.3% | 24.0% |
| Robin Hood | 11.8% | 19.6% | 18.6% |
| Mulan | 20.3% | 15.3% | 14.0% |
| Legion of the Dead | 19.2% | 15.4% | 10.6% |
| Queen of Hearts | 21.0% | 8.0% | 12.0% |
| Dracula | 14.1% | 14.5% | 9.2% |
| Wicked Stepmother | 11.1% | 0% | 8.3% |

Van Helsing 在 EMEA #1 的 272 次中被禁用 139 次，在 AMER #2 的 186 次中被禁用 90 次：在欧洲超过半数。Merlin 在三场预选赛中都排第二，尽管它出现在不到十分之一的卡组中。Dorothy 和 Wicked Stepmother 在每场预选赛中于禁用阶段被看到的次数都不到 30 次（Dorothy 在 AMER #2 只有 9 次）：它们的数字波动很大，说明不了太多。

## King Arthur：在美洲被禁，在欧洲几乎没人禁 {#king-arthur}

各场预选赛之间差距最大的是 King Arthur：在 AMER #1 的 66 次中被禁用 15 次（22.7%），在 EMEA #1 的 63 次中被禁用 4 次（6.3%），在 AMER #2 的 75 次中被禁用 18 次（24.0%）。样本量相近，所以这不是噪声：在美洲的两场预选赛中，玩家大约每四次禁一次，在欧洲则几乎从不禁用。Queen of Hearts 呈现出方向相同但较小的差距（美洲 21.0% 和 12.0%，欧洲 8.0%）。我们的解读：美洲玩家更忌惮 King Arthur 卡组；EMEA #2 将告诉我们欧洲的看法是否不同。

## Robin Hood 不再是最不受忌惮的 {#robin-hood}

AMER #1 之后，Robin Hood 是被看到至少 30 次的传说卡中禁用最少的（11.8%）。在接下来的两场预选赛中，它几乎每五次就被禁一次：EMEA #1 的 102 次中被禁 20 次，AMER #2 的 43 次中被禁 8 次。现在最不受忌惮的变成了其他传说卡：欧洲的 King Arthur（6.3%），AMER #2 的 Dracula（9.2%）和 Legion of the Dead（10.6%）。Legion 的禁用率一次比一次低（19.2%、15.4%、10.6%），但它仍然出现在大约十分之一的卡组中。

## Pigs 被带得最多，禁用率每次都略有上升 {#dai-ru}

Koin 数据表中带有各传说卡的卡组占比：

| 传说卡 | AMER #1 | EMEA #1 | AMER #2 |
|---|---|---|---|
| Three Not So Little Pigs | 23.3% | 23.4% | 24.0% |
| Van Helsing | 18.7% | 19.7% | 20.1% |
| Legion of the Dead | 9.3% | 9.7% | 9.8% |
| Merlin | 9.8% | 9.7% | 9.0% |
| Dracula | 7.4% | 5.8% | 7.2% |
| Mulan | 6.7% | 8.3% | 7.0% |
| King Arthur | 6.4% | 5.7% | 6.5% |
| Robin Hood | 7.2% | 7.7% | 6.5% |
| Queen of Hearts | 6.5% | 6.7% | 6.5% |
| Dorothy | 3.2% | 2.3% | 2.2% |
| Wicked Stepmother | 1.5% | 0.9% | 1.2% |

Three Not So Little Pigs 在每场预选赛中都出现在接近四分之一的卡组中（EMEA #1 216 副，AMER #2 214 副），而它的禁用率每次都在上升：32.8%、34.9%、36.1%。Pigs 和 Van Helsing 加起来超过了卡组总数的十分之四。其他传说卡的排名几乎没有变化：这届锦标赛的环境很稳定。

## 卡牌：Baby Bear 第一，15 张卡始终在前 20 {#ka-pai}

包含该卡牌的卡组占全部提交卡组的比例，按 Koin 公布的数据，以 AMER #2 的顺序排列。短横线表示该卡牌不在那场预选赛的前 20 中：并不是零，我们也不做估计。

| # | 卡牌 | AMER #2 | EMEA #1 | AMER #1 |
|---|---|---|---|---|
| 1 | Baby Bear | 46.1% | 50.1% | 47.2% |
| 2 | Mind Palace | 33.8% | 33.0% | 31.7% |
| 3 | Spellbook | 32.5% | 32.5% | 32.4% |
| 4 | Roo | 31.3% | 32.6% | 33.7% |
| 5 | Trash for Treasure | 29.0% | 31.0% | 29.9% |
| 6 | Golden Egg | 27.9% | 29.3% | 30.2% |
| 7 | Ali Baba | 26.9% | 28.8% | 28.2% |
| 8 | Scarecrow | 25.9% | 25.6% | 22.1% |
| 9 | Dark Omen | 25.7% | 28.7% | 27.4% |
| 10 | Impundulu | 24.7% | 21.1% | 22.3% |
| 11 | Bagheera | 23.5% | 22.7% | — |
| 12 | Tin Woodman | 23.3% | 25.4% | 21.6% |
| 13 | Sandman | 23.2% | 22.8% | 23.9% |
| 14 | Mummy | 22.2% | 26.6% | 24.9% |
| 15 | Bullseye | 21.8% | — | 21.6% |
| 16 | Defense Matrix | 21.2% | — | 22.1% |
| 17 | Forbidden Knowledge | 21.1% | 23.2% | 22.3% |
| 18 | En Passant | 21.0% | 23.5% | 21.7% |
| 19 | Shahrazad | 20.8% | — | 20.3% |
| 20 | Stroke of Midnight | 20.5% | 23.1% | — |

Baby Bear 在三场预选赛中都是使用最多的卡牌，在欧洲出现在一半的卡组中（50.1%）。Spellbook 纹丝不动（32.4%、32.5%、32.5%）。有十五张卡在每场预选赛中都进入了前 20。Bagheera 和 Stroke of Midnight 在 EMEA #1 进入前 20，并在 AMER #2 保持住了；EMEA #1 的前 20 中还有 Obliterate（23.8%）、Jekyll（21.2%）和 Reinforcements（21.0%），它们不在 AMER #2 的表中。

## 这对 APAC 和 EMEA #2 意味着什么 {#xia-yi-chang}

最后两场预选赛 APAC 和 EMEA #2 于 10月22日进行。我们的解读：

- Van Helsing 和 Merlin 在各地几乎每两次就被禁一次：带它们的人应该准备好用另外两副卡组来打；
- Pigs 是被带得最多的传说卡，禁用率也一次比一次高：带的人越多，越容易吸引禁用；
- 在欧洲，King Arthur 到目前为止几乎从未被禁：如果 EMEA #2 证实这一点，它就是那里最有可能留在场上的传说卡。

## 所有预选赛并排对比 {#ye-mian}

我们的 [Crimson Cup 页面](/zh-cn/analytics/crimson-cup)新增了一个栏目，[预选赛对比](/zh-cn/analytics/crimson-cup#across)：禁用率、带入的卡组和使用最多的卡牌，每场预选赛一列，既有汇总，也有每场之间的变化。每场预选赛的页面保持不变，仍有与天梯的对比；卡牌页面，比如 [King Arthur](/zh-cn/cards/king-arthur) 和 [Baby Bear](/zh-cn/cards/baby-bear)，会显示最近一场预选赛的数据。

## 数据来源 {#lai-yuan}

- Koin Games 在 EMEA #1 之后（2026年10月21日查阅）和 AMER #2 之后（2026年10月22日查阅）于[官方 Discord](https://discord.gg/originstcg) 上公布的数据表。
- AMER #1 的数据表于 2026年10月20日查阅，见我们的[第一篇环境报告](/zh-cn/news/crimson-cup-meta-report-amer-1)。`,
  },
  "crimson-cup-meta-report-amer-1": {
    title: "Crimson Cup 环境报告：AMER #1 中 Van Helsing 禁用最多，Pigs 被带得最多",
    metaTitle: "Origins TCG Crimson Cup 环境报告：AMER #1 禁用",
    description:
      "Origins TCG Crimson Cup AMER #1 预选赛的 Koin 官方数据：Van Helsing 禁用率 44.4%，Pigs 出现在 168 副卡组中，Baby Bear 出现在 47.2% 的卡组里，还有锦标赛与天梯之间的差距。",
    summary:
      "Koin Games 公布了 Crimson Cup 的第一批官方数据，来自 AMER #1 预选赛：哪些传说卡被禁用、玩家带了哪些传说卡，以及使用最多的卡牌。Van Helsing 是禁用最多的（44.4%），Three Not So Little Pigs 是被带得最多的（168 副卡组），Baby Bear 出现在 47.2% 的卡组中。所有数字，按预选赛逐场并与天梯对比，都在我们新的 Crimson Cup 页面上。",
    highlights: [
      { label: "Van Helsing，必禁之选", text: "在被看到的次数中有 44.4% 被禁，Merlin 以 42.2% 紧随其后", anchor: "jin-yong" },
      { label: "Pigs 被带得最多", text: "168 副卡组，占提交卡组的 23.3%，禁用率仍有 32.8%", anchor: "dai-ru" },
      { label: "Robin Hood，最不受忌惮", text: "禁用率只有 11.8%，却是天梯中最强的之一", anchor: "robin-hood" },
      { label: "Baby Bear 出现在近半卡组中", text: "47.2%，其后是 Roo、Spellbook 和 Mind Palace", anchor: "ka-pai" },
      { label: "锦标赛与天梯", text: "Pigs 和 Van Helsing 的带入率高于天梯使用率，Legion 则相反", anchor: "tian-ti" },
      { label: "Crimson Cup 专属页面", text: "Koin 的数据按预选赛逐场呈现，在 Analytics 和卡牌页面上", anchor: "ye-mian" },
    ],
    faq: [
      {
        q: "Crimson Cup 中哪张传说卡被禁用最多？",
        a: "Van Helsing：根据 Koin Games 的官方数据，在 2026年10月19日的 AMER #1 预选赛中，对手在 216 次中禁用了它 96 次（44.4%）。其后是 Merlin（42.2%）和 Three Not So Little Pigs（32.8%）。",
      },
      {
        q: "Crimson Cup 中使用最多的卡牌是哪些？",
        a: "Baby Bear，出现在 AMER #1 提交卡组的 47.2% 中，其后是 Roo（33.7%）、Spellbook（32.4%）、Mind Palace（31.7%）和 Golden Egg（30.2%）。Koin 公布了前 20 名。",
      },
      {
        q: "Crimson Cup 的卡表公开吗？",
        a: "暂时不公开：卡表在前 4 名之前都不公开。Koin 公布的是汇总数据（禁用、传说卡和使用最多的卡牌），我们在 Analytics 的 Crimson Cup 页面上按预选赛逐场整理。",
      },
    ],
    body: `## Koin 公布的数据 {#shu-ju}

在 10月19日的第一场 Crimson Cup 预选赛 AMER #1 之后，Koin Games 在官方 Discord 上公布了两张数据表：每张传说卡在禁用阶段的表现，以及提交的卡组中使用最多的卡牌。这些是汇总数据：卡表在前 4 名之前不公开（[规则](/en/news/crimson-cup-format-check-in#decklists)），所以看不到单份卡表，但它们说明了玩家忌惮什么、信任什么。我们把它们和天梯数据放在一起，做成了一个新页面：[Crimson Cup 数据](/zh-cn/analytics/crimson-cup)。

## 禁用：Van Helsing 第一，Merlin 紧随其后 {#jin-yong}

在 Crimson Cup 中，你只能看到对手的三张传说卡，然后禁掉他们的一副卡组。禁用率是指一张传说卡在被对手于禁用阶段看到的次数中，被禁用的比例。

| 传说卡 | 禁用率 | 被禁 / 被看到 | 卡组数 | 最远轮次 |
|---|---|---|---|---|
| Van Helsing | 44.4% | 96/216 | 135 | 4 |
| Merlin | 42.2% | 38/90 | 71 | 4 |
| Three Not So Little Pigs | 32.8% | 86/262 | 168 | 4 |
| Dorothy | 23.1% | 6/26 | 23 | 4 |
| King Arthur | 22.7% | 15/66 | 46 | 4 |
| Queen of Hearts | 21.0% | 13/62 | 47 | 4 |
| Mulan | 20.3% | 13/64 | 48 | 4 |
| Legion of the Dead | 19.2% | 19/99 | 67 | 4 |
| Dracula | 14.1% | 9/64 | 53 | 4 |
| Robin Hood | 11.8% | 8/68 | 52 | 4 |
| Wicked Stepmother | 11.1% | 1/9 | 11 | 3 |

Van Helsing 几乎每两次就被禁一次。Merlin 是个意外：被带的次数少得多（71 副卡组），但只要出现，就有 42.2% 的时候被禁，尽管它在天梯中的胜率只有 48.1%。十一张传说卡中有十张在第 4 轮（32 名晋级者的那一轮）有卡组：只有 Wicked Stepmother 止步于第 3 轮。

## Pigs 被带得最多 {#dai-ru}

Three Not So Little Pigs 出现在 168 副卡组中，占 Koin 数据表所统计卡组的 23.3%：几乎每四副卡组就有一副，超过任何其他传说卡。它的禁用率仍有 32.8%，所以带它的人常常要靠另外两副卡组取胜。其后是 Van Helsing，135 副卡组（18.7%），然后是 Merlin（71）和 Legion of the Dead（67）；垫底的是 Dorothy（23）和 Wicked Stepmother（11）。

## Robin Hood，最不受忌惮 {#robin-hood}

在被看到至少 30 次的传说卡中，Robin Hood 被禁用得最少：68 次中被禁 8 次，11.8%。然而在天梯中它是最强的三张之一：胜率 60.6%，与 Pigs（60.7%）和 Van Helsing（59.8%）不相上下，而在我们 [10月19日的环境报告](/en/news/meta-report-2026-10-19#triangle)中，它正是克制 Van Helsing 的那一张。在锦标赛中它被带得较少（52 副卡组，7.2%），而且几乎从未被禁。我们的解读：目前它是最常留在场上的传说卡。

## 出现在近半卡组中的卡牌 {#ka-pai}

包含该卡牌的卡组占全部提交卡组的比例，按 Koin 公布的数据：统计的是所有报名者，而不只是打过比赛的人。

| # | 卡牌 | 卡组占比 | 卡组数 |
|---|---|---|---|
| 1 | Baby Bear | 47.2% | 341 |
| 2 | Roo | 33.7% | 244 |
| 3 | Spellbook | 32.4% | 234 |
| 4 | Mind Palace | 31.7% | 229 |
| 5 | Golden Egg | 30.2% | 218 |
| 6 | Trash for Treasure | 29.9% | 216 |
| 7 | Ali Baba | 28.2% | 204 |
| 8 | Dark Omen | 27.4% | 198 |
| 9 | Mummy | 24.9% | 180 |
| 10 | Sandman | 23.9% | 173 |
| 11 | Impundulu | 22.3% | 161 |
| 12 | Forbidden Knowledge | 22.3% | 161 |
| 13 | Scarecrow | 22.1% | 160 |
| 14 | Defense Matrix | 22.1% | 160 |
| 15 | En Passant | 21.7% | 157 |
| 16 | Bullseye | 21.6% | 156 |
| 17 | Tin Woodman | 21.6% | 156 |
| 18 | Reinforcements | 21.3% | 154 |
| 19 | Obliterate | 20.9% | 151 |
| 20 | Shahrazad | 20.3% | 147 |

Baby Bear 在天梯中已经是 0.7 补丁使用最多的卡牌，在锦标赛中更是出现在近一半的卡组里。Koin 只公布前 20 名：其他卡牌不在表中，我们也不做估计。

## 锦标赛与天梯 {#tian-ti}

与天梯相比，也就是在 0.7 补丁上用 OriginsMeta Tracker 记录的对局（10月20日查阅），这些差距说明了玩家在关键时刻信任什么：

- **Pigs 和 Van Helsing** 在锦标赛中被带的比例高于它们在天梯中的使用率：分别是 23.3% 的卡组对比 17.4% 的天梯出场率，以及 18.7% 对比 13.2%。
- **Legion of the Dead** 则相反：天梯 15.3%，锦标赛卡组 9.3%；Dracula 是 10.6% 对比 7.4%。
- 卡牌方面，**Obliterate**（天梯 34.9%，锦标赛 20.9%）、**Golden Egg** 和 **Mummy** 下降最多；**Shahrazad** 和 **Scarecrow** 上升。两种统计方式不同（提交的卡组与记录的对局），所以更适合把卡牌互相比较，而不是只看单个差距。

## 这对接下来的预选赛意味着什么 {#xia-yi-chang}

我们对 EMEA #1、AMER #2、APAC 和 EMEA #2 的解读：

- 带 Van Helsing 或 Pigs 就要做好被禁的准备，Van Helsing 几乎每两次就会被禁一次：第三副卡组和前两副同样重要；
- Robin Hood 很少被禁，而且在天梯中克制 Van Helsing：它是最有可能留在场上的传说卡；
- Merlin 吸引的禁用远超它在天梯中的成绩：放进三副卡组的组合里，它可以替你的另外两副卡组挡下禁用。

## Crimson Cup 专属页面 {#ye-mian}

从今天起，Analytics 新增了一个 [Crimson Cup 页面](/zh-cn/analytics/crimson-cup)，按预选赛逐场展示 Koin 的官方数据：禁用率、卡组数、使用最多的卡牌以及与天梯的对比。传说卡和最常用卡牌的页面也会显示它们在 Crimson Cup 中的数据，比如 [Van Helsing](/zh-cn/cards/van-helsing) 和 [Baby Bear](/zh-cn/cards/baby-bear)。每当 Koin 公布一场预选赛的数据，我们就会补充上去。

## 数据来源 {#lai-yuan}

- Koin Games 在 AMER #1 预选赛之后于[官方 Discord](https://discord.gg/originstcg) 上公布的数据表，2026年10月20日查阅。
- 天梯：在 0.7 补丁上用 OriginsMeta Tracker 记录的对局，普通对局和排位赛合计，2026年10月20日在我们的 [Crimson Cup 页面](/zh-cn/analytics/crimson-cup)上查阅。`,
  },
  "soul-crimson-cup-interview": {
    title: "与 Crimson Cup 决赛选手 SouL 聊聊：克制 Van Helsing 的阵容和 Origins TCG 的未来",
    metaTitle: "SouL 专访：Origins TCG Crimson Cup 决赛选手",
    description:
      "Origins TCG Crimson Cup 亚军 SouL 讲述他为击败 Van Helsing 而打造的 Pigs、Mulan 和 Merlin 阵容，聊聊 Origins TCG 的未来，并附上他的三份完整卡表和可以直接复制的游戏代码。",
    summary:
      "SouL 在 Crimson Cup 获得亚军，只在总决赛中被 CoachCrono 拦下。在这次对谈中，他讲述了自己和 Nimer、Lord Von 一起为击败 Van Helsing 打造的阵容，为什么他认为 Merlin 需要削弱，以及为什么 Origins TCG 具备成长所需的一切。他的三份卡表现已成为一套锦标赛卡组，游戏代码可以直接复制。",
    faq: [
      {
        q: "SouL 在 Crimson Cup 用了哪些卡组？",
        a: "Three Not So Little Pigs、Mulan 和 Merlin，赛制为 Conquest。这三份卡表由 Koin Games 在决赛日公布，现已作为锦标赛卡组收录在 OriginsMeta 上，游戏代码可以直接复制。",
      },
      {
        q: "SouL 为什么选择 Pigs、Mulan 和 Merlin？",
        a: "为了击败 Van Helsing，在他看来那是环境中的顶级卡组：一副快攻、一副中速和一副控制，都调整成了以组合技的方式来打。这个思路来自 Nimer，和 Lord Von 一起测试，再由 SouL 打磨完善。",
      },
      {
        q: "SouL 认为他阵容中最强的是哪副卡组？",
        a: "Merlin：三副中最稳定的一副，也是他最喜欢的，“绝对需要削弱”。在他看来最弱的是 Mulan，整个锦标赛中对手从来没有禁过它。",
      },
    ],
    body: `SouL 是进入 [Crimson Cup](/zh-cn/analytics/crimson-cup) 决赛的**三名意大利人之一**，这是 Origins TCG 迄今为止规模最大的锦标赛：他在胜者组一路不败，只在总决赛中输给了 [CoachCrono](/zh-cn/news/crimson-cup-coachcrono-wins)。他在 OriginsMeta 上拥有 Pro 身份：他的频道和卡组都在[他的个人主页](/zh-cn/u/soulontwitch)上。

我们因为其他竞技游戏相识多年，所以这与其说是一次采访，不如说是两个爱好者之间的聊天。对谈录制于决赛刚结束的那几天，正好是 [Alpha Edition Kickstarter](/zh-cn/kickstarter) 上线的那一天。提问者是 Luigi “[Davdas](/zh-cn/authors/davdas)” Ragoni。

SouL 的三份卡表，也就是 Koin Games 在决赛日公布的那三份，现在已成为一套[锦标赛卡组](/zh-cn/decks/tournament/soul-crimson-cup-lineup)：**你可以在下文找到它们，游戏代码可以直接复制**。

![SouL，Crimson Cup 决赛选手，OriginsMeta 上的 Pro](/media/news-soul-photo.webp)

## 余温犹在的锦标赛 {#jin-biao-sai}

**Davdas:** 你好 SouL，在游戏圈里我们的路交汇过那么多次，这次能再见到你真的很开心，而且是在你取得了一个很棒的成绩之后：你打进了一款全新游戏的第一场锦标赛的决赛。感觉怎么样？

**SouL:** 你好 Luigi！这有点像回到了我们以前经常碰面的那些老游戏的时候，因为那些也是竞技类的数字游戏。

这些年我更多转向了实体卡牌，但 **Origins 把我带回了当年在线上游戏里比赛的日子**。

**Davdas:** 我们会聊聊你的卡表和你的选择，也会聊聊这款游戏，因为幕布目前只拉开了一半：我想往后面看一看，想象一下它能变成什么样，对我们和对你来说都是。但首先，趁着热乎，就在比赛结束几个小时之后：这场锦标赛怎么样？整个活动、持续时间、比赛本身？

**SouL:** 在我看来非常好，毕竟这是一家刚进入这个行业的公司组织的第一场锦标赛，而且就在今天，我们录制的这一天，他们正式开启了 Kickstarter：我们正处在一款还没正式推出就已经非常成功的游戏的起点。

除了一些所有玩家都知道的小技术问题，比如因为人太多、比赛太多导致机器人变慢，整体真的很好。参赛的有很多有意思的名字，有知名的国际选手，有 Thijs 这种级别的 Hearthstone 主播，还有一批扎实的意大利卡牌玩家。

我们可以直接说：**前 4 名的四个位置里，我们意大利人拿下了三个**。这非常了不起。里面有我认识的人，有我认为很强的人，再加上我自己的成绩，我会说结果非常好。

[![Koin Games 官方的 Crimson Cup 宣传图：预选赛、季后赛、决赛和 10,000 美元奖励](/media/news-crimson-cup.webp)](/zh-cn/analytics/crimson-cup)

## Origins TCG 在意大利 {#yi-da-li}

**Davdas:** 这对我们国家来说是一次巨大的成功：它把人们聚在一起，也让 Origins 更强大，而 Origins 现在才刚开始走向海外市场，走向世界上的每一个国家。对于这样一款游戏，你对意大利市场有什么期待？意大利玩家能让它成为一款头部游戏吗？

**SouL:** 我觉得可以。有意思的是，我们一直都是**欧洲最活跃的社区之一**，至少在线上卡牌游戏里是这样。

直到今天，我们在 Magic: The Gathering Online 上仍然拥有最大的社区之一，在 Hearthstone 上，意大利社区也一直是最大的之一，这些年我们出了很多人才、很多优秀的选手，我就不一一列举了，还有很多大牌内容创作者。没有哪一款数字卡牌游戏在我们国家不火的。

在我看来 Origins 完全有机会：如果你愿意这么比较的话，**它一点也不输给黄金时代的 Hearthstone**。时代当然变了，但我相信很多人都能享受这款游戏。事实上这已经很明显了：已经有很多人在享受它了。没必要假装不是这样。

## 阵容：Pigs、Mulan 和 Merlin {#zhen-rong}

> “7 轮中有 6 轮，我遇到的对手都带了 Van Helsing：我只要不禁它，就总能把他们碾过去。”

**Davdas:** 希望如此。你也知道，我自己和 Blizzard、和 Hearthstone 本身有一段特别的渊源，我看到了一些相似之处。我们跟读者直说吧：这更像是朋友之间的聊天，而不是采访。

不过我不想跳过锦标赛：我们先聊卡表，然后再回到 Origins 会变成什么、我们有什么期待。你做了一个大胆的选择，因为你带了 Three Not So Little Pigs、Mulan 和 Merlin，三副截然不同的卡组：一副快攻、一副中速和一副控制。从你这几周的思考和测试来看，为什么是这三份卡表？

**SouL:** 没错。我先说实话：这个阵容的思路我没什么功劳，因为实际上是我的两个朋友测试出来的。他们一起练习，是两位都打得很好的意大利选手：**Nimer 和 Lord Von**。

我们选这几副卡组，是因为正如你说的，从定位上看它们分别是快攻、中速和控制，但**我们按照把它们变成组合技卡组的思路做了修改**。我们的目标是**治疗流 Van Helsing，我们认为它是环境中的顶级卡组**，它也是我在预选赛中用来晋级、进入周六邀请赛的卡组。

我当时带的是一套纯控制加治疗的阵容，有 Van Helsing，另外几副卡组看起来像别的东西，其实是没有 Van Helsing 的 Van Helsing 治疗卡组。所以我想：大家会借鉴我的做法，而且有这个想法的不只我一个，所以锦标赛里会满是 Van Helsing。结果我们判断对了。

[![Van Helsing，Crimson Cup 上需要击败的卡组：SouL 的阵容就是为碾压它而打造的](/cards/cover/van-helsing.webp)](/zh-cn/cards/van-helsing)

### Merlin：更持续的伤害，更少依赖 Obliterate {#merlin}

最初的想法来自 Nimer。我知道之后跟他说：我觉得你完全是对的，给我看看你的卡组。我看了他的卡组，做了一些改动。

比如 Merlin，他原来的构筑有点“卡手”，怎么说呢：它缺少一种多打出一点伤害的手段，**只能指望连续打出两张 Obliterate**。我不喜欢这种东西，因为如果你的两张 Obliterate 都在卡组最底下……那你就输了！

所以**我加入了 Puck、Jekyll 和 First Aid**，这样就有了帮你控制场面的治疗，而治疗配合 Puck 又能打到对手，帮你把对局收尾。

### Pigs：用 Glinda 和 Sandman 铺出巨型场面 {#pigs}

Three Not So Little Pigs 是三副中组合技成分最少的，因为它打得相当快攻，但这副卡组的目的，尤其是对 Van Helsing 时，是**把资源留在手上，在对手揭示时打出 Glinda 和 Sandman**。

然后你在一个回合里铺满场面，也许是两张 Reinforcements 加上其他 1 法力法术，这副卡组里多的是这种牌，以便**在几个回合里触发 Glinda 五次、六次、七次**，铺出一个巨型场面。通常你会在对手只有 7 法力的时候这么做，这样他们当然就没法用 Forbidden Knowledge 来应对。

这个选择非常成功：7 轮中有 6 轮，我遇到的对手都带了 Van Helsing，所以我只要不禁它，就总能把他们碾过去。除了一轮之外，我每轮都是 2-0 获胜，那一轮我 2-1 赢下，因为对手没有带 Van Helsing：那是我打过的唯一一场胶着的三局两胜。其他的我都是一边倒地赢下来的。

## SouL 的三份卡表 {#ka-biao}

{{decklists}}

## 最好的卡组和需要改的卡组 {#ka-zu}

> “这个 Merlin 不可能输：它绝对需要削弱。”

**Davdas:** 撇开只能说明部分问题的数据，也撇开你手握卡牌时的感觉，如果你允许我这么说的话：哪副卡组表现最好，三副中你会改哪一副？

**SouL:** 说实话，**三副都表现得非常好**。没有哪副卡组掉链子，就连我后来输给 Crono 的决赛也是。

最糟糕的一场失利是 Mulan 的，它输给了 Crono 的 Van Helsing，这本不该发生：我们就是要击败 Van Helsing，而且在瑞士轮最后一轮我恰好就是对上 Crono，2-0 赢了他，把他的 Van Helsing 碾了过去。决赛五局三胜的第一局，我对 Van Helsing 输了，因为出现了一组对我的阵容来说非常不走运的地点组合。

三副卡组都没有发挥失常。我大概唯一不太想要的是 Mulan：他们经常禁我的 Pigs，经常禁我的 Merlin，**却从来没禁过 Mulan**。所以它可能是三副中最弱的，但它补全了这套组合技阵容的最后一环。

**最好的卡组一定是 Merlin**：它不仅是我在游戏里最喜欢的卡组，也绝对是所有卡组中最稳定的。这个 Merlin 不可能输，在我看来它绝对需要削弱：它强得离谱。

[![Merlin，SouL 最喜欢的卡组，在他看来也是阵容中最稳定的一副](/cards/cover/merlin.webp)](/zh-cn/cards/merlin)

## 对阵 CoachCrono 的决赛 {#jue-sai}

**Davdas:** 对阵 Coach 的决赛打得怎么样？从某种意义上说这几乎是一场友谊赛，尽管奖品丰厚，大家也都想拼到最后：能感觉到竞争，但你们对彼此都非常有风度。你们互相认识、互相支持，作为主播有那种社区的感觉，而且还是一场全意大利人的决赛。哪里出了问题？

**SouL:** 先说说 Crono，因为他让我笑了好久。我和 Crono 认识很久了：早在 Teamfight Tactics 的年代我们就一起开始直播。我们不是那种会聊其他话题的朋友，但在游戏、合作和 Twitch 互相 raid 方面我们一直有联系，决赛时我们都很放松。

决赛前我去了他的 Discord，和他以及他的观众聊天，因为 **Crono 拒绝给直播加延迟**。他整个锦标赛都是在可以被“窥屏”的状态下打的，这很要命，因为 Origins 是那种如果你被窥屏、对手能预判你所有操作就会一败涂地的游戏。但他毫不在意。

到了我们俩的决赛，我跟他说：“Crono，求你了，能加个延迟吗？至少能在你的手牌上盖一条黑条吗？我不会窥你的屏，但大家都认识我们：你知道有多少人可能给我传信息吗？我可以把自己关起来、下线，但信鸽还是会从窗户飞进来的！”他说：**“不用，我完全不在乎，我相信你。”**真的太好笑了。

### 第一局、地点和 2-2 {#xi-lie-sai}

其实没什么好说的：**Crono 打得非常好**。第一局的地点对他来说确实非常幸运，他在直播里也承认了，但这很明显，因为我的阵容就是为摧毁他的阵容而打造的。

客观上我是占优的一方，而他之所以能拿下，是因为第一局打得特别好：在那些对我不利、对他有利的地点上，他把握住了每一个机会。他一开始就处于劣势，非常专注，知道自己在决赛里骑的是一匹较弱的马，但他牢牢抓住了机会，在第一局就偷下了胜利。

那一局彻底扭转了形势，因为对手一旦让他的 Van Helsing 赢下一局，**突然间落后的就变成了我**。那时我防守得不错，扳回了两局，把这场比赛拖到了 **2-2**。

决胜局里他的快攻卡组打出了一条精彩的曲线，把我碾压了：那一局根本没有赢的办法，于是他带走了那张著名的金色 Dracula。

[![Koin Games 为 Crimson Cup 冠军 CoachCrono 制作的官方宣传图：1/1 的 Dracula 宣传卡、两整箱补充包和 1,500 美元](/media/news-crimson-cup-winner.webp)](/zh-cn/news/crimson-cup-coachcrono-wins)

## Origins 为什么能成功 {#wei-shen-me}

> “这是一款为竞技而生的游戏。我给它六个月，它就会爆发。”

**Davdas:** 再次祝贺这场比赛、你们的体育精神和成绩，祝贺你，也祝贺 Crono，他很快也会来做客。Origins 现在的优势是什么？是什么让它有可能成为市场上的有力竞争者，并在玩家手中显得与众不同？

**SouL:** 线上卡牌游戏可以说有，也可以说没有，因为在真正专注于竞技的游戏里，在我看来大概只剩下 Hearthstone 了。而它是一款非常老的游戏，很多人都玩过：很多人厌倦了它的竞技圈，也有很多人回来了。

但在一个几乎只有 Hearthstone 的格局里，**肯定还有第二款游戏的位置**，而 Origins 的核心理念完全不同。所以我认为，凭借它的这些想法，成功的条件是具备的。

### 免费竞技 {#mian-fei-jing-ji}

说说个人喜好：这款游戏完全是“免费竞技”（free to compete），他们是这么叫的。**他们把所有卡牌都给你，你可以玩任何卡组**：真的只要两个小时的教程，你就解锁了一切，卡牌到手的速度快到你都来不及全部读一遍。

你可以在最高水平上竞争，在家里就能参加 Crimson Cup 这样的锦标赛，不用花一分钱，还能赢得像 Crono 那样的奖品，**一张编号 1/1 的卡牌**。好吧，它是数字的，但同样编号的实体卡牌能值 3 万、4 万、5 万，甚至 10 万美元。

如果这张卡哪怕只值历史上最值钱的那些卡牌的十分之一，而 Crono 能把它卖给收藏家，或者自己留着，我不知道他打算怎么做，但如果它值 10,000 美元，**那他就是坐在家里赢下了这份奖品**。这是无价的，很多人，尤其是年轻人，都会想要获得这样的机会。

[![Koin Games 的“Zero pay to win”宣传图：每位玩家都能通过赢得对局获得所有卡牌，无需花钱](/media/ls-zero-pay-to-win.webp)](/zh-cn/kickstarter)

### 收藏的良性循环 {#shou-cang}

我玩很多实体卡牌游戏，在那些游戏里参加比赛，也经常旅行，但旅行要花钱，实体卡牌也要花钱：不是每个人都负担得起这种奢侈。

**线上游戏就像一股清新的空气**：我可以随时随地玩，用手机玩，在 Discord 上和朋友一起玩，不需要和任何人见面，哪怕朋友离得很远也行，因为 Origins 对我没有任何限制。

它是免费的，它是一款电子游戏，背后有懂行的人推动它前进，还有收藏的一面，而我们都知道，如今正是收藏在支撑着竞技，因为发现金奖励对所有人来说都是个难题，无论是实体卡牌公司还是数字卡牌公司。

但如果我能发放独一无二的编号卡牌，制作令人惊叹的卡图，花钱请优秀的画师为 Winnie-the-Pooh 或 Merlin 绘制独一无二的插画，并且知道有一天它会被在乎竞技的人在锦标赛中使用，被在乎这类产品的收藏家买下，**那我们就在创造实体卡牌游戏多年来赖以生存的良性循环**。

[![Koin Games 关于 Collector Pack 的宣传图：异画、Frame Broken 和 Storybook 卡牌及其出现概率](/media/ls-collector-pack.webp)](/zh-cn/kickstarter)

我认为这款游戏诞生、成长并拥有长久竞技生命所需的条件都已具备，而这正是它的创造者想赋予它的。我最喜欢 Origins 的恰恰就是这一点：它是一款为竞技而生的游戏。

就像它的创造者 Timothy 常说的：我们想做出最好的竞技类线上卡牌游戏，因为现在还没有这样的游戏。我给它六个月，它就会爆发。

## 他给 Koin Games 的建议 {#jian-yi}

**Davdas:** 你现在会给 Origins 什么建议？这款游戏天生借鉴了我们已经熟悉的游戏，但它做得非常好：它把可玩性、重玩价值、延续性和乐趣编织在一起，汲取了其他作品中最好的东西，或者至少是最好的想法。我首先想到的是你提到的 Hearthstone，还有 Artifact、Snap，这些游戏都在市场上有过高光时刻，有的持续得更久，有的玩家更多，各有各的故事。

我们喜欢 Origins，它的理念正让我们越来越着迷，但它还没有正式推出：外面很多玩家甚至不知道它的存在，我们现在的卡牌并不是真正意义上的第一套系列，我们打锦标赛时用的东西，在部分卡牌和部分机制上还显得不够完整。然而它已经有了非常鲜明的个性。如果你能就接下来的步骤给 Origins 提建议，你会说什么？

**SouL:** 我还是从非常个人的喜好出发，因为你说的每一点都很到位。我认为他们正处在一个转型阶段，而这个转型就发生在今天，随着 Kickstarter 的上线。

我给这样一款游戏的建议是**永远不要改变**，因为在我看来，很多游戏犯下的一个大错就是改变。他们必须建立自己的受众，而他们的受众是不同的：**那是一群竞技玩家和收藏家**。如果从现在起他们永远不改变自己的愿景，我认为他们会有光明的未来。

也许不会有爆炸式的增长，不像他们如果更多地迎合市场的短期需求可能得到的那样，但如果他们坚持自己的个性，就能建立起**一批可能永远不会停止玩这款游戏的核心受众**。

说到底，我们谈论的是一款追求竞技和收藏的游戏，所以这需要时间，很多很多时间：制作卡图、建立竞技社区、举办锦标赛、吸引外面的竞技玩家，包括那些现在还不玩 Origins、但他们的意见能影响别人的人，让他们说：“这款游戏很酷，来试试锦标赛吧，在家就能玩，完全免费。”这就是他们必须作为产品个性传播出去的东西，我认为只要他们永不改变，就能做到。

SouL 提到的 Kickstarter 就是 Alpha Edition 的那一个：奖励、概率和日期都在我们的 [Kickstarter 页面](/zh-cn/kickstarter)上。

## 玩家希望在 OriginsMeta 这样的网站上找到什么 {#originsmeta}

**Davdas:** 谢谢你来到 OriginsMeta。能在隔了一段时间之后再次见到你、和你聊一聊，对我来说是一种荣幸，也希望以后能更常这样。

**SouL:** 等我在另一场锦标赛里再拿个第二，我就回来！*（笑）*

**Davdas:** 相信我，我们会邀请你来做更多事情的。OriginsMeta，也就是我们现在所在的这个网站，是一个想要全力支持这款游戏的平台。我们和 Koin Games 的人保持着直接联系，他们正在发行这款游戏、向全世界介绍它，而我们也在尽一切努力用工具和社区来支持它。从你的角度来看，当你访问一个如此深入报道你喜欢的游戏的网站时，你希望找到什么？除了一个可以浏览卡牌列表的舒适区之外，你还想要什么？

**SouL:** 我这么说可能显得有偏向，但我想跟你说实话：**你们已经有了**。我在锦标赛中就用了你们的网站，看数据。我是工科背景，但撇开这个不说，我一直热爱统计：**对我来说，统计就是一切**。

我的阵容正是源于 Van Helsing 明显是所有卡组中最强的这一事实，所以我想要一套能击败它的阵容。而我是通过查看其他锦标赛和排行榜的数据发现这一点的，**用的正是你们网站收集的数据**。所以对我来说，这是永远不能缺少的东西。

一款竞技游戏需要统计数据，也需要懂得解读它们的人，而你们能给玩家的一种支持，不仅是呈现统计数据，还要**通过像这篇这样的文章提供对数据的解读**，邀请那些对环境有自己见解的人来分享。对我来说，这正是我参与的游戏中不可或缺的、极其宝贵的附加价值。

[![OriginsMeta 页面上 Crimson Cup 四场预选赛中传说卡的禁用率：Van Helsing 在每一场都是被禁用最多的](/media/news-soul-ban-rate-en.webp)](/zh-cn/analytics/crimson-cup#across)

SouL 提到的数据都在我们的 [Crimson Cup 页面](/zh-cn/analytics/crimson-cup#across)上：在 Koin 公布了官方数据表的四场预选赛中，**Van Helsing 始终是被禁用最多的传说卡**，Merlin 总体排第二，Mulan 则远远落后。天梯数据来自用 OriginsMeta Tracker 记录的对局，在 [Analytics](/zh-cn/analytics) 中。

**Davdas:** 谢谢你，SouL，非常感谢你的分享和建议，最重要的是，再次祝贺你取得这么好的成绩。

**SouL:** 谢谢你，也谢谢 OriginsMeta。`,
  },
};
