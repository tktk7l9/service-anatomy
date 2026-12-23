---
service: "Shopify"
title: "「枯れた技術」を自分で若返らせる — Rails創業のShopifyが年間3,780億ドルを支える方法"
description: "ECプラットフォームの巨人Shopify。2004年の創業からRuby on Railsに賭け続け、自らJITコンパイラYJITを開発してRailsの性能限界を押し上げる技術戦略と、2024年のBFCM期間に10.5兆件のDBクエリを捌いた運用体制を公式エンジニアリングブログと決算発表から解剖する。"
lead: "「Railsは大規模には向かない」という通説に、Shopifyは正面から反論し続けてきた——退場するのではなく、自らRailsとRuby本体に手を入れて若返らせることで。年間3,780億ドルの流通総額を、創業時と同じフレームワークの上で処理し続ける技術戦略を解剖する。"
category: saas
tags: [e-commerce, ruby-on-rails, saas, google-cloud, open-source]
publishedAt: "2026-07-20"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://www.shopify.com/"
affiliate:
  url: "https://shopify.pxf.io/YVmxNP"
  program: "Shopify Affiliate Program"
vendor: "Shopify Inc."
origin: "CA"
heroTheme: "shopify"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.5 }
techStack:
  - layer: "Webフレームワーク"
    name: "Ruby on Rails"
    confidence: confirmed
    evidence: "公式エンジニアリングブログに、2004年の創業からRailsと共に成長し、CEO Tobi氏がRails Core初期メンバーだったと明記"
    evidenceUrl: "https://shopify.engineering/shopify-open-source-philosophy"
  - layer: "Ruby実行系"
    name: "YJIT (self-built JIT compiler)"
    confidence: confirmed
    evidence: "公式エンジニアリングブログに、Ruby処理系に組み込むJITコンパイラYJITを自社開発したと明記"
    evidenceUrl: "https://shopify.engineering/shopify-open-source-philosophy"
  - layer: "Ruby実行系（次世代・実験段階）"
    name: "ZJIT"
    confidence: confirmed
    evidence: "Shopify公式ブログRails at Scale（2025-12-24）に、YJITと同じShopifyのチームが開発した新JITコンパイラZJITがRuby 4.0に同梱（既定では無効・本番投入は待つよう推奨）と明記"
    evidenceUrl: "https://railsatscale.com/2025-12-24-launch-zjit/"
  - layer: "Ruby代替実装研究"
    name: "TruffleRuby (joint research with Oracle)"
    confidence: confirmed
    evidence: "公式エンジニアリングブログ（2022-07）に、高速な代替Ruby実装TruffleRubyでOracleと協力していると明記"
    evidenceUrl: "https://shopify.engineering/shopify-open-source-philosophy"
  - layer: "クラウド基盤"
    name: "Google Cloud (multi-region)"
    confidence: confirmed
    evidence: "公式エンジニアリングブログ（2025-11・BFCM準備記事）に、Google Cloud上でのマルチリージョン戦略と複数リージョンでの負荷試験を実施と明記"
    evidenceUrl: "https://shopify.engineering/bfcm-readiness-2025"
  - layer: "CDN"
    name: "Cloudflare"
    confidence: likely
    evidence: "当サイトのHTTPヘッダー実観測（server: cloudflare・cf-ray、2026-09-28）。マーケティングサイト（shopify.com）についての観測でアプリ本体とは別。公式ドキュメントでの明言は見当たらない"
sources:
  - label: "Shopify公式エンジニアリングブログ: Shopify and Open Source（RailsとYJIT・TruffleRuby）"
    url: "https://shopify.engineering/shopify-open-source-philosophy"
    accessedAt: "2026-09-28"
  - label: "Shopify公式エンジニアリングブログ: How we prepare Shopify for BFCM（2025-11・実測トラフィック数値）"
    url: "https://shopify.engineering/bfcm-readiness-2025"
    accessedAt: "2026-09-28"
  - label: "Shopify IR: 2025年第4四半期・通期決算発表（財務諸表付き・2026-02-11）"
    url: "https://s27.q4cdn.com/572064924/files/doc_financials/2025/q4/Shopify_Investor_Press_Release_Q4-25_FINAL.pdf"
    accessedAt: "2026-11-03"
  - label: "Shopify IR: 2026年第3四半期決算発表（2026-11-03）"
    url: "https://shopifyinvestors.gcs-web.com/static-files/74ea8718-1da4-43f3-9962-7187b25a79cc"
    accessedAt: "2026-12-21"
  - label: "Shopify公式ニュース: 2026年のBFCMで売上181億ドル（2026-12-01）"
    url: "https://shopify.com/news/bfcm-data-2026"
    accessedAt: "2026-12-21"
  - label: "Shopify公式: 米国の上場先をNYSEからNasdaqへ移管、TSX上場は継続（2025-03-18）"
    url: "https://www.shopify.com/news/shopify-to-transfer-u-s-stock-exchange-listing-to-nasdaq-no-change-to-tsx-listing"
    accessedAt: "2026-10-02"
  - label: "Rails at Scale（Shopify公式ブログ）: ZJIT is now available in Ruby 4.0（2025-12-24）"
    url: "https://railsatscale.com/2025-12-24-launch-zjit/"
    accessedAt: "2026-10-02"
  - label: "Ruby on Rails Foundation: Shopifyについて"
    url: "https://rubyonrails.org/foundation/shopify"
    accessedAt: "2026-07-20"
  - label: "Merchant Fraud Journal: Hijacked Shopify Apps Redirected Shoppers to Fake Checkouts"
    url: "https://www.merchantfraudjournal.com/hijacked-shopify-apps-redirected-shoppers-to-fake-checkouts/"
    accessedAt: "2026-12-22"
  - label: "Roman Zipp: Statements from Companies involved in Shopify Checkout Hijack（各社の声明のまとめ）"
    url: "https://romanzipp.com/blog/statements-from-companies-involved-in-shopify-checkout-hijack"
    accessedAt: "2026-12-22"
  - label: "ShopVision: Triple Whale Data Breach (November 2026)"
    url: "https://www.shopvision.ai/blog/triple-whale-data-breach-november-2026-what-happened-and-what-data-was-exposed"
    accessedAt: "2026-12-22"
  - label: "Shopify公式: Universal Commerce ProtocolをGoogleと共同開発（2026-01-11、英語）"
    url: "https://www.shopify.com/news/ai-commerce-at-scale"
    accessedAt: "2026-12-23"
  - label: "Shopify公式: AIとの会話での販売を広げる（2026-03-24、英語）"
    url: "https://shopify.com/news/agentic-commerce-momentum"
    accessedAt: "2026-12-23"
  - label: "PPC Land: Shopifyの第3四半期、AI経由の注文は3.3倍（2026-11、英語）"
    url: "https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/"
    accessedAt: "2026-12-23"
  - label: "Wise: Shopifyの料金プラン（2026-04-08時点）"
    url: "https://wise.com/jp/blog/shopify-fees"
    accessedAt: "2026-12-23"
  - label: "The Logic: Cyber MondayのShopifyの障害（2025-12-03、英語）"
    url: "https://thelogic.co/news/shopify-cyber-monday-outage-merchants/"
    accessedAt: "2026-12-23"
  - label: "Triple Whale公式: 不正アクセスの説明（2026-12-03）"
    url: "https://www.triplewhale.com/blog/security-incident-update"
    accessedAt: "2026-12-23"
incidents:
  - date: "2026-11-20"
    kind: "leaked"
    via: "Triple Whale（他社の分析アプリ）"
    summary: "このアプリを使う店の約3分の1で、買った人の氏名、メールアドレス、電話番号、住所、購入額などを見られた。最大7万4,000の店の、担当者のメールアドレスも含まれうる。パスワードとカードの全桁は含まれない。Shopify本体への侵入ではない。"
    advice: "店を営む人は、入れているアプリと、渡している権限を見直す。"
    sourceUrls:
      - "https://www.triplewhale.com/blog/security-incident-update"
      - "https://www.shopvision.ai/blog/triple-whale-data-breach-november-2026-what-happened-and-what-data-was-exposed"
---

「Railsは大規模運用には向かない」という業界の通説に、20年以上正面から反論し続けている企業がある。ShopifyはRailsを乗り換えるのではなく、Ruby本体にまで手を入れて若返らせることで、年間3,780億ドルの流通総額を処理する規模までRailsを連れてきた。

## サービス解説

Shopifyはオンラインストア構築・決済・在庫管理を統合したECプラットフォームだ。カナダのオタワで2004年に創業し、現在は米Nasdaqとトロント証券取引所（TSX）に上場している。

:::fact
2025年第4四半期・通期の決算発表（財務諸表付き）によれば、2025年のプラットフォーム流通総額（GMV）は3,784億ドルで前年比29%増、総収益は116億ドルで前年比30%増。マーチャントソリューション収益（決済手数料・貸付・広告等）は65億ドルから88億ドルへ35%拡大した。公式エンジニアリングブログによれば、Shopifyは2004年の創業以来Ruby on Railsを採用し続けており、CEOのTobi Lütke氏はRails初期のコア開発メンバーの一人だった。
:::

:::fact
2026年11月3日の第3四半期決算発表によれば、2026年7〜9月のGMVは1,191億ドル（前年同期比29%増）、総収益は37.4億ドル（同32%増）、営業利益は5.68億ドル（同66%増）、フリーキャッシュフローは8.16億ドルでマージンは22%（前年同期は18%）。第4四半期の売上成長率は「30%台前半」と見込んでいる。
:::

:::fact
Shopify公式発表（2025年3月18日）によれば、米国での上場先をNYSEからNasdaqへ自主的に移管し、2025年3月31日にNasdaqで取引を始めた。トロント証券取引所への上場は変わらず、ティッカーはどちらも「SHOP」。
:::

訂正（2026年9月28日）。初版では「現在はNYSE上場企業」と書いていたが、誤りだった。Shopifyは2025年3月31日に米国の上場先をNasdaqへ移しており、現在の上場先はNasdaqとトロント証券取引所である。

:::pull
普通の企業は技術的負債から逃げるために新フレームワークへ乗り換える。Shopifyは逃げずに、負債そのものに投資して若返らせる道を選んだ。
:::

::scorecard

## UX分析

ShopifyのUXは、マーチャント（出店者）という非エンジニアの意思決定者を主役に設計されている。

- **テーマとアプリのエコシステムが参入障壁を下げる**。コードを書かなくても数千種のテーマとアプリで機能拡張できるため、個人事業主から大企業まで同じ管理画面で完結する。
- **チェックアウトの最適化に技術投資が集中する**。決済離脱はEC事業者にとって収益に直結するため、Shopifyはチェックアウト体験そのものを競争優位の中核に据えている。
- **BFCM（Black Friday/Cyber Monday）という年に一度の耐久試験がUXの信頼性を作る**。公式ブログによれば2024年のBFCMでは57.3ペタバイトのデータと10.5兆件のデータベースクエリを処理し、ピーク時はエッジで毎分2.84億リクエスト、Black Friday単日では毎分12テラバイトのデータが流れたという。2026年のBFCMについての公式発表（2026年12月1日）では、マーチャントの売上は181億ドル（前年比24%増）で、週末の間に117ペタバイトのデータ、20.8兆件のデータベースクエリと3.5兆件の書き込み、3.6兆件のエッジへのリクエストを処理し、エッジのピークは毎秒1,310万リクエストだった。この規模を落ちずに捌き切ること自体が、マーチャントにとっての最大の安心材料になっている。
- **管理画面の複雑さは規模とのトレードオフ**。機能が増えるほど中小マーチャントには過剰装備に見える場面もあり、シンプルさと拡張性の両立は継続的な課題として残る。

:::fact
その大事な時期に止まったこともある。2025年のCyber Monday（12月1日）、一部のマーチャントが管理画面とモバイルアプリに数時間ログインできず、在庫の追加、価格の変更、注文の処理ができなくなった。店舗用のPOSも短い時間止まった。The Logic（12月3日）によれば、Shopifyは「システムの性能の低下」で一部のマーチャントの管理機能が一時的に止まったと説明している。
:::

訂正（2026年9月28日）。初版の記事説明文では「Black Friday単日で数兆件のDBクエリを捌く」と書いていたが、誤りだった。公式ブログの10.5兆件は2024年のBFCM期間全体の数字で、Black Friday単日の数字として示されているのは毎分12テラバイトのデータ量である。

## 技術構成

::techstack

:::fact
公式エンジニアリングブログによれば、Shopifyは創業以来Ruby on Railsを採用し、CEO自身がRails Coreメンバーだった経緯から「100年続く会社」を見据えてRuby/Railsの性能研究に投資を続けている。その象徴が自社開発のJITコンパイラYJITで、Ruby処理系に組み込んで実行速度を底上げする。同じ公式ブログ（2022年）では、Oracleと協力して高速な代替Ruby実装TruffleRubyを研究しているとも書かれている。2025年12月のRuby 4.0には、YJITと同じShopifyのチームが開発した新しいJITコンパイラZJITが同梱された（既定では無効の実験段階で、公式ブログは本番投入を待つよう勧めている）。インフラはGoogle Cloud上でマルチリージョン構成を取り、2025年11月の公式ブログでは3月から9ヶ月かけてカオスエンジニアリング（Game Days）や段階的な負荷試験を重ねてBFCMに備えたと報告されている。
:::

:::guess
「フレームワークを乗り換えない」という選択は、20年分のドメイン知識とコードベースの蓄積を捨てないための合理的判断であると同時に、Rails/Rubyコミュニティ全体への投資という長期戦略でもあるとみられる。YJITやTruffleRubyへの投資は、Shopify自身の性能問題を解決するだけでなく、Rails/Ruby全体の「大規模運用に耐える」という評判を底上げし、結果的に採用市場でのRails人材確保にも有利に働く——自社の技術選定を業界標準に押し上げることで固定費を薄める、という長期の設計とも読める。
:::

訂正（2026年9月28日）。初版ではBFCMへの準備期間を「3月から8ヶ月」と書いていたが、誤りだった。公式ブログは準備期間を「9ヶ月」としている。

## AIとの会話の中に、店を出す

:::fact
買い物の入口がAIとの会話に移ることに、Shopifyは早くから手を打った。2026年1月11日の公式発表で、AIが店とやり取りして買い物を済ませるための共通の約束事「Universal Commerce Protocol（UCP）」を、Googleと共同で作ったと明かした。3月24日には、ChatGPT、Microsoft Copilot、Google検索のAIモードとGeminiアプリへの出品を、Shopifyの管理画面からまとめて扱えるようにした。ChatGPTで商品を選んだ人は、アプリの中のブラウザで店の決済画面に進む。販売の当事者は店のままで、客の情報も店に残る。ChatGPT経由の注文に、通常の決済手数料のほかの手数料はかからないという。
:::

:::fact
Shopifyで店を作っていない会社にも、扉を開けた。「Agenticプラン」に入ると、商品をShopifyのカタログに載せ、AIの会話や自社アプリ「Shop」で売れる。発表の時点で、Geminiなどで売れるのは一部のブランドに限られていた。PPC Landによれば、第3四半期にAIの検索から来た注文は前年の3.3倍になったが、Shopifyは元の数が小さいとしており、全体に占める割合は明かしていない。利用者のエージェントが代わりに買う例も、この四半期に初めて見え始めたという。
:::

:::guess
店の入口が検索や広告からAIへ移っても、決済と在庫と客の情報を握っていれば、Shopifyの取り分は減らない。Googleと共通の約束事を作ったのは、どのAIが勝っても自社の店が並ぶようにするためとみられる。店の側から見れば、売り場が増える代わりに、商品をどの順で薦めるかを決めるのはAIの会社になる。
:::

## アプリの生態系が、偽の決済画面の入口になった

:::fact
2026年10月、Shopifyの店で買い物をする人が、店に入っていたアプリを通じて偽の決済画面へ送られる被害が見つかった。Merchant Fraud Journalと、発見した開発者のRoman Zipp氏がまとめた各社の声明によれば、侵害が確認されたアプリはHulk Product Options（HulkApps）、Selleasy（Logbase）、Swym Wishlist Plusの3つ。差し込まれたスクリプトが、本物に似せた画面でカードと個人の情報を集めたあと、本物のチェックアウトへ戻していた。注文は普通に完了し、スクリプトは1回の訪問で一度しか動かないため、店の側が試しても気づきにくかった。被害を受けた店の数は公表されていない。
:::

:::fact
Shopifyは該当するアプリの掲載や機能を止めた。10月14日から22日に478本のアプリがストアから消えたという外部の集計もあるが、Shopifyはこの数を確認しておらず、理由も大半は説明していない。11月には、分析ツールのTriple Whaleが10月31日に見つけた社内システムへの不正アクセスを公表した。12月3日の説明によれば、使っている店の約3分の1で、買った人の氏名、メールアドレス、電話番号、住所、購入額などを見られた。パスワードとカードの全桁は含まれない。最大7万4,000の店については、担当者のメールアドレスも取られた可能性がある。
:::

:::guess
どちらもShopify本体が破られたわけではない。だが、買う人から見れば同じ店の中で起きたことだ。数千のアプリで機能を足せることが参入障壁を下げてきたのと同じ仕組みが、アプリ1本の侵害を多くの店へ広げる通り道にもなる。店を営む側にとっては、入れるアプリの数と、それぞれに渡している権限を定期的に見直すことが、現実的な守りになるとみられる。
:::

## ビジネスモデル

Shopifyの収益は、月額のサブスクリプションとマーチャントの取引額に連動する従量課金の二本立てだ。

:::fact
日本の月額は、Wiseのまとめ（2026-04-08時点）によれば、ベーシックが年払いで3,650円、月払いで4,850円。グローが10,100円と13,500円、プレミアムが44,000円と58,500円で、大企業向けのPlusは36万8,000円からだ。Shopifyペイメントで受ける国内カードの手数料は、上のプランほど下がり、ベーシックの3.55%からPlusの2.9%まで。ほかの決済会社を使うと、代わりに0.2〜2%の取引手数料がかかる。
:::

:::fact
決算発表によれば、2025年の総収益116億ドルのうち、マーチャントソリューション（決済処理手数料・貸付・紹介料・広告収益等）が88億ドルと過半を占め、前年比35%という高い成長率を記録した。GMVは3,784億ドルで前年比29%増。2026年第3四半期も、マーチャントソリューション収益は29.1億ドル（前年同期比35%増）で、サブスクリプションソリューション収益の8.36億ドル（同20%増）を上回る伸びが続いた。
:::

:::guess
マーチャントソリューションの成長率が全社成長率を上回っている構図から、Shopifyの収益は「ストア開設料」から「マーチャントの商売そのものへの参加（決済・貸付・広告）」へと重心を移しているとみられる。GMVに連動する収益モデルは、Shopify自身の成長がマーチャントの成長と直結する構造を作り、プラットフォームとしての利害を一致させる設計だ。EC市場全体の成長が鈍化した局面でも、決済・金融サービスへの深掘りで収益源を多様化できている点が、単なる「ストア構築ツール」からの脱却を裏付けている。
:::

Railsを捨てるのではなく鍛え直す。ストア構築ツールから金融インフラへと収益の重心を移す。Shopifyの20年は、技術でもビジネスモデルでも「逃げずに向き合う」という一貫した選択の積み重ねだ。
