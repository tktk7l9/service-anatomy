---
title: "更地に建てるか、部品棚から組むか — 同じAWSの上でFigmaとCanvaが選んだ正反対の建て方"
description: "C++をWebAssemblyにコンパイルし同時編集プロトコルまで自作したFigmaと、EKS・Bedrock・S3というマネージドサービスを組み立てたCanva。同じデザインツールでありながら、techStackで重なるのはAWSとAmazon S3という土台の2つだけ——両社は同じAWSの上に立っていた。自作と組み立て、2つの工学戦略を比較解剖する。"
lead: "両記事のtechStackを機械照合すると、共有される技術はAWSとAmazon S3の2つ。どちらも製品の機能ではなく、その下の土台だ。レンダラーも、同時編集も、生成AIも重ならない。2社は同じクラウドの上にいる。違いは土地ではなく、建て方だった。"
slugA: "figma"
slugB: "canva"
publishedAt: "2026-07-21"
updatedAt: "2026-12-22"
lastVerified: "2026-12-21"
sources:
  - label: "Figma公式ブログ: How Figma's multiplayer technology works（OT/CRDT不採用・Rust自作プロトコル）"
    url: "https://www.figma.com/blog/how-figmas-multiplayer-technology-works/"
    accessedAt: "2026-07-21"
  - label: "Figma公式ブログ: WebAssembly cut Figma's load time by 3x"
    url: "https://www.figma.com/blog/webassembly-cut-figmas-load-time-by-3x/"
    accessedAt: "2026-07-21"
  - label: "Figma公式ブログ: IPOの公開価格の決定（2025-07-30・1株33ドル・NYSEでの取引開始は7月31日）"
    url: "https://www.figma.com/blog/ipo-pricing/"
    accessedAt: "2026-11-03"
  - label: "The Register: Figma files for IPO in wake of abandoned Adobe acquisition（2025-04）"
    url: "https://www.theregister.com/2025/04/16/adobe_figma_ipo/"
    accessedAt: "2026-07-21"
  - label: "Figma公式ブログ: Making multiplayer more reliable（2022-10・チェックポイントをS3へ保存）"
    url: "https://www.figma.com/blog/making-multiplayer-more-reliable/"
    accessedAt: "2026-09-28"
  - label: "Canva公式エンジニアリングブログ: GPU-accelerated ML with Kubernetes and Nix（2022-07・「CanvaはAWSショップ」・EKS）"
    url: "https://www.canva.dev/blog/engineering/supporting-gpu-accelerated-machine-learning-with-kubernetes-and-nix/"
    accessedAt: "2026-09-28"
  - label: "AWS公式導入事例: Canva on AWS（Bedrock/S3/Kinesis・週1,000億イベント処理）"
    url: "https://aws.amazon.com/solutions/case-studies/innovators/canva/"
    accessedAt: "2026-09-28"
  - label: "Bloomberg: Canva Begins Share Sale at $42 Billion Valuation（2025-08・黒字8年連続の言及）"
    url: "https://www.bloomberg.com/news/articles/2025-08-20/canva-begins-share-sale-at-42-billion-valuation-in-road-to-ipo"
    accessedAt: "2026-07-20"
  - label: "The Next Web: Canva's backers cut $7.1bn from its valuation（2026-08-14・報道・AFRを引用）"
    url: "https://thenextweb.com/news/canva-valuation-cut-ai-costs-blackbird-airtree"
    accessedAt: "2026-09-28"
  - label: "Canva公式ニュースルーム: Meet Cora: your imagination has a new assistant（2026-12-08）"
    url: "https://www.canva.com/newsroom/news/cora-ai-creative-partner/"
    accessedAt: "2026-12-22"
  - label: "Fast Company: Canva is relaunching its AI ambitions with a new agent named Cora（2026-12-08）"
    url: "https://www.fastcompany.com/91652729/canva-ai-ambitions-new-agent-cora"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Canva lays off over 1,200 people amid slowing growth（2026-11-04）"
    url: "https://techcrunch.com/2026/11/04/canva-lays-off-over-1200-people-amid-slowing-growth/"
    accessedAt: "2026-12-22"
  - label: "Canva公式トラストセンター: Privacy（AIの改善に使う内容の範囲）"
    url: "https://www.canva.com/trust/privacy/"
    accessedAt: "2026-12-22"
  - label: "Figmaヘルプセンター: AI機能とコンテンツのトレーニングの設定（2026-12-22確認）"
    url: "https://help.figma.com/hc/en-us/articles/17725942479127"
    accessedAt: "2026-12-22"
---

[Figma](/ja/articles/figma)と[Canva](/ja/articles/canva)は、どちらも「デザインツール」と呼ばれる。だが両記事のtechStackを機械的に突き合わせると、共有される技術は2つしかない。AWSとAmazon S3——どちらも製品の機能ではなく、その下にある土台だ。2社は同じクラウドの上に立ち、その上に載せたものはひとつも重ならない。

:::fact
両記事のtechStackで共有される技術はAWSとAmazon S3の2つ。Figmaの側には「AWS + CloudFront」が公式インフラブログの明記に基づいて載り、チェックポイントの保存先としてAmazon S3が公式ブログに明記されている。Canvaの側は公式エンジニアリングブログが「CanvaはAWSショップ」と明記し、「Amazon EKS」「Amazon Bedrock」「Amazon S3」が同ブログとAWS公式導入事例の明記に基づいて並ぶ。重なりは基盤とストレージだけで、その上の層——FigmaのC++/WebAssembly、WebGPU、Rust、DynamoDB、PostgreSQLと、CanvaのEKS、Nix、Bedrock——は1つも重ならない。
:::

:::pull
FigmaはAWSを更地として使い、その上に自前のエンジンを建てた。CanvaはAWSを完成品の部品棚として使い、組み立てる速さで勝負した。土台だけが重なるという計測結果が写しているのは、同じ土地の上の正反対の建築だ。
:::

訂正（2026年9月28日）。初版では「両記事のtechStackに共有される技術トークンはゼロ」と書いていたが、これは個別記事のtechStackの抜けによる計測結果で、実態を表していなかった。Canvaの記事は本文でAWS上の運用を述べていたのにtechStackに「AWS」の項目が無く、Figmaの記事にはチェックポイントの保存先であるAmazon S3が載っていなかった。両記事のtechStackを一次情報で補った結果、共有技術はAWSとAmazon S3の2つになった。同じAWSの上で建て方が正反対だという本稿の主旨は変わらない。

## 自作の理由、組み立ての理由

Figmaの技術は「限界性能」に向かって一点に集中している。レンダラーはC++で書かれ、EmscriptenでWebAssemblyへコンパイルされる——公式ブログはこの移行だけで読み込み時間が3倍改善したと記録する。描画バックエンドはWebGPUへ移り、同時編集はOTでもCRDTでもない自作プロトコルをRustで実装した。ブラウザという制約の中でプロ用途の性能を出すために、既製品で足りない部分をすべて自分で作っている。

Canvaの技術は「幅」に向かって水平に広がっている。コンテナ基盤はEKS、背景除去などのML機能はNixで再現可能にビルドしたGPUノード、生成AIはBedrock、230ペタバイト超のストレージはS3——AWS公式事例が記録する週1,000億イベントの処理は、マネージドサービスの組み合わせで支えられている。作り込む対象は部品そのものではなく、部品の組み合わせ方だ。

:::guess
この分岐は、対象ユーザーの違いに帰着するとみられる。プロのデザイナーを相手にするFigmaは、性能の天井がそのまま製品の天井になるため、天井そのものを上げる投資——エンジンの自作——に合理性がある。デザイナーでない人を相手にするCanvaは、機能の幅と出す速さが価値を決めるため、実績のあるマネージドサービスを組み立てる方が合理的だ。同じ「デザインツール」という言葉の下で、2社は別の変数を最大化しているとみられる。
:::

## 資本との距離も、建て方と同じ形

Figmaの資本の物語は一点突破だ。VC資本で成長し、Adobeによる200億ドルでの買収合意は規制当局の抵抗で破談。10億ドルの解約金を受け取り、2025年7月31日に自力で上場へ漕ぎ着けた。

Canvaの資本の物語は自給自足に近い。[Canva](/ja/articles/canva)の記事で見た通り、創業者Melanie Perkins氏は100社を超えるVCに断られた経験から外部資金に頼らずに黒字化する術を学び、8年連続の黒字を維持したまま評価額420億ドルに到達。その直後の2025年8月に選んだのはIPOではなく、私企業のままの従業員株式売却だった。なお2026年8月には、出資者のBlackbirdとAirtreeがCanvaの評価額の見積もりを349億ドルへ引き下げたと報じられている（The Next Web、2026年8月14日。Canva自身の公式発表ではない）。11月にはCanvaが全社の22%、1,271人に影響する再編を行い、12月に自社のモデルを組み込んだAI「Cora」を出した。

:::guess
資金の入り方は、技術の建て方と同じ形をしているとみられる。外部資本を集中的に取り込み、自作エンジンという高い固定費に投資して性能の天井を上げたFigma。黒字という制約を守りながら、市販の部品で機能の幅を広げたCanva。2025年8月——同じ月に、Figmaは公開市場へ出ることを、Canvaは私企業に留まったまま従業員に流動性を渡すことを選んだ。どちらの選択も、それぞれの建て方の延長線上にあるとみられる。

ただし2026年は、部品棚から組む側の弱点も見えた。外から買ったモデルで作ったAIは、使われるほど仕入れの費用が膨らむ。Canvaが12月に自社のモデルを組み込んだのは、部品のうちいちばん高いものだけは自分で作る、という修正だと考えられる。
:::

## AIの学習に使うかどうかの線引き

作ったデザインをAIの学習に使うかどうかを、両社とも契約の種類で分けている。ただし、線を引く場所が違う。

:::fact
公式の説明（いずれも2026年12月22日確認）を並べる。

| 契約 | Figma | Canva |
| --- | --- | --- |
| 個人・小さなチーム | StarterとProfessionalは初めからオン。チームの管理者がオフにできる | 個人のアカウントはプライバシー設定に従って使う。設定はいつでも変えられる |
| 会社 | OrganizationとEnterpriseは初めからオフ | Business、チーム、Enterpriseの内容は使わない |
| 学校 | 確認したページに記載なし | 教育版の生徒の内容は使わない |
:::

:::guess
Figmaで気をつけたいのは、有料のProfessionalでも初めからオンという点だとみられる。Canvaではチームで契約した時点で対象から外れるが、Figmaの小さなチームは、管理者が自分で設定を見に行く必要がある。
:::

FigmaとCanvaは、デザインツールという同じ言葉の下で、技術も資本も正反対の建て方を選んだ。共有技術がAWSとAmazon S3という土台の2つだけだったという計測結果は、「別の産業」ではなく「同じ土地の上の別の建築」を意味していた。既製品を拒む自作と、既製品を活かす組み立て——どちらが正しいかではなく、対象ユーザーの違いが決めた建て方が、レンダリングエンジンから上場の形まで一貫していること。それがこの対決の収穫だ。
