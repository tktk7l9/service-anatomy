---
service: "U-NEXT"
title: "高い見放題か、買い物券付きの見放題か — U-NEXTを解剖する"
description: "U-NEXTは、動画と雑誌の見放題に毎月1,200ポイントが付く日本のサービスだ。アプリから入ると月211円高いこと、2日続けて料金がかかる入会日、ポイントの期限、解約するとその場で見放題が止まることを、公開情報から読み解く。"
lead: "2026年8月末、U-NEXTの会員は540万人になった。月2,189円は、ほかの動画配信より高い。それでも選ばれるのは、毎月1,200ポイントが戻るからだ。実際にいくら払うことになるのか、いつ入り、いつやめれば損をしないのかを確かめる。"
category: media
tags: [streaming, video, subscription, points]
publishedAt: "2026-12-23"
updatedAt: "2026-12-28"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-31"
    claim: "会員540万人は2026年8月末の数字。2026年9〜11月の決算（1月ごろ）が出たら、会員数と1人あたりの売上の計算を直す"
  - date: "2027-05-31"
    claim: "NBCユニバーサルの映画を劇場公開から間もなく配信するのは「2027年春以降」。始まったかを確かめる"
  - date: "2027-12-31"
    claim: "音楽の配信は2027年の開始を目指すとされている。始まったか、月額プランに含まれるかを確かめる"
serviceUrl: "https://video.unext.jp/"
vendor: "U-NEXT Co., Ltd."
origin: "JP"
heroTheme: "unext"
scores: { product: 4.0, ux: 3.0, tech: 3.5, business: 4.0 }
techStack:
  - layer: "サーバー"
    name: "Java / Go"
    confidence: confirmed
    evidence: "会社の求人が、基幹システムの開発の条件に、JavaとGoの両方の経験を挙げている"
    evidenceUrl: "https://hrmos.co/pages/unext/jobs/9159306"
  - layer: "仕組みどうしのやり取り"
    name: "GraphQL / gRPC / Kubernetes"
    confidence: likely
    evidence: "同じ求人が、あるとよい経験として挙げている"
    evidenceUrl: "https://hrmos.co/pages/unext/jobs/9159306"
  - layer: "サイト"
    name: "Next.js / TypeScript / GraphQL (Apollo)"
    confidence: likely
    evidence: "第三者のサイトJapan Devの一覧に載っている。会社の確認は経ていない"
    evidenceUrl: "https://japan-dev.com/companies/unext"
  - layer: "スマートフォンのアプリ"
    name: "Swift / Kotlin"
    confidence: likely
    evidence: "同じ一覧に、iOSはSwift、AndroidはKotlinとJavaとある"
    evidenceUrl: "https://japan-dev.com/companies/unext"
  - layer: "データの置き場所と受け渡し"
    name: "Cassandra / TiDB / Apache Kafka"
    confidence: likely
    evidence: "同じ一覧に、作品のデータベースや分析の仕組みとして挙げられている"
    evidenceUrl: "https://japan-dev.com/companies/unext"
  - layer: "置き場所"
    name: "OpenStack / Google Cloud"
    confidence: speculative
    evidence: "同じ一覧に、OpenStackを使う自社のクラウドと、Google Cloudの両方が挙がっている。いまの割合は分からない"
    evidenceUrl: "https://japan-dev.com/companies/unext"
sources:
  - label: "U-NEXTヘルプ: 月額プランの料金"
    url: "https://help.unext.jp/guide/detail/types-of-service-plan"
    accessedAt: "2026-12-23"
  - label: "U-NEXT: 配信本数と作品数（2026-01-06）"
    url: "https://www.unext.co.jp/ja/press-room/svod-no1-lineup-2026-01-06"
    accessedAt: "2026-12-23"
  - label: "マネーアップロード: 日割り、請求の日、ポイントの期限（公式ヘルプをもとにした整理）"
    url: "https://www.suyamatakuji.com/unext-itsu-keiyaku"
    accessedAt: "2026-12-23"
  - label: "マネーアップロード: ファミリーアカウントと同時視聴の決まり"
    url: "https://www.suyamatakuji.com/unext-kazoku"
    accessedAt: "2026-12-23"
  - label: "UseDoor: 解約するとすぐに見られなくなること、残ったポイントの扱い"
    url: "https://usedoor.jp/howto/web/web-service/u-next-kaiyaku/"
    accessedAt: "2026-12-23"
  - label: "ケータイ Watch: NBCユニバーサルとの提携（2026-08-31）"
    url: "https://k-tai.watch.impress.co.jp/docs/news/2136981.html"
    accessedAt: "2026-12-23"
  - label: "gamebiz: U-NEXT HOLDINGSの2026年8月期の決算"
    url: "https://gamebiz.jp/news/434036"
    accessedAt: "2026-12-23"
  - label: "Branc: 2025年の定額制動画配信の市場規模（GEM Partners調べ、2026-02-26）"
    url: "https://branc.jp/article/2026/02/26/2453.html"
    accessedAt: "2026-12-23"
  - label: "ITmedia ビジネスオンライン: U-NEXTが描く「Netflixと違う道」（2026-06-25、1ページ目）"
    url: "https://www.itmedia.co.jp/business/articles/2606/25/news010.html"
    accessedAt: "2026-12-23"
  - label: "ITmedia ビジネスオンライン: 音楽の配信の計画（同、4ページ目）"
    url: "https://www.itmedia.co.jp/business/articles/2606/25/news010_4.html"
    accessedAt: "2026-12-23"
  - label: "日本経済新聞: 堤社長「26年8月期に音楽サブスク」（2025年）"
    url: "https://www.nikkei.com/article/DGXZQOUC216360R21C25A0000000/"
    accessedAt: "2026-12-23"
  - label: "U-NEXTヘルプ: HBO Maxブランドの展開終了について（2026-09-02）"
    url: "https://help.unext.jp/info-video/detail/info060c"
    accessedAt: "2026-12-23"
  - label: "Branc: 「HBO Max」は10月1日からHuluとPrime Videoで（2026-09-07）"
    url: "https://branc.jp/article/2026/09/07/3077.html"
    accessedAt: "2026-12-23"
  - label: "BANGER!!!: サッカーのパックの料金（2026-10-25時点）"
    url: "https://www.banger.jp/news/190066/"
    accessedAt: "2026-12-23"
  - label: "ショーケース プラス: サッカーのパックにポイントを充てる決まり、日割りの有無"
    url: "https://www.showcase-tv.com/entertainment/unext-soccer-pack/"
    accessedAt: "2026-12-23"
  - label: "Wikipedia: U-Next（沿革）"
    url: "https://en.wikipedia.org/wiki/U-Next"
    accessedAt: "2026-12-23"
  - label: "U-NEXTの求人: サーバーサイドエンジニア（基幹システム）"
    url: "https://hrmos.co/pages/unext/jobs/9159306"
    accessedAt: "2026-12-23"
  - label: "Japan Dev: U-NEXTの技術スタック（会社の確認を経ていない第三者の整理）"
    url: "https://japan-dev.com/companies/unext"
    accessedAt: "2026-12-23"
pricing:
  currency: JPY
  free: false
  plans:
    - { name: "月額プラン", monthly: 2189, inApp: { monthly: 2400 }, people: 4 }
  note: "毎月1,200円分のポイントが付き、新しい映画や本に使える。使い切る人にとっては、見放題の分は989円になる。"
  sourceUrls:
    - "https://help.unext.jp/guide/detail/types-of-service-plan"
cancellation:
  plan: "月額プラン（ウェブで申し込んだ人）"
  ends: at-once
  refund: none
  note: "請求は毎月1日。月の終わりの直前に手続きをする。残ったポイントは期限まで使え、買った本や動画も残る。"
  sourceUrls:
    - "https://usedoor.jp/howto/web/web-service/u-next-kaiyaku/"
    - "https://www.suyamatakuji.com/unext-itsu-keiyaku"
---

U-NEXT（ユーネクスト）は、映画、ドラマ、アニメ、スポーツ、雑誌、電子書籍を、1つの契約で楽しむ日本のサービスだ。2026年8月末に、お金を払う会員は540万人になった。日本の会社が運営する動画配信では、いちばん多い。

月2,189円は、[Netflix](/ja/articles/netflix)の990円からや、Prime Videoの600円からと比べると高く見える。それでも選ばれる理由は、毎月戻ってくる1,200ポイントと、作品の幅にある。この記事では、**実際にいくら払うことになるのか**と、**入る日とやめる日で損をしないための考え方**を中心に、公開されている情報から読み解く。

## サービス解説

2007年に始まった「GyaO NEXT」が前身で、2009年にいまの名前になった。2023年には、TBSやテレビ東京の番組を配信していた「Paravi」を取り込んだ。

| 使えるもの | 中身 |
| --- | --- |
| 見放題の動画 | 映画、ドラマ、アニメ、バラエティなど |
| ポイントで見る動画 | 新しい映画など。1ポイント＝1円 |
| 雑誌 | 210誌以上が読み放題 |
| 電子書籍 | 約129万冊。多くは1冊ずつ買う |
| スポーツ | サッカー、ゴルフなど。一部は別のパックが必要 |

:::fact
動画は44万本あり、うち39万本が見放題、5万本がポイントなどで見るレンタルだ（U-NEXTの発表、2026年1月6日）。「本」はドラマの1話も1本と数える。映画やドラマ、アニメなどの主なジャンルを作品の単位で数えると、4万8,000作品を超える。
:::

海外の作品は、2026年の秋に大きく入れ替わった。長く日本で独占してきた「HBO Max」の作品は、9月30日で扱いを終えた。代わりに、8月に米国のNBCユニバーサルと提携している。

:::fact
HBO Maxとしての配信は、2026年9月30日に終わった。配信が終わる日は作品ごとに違うことがあり、作品の画面で確かめる。ワーナー・ブラザースの映画などは、その後も続けるとしている（U-NEXTのお知らせ、2026年9月2日）。10月1日からは、[Hulu](/ja/articles/hulu-japan)で追加料金なし、Prime Videoで月1,000円からの追加の契約で見られるようになった（Branc、2026年9月7日）。
:::

**HBOのドラマを目当てに入るなら、いまはU-NEXTではない**。古い紹介の記事には「独占」と書かれたままのものがあるので、注意したい。

:::fact
提携により、「Universal+」の作品を2026年10月から順に、日本では独占で配信する。2027年の春からは、劇場公開から間もない映画も加わる予定だ。テーマパークのUSJと組んだ会員向けの特典も作るという（ケータイ Watch、2026年8月31日）。
:::

:::pull
44万本のうち、5万本は別料金だ。見たい1本がどちらかは、作品の画面で確かめる。
:::

::scorecard

## UX分析

- **1つのアプリに、全部ある**。映画を見たあとで、その原作の本を同じアプリで買える。雑誌も同じ場所にある。
- **別料金の作品が、同じ棚に並ぶ**。見放題のつもりで選んだら「ポイント」と出る、という戸惑いが起きやすい。ポイントで見る作品には印が付く。
- **家族で分けやすい**。1つの契約で、4つまでアカウントを作れる。見た履歴は別々に残り、子どものアカウントには買い物の制限をかけられる。
- **4人で同時に見られるが、同じ作品は見られない**。家族が別の部屋で同じドラマを同時に再生することはできない。使えるのは、同居の家族だけと案内されている。
- **アプリから申し込むと高い**。同じ月額プランが、ウェブなら2,189円、アプリの中からは2,400円になる。

:::fact
アプリからの料金は、U-NEXTの公式のヘルプに書かれている。差は月211円、1年で2,532円になる。
:::

## いくら払うことになるのか

毎月の1,200ポイントを、使い切る人と、使わない人では、払う意味が変わる。

| 使い方 | 1か月の負担の考え方 |
| --- | --- |
| ポイントを毎月使い切る | 2,189円のうち1,200円分が、新しい映画や本になる。見放題の分は989円 |
| ポイントを使わない | 見放題と雑誌に2,189円 |
| 家族4人で使う | 1人あたり約547円。ポイントも分け合える |
| サッカーも見る | サッカーのパックが月2,600円。1,200ポイントを充てると、合わせて3,589円 |

:::fact
ポイントには期限がある。毎月の1,200ポイントは90日、初めて入ったときの500ポイントは30日、自分で買った分は180日だ。月額の支払いには使えない（公式ヘルプをもとにしたマネーアップロードの整理）。
:::

ポイントは90日でなくなるので、大きな買い物のために半年ためることはできない。3か月分の3,600ポイントが、実際にためられる上限になる。まとめ買いをする人は、期限の近い分から使うといい。

### 入る日と、やめる日

U-NEXTでいちばん損をしやすいのは、作品選びではなく、日付だ。

:::fact
料金に日割りはない。31日間の無料体験が終わった翌日に、その月の満額がかかる。次は翌月の1日で、その後も毎月1日にかかる（公式ヘルプをもとにしたマネーアップロードの整理）。
:::

たとえば、9月30日に無料体験を始めると、10月31日に2,189円、次の日の11月1日にも2,189円がかかる。2日で4,378円だ。9月1日に始めた人なら、10月2日に1回払って、その月をほぼ丸ごと使える。

- **始めるなら月の初め**。無料体験が終わる日も、月の初めに近くなる。
- **やめるなら月の終わりの直前**。ウェブで申し込んだ人は、解約するとその場で見放題が止まる。途中でやめても、その月の分は戻らない。月の初めに「もう見ない」と決めても、解約は月末まで待ったほうが得だ。
- **ポイントは、やめたあとも残る**。期限が来るまでは使え、買った本や動画も見られる。ただし、アカウントごと消すと、買ったものも見られなくなる（UseDoorによる公式ヘルプの紹介）。
- **申し込んだ場所を覚えておく**。アプリの中から入った人は、スマートフォンの定期購入の画面でやめる。

## 技術構成

::techstack

サーバーの開発者の募集では、JavaとGoの両方の経験を条件にしている。会員、作品、支払いを扱う中心の仕組みは、長く使ってきたJavaの上に、新しい部分をGoやKotlinで足していく形とみられる。

:::guess
U-NEXTの難しさは、動画を届けることより、数え方の種類の多さにあると考えられる。見放題、ポイント、買い切り、パック、雑誌。同じ画面で押したボタンが、契約によって違う意味になる。作品ごとに、期間と権利も違う。画面の分かりにくさの多くは、技術の不足ではなく、売り方の多さから来ているとみられる。
:::

## ビジネスモデル

:::fact
2026年8月期のコンテンツ配信事業は、売上高が1,444億6,000万円で12.5%増えた。営業利益は112億7,600万円で16.9%増え、どちらも過去最高だった。会員は1年で45万人増えて540万人になった（gamebiz、2026年10月）。
:::

:::guess
売上を、期の初めと終わりの会員数の平均で割ると、1人あたり月に約2,300円になる。月額プランは消費税を除くと1,990円なので、それより多い。ポイントの買い足し、スポーツなどのパック、本の購入が上乗せになっているとみられる。会社はこの内訳を公表していない。
:::

市場の中での位置は、2番手だ。

:::fact
2025年の日本の定額制の動画配信は6,017億円で、14.3%伸びた。金額での1位はNetflixの27.1%で、U-NEXT、Prime Videoと続く（GEM Partnersの調査、Branc）。
:::

安さで競う相手がいる中で、U-NEXTは値段を下げる代わりに、入っているものを増やしてきた。スポーツを見る人は、見ない人よりも長く続け、使う回数も多いという（ITmedia ビジネスオンライン、2026年6月）。音楽の配信を加える計画もある。社長の堤天心氏は2025年に「26年8月期に」始めると話していたが（日本経済新聞）、いまは2027年の開始を目指すとされている。

TBSホールディングスは、2023年に約20%の株を持つ株主になった。2026年には、アニメの制作会社を子会社にするなど、作品を買うだけでなく作る側にも広げている。

:::guess
作品をそろえるほど、費用は増える。Netflixのような世界に会員がいる会社と、日本だけの会員で同じ作品を取り合えば、不利になりやすい。NBCユニバーサルのように、まとめて独占する契約を選んでいるのは、1本ずつ競り合うより見通しが立つからだと考えられる。その代わり、契約が終われば、作品も一度に移っていく。HBO Maxで、それが実際に起きた。
:::

## まとめ

U-NEXTは、高い見放題ではない。見放題に、月1,200円分の買い物券を付けたサービスだ。

新しい映画や漫画を毎月買う人には、割安になる。見放題だけでいい人には、割高になる。迷うなら、先月に自分が買った本や、借りた映画の金額を思い出してみるといい。1,200円に届くかどうかが、入るかどうかの境目になる。

申し込むなら、アプリではなくウェブから、月の初めに。放送されたばかりの民放の番組だけが目当てなら、無料の[TVer](/ja/articles/tver)で足りることも多い。[NetflixとU-NEXTの比較](/ja/compare/netflix-vs-unext)では、払う額とやめ方の違いを並べた。
