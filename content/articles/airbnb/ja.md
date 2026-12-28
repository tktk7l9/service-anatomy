---
service: "Airbnb"
title: "手数料が、値段の中に溶けていく — Airbnbを解剖する"
description: "Airbnbは、個人や小さな宿の部屋に泊まれる予約サイトだ。日本から使う人に向けて、2027年3月までに変わる手数料と値段の見え方、4種類のキャンセルの期限、「今すぐ予約、後払い」の引き落とし、届け出番号と180日の決まり、泊まる日に困ったときの72時間、AIの学習を止める設定、決算と技術まで、公開情報から分析する（2026年12月23日時点）。"
lead: "数人の旅行で、1軒の家を借りる。Airbnbは、その選択肢を当たり前にした。2026年は、あとから足されていた手数料が宿の値段の中に入り、払わずに予約を押さえられるようになった。便利になったぶん、見落としやすくなったものもある。予約の前に見るべき場所を、仕組みからたどる。"
category: consumer-app
tags: [travel, marketplace, payments, ai, privacy]
publishedAt: "2026-12-23"
updatedAt: "2026-12-24"
lastVerified: "2026-12-23"
expires:
  - date: "2027-03-09"
    claim: "外部の管理ツールを使う貸し手の手数料が3月9日に切り替わると書いている。切り替わったら過去の形に直す"
  - date: "2027-06-30"
    claim: "旅行の計画を手伝うAIが2027年前半に始まる予定と書いている。始まったか、日本で使えるかを確かめる"
serviceUrl: "https://www.airbnb.jp/"
vendor: "Airbnb, Inc."
origin: "US"
heroTheme: "airbnb"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.5 }
techStack:
  - layer: "データの窓口"
    name: "Viaduct (GraphQL)"
    confidence: confirmed
    evidence: "公式の技術ブログ（2025-09-17）が、社内のデータを1つにまとめるGraphQLの基盤だと説明。オープンソースでも公開した"
    evidenceUrl: "https://airbnb.tech/data/viaduct-five-years-on-modernizing-the-data-oriented-service-mesh/"
  - layer: "長く続く手続きの実行"
    name: "Skipper (Java / Kotlin)"
    confidence: confirmed
    evidence: "公式の技術ブログ（2026-11-10）が、社内の本番で使い、Apache 2.0で公開したと説明"
    evidenceUrl: "https://airbnb.tech/open-source/skipper-airbnbs-embedded-workflow-engine-is-now-open-source/"
  - layer: "おすすめに使うデータ"
    name: "Chronon"
    confidence: confirmed
    evidence: "公式の技術ブログ（2026-09-23）が、行動の並びからおすすめを出す仕組みに使っていると説明"
    evidenceUrl: "https://airbnb.tech/ai-ml/the-guest-journey-updated-in-real-time-extending-airbnbs-sequence-recommender-with-chronon/"
  - layer: "学習前の個人情報の除去"
    name: "Presidio + GLiNER"
    confidence: confirmed
    evidence: "公式の技術ブログ（2026-11-17）が、文章から人名や地名などを見つけて置き換える処理に使っていると説明"
    evidenceUrl: "https://airbnb.tech/ai-ml/de-identifying-text-at-scale-how-airbnb-protects-personal-data-in-ai-training/"
sources:
  - label: "Wikipedia: Airbnb（沿革、2025年の業績、各国の規制）"
    url: "https://en.wikipedia.org/wiki/Airbnb"
    accessedAt: "2026-12-23"
  - label: "Airbnb公式: 2026年第3四半期の決算（2026年11月）"
    url: "https://news.airbnb.com/airbnb-q3-2026-financial-results"
    accessedAt: "2026-12-23"
  - label: "RentalScaleUp: 2026年第3四半期の決算から見た、予約・手数料・AIの変化"
    url: "https://www.rentalscaleup.com/airbnb-q3-2026-earnings/"
    accessedAt: "2026-12-23"
  - label: "Airbnb公式: サービス料の変更（2026-07-29、2026-12-02更新）"
    url: "https://www.airbnb.jp/resources/hosting-homes/a/simplifying-airbnb-service-fees-746"
    accessedAt: "2026-12-23"
  - label: "Airbnb公式ヘルプ: 宿泊施設のキャンセルポリシー"
    url: "https://www.airbnb.com/help/article/3735"
    accessedAt: "2026-12-23"
  - label: "Airbnb公式: 「今すぐ予約、後払い」の開始（2026-02-17、2026-11-16更新）"
    url: "https://news.airbnb.com/ja/rnpl-2025/"
    accessedAt: "2026-12-23"
  - label: "Airbnb公式ヘルプ: 再予約と返金のポリシー（宿泊施設）"
    url: "https://www.airbnb.com/help/article/2868"
    accessedAt: "2026-12-23"
  - label: "Airbnb公式: 防犯カメラの方針（2024-03-11）"
    url: "https://news.airbnb.com/an-update-on-our-policy-on-security-cameras"
    accessedAt: "2026-12-23"
  - label: "Airbnb公式ヘルプ: 日本で部屋を貸すときの決まり"
    url: "https://www.airbnb.com/help/article/2353"
    accessedAt: "2026-12-23"
  - label: "観光庁 民泊制度ポータルサイト: 届出住宅数（2026-11-16時点）と宿泊実績（2026年8〜9月）"
    url: "https://www.mlit.go.jp/kankocho/minpaku/business/host/construction_situation.html"
    accessedAt: "2026-12-23"
  - label: "トラベルボイス: 民泊「年間ゼロ」の通知と各地の規制（2026-11-02）"
    url: "https://www.travelvoice.jp/20261102-160608"
    accessedAt: "2026-12-23"
  - label: "熊本日日新聞: 大阪市が特区民泊の新規申請を停止（2026-05-29）"
    url: "https://kumanichi.com/articles/1996694"
    accessedAt: "2026-12-23"
  - label: "大阪市: 特区民泊施設への監視指導の中間報告（2026-10-29）"
    url: "https://www.city.osaka.lg.jp/hodoshiryo/kenko/0000688804.html"
    accessedAt: "2026-12-23"
  - label: "Euronews: スペインの約6,400万ユーロの罰金と裁判所の判断（2026-03-23）"
    url: "https://www.euronews.com/2026/03/23/spanish-court-orders-airbnb-to-pay-64-million-fine-and-refuses-to-suspend-sanction"
    accessedAt: "2026-12-23"
  - label: "Airbnb公式ヘルプ: AIの機能と個人情報、学習を止める方法"
    url: "https://www.airbnb.com/help/article/4097"
    accessedAt: "2026-12-23"
  - label: "RentalScaleUp: 2026年4月の規約とプライバシーポリシーの変更"
    url: "https://www.rentalscaleup.com/airbnb-ai-strategy-april-2026/"
    accessedAt: "2026-12-23"
  - label: "Airbnb技術ブログ: AIの学習の前に、文章から個人情報を消す（2026-11-17）"
    url: "https://airbnb.tech/ai-ml/de-identifying-text-at-scale-how-airbnb-protects-personal-data-in-ai-training/"
    accessedAt: "2026-12-23"
  - label: "Airbnb技術ブログ: ワークフローの仕組み「Skipper」を公開（2026-11-10）"
    url: "https://airbnb.tech/open-source/skipper-airbnbs-embedded-workflow-engine-is-now-open-source/"
    accessedAt: "2026-12-23"
  - label: "Airbnb技術ブログ: Chrononによる、その場で変わるおすすめ（2026-09-23）"
    url: "https://airbnb.tech/ai-ml/the-guest-journey-updated-in-real-time-extending-airbnbs-sequence-recommender-with-chronon/"
    accessedAt: "2026-12-23"
  - label: "Airbnb公式技術ブログ: Viaductの5年とオープンソース化（2025-09-17）"
    url: "https://airbnb.tech/data/viaduct-five-years-on-modernizing-the-data-oriented-service-mesh/"
    accessedAt: "2026-12-24"
  - label: "トラベルボイス: AI経由の予約についてのCEOの発言（2026-03-06）"
    url: "https://www.travelvoice.jp/20260306-159269"
    accessedAt: "2026-12-23"
  - label: "RentalScaleUp: OpenAIの旅行分野への進出とAirbnbの立場（2026年11月）"
    url: "https://www.rentalscaleup.com/openai-odessia-airbnb-booking-expedia-ai/"
    accessedAt: "2026-12-23"
  - label: "Airbnb公式: 2026年秋のアップデート（2026-09-30）"
    url: "https://news.airbnb.com/ja/airbnb-2026-fallupdate"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Airbnb（泊まる人・貸す人）"
      use: on
  note: "アカウント設定の「プライバシー」で、AI機能の改善に協力する項目のチェックを外すと止められる。学習の前に名前などを置き換えるが、日本語の人名と地名を見つける正確さは低い"
  sourceUrls:
    - "https://www.airbnb.com/help/article/4097"
    - "https://www.rentalscaleup.com/airbnb-ai-strategy-april-2026/"
    - "https://airbnb.tech/ai-ml/de-identifying-text-at-scale-how-airbnb-protects-personal-data-in-ai-training/"
upcoming:
  - date: "2027-03-09"
    kind: "price"
    title: "外部の管理ツールを使う貸し手が、15.5%の手数料に移る"
    summary: "貸す人から3%、泊まる人から別の手数料を取る形が終わり、貸す人だけが15.5%を払う形になる。対象は、外部のツールで値段を付けていて、まだ変わっていない貸し手。泊まる人には、貸す人が決めた値段がそのまま出る。"
    advice: "同じ額を受け取りたい貸し手は、切り替えに合わせて値段を付け直す。"
    sourceUrls:
      - "https://www.airbnb.jp/resources/hosting-homes/a/simplifying-airbnb-service-fees-746"
---

Airbnbは、個人や小さな宿が部屋を貸し、旅行者が泊まる予約サイトだ。家族や友人の数人で1軒を借りると、ホテルを何部屋も取るより安くなることがある。台所や洗濯機がある家も多い。

いっぽうで、ホテルとは勝手が違う。キャンセルの期限は宿ごとに変わり、鍵の受け取り方も違い、困ったときの連絡先も違う。この記事では、日本から使う人が予約の前に知っておきたいことを中心に、公開されている情報から読み解く。

## サービス解説

始まりは、部屋の床に置いた空気マットだった。

:::fact
2007年10月、サンフランシスコのBrian Chesky氏とJoe Gebbia氏が、近くで開かれたデザインの会議の客に居間を貸した。翌2008年8月、Nathan Blecharczyk氏を加えた3人でサイトを開いた。最初の名前は「AirBed & Breakfast」だ（Wikipedia）。
:::

:::fact
いまは550万人を超える人が部屋を貸し、これまでに延べ25億回を超える到着があった。2026年7〜9月の予約の総額は277億ドルで、前の年より21%増えた。1件の予約の平均は3人だ（Airbnb公式）。
:::

扱うものも広がった。料理人の出張や写真の撮影などの「サービス」、地元の人が案内する「体験」、独立系のホテル。2026年には、荷物の預かり、レンタカー、食事の配達が加わった。ただし、多くは米国やヨーロッパの一部の都市が対象で、公式の案内からは、日本で何が使えるかは読み取れない。

日本の「民泊」は、外国からの旅行者のもの、という印象が強い。数字は少し違う。

:::fact
観光庁によれば、届け出のある住宅は2026年11月16日の時点で44,555件。同じ年の8〜9月に泊まった約82万人のうち、61.1%は日本国籍の人だった。この数字は、Airbnbに限らず、住宅宿泊事業法の民泊全体のものだ。
:::

:::pull
ホテルは「部屋」を売る。Airbnbは「知らない人の家に泊まっても大丈夫だ」という安心を売っている。
:::

::scorecard

## UX分析

- **宿ではなく、旅の形から選べる**。人数、寝室の数、台所、駐車場、ペット。家を探すときのような条件で絞れる。4人以上の旅行や、1週間を超える滞在で強みが出る。
- **信用が、画面の部品になっている**。貸す人の顔、返事の速さ、評価、過去の口コミ。知らない人の家に泊まる不安を、数字と文章に置き換えて見せる。
- **予約の前に、相手に聞ける**。最寄り駅からの道や、子どもの寝具の有無を、メッセージで確かめられる。会社の説明では、9割の客がこの機能を使う。
- **いちばん大事な条件が、宿ごとに違う**。キャンセルの期限、チェックインの方法、掃除の頼み方。画面の作りはそろっていても、約束の中身はそろっていない。
- **AIが前に出てきた**。AIによる検索や比べる機能が、米国のサイトから始まっている。旅行の計画を手伝うAIは、2027年の前半に始める予定だ。

## 値段の見え方が変わった

長いあいだ、Airbnbの値段には「あとから足される手数料」があった。これが、宿の値段の中に溶け始めている。

:::fact
これまでは、貸す人から3%を引き、泊まる人には別にサービス料を足していた。新しい形では、貸す人だけが15.5%を払い、泊まる人の画面には、貸す人が決めた値段がそのまま出る。外部の管理ツールで値段を付けている貸し手のうち、まだ変わっていない人は、2027年3月9日に切り替わる。ブラジルとメキシコは16%のままだ（Airbnb公式）。
:::

公式の例を並べると、こうなる。

| | 貸す人が決めた値段 | 泊まる人が見る値段 | 貸す人が受け取る額 |
| --- | --- | --- | --- |
| 前の形 | 100ドル | 115ドル | 97ドル |
| 新しい形 | 115ドル | 115ドル | 97ドル |

泊まる人が払う額も、貸す人が受け取る額も同じだ。変わるのは、最初に見える数字である。掃除の費用や税金は、この例には入っていない。

:::guess
「1泊の値段が上がった」ように見える宿があっても、手数料が中に入っただけのことがある。ほかの予約サイトと比べるときは、1泊の値段ではなく、最後の合計で比べるのがよい。
:::

## 予約の前に見る、キャンセルの期限

Airbnbでいちばん後悔しやすいのは、値段ではなく期限だ。同じ街の似た部屋でも、全額が戻る最後の日は、前日から30日前まで違う。

:::fact
27泊までの滞在では、おもに次の4つから、貸す人が選ぶ（Airbnb公式ヘルプ）。

| 名前 | 全額が戻る期限 | そのあと |
| --- | --- | --- |
| 柔軟 | チェックインの24時間前まで | 1泊分などを払う |
| 普通 | 5日前まで | 1泊分と、残りの半分を払う |
| 限定 | 14日前まで | 7日前までは半額。そのあとは戻らない |
| やや厳格 | 30日前まで | 7日前までは半額。そのあとは戻らない |

どれも、チェックインの7日以上前に予約したなら、予約から24時間以内は全額が戻る。返金できない条件のホテルの一部は、対象から外れる。時刻は、宿のある土地の時間で数える。
:::

「予約、後払い」にも、この期限が関わる。

:::fact
日本から予約する人も、2026年2月から「今すぐ予約、後払い」を使えるようになった。予約のときは全額を払わず、無料でキャンセルできる期間が終わる前に引き落とされる。上の表の4つのどれかを選んでいる宿が対象だ（Airbnb公式）。引き落としは期限の約8日前だった、という調査がある（RentalScaleUp）。
:::

:::guess
払わずに押さえられるので、複数の宿を取って、あとで選ぶ人が増えたとみられる。予約のうちキャンセルされる割合は、1年前の約16%から約19%に上がった（RentalScaleUp）。使うなら、引き落としの日を予定表に入れておきたい。忘れると、行かない宿の代金が引き落とされる。
:::

## 日本で泊まる、貸す

日本で住宅を貸すには、届け出か許可がいる。Airbnbは、番号のない部屋を載せない。

:::fact
部屋のページには番号の表示が必要で、住宅宿泊事業法の番号は「M」と9桁の数字で始まる。情報がそろわない部屋は、新しい予約を受けられなくなる。貸せるのは1年に180日までで、Airbnbは部屋と予約の情報を、毎日、観光庁に渡している（Airbnb公式ヘルプ）。
:::

2026年は、規制が強まった年でもある。

:::fact
大阪市は5月29日、「特区民泊」の新しい申請の受け付けをやめた（熊本日日新聞）。市が9月末までに3,157の施設を調べたところ、46%の1,441施設で決まりに合わない点が見つかり、指導した（大阪市）。国は7月15日、自治体の判断で、営業できる日数を年間ゼロ日にもできるとする通知を出した（トラベルボイス）。
:::

:::guess
泊まる側にとっては、番号の表示が、近所ともめていない宿を見分ける最初の手がかりになる。貸す側にとっては、いま180日貸せる地域でも、その前提が続くとは限らない。部屋を買ったり借りたりして始めるなら、自治体の条例の動きを先に調べたほうがよいとみられる。
:::

## 泊まる日に困ったら

1. **写真と違う、入れない、汚れている**。気付いてから72時間以内に、貸す人かAirbnbに伝える。写真や動画を残しておく。中身と程度に応じて、返金か、代わりの宿探しの手伝いを受けられる。
2. **貸す人からキャンセルされた**。全額が戻る。Airbnbの中で使える残高になっていても、元の支払い方法への返金を頼める。
3. **部屋の中にカメラがある**。2024年4月30日から、理由や説明の有無にかかわらず、室内の防犯カメラは世界中で禁止されている。例外は、ホテルのロビーや廊下などの共用部分だけだ。玄関の外のカメラと、音の大きさだけを測る機器は、予約の前に知らせていれば置ける。

連絡は、アプリのメッセージに残すのがよい。電話だけで済ませると、あとで見せられる記録がない。

## 技術構成

::techstack

部屋、予約、料金、口コミ、本人確認。画面を1つ出すのに、たくさんのデータがいる。Airbnbは、その窓口を1つにまとめた。

:::fact
「Viaduct」は、社内のほとんどのデータを1つのGraphQLの窓口から取り出せるようにする仕組みだ。2020年からの5年で、通る通信は8倍に増えた。問い合わせの75%超は、社内の仕組みどうしのものだ。いまはオープンソースとしても公開している（公式の技術ブログ、2025年9月）。
:::

:::fact
もう1つの部品が、2026年11月に公開された「Skipper」だ。人の確認を1日待つような長い手続きを、途中でサーバーが止まっても続きから再開できる。専用の設備を立てず、サービスの中に組み込んで使う。JavaとKotlinで書け、状態はMySQLなどに残す（公式の技術ブログ）。
:::

## ビジネスモデル

収入のほとんどは、予約から受け取る手数料だ。

:::fact
2025年の売上は122億ドル、純利益は25億1,000万ドル（Wikipedia）。2026年7〜9月の売上は49億ドルで、前の年より19%増え、純利益は19億ドルだった（Airbnb公式）。
:::

7〜9月の売上は、予約の総額277億ドルの約18%にあたる。2025年の売上のうち、アジア太平洋は約9%で、北米の約42%、ヨーロッパなどの約39%と比べて小さい。

伸ばそうとしているのは、ホテルと、宿の外の売上だ。

:::fact
ホテルは60を超える行き先で、独立系を中心に数千軒ある。宿泊に占める割合はまだ1桁だが、初めてホテルを予約した客の約35%が、そのあとで家を予約した（Airbnb公式）。検索の結果に広告を出せる仕組みも開発中だが、時期は決まっていない（RentalScaleUp）。
:::

いちばんの逆風は、街の側にある。家賃の値上がりや騒音を理由に、短い貸し出しを制限する都市が増えた。

:::fact
スペインの消費者問題を担う省は2025年12月、許可のない部屋の広告などを理由に、約6,400万ユーロの罰金を科した。マドリードの裁判所は2026年3月、支払いを止めてほしいという求めを退けた。罰金が正しいかどうかの判断は、まだ出ていない。Airbnbは争う考えだ（Euronews）。バルセロナの短期貸し出しの禁止は、2028年11月に完全に始まる予定だ（Wikipedia）。
:::

AIの会社も、旅行の入口をねらっている。2026年11月、OpenAIは旅行のAIを作るOdessiaを買った。Booking.comとExpediaは、ChatGPTの中から探せる。Airbnbは加わらず、自分のAIを作る道を選んだ。Chesky氏は、AIから来る客は「重要ではない数」だと話している（RentalScaleUp）。

## 入力した内容は、AIの学習に使われるか

使われることがある。止める設定もある。

:::fact
2026年4月のプライバシーポリシーの変更で、AIを作り、良くするために個人情報を使うと書かれた（RentalScaleUp）。止めるには、パソコンのサイトで「メニュー」「アカウント設定」「プライバシー」と進み、「データのプライバシー」にある、AI機能の改善に協力する項目のチェックを外す。チェックが付いていると、使われる（Airbnb公式ヘルプ。項目名は英語のページから訳した）。
:::

学習の前には、文章から名前や住所を見つけて、本物らしい偽の値に置き換える。ただし、日本語はまだ弱い。

:::fact
公式の技術ブログの図では、人名と地名を見つける正確さは、英語、スペイン語、フランス語、ドイツ語で高く、日本語とポーランド語で低い。メールアドレスやカード番号のように形の決まったものは、調べた6つの言語のすべてで正しく見つけられた。
:::

:::guess
日本語のメッセージに書いた名前や住所は、置き換えから漏れる可能性が、英語より高いとみられる。気になる人は、設定を切っておくのが確実だ。ほかのサービスは[AIの学習に使われるかの一覧](/ja/ai-training)で比べられる。
:::

## まとめ

数人で泊まる旅行、台所がほしい滞在、ホテルの少ない土地。この3つでは、Airbnbを見る価値がある。1人で1泊なら、[楽天トラベル](/ja/articles/rakuten-travel)や[じゃらんnet](/ja/articles/jalan)でホテルを探すほうが、手間が少ないことが多い。

予約の前に見るのは3つでよい。最後の合計の金額。全額が戻る最後の日。部屋のページの届け出番号。後払いを選んだら、引き落としの日も予定表に書いておく。
