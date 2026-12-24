---
service: "Uber Eats"
title: "「店と同じ値段」の出前は、だれが払っているのか — Uber Eatsを解剖する"
description: "Uber Eatsは、日本で約14万の店が使う出前と買い物のアプリだ。使う人に向けて、値段に足される4つのもの、「お店と同価格」の見分け方、月698円に上がったUber Oneの元が取れる回数、Woltの撤退とmenuの終了で変わった選び方、2027年4月の消費税1%、注文の情報とAIの学習、検索の技術とDelivery Heroの買収まで、公開情報から分析する（2026年12月23日時点）。"
lead: "出前は高い。その常識を、Uber Eatsは2026年に自分で壊しにいった。約2万4,000店で、料理の値段を店と同じにした。同じ年に、Woltは日本を去り、menuは終わった。残った会社が無料を競ういま、画面の合計には何が入っていて、だれがその差を負担しているのか。財布の側からたどる。"
category: consumer-app
tags: [marketplace, subscription, ai, payments, search]
publishedAt: "2026-12-23"
updatedAt: "2026-12-24"
lastVerified: "2026-12-23"
expires:
  - date: "2026-12-31"
    claim: "約350の自治体へ広げる計画（年末まで）と、店と同じ値段の店の数（2026年10月）を確かめる"
  - date: "2027-03-31"
    claim: "配達の食べ物の消費税が4月1日に1%へ下がる前の書き方をしている。始まったら直す。出前館の送料無料が続いているかも確かめる"
  - date: "2027-12-31"
    claim: "Delivery Heroの買収は2027年後半に完了の見通しと書いている"
serviceUrl: "https://www.ubereats.com/jp"
vendor: "Uber Technologies, Inc."
origin: "US"
heroTheme: "uber-eats"
scores: { product: 4.0, ux: 4.0, tech: 4.5, business: 4.0 }
techStack:
  - layer: "検索の意味を読むモデル"
    name: "Qwen (two-tower embedding)"
    confidence: confirmed
    evidence: "公式の技術ブログ（2026-04-14）が、Qwenを土台に、Uber Eatsのデータで調整したモデルを使うと説明"
    evidenceUrl: "https://www.uber.com/ca/en/blog/evolution-and-scale-of-ubers-delivery-search-platform/"
  - layer: "検索の索引"
    name: "Apache Lucene (HNSW)"
    confidence: confirmed
    evidence: "同じ記事が、HNSWという形の索引をLuceneの上に置き、飲食店と買い物で分けていると説明"
    evidenceUrl: "https://www.uber.com/ca/en/blog/evolution-and-scale-of-ubers-delivery-search-platform/"
  - layer: "モデルの学習"
    name: "PyTorch + Ray + DeepSpeed"
    confidence: confirmed
    evidence: "同じ記事が、学習に使う道具として挙げている"
    evidenceUrl: "https://www.uber.com/ca/en/blog/evolution-and-scale-of-ubers-delivery-search-platform/"
  - layer: "生成AIの機能"
    name: "Google / OpenAI / Meta"
    confidence: likely
    evidence: "公式のページが、入力を渡すことがある提供元の例として挙げている。日本版での組み合わせは確認できていない"
    evidenceUrl: "https://www.uber.com/au/en/legal/generative-ai-features-at-uber/"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Uber One", monthly: 698, yearly: 5598 }
  note: "学生は月298円。2026年7月28日に498円から698円へ上がった。入らなくても、注文のたびに手数料を払えば使える。"
  sourceUrls:
    - "https://www.uber.com/jp/ja/u/uber-one/"
    - "https://www.watch.impress.co.jp/docs/news/2128620.html"
sources:
  - label: "Wikipedia: Uber Eats（沿革、2025〜2026年の出来事）"
    url: "https://en.wikipedia.org/wiki/Uber_Eats"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: Uber Eats日本10周年（2026-10-13）"
    url: "https://www.watch.impress.co.jp/docs/news/2147675.html"
    accessedAt: "2026-12-23"
  - label: "ケータイ Watch: 10周年の発表会、店と同じ値段の店の数など（2026-10-13）"
    url: "https://k-tai.watch.impress.co.jp/docs/news/2147807.html"
    accessedAt: "2026-12-23"
  - label: "マイナビニュース: 数字で振り返る10年（2026-10-20）"
    url: "https://news.mynavi.jp/article/20261020-uber_eats/"
    accessedAt: "2026-12-23"
  - label: "Uber公式: Uber One（日本の料金、条件、解約）"
    url: "https://www.uber.com/jp/ja/u/uber-one/"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: Uber Oneの料金と特典の変更（2026-07-28）"
    url: "https://www.watch.impress.co.jp/docs/news/2128620.html"
    accessedAt: "2026-12-23"
  - label: "aumo: Uber Eatsの手数料の仕組み（2026-12-01更新）"
    url: "https://aumo.jp/articles/646619"
    accessedAt: "2026-12-23"
  - label: "aumo: 店が払う手数料"
    url: "https://business.aumo.jp/column/ubereats-commission-store"
    accessedAt: "2026-12-24"
  - label: "Uber公式: 「お店と同価格」の対象と注意"
    url: "https://www.uber.com/jp/ja/blog/ue-isp-2026"
    accessedAt: "2026-12-23"
  - label: "グルメ Watch: 約1万8,000店で「お店と同じ価格」（2026-03-20）"
    url: "https://gourmet.watch.impress.co.jp/docs/news/2094952.html"
    accessedAt: "2026-12-23"
  - label: "Business Insider Japan: 「お店と同じ価格」のねらい（2026年3月）"
    url: "https://www.businessinsider.jp/article/2603-uber-eats-same-price-strategy-and-food-delivery-market-in-japan/"
    accessedAt: "2026-12-23"
  - label: "J-CAST: 日本のフードデリバリー各社の業績と撤退（2026-08-23）"
    url: "https://www.j-cast.com/2026/08/23517331.html?p=all"
    accessedAt: "2026-12-23"
  - label: "BigGo ファイナンス: 出前館の2026年8月期の決算短信の要点（2026-10-15）"
    url: "https://finance.biggo.jp/news/jpx_tdnet_140120261013550031"
    accessedAt: "2026-12-23"
  - label: "GFS: Woltの撤退、menuの終了と、残る各社（2026年8月）"
    url: "https://official.gfs.tokyo/blog/hayashi-wolt-withdraws-menu-to-shut-down-where-is-japans-food-delivery-market-headed"
    accessedAt: "2026-12-23"
  - label: "米連邦取引委員会: Uber Oneをめぐる訴訟の記録"
    url: "https://ftc.gov/legal-library/browse/cases-proceedings/2423092-uber-ftc-v"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: Uber Oneの訴訟の内容とUberの反論（2025-04-22）"
    url: "https://gigazine.net/gsc_news/en/20250422-ftc-sues-uber-deceptive-subscriptions/"
    accessedAt: "2026-12-23"
  - label: "Uber決算発表（Seeking Alpha掲載）: 2026年第3四半期"
    url: "https://seekingalpha.com/pr/20712391"
    accessedAt: "2026-12-23"
  - label: "TNW: UberがDelivery Heroの買収で合意（2026-07-16）"
    url: "https://thenextweb.com/news/uber-delivery-hero-agreed-takeover-41-50"
    accessedAt: "2026-12-23"
  - label: "NeoTeo: Delivery Hero株の約87%を確保、完了は2027年後半の見通し（2026年11月）"
    url: "https://www.neoteo.com/en/uber-reports-8713-acceptance-in-delivery-hero-takeover-bid-closing-still-pending"
    accessedAt: "2026-12-23"
  - label: "Uber技術ブログ: Uber Eatsの検索の仕組み（2026-04-14）"
    url: "https://www.uber.com/ca/en/blog/evolution-and-scale-of-ubers-delivery-search-platform/"
    accessedAt: "2026-12-23"
  - label: "Uber公式: プライバシーに関するお知らせ（日本語、2026-09-01更新）"
    url: "https://www.uber.com/global/ja/privacy-notice-riders-order-recipients"
    accessedAt: "2026-12-23"
  - label: "Uber公式: プライバシーに関するお知らせ（英語、2026-12-04更新）"
    url: "https://uber.com/legal/privacy/"
    accessedAt: "2026-12-23"
  - label: "Uber公式: 生成AIの機能について（オーストラリア版）"
    url: "https://www.uber.com/au/en/legal/generative-ai-features-at-uber/"
    accessedAt: "2026-12-23"
  - label: "労働委員会命令データベース: Uber Japanほか1社事件（2022-10-04）"
    url: "https://www.mhlw.go.jp/churoi/meirei_db/mei/m12324.html"
    accessedAt: "2026-12-23"
  - label: "国税庁: 飲食料品の消費税率の引下げについて（令和8年12月）"
    url: "https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/pdf/0026008-127_pamphlet.pdf"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Uber Eats（注文する人）"
      use: always
  note: "機械学習モデルの学習に情報を使うと説明していて、学習だけを止める設定は見当たらない。英語の説明（2026-12-04）は、サポートへの電話の録音をAIの開発会社に売ることがあるとする（欧州経済領域・英国・スイスを除く）。日本が対象かは確認できない"
  sourceUrls:
    - "https://www.uber.com/global/ja/privacy-notice-riders-order-recipients"
    - "https://uber.com/legal/privacy/"
    - "https://www.uber.com/au/en/legal/generative-ai-features-at-uber/"
upcoming:
  - date: "2027-04-01"
    kind: "price"
    title: "持ち帰りと配達の食べ物の消費税が、8%から1%になる"
    summary: "飲食料品の税率が、2年のあいだ1%に下がる。店の中で食べる場合は10%のまま。値札をどこまで下げるかは、店が決める。"
    sourceUrls:
      - "https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/pdf/0026008-127_pamphlet.pdf"
---

Uber Eatsは、近くの店の料理や日用品を、配達員が届けてくれるアプリだ。家で寝込んでいる日、子どもから目を離せない夜、雨の昼休み。店に行けないときに、店のほうから来てもらう。

2026年、日本の出前アプリは大きく形を変えた。Woltが去り、menuが終わり、残った会社は「店と同じ値段」と「送料無料」で競っている。この記事では、使う人の財布に関わることを中心に、公開されている情報から読み解く。

## サービス解説

始まりは、2014年8月の米国サンタモニカだった。車で人を運ぶUberが、「UberFRESH」の名前で昼食を届けた。日本では、2016年9月に東京の8つの区、約150の店で始まった。

:::fact
10年後の2026年10月、日本で直近1か月に注文を受けた店は約14万、配達した人は約13万人になった。47都道府県のすべてにあり、注文は累計で10億回を超えた。1人の注文は、月に約3回から約5回に増えた（Impress Watch、マイナビニュース）。
:::

届けるものも、料理だけではない。コンビニは2019年、スーパーは2020年、ドラッグストアは2022年に加わった。ドラッグストアでよく売れるのは、水、ポカリスエット、OS-1だ。熱を出した日の買い物が、そのまま順位に出ている。

:::pull
Uber Eatsが売っているのは料理ではない。「家を出なくてよい30分」だ。
:::

::scorecard

## UX分析

- **待つ時間が見える**。店が作り始めたか、配達員がどこにいるかが地図で分かる。電話の出前で起きた「まだですか」の不安を、画面が引き受けた。
- **合計は、最後まで分からない**。料理の値段に、配達の手数料、サービス料、少額の手数料が足される。同じ店でも、時間、天気、距離で変わる。店を選ぶ画面の印象と、支払う額がずれやすい。
- **「店と同じ値段」が印で分かる**。対象の商品には「お店と同価格でお届け！」と付き、専用の一覧もある。値段への不信に、初めて画面で答えた。
- **会員になると、比べる手間が減る**。対象の店では、配達の手数料とサービス料が0円になる。ただし、最低の注文額は店ごとに違う。
- **話しかける入口は、日本ではまだ見えない**。買い物の一覧をAIが作る機能は、2026年2月に米国で始まった。日本で使えるという説明は、確認した資料になかった。

## 結局、いくら高いのか

出前が高く見える理由は、4つに分けられる。

| 足されるもの | 目安 | 小さくする方法 |
| --- | --- | --- |
| 店より高い値段 | 店による | 「お店と同価格」の印がある商品を選ぶ |
| 配達の手数料 | 店からの距離、混み具合、天気で変わる | 近い店を選び、昼と夜の混む時間を外す |
| サービス料 | 注文の約10% | 店の人が自分で届ける店では、かからない |
| 少額の手数料 | 780円未満で150円 | 2人分をまとめる |

（aumoの2026年12月の記事と、Uber公式の案内による）

:::fact
「お店と同じ価格」は2026年3月20日に約1万8,000店で始まり、10月には2万4,000店を超えた。ガスト、松屋、ピザハット、ローソン、成城石井などの店が入る。約14万店のうちの6分の1ほどだ。比べる元は、ふつうは店内で食べる値段で、持ち帰りの値段が安い店もある（Uber公式、グルメ Watch、ケータイ Watch）。
:::

:::guess
店と同じ値段の商品でも、手数料は別にかかる。1人で500円の料理を頼むと、少額の手数料とサービス料と配達の手数料で、料理と同じくらいの額が足されることもある。逆に、家族4人で4,000円を頼めば、固定の部分は薄まる。出前は、人数が多いほど割高さが小さくなる買い物だ。
:::

2027年の春には、もう1つ条件が変わる。食べ物の消費税だ。

:::fact
持ち帰りと配達の食べ物の消費税は、2027年4月1日から2年間、8%から1%に下がる。店の中で食べる場合は10%のままだ（国税庁）。
:::

:::guess
店で食べる場合との税の差は、2ポイントから9ポイントに広がる。1,000円の料理なら、90円の差になる。手数料は食べ物ではないので、対象にならないとみられる。値札を下げるかどうかは、店が決める。
:::

## Uber Oneは、何回で元が取れるか

:::fact
Uber Oneの料金は、2026年7月28日に月498円から698円へ上がった。年払いは5,598円。家族を1人、追加の料金なしで入れられる。学生は月298円で、349円から下がった（Impress Watch）。
:::

:::guess
1,500円の注文なら、サービス料の約10%で150円。配達の手数料を200円とすると、1回で350円が浮く。月に2回頼めば、698円はほぼ戻る計算になる。月に1回か、2か月に1回なら、入らないほうが安い。
:::

会社は、会員が節約した額の平均を月約2,432円と示している。ただしこれは、月に1回以上特典を使った人だけの平均で、会費も引かれていない（Uber公式）。

やめ方も、入る前に見ておきたい。アプリの「Uber One」から「メンバーシップを管理」、「終了する」と進む。違約金はない。自動で更新されるので、お試しのつもりなら、入った日に予定を書いておくとよい。

:::fact
米国の連邦取引委員会は2025年4月、同意なしに入会させた、やめにくくしたとして、Uberを訴えた。2026年5月に訴えの内容を改めていて、争いは続いている（米連邦取引委員会）。Uberは「同意なしに入会させたり、請求したりすることは決してない」と反論している（GIGAZINE）。
:::

## どのアプリを使うか

2026年、選択肢は減った。

:::fact
Woltは3月4日に日本でのサービスを終えた。KDDIの子会社が運営していたmenuも、9月30日で終えると8月に発表した。残る大手は、Uber Eats、出前館、韓国のCoupangの傘下のロケットナウだ（GFS、J-CAST）。
:::

| | Uber Eats | [出前館](/ja/articles/demaecan) | ロケットナウ |
| --- | --- | --- | --- |
| 店と同じ値段 | 24,000店超（10月） | 約25,000店（8月） | 対象の店 |
| 配達の手数料 | 店や時間で変わる | 出前館が届ける店は無料 | 無料 |
| サービス料 | 約10% | かかる（割合は公開されていない） | 無料 |
| 範囲 | 47都道府県 | 47都道府県 | 46都道府県、420の都市（8月） |

:::guess
たまに使う人は、まず送料のかからない2つで同じ店を探し、なければUber Eatsを見る、という順が得になりやすい。ただし、無料は長く続くとは限らない。出前館の2026年8月期は、82億8,800万円の営業赤字だった。無料の費用は、いまは会社が負担している。
:::

## 運ぶ人は、だれに雇われているのか

配達員は、会社の社員ではない。都合のよい時間にアプリを開き、1件ごとに引き受ける。

:::fact
東京都労働委員会は2022年10月4日、配達員は労働組合法でいう「労働者」にあたると判断し、組合との話し合いに誠実に応じるよう会社に命じた。その後の審査の結果は、確認した資料には載っていなかった。
:::

10年の節目の会では、47都道府県のすべてで配達した人が表彰された。いっぽう、雨の日や夜の配達の危険は、画面からは見えない。受け取りを玄関先の「置き配」にする、部屋の番号を正しく入れる、暗い建物では明かりを点ける。1件を早く終えられるようにすることは、使う人にもできる。

## 技術構成

::techstack

「辛いもの」「体にやさしい」。店の名前ではない言葉で探しても、それらしい店が出る。言葉が一致するかではなく、意味が近いかで探しているためだ。

:::fact
公式の技術ブログによれば、検索の言葉と商品を、それぞれ数字の並びに変えて、近いものを選ぶ。土台は公開されているモデルのQwenで、数億件のUber Eatsのデータで調整した。1つのモデルが、飲食店も買い物も、すべての国を受け持つ。
:::

:::fact
探す相手は、数十億の商品だ。1か所で比べる候補を1,200件から約200件に減らすと、かかる時間は34%、計算の量は17%減り、結果はほとんど変わらなかった。数字の細かさを落とす工夫でも、時間は半分以下になった（同じ記事）。
:::

## ビジネスモデル

お金は、3つの方向から入る。店、注文する人、そして会員の月額だ。

:::fact
店が払う手数料は、配達の注文で売上の35%、店が自分で届ける注文で15%、持ち帰りの注文で12%と紹介されている（aumo、2026年12月確認）。会員は世界で、会員でない人の約2.5倍注文し、売上の半分を超える（Impress Watch）。
:::

:::guess
店の値段が高くなるのは、この35%を商品の値段に乗せるからだとみられる。「お店と同じ価格」は、会社が手数料を実質的に下げて成り立たせている、という見方がある（Business Insider Japan）。取り分を減らしても、注文の回数を増やすほうを選んだことになる。
:::

:::fact
日本の事業は、2025年まで3年続けて黒字だった（J-CAST）。世界では、2026年7〜9月の配達の取扱高が285億ドルで、前の年より22%増えた。配達の売上は55億ドルだ（Uberの決算発表）。
:::

次の一手は、買収だ。Uberは2026年7月、世界の出前大手Delivery Heroを、1株41.5ユーロで買うことに合意した。会社全体の価値は148億ドルになる。11月には株の約87%を確保したが、各国の審査が残っていて、完了は2027年の後半になる見通しだ。

## 注文の情報は、AIの学習に使われるか

使われることがある。学習だけを止める設定は、説明の中に見当たらない。

:::fact
Uberの日本語の説明（2026年9月1日更新）は、「機械学習モデルのトレーニングを含む分析、研究、製品開発」に情報を使うと書く。集める情報には、注文の内容、チャットの記録、通話の録音が含まれる。
:::

英語の説明には、さらに踏み込んだ一文が加わった。

:::fact
2026年12月4日に更新された英語の説明は、サポートへの電話の録音を、AIを作る会社に売り、その会社の学習に使わせることがあるとしている。欧州経済領域、英国、スイスでは行わないとの注が付く。確認した日本語の説明には、この一文はなかった。
:::

:::guess
日本の利用者の通話が対象になるかは、この2つの説明からは決められない。気になる人は、電話ではなくアプリの中で問い合わせ、住所や体調などの余計なことを話さないのが無難だ。広告に注文の履歴を使わせるかどうかは、プライバシーセンターで選べる。ほかのサービスは[AIの学習に使われるかの一覧](/ja/ai-training)で比べられる。
:::

## まとめ

まず「お店と同価格」の印を探す。次に、支払いの画面で合計を見る。この2つだけで、「思ったより高かった」はかなり減らせる。

月に2回以上頼むなら、Uber Oneを1か月試して、浮いた額を数えてみるとよい。それより少ないなら、送料のかからないアプリと見比べるほうが、家計には効く。
