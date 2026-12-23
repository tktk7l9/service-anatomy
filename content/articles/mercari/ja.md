---
service: "メルカリ"
title: "1.3兆円の中古品経済圏がクレジットカードを発行するまで — メルカリの循環と与信"
description: "日本最大のフリマアプリ、メルカリ。GMV1兆2,856億円（2026年6月期）の二次流通が、取引データを与信に変えてメルカードを500万枚発行するまでのビジネス転回と、PHPモノリスを4年がかりでGoマイクロサービスに置き換えた技術史を、決算短信と公式エンジニアリングブログから解剖する。"
lead: "2022年8月4日、メルカリの社内で「web-2」と呼ばれたPHPモノリスが停止した。2018年に始まった置き換えの完了までに4年かかっている。その裏で、中古品の売買データは与信データへと転化し、フリマアプリはクレジットカードを500万枚発行する金融事業者になった。循環経済と金融が絡み合う構造を解剖する。"
category: consumer-app
tags: [marketplace, c2c, fintech, go, kubernetes]
publishedAt: "2026-07-21"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
expires:
  - date: "2026-12-31"
    claim: "駿河屋との米国の合弁会社は12月に設立予定と書いている。設立されたか、店舗の開始時期が発表されたかを確かめる"
  - date: "2027-01-11"
    claim: "全額補償サポートプログラムの条件変更（2027年1月12日10時から）を予定として書いている。始まったら現在形に直す"
serviceUrl: "https://jp.mercari.com/"
vendor: "株式会社メルカリ"
origin: "JP"
heroTheme: "mercari"
scores: { product: 4.5, ux: 4.0, tech: 4.0, business: 4.0 }
techStack:
  - layer: "バックエンド"
    name: "Go + Kubernetes"
    confidence: confirmed
    evidence: "公式エンジニアリングブログに、PHP製モノリシックAPIサーバーをKubernetes基盤上のGoマイクロサービスへ置き換えたと明記"
    evidenceUrl: "https://engineering.mercari.com/en/blog/entry/20220830-15d4e8480e/"
  - layer: "コンテナ基盤"
    name: "Google Kubernetes Engine (GKE)"
    confidence: confirmed
    evidence: "公式エンジニアリングブログ（2023-10-30）に、メルカリのマイクロサービスはすべてGoogle Kubernetes Engine（GKE）のKubernetesクラスタ上で動いていると明記"
    evidenceUrl: "https://engineering.mercari.com/en/blog/entry/20231027-reducing-inter-zone-egress-costs-with-zone-aware-routing-in-mercaris-kubernetes-clusters/"
  - layer: "クラウド基盤"
    name: "Google Cloud / Google Cloud Spanner / Google Cloud Storage"
    confidence: confirmed
    evidence: "公式エンジニアリングブログに、セッション情報を保存するデータベースとしてCloud Spannerを選び、静的HTMLをGoogle Cloud Storage（GCS）から返す設計にしたと明記"
    evidenceUrl: "https://engineering.mercari.com/en/blog/entry/20220830-15d4e8480e/"
  - layer: "移行元モノリス"
    name: "PHP"
    confidence: confirmed
    evidence: "公式エンジニアリングブログに、PHP製Webサーバー（web-2）を2022年8月4日に停止したと明記。2018年5月の再設計開始から4年"
    evidenceUrl: "https://engineering.mercari.com/en/blog/entry/20220830-15d4e8480e/"
  - layer: "公式サイト配信"
    name: "Cloudflare + Google Cloud"
    confidence: confirmed
    evidence: "当サイトのHTTPヘッダー実観測（cf-ray: …-NRT・server: cloudflareとvia: 1.1 googleが併存、2026-07-21に観測し2026-09-28に再観測して変化なし）。Cloudflareの背後にGoogle Cloudのロードバランサ"
    evidenceUrl: "https://jp.mercari.com/"
sources:
  - label: "メルカリ 2025年6月期 決算短信（IFRS・連結・2025-08-05）"
    url: "https://pdf.irpocket.com/C4385/bffO/gPP8/rMjw.pdf"
    accessedAt: "2026-09-28"
  - label: "メルカリ 2026年6月期 決算短信（IFRS・連結・2026-08-05、TDnet開示資料の写し）"
    url: "https://finance-frontend-pc-dist.west.edge.storage-yahoo.jp/disclosure/20260805/20260804508114.pdf"
    accessedAt: "2026-10-06"
  - label: "メルカリ IR資料: FY2025.6 Mercari CEO and Shareholder Dialogue（MAU 2,300万・メルカード発行500万枚超）"
    url: "https://pdf.irpocket.com/C4385/K2Hn/r4i9/eYQn.pdf"
    accessedAt: "2026-09-28"
  - label: "メルペイ公式ニュース: 「メルカード ゴールド」の提供開始（2025-03-17）"
    url: "https://jp.merpay.com/news/2025/03/20250317mercardgold/"
    accessedAt: "2026-09-28"
  - label: "メルペイ公式ニュース: 街のお店やネットショップでも「メルカード」の分割払いを提供開始（2025-06-30）"
    url: "https://jp.merpay.com/news/2025/06/20250630installmentpayment/"
    accessedAt: "2026-09-28"
  - label: "メルカリ公式エンジニアリングブログ: The Four-Year history to migrate Mercari Web to Microservices（2022-08-30）"
    url: "https://engineering.mercari.com/en/blog/entry/20220830-15d4e8480e/"
    accessedAt: "2026-09-28"
  - label: "メルカリ公式エンジニアリングブログ: Microservice Migration at Mercari — The Ideal and the Real（2021-11-11）"
    url: "https://engineering.mercari.com/en/blog/entry/20211111-reality-of-microservices-migration/"
    accessedAt: "2026-09-28"
  - label: "メルカリ公式エンジニアリングブログ: Reducing Inter-Zone Egress Costs with Zone-Aware Routing in Mercari's Kubernetes Clusters（2023-10-30・GKE）"
    url: "https://engineering.mercari.com/en/blog/entry/20231027-reducing-inter-zone-egress-costs-with-zone-aware-routing-in-mercaris-kubernetes-clusters/"
    accessedAt: "2026-09-28"
  - label: "Quartr: Mercari (4385) Q1 2027 earnings summary（2026-11-12）"
    url: "https://quartr.com/events/mercari-inc-4385-q1-2027_o0BQ5HAO"
    accessedAt: "2026-12-21"
  - label: "コマースピック: メルカリ、MetaのAI「Muse」から出品・管理が可能に 価格変更は上下20％以内（2026-12-22）"
    url: "https://www.commercepick.com/archives/109917"
    accessedAt: "2026-12-22"
  - label: "メルカリ: 全額補償サポートプログラムの適用条件の一部変更（2026-12-07・2027-01-12から）"
    url: "https://jp-news.mercari.com/info/56258"
    accessedAt: "2026-12-22"
  - label: "メルカリ: お客さまのサービスのご利用状態に関する確認・管理記録の情報流出の可能性について（2026-12-18）"
    url: "https://about.mercari.com/press/news/articles/20261218_incidentreport/"
    accessedAt: "2026-12-22"
  - label: "メルカリ: クラウドサービスの委託先への不正アクセスによる情報流出の可能性について・対象件数の確定（2026-12-11）"
    url: "https://about.mercari.com/press/news/articles/20261211_incidentreport/"
    accessedAt: "2026-12-22"
  - label: "メルカリガイド: メルカリの手数料"
    url: "https://help.jp.mercari.com/guide/articles/65/"
    accessedAt: "2026-12-22"
  - label: "Impress Watch: メルカリと駿河屋が米国に合弁会社（2026-11-16）"
    url: "https://www.watch.impress.co.jp/docs/news/2157074.html"
    accessedAt: "2026-12-23"
incidents:
  - date: "2026-12-11"
    kind: "possible"
    via: "Fireworks AI（Notion AIの委託先）"
    summary: "従業員がNotion AIに入力した内容の一部が流出した可能性がある。顧客1,482人（うち1,032人は顧客IDのみ）、取引先571人、採用の応募者163人などが含まれる。"
    sourceUrls:
      - "https://about.mercari.com/press/news/articles/20261211_incidentreport/"
  - date: "2026-12-18"
    kind: "possible"
    summary: "社内システムの記録を見るための入口が、社外からも届く状態だった。担当者のメモに、7,216人の氏名、住所、電話番号、問い合わせの内容などが含まれていた。カード番号とパスワードは含まれない。"
    advice: "ログインして開くセルフチェックのページで、対象かどうかを確かめられる。"
    sourceUrls:
      - "https://about.mercari.com/press/news/articles/20261218_incidentreport/"
---

## サービス解説

メルカリは2013年開始のフリマアプリで、個人間（C2C）の中古品売買では日本最大のマーケットプレイスだ。スマホで撮って数十秒で出品できる手軽さと匿名配送の発明で、「家の不用品がお金になる」体験を大衆化した。現在は決済のメルペイ、クレジットカードのメルカード、米国事業を含むグループへ拡大している。

:::fact
2025年6月期の決算短信によれば、通期の売上収益は1,926億円（前年比2.8%増）、コア営業利益は275億円（同46%増）。国内フリマを中心とするMarketplaceのGMV（流通取引総額）は前年比4%増の1兆1,209億円。同期のIR資料（CEOと株主の対話）によれば、MAUは約2,300万人、2022年11月に発行を始めたメルカードは500万枚を超えた。

2025年3月にはゴールドカードを追加し、米国事業は通期で黒字化した（セグメント利益約7億円）。続く2026年6月期の決算短信では、売上収益2,292億円（前年比19.0%増）、コア営業利益441億円（同60.2%増）といずれも過去最高を更新し、Marketplace GMVは前年比14.7%増の1兆2,856億円と二桁成長に戻った。

2026年11月12日に発表された2027年6月期第1四半期（7〜9月）は、Quartrの決算まとめによれば売上収益630.5億円（前年同期比27.5%増）、コア営業利益150.1億円（同59.9%増）、親会社の所有者に帰属する四半期利益102.1億円（同104.6%増）で、通期の目標としてGMVの10〜15%増、Fintechのコア営業利益100億円以上、米国事業の黒字を掲げている。
:::

:::fact
黒字になった米国では、実店舗にも出る。2026年11月16日、ゲームやホビーの中古品を扱う駿河屋と、合弁会社「Mercari Surugaya Inc.」を設立すると発表した。Impress Watchによれば、出資比率はメルカリ51%、駿河屋49%で、12月の設立を予定する。ロサンゼルスを拠点に、エンタメ・ホビー商品の買い取りと販売をオンラインと店舗の両方で手がけ、US版のメルカリと「メルカリ グローバルアプリ」にも出品する。始める時期は決まり次第発表するとしている。
:::

:::pull
フリマアプリの本当の資産は在庫ではなく、誰が何を売り、いくらで買い、期日通りに送ったかという行動の履歴だ。メルカードはその履歴を与信に変換する装置である。
:::

::scorecard

## UX分析

メルカリのUXは「売る側の摩擦」を執拗に削ることに特徴がある。売り手が増えれば商品が増え、買い手が増えるという循環の起点を、出品体験に置いている。

- **出品が数十秒で終わる**。写真を撮ればカテゴリ・相場が提案され、バーコード出品や下書きの仕組みも揃う。「面倒だから捨てる」層を売り手に変えたのは、この初速の設計だ。
- **匿名配送が心理障壁を消した**。住所や本名を相手に知らせずに送れる仕組みは、個人間取引の最大の不安を制度側で吸収した発明で、後続サービスの標準になった。
- **相場の可視化が価格設定を代行する**。類似商品の売却実績が見えるため、素人でも「売れる価格」を数タップで付けられる。価格設定の専門知識を市場データが代替している。
- **値下げ交渉や独自マナーという文化コスト**。コメントでの値下げ交渉・専用出品などの自然発生的な慣習は、体験の温かさであると同時に、新規参加者には暗黙のルールとして学習コストになっている。

:::fact
出品の入口は、メルカリのアプリの外にも広がっている。コマースピックによれば、メルカリは2026年12月22日、Metaの個人向けAIエージェント「[Muse](/ja/articles/meta-ai)」から出品できるようにした。写真と情報を渡すと下書きができ、利用者が確かめて承認すると出品が終わる。価格・商品名・説明・発送までの日数の変更や、出品の停止と再開もできるが、価格の変更はいまの値段の上下20%以内に限られ、購入と決済、取引のメッセージ、評価はメルカリのアプリかWebで行う。2026年1月には外部のAIから機能を呼び出す「Mercari MCP」を公開し、6月にはChatGPT向けのアプリも出していた。
:::

:::fact
高額品の偽物への備えでは、買い手にも確認を求める。公式のお知らせ（2026年12月7日）によれば、2027年1月12日10時以降の購入では、鑑定の手数料が無料になるスニーカー・ファッション・アクセサリー・トレーディングカードの10万円以上の商品で「あんしん鑑定」を使わなかった場合、偽物の疑いをめぐる問題は全額補償の対象から外れる。商品が届かない、壊れているといった問題の扱いは変わらない。
:::

:::guess
AIに任せられる範囲の線の引き方には、メルカリが何を手放したくないかが表れている。出品の手間はAIに渡すが、大幅な値下げと、お金が動く場面と、相手への評価は自分のアプリに残す。取引の履歴を与信に使う会社にとって、そこは他社の画面に預けられない部分だとみられる。
:::

## 技術構成

::techstack

:::fact
公式エンジニアリングブログによれば、メルカリは2018年5月にWeb再設計プロジェクトを開始し、PHP製モノリスのAPIサーバーをKubernetes上のGoマイクロサービスへ置き換えた。セッション情報を保存するデータベースにはCloud Spannerを選び、静的HTMLはCloud Storage（GCS）から返す設計にした（外部アカウント認証のコールバックを受けるログイン・登録だけは、Goサーバーのweb-authに分けている）。段階的な移行を経て、旧PHPサーバー「web-2」は2022年8月4日に停止された——開始から4年である。2021年の別記事では、コア業務ロジックの移行が最難関で「十分なドメイン分析がまだできていない」と率直に認め、プロジェクト名も「移行」から「基盤開発（Robust Foundation for Speed）」へ改めている。2023年の同ブログは、メルカリのマイクロサービスがすべてGoogle Kubernetes Engine（GKE）上で動いていると明記している。
:::

:::guess
移行に4年かかった経緯とその困難を包み隠さず公開する姿勢は、採用広報であると同時に、「マイクロサービス移行は一度きりのイベントではなく恒常的な基盤投資である」という学習の共有とみられる。GKE・Spannerという Google Cloud中心の構成は、国内大手ではAWS採用が多数派の中で特徴的であり、KubernetesとSpannerの運用ノウハウ自体を技術ブランドの核に育てる意図があると推測される。当サイトの実観測でCloudflareがGoogle Cloudの前段に置かれている構成も、CDN・セキュリティ層と計算基盤を分離する現代的な二層の実例だ。
:::

訂正（2026年9月28日）。初版では記事の説明文で、PHPモノリスの置き換えを「8年がかり」と書いていたが、誤りだった。公式エンジニアリングブログによれば、再設計の開始は2018年5月、旧PHPサーバーの停止は2022年8月4日で、要した期間は4年である。

## 1か月に2度の「流出の可能性」

:::fact
2026年の11月から12月にかけて、メルカリは経路の違う2つの情報流出の可能性を公表した。12月18日の発表によれば、社内システムの記録を参照するためのAPIの一部が、社外からも届く状態になっていた。12月2日に社内の確認で見つけ、その日のうちに外からの接続を止めている。このシステムは会員登録の情報を持つものではないが、担当者が書いた管理用のメモに、氏名、住所、生年月日、電話番号、問い合わせや取引の内容などが含まれるものがあり、対象は7,216人。マイナンバー、クレジットカード番号、ログインのパスワードは含まれない。発表の時点で、この件による不正ログインは確認されていない。対象かどうかは、ログインして開くセルフチェックのページで確かめられる。
:::

:::fact
もう一つは、社内で使う[Notion](/ja/articles/notion) AIの委託先、Fireworks AIへの不正アクセスによるもので、従業員がNotion AIに入力した内容と回答の一部が流出した可能性がある。12月11日の発表で確定した対象は、顧客1,482人（うち1,032人は顧客IDのみ）、取引先571人、採用の応募者163人、派遣や業務委託、退職者などが1,674人だった。
:::

:::guess
2つに共通するのは、会員データベースの外側にあった情報だという点である。本体を固く守っても、対応の記録やAIへの相談の中に、個人の情報は写し取られていく。取引の履歴を与信に変える会社にとって、守る範囲をそうした周辺の記録まで広げることが、これからの信用の条件になるとみられる。
:::

## ビジネスモデル

メルカリの収益の中核はフリマの販売手数料で、そこに決済（メルペイ）・与信（メルカード）のFintech収益が積み上がる。

:::fact
公式のガイドによれば、出品は無料で、売れたときに販売価格の10%が販売手数料として引かれる。売上を銀行口座へ引き出すときは1回200円、急ぐ場合はさらに200円かかる。買う側は、クレジットカードやメルペイの残高で払えば手数料がなく、コンビニ、ATM、キャリア決済では金額に応じて100円から880円を払う。
:::

:::fact
2025年6月期は売上収益1,926億円に対しコア営業利益275億円と、前年から46%の増益。GMV 1兆1,209億円の二次流通を基盤に、メルカードは発行500万枚を超え、2025年6月30日からはメルカリ外の支払いにも分割払いを開放した。2026年6月期は売上収益2,292億円・コア営業利益441億円で、Fintechの債権残高は前年比44.4%増の3,581億円、米国事業のセグメント利益は約17億円に増えた。
:::

:::guess
2025年6月期はGMVが4%増、売上収益が2.8%増と伸びが鈍る中で、利益成長46%の主因は手数料事業の効率化とFintechの寄与拡大とみられる。2026年6月期にGMVが14.7%増と二桁成長へ戻ったことは、成熟したとみられていた本業にもまだ伸びしろがあったことを示唆している。フリマの取引履歴は、従来の信用情報では捉えられない「約束を守る個人」を発見できる与信データであり、カード会社としてのメルカリの構造的優位はここにある。売って得た残高で買い、カードで買った物をまた売る——お金と商品の両方が経済圏内を循環する設計は、外に漏れない消費のループを作る。次の天井はGMVの伸びだけでなく、この循環に金融をどこまで浸透させられるかだと推測される。
:::

訂正（2026年9月28日）。初版では推測の前提として「GMV成長が3%増」と書いていたが、誤りだった。2025年6月期の決算短信によれば、MarketplaceのGMVは前年比4%増で、3%（2.8%）は連結の売上収益の伸び率である。

PHPモノリスの停止に4年、フリマから金融への転回に10年。メルカリの解剖から見えるのは、派手なピボットではなく「同じ資産の別の使い方」を積み重ねる経営だ。中古品の山から始まった事業が、行動履歴という無形資産を掘り当て、カードを発行するに至る——二次流通の巨人は、データの一次生産者でもあった。
