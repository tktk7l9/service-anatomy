---
service: "Substack"
title: "売上の10%だけをもらう約束に、広告の入口が付いた — 有料購読500万件のSubstackを解剖する"
description: "Substackは、書き手が読者にメールで記事を届け、毎月の購読料を受け取るための米国のサービスだ。始めるのは無料で、有料購読が売れたときだけ10%を受け取る。有料購読は500万件を超え、2025年7月に評価額11億ドルになった。2026年は、企業の協賛を仲介する仕組み、テレビのアプリ、AIが書いた文章の判定を加える一方、66万件のアドレスの漏えいが明らかになり、売上の伸びの鈍りも報じられた。手数料を引いた手取り、アプリの中の値上げの仕組み、やめるときに持ち出せるもの、日本での使い勝手まで、公開情報から分析する（2026年12月23日時点）。"
lead: "Substackの約束は、長いあいだ一行で済んだ。書き手が稼いだら1割をもらう。稼がなければ何も取らない。広告は入れない。2026年、その最後の一文が変わった。読者は、画面の中で記事を探すようになり、企業は、お金を払って有料の記事を開けられるようになった。メールで届く手紙の道具は、人が集まる場所へ形を変えつつある。"
category: media
tags: [creator-economy, newsletter, publishing, subscription, advertising, aws]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
serviceUrl: "https://substack.com/"
# Affiliate link placeholder: no public affiliate program that pays for referring new writers
# to Substack was found (checked 2026-12-23). Keep this commented out unless the owner finds one.
vendor: "Substack Inc."
origin: "US"
heroTheme: "substack"
scores: { product: 4.0, ux: 4.0, tech: 3.0, business: 3.5 }
techStack:
  - layer: "アプリケーション"
    name: "TypeScript / Node.js (Express)"
    confidence: confirmed
    evidence: "YCの求人（Systems Engineer）がNode/Expressを、2026年4月まで掲載されていたBuilt Inの求人がTypeScript（Node/Express + React）を、技術構成として挙げている"
    evidenceUrl: "https://www.ycombinator.com/companies/substack/jobs/gD334As-systems-engineer"
  - layer: "画面"
    name: "React"
    confidence: confirmed
    evidence: "Built Inに掲載されていた求人（2026年4月まで）が、TypeScript（Node/Express + React）とPostgresを挙げている"
    evidenceUrl: "https://builtin.com/job/full-stack-product-engineer-creator-activation/8678820"
  - layer: "データの保存"
    name: "PostgreSQL + Redis"
    confidence: confirmed
    evidence: "YCの求人（Systems Engineer）が、PostgresとRedisを挙げている"
    evidenceUrl: "https://www.ycombinator.com/companies/substack/jobs/gD334As-systems-engineer"
  - layer: "基盤"
    name: "AWS"
    confidence: confirmed
    evidence: "同じ求人が、AWSの上で動いていると書く"
    evidenceUrl: "https://www.ycombinator.com/companies/substack/jobs/gD334As-systems-engineer"
  - layer: "決済"
    name: "Stripe"
    confidence: confirmed
    evidence: "公式FAQが、支払いはStripeが処理し、書き手が自分のStripeのアカウントをつなぐと説明している"
    evidenceUrl: "https://faq.substack.com/p/how-do-paid-subscriptions-on-substack"
  - layer: "AIの文章の判定"
    name: "Pangram"
    confidence: confirmed
    evidence: "Axios（2026-07-23）と404 Media（2026-07-28）が、AIが書いた割合を推定するPangramの機能を組み込んだと伝えている"
    evidenceUrl: "https://www.axios.com/2026/07/23/substack-subscribers-ai-generated-content-pangram"
sources:
  - label: "TechCrunch: SubstackがシリーズCで1億ドルを調達（2025-07-17）"
    url: "https://techcrunch.com/2025/07/17/substack-raises-100m-from-chernin-group-andreessen-horowitz-skims-ceo-and-more/"
    accessedAt: "2026-12-23"
  - label: "TechCrunch: Substackがデータの漏えいを認める（2026-02-05）"
    url: "https://techcrunch.com/2026/02/05/substack-confirms-data-breach-affecting-email-addresses-and-phone-numbers"
    accessedAt: "2026-12-23"
  - label: "Have I Been Pwned: Substackの漏えい（約66.3万件）"
    url: "https://haveibeenpwned.com/Breach/Substack"
    accessedAt: "2026-12-23"
  - label: "Sulat: SubstackとBeehiivの伸びが鈍る、WSJの報道（2026-11-30）"
    url: "https://news.sulat.com/2026/11/30/substack-beehiiv-slowdown/"
    accessedAt: "2026-12-23"
  - label: "Nieman Lab: Substackが企業の協賛の仕組みを始める（2026-06-16）"
    url: "https://www.niemanlab.org/2026/06/substack-is-launching-a-sponsorship-program/"
    accessedAt: "2026-12-23"
  - label: "PPC Land: 企業のお金で有料記事を開く3つの形（2026-10）"
    url: "https://ppc.land/substack-adds-three-formats-that-let-brands-pay-to-open-paywalled-posts/"
    accessedAt: "2026-12-23"
  - label: "Nieman Lab: テレビ向けアプリの公開（2026-01-22）"
    url: "https://www.niemanlab.org/2026/01/substacks-pivot-to-video-is-now-on-your-tv/"
    accessedAt: "2026-12-23"
  - label: "The Blog Herald: アプリの中から3か月で3,200万件の購読（2026-05-27）"
    url: "https://blogherald.com/blog-platforms-tools/n-substack-reported-32-million-new-subscribers-from-inside-the-app-in-three-months-most-bloggers-are-missing-what-that-means/"
    accessedAt: "2026-12-23"
  - label: "Substack公式FAQ: 有料購読のしくみ（手数料）"
    url: "https://faq.substack.com/p/how-do-paid-subscriptions-on-substack"
    accessedAt: "2026-12-23"
  - label: "Substack公式: In-app payments (IAP) FAQ"
    url: "https://on.substack.com/p/in-app-payments-iap-faq"
    accessedAt: "2026-12-23"
  - label: "Substack公式: Publisher Agreement（2026-11-02更新）"
    url: "https://substack.com/pa"
    accessedAt: "2026-12-23"
  - label: "Substack公式ヘルプ: AIの学習に使わせない設定"
    url: "https://support.substack.com/hc/en-us/articles/20382615953556"
    accessedAt: "2026-12-23"
  - label: "Ghost公式ドキュメント: Substackからの引っ越し"
    url: "https://docs.ghost.org/migration/substack.md"
    accessedAt: "2026-12-23"
  - label: "App Store（日本）: Substack（対応言語・更新の履歴・アプリ内課金の例）"
    url: "https://apps.apple.com/jp/app/substack/id1581650857"
    accessedAt: "2026-12-23"
  - label: "Morning Sun: Substackが日本の担当者を置く（2026-06-30）"
    url: "https://morningsun.jpn.com/article/substack-japan-creator-economy-push"
    accessedAt: "2026-12-23"
  - label: "shiritomo: 日本のクリエイターの間で広がるSubstackの開設（2026-04-30更新）"
    url: "https://hashout.jp/sns/328/"
    accessedAt: "2026-12-23"
  - label: "創業手帳: Substackとは（日本語でのサポートの状況・2026-10-12更新）"
    url: "https://sogyotecho.jp/substack/"
    accessedAt: "2026-12-23"
  - label: "Platformer: ナチスを掲げるニュースレターの通知が届いた件（2025-07-31）"
    url: "https://www.platformer.news/substack-nazi-push-notification/"
    accessedAt: "2026-12-23"
  - label: "Axios: AIが書いた文章を見分ける機能（2026-07-23）"
    url: "https://www.axios.com/2026/07/23/substack-subscribers-ai-generated-content-pangram"
    accessedAt: "2026-12-23"
  - label: "404 Media: AIの判定機能への書き手の反発（2026-07-28）"
    url: "https://404media.co/substackers-say-new-ai-detection-tool-is-a-witch-hunt"
    accessedAt: "2026-12-23"
  - label: "Y Combinator: Substackの求人（Systems Engineer）"
    url: "https://www.ycombinator.com/companies/substack/jobs/gD334As-systems-engineer"
    accessedAt: "2026-12-23"
  - label: "Built In: Substackの求人（Full Stack Product Engineer）"
    url: "https://builtin.com/job/full-stack-product-engineer-creator-activation/8678820"
    accessedAt: "2026-12-23"
  - label: "Stripe公式: 料金（日本）"
    url: "https://stripe.com/jp/pricing"
    accessedAt: "2026-11-03"
aiTraining:
  plans:
    - name: "すべての書き手"
      use: unstated
  note: "外部の会社のAIの学習には使わせないと、書き手との契約に書かれている。Substack自身のAIについての説明は見つからなかった。外部のAIに学習しないよう伝える設定が、公開の設定にある。"
  sourceUrls:
    - "https://substack.com/pa"
    - "https://support.substack.com/hc/en-us/articles/20382615953556"
incidents:
  - date: "2026-02-05"
    kind: "leaked"
    summary: "利用者のメールアドレスと電話番号などを、許可なく見られていた。見られたのは2025年10月で、気づくまでに約4か月かかった。会社は人数を公表していないが、Have I Been Pwnedは約66万3,000件を確認している。カード番号とパスワードは含まれない。"
    advice: "このサービスの利用者を狙った偽のメールに注意する。リンクは開かず、公式のアプリやサイトを自分で開いて確かめる。"
    sourceUrls:
      - "https://techcrunch.com/2026/02/05/substack-confirms-data-breach-affecting-email-addresses-and-phone-numbers"
      - "https://haveibeenpwned.com/Breach/Substack"
---

Substackは、書いたものをメールで読者に届け、気に入った人から毎月の購読料を受け取るためのサービスだ。使い始めるのに費用はかからない。日本でも2026年の春ごろから、メールマガジンや[note](/ja/articles/note)で書いてきた人が新しく始める動きが目立つようになった。

この記事では、10%という手数料が実際にいくらになるのか、なぜ書き手がここに集まり、そして出ていくのかを、公開されている情報から読み解く。

## サービス解説

1つのアカウントで、読み手にも書き手にもなれる。書き手は自分の名前のページを持ち、記事を出すと、登録した人のメールに届く。音声や動画も出せるし、短い投稿を流す「Notes」という場所もある。記事ごとに、誰でも読めるか、お金を払った人だけが読めるかを選ぶ。

:::fact
Substackは2017年に、Chris Best氏、Hamish McKenzie氏、Jairaj Sethi氏の3人が始めた。有料購読の件数は、2023年に200万件、2025年3月に500万件を超えた。無料を含めた購読は5,000万件以上とされる。2025年7月には、BONDとThe Chernin Groupの主導で1億ドルを集め、評価額は2021年の6億5,000万ドルから11億ドルになった（TechCrunch）。
:::

2026年10月の時点で、購読料で収入を得ている書き手は10万人を超え、上位10人の合計は年に1億ドルを上回ると、会社は説明している。人数で割れば、大きく稼ぐ人はごく一部だ。

:::pull
稼げなければ、費用はかからない。稼げるようになるほど、いちばん高い道具になっていく。
:::

::scorecard

## UX分析

- **始めるまでに、決めることが少ない**。名前と説明を入れれば、その日のうちに1通目を送れる。何人に送っても、送る費用は取られない。人数で月額が上がる[beehiiv](/ja/articles/beehiiv)や、自分でサーバーに置くこともできる[Ghost](/ja/articles/ghost)と比べると、最初の一歩はいちばん軽い。
- **読者が、中で見つかる**。会社の発表によれば、2025年の秋までの3か月で、無料の購読が3,200万件、有料の購読が約50万件増え、その多くはNotesとアプリからだった。検索や、ほかのSNSで宣伝しなくても、おすすめから読者が増えることがある。書き手にとって、これがいちばん大きい魅力になっている。
- **その代わり、見せ方は選べない**。色やロゴは変えられるが、ページの形はどの書き手もよく似ている。自分の店を構えるというより、大きな書店の棚に並ぶ感覚に近い。
- **アプリの中では、値段が高く見える**。iPhoneのアプリから申し込むと、Appleの手数料（1年目は30%、2年目からは15%）の分だけ、値段が自動で上乗せされる。書き手の受け取りは、Webから申し込んだときとほぼ同じになる。読者としては、ブラウザから申し込むほうが安い。
- **日本語では、読むことはできるが、相談は難しい**。アプリは日本語を含む19の言語に対応している。いっぽう、2026年10月に更新された創業手帳の記事は、公式サイトの大部分と問い合わせは英語が前提だと書いている。

:::fact
Substackは2026年6月、日本で書き手を増やす担当者として、ByteDanceの元執行役員の伊藤克希氏を置いた（Morning Sun）。App Storeの日本のページには、月900円から3,000円ほどの購読が並んでいる。
:::

### 「これは人が書いたのか」を、読者が確かめる

2026年7月、Substackは、文章のうちAIが書いた割合を推定する機能を加えた。Pangramという会社の仕組みで、100語を超える文章なら、読者が自分で調べられる。書き手は、判定をあらかじめ切ることも、間違いだと思う結果を取り下げてもらうこともできる。「どうやって書いているか」を説明する欄もできた。

これには反発も出た。母語が英語でない書き手の文章がAIと間違えられやすいのではないか、という指摘がある。Pangramの代表は、間違いは1万件に1件ほどだと説明している（404 Media）。会社は、判定の結果をおすすめの順番には使わないとしている。

## 技術構成

::techstack

:::fact
求人の募集要項によれば、SubstackはTypeScriptで書かれ、サーバー側はNode.jsとExpress、画面はReact、データベースはPostgreSQL、一時的なデータの置き場所はRedisで、AWSの上で動く。決済はStripeが受け持ち、書き手は自分のStripeのアカウントをつなぐ。
:::

:::guess
どれも、実績が長く、扱える人の多い部品だ。技術で驚かせる会社ではなく、読者と書き手のつながりのほうに価値を置いていることの表れとみられる。書き手が自分のStripeを持つ作りは、あとで書く「引っ越しやすさ」の土台にもなっている。購読料の契約が、Substackの中だけに閉じていないからだ。
:::

:::fact
2026年2月、Substackは、利用者のメールアドレスと電話番号などが、許可なく外部の者に見られていたと発表した。見られたのは2025年10月で、気づくまでに約4か月かかった。カード番号とパスワード、お金に関する情報は含まれないとしている。会社は人数を公表していない。漏えいを調べるHave I Been Pwnedは、約66万3,000件のアドレスを確認している。
:::

:::guess
ニュースレターのサービスにとって、メールアドレスの一覧は、いちばん大事な預かり物だ。登録している人は、Substackを名乗るメールの中のリンクを開く前に、送り主を確かめたほうがよい。
:::

## ビジネスモデル

Substackは、有料購読の売上の10%を受け取る。無料で書いている人からは受け取らない。これとは別に、決済を受け持つStripeの手数料がかかる。

:::fact
日本のStripeの料金表では、カードの決済が3.6%、毎月の自動の引き落としが0.7%だ。この率がそのまま当てはまるとすると、当サイトの計算では、月1,000円の購読1件で、Substackに100円、Stripeに約43円が引かれ、手元に残るのは約857円になる。
:::

月額の決まった道具と比べると、どこで損得が入れ替わるか。10%が相手の月額と同じになる売上を計算すると、次のようになる。

| 比べる相手 | 月額（年払いの1か月あたり） | 同じ負担になる購読料の売上 |
| --- | --- | --- |
| Ghost Publisher（会員1,000人まで） | 29ドル | 月290ドル |
| beehiiv Lite（購読者1,000人まで） | 49ドル | 月490ドル |
| beehiiv Lite（購読者10,000人まで） | 119ドル | 月1,190ドル |

:::guess
月5ドルの購読が58人を超えるあたりで、Ghostのほうが安くなる。それでも残る人が多いのは、読者がSubstackの中で見つかる分を、10%の対価とみているからだと推測される。言いかえると、新しい読者をすべて自分で連れてくる書き手にとって、10%は割高になる。
:::

### 広告を入れない約束の、その先

:::fact
2026年6月15日、Substackは、企業の協賛を書き手に仲介する仕組みを発表した。最初の相手は、Yahoo Scout、Whatnot、Granola、Balenciaga、T-Mobile、Polymarket、Uberの7社だ。10月には、無料の読者に1か月だけ有料の記事を開く、有料の記事を1本だけ誰でも読めるようにする、といった、企業がお金を払って記事を開く形も加えた。Substackがいくら受け取るのかは、公表していない。
:::

共同創業者のMcKenzie氏は、2025年3月の時点では、広告は「遠い将来の話」だと述べていた。代表のBest氏は、勝手に差し込む広告とは違い、書き手が相手を選ぶと説明している。

:::fact
Wall Street Journalは2026年11月、Substackの売上の伸びが鈍っていると伝えた。2026年には、財務や製品の責任者が会社を離れたともいう（Sulatの要約による）。有料購読の件数は、2025年3月の「500万件超」から、新しい数字が出ていない。
:::

:::guess
購読料の10%だけで育つには、読者が払う人数か、払う額が増え続けなければならない。一人の読者が払える購読の数には限りがあるので、企業のお金を入口に加えたとみられる。書き手には収入が増える機会になるが、読者からは、開いている記事がなぜ無料なのかが見えにくくなるおそれもある。
:::

### 何を載せるかをめぐる議論

:::fact
2025年7月、ナチスの思想を掲げるニュースレターへの登録をすすめる通知が、一部の利用者に届いた。Substackは誤りだったと謝罪し、通知の仕組みを止めた。これより前の2024年には、こうした発行物を取り下げない方針を理由に、Platformerという有力なニュースレターが別のサービスへ移っている。
:::

Substackは、意見の違いは読者が選べばよい、という立場を取ってきた。おすすめや通知で会社が記事を広げるようになると、この立場は守りにくくなる。棚を貸すだけの場所と、棚の前に人を連れてくる場所とでは、問われるものが違うからだ。

## やめるとき、何を持ち出せるか

書き手との契約には、作品は書き手のもので、購読者の一覧を管理するのも書き手だと書かれている。記事と、購読者の一覧は書き出せる。Webから申し込んだ有料の読者は、同じStripeのアカウントを使えば、支払いを続けたまま別のサービスへ移せる。

:::fact
例外が2つある。iPhoneのアプリから申し込んだ読者は、Appleが支払いを管理しているので、契約を持っていけない。Ghostの公式の案内は、移ったあとも、もとからいた有料の読者の分にはSubstackの10%が残ると書き、外す手続きの相談先を示している。
:::

## AIの学習に使われるか

書き手との契約（2026年11月2日更新）は、書き手の作品を、外部の会社のAIの学習に使うことは認めていないと書いている。Substack自身のAIについての説明は、当サイトでは見つけられなかった。公開の設定には、ChatGPTなどの外のAIに「学習に使わないで」と伝えるスイッチもある。ただし、守るかどうかは相手次第で、AIを使った検索に出にくくなることもあると、公式のヘルプは書いている。ほかのサービスの扱いは、[AIの学習に使われるかの一覧](/ja/ai-training)にまとめている。

## まとめ

Substackが向くのは、まだ読者が少なく、これから見つけてもらいたい人だ。費用がかからず、うまくいけば中で読者が増える。すでに読者がいて、購読料が月に数百ドルを超えているなら、10%と、中で見つかる読者の数を並べて、一度計算してみるとよい。どちらを選んでも、購読者の一覧を定期的に書き出しておくことだけは、今日からできる。
