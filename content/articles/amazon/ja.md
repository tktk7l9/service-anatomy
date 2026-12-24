---
service: "Amazon"
title: "「おすすめ」はだれが決めているのか — Amazonの買い方を解剖する"
description: "Amazonで買う前に見る「出荷元」と「販売元」、年13回が分かれ目になるプライムの元の取り方、公正取引委員会が認めた「おすすめ出品」の見直し、90日分の値段が分かる買い物のAI、偽メールの見分け方を、公開情報から読み解く。"
lead: "同じ画面に、Amazonの品物と、ほかの店の品物と、広告が並ぶ。「おすすめ」を選んでいるのはだれか。2026年11月に公正取引委員会が見直しを認めた仕組みと、送料やプライム会費で損をしない買い方を確かめる。"
category: consumer-app
tags: [e-commerce, marketplace, subscription, advertising, aws, generative-ai]
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
lastVerified: "2026-12-24"
expires:
  - date: "2027-02-28"
    claim: "売上は2025年と、2026年7〜9月の決算による。2026年の通年の決算（2月上旬ごろ）が出たら、表と日本の売上を直す"
  - date: "2027-03-29"
    claim: "アメリカの独占禁止の裁判がこの日に始まる前の書き方をしている"
  - date: "2027-05-31"
    claim: "「おすすめ出品」の画面が変わる前の書き方をしている。変わったら、表と説明を直す"
serviceUrl: "https://www.amazon.co.jp/"
vendor: "Amazon.com, Inc."
origin: "US"
heroTheme: "amazon"
scores: { product: 4.5, ux: 3.5, tech: 5.0, business: 5.0 }
techStack:
  - layer: "注文や在庫のデータ"
    name: "Amazon DynamoDB"
    confidence: confirmed
    evidence: "プライムデー2026に、通販サイトや物流の拠点が使い、1秒に最大1億9,200万回の要求を受けたとある"
    evidenceUrl: "https://aws.amazon.com/blogs/aws/all-the-numbers-amazon-prime-day-2026-powered-by-aws/"
  - layer: "サーバー"
    name: "Amazon EC2 / AWS Graviton"
    confidence: confirmed
    evidence: "同じ記事に、Amazon.comが使う計算の最大49%がGravitonだったとある"
    evidenceUrl: "https://aws.amazon.com/blogs/aws/all-the-numbers-amazon-prime-day-2026-powered-by-aws/"
  - layer: "表の形のデータ"
    name: "Amazon Aurora / Amazon RDS"
    confidence: confirmed
    evidence: "Oracleから移した先として、AWSの公式ブログに挙げられている"
    evidenceUrl: "https://aws.amazon.com/jp/blogs/news/migration-complete-amazons-consumer-business-just-turned-off-its-final-oracle-database"
  - layer: "おすすめの商品"
    name: "Item-to-item collaborative filtering"
    confidence: confirmed
    evidence: "一緒に買われやすい品物の組から選ぶ方法で、同社の研究者が2003年に論文にした"
    evidenceUrl: "https://www.amazon.science/the-history-of-amazons-recommendation-algorithm?eventId=21"
  - layer: "買い物のAI"
    name: "Amazon Bedrock / Amazon Nova / Claude Sonnet"
    confidence: confirmed
    evidence: "AWSの公式ブログに、自社のモデルとあわせて使い分けるとある"
    evidenceUrl: "https://aws.amazon.com/blogs/machine-learning/how-rufus-scales-conversational-shopping-experiences-to-millions-of-amazon-customers-with-amazon-bedrock"
  - layer: "AIを動かすチップ"
    name: "AWS Trainium / AWS Inferentia"
    confidence: confirmed
    evidence: "同じ記事に、プライムデーに8万個を超えるチップを使ったとある"
    evidenceUrl: "https://aws.amazon.com/blogs/machine-learning/how-rufus-scales-conversational-shopping-experiences-to-millions-of-amazon-customers-with-amazon-bedrock"
sources:
  - label: "公正取引委員会: アマゾンジャパンの確約計画の認定（2026-11-11）"
    url: "https://www.jftc.go.jp/houdou/pressrelease/2026/nov/261111_daigo.amazon.html"
    accessedAt: "2026-12-24"
  - label: "公正取引委員会: 事案の概要（PDF）"
    url: "https://www.jftc.go.jp/houdou/pressrelease/2026/nov/261111_daigo_amazon_02.pdf"
    accessedAt: "2026-12-24"
  - label: "coki: 「おすすめ出品」の改善計画と、画面が変わる時期（2026年11月）"
    url: "https://coki.jp/article/column/97511/"
    accessedAt: "2026-12-24"
  - label: "AI Watch: 買い物AI「Alexa for Shopping」が日本でも（2026-11-12）"
    url: "https://ai.watch.impress.co.jp/docs/news/2155952.html"
    accessedAt: "2026-12-24"
  - label: "AI革命: 日本とアメリカの機能の違い（2026年11月）"
    url: "https://ai-revolution.co.jp/media/what-is-alexa-for-shopping/"
    accessedAt: "2026-12-24"
  - label: "アプリオ: プライムの料金、送料、特典（2026-12-15）"
    url: "https://appllio.com/amazon-prime-guide"
    accessedAt: "2026-12-24"
  - label: "プチスタ: 送料の一覧と例外（2026-12-18）"
    url: "https://puchisuta.jp/amazon-shippingfee/"
    accessedAt: "2026-12-24"
  - label: "解約手帳: プライムの解約と返金（2026-12-24確認）"
    url: "https://kaiyaku-techo.com/amazon-prime-kaiyaku/"
    accessedAt: "2026-12-24"
  - label: "キャラグー: 出荷元と販売元、マーケットプレイス保証"
    url: "https://charagoo.jp/amazon-marketplace-meaning/"
    accessedAt: "2026-12-24"
  - label: "minto.tech: 置き配の最初の設定と変え方（2026-03-24）"
    url: "https://minto.tech/amazon-delivery-unattended-cancel-guide/"
    accessedAt: "2026-12-24"
  - label: "About Amazon Japan: 30分配送「Amazon Now」の開始（2026-02-27）"
    url: "https://www.aboutamazon.jp/news/retail/amazon-now-launch"
    accessedAt: "2026-12-24"
  - label: "LINK: 日本の出品の手数料（2026年12月）"
    url: "https://link-ecconsulting.co.jp/column/amazon-fees-guide/"
    accessedAt: "2026-12-24"
  - label: "ネットショップ担当者フォーラム: 日本での売上と事業別の売上（2026-02-10）"
    url: "https://netshop.impress.co.jp/e/2026/02/10/15564"
    accessedAt: "2026-12-24"
  - label: "コマースピック: 2026年7〜9月の決算"
    url: "https://www.commercepick.com/archives/106490"
    accessedAt: "2026-12-24"
  - label: "米連邦取引委員会: プライムの和解と返金（英語）"
    url: "https://ftc.gov/Amazon"
    accessedAt: "2026-12-24"
  - label: "PPC Land: 広告の値段をめぐる訴訟（2026年12月、英語）"
    url: "https://ppc.land/amazon-argues-1-2-million-advertisers-fall-outside-the-ftcs-protection/"
    accessedAt: "2026-12-24"
  - label: "PressTemps: 独占禁止の裁判は2027年3月29日から（英語）"
    url: "https://www.presstemps.com/business/judge-refuses-to-delay-amazons-marketplace-antitrust-trial-keeping-march-2027-date"
    accessedAt: "2026-12-24"
  - label: "PPC Land: Perplexityへの差し止めの取り消し（2026年8月、英語）"
    url: "https://ppc.land/amazon-loses-injunction-blocking-perplexitys-ai-shopping-agent/"
    accessedAt: "2026-12-24"
  - label: "フィッシング対策協議会: 2026年11月の報告"
    url: "https://www.antiphishing.jp/report/monthly/202611.html"
    accessedAt: "2026-12-24"
  - label: "せどりの学校: 偽メールの確かめ方と、不正注文への対処"
    url: "https://sedori.co.jp/amazon-fraudulent-order/"
    accessedAt: "2026-12-24"
  - label: "AWS News Blog: プライムデー2026の数字（英語）"
    url: "https://aws.amazon.com/blogs/aws/all-the-numbers-amazon-prime-day-2026-powered-by-aws/"
    accessedAt: "2026-12-24"
  - label: "USENIX ATC 2022: DynamoDBの論文（英語）"
    url: "https://www.usenix.org/conference/atc22/presentation/elhemali"
    accessedAt: "2026-12-24"
  - label: "AWSブログ: Oracleのデータベースをすべて止めるまで（2019年10月）"
    url: "https://aws.amazon.com/jp/blogs/news/migration-complete-amazons-consumer-business-just-turned-off-its-final-oracle-database"
    accessedAt: "2026-12-24"
  - label: "Amazon Science: 推薦の仕組みの歴史（英語）"
    url: "https://www.amazon.science/the-history-of-amazons-recommendation-algorithm?eventId=21"
    accessedAt: "2026-12-24"
  - label: "AWS Machine Learning Blog: 買い物AIの仕組み（2025-11-20、英語）"
    url: "https://aws.amazon.com/blogs/machine-learning/how-rufus-scales-conversational-shopping-experiences-to-millions-of-amazon-customers-with-amazon-bedrock"
    accessedAt: "2026-12-24"
  - label: "Wikipedia: Amazon（沿革、英語）"
    url: "https://en.wikipedia.org/wiki/Amazon_(company)"
    accessedAt: "2026-12-24"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "プライム", monthly: 600, yearly: 5900 }
    - { name: "プライム（動画の広告なし）", monthly: 990 }
  note: "買い物だけなら会費はいらない。Amazonが送る品物は、3,500円以上で通常の配送が無料。学生のプライムは月300円、年2,950円。"
  sourceUrls:
    - "https://appllio.com/amazon-prime-guide"
cancellation:
  plan: "プライム"
  ends: period-end
  refund: conditional
  note: "次の更新日でやめる形を選ぶと、払った期間の終わりまで特典を使える。特典を一度も使っていなければ全額が戻り、使ったあとは戻らないか、一部だけになる。会費を止めておける「一時停止」もある。ドコモやauを通して入った人は、それぞれの会社の画面でやめる。"
  sourceUrls:
    - "https://kaiyaku-techo.com/amazon-prime-kaiyaku/"
upcoming:
  - date: "2027-05"
    kind: "feature"
    title: "「おすすめ」がない商品にも、いちばん安い出品と買うボタンが出る"
    summary: "公正取引委員会が認めた計画による。これまでは、ほかの通販サイトの最安値を目安にし、だれも届かないと値段もボタンも出なかった。5月までに変わると報じられている。"
    advice: "ほかの店より高い品物にも、買うボタンが出るようになる。押す前に、ほかの店の値段も見る。"
    sourceUrls:
      - "https://coki.jp/article/column/97511/"
---
Amazonは、自分で仕入れた品物と、ほかの店や人が出した品物を、同じ棚に並べて売る通販サイトだ。1994年にアメリカで生まれ、日本では2000年に始まった。2025年の日本での売上は306億8,800万ドル、円にして4.6兆円ほどになる。

同じ棚に並ぶのは便利だが、**だれから買っているのか**は見えにくい。2026年11月には、画面で「おすすめ」される出品の選び方について、公正取引委員会が会社の改善計画を認めた。この記事では、**買う前に見る2つの欄**、**送料とプライム会費のどちらが得か**、**おすすめの選ばれ方がどう変わるか**を、公開されている情報から読み解く。

## サービス解説

商品のページには「出荷元」と「販売元」という2つの欄がある。小さな字だが、困ったときにだれが助けてくれるかは、ほぼここで決まる。

| 出荷元 | 販売元 | つまり | 返品の窓口 |
| --- | --- | --- | --- |
| Amazon | Amazon | Amazonが仕入れて売る | Amazon |
| Amazon | 店の名前 | 店の品物を、Amazonの倉庫から送る | Amazon |
| 店の名前 | 店の名前 | 店が自分で送る | まず店 |

:::fact
世界全体では、2026年7〜9月に売れた品物の61%が、Amazonではない出品者のものだった（コマースピックがまとめた決算）。日本だけの数字は公表されていない。
:::

店が自分で送る品物で困ったときは、「マーケットプレイス保証」がある。届かない、説明とまったく違う、偽物だった、というときに、Amazonが代金を返す仕組みだ。

:::fact
先に出品者へ連絡し、48時間待ってから申し込む。期限は、届くはずの最後の日から90日。先にカード会社へ支払いの取り消しを頼むと、この保証は使えなくなる（キャラグーのまとめ）。
:::

:::pull
買う前に見るのは、星の数よりも先に「出荷元」と「販売元」。
:::

::scorecard

## UX分析

- **買うまでが速い**。住所と支払い方法を一度入れれば、次からは数回押すだけで終わる。迷う時間がない分、だれから買ったかを確かめる時間もない。
- **広告と検索の結果が、同じ形で並ぶ**。広告には「スポンサー」と小さく書いてある。広告は世界で年に686億ドルを稼ぐ事業で、上のほうに出たから良い品、とは限らない。
- **置き配が、はじめから選ばれている**。プライム会員では、玄関先に置く形が最初の設定だ。手渡しがよければ、アカウントの配送の設定で「対面受取」に変える。
- **1つの商品ページを、大勢の出品者で分け合う**。同じ品物なら、ページは1つにまとまる。探しやすい反面、「カートに入れる」を押したときにだれの品物が選ばれるかは、Amazonが決める。

:::guess
便利さと分かりにくさは、同じ作りから生まれているとみられる。出品者が何人いても画面が1つなら、買う人は比べる手間がない。そのかわり、選ばれた理由は画面から読み取れない。
:::

### 買い物のAIでできること

2026年11月12日、買い物の相談に答えるAI「Rufus」は、日本でも「Alexa for Shopping」という名前に変わった。会員でなくても、Amazonのアカウントがあれば無料で使える。

:::fact
複数の商品を並べて比べる、選び方を教える、前に買った物をまとめてカートに入れる、などができる。**過去30日と90日の値段の動き**も見られる（AI Watch、2026年11月12日）。
:::

セールの前に一度、値段の動きを聞いてみるとよい。「40%引き」の元の値段が、最近だけ高かったのかどうかが分かる。家族やペット、食べ物の好みも覚えるので、覚えてほしくないことは「忘れて」と頼む。アメリカには、決めた値段になったら自動で買う機能や、ほかの店のサイトで代わりに買う機能もあるが、日本向けの発表には入っていない。

## 送料とプライム、どちらが得か

プライムの会費は、月600円か、年5,900円だ。入らない場合は、Amazonが送る品物を3,500円以上まとめると、通常の配送が無料になる。

| 買い方 | 通常会員 | プライム会員 |
| --- | --- | --- |
| Amazonが送る品物、3,500円以上 | 無料 | 無料 |
| Amazonが送る品物、3,500円未満 | 460円（北海道、九州、沖縄、離島は500円） | 無料 |
| 急ぎや日時の指定 | 510〜650円 | 無料 |
| 店が自分で送る品物 | 店が決めた送料 | 店が決めた送料 |
| 本 | 無料 | 無料 |

:::fact
金額は、アプリオ（2026年12月15日）とプチスタ（12月18日）のまとめによる。プライム会員でも、当日のお急ぎ便は、合計が少ないと200円かかる。
:::

送料だけで比べると、分かれ目ははっきりする。3,500円未満の注文が**年に13回**あれば、460円の送料が5,980円になり、年会費を超える。月払いなら、月に2回で超える。まとめ買いができる人は、入らなくても困らない。

動画や音楽を見る人は、別の計算になる。ただし、プライム・ビデオには2025年4月から広告が入る。広告を消すには月390円が別にかかり、合わせて月990円だ。[Netflix](/ja/articles/netflix)や[U-NEXT](/ja/articles/unext)と比べるときは、この金額で見る。

### 急ぐ人には、30分の配達

:::fact
2026年2月27日、東京都渋谷区の一部で、約30分で届ける「Amazon Now」が始まった。生鮮食品や日用品など数千点が対象で、1回の料金はプライム会員が290円、それ以外の人が710円。午前6時から午後11時半まで頼める（About Amazon Japan）。
:::

### やめるとき

:::fact
やめる手続きは、アカウントの「プライム会員情報」でする。次の更新日でやめる形なら、払った期間の終わりまで特典を使える。特典を一度も使っていなければ、会費は全額戻る。使ったあとは、戻らないか、一部だけになる（解約手帳、2026年12月24日に確認）。
:::

「一時停止」もある。止めているあいだは会費がかからず、いつでも戻せる。ドコモやauを通して入った人は、Amazonの画面ではなく、それぞれの会社の画面でやめる。

## 「おすすめ」は、どう選ばれているのか

商品のページを開くと、出品者の中から1つが選ばれて、値段と「カートに入れる」のボタンが出る。これを「おすすめ出品」と呼ぶ。ほとんどの人は、そのまま押す。

公正取引委員会が問題にしたのは、その選び方だった。Amazonは2019年9月から、**ほかの多くの通販サイトの、いちばん安い値段**を目安にしていた。それより高い出品は、おすすめに選ばれない。全員が目安より高ければ、だれも選ばれず、値段もボタンも出ない。

:::fact
公取委は、出品者が値段を自由に決められなくなる疑いがあるとして、2026年11月4日に手続きを始め、11月11日に会社の計画を認めた。違反があったと決めたわけではない。計画が守られなければ、認定を取り消して調べ直す（公正取引委員会の発表）。
:::

| | これまで | これから |
| --- | --- | --- |
| だれも目安に届かないとき | 値段もボタンも出ない | いちばん安い出品の値段、送料、出荷元、販売元と、買うためのボタンを出す |
| 続ける期間 | — | 始めた日から5年間 |
| 確かめる人 | — | 公取委が認めた外部の専門家が、毎年報告する |

画面は、2027年5月までに変わると報じられている（coki、2026年11月）。

買う側にとって、目安の仕組みは悪いことばかりではなかった。ほかの店より高い品物をつかまされにくかったからだ。変わったあとは、**よその店より高い品物にも、買うボタンが出る**。「おすすめ」がない商品で値段が出てきたら、ほかの店も見てから買うとよい。

:::guess
値下げを求める力が弱まれば、Amazonの中の値段は少し上がるかもしれない。一方で、ほかの通販サイトが、安さやポイントで競える余地は広がる。どちらが大きいかは、始まってみないと分からない。
:::

## 技術構成

::techstack

Amazonの通販は、自社のクラウドであるAWSの大口の利用者でもある。会員向けの大きなセール「プライムデー」は、その負荷試験のようなものだ。

:::fact
2026年6月23日から26日の4日間に、データベースのDynamoDBは59兆回を超える要求を受け、いちばん多いときは1秒に1億9,200万回だった。Amazon.comが使うサーバーの最大49%は、AWSが自分で設計したチップGravitonで動いた（AWS News Blog）。
:::

DynamoDBには、2021年のプライムデーで1秒に8,920万回という記録もある。5年で倍以上になった計算だ。

もとは、ほかの会社と同じようにOracleのデータベースを使っていた。

:::fact
約7,500個、75ペタバイトのデータを、何年もかけてAWSのサービスへ移し、2019年10月に最後の1つを止めた。費用は60%以上減り、買う人が使う画面の応答は40%速くなったという（AWS News Blog、2019年10月）。
:::

「この商品を買った人は、こんな商品も買っています」も、Amazonが広めた技術だ。似た**人**を探すのではなく、一緒に買われやすい**品物**の組を、先に計算しておく。人の数が増えても計算が重くなりにくい。2003年に論文になり、2017年には「時の試練に最もよく耐えた論文」に選ばれた（Amazon Science）。

買い物のAIは、1つの大きなモデルではない。

:::fact
自社で作った言語モデル、Amazon Nova、AnthropicのClaude Sonnetを使い分ける。簡単な質問は小さく速いモデルに、込み入った相談は大きなモデルに回す。値段の知らせや自動の購入は、AIではなく普通のプログラムが実行する（AWS Machine Learning Blog、2025年11月）。
:::

最後の一文は大事な工夫だ。お金が動くところをAIの返事に任せず、決まったとおりに動くプログラムへ渡している。

## ビジネスモデル

通販の会社と思われがちだが、利益の多くはほかから来る。

| 2025年の売上（世界） | 金額 | 前の年から |
| --- | --- | --- |
| 自社での通販 | 2,693億ドル | 9.0%増 |
| 出品者から受け取る手数料など | 1,722億ドル | 10.6%増 |
| AWS（クラウド） | 1,287億ドル | 19.7%増 |
| 広告 | 686億ドル | 約2割増 |
| 会費（プライムなど） | 496億ドル | 11.8%増 |
| 実店舗 | 226億ドル | 6.3%増 |
| 合計（その他を含む） | 7,169億ドル | 12.4%増 |

:::fact
2026年7〜9月は、売上2,019億ドルのうちAWSが460億ドルで、営業利益の約63%を占めた。買い物のAIは、過去1年で4億人を超える人が使った（コマースピック）。
:::

広告の売上は、プライムなどの会費より多い。会員になってもらうことより、出品者が目立つために払うお金のほうが、いまは大きい。

日本で物を売る人が払うお金は、次のとおりだ。

:::fact
大口の出品は月4,900円、小口は1点売れるごとに100円。これに、種類ごとに決まった販売手数料（多くは売値の7〜15%ほど、750円以下の品物は5%）がかかる。倉庫と配送を任せると、さらに1点222円から（いずれもLINK、2026年12月）。2026年8月10日からは、小口の出品者も「おすすめ」の対象になった。
:::

[メルカリ](/ja/articles/mercari)の販売手数料は10%で、月の料金はない。たまに売るだけなら、フリマのほうが分かりやすい。

### アメリカで続く4つの争い

| 争点 | 相手 | 2026年12月の時点 |
| --- | --- | --- |
| プライムへの誘い方と、やめにくさ | 連邦取引委員会 | 2025年9月に25億ドルで和解。対象の人への返金が2027年4月まで続く |
| よそで安く売る出品者の扱い | 連邦取引委員会と州 | 2027年3月29日から裁判 |
| 広告の値段の決め方 | 連邦取引委員会と22州 | 2026年8月31日に提訴。会社は訴えを退けるよう求めている |
| AIが代わりに買うこと | [Perplexity](/ja/articles/perplexity) | 2026年8月、控訴裁が差し止めを取り消し、争いは続く |

1つ目は、アメリカの会員だけが対象だ。2つ目は、日本の公取委が見ていた点と重なる。ほかの店の値段を見張り、おすすめの表示を使って出品者を動かしている、という疑いだ。

:::guess
Perplexityとの争いは、これからの買い物の入り口をだれが持つかの争いだと読める。人の代わりにAIが買い物をするようになれば、画面の広告も「おすすめ」も見られなくなる。自分のところのAIを育てながら、よそのAIを止めようとしたのは、そのためだと考えられる。
:::

## 偽メールに気をつける

Amazonを使っていて、いちばん身近な危険は、本物そっくりの偽メールだ。

:::fact
2026年11月に報告された偽メールなどは11万9,034件。そのうち約21.3%がAmazonをかたるもので、いちばん多かった（フィッシング対策協議会）。
:::

「会員資格が切れます」「支払い方法を確認してください」というメールが来たら、リンクは押さない。アプリを自分で開き、アカウントの「メッセージセンター」に同じ知らせがあるかを見る。なければ偽物だ。ログインには、パスワードの代わりに指紋や顔で入る「パスキー」を設定しておくと、偽のサイトに入れてしまうことを防げる。

## まとめ

Amazonは、速さと品ぞろえで選ばれている。ただ、同じ画面に、Amazonの品物、ほかの店の品物、広告が並ぶ。買う前に「出荷元」と「販売元」を見る習慣だけで、困りごとの多くは避けられる。

会費は、少額の注文が年に13回を超えるか、動画をよく見るかで決めればよい。値段が気になる品物は、買い物のAIに90日分の動きを聞いてから買う。

2027年は、日本で「おすすめ」の画面が変わり、アメリカでは大きな裁判が始まる年になる。買う人の画面に、だれの都合がどれだけ入っているのか。その線引きが、国の手で少しずつ引き直されている。
