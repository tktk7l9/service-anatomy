---
service: "サイボウズ Kintone"
title: "クラウドの時代に、自社ラックでKubernetesを組む — サイボウズの自前主義を解剖する"
description: "ノーコード業務アプリ基盤Kintoneを擁するサイボウズ。国内向けサービスはAWSでもGCPでもなく、国内東西のデータセンターに数千台のサーバーを並べ、Kubernetes基盤「Neco」を自社開発で運用する異色のSaaS企業を、公式エンジニアリングブログとIR資料から解剖する。営業利益は前年比2倍になった。"
lead: "当サイトが解剖してきたSaaSは、ほぼ例外なくAWSかGoogle Cloudの上にいた。サイボウズは違う。国内東西のデータセンターにラックを借り、数千台のサーバーで自社開発のKubernetes基盤「Neco」を回し、その上でKintoneを動かす。クラウド全盛の時代にオンプレミスを選び続ける合理と、営業利益が2倍になった決算を解剖する。"
category: saas
tags: [no-code, groupware, kubernetes, on-premises, b2b]
publishedAt: "2026-07-21"
updatedAt: "2026-12-22"
lastVerified: "2026-12-21"
serviceUrl: "https://kintone.cybozu.co.jp/"
vendor: "サイボウズ株式会社"
origin: "JP"
heroTheme: "cybozu-kintone"
scores: { product: 4.0, ux: 3.5, tech: 4.5, business: 4.5 }
techStack:
  - layer: "インフラ基盤"
    name: "Neco (in-house Kubernetes platform)"
    confidence: confirmed
    evidence: "公式エンジニアリングブログに、数千台規模の自社KubernetesクラスタとしてKintone・Garoon・サイボウズOfficeを支えると明記。サーバー管理のSabakan・クラスタ管理のCKEを自社開発し、BMC診断による故障検知と自動復旧まで自動化"
    evidenceUrl: "https://blog.cybozu.io/entry/2025/04/11/112000"
  - layer: "データセンター"
    name: "On-premises (data centers in eastern and western Japan)"
    confidence: confirmed
    evidence: "公式エンジニアリングブログに、国内複数のデータセンターにラックを借りて自社運用し、東西分散で耐災害性を確保していると明記"
    evidenceUrl: "https://blog.cybozu.io/entry/2025/06/16/080000"
  - layer: "分散ストレージ"
    name: "Rook + Ceph"
    confidence: confirmed
    evidence: "公式エンジニアリングブログに、Rook/Cephによる分散ストレージでラック間のデータ移動を安全に行う運用を明記（2026-07）"
    evidenceUrl: "https://blog.cybozu.io/entry/2026/07/08/090000"
  - layer: "全文検索"
    name: "Elasticsearch"
    confidence: confirmed
    evidence: "Elastic公式導入事例に、クラウドサービス基盤の全文検索機能をElasticsearchで刷新と明記"
    evidenceUrl: "https://www.elastic.co/jp/customers/cybozu"
  - layer: "製品サイト配信"
    name: "Apache + Amazon CloudFront"
    confidence: confirmed
    evidence: "当サイトのHTTPヘッダー実観測（server: Apache・x-cache: RefreshHit from cloudfront、2026-07-21）。製品本体は自社基盤だがマーケティングサイトはCloudFront経由"
    evidenceUrl: "https://kintone.cybozu.co.jp/"
  - layer: "米国向けサービス基盤"
    name: "AWS"
    confidence: confirmed
    evidence: "公式発表（2019-09）に、US向けKintoneをUS国内のAWSデータセンターから提供し、国内事業は自社基盤で運用を続けると明記。公式エンジニアリングブログ（2020-07）に、2020年6月21日に全US顧客のAWS移行が完了したと明記"
    evidenceUrl: "https://topics.cybozu.co.jp/news/2019/09/09-8487.html"
  - layer: "生成AI推論"
    name: "Amazon Bedrock"
    confidence: confirmed
    evidence: "公式エンジニアリングブログ（2025-01）に、Amazon Bedrockによる推論を利用するためにAWS基盤を整備し、KintoneのAPサーバーからAWS上のサーバーを介してLLMを呼び出すと明記"
    evidenceUrl: "https://blog.cybozu.io/entry/2025/01/22/112000"
sources:
  - label: "サイボウズ公式IR: 2025年12月期 事業ダイジェスト（売上高374.3億円・前年比26.1%増・営業利益101億円）"
    url: "https://cybozu.co.jp/company/ir/meeting/pdf/2512_02.pdf"
    accessedAt: "2026-09-28"
  - label: "サイボウズ公式IR: IRグループ面談資料（2026-08-27・2026年12月期上期 売上高207.8億円・kintone契約4.2万社）"
    url: "https://cybozu.co.jp/assets_2026/pdf/ir/event/2608_01.pdf"
    accessedAt: "2026-12-21"
  - label: "Cybozu Inside Out: サイボウズのKubernetes基盤「Neco」の紹介（2025-04-11）"
    url: "https://blog.cybozu.io/entry/2025/04/11/112000"
    accessedAt: "2026-07-21"
  - label: "Cybozu Inside Out: Cybozu.comが稼働するデータセンター（2025-06-16）"
    url: "https://blog.cybozu.io/entry/2025/06/16/080000"
    accessedAt: "2026-07-21"
  - label: "マイナビニュース: サイボウズ2025年度通期決算 記者説明会（kintone売上216.9億円・契約3.9万社・2026-02-25）"
    url: "https://news.mynavi.jp/techplus/article/20260225-4165084/"
    accessedAt: "2026-07-21"
  - label: "サイボウズ公式発表: US向けにAWS基盤のkintoneを提供開始（2019-09-09）"
    url: "https://topics.cybozu.co.jp/news/2019/09/09-8487.html"
    accessedAt: "2026-09-28"
  - label: "Cybozu Inside Out: AWS移行が完了したUS版kintoneと、これからの挑戦（2020-07-02）"
    url: "https://blog.cybozu.io/entry/2020/07/02/000000"
    accessedAt: "2026-09-28"
  - label: "Cybozu Inside Out: 生成AI技術を活用したkintoneの新機能とシステム概要（2025-01-22・Amazon Bedrock）"
    url: "https://blog.cybozu.io/entry/2025/01/22/112000"
    accessedAt: "2026-09-28"
  - label: "Kintone（米国）公式: Security（AWSのホスティング基盤を利用と明記）"
    url: "https://www.kintone.com/en-us/security/"
    accessedAt: "2026-09-28"
  - label: "サイボウズ: 「Kintone」のブランドロゴをリニューアル（2026-12-17・英語表記の統一）"
    url: "https://topics.cybozu.co.jp/news/2026/12/17-19609.html"
    accessedAt: "2026-12-22"
  - label: "サイボウズ: ノンデスクワーカー向けアプリ「kintone Touch」をリリース（2026-12-14）"
    url: "https://topics.cybozu.co.jp/news/2026/12/14-19603.html"
    accessedAt: "2026-12-22"
  - label: "株探ニュース（Yahoo!ファイナンス）: サイボウズ、1-9月期（3Q累計）経常が12％増益で着地・7-9月期は3％減益（2026-11-12）"
    url: "https://finance.yahoo.co.jp/news/detail/57d1013572a0fe6f4c138e8f5a6e4b76107dc436"
    accessedAt: "2026-12-22"
  - label: "kintone公式: 料金"
    url: "https://kintone.cybozu.co.jp/price/"
    accessedAt: "2026-12-22"
  - label: "サイボウズ公式: クラウドサービスの価格体系改定および kintone「ワイドコース」開始のお知らせ（2024-05-30）"
    url: "https://topics.cybozu.co.jp/news/2024/05/30-18782.html"
    accessedAt: "2026-12-22"
  - label: "Aurant Technologies: kintone値上げ｜10人未満は2026年11月から10ユーザー分に"
    url: "https://aurant-technologies.com/blog/kintone-minimum-10-users/"
    accessedAt: "2026-12-22"
  - label: "kintone公式ヘルプ: AI機能のセキュリティとプライバシー"
    url: "https://jp.kintone.help/k/en/ai/ai_security"
    accessedAt: "2026-12-22"
aiTraining:
  plans:
    - name: "kintone AI"
      use: none
  note: "入力されたデータを、モデルの学習の目的で保存したり使ったりしないと公式ヘルプに書いている。"
  sourceUrls:
    - "https://jp.kintone.help/k/en/ai/ai_security"
---

## サービス解説

サイボウズは1997年創業のグループウェア企業で、現在の主力はノーコード業務アプリ基盤のKintoneだ。プログラミングなしにフォーム・データベース・業務フローを組み立てられるツールで、現場の非エンジニアが自分の部署の業務アプリを作る、という使われ方を想定している。「チームワークあふれる社会を創る」という理念と、「100人いれば100通りの働き方」を掲げる人事制度でも知られる。

:::fact
公式IR資料によれば、2025年12月期の連結売上高は374.3億円（前年比26.1%増）、営業利益は101億円（同106.4%増）と、増収に対して利益がほぼ倍増した。決算説明会の報道によれば、Kintoneの売上は216.9億円（同33.9%増）で契約社数は3万9,000社を突破（公式IRのビジネスハイライトは、国内・海外を合算した2025年12月末の契約社数を4万1,000社とする）。顧客規模別のMRR構成は従業員99名以下が39.1%、100〜999名が33.7%、1,000名以上が27.2%と、特定セグメントに依存しない分散が示された。

2026年8月27日のIRグループ面談資料によれば、2026年12月期上期（1〜6月）の連結売上高は207.8億円（前年同期比16.1%増）、営業利益は59.6億円（同15.5%増）。Kintoneの上期売上は122.4億円（同19.1%増）、契約社数は国内・海外合算で4万2,000社（国内は2026年6月に4万社を突破）となり、2026年6月には「kintone AI」が正式リリースされた。

株探ニュースによれば、11月12日に発表された1〜9月の累計の経常利益は88.8億円で前年同期比12.1%増だったが、7〜9月だけを見ると28.1億円で3.4%減り、営業利益率も29.9%から27.1%へ下がった。

2026年12月14日には、紙に記録している現場向けに、iPadで入力する「kintone Touch」を出したと発表した。QRコードやカメラでの文字の読み取り、手書きのサインに対応する。12月17日からは、国内と海外で違っていたロゴを1つにそろえ、英語の表記も「kintone」から「Kintone」に改めた。この記事の表記も新しいものに合わせている。
:::

:::fact
業務のデータをAIに渡すことになるため、学習への利用は導入前に確かめたい点だ。公式ヘルプ（2026年12月22日確認）は、kintone AIが「入力されたデータを、AIモデルの学習の目的で保存・利用しない」と明記している。基盤はAmazon Bedrockで、使うモデルは主にAnthropicのClaude、プロセス管理のAIエージェントではOpenAIのGPTとAmazon Novaも使う。
:::

:::pull
当サイトが解剖したSaaSはほぼすべてAWSかGoogle Cloudの上にいた。サイボウズだけが、自分のラックの上にいる。
:::

::scorecard

## UX分析

KintoneのUXは「情シスを待たない」ことに最適化されている。美しさより、現場の非エンジニアが自力で完結できることを優先した設計だ。

- **ドラッグ&ドロップでアプリが組み上がる**。フォームの部品を並べるとデータベースと一覧・検索・集計が同時に生まれ、プロセス管理（承認フロー）まで画面操作で足せる。「Excelで回している業務」を最短距離で置き換える導線だ。
- **玄人向けの拡張が逃げ道として用意されている**。JavaScriptカスタマイズやプラグイン、パートナーのエコシステムが、ノーコードの天井を超えたい組織の受け皿になっている。
- **見た目は事務的で、そこが信頼でもある**。洗練されたコンシューマーアプリの美学とは別路線の、業務システム然としたUIは、決裁者と現場の双方に「道具」としての安心感を与えている。
- **「作る人」が現場にいる前提の学習設計**。ヘルプ・認定資格・ユーザーコミュニティ（kintone hive等）が、非エンジニアの「アプリを作る人」を育てる装置として整備されている。ツールでなく人の側に投資する普及戦略だ。

## 技術構成

::techstack

:::fact
サイボウズは国内東西のデータセンターにラックを借り、数千台規模のサーバーで自社開発のKubernetes基盤「Neco」を運用している。公式エンジニアリングブログによれば、物理サーバーの在庫管理・OSプロビジョニングを担うSabakan、クラスタ構築・更新を宣言的に行うCKE（Cybozu Kubernetes Engine）をいずれも自社開発し、BMC診断による故障検知からOS再起動・復旧までを自動化。ストレージはRook/Cephの分散構成で、全文検索にはElasticsearchを採用する。Kintone・Garoon・サイボウズOfficeはこの基盤の上で動く。ただし自社基盤で動くのは国内向けサービスだ。公式発表によれば、米国向けのkintone.comは2019年9月からAWS上の環境で提供され、2020年6月21日に全US顧客の移行を完了した。生成AI機能の推論にはAmazon Bedrockを使い、そのためのAWS基盤を整備したと公式エンジニアリングブログ（2025年1月）が明かしている。
:::

:::guess
クラウド全盛期にオンプレミスを続ける判断は、SaaSの原価構造に帰着するとみられる。数万社に同一製品を提供するマルチテナントSaaSでは負荷が予測しやすく、クラウドの弾力性への対価より、自社ハードの減価償却の方が長期では安くなる。数千台を少人数で回すために「全スタックの運用自動化」へ投資した結果がSabakanやCKEという自社ツール群であり、これは人を増やさず規模を増やすための自動化——つまりクラウド事業者が内部でやっていることの自前実装と推測される。国内東西の自社基盤という構成は、データ主権を重視する官公庁・大企業への営業材料としても機能しているだろう。
:::

## ビジネスモデル

サイボウズの収益はサブスクリプションで、Kintoneを中心にGaroon・Office・Mailwiseの4製品が柱だ。パートナー経由の販売とエコシステムが拡販を担う。

国内の料金は、使う人数とコースで決まる（公式の料金ページ、2026-12-22確認・税抜）。

| | ライト | スタンダード | ワイド |
|---|---|---|---|
| 1ユーザーあたり月額 | 1,000円 | 1,800円 | 3,000円 |
| 1ユーザーあたり年額 | 12,000円 | 21,600円 | 36,000円 |
| 最小の契約人数 | 10人 | 10人 | 1,000人 |
| アプリの数 | 200個 | 1,000個 | 3,000個（相談できる） |
| 外部連携のAPI | 使えない | 1アプリ1日1万回 | 1アプリ1日10万回（相談できる） |
| AIクレジット | なし | 1ユーザー500 | 1ユーザー1,000 |

:::fact
今の料金は、2024年11月1日の改定で決まった。公式の発表によれば、ライトは月780円から1,000円、スタンダードは1,500円から1,800円になり、最小の契約人数は5人から10人に増えた。Aurant Technologiesの解説によれば、改定の前から月額で契約していた10人未満の会社は、2026年10月末まで元の人数で続けられたが、11月からは10人分の請求に自動で切り替わった。スタンダードを5人で使っていた会社なら、月9,000円が18,000円になる計算だ。
:::

:::guess
小さなチームが試しに始める道具だったKintoneは、10人という下限によって、部署や会社の単位で使う道具へ位置づけを移したとみられる。5人で使っていた会社にとっては、実質2倍の値上げに等しい。残るかどうかは、アプリを何個育ててきたか、つまり移すのにかかる手間で決まるだろう。
:::

:::fact
2025年12月期は売上374.3億円に対し営業利益101億円と、営業利益率は27%に達し、前年の約2倍になった。Kintoneの顧客構成は小規模・中堅・大企業がほぼ3分の1ずつで、決算説明会では大規模な全社導入に向けた機能開発の強化が示された。
:::

:::guess
利益倍増の主因は、先行投資（自社基盤・海外展開・広告）を吸収できる規模にサブスクリプション収益が達したことによる利益レバレッジとみられる。SMB向けの「現場が作るノーコード」から出発し、MRRの27%を大企業が占めるまでに浸透した現在、競合はもはや国産グループウェアではなく、大企業のシステム内製化予算そのものだ。同じ国内SaaSでも、労務という単一業務を深く掘るSmartHRに対し、Kintoneは「業務アプリという面」を広く取る戦略であり、この対比は国内SaaSの二つの勝ち筋を示している。
:::

数千台のサーバーを自社ラックで回し、Kubernetesの運用ツールまで自作する——当サイトが解剖してきた他のどのサービスとも逆の選択をした会社が、営業利益率27%という健全な決算を出している。クラウドは前提ではなく選択肢である、という当たり前の事実を、サイボウズの解剖は思い出させてくれる。自前主義は思想ではなく、原価計算の答えだった。
