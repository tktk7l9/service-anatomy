---
service: "Pinterest"
title: "集めた画像は、だれのものか — Pinterestの整え方と、AIの画像の減らし方"
description: "Pinterestは、気に入った画像を集めて並べるサービスだ。AIで作られた画像を減らす設定、保存した画像をAIの学習に使わせない切り方、集めた画像をどこまで使ってよいか、非公開のボード、10代の子どもの設定、画像を探す技術、日本が後回しになりやすい理由が見える決算まで、公開情報から読み解く（2026年12月23日時点）。"
lead: "気に入った画像を保存していくだけで、好みの画像が並ぶ。その中に、実在しないAIの部屋や服が混ざるようになった。自分が公開で保存した画像も、初めからAIの学習に使われている。どちらも設定で変えられる。5分で終わる整え方と、集めた画像の使い道の線引きをまとめる。"
category: media
tags: [social-network, generative-ai, advertising, privacy, child-safety, aws, kubernetes]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-02-28"
    claim: "業績と利用者数は2026年7〜9月期（10月29日発表）が最新。10〜12月期の決算（2月の見込み）で差し替え、買収の話に進展があれば直す"
  - date: "2027-03-31"
    claim: "AIの画像を減らす設定の名前と分類、学習を止める設定の場所、アシスタントの日本での提供を確かめる"
serviceUrl: "https://www.pinterest.com/"
vendor: "Pinterest, Inc."
origin: "US"
heroTheme: "pinterest"
scores: { product: 4.0, ux: 3.5, tech: 4.5, business: 3.5 }
techStack:
  - layer: "クラウド"
    name: "Amazon Web Services"
    confidence: confirmed
    evidence: "公式の発表に、2010年からの付き合いで、2031年までに40億ドルを使う計画とある"
    evidenceUrl: "https://newsroom.pinterest.com/news/pinterest-aws-power-ai-visual-search-discovery/"
  - layer: "動かす土台"
    name: "Kubernetes (Amazon EKS)"
    confidence: confirmed
    evidence: "同じ発表に、EC2を中心にした作りからKubernetesの作りへ移しているとある"
    evidenceUrl: "https://newsroom.pinterest.com/news/pinterest-aws-power-ai-visual-search-discovery/"
  - layer: "画像と言葉を読むAI"
    name: "NVIDIA Blackwell / NVIDIA Dynamo"
    confidence: confirmed
    evidence: "公式の発表に、アシスタントなどのモデルを動かすのに使うとある"
    evidenceUrl: "https://newsroom.pinterest.com/en-ca/news/newsroom-pinterest-x-nvidia/"
  - layer: "データベース"
    name: "MySQL / TiDB"
    confidence: confirmed
    evidence: "InfoQが、HBaseの仕事の一部をTiDBへ止めずに移したと紹介。取り込みの仕組みの記事には、MySQLも挙げられている"
    evidenceUrl: "https://www.infoq.com/jp/news/2024/08/pinterest-deprecates-hbase"
  - layer: "データの流れ"
    name: "Apache Kafka / Apache Flink"
    confidence: confirmed
    evidence: "InfoQが、データベースの変化を追いかける仕組みに使うと紹介"
    evidenceUrl: "https://infoq.com/news/2026/02/pinterest-cdc-db-ingestion/"
  - layer: "分析の置き場所"
    name: "Apache Spark / Apache Iceberg / Amazon S3"
    confidence: confirmed
    evidence: "同じ記事が、変わった分だけを表にまとめるのに使うと紹介"
    evidenceUrl: "https://infoq.com/news/2026/02/pinterest-cdc-db-ingestion/"
sources:
  - label: "Yahoo Finance: Pinterestの2026年7〜9月期の決算説明会の書き起こし（2026-10-29、英語）"
    url: "https://finance.yahoo.com/markets/stocks/articles/pinterest-pins-q3-2026-earnings-191545933.html"
    accessedAt: "2026-12-23"
  - label: "Quartr: Pinterestの2026年7〜9月期の決算の要点（英語）"
    url: "https://quartr.com/events/pinterest-inc-pins-q3-2026_o0uP7Iy8"
    accessedAt: "2026-12-23"
  - label: "アドタイ: 日本の利用者数と使われ方（2026-01-05、PR記事）"
    url: "https://www.advertimes.com/20260105/article529123/"
    accessedAt: "2026-12-23"
  - label: "PPC Land: 保護者が10代へのAIの画像を減らせる設定（2026-11-29、英語）"
    url: "https://ppc.land/pinterest-lets-parents-limit-the-ai-content-recommended-to-teens/"
    accessedAt: "2026-12-23"
  - label: "Online Tech Tips: AIのピンを減らす手順と、効かないもの（2026-11-04、英語）"
    url: "https://www.online-tech-tips.com/see-fewer-ai-generated-pins-pinterest/"
    accessedAt: "2026-12-23"
  - label: "Pinterest Create: AIの機能と、AIの画像の管理"
    url: "https://create.pinterest.com/ja/product-features/pinterest-ai/"
    accessedAt: "2026-12-23"
  - label: "Pinterestヘルプ: 「AI修正画像」の目印"
    url: "https://help.pinterest.com/ja/article/gen-ai-labels"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: AIの画像と自動の見分けへの不満、人員の削減（2026-02-24、英語版）"
    url: "https://gigazine.net/gsc_news/en/20260224-pinterest-ai-slop"
    accessedAt: "2026-12-23"
  - label: "Plagiarism Today: 人の作品にAIの目印が付く問題（2026-04-29、英語）"
    url: "https://www.plagiarismtoday.com/2026/04/29/pinterest-how-not-to-handle-ai/"
    accessedAt: "2026-12-23"
  - label: "Pinterestヘルプ: 生成AIの学習を止める設定（英語）"
    url: "https://help.pinterest.com/en-gb/article/manage-genai-settings"
    accessedAt: "2026-12-23"
  - label: "PetaPixel: 利用者の画像をAIの学習に使う規約の変更（2025-03-10、英語）"
    url: "https://petapixel.com/2025/03/10/pinterest-to-train-ai-models-on-user-content/"
    accessedAt: "2026-12-23"
  - label: "LUFT: Pinterestの画像の著作権と、使ってよい範囲（2026-08-24）"
    url: "https://www.luft.co.jp/media/pinterest-copyright/"
    accessedAt: "2026-12-23"
  - label: "Pinterestヘルプ: 著作権と、消してもらう方法"
    url: "https://help.pinterest.com/ja/article/copyright"
    accessedAt: "2026-12-23"
  - label: "MarTech: 保存を断る「nopin」の印（2012-02-20、英語）"
    url: "https://martech.org/pinterest-takes-a-small-step-toward-fighting-copyright-with-opt-out-meta-tag"
    accessedAt: "2026-12-23"
  - label: "Pinterestヘルプ: 非公開のボード"
    url: "https://help.pinterest.com/ja/article/secret-boards"
    accessedAt: "2026-12-23"
  - label: "Pinterestヘルプ: 検索エンジンに出さない設定"
    url: "https://help.pinterest.com/ja/article/update-your-search-privacy"
    accessedAt: "2026-12-23"
  - label: "INTERNET Watch: アカウントの大量停止は「内部エラー」（2025-05-15）"
    url: "https://internet.watch.impress.co.jp/docs/yajiuma/2014270.html"
    accessedAt: "2026-12-23"
  - label: "Pinterest Newsroom: NVIDIAとの画像と言葉のAIの土台（2026-09-14、英語）"
    url: "https://newsroom.pinterest.com/en-ca/news/newsroom-pinterest-x-nvidia/"
    accessedAt: "2026-12-23"
  - label: "Pinterest Newsroom: AWSに2031年までに40億ドル（2026-06-04、英語）"
    url: "https://newsroom.pinterest.com/news/pinterest-aws-power-ai-visual-search-discovery/"
    accessedAt: "2026-12-23"
  - label: "InfoQ: 変わったデータだけを取り込む仕組み（2026年2月、英語）"
    url: "https://infoq.com/news/2026/02/pinterest-cdc-db-ingestion/"
    accessedAt: "2026-12-23"
  - label: "InfoQ: HBaseをやめる（2024年8月）"
    url: "https://www.infoq.com/jp/news/2024/08/pinterest-deprecates-hbase"
    accessedAt: "2026-12-23"
  - label: "InfoQ: 大量のデータの処理をKubernetesへ（2026-01-19、英語）"
    url: "https://infoq.com/news/2026/01/pinterest-kubernetes-bigdata"
    accessedAt: "2026-12-23"
  - label: "Motley Fool: 買収の噂と、分かっていること（2026-11-28、英語）"
    url: "https://www.fool.com/investing/2026/11/28/pinterest-buyout-rumors-heat-up-there-are-7-realistic-suitors/"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "公開で保存、アップロードした画像"
      use: on
  note: "公開で保存、アップロードした画像は、画像を作るAI「Pinterest Canvas」の学習に初めから使われる。「設定」の「プライバシーとデータ」で切れる。18歳未満は自動で外される"
  sourceUrls:
    - "https://help.pinterest.com/en-gb/article/manage-genai-settings"
    - "https://petapixel.com/2025/03/10/pinterest-to-train-ai-models-on-user-content/"
---

Pinterestは、気に入った画像を集めて、並べておくサービスだ。髪型、部屋、料理、旅行の服。言葉では説明しにくい「こんな感じ」を、画像で探して、画像でためていける。

便利さの裏で、3つのことが起きている。並ぶ画像に、AIで作られたものが増えた。自分が保存した公開の画像は、初めからAIの学習に使われる。そして、集めた画像は、集めただけでは自分のものにならない。この記事では、**画面を自分向けに整える設定**と、**集めた画像をどこまで使ってよいか**を中心に、公開されている情報から読み解く。

## サービス解説

画像の1枚を「ピン」、ピンをまとめる場所を「ボード」と呼ぶ。ほかの人のピンを自分のボードに保存すると、好みに近い画像が次々に並ぶようになる。友だちの近況を見る場所というより、これからやることの下書きを作る場所に近い。

:::fact
世界で月に6億6,100万人が使う（2026年7〜9月）。前の年より10%多く、57%がZ世代だ（Yahoo Financeの決算説明会の書き起こし、PPC Land）。日本では、月に1,280万人が使っている（ニールセン、2025年3月。アドタイ）。
:::

探し方が、ほかのSNSと違う。人の名前ではなく、画像の中の「もの」から探せる。写真の中のランプだけを囲んで、似たランプを出す、という使い方ができる。

:::fact
検索は月に約800億回あり、その多くは画像からの検索で、半分より多くが買い物につながる内容だとしている（Yahoo Financeの決算説明会の書き起こし）。
:::

:::pull
検索の窓に入れる言葉が思いつかないときに、いちばん役に立つ。
:::

::scorecard

## UX分析

- **画像から次の画像へ、手が止まらない**。1枚を開くと、その下に似た画像が続く。目的があって開いたときは早い。目的がないと、いつの間にか時間が過ぎる。
- **保存が、そのまま整理になる**。「台所」「冬の服」のように、ボードを分けておけば、あとで見返しやすい。人に見せたくない計画は、非公開のボードにできる。
- **広告と投稿の見分けがつきにくい**。広告も、同じ大きさの画像として並ぶ。小さな文字を見なければ気づかないことがある。
- **元のページにたどり着けないことがある**。画像だけが人から人へ保存され、作った人も、売っている店も分からなくなる。気に入ったものは、早めに元のページを開いておくのがよい。
- **AIの画像が混ざる**。実際には作れない編み物、存在しない部屋。手本にするつもりで集めると、あとで困る。次の章で、減らし方を説明する。

## AIの画像を減らす

まず、設定を1つ変える。アプリでもパソコンでも、同じ場所にある。

1. プロフィールを開き、設定に進む。
2. 「おすすめを絞り込む」を選ぶ。案内によっては「おすすめ機能のブラッシュアップ」と書かれている。
3. AIのコンテンツの欄で、減らしたい種類を切る。美容、アート、ファッション、インテリア、食べ物などに分かれている。まとめて切ることもできる。

1枚ずつ減らすなら、画像の右下の「…」から、AIのピンの表示を減らすように選ぶ。

:::fact
この設定は2025年10月に始まった。AIの画像がゼロになるわけではない。Pinterestが見分けられなかった画像と動画、広告には効かず、変えたあとも、少しずつ反映される（Online Tech Tips、2026年11月）。
:::

目印もある。AIで作った、または手を加えたと判断された画像には、開いたときに「AI修正画像」と出る。画像に書き込まれた記録と、自動の見分け、投稿した人の申告で決まる。

:::fact
この目印は、間違うことがある。手で描いた絵に付けられたという作家の訴えが相次ぎ、生成AIが広まる前の2012年の作品に付いた例も報じられた。申し立てはできるが、時間がかかるという声がある（GIGAZINE、Plagiarism Today、2026年）。
:::

目印がないからといって、人が作ったとは限らない。目印があるからといって、AIが作ったとも限らない。**買うものや、手本にするものは、元のページで確かめる**。これがいちばん確実だ。

## 保存した画像は、AIの学習に使われるか

使われる。止めることはできるが、自分で切る必要がある。

:::fact
公開で保存した画像やアップロードした画像は、画像を作るAI「Pinterest Canvas」の学習に使われる。2025年4月30日の規約の変更で明記され、いつ投稿したものかは問わない。18歳未満は自動で外され、入ることもできない（Pinterestヘルプ、PetaPixel）。
:::

切り方は、「設定」から「プライバシーとデータ」を開き、Pinterest Canvasの学習に自分のデータを使う、という項目をオフにするだけだ。

同じ画面に、広告のための設定も並んでいる。ほかのサイトで見たものを広告に使うか、自分の動きを広告主と共有するか。気になるものは、ついでに切っておくとよい。ほかのサービスは[AIの学習に使われるかの一覧](/ja/ai-training)で比べられる。

:::guess
自分で切っても、同じ画像をほかの人が保存していれば、そちらから使われる可能性は残るとみられる。作品を公開する人は、Pinterestの設定だけでは守りきれないと考えておくのがよい。
:::

## 集めた画像を、どこまで使ってよいか

保存できることと、自由に使ってよいことは、別の話だ。

| したいこと | 考え方 |
| --- | --- |
| 自分のボードに保存する | サービスの中の機能として、ふつうに使える |
| 部屋の模様替えや、美容室で見せる参考にする | 自分や家族の範囲で見るだけなら、問題になりにくい |
| SNSに載せる、アイコンにする | 作った人の許可がいる。出典を書くだけでは足りない |
| 広告、商品、店のサイトに使う | 許可か、使ってよいと書かれた条件が必ずいる |

:::fact
確かめる順番は、ピンから元のページを開く、作った人を探す、使ってよい条件を読む、分からなければ聞く、となる。許可をもらったら、メールなど残る形で保存しておく（LUFTの解説、2026年8月）。
:::

逆に、自分の作品を勝手に載せられた人は、公式の報告フォームから消してもらえる。同じ画像のピンは、まとめて頼める。ただし、大きさを変えたり手を加えたりしたものは、見つからないことがある。自分のサイトから保存させたくないときは、ページに「nopin」という印を入れる方法が、昔からある。

## 公開したくないとき

名前や行き先、病気、子どもの写真につながるボードは、公開しないほうがよい。

- **ボードを非公開にする**。作るときに「このボードを非公開にする」をオンにする。見えるのは、自分と、招いた人だけになる。
- **検索エンジンに出さない**。「設定」の「プロフィールの公開設定」で、「検索プライバシー」をオンにする。すでに検索に出ているものは、しばらく残ることがある。

:::fact
16歳未満のアカウントは、非公開だけになる。2026年11月23日には、保護者が、10代の子どもに出すAIの画像、通知の量、動画の自動再生を決められるようになった。設定は、保護者の4桁の番号で守られる（PPC Land）。
:::

止められる心配も、少しだけある。

:::fact
2025年の春、身に覚えのないアカウントの停止が相次いだ。Pinterestは5月13日、内部の誤りで規則を厳しく当てすぎたと認めて謝り、多くを元に戻した。AIの新しい決まりとの関係は否定している（INTERNET Watch）。
:::

長く集めたボードが、ある日開けなくなることもある。仕事の資料や大切な計画は、画像の元のページのURLを、別の場所にも控えておきたい。

## 技術構成

::techstack

画像を見て、似たものを選ぶ。これを月に数百億回くり返すのが、このサービスの心臓部だ。

:::fact
Pinterestは2026年9月、画像と言葉を合わせて読むAIを、NVIDIAの新しいGPUで動かしていると発表した。会話で探す「アシスタント」では、1回の質問で見る画像の情報を25倍に増やし、返事の始まりは平均で約85倍速くなったという。使うGPUは1万4,000個を超える（Pinterest Newsroom）。
:::

土台は、AWSの上にある。

:::fact
2026年6月には、2031年までにAWSへ40億ドルを使う計画を発表した。計算の約3分の1は、すでにAWSが設計した省電力のチップで動いている。いまは、サーバーを1台ずつ持つ作りから、小さな部品に分けて動かすKubernetesの作りへ移している（Pinterest Newsroom）。
:::

地味だが大事な入れ替えも進んでいる。最も多いときで50の集まり、9,000台のサーバーで動かしていた古いデータベースHBaseをやめ、一部はTiDBへ止めずに移した。変わったデータだけを追いかける仕組みに変えたことで、分析に使えるまでの時間は、24時間を超えていたのが最短15分になった（InfoQ）。

## ビジネスモデル

使う人は、お金を払わない。収入は広告だ。服、家具、化粧品。買う前の人が集まる場所だから、店にとっては、出す意味がある。

:::fact
2026年7〜9月の売上は11億7,390万ドルで、前の年より12%増えた。会社の予想の範囲には届いていない。純利益は2,150万ドル。地域で分けると、米国とカナダが8億9,400万ドル、欧州が1億9,300万ドル、そのほかの地域が8,700万ドルだった（Quartr、Yahoo Financeの決算説明会の書き起こし）。
:::

この数字を、使う人の数で割ってみる。米国とカナダは1億700万人なので、3か月で1人あたり約8.4ドル。日本を含む「そのほかの地域」は3億9,400万人なので、約0.2ドルになる。40倍近い差だ。

:::guess
新しい機能が日本に来るのが遅い理由の1つは、ここにあるとみられる。会話で探すアシスタントは、米国で広く使えるようになった。日本での時期は、確認した資料に書かれていない。
:::

:::fact
2026年1月、AIに力を移すためとして、社員の約15%を減らした。3月には、投資会社のElliottが10億ドルを出し、取締役の席を持っている（GIGAZINE、Motley Fool）。
:::

11月の終わりには、買収されるのではないかという見方が広がり、株が上がった。ただし、きっかけは役員の待遇を変えた届け出で、買い手の名前は報じられていない。創業者の2人が議決権の約3分の2を持つため、2人が賛成しなければ話は進まない。

## まとめ

使い始めたら、設定を3つだけ変える。AIの画像を減らす。学習に使わせない。見せたくないボードを非公開にする。全部で5分もかからない。

集めた画像は、自分の中の「こんな感じ」を伝えるために使う。だれかに見せる場所へ出すときは、元のページへ戻る。この線を守れば、Pinterestは、いちばん手軽な下書き帳になる。

人とのつながりや、日々の写真を楽しみたいなら、[Instagram](/ja/articles/instagram)のほうが向いている。
