---
service: "DeepL"
title: "汎用AIに翻訳を明け渡さない — DeepLが自社スパコンで守る「専業」の砦"
description: "Google翻訳を追い落とした挑戦者DeepLは、LLM時代には守る側に回った。翻訳特化の自社LLM、NVIDIA DGX SuperPODによる自前の学習インフラ、Pro/APIのB2B収益、データ削除を売るセキュリティ戦略までを公開情報から解剖する。"
lead: "かつて「Google翻訳より自然」という口コミだけで世界に広がったDeepLは、ChatGPTが翻訳もこなす時代に挑戦者から防衛側へ回った。汎用LLMに対して専業の砦をどう築いているのか——翻訳特化LLM、自社導入のDGX SuperPOD、B2B転換の現在地を解剖する。"
category: ai-tool
tags: [translation, ai, llm, nvidia, b2b]
publishedAt: "2026-07-17"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://www.deepl.com/ja/translator"
vendor: "DeepL SE"
origin: "DE"
heroTheme: "deepl"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.0 }
techStack:
  - layer: "翻訳モデル"
    name: "LLM (in-house, specialized for translation)"
    confidence: confirmed
    evidence: "公式ブログ（2024-07）に、翻訳・編集に特化した次世代LLMを完全自社開発・自社インフラで構築と明記"
    evidenceUrl: "https://www.deepl.com/en/blog/next-gen-language-model"
  - layer: "学習データ"
    name: "Proprietary training data (7+ years)"
    confidence: confirmed
    evidence: "公式ブログ（2024-07）に、7年以上蓄積した独自データで翻訳・文章生成向けにチューニングと明記"
    evidenceUrl: "https://www.deepl.com/en/blog/next-gen-language-model"
  - layer: "学習インフラ"
    name: "NVIDIA DGX SuperPOD (DGX GB200)"
    confidence: confirmed
    evidence: "公式プレスリリース（2025-06-11）に、DGX GB200搭載SuperPODがスウェーデンのEcoDataCenterで稼働を始めた・自社3基目と明記。導入の発表は2024-10"
    evidenceUrl: "https://www.deepl.com/en/press-release/deepl-first-to-deploy-nvidia-dgx-superpod-with-dgx-gb200-systems-in-europe-advancing-language-ai-with-powerful-generative-features-and-enhanced-user-experience"
  - layer: "研究開発のデータ基盤"
    name: "VAST AI Operating System"
    confidence: confirmed
    evidence: "公式プレスリリース（2026-10-20）に、AI研究開発環境の新たなデータ基盤としてVAST AI OS（ファイル・オブジェクトの統合ストレージ）を導入し、言語モデルの学習とリアルタイム音声翻訳の開発を支えると明記"
    evidenceUrl: "https://www.deepl.com/en/press-release/deepl-selects-vast"
  - layer: "クラウド（サブプロセッサ）"
    name: "AWS"
    confidence: confirmed
    evidence: "公式ブログ（2026-04-23）に、世界規模の拡張と性能のためにAWSをサブプロセッサに加え、データ処理を欧州内に限定しなくなると明記。AWSへ移す処理の種類とリージョンは書かれていない"
    evidenceUrl: "https://www.deepl.com/en/blog/expanding-deepl-data-infrastructure"
  - layer: "API"
    name: "DeepL API (REST)"
    confidence: confirmed
    evidence: "公式開発者ドキュメントで提供中（Free/Proプラン）"
    evidenceUrl: "https://developers.deepl.com/docs"
  - layer: "CDN"
    name: "Cloudflare"
    confidence: likely
    evidence: "当サイトのHTTPヘッダー実観測（server: cloudflare / cf-cache-status: HIT、2026-07-17。2026-09-28の再観測でもserver: cloudflare）。公式ドキュメントでの明言は見当たらない"
  - layer: "エッジ/ロードバランサ"
    name: "L7 load balancers (in-house layer)"
    confidence: speculative
    evidence: "server-timingヘッダーのl7_lb_*計測値とx-deepl-ingress-typeという独自ヘッダーの実観測（2026-07-17、2026-09-28に再観測）からの推測"
sources:
  - label: "DeepL公式プレスリリース: AI研究開発のデータ基盤にVASTを採用（2026-10-20）"
    url: "https://www.deepl.com/en/press-release/deepl-selects-vast"
    accessedAt: "2026-12-21"
  - label: "DeepL公式プレスリリース: 音声翻訳モデルAureを発表（2026-11-11・法人チーム20万超）"
    url: "https://www.deepl.com/en/press-release/aure-voice-ai-model"
    accessedAt: "2026-12-21"
  - label: "DeepL公式ブログ: 次世代言語モデル発表（2024-07）"
    url: "https://www.deepl.com/en/blog/next-gen-language-model"
    accessedAt: "2026-09-28"
  - label: "DeepL公式プレスリリース: $300M調達・評価額$2B（2024-05）"
    url: "https://www.deepl.com/en/press-release/deepl-announces-300-million-investment-at-2-billion-valuation-fueled-by-global-demand-for-ai-language-solutions"
    accessedAt: "2026-07-17"
  - label: "DeepL公式プレスリリース: NVIDIA DGX SuperPOD（DGX GB200）欧州初導入（2024-10）"
    url: "https://prtimes.jp/main/html/rd/p/000000027.000112534.html"
    accessedAt: "2026-09-28"
  - label: "DeepL公式プレスリリース: DGX GB200搭載SuperPODがスウェーデンで稼働（2025-06-11）"
    url: "https://www.deepl.com/en/press-release/deepl-first-to-deploy-nvidia-dgx-superpod-with-dgx-gb200-systems-in-europe-advancing-language-ai-with-powerful-generative-features-and-enhanced-user-experience"
    accessedAt: "2026-09-28"
  - label: "DeepL公式ブログ: データ基盤の拡張・AWSをサブプロセッサに追加（2026-04-23）"
    url: "https://www.deepl.com/en/blog/expanding-deepl-data-infrastructure"
    accessedAt: "2026-09-28"
  - label: "DeepL公式プレスリリース: Voice API提供開始（2026-02-02・法人顧客20万超/228市場）"
    url: "https://www.deepl.com/en/press-release/deepl_launches_voice_api_for_real_time_speech_transcription_and_translation"
    accessedAt: "2026-09-28"
  - label: "AWS Startupブログ: DeepL CTO Talks（2023-07・有料ユーザー50万超/登録2万社超）"
    url: "https://aws.amazon.com/jp/blogs/startup/event-report-ctotalks-deepl-2023/"
    accessedAt: "2026-07-17"
  - label: "DeepL会社案内（公式PDF・Linguee発の沿革・原本404のためWayback Machine 2022年アーカイブ）"
    url: "https://web.archive.org/web/20220720053339/https://static.deepl.com/files/press/companyProfile_JA.pdf"
    accessedAt: "2026-07-22"
  - label: "Techzine: DeepL is laying off a quarter of its workforce（2026-05-07）"
    url: "https://www.techzine.com/news/applications/141136/deepl-is-laying-off-a-quarter-of-its-workforce/"
    accessedAt: "2026-12-22"
  - label: "DeepL公式: プレスリリース一覧（2026年7〜12月、音声翻訳とTaskUsとの提携など）"
    url: "https://www.deepl.com/en/press-release"
    accessedAt: "2026-12-22"
  - label: "DeepL公式: プライバシーポリシー（無料版と有料版の文章の扱い）"
    url: "https://www.deepl.com/en/privacy"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: DeepL（2026-12-13確認）"
    url: "https://isittrainingonme.com/app/deepl/"
    accessedAt: "2026-12-22"
  - label: "DeepL公式: 料金プラン"
    url: "https://www.deepl.com/ja/pro?cta=features-compare"
    accessedAt: "2026-12-23"
  - label: "DeepLヘルプセンター: 解約（英語）"
    url: "https://support.deepl.com/hc/en-us/articles/360020723719-Cancel-subscription"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "無料版（翻訳・Write）"
      use: always
    - name: "DeepL Pro・API Pro・Write Pro"
      use: none
  note: "無料版のまま断る設定はなく、訳文に加えた修正も使われる。社外秘の文章は有料版で扱いたい。"
  sourceUrls:
    - "https://www.deepl.com/en/privacy"
    - "https://isittrainingonme.com/app/deepl/"
cancellation:
  plan: "Pro"
  ends: period-end
  refund: conditional
  note: "請求期間の終わりまで使える。年払いなら1年の終わりまで。次の請求を避けるには、支払いの日の1日以上前に手続きをする。途中でやめた分の返金はない。返金の頼み方は、別のページにある。"
  sourceUrls:
    - "https://support.deepl.com/hc/en-us/articles/360020723719-Cancel-subscription"
---

2017年、ケルンの小さな会社が公開した翻訳サービスは、広告費ではなく「Googleより自然」という口コミだけで世界に広がった。それから数年、生成AIが翻訳を「ついでに」こなすようになり、DeepLは挑戦者から防衛側に立場を変えた。当サイトで取り上げた[Nani翻訳](/ja/articles/nani-translation)のような「翻訳UXの再発明」勢とも、汎用LLMとも違う、「専業の砦」戦略を解剖する。

## サービス解説

DeepLはニューラル機械翻訳サービスだ。Webとアプリの翻訳ツールに加え、法人向けのPro、開発者向けAPI、文章推敲のDeepL Write、会議や対面の会話を訳すDeepL Voiceを提供する。

:::fact
会社の前身は2009年にケルンで創業した対訳検索エンジンLingueeで、その対訳データ資産を土台に2017年8月にDeepL翻訳が公開された。2023年のAWS主催イベント時点で有料ユーザー50万超・登録2万社超。2024年5月には3億ドルを調達し評価額20億ドルに到達、2024年7月の公式発表では顧客組織は10万を超えFortune 500の半数を含むとされる。2026年2月の公式プレスリリースでは、法人顧客は20万を超え、228の市場で使われているとしている。
:::

:::fact
無料版と有料版の大きな違いは、入力した文章の扱いにある。公式のプライバシーポリシー（2026年12月22日確認）は、無料の翻訳とWriteに入れた内容を、訳文に加えた修正も含めて「ニューラルネットワークとアルゴリズムの学習と改善」のために一定期間保存すると書く。DeepL Pro、API Pro、Write Proでは、文章を翻訳に必要な間だけ持ち、サービスの改善には使わない。Is It Training on Me?（2026年12月13日確認）によれば、無料版のまま学習を断る設定はない。社外秘の文章を無料版に貼らないほうがよい理由は、ここにある。
:::

:::pull
DeepLの製品哲学は一貫している——マーケティングではなく品質だけで選ばれること。それはLLM時代の防衛戦でも変わっていない。
:::

::scorecard

## UX分析

DeepLのUXは「翻訳の道具」として徹底的に実務側に振れている。

- **貼り付けて即座に、代替案まで**。訳文の単語をクリックすると別訳候補がその場で展開され、訳文全体が組み替わる。「翻訳結果を編集する」のではなく「翻訳と対話する」この操作感は、いまだに他社が完全には追いつけていない。
- **デスクトップアプリのCtrl+C×2**。どのアプリからでもコピー2回で翻訳が呼び出せるショートカットは、翻訳を「サイトに行く行為」から「OSの機能」に変えた。
- **文体・用語集がB2Bの本丸**。敬体/常体の切り替えや用語集は、個人の便利機能に見えて、実は企業の文書ワークフローに食い込むための機能群だ。
- **弱点は無料版の制約と「1文字も外せない」場面**。文字数・ファイル制限は競合の無料枠より窮屈で、契約書のような高リスク文書では人間のポストエディットが依然前提になる。

## 技術構成

::techstack

:::fact
公式ブログ（2024年7月）によれば、DeepLは翻訳・編集に特化した次世代LLMを完全自社開発し、自社インフラ上で学習させている。7年以上蓄積した独自データを使い、ブラインドテストでは言語専門家がGoogle翻訳の1.3倍、ChatGPT-4の1.7倍の頻度でDeepLの訳を選好したとする。学習基盤としては、DGX GB200を搭載したNVIDIA DGX SuperPODを欧州で商用初導入すると2024年10月に発表しており、これは同社3基目のSuperPODで、スウェーデンのデータセンターで2025年中頃の稼働を予定するとしていた。

2025年6月の公式発表では、このSuperPODがスウェーデンのEcoDataCenterで稼働を始め、インターネット全体の翻訳にかかる時間が194日から18日あまりに縮むと説明している。一方で2026年4月の公式ブログでは、世界規模の拡張と低遅延のためにAWSをサブプロセッサに加え、データ処理を欧州内に限定しなくなると告知した。AWSが顧客データを利用できる形で管理・閲覧することはなく、データの所在に要件がある顧客には欧州内にとどめる構成を用意するとしている。

2026年10月には、AI研究開発環境の新たなデータ基盤としてVAST Dataの「VAST AI Operating System」を採用すると発表し、既存のNVMe機材のままストレージ容量がおよそ3倍になる見込みとした。11月には音声翻訳専用モデル「Aure」を発表し、話し方の抑揚・感情・速さの変化を訳した音声に反映するとして、DeepL Voiceの会議・対面向け製品とVoice APIに自動適用した（提供開始時は日英独など8言語）。
:::

:::guess
配信面では、当サイトの観測でCloudflare（server: cloudflare、キャッシュHIT）と、l7_lbというserver-timing計測値・x-deepl-ingress-typeという独自ヘッダーが確認できた。CDNの背後に自社運用のL7ロードバランサ層を持つ構成とみられる。GPUを自社導入し学習の基盤を自社で持つ構造は、クラウドGPU全借りの生成AI企業と比べて固定費が重い代わりに、翻訳という推論量が読みやすいワークロードでは単位コストを大きく下げられる——「専業ゆえに需要予測が立つ」ことをインフラ戦略に変換していると推測される。2026年4月にAWSを加えたのは、音声翻訳のように低遅延が要る用途で、需要の山を自社設備だけでは受けない選択をしたものとみられる。
:::

## ビジネスモデル

DeepLの収益は、無料の翻訳体験を入口に、Pro・API・法人契約へ引き上げる古典的なフリーミアムだ。ただしその売り物は訳質だけではない。

:::fact
公式の料金ページによれば、個人向けのIndividualは年払いで月7.49ユーロ、Teamは1人月24.99ユーロ、Businessは1人月49.99ユーロ（どれも税込の表示。当サイトの閲覧環境ではユーロで表示され、日本での円の価格は確かめていない）。Enterpriseは個別見積もりだ。1か月に訳せる量は、無料版が5万字とファイル1つ、Individualが30万字と3つ、Teamが100万字と20、Businessは公正な利用の範囲で文字数の上限がなく、ファイルは100まで。
:::

:::fact
Proプランは訳質・文字数の開放に加えて、テキストが翻訳後に削除されるといったデータ取り扱いを明示的な売りにしている。2024年5月の調達発表では、AI言語ソリューションへの世界的な需要とB2B成長への注力が資金使途として語られた。
:::

:::fact
2026年は、人を減らしながら音声へ軸足を移した年でもある。Techzine（2026-05-07）によれば、DeepLは1,000人を超える社員のうち250人、約4分の1を削減すると発表した。創業者でCEOのJarek Kutylowskiは緊急の措置ではなく意図した組織の作り直しだとし、「こうした手を打つのにふさわしいのは、そうせざるを得なくなる前だ」と説明した。公式のプレスリリースによれば、9月に30を超える言語で音声から音声への翻訳を一般提供し、11月には話し手の声の調子を写す音声モデル「Aure」と、遅延を半分にした「Aure v2」を続けて出した。音声の利用は1年で8倍を超えたという。12月10日には、カスタマーサポートの受託大手TaskUsとの提携を発表した。
:::

:::guess
無料の汎用LLMが「そこそこの翻訳」を無限に供給する時代に、DeepLの防衛線は品質の差分そのものより、企業が求める確実性——データ主権、用語統一、監査可能性、EU企業であること——に移りつつあるとみられる。評価額20億ドルは翻訳API市場だけでは説明しづらく、投資家は「多言語ビジネスコミュニケーション基盤」への拡張（Write、音声翻訳など）を織り込んでいると推測される。専業の砦が守り切れるかは、汎用モデルの翻訳品質が「差が気にならない」水準に達する速度との競争だ。
:::

かつてGoogleという巨人を品質で出し抜いた会社が、今度は自分より大きな波を自社スパコンで受け止めようとしている。DeepLの現在は、「専業AI企業は汎用AI時代を生き残れるか」という、業界全体の問いの最前線にある。
