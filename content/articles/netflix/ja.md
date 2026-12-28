---
service: "Netflix"
title: "クラウドに全部を預けた会社が、配信だけは自前の箱を置く — Netflixの二層構造"
description: "7年かけて自社データセンターを捨てAWSへ完全移行したNetflixは、動画のバイトを運ぶCDNだけは自作アプライアンスを世界のISPに無償で置く。HTTPヘッダー1行に現れた「制御はクラウド・配信は自前」の二層構造を、公式資料と決算資料から解剖する。"
lead: "netflix.comにリクエストを送ると、viaヘッダーにAWS us-west-2のインスタンスと、東京のインターネットエクスチェンジに置かれたnflxvideo.netの機器が1行で並ぶ。クラウド移行の伝道師でありながら、動画配信だけは自前のハードウェアを1,000超のISPに配る——この一見矛盾した設計の合理を解剖する。"
category: media
tags: [streaming, video, aws, cdn, microservices]
publishedAt: "2026-07-21"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
expires:
  - date: "2027-01-31"
    claim: "LYPプレミアム with Netflixが月890円からのままか、広告つき990円・スタンダード1,790円・プレミアム2,590円と追加メンバー590円に変わりがないかを確かめる"
serviceUrl: "https://www.netflix.com/"
vendor: "Netflix, Inc."
origin: "US"
heroTheme: "netflix"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 5.0 }
techStack:
  - layer: "クラウド基盤"
    name: "AWS"
    confidence: confirmed
    evidence: "AWS公式導入事例に、4つのAWSリージョンで運用し数千のオートスケーリンググループでトラフィックを処理、Aurora・EKS・EMR等を利用と明記"
    evidenceUrl: "https://aws.amazon.com/solutions/case-studies/netflix/"
  - layer: "AWSマネージドサービス"
    name: "Amazon Aurora / Amazon EKS / Amazon EMR"
    confidence: confirmed
    evidence: "AWS公式導入事例に、リレーショナルDBをAmazon Auroraへ集約、Amazon EKSへ移行、大規模データ処理にAmazon EMRを利用と明記（2026-09-28確認）"
    evidenceUrl: "https://aws.amazon.com/solutions/case-studies/netflix/"
  - layer: "動画配信CDN"
    name: "Open Connect (in-house CDN appliances)"
    confidence: confirmed
    evidence: "公式Open Connectサイトに、1,000超のISPと連携し、自社設計のアプライアンス（OCA）を条件を満たすISPへ無償で設置提供（ISP側負担はラック・電源・接続のみ）と明記"
    evidenceUrl: "https://openconnect.netflix.com/en/"
  - layer: "カオスエンジニアリング"
    name: "Chaos Monkey (Simian Army)"
    confidence: confirmed
    evidence: "公式テックブログに、本番環境で意図的に障害を起こすSimian Army（Chaos Monkey等）の設計と運用を明記。カオスエンジニアリングという分野の出発点"
    evidenceUrl: "https://netflixtechblog.com/the-netflix-simian-army-16e57fbab116"
  - layer: "エッジプロキシ"
    name: "Envoy"
    confidence: likely
    evidence: "当サイトのHTTPヘッダー実観測（server: envoy・x-envoy-upstream-service-time、2026-07-21。2026-09-28の再観測でも同じ）。InfoQの報道（2023-09）は、Netflix公式テックブログの記事を引いて、サービス間通信の機能をEnvoyに集約する判断を伝えている。公式ブログ本体は当サイトから取得できず未確認のためlikelyに留める"
  - layer: "公式サイト配信"
    name: "AWS + Open Connect"
    confidence: confirmed
    evidence: "当サイトのHTTPヘッダー実観測で、viaヘッダーにus-west-2のEC2インスタンスIDと東京IXのnflxvideo.netホストが併記される（2026-07-21。2026-09-28の再観測でも同じ構成）。制御プレーン=AWS・配信エッジ=Open Connectの二層が1行で観測できる"
    evidenceUrl: "https://www.netflix.com/"
sources:
  - label: "Netflix IR: 2026年第3四半期 株主向けレター（2026-10-20）"
    url: "https://s22.q4cdn.com/959853165/files/doc_financials/2026/q3/FINAL-Q3-26-Shareholder-Letter.pdf"
    accessedAt: "2026-12-21"
  - label: "Netflix IR: Form 10-K（Netflix, Inc.・2025年度通期・2026-01-23提出）"
    url: "https://s22.q4cdn.com/959853165/files/doc_financials/2025/ar/99482238-46b2-4d0d-b292-40e6781bdf03.pdf"
    accessedAt: "2026-11-03"
  - label: "AWS公式導入事例: Netflix on AWS（4リージョン・Aurora/EKS/EMR）"
    url: "https://aws.amazon.com/solutions/case-studies/netflix/"
    accessedAt: "2026-09-28"
  - label: "Netflix公式: Open Connect（ISP向け自社CDNプログラム）"
    url: "https://openconnect.netflix.com/en/"
    accessedAt: "2026-09-28"
  - label: "Netflix公式テックブログ: The Netflix Simian Army（Chaos Monkeyの原典・2011）"
    url: "https://netflixtechblog.com/the-netflix-simian-army-16e57fbab116"
    accessedAt: "2026-07-21"
  - label: "Netflix IR: 2025年第4四半期 株主向けレター（2026-01-20）"
    url: "https://s22.q4cdn.com/959853165/files/doc_financials/2025/q4/FINAL-Q4-25-Shareholder-Letter.pdf"
    accessedAt: "2026-11-03"
  - label: "Netflix IR: 2026年第2四半期 株主向けレター（2026-07-16）"
    url: "https://s22.q4cdn.com/959853165/files/doc_financials/2026/q2/FINAL-Q2-26-Shareholder-Letter.pdf"
    accessedAt: "2026-11-03"
  - label: "InfoQ（報道）: Netflixのゼロ設定サービスメッシュ（2023-09・Envoyの採用）"
    url: "https://www.infoq.com/news/2023/09/zero-config-service-mesh-netflix"
    accessedAt: "2026-09-28"
  - label: "MediaDogs: Netflixが約2年ぶり値上げ、広告つき990円・プレミアム2590円に（2026-11-15）"
    url: "https://mediadogs.jp/2026/11/15/netflix-price-increase-2026/"
    accessedAt: "2026-12-22"
  - label: "ASCII: Netflixが値上げ、広告つきプランは月990円に（2026-11-16、英語版）"
    url: "https://ascii.jp/en/elem/000/004/451/4451909/"
    accessedAt: "2026-12-22"
  - label: "Engadget: ParamountがWarner Bros. Discoveryを買収へ、Netflixに28億ドルを支払う（2026-02-27）"
    url: "https://www.engadget.com/entertainment/paramount-agrees-to-buy-warner-bros-discovery-pays-netflix-28-billion-for-breakup-215936514.html"
    accessedAt: "2026-12-22"
  - label: "Netflix公式: 2026 ワールド・ベースボール・クラシック、日本で最も視聴された配信に（2026-03-25）"
    url: "https://about.netflix.com/ja/news/2026-world-baseball-classic-most-watched-netflix-japan"
    accessedAt: "2026-12-23"
  - label: "Fortune: Reed Hastings氏がNetflixの取締役を退任へ（2026-04-16、英語）"
    url: "https://fortune.com/2026/04/16/netflix-reed-hastings-depart-board-warner-stock-results/"
    accessedAt: "2026-12-23"
  - label: "Netflixヘルプセンター: プランと料金（画質、同時に見られる数）"
    url: "https://help.netflix.com/ja/node/24926"
    accessedAt: "2026-12-23"
  - label: "Netflixヘルプセンター: 世帯の外の人との共有と追加メンバー"
    url: "https://help.netflix.com/ja/node/123277"
    accessedAt: "2026-12-23"
  - label: "Netflixヘルプセンター: 解約と一時停止"
    url: "https://help.netflix.com/ja/node/407"
    accessedAt: "2026-12-23"
  - label: "charagoo: 日本の3つのプランの違いと追加メンバーの料金（2026年12月）"
    url: "https://charagoo.jp/netflix-price/"
    accessedAt: "2026-12-23"
  - label: "セレクトラ: LYPプレミアム with Netflixの料金と注意点（2026-12-07更新）"
    url: "https://selectra.jp/streaming/netflix/lyp-premium"
    accessedAt: "2026-12-23"
pricing:
  currency: JPY
  free: false
  plans:
    - { name: "広告つきスタンダード", monthly: 990 }
    - { name: "スタンダード", monthly: 1790 }
    - { name: "プレミアム", monthly: 2590 }
  note: "2026年11月14日に100円から300円上がった。一緒に住んでいない人を足すと、1人あたり月590円かかる。広告つきは、LINEヤフーの「LYPプレミアム with Netflix」なら月890円だった（2026年12月7日時点）。"
  sourceUrls:
    - "https://mediadogs.jp/2026/11/15/netflix-price-increase-2026/"
    - "https://help.netflix.com/ja/node/24926"
    - "https://selectra.jp/streaming/netflix/lyp-premium"
cancellation:
  plan: "3つのプランすべて"
  ends: period-end
  refund: none
  note: "早めに手続きをしても、請求期間の終わりまで見られる。カードで払う人は、やめる代わりに1か月ずつ、最長3か月まで止められる。"
  sourceUrls:
    - "https://help.netflix.com/ja/node/407"
    - "https://charagoo.jp/netflix-price/"
---

## サービス解説

Netflixは世界190カ国超で展開する映像ストリーミングサービスだ。1997年にDVD郵送レンタルとして始まり、2007年にストリーミングへ転換。オリジナル作品への大規模投資と、視聴データに基づくパーソナライズで、テレビの視聴習慣そのものを置き換えてきた。

:::fact
年次報告書（10-K）と2026年1月の決算発表によれば、2025年度通期の売上は452億ドルで前年比16%増、営業利益は133億ドル（営業利益率29.5%）、純利益は110億ドル。第4四半期に有料メンバーシップは3億2,500万を突破し、広告収入は15億ドル超と前年の2.5倍に伸びた。2026年通期の売上ガイダンスは当初507億〜517億ドルで、2026年7月の第2四半期決算で510億〜514億ドルに絞り込まれた。第2四半期の売上は126億ドル（前年比13%増）、営業利益率は33.4%。2026年の広告収入は約30億ドルと、ほぼ倍増を見込んでいた（10月の第3四半期株主向けレターで約27億ドルに下方修正）。
:::

:::fact
日本では2026年、作品ではなく野球の中継が、いちばん見られた1本になった。公式発表（2026-03-25）によれば、Netflixは2026年のワールド・ベースボール・クラシック全47試合を日本で独占配信し、合わせて3,140万人が見た。日本対オーストラリア戦は1,790万人で、ドラマや映画、アニメを抜いて、日本で最も見られた1つの配信になった。

会社の顔も替わった。1997年に会社をつくったReed Hastings氏は、2026年6月の株主総会で取締役に立候補せず、29年続けて経営に関わった会社を離れると発表した（Fortune、2026-04-16）。経営は、2023年1月からTed Sarandos氏とGreg Peters氏の2人のCEOが担っている。
:::

:::pull
viaヘッダー1行に、この会社の設計思想が全部書いてある。計算はAWSに預け、バイトは自前の箱で運ぶ。
:::

::scorecard

## UX分析

NetflixのUXは「選ぶ手間を消す」ことに全振りされている。その洗練と、その代償の両方が観察できる。

- **サムネイルまで個人化される**。同じ作品でも利用者の視聴履歴によって表示される画像が変わる。カタログを「探す棚」ではなく「自分向けの提案」として提示する設計は、他の動画サービスの標準を作った。
- **再生までの摩擦が極端に少ない**。次エピソードの自動再生、イントロスキップ、途中再開の同期——「見続ける」ための障害物を系統的に排除している。一方で自動再生は視聴時間を最大化する装置でもあり、意図的に見るのをやめる操作をユーザー側に要求する。
- **世界同時配信と多言語体験**。字幕・吹替の品質と網羅性が「非英語作品の世界ヒット」を可能にし、コンテンツ戦略とUXが直結している。
- **広告付きプランで価格の階段を作った**。安い入口から広告なし・高画質・同時視聴数へ登る段差の設計は、解約ではなくダウングレードへ誘導する退路の用意でもある。

### 日本では、どのプランを選ぶか

| | 広告つきスタンダード | スタンダード | プレミアム |
| --- | --- | --- | --- |
| 月額 | 990円 | 1,790円 | 2,590円 |
| 画質 | 1080p | 1080p | 4K、HDR |
| 同時に見られる数 | 2台 | 2台 | 4台 |
| ダウンロードできる端末 | 2台 | 2台 | 6台 |
| 離れて住む人を足す | できない | 1人まで | 2人まで |

:::fact
離れて住む家族は、同じ世帯の人とは扱われない。「追加メンバー」として足すと、1人月590円かかる（Netflixのヘルプセンター、charagoo）。広告つきのプランでは、鍵の印が付いた作品は見られない。無料で試せる期間はない。
:::

- **まず広告つきで始める**。画質と同時に見られる数は、スタンダードと同じだ。違いは、広告、見られない作品、離れた家族を足せるかどうかになる。
- **LINEを使う人は、入り口を比べる**。「LYPプレミアム with Netflix」は、2026年12月7日の時点で、値上げ前の月890円からのままだ（セレクトラ）。いつまで続くかは示されていない。
- **やめる手続きは、いつしてもいい**。解約しても、払った期間の終わりまで見られる。カードで払う人なら、1か月ずつ、最長3か月まで止めることもできる。

日本の1位と2位の違いは、[NetflixとU-NEXTの比較](/ja/compare/netflix-vs-unext)にまとめた。ディズニーやピクサーの作品が目当てなら、[Disney+](/ja/articles/disney-plus)の入り方を見てほしい。

## 技術構成

::techstack

:::fact
Netflixは2008年の自社データセンター障害を機にクラウド移行を開始し、7年をかけて移行を完了した。AWS公式導入事例には、現在4つのAWSリージョンで数千のオートスケーリンググループを運用し、Aurora・EKS・EMR等を利用していると明記されている。一方、動画のバイトを運ぶCDNは自社開発のOpen Connectで、公式サイトによれば1,000超のISPと連携し、自社設計のアプライアンスを条件を満たすISPに無償で設置している。本番環境で意図的に障害を注入するChaos Monkey（Simian Army）はこの会社が生んだ運用文化で、カオスエンジニアリングという分野の原点になった。当サイトの実観測でも、netflix.comへのリクエストのviaヘッダーにus-west-2のインスタンスと東京IXのnflxvideo.netホストが併記され、二層構造がそのまま見える。
:::

:::guess
制御プレーンをAWSに預けながら配信だけ自前に戻した判断は、コスト構造の非対称に帰着するとみられる。ログイン・推薦・課金のトラフィックは複雑だが総量は小さく、クラウドの柔軟性が勝つ。動画のバイトは単純だが総量が桁違いで、クラウドの転送課金では成立しない——ISPの網内に箱を置いて配信をローカル化する方が、自社にもISPにも安い。ChaosMonkeyに象徴される「壊れる前提の設計」も、数百のマイクロサービスをクラウドで動かす以上、障害を例外でなく日常として扱うしかないという規模の帰結と推測される。
:::

## ビジネスモデル

Netflixの収益はサブスクリプションを中核に、広告付きプランという第二のエンジンが立ち上がりつつある。

:::fact
2025年度は売上452億ドル・営業利益率29.5%と、値上げと広告の両輪で利益率が前年の26.7%から改善した。広告収入は15億ドル超で前年比2.5倍、2026年は約30億ドルへほぼ倍増する見込みとされていた（2026年7月の第2四半期決算でも維持）。2026年10月20日の第3四半期株主向けレターでは、一部の広告機能の提供が少し遅れたとして、2026年の広告収入の見通しを約27億ドルへ下げた。同四半期の売上は129億ドル（前年同期比12%増）、営業利益率は34.6%（前年同期は28.2%）で、2026年通期は売上511億ドル（13%増）、営業利益率31.5%を見込む。フリーキャッシュフローは95億ドルに達した。
:::

:::fact
値上げは2026年も続いた。MediaDogsによれば、米国では3月に全プランが上がり、スタンダードは19.99ドルになった。日本でも11月14日に、広告つきが890円から990円、スタンダードが1,590円から1,790円、プレミアムが2,290円から2,590円になった（いずれも税込・月額）。既存の会員は、12月14日以降の請求日から順に新料金へ移る。2015年の日本上陸時は税抜650円からで、値上げは2018年、2021年、2024年に続いて4回目にあたる。通信会社などを通じて契約している場合は、案内も適用時期もその会社による。
:::

:::fact
買収で大きくなる道は、いったん選びかけて降りた。Engadgetによれば、NetflixはWarner Bros. Discoveryの映像部門を買う契約を結んでいたが、2026年2月、同社の取締役会がParamount Skydanceの1株31ドルの提案を上と判断し、Netflixは対抗案を出さなかった。契約を破棄する対価の28億ドルは、Paramountが支払った。
:::

:::guess
広告事業の急伸は、加入者数の成長が飽和に近づく中で「1加入者あたりの収益化面」を増やす転換とみられる。四半期ごとの加入者数開示をやめた判断も、評価軸を「人数」から「視聴時間と収益」へ移す意図の表れだろう。ライブイベントやゲームへの拡張は、解約率を下げる「毎日開く理由」への投資であり、ストリーミング競争の主戦場が獲得から維持へ移ったことを示していると推測される。
:::

自社データセンターを捨てた最初の巨大サービスであり、同時にCDNだけは自前ハードウェアに回帰した会社。Netflixの解剖が示すのは、「クラウドか自前か」という二択の不毛さだ。ワークロードごとに経済が違う以上、答えは常に混成になる——viaヘッダーの1行は、その教科書的な実例である。
