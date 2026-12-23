---
service: "Duolingo"
title: "罪悪感を科学したフクロウ — Duolingoが6,490万人を毎日連れ戻す設計と、AIの会話を値下げできた理由"
description: "語学学習アプリの王者Duolingo。ストリークと損失回避のゲーミフィケーション、無料+サブスク二層のビジネスモデル、Python数百マイクロサービス+DynamoDBのAWS構成、会話AIを最上位プランMaxから標準の有料プランへ下ろした2026年11月の決断までを公開情報から解剖する。"
lead: "緑のフクロウの通知を無視すると、なぜか罪悪感が湧く。Duolingoは語学学習を「続けさせる」ことに関して、おそらく地球上で最も研究の進んだプロダクトだ。6,490万人（2026年第3四半期）を毎日連れ戻すゲーミフィケーションの構造と、それを支えるAWS上の数百のマイクロサービスを解剖する。"
category: consumer-app
tags: [language-learning, gamification, aws, python, subscription]
publishedAt: "2026-07-17"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://www.duolingo.com/"
vendor: "Duolingo, Inc."
origin: "US"
heroTheme: "duolingo"
scores: { product: 4.5, ux: 4.5, tech: 4.0, business: 4.5 }
techStack:
  - layer: "バックエンド言語"
    name: "Python 3 (microservices)"
    confidence: confirmed
    evidence: "公式エンジニアリングブログ（2025-03）に、同期Pythonで書かれたサービスコードを大量に抱え、非同期Pythonへの移行を始めたと明記。マイクロサービスが「数百」ある点は同ブログのaislackbot記事（2026-05）で確認"
    evidenceUrl: "https://blog.duolingo.com/async-python-migration/"
  - layer: "性能クリティカル部"
    name: "Scala (Session Generator)"
    confidence: confirmed
    evidence: "公式エンジニアリングブログ（2017-01）。出題エンジンをPythonから書き換え、平均レイテンシを750ms→14msに短縮と明記。以降の構成変更は非公開"
    evidenceUrl: "https://blog.duolingo.com/rewriting-duolingos-engine-in-scala/"
  - layer: "クラウド基盤"
    name: "AWS"
    confidence: confirmed
    evidence: "AWSパートナー導入事例に、創業時からAWS上に構築し、AWS上で100以上のマイクロサービスを運用と明記（掲載時点）"
    evidenceUrl: "https://d1.awsstatic.com/case-studies/partner-case-studies/Duolingo%20PDF.pdf"
  - layer: "コンテナ"
    name: "Amazon ECS"
    confidence: confirmed
    evidence: "AWSパートナー導入事例に、モノリスからDockerベースのマイクロサービスへ移行し、Amazon ECSへ大規模移行したと明記"
    evidenceUrl: "https://d1.awsstatic.com/case-studies/partner-case-studies/Duolingo%20PDF.pdf"
  - layer: "IaC"
    name: "Terraform"
    confidence: confirmed
    evidence: "AWSパートナー導入事例に、ECSをTerraformで管理していると明記"
    evidenceUrl: "https://d1.awsstatic.com/case-studies/partner-case-studies/Duolingo%20PDF.pdf"
  - layer: "コンピューティング費用の最適化"
    name: "Spotinst (Elastigroup)"
    confidence: confirmed
    evidence: "AWSパートナー導入事例（Spotinst）に、Elastigroupでスポット/リザーブドインスタンスの利用を最適化し、コンピューティングコストを1四半期で60%以上、AWS全体のコストを25%削減と明記（掲載時点）"
    evidenceUrl: "https://d1.awsstatic.com/case-studies/partner-case-studies/Duolingo%20PDF.pdf"
  - layer: "データベース"
    name: "Amazon DynamoDB"
    confidence: confirmed
    evidence: "AWS公式の導入事例動画の題名に「DynamoDBに310億アイテムを保存」とある。読み取り24,000ユニット/秒は、現在は削除されたAWS公式導入事例ページのアーカイブで確認（いずれも掲載時点）"
    evidenceUrl: "https://www.youtube.com/watch?v=fhnAvn2YxZA"
  - layer: "音声合成"
    name: "Amazon Polly"
    confidence: confirmed
    evidence: "AWS公式機械学習ブログにDuolingoのTTS採用事例として掲載"
    evidenceUrl: "https://aws.amazon.com/blogs/machine-learning/powering-language-learning-on-duolingo-with-amazon-polly/"
  - layer: "CDN"
    name: "Amazon CloudFront"
    confidence: likely
    evidence: "当サイトのHTTPヘッダー実観測（x-cache: Miss from cloudfront、via: cloudfront.net、x-amz-cf-pop: NRT、2026-09-28）。公式の導入事例での明言は見当たらない"
  - layer: "サービス間通信"
    name: "Envoy"
    confidence: likely
    evidence: "当サイトのHTTPヘッダー実観測（x-envoy-upstream-service-time、2026-09-28）。公式ドキュメントでの明言は見当たらない"
  - layer: "サービスカタログ"
    name: "OpsLevel"
    confidence: likely
    evidence: "OpsLevel社の公開資料（2023-01）に、Duolingoが315サービスを取り込んだと記載。Duolingo側の一次情報ではないため likely とする"
    evidenceUrl: "https://www.opslevel.com/resources/build-your-catalog-with-service-detection"
  - layer: "会話AI"
    name: "OpenAI GPT-4 (at the launch of Duolingo Max); open-weight models (Video Call, 2026)"
    confidence: confirmed
    evidence: "公式ブログのDuolingo Max発表（2023-03）に「OpenAIのGPT-4を活用」と明記。Video Callは、2026年第3四半期の決算説明会（2026-11-03）でCEOが、主にオープンソースやオープンウェイトのモデルへ移して費用を下げたと説明（モデル名は公表されていない）"
    evidenceUrl: "https://blog.duolingo.com/duolingo-max/"
sources:
  - label: "Duolingo IR: DAU5,000万人突破・DAU+36%/売上+41%（2025年Q3決算リリース）"
    url: "https://investors.duolingo.com/news-releases/news-release-details/duolingo-surpasses-50-million-daily-active-users-grows-dau-36"
    accessedAt: "2026-07-17"
  - label: "Duolingo IR: 2026年第3四半期 株主レター（2026-11-03）"
    url: "https://investors.duolingo.com/static-files/e1ee336e-b024-486f-875c-afd722653067"
    accessedAt: "2026-12-21"
  - label: "Duolingo Blog: Duolingo Max発表（GPT-4採用・2023-03）"
    url: "https://blog.duolingo.com/duolingo-max/"
    accessedAt: "2026-09-28"
  - label: "Duolingo Blog: 出題エンジンのScala書き換え（2017-01）"
    url: "https://blog.duolingo.com/rewriting-duolingos-engine-in-scala/"
    accessedAt: "2026-09-28"
  - label: "AWS公式導入事例: DynamoDBに310億アイテム（ページは削除済み・Internet Archiveの保存版）"
    url: "https://web.archive.org/web/20210119193643/https://aws.amazon.com/solutions/case-studies/duolingo-case-study-dynamodb/"
    accessedAt: "2026-09-28"
  - label: "AWS公式動画: Duolingo Stores 31 Billion Items on Amazon DynamoDB"
    url: "https://www.youtube.com/watch?v=fhnAvn2YxZA"
    accessedAt: "2026-09-28"
  - label: "AWSパートナー導入事例（Spotinst）: コンピューティングコストを1四半期で60%以上削減"
    url: "https://d1.awsstatic.com/case-studies/partner-case-studies/Duolingo%20PDF.pdf"
    accessedAt: "2026-09-28"
  - label: "Duolingo公式ブログ: 数百のマイクロサービスを運用（2026-05・原OpsLevel事例ページ404のため差し替え）"
    url: "https://blog.duolingo.com/aislackbot/"
    accessedAt: "2026-09-28"
  - label: "Duolingo公式ブログ: 非同期Pythonへの移行（2025-03）"
    url: "https://blog.duolingo.com/async-python-migration/"
    accessedAt: "2026-09-28"
  - label: "OpsLevel: Service Detectionでカタログを構築（Duolingoの315サービス取り込み・2023-01）"
    url: "https://www.opslevel.com/resources/build-your-catalog-with-service-detection"
    accessedAt: "2026-09-28"
  - label: "Duolingo 2026年第3四半期 決算説明会の書き起こし（StockAnalysis、2026-11-03）"
    url: "https://stockanalysis.com/stocks/duol/transcripts/725415-q3-2026/"
    accessedAt: "2026-12-22"
  - label: "DuoGuides: Duolingo Max Discontinued: What Happens Next In 2026（Maxの契約者の移行先と、各機能の行き先の整理）"
    url: "https://duoguides.com/duolingo-max-discontinued-what-happens-subscription/"
    accessedAt: "2026-12-22"
  - label: "Yahoo Finance: Duolingo sued by its own investors over AI（2026-12-06）"
    url: "https://finance.yahoo.com/markets/stocks/articles/duolingo-sued-own-investors-over-001613535.html"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: Duolingo（2026-12-13確認）"
    url: "https://isittrainingonme.com/app/duolingo/"
    accessedAt: "2026-12-22"
  - label: "Fortune: 「AIファースト」の文章についてのCEOの説明（2025-08-18、英語）"
    url: "https://fortune.com/2025/08/18/duolingo-ceo-admits-controversial-ai-memo-did-not-give-enough-context-insists-company-never-laid-off-full-time-employees/"
    accessedAt: "2026-12-23"
  - label: "RecurDash: Super Duolingoの解約（英語、公式の説明の引用つき）"
    url: "https://recurdash.com/guides/how-to-cancel-duolingo-plus"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "話した音声"
      use: on
    - name: "ビデオ通話などで入力した文章"
      use: always
  note: "音声は、アプリの設定で製品の改善のための共有をオフにできる。文章を止める設定は見つかっていない。子どもの音声は対象外。第三者のまとめによる内容で、ポリシーの本文は直接取得できていない。"
  sourceUrls:
    - "https://isittrainingonme.com/app/duolingo/"
cancellation:
  plan: "Super"
  ends: period-end
  refund: none
  note: "払った期間の終わりまで使える。連続の記録と学習の進み具合は残る。ウェブで入った人はウェブで、iPhoneやAndroidのアプリで入った人は、それぞれのストアの画面でやめる。使わなかった分の返金はない。"
  sourceUrls:
    - "https://recurdash.com/guides/how-to-cancel-duolingo-plus"
---

語学アプリは無数にあるが、「アプリを開かないと落ち着かない」状態まで人を持っていけるのはDuolingoだけだ。教材の質ではなく継続の設計で勝つ——このプロダクト哲学は賛否両方の議論を生みながら、6,000万人を超える人を毎日連れ戻し続けている。

## サービス解説

Duolingoは無料で始められる語学学習アプリだ。レッスンは数分単位に刻まれ、ゲームのようにXP・連続記録・リーグを積み上げながら進む。

:::fact
公式IRリリース（2025年第3四半期）によれば、DAU（1日あたり利用者）は5,000万人を突破し、前年同期比でDAUは36%、売上は41%成長した。最新の2026年第3四半期の株主レター（2026年11月3日）では、DAUは6,490万人（前年同期比29%増）、MAUは1億5,310万人（13%増）、有料会員は1,310万人（14%増）に達している。プランは無料（広告つき）、Super Duolingo（広告なし等）、2023年3月に発表した最上位のDuolingo Max（GPT-4を使ったRoleplayなどの会話機能つき）の三層だった。このうちMaxは、2026年11月に新規の販売を終えた。
:::

:::fact
練習で話した声や書いた文章は、DuolingoのAIの学習にも使われうる。Is It Training on Me?（2026年12月13日確認）が引くプライバシーポリシーは、送った文章と音声の録音や文字起こしを作り、自社のAIモデルの学習を含む製品の改善に使うことがあると定めている。音声はアプリの設定で共有をオフにできるが、ビデオ通話などで入力した文章を止める設定は見つからなかったという。子どもの利用者の音声は、製品の改善のためには共有しないとしている。ポリシーの本文は、当サイトでは直接取得できていない。
:::

:::pull
Duolingoの競合は他の語学アプリではない。スマホの中のあらゆる娯楽だ——設計のすべてがそれを物語っている。
:::

::scorecard

## UX分析

Duolingoのゲーミフィケーションは、行動科学の応用例として教科書に載るレベルで作り込まれている。

- **ストリーク（連続記録）は損失回避の装置**。「今日やる理由」ではなく「途切れさせたくない理由」で人を動かす。積み上げた日数が大きいほど中断の心理的コストが上がる、負債型のモチベーション設計だ。
- **リーグは社会的比較を毎週リセットする**。週次のリーダーボードが「あと少しで昇格/降格」という緊張を人工的に作り、学習量ではなく順位が目標に置き換わる。
- **フクロウの通知はキャラクターの人格で送られる**。無機質なリマインダーではなく「Duoが悲しんでいる」。ミーム化した通知文面は、ブランドマーケティングとリテンション施策が一体化した稀有な例だ。
- **批判にも触れておくべきだ**。順位やストリークの最適化が言語習得そのものと乖離しうる点は、ユーザー・研究者の双方から繰り返し指摘されている。「続けさせる天才」であることと「習得させる最適解」であることは、同じではない。

## 技術構成

::techstack

:::fact
Duolingo公式エンジニアリングブログによれば、同社は数百のマイクロサービスを運用しており（2026年5月）、同期Pythonで書かれたサービスコードを大量に抱えて非同期Pythonへの移行を進めている（2025年3月）。

AWSパートナー事例によれば、同社は創業時からAWS上に構築している。公式エンジニアリングブログ（2017年）は、出題順序を決める中核モジュールSession GeneratorをPythonからScalaへ書き換え、平均レイテンシを750msから14msへ98%短縮したと記録している。AWS公式事例ではDynamoDBに310億アイテムを保存している。

パートナー事例（Spotinst）によれば、モノリスからTerraform管理のAmazon ECS上のマイクロサービスへ移行したところコストが上昇したため、Spotinst（Elastigroup）でスポット/リザーブドインスタンスの利用を最適化し、コンピューティングコストを1四半期で60%以上、AWS全体のコストを25%削減した。音声はAmazon Pollyで合成される。当サイトの2026年9月28日の観測でも、CloudFront（x-cache）とEnvoy（x-envoy-upstream-service-time）のヘッダーが確認できた。
:::

:::guess
Envoyヘッダーの存在から、マイクロサービス間の通信はサービスメッシュないしEnvoyベースのプロキシ層で統制されているとみられる。数百のサービスを少人数で回すために、OpsLevel社の公開資料に登場するサービスカタログ（OpsLevel）やIaC（Terraform）と合わせて「サービスの標準化」に投資している構図で、Session Generatorの件が示すように「まずPythonで速く作り、ボトルネックだけ硬い言語に置き換える」という現実的な使い分けが今も基本方針と推測される。
:::

訂正（2026年9月28日）。初版では、パートナー事例の「コンピューティングコストを1四半期で60%以上削減」を「Terraform管理のECS移行による」成果と書いていたが、誤りだった。同事例によれば、ECSへの移行後にコストはむしろ上昇しており、60%以上の削減はSpotinst（Elastigroup）によるインスタンス最適化の成果として記載されている。あわせて、初版の「バックエンドは大半がPython 3」という記述は出典で「大半」までは確認できなかったため、公式ブログの記述どおりに改めた。

## ビジネスモデル

Duolingoの収益は「無料ユーザーを広告とバイラルの燃料にし、本気層をサブスクに引き上げる」二段構えだ。

:::fact
無料プランは広告つきで、Super Duolingoが広告除去などの快適さと、AIのキャラクターと話すVideo Callを売る。2026年第3四半期の株主レターによれば、売上は3億900万ドル（前年同期比14%増）で、うちサブスクリプション収入が2億7,000万ドル（18%増）、広告収入が2,080万ドル（1%減）だった。2026年通期の見通しは売上12億2,100万ドル（18%増）、ブッキングス12億9,600万ドル（12%増）とされている。同社は上場企業（NASDAQ: DUOL）として四半期ごとに数字を開示している。
:::

:::fact
AIの会話は、もとは最上位のMaxの目玉だった。決算説明会（2026年11月3日）でCEOのLuis von Ahn氏はMaxを終えることにしたと述べ、CFOのGillian Munson氏は新しい利用者への販売を実質的にやめたと説明した。Video CallはSuperに移し、2026年の終わりまでに有料会員の全員へ広げる。届く人数はMaxのときの約10倍になる。背景は費用で、始めたころ1回およそ0.30ドルだったAIの費用が、主にオープンソースやオープンウェイトのモデルへ移したことで0.01ドルを大きく下回ったという。個人でMaxを契約していた人は、近い料金のSuperのファミリープランへ移る。Maxのファミリープランは当面残り、扱いは2027年に決めるとされる。
:::

:::fact
AIを前に出すことへの反発は、2025年にすでに経験していた。CEOのLuis von Ahn氏は同年4月、社内に宛てた文章で「AIファースト」を掲げ、AIでできる仕事は外部の契約者に頼むのを少しずつやめると書いた。LinkedInに公開されると批判が集まった。Fortune（2025年8月18日）によれば、von Ahn氏は後に「私の責任だ。十分な説明をしなかった」と述べ、正社員をレイオフしたことは一度もなく、その予定もないと説明している。
:::

:::fact
この切り替えと前後して、株主からの訴えも起きた。Yahoo Finance（2026年12月6日）によれば、過去1年半ほどのあいだに株を買った投資家が、広告の増加や上位プランへの勧誘、AIで作った教材、2025年4月のハートからエナジーへの変更が、アプリの質と有料プランの価値を下げたと主張している。記事の時点で、Duolingoはこの訴訟について声明を出していない。いずれも原告の主張で、裁判所の判断は出ていない。
:::

:::guess
AIの機能を最上位プランに置く形は、多くのアプリが選んできた。1回ごとに費用がかかるので、高い料金を払う人だけに使わせるほうが安全だからだ。Duolingoが発表から3年半あまりでその形をやめられたのは、費用が30分の1より小さくなり、囲う理由がなくなったためとみられる。教室やオンライン英会話に向かっていた支出を取りにいくなら、会話の相手は少数の高額会員より、有料会員の全員に付いているほうが強い。

一方で、数字の並びには緊張もある。1日の利用者は29%増えたのに、売上の伸びは14%で、1年前の41%から大きく下がった。無料の体験を良くして人を増やすことを優先し、収益化を後ろに回した結果と読める。Video CallをSuperに付けるのは、値上げではなく価値を足すことで、増えた利用者を有料へ引き上げるための一手だと推測される。広告は無料の利用者の規模を収益に変える補助線のままで、第3四半期はわずかに減っている。
:::

「教育アプリなのにゲームより中毒性がある」という批判は、Duolingoにとってはおそらく賛辞だ。学習の最大の敵が挫折である以上、続けさせる技術は教材の質と同じくらい本質的な競争力になる——その割り切りを1日6,000万人を超える規模まで実証してみせたことが、このプロダクトの発明だ。
