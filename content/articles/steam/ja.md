---
service: "Steam"
title: "1か月に1万1,127本が届く店 — Steamの手数料30%と、返金の決まりと、2027年の裁判を解剖する"
description: "Steamは、Valveが運営する世界最大のパソコン用ゲームの店だ。2026年10月に同時接続が4,350万人を超えた。14日以内・2時間未満の返金の決まり、作品の売上で変わる30%・25%・20%の手数料、手数料のかからないSteamキー、作品が増えすぎて審査が遅れ中止になった2027年2月の催し、Windowsに頼らないためのProton、18万9,980円で発売されたSteam Machine、米国・英国・ニューヨーク州の裁判まで、公開情報から分析する（2026年12月23日時点）。"
lead: "2026年11月、Steamには1か月で1万1,127本の作品が加わった。そのうち8割は、同時に遊ぶ人が10人に届かなかった。誰でも100ドルで店を出せる場所は、出すのは簡単で、見つけてもらうのは難しい場所になった。審査が追いつかず、店は恒例の催しを1回休む。そして2027年5月には、30%の手数料を争う裁判が、陪審の前で始まる予定だ。"
category: game
tags: [game-store, pc-gaming, marketplace, platform-fee, hardware, linux]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-31"
    claim: "Steam Machineの次の生産分の数と価格は「2027年1月に続報」と書いている。発表が出たら直す"
  - date: "2027-02-28"
    claim: "2027年2月のSteam Nextフェスの中止と、審査の遅れの説明。次の開催の発表が出たら直す"
  - date: "2027-05-17"
    claim: "米国の開発者による裁判が2027年5月17日に始まる予定と書いている。始まったら、延期や和解も含めて直す"
serviceUrl: "https://store.steampowered.com/"
vendor: "Valve Corporation"
origin: "US"
heroTheme: "steam"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.5 }
techStack:
  - layer: "ゲームの配信"
    name: "SteamPipe"
    confidence: confirmed
    evidence: "公式ドキュメントが、ファイルを約1MBの塊に分け、圧縮と暗号化をして、更新では変わった塊だけを普通のHTTPで送ると説明"
    evidenceUrl: "https://partner.steamgames.com/doc/sdk/uploading"
  - layer: "Windows用ゲームをLinuxで動かす仕組み"
    name: "Proton (based on Wine)"
    confidence: confirmed
    evidence: "Valveの公開リポジトリの説明に、Wineを使ってWindows専用のゲームをLinuxで動かす道具とある"
    evidenceUrl: "https://github.com/ValveSoftware/Proton"
  - layer: "アプリの画面"
    name: "Chromium Embedded Framework"
    confidence: likely
    evidence: "Valveの開発者向けWikiが、ストアなどの表示にChromium Embedded Frameworkを使い、2023年6月に古い自社の仕組み（VGUI）を置き換えたと書く"
    evidenceUrl: "https://developer.valvesoftware.com/wiki/Steam"
  - layer: "ゲーム機のOS"
    name: "SteamOS (based on Arch Linux)"
    confidence: likely
    evidence: "Wikipediaが、Steam Deckに載るSteamOS 3はArch Linuxを土台にしていると説明"
    evidenceUrl: "https://en.wikipedia.org/wiki/Steam_(service)"
  - layer: "PC用ゲームをArmのチップで動かす仕組み"
    name: "FEX"
    confidence: likely
    evidence: "GameDev.netが、ヘッドセットのSteam Frameのために、x86用のプログラムをArm用に変換するFEXをSteamOSへ加えると伝えた"
    evidenceUrl: "https://gamedev.net/news/5785-not-just-proton-getting-to-know-valves-new-steamos-compatibility-layers/"
sources:
  - label: "Wikipedia: Steam（沿革・規約の変更・マルウェアの事例）"
    url: "https://en.wikipedia.org/wiki/Steam_(service)"
    accessedAt: "2026-12-23"
  - label: "AUTOMATON: 2026年11月の新作は1万1,127本、8割超は同時接続10人未満（2026-12-04）"
    url: "https://automaton-media.com/articles/newsjp/20261204-482680/"
    accessedAt: "2026-12-23"
  - label: "Shacknews: 2027年2月のSteam Nextフェスを中止（2026-11-30）"
    url: "https://shacknews.com/article/151510/steam-next-fest-feb-2027-canceled"
    accessedAt: "2026-12-23"
  - label: "AUTOMATON: 2025年の新作は2万本以上、「成功」は約3%（2026-01-29）"
    url: "https://automaton-media.com/articles/newsjp/20260129-414258/"
    accessedAt: "2026-12-23"
  - label: "OC3D: 同時接続4,350万人を超える（2026-10-12）"
    url: "https://overclock3d.net/news/software/steam-hits-new-record-exceeds-43-5-million-concurrent-users/"
    accessedAt: "2026-12-23"
  - label: "AUTOMATON: 2026年上半期の売上は推計111億ドル（2026-07-11）"
    url: "https://automaton-media.com/articles/newsjp/20260711-454509/"
    accessedAt: "2026-12-23"
  - label: "80 Level: 2025年のValveの取り分は40億ドル超とする推計（2025-11-24）"
    url: "https://80.lv/articles/valve-earned-over-usd4-billion-on-steam-alone-in-2025-analysts-say"
    accessedAt: "2026-12-23"
  - label: "Wccftech: 手数料の段階制（2018年）"
    url: "https://wccftech.com/valve-updates-revenue-share-tiers/"
    accessedAt: "2026-12-23"
  - label: "Steamworks: Steam Direct（登録料と公開までの手順）"
    url: "https://partner.steamgames.com/steamdirect"
    accessedAt: "2026-12-23"
  - label: "Steamworks公式ドキュメント: Steamキー"
    url: "https://partner.steamgames.com/doc/features/keys"
    accessedAt: "2026-12-23"
  - label: "Steamworks公式ドキュメント: SteamPipeによる配信"
    url: "https://partner.steamgames.com/doc/sdk/uploading"
    accessedAt: "2026-12-23"
  - label: "Steam公式: 返金の決まり"
    url: "https://store.steampowered.com/steam_refunds"
    accessedAt: "2026-12-23"
  - label: "Engadget: 買うのはライセンスだと購入画面に表示（2024-10-11）"
    url: "https://www.engadget.com/gaming/steam-now-tells-gamers-up-front-that-theyre-buying-a-license-not-a-game-085106522.html"
    accessedAt: "2026-12-23"
  - label: "GitHub: ValveSoftware/Proton"
    url: "https://github.com/ValveSoftware/Proton"
    accessedAt: "2026-12-23"
  - label: "Valve Developer Community: Steam"
    url: "https://developer.valvesoftware.com/wiki/Steam"
    accessedAt: "2026-12-23"
  - label: "GameDev.net: SteamOSの新しい互換の仕組み（FEX）"
    url: "https://gamedev.net/news/5785-not-just-proton-getting-to-know-valves-new-steamos-compatibility-layers/"
    accessedAt: "2026-12-23"
  - label: "GamingOnLinux: 2026年11月の調査でLinuxが4.18%"
    url: "https://gamingonlinux.com/2026/12/linux-steamos-jump-back-above-4-percent-on-the-steam-survey-for-november-2026"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: Steam Machine発売、日本の価格（2026-06-23）"
    url: "https://gigazine.net/news/20260623-steam-machine-released/"
    accessedAt: "2026-12-23"
  - label: "AUTOMATON: Steam Machineを赤字では売らない方針（2026-06-23）"
    url: "https://automaton-media.com/articles/newsjp/20260623-451153/"
    accessedAt: "2026-12-23"
  - label: "Tom's Hardware: Steam Deckの値上げ幅（2026-06-24）"
    url: "https://www.tomshardware.com/video-games/console-gaming/valve-steam-machine-price-hike-similar-to-steam-decks-45-percent-increase-company-confirms-was-probably-priced-competitively-against-the-ps5-pro-before-the-rampocalypse"
    accessedAt: "2026-12-23"
  - label: "TechPowerUp: 次の生産分の価格は未定（2026-11-19）"
    url: "https://www.techpowerup.com/355040/valve-ditches-steam-machine-reservations-but-warns-of-price-hikes-and-shortages"
    accessedAt: "2026-12-23"
  - label: "VR.org: Steam MachineとSteam Frameの受け付けの状況（2026-11-20）"
    url: "https://vr.org/articles/steam-machine-512gb-on-sale-2tb-waitlist-closed-memory-costs-steam-frame-2026"
    accessedAt: "2026-12-23"
  - label: "GamingOnLinux: 独占をめぐる裁判は2027年5月17日に開始予定"
    url: "https://www.gamingonlinux.com/2026/12/valves-steam-antitrust-lawsuit-heads-to-trial-on-may-17-2027/"
    accessedAt: "2026-12-23"
  - label: "GamingOnLinux: 英国の集団訴訟が進行へ（2026-01-27）"
    url: "https://www.gamingonlinux.com/2026/01/uk-lawsuit-against-valve-given-the-go-ahead-steam-owner-facing-up-to-656-million-in-damages/"
    accessedAt: "2026-12-23"
  - label: "ニューヨーク州司法長官: Valveを提訴（2026-02-25）"
    url: "https://ag.ny.gov/press-release/2026/attorney-general-james-sues-game-developer-promoting-illegal-gambling-through"
    accessedAt: "2026-12-23"
  - label: "gHacks: Valveが訴えの却下を求める（2026-05-21）"
    url: "https://www.ghacks.net/2026/05/21/valve-files-motion-to-dismiss-new-york-counter-strike-loot-box-lawsuit-compares-item-cases-to-baseball-cards/"
    accessedAt: "2026-12-23"
  - label: "Game*Spark: 成人向け作品の削除についてのValveの回答（2025-07-19）"
    url: "https://www.gamespark.jp/article/2025/07/19/155183.html"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: 生成AIの開示の決まりを改訂（2026-01-20）"
    url: "https://gigazine.net/news/20260120-steam-updates-ai-disclosure-guidelines/"
    accessedAt: "2026-12-23"
  - label: "PC Guide: Epic Games Storeの手数料（2025-05-02）"
    url: "https://www.pcguide.com/news/epic-games-just-announced-another-incentive-to-try-and-take-on-steams-massive-market-share/"
    accessedAt: "2026-12-23"
  - label: "Nacionale: 2026年12月18日の障害"
    url: "https://www.nacionale.com/en/articles/is-steam-down-right-now-friday-outage-december-18-winter-sale-login-errors"
    accessedAt: "2026-12-23"
---

Steamは、パソコン用のゲームを買って、ダウンロードして、遊ぶためのサービスだ。買ったゲームは一つの一覧に並び、別のパソコンでも、同じアカウントで入れば遊べる。対応したゲームなら、続きから始められる。登録も、アプリも無料で、払うのはゲームの代金だけだ。

この記事では、世界一の店がどういう決まりで動いているのか、手数料30%をめぐる裁判で何が争われているのか、そして、ゲームが増えすぎて店が追いつかなくなった2026年に何が起きたのかを、公開されている情報から読み解く。

## サービス解説

店としての機能だけでなく、友だちと遊ぶための機能、レビュー、掲示板、ゲームを改造したファイルの配布、別の部屋のテレビへの映像の転送までを、一つのアプリにまとめている。ゲームを作る側には、売る場所と、これらの機能を使うための部品が、まとめて提供される。

:::fact
Wikipediaによれば、Steamは2003年9月12日に正式に始まった。もともとは、開発元のValveが、自分たちのゲームを更新するための仕組みだった。他社のゲームも扱うようになり、2004年に7本だった品ぞろえは、2021年2月に5万本を超えた。
:::

:::fact
同時に接続している人の数は、2026年10月に4,350万人を超え、過去最高になった。ただし、そのうち実際にゲームで遊んでいたのは約1,430万人だ（OC3D）。残りの3分の2は、アプリを起動しているだけだったことになる。
:::

:::pull
4,350万人がつながっていて、遊んでいるのは3人に1人。多くの人にとってSteamは、遊んでいないあいだも開いたままの場所になっている。
:::

::scorecard

## UX分析

- **返金できるから、試しに買える**。買って14日以内で、遊んだ時間が2時間未満なら、理由を問わず返金を頼める。「合わなかったらどうしよう」という不安が小さいので、知らない作者のゲームにも手が出しやすい。
- **ゲームの評判が、その場で読める**。レビューは、そのゲームを持っている人だけが書ける。遊んだ時間も添えられるので、10分で投げ出した人の声か、100時間遊んだ人の声かが分かる。2025年8月からは、評価の集計を言語ごとに分けて見られるようになった。
- **待つ理由が、いつもある**。欲しいゲームを登録しておくと、安くなったときに知らせが届く。大きなセールが季節ごとにあるので、急いで買わない習慣がつく。買った数と、遊んだ数の差が開いていくのも、この仕組みの副産物だ。
- **多すぎて、探せない**。2026年11月の1か月だけで、体験版や追加コンテンツを含めて1万1,127本が増えた。1日あたり約370本だ。もはや新着の一覧を眺めて探せる量ではなく、おすすめと、友だちや配信者の評判に頼ることになる。
- **止まると、買ったゲームにも影響する**。2026年12月18日、冬のセールが始まった翌日に、30分から1時間ほどつながらなくなった。Valveは原因を説明していない。出かける前など、つながらない場面が分かっているなら、オフラインモードで起動できるかを確かめておくと安心だ。

## 買う前に知っておきたい、返金の決まり

| 買ったもの | 返金を頼める条件 |
| --- | --- |
| ゲーム、ソフト | 買って14日以内で、遊んだ時間が2時間未満 |
| 発売前のゲームの予約 | 発売前ならいつでも。発売後は、発売日から14日以内で2時間未満 |
| 早期アクセスのゲーム | 正式版になる前に遊んだ時間も、2時間に数える |
| 追加コンテンツ | 買って14日以内で、買ってから元のゲームを遊んだ時間が2時間未満。返金できない作品もある |
| Valveのゲームの中で買ったもの | 48時間以内で、使ったり渡したりしていない |
| ほかの会社のゲームの中で買ったもの | 作った会社が認めている場合だけ |

:::fact
セールの直前に定価で買ってしまったときは、いったん返金を受けて、セールの値段で買い直してよい。Valveは、これを悪用とは見なさないと明記している。返金を使いすぎていると見なされた人には、以後の返金を断ることがある。（Steam公式の返金の決まり）
:::

もう一つ、知っておきたいことがある。買っているのは、ゲームそのものではなく、使うための許可だ。

:::fact
2024年10月から、購入の画面に「デジタル製品の購入は、Steam上でのその製品のライセンスを与えるもの」という内容の注意が出るようになった。買ったものが許可にすぎないなら、そう伝えることを店に求める、カリフォルニア州の法律に合わせたとみられている（Engadget）。
:::

## 技術構成

::techstack

ゲームは大きい。100GBを超えるものもある。それを、たびたび更新しながら、何千万人に届ける。Steamの技術の中心は、画面の見えないところにある。

:::fact
公式ドキュメントによれば、ゲームのファイルは約1MBの塊に分けられ、圧縮され、暗号化されて置かれる。更新のときは、前の版と比べて、変わった塊だけを送る。運ぶのには普通のHTTPを使うので、途中にある一般的な中継の仕組みがそのまま働き、近くに写しがあれば速く届く。
:::

:::guess
更新が小さく済むかどうかは、作る側のファイルのまとめ方にも左右される。大きなファイルの中身を並べ替えるだけで、ほとんどの塊が「変わった」と見なされるためだ。小さな修正なのにダウンロードが大きいゲームは、この作り方に原因があることが多いと推測される。
:::

もう一つの柱が、Windowsに頼らないための仕組みだ。

:::fact
「Proton」は、Windows専用のゲームを、作り直さずにLinuxで動かすための道具で、Valveが中身を公開している。Steamの2026年11月の調査では、Linuxで使う人は4.18%、Windowsは93.57%だった（GamingOnLinux）。2026年9月に注文の受け付けが始まったヘッドセット「Steam Frame」はArmのチップを使うため、パソコン用のプログラムをその場で変換するFEXも加わった。
:::

:::guess
4%のために何年も投資を続けているのは、いまの利用者のためだけではないとみられる。Steamの店は、Microsoftが作るWindowsの上に建っている。そのMicrosoftは、自分でもゲームの店を持つ。土台を持つ相手が商売敵でもあるとき、別の土台を用意しておくことは、保険になる。
:::

## ビジネスモデル

売上のほとんどは、ゲームが売れたときに受け取る手数料とみられる。Valveは株式を公開していないので、正式な決算は出ない。

:::fact
手数料は、作品ごとの売上で3段階に変わる。1,000万ドルまでは30%、それを超えた分は25%、5,000万ドルを超えた分は20%だ。2018年10月1日からの売上が対象で、追加コンテンツやゲーム内の売上も数える（Wccftech）。

出品には、1作品につき100ドルがかかる。売上が1,000ドルに届けば取り戻せる（Steamworks）。
:::

:::fact
調査会社Alinea Analyticsの推計では、2026年1〜6月のSteamの売上は111億ドルで、半年として過去最高だった。2025年のValveの取り分は、自社のゲームを含めて40億ドルを超えるという。社員は約350人とされる。どれも外部の推計で、Valveの発表ではない。
:::

あまり知られていないのが、「Steamキー」の扱いだ。作った会社は、Steamで使える引き換え番号を無料で発行してもらい、自分のサイトやほかの店で売ることができる。そこで売れた分に、Valveの手数料はかからない。

:::fact
ただし、条件がある。公式ドキュメントは、キーを買う人よりSteamで買う人が損をする売り方をしないよう求めている。発売時に受け取れるのは5,000本までで、それより多い分は個別に審査される。
:::

:::guess
手数料を取らずに配信までするのは、気前がよいのではなく、どこで買っても結局Steamで遊ぶことになるからだとみられる。友だちも、買ったゲームも、レビューもそこにある。ただし、この「ほかで安く売らないで」という条件こそが、いま裁判で争われている。
:::

競争相手のEpic Games Storeは、作品ごとに年100万ドルまでは手数料なし、超えた分は12%と、大きく下げて挑んでいる。それでもSteamの記録更新が続いていることは、作る側にとって、手数料の低さより、買う人がいる場所のほうが重いことを示している。

## 作品が増えすぎた、2026年

作るための道具が手軽になり、AIも加わって、ゲームの数は急に増えた。

| 時期 | 増えた作品の数 | 数え方 |
| --- | --- | --- |
| 2025年 | 20,282本 | ゲームのみ |
| 2025年 | 約4万7,000本 | 体験版、追加コンテンツを含む |
| 2026年12月初めまで | 約7万4,000本 | 同上 |
| 2026年11月だけ | 1万1,127本 | 同上 |

:::fact
2026年11月の1万1,127本のうち、同時に遊んだ人が10人以上になったのは1,925本、約17%だった（AUTOMATONが伝えたAlinea Analyticsの集計）。2025年のゲームに限った別の集計では、レビューが1,000件に届いた作品を「成功」と数えると、608本、2.99%だった。
:::

店の側も、さばききれなくなった。

:::fact
Valveは2026年11月30日までに、発売前のゲームの体験版を集める催し「Steam Nextフェス」の、2027年2月の回を中止すると発表した。作品の急増で審査に大きな遅れが出ていて、催しの前になるたびに悪化するという。新しく登録する開発者の受け付けにも、いつもより時間がかかっている（Shacknews）。
:::

:::fact
生成AIを使った作品には、店のページでの開示を求めている。2026年1月に書き方が改められ、開発を助ける道具としての利用は対象外、プレイヤーが目や耳にする絵や音声などは対象、と整理された。申告は作る側に任されていて、確かめる仕組みは弱いという指摘がある（GIGAZINE）。
:::

:::guess
100ドルで誰でも出せることが、Steamの強さだった。[めっちゃカメレオン](/ja/articles/meccha-chameleon)のように、2人で作ったゲームが世界で売れる道は、この入口の広さから生まれている。入口を狭めずに、見つけてもらえる仕組みをどう保つか。中止した催しの作り直し方に、その答えが表れるはずだ。
:::

## ゲーム機も売りはじめた

:::fact
2026年6月23日、据え置き型の「Steam Machine」が発売された。日本では代理店のKOMODOが扱い、発売時の価格は512GBのモデルが18万9,980円、2TBのモデルが24万9,980円だった。中身はSteamOSの載ったパソコンで、大きさは約16cmの立方体に近い。

Valveは、赤字で本体を売ってゲームで取り返す、家庭用ゲーム機のやり方は取らないと説明した。メモリと記憶装置の値上がりで、はじめに考えていた価格では出せなかったという。5月には、携帯型のSteam Deckも、512GBのモデルが549ドルから789ドルへ上がった。
:::

:::fact
11月19日、Valveは予約の受け付けを終え、在庫があればそのまま買える形に変えた。同時に、次に何台作れて、いくらで出せるかはまだ分からないとし、2027年1月に続報を出すとしている（TechPowerUp）。
:::

:::guess
部品の値上がりが止まらないなら、次の分が安くなる見込みは薄い。欲しい人が待って得をする場面ではなさそうだ。いっぽう、すでに動くパソコンがあるなら、急ぐ理由もない。同じゲームは、そのパソコンでも遊べる。
:::

## 争われていること

どれも、まだ結論は出ていない。

:::fact
**米国の開発者による裁判**。ゲーム会社のWolfire Gamesが2021年4月に起こし、いまは開発者と販売会社の集団訴訟になっている。30%の手数料と、ほかの店で安く売ることを妨げているとされる条件が争点だ。陪審による裁判は2027年5月17日に始まる予定で、変更や和解の可能性もある（GamingOnLinux）。
:::

:::fact
**英国の買い手による裁判**。約1,400万人を代表して、最大6億5,600万ポンドの賠償を求めている。2026年1月、裁判所は集団訴訟として進めることを認めた。Valveは、損害の計算の方法などに問題があると反論していた。
:::

:::fact
**ニューヨーク州による裁判**。州の司法長官が2026年2月25日、「Counter-Strike 2」などで、お金を払って中身の分からない箱を開ける仕組みが違法な賭博にあたると主張して訴えた。Valveは5月、箱を開けた人は必ず品物を1つ受け取り、野球カードなどと同じだとして、訴えを退けるよう求めた。
:::

支払いの会社との関係も、店の中身を左右する。2025年7月、Valveは成人向けの一部の作品を販売から外した。決済の会社やカード会社、銀行の決まりに触れるおそれがあると通知を受け、支払いの手段を失えば、ほかのゲームも買えなくなるためだと説明している。

## 安全に使うために

:::fact
2025年2月には「PirateFi」というゲームに、8月には更新された「BlockBlasters」に、情報やお金を盗むプログラムが入っていた。BlockBlastersでは、Valveが9月に更新を取り下げるまでに、数千ドルが盗まれた（Wikipedia）。
:::

審査を通ったゲームでも、あとからの更新で悪いものが入ることはある。レビューがほとんどない無料のゲームを、知らない人から「試してほしい」と勧められたときは、入れないのがいちばん確かだ。アカウントには、スマートフォンのアプリで確かめる2段階の認証「Steamガード」を付けておきたい。

## まとめ

遊ぶ人にとって、Steamはいまも、いちばん損をしにくい買い場所の一つだ。14日と2時間という返金の決まりを覚えておけば、知らないゲームにも手を出せる。作る人にとっては、出すことより、見つけてもらうことのほうがずっと難しくなった。2027年は、5月の裁判と、作り直される催しが、手数料と見つけ方の両方を動かすかもしれない。
