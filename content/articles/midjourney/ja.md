---
service: "Midjourney"
title: "借りたDiscordのサーバーで黒字になり、投資家を持たないまま全身スキャナーを作る — Midjourneyが利益で買った自由"
description: "Discordのサーバーだけで画像生成AIを始めたMidjourney。外部資金を受けずに黒字化し、いまは自社のWebが主な入口になった。GPU時間で区切る料金、Google CloudのTPUでの学習、DisneyやWarner Bros.との訴訟の現在地、2026年6月に発表した医療用スキャナーまでを、公式情報と報道から解剖する。"
lead: "普通のスタートアップは自社アプリを作る。Midjourneyは作らず、Discordのサーバー1つを製品そのものにして、外部資金ゼロで黒字化した。投資家のいない会社は、次に何を作るかを自分だけで決められる。2026年6月、その答えとして出てきたのは、水槽に人を沈めて全身を撮る超音波のスキャナーだった。映画会社との訴訟を抱えたまま医療へ向かう、画像生成の会社の構造を解剖する。"
category: ai-tool
tags: [image-generation, ai, discord, bootstrapped, indie-dev]
publishedAt: "2026-07-20"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
serviceUrl: "https://www.midjourney.com/"
vendor: "Midjourney, Inc."
origin: "US"
heroTheme: "midjourney"
scores: { product: 4.5, ux: 3.5, tech: 4.0, business: 4.5 }
techStack:
  - layer: "配信チャネル"
    name: "Discord Bot"
    confidence: confirmed
    evidence: "創業者David Holz氏自身のForbesインタビュー（2022年9月）で「我々のDiscordは200万人超、現時点で最大のアクティブDiscordサーバー」と明言"
    evidenceUrl: "https://www.forbes.com/sites/robsalkowitz/2022/09/16/midjourney-founder-david-holz-on-the-impact-of-ai-on-art-imagination-and-the-creative-economy/"
  - layer: "モデル学習基盤"
    name: "Google Cloud TPU"
    confidence: confirmed
    evidence: "Google Cloud公式プレスリリース（2023-03-14）に、第4世代モデルの学習にGoogle CloudのTensor Processing Unitを採用と明記"
    evidenceUrl: "https://www.googlecloudpresscorner.com/2023-03-14-Midjourney-Selects-Google-Cloud-to-Power-AI-Generated-Creative-Platform"
  - layer: "推論/画像生成基盤"
    name: "NVIDIA GPU (Google Cloud GPU VM)"
    confidence: confirmed
    evidence: "同プレスリリースに、生成画像のレンダリングはNVIDIA GPU搭載のGPU VMで行うと明記"
    evidenceUrl: "https://www.googlecloudpresscorner.com/2023-03-14-Midjourney-Selects-Google-Cloud-to-Power-AI-Generated-Creative-Platform"
  - layer: "自社Webインターフェース"
    name: "Midjourney Web"
    confidence: likely
    evidence: "複数メディアが2023年12月のアルファ版公開（生成枚数1万枚以上のユーザー限定）→2024年8月の一般開放を報道。公式ドキュメントは当サイトからは閲覧不可（bot遮断）のため確度はlikelyに留める"
  - layer: "CDN/エッジ"
    name: "Cloudflare"
    confidence: likely
    evidence: "当サイトのHTTPヘッダー実観測（server: cloudflare、2026-07-20。bot対策のchallengeページを検出）。公式ドキュメントでの明言は見当たらない"
  - layer: "画像生成モデル"
    name: "Midjourney V9"
    confidence: confirmed
    evidence: "公式アップデート（Version 9）として公開。2026年12月9日に既定モデルになった（i-SCOOP）。内容はThe Decoderの報道で確認し、V9が全ユーザーの既定モデルになり、V8.2にも切り替えられるとされる。V8.1は2026年6月11日にV7に代わる既定モデルになっていた（公式アップデート）"
    evidenceUrl: "https://www.midjourney.com/updates/version-9"
sources:
  - label: "Midjourney公式アップデート: Version 9（2026年12月）"
    url: "https://www.midjourney.com/updates/version-9"
    accessedAt: "2026-12-21"
  - label: "The Decoder: Midjourney is back with a major V9 update（2026-12-11）"
    url: "https://the-decoder.com/midjourney-is-back-with-a-major-v9-update-to-its-ai-image-generator/"
    accessedAt: "2026-12-21"
  - label: "Midjourney公式アップデート: Version 8.2（2026-07-24）"
    url: "https://updates.midjourney.com/version-8-2/"
    accessedAt: "2026-12-21"
  - label: "Forbes: Midjourney創業者David Holz氏インタビュー（2022-09・Discord200万人発言）"
    url: "https://www.forbes.com/sites/robsalkowitz/2022/09/16/midjourney-founder-david-holz-on-the-impact-of-ai-on-art-imagination-and-the-creative-economy/"
    accessedAt: "2026-07-20"
  - label: "Google Cloud公式プレスリリース: MidjourneyがGoogle Cloudを採用（2023-03-14・TPU/GPU明記）"
    url: "https://www.googlecloudpresscorner.com/2023-03-14-Midjourney-Selects-Google-Cloud-to-Power-AI-Generated-Creative-Platform"
    accessedAt: "2026-07-20"
  - label: "The Information: 'He Doesn't Need VC in His Life' — MidjourneyがVCを拒み続けてきた経緯"
    url: "https://www.theinformation.com/articles/he-doesnt-need-vc-in-his-life-how-midjourneys-founder-built-an-ai-winner-while-rejecting-venture-capital"
    accessedAt: "2026-07-20"
  - label: "Midjourney公式アップデート: V8.1 is now the default model（2026-06-11）"
    url: "https://updates.midjourney.com/v8-1-is-now-the-default-model/"
    accessedAt: "2026-09-28"
  - label: "Midjourney公式アップデート: V8 Alpha（2026-03-17）"
    url: "https://updates.midjourney.com/v8-alpha/"
    accessedAt: "2026-09-28"
  - label: "Wikipedia: Midjourney（モデルの版の履歴・Disney/Universal・Warner Bros. Discoveryによる提訴の集約）"
    url: "https://en.wikipedia.org/wiki/Midjourney"
    accessedAt: "2026-09-28"
  - label: "The Next Web: Midjourney says its new full-body scanner beats an MRI. It has never built hardware before.（2026-06-18）"
    url: "https://thenextweb.com/news/midjourney-scanner-midjourney-medical-ultrasound"
    accessedAt: "2026-12-22"
  - label: "i-SCOOP: Midjourney V9（12月9日に既定モデル化・WebとDiscordの違い）"
    url: "https://www.i-scoop.eu/midjourney-v9/"
    accessedAt: "2026-12-22"
  - label: "Lumeta: Midjourney V9: Long Text, Thinking Mode, 4K, Same Plans（料金とGPU時間、2026-12-12確認）"
    url: "https://lumeta.ai/news/midjourney-v9-text-thinking-4k-upscale"
    accessedAt: "2026-12-22"
  - label: "Datapacts: Disney, Universal and Warner Bros. v. Midjourney（訴訟の経過の集約、2026-11-16時点）"
    url: "https://datapacts.com/cases/disney-midjourney/"
    accessedAt: "2026-12-22"
  - label: "Midjourney公式: AB2013 Documentation（学習データの出どころ、2026-01-20更新）"
    url: "https://docs.midjourney.com/hc/en-us/articles/42829949256205-AB2013-Documentation"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: Midjourney（2026-12-13確認）"
    url: "https://isittrainingonme.com/app/midjourney/"
    accessedAt: "2026-12-22"
  - label: "PetaPixel: Midjourneyの最初の動画モデルV1（2025-06-20、英語）"
    url: "https://petapixel.com/2025/06/20/midjourney-arrives-in-the-ai-video-space-with-v1-model/"
    accessedAt: "2026-12-23"
  - label: "Midjourney公式ドキュメント: 解約（英語）"
    url: "https://docs.midjourney.com/hc/en-us/articles/25384024738573"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "プロンプトなど、利用者が入れた内容"
      use: always
  note: "断る設定はない。欧州経済領域、英国、スイスの人には、個人データの処理に反対する権利がある。ステルスモードは学習とは関係しない。"
  sourceUrls:
    - "https://docs.midjourney.com/hc/en-us/articles/42829949256205-AB2013-Documentation"
    - "https://isittrainingonme.com/app/midjourney/"
pricing:
  currency: USD
  free: false
  plans:
    - { name: "Basic", monthly: 10, yearly: 96 }
    - { name: "Standard", monthly: 30, yearly: 288 }
    - { name: "Pro", monthly: 60, yearly: 576 }
  note: "その上に月120ドルのMegaがある。1年払いは、毎月払いの20%引きの額。"
  sourceUrls:
    - "https://lumeta.ai/news/midjourney-v9-text-thinking-4k-upscale"
cancellation:
  plan: "有料プラン"
  ends: period-end
  refund: unstated
  note: "請求期間の終わりまで、残った高速の生成時間も使える。作った画像と履歴は残る。"
  sourceUrls:
    - "https://docs.midjourney.com/hc/en-us/articles/25384024738573"
---

普通のスタートアップは、まずアプリを作る。Midjourneyはそれを省略した。[Discord](/ja/articles/discord)のサーバーを1つ借り、`/imagine`というコマンド1つを製品にして、外部資金を一度も受けずに黒字化した。いまは自社のサイトが主な入口になり、2026年には全身を撮る超音波のスキャナーまで発表している。借り物の場所から始めた会社が、黒字で得た自由を何に使ったのかを見ていく。

## サービス解説

Midjourneyはテキストから画像を生成するAIツールだ。2021年にDavid Holz氏が創業し、当初はDiscordのボットとしてのみ提供されていた。

:::fact
Forbes（2022年9月）のインタビューでHolz氏は「我々のDiscordは200万人超で、現時点で最大のアクティブDiscordサーバーだ」と述べている。自社のWeb版は、複数メディアの報道によれば2023年12月にアルファ公開（生成画像1万枚以上のユーザー限定）、2024年8月に一般開放された。2026年12月に既定になったV9は、WebとDiscordの両方で使えるが、入力しながら絵が変わっていくライブプレビューは、新しくなったWeb版だけの機能だ（i-SCOOP）。Holz氏は自社を「製品を作る応用研究ラボ」と位置づけている。
:::

:::fact
作るのは静止画だけではない。PetaPixel（2025-06-20）によれば、最初の動画モデルV1を2025年6月18日に公開した。画像から5秒の動画を作り、4秒ずつ4回まで、最長21秒に延ばせる。料金は画像を1回生成するときの約8倍で、月10ドルのプランから使える。文章から直接動画を作る点ではOpenAIやGoogle、Adobeに及ばないと評されたが、Holz氏はこれを、動き続ける世界をその場で描く技術への足がかりだと説明した。
:::

:::fact
2026年6月17日、Midjourneyはサンフランシスコで「Midjourney Medical」という部門と、最初のハードウェア製品になる全身の超音波スキャナーを発表した。The Next Web（2026-06-18）によれば、浅い水槽に立った人を台がゆっくり沈め、輪の形に並べたセンサーが約60秒で全身を撮る。Butterfly Networkの超音波チップの技術を2025年11月にライセンスして作った。診断に使うための米国FDAの承認は得ておらず、いまできるのは体の組成の地図を作ることまでだ。2027年の終わりごろに、スキャナーを9〜10台置く温浴施設をサンフランシスコに開く計画だという。MRIを上回るというHolz氏の説明は、第三者が確かめたものではない。
:::

:::fact
入力したプロンプトは、Midjourneyのモデルの学習にも使われる。カリフォルニア州の法律（AB 2013）に基づく公式の文書（2026年1月20日更新）は、学習データの出どころの1つに「サービスの利用を通じて利用者が提供するデータ」を挙げ、2022年から集め続けているとしている。Is It Training on Me?（2026年12月13日確認）によれば、学習を断る設定はない。プライバシーポリシーは、欧州経済領域、英国、スイスの人に、個人データの処理に反対する権利を認めている。ステルスモードで変わるのは画像を誰が見られるかで、学習に使われるかどうかではない。
:::

:::pull
アプリを持たずに始めた会社は、投資家も持たなかった。だから、画像生成の次に全身スキャナーを作ると決めても、止める人がいない。
:::

::scorecard

## UX分析

MidjourneyのUXは、Discordという「借り物のUI」の上で始まり、そこから少しずつ自分の場所へ移ってきた。

- **コマンド1つの単純さ**。`/imagine`とプロンプトを打つだけで生成が始まる。専用アプリのオンボーディングが一切不要で、既にDiscordを使っているユーザーには参入障壁が事実上ゼロだった。
- **公開チャンネルが暗黙のギャラリーになる**。他人の生成結果とプロンプトが同じチャンネルに流れ続けるため、意図せず「プロンプトエンジニアリングの公開教材」が生まれた。学習コストを下げる効果は大きかった一方、プライバシーの欠如が長年の弱点でもあった（Stealth modeという有料オプションはその埋め合わせだ）。
- **Web化はUXの妥協点の解消だった**。Discordのチャット形式は大量生成・大量選別という画像生成特有の作業に向かず、2023年末以降の自社Web展開はこの構造的な不便さへの遅れた回答だったとみられる。V9のライブプレビューのように、Webでしか使えない機能も出てきた。
- **無料で試す入口がない**。無料トライアルは2023年3月に、悪用の急増を理由に打ち切られた。料金は月10ドルのBasicから月120ドルのMegaまでの4段階で、無料プランはない。

## 技術構成

::techstack

:::fact
Google Cloud公式プレスリリース（2023年3月）によれば、Midjourneyは第4世代モデルの学習にGoogle CloudのTPU（Tensor Processing Unit）を採用し、生成画像のレンダリング（推論）はNVIDIA GPU搭載のGPU VMで行う二段構えのインフラだ。モデルは世代を重ねており、公式アップデートによれば2026年3月17日にV8のアルファ版（生成が約5倍速く、2K解像度で描くHDモードを持つ）を公開し、同年6月11日にV8.1をV7に代わる既定モデルにした。7月にはV8.2を公開し（公式アップデート）、12月9日にはV9を全ユーザーの既定モデルにした。The Decoderの報道によれば、V9は長く複雑なプロンプトや段落単位の文字、簡単な図を描けるようになり、難しい指示向けの「Thinking」モード、顔やキャラクターの一貫性を保つ編集モデル、2Kに代わる4Kのアップスケーラーを備え、V8.2にはいつでも戻せる。
:::

:::guess
TPUでの学習とGPUでの推論という組み合わせは、学習と推論でワークロードの性質が異なる（前者はGoogleのTPUクラスタの並列性能が有利、後者は汎用性の高いNVIDIA GPUエコシステムが有利）ことを踏まえた合理的な使い分けとみられる。一方で、報道によればHolz氏自身がTPU選択によって研究の進捗が一時的に遅れたと振り返っており、学習基盤の選定が必ずしも最適解のみで動いていたわけではないことも示唆される。長く自社アプリを持たずDiscordに頼ってきた経緯は、開発リソースをモデル品質に集中させるための意図的な選択だったと推測される。
:::

## ビジネスモデル

Midjourneyの収益構造は、AI業界で最も異質な部類に入る——外部資金ゼロで黒字を出し続けてきたと伝えられている。

:::fact
The Information等の報道によれば、Midjourneyは創業以来ベンチャーキャピタルからの資金調達を一切行っておらず、創業から1年ほどで黒字化したと伝えられている。有料プランは月額固定のサブスクリプションで、生成に使えるGPU時間で階層化されている。Lumeta（2026-12-12確認）によれば、Basicが月10ドル（高速のGPU時間が約3.3時間）、Standardが30ドル（15時間）、Proが60ドル（30時間）、Megaが120ドル（60時間）で、年払いは20%安い。Standard以上では、遅い代わりに枚数の上限がないRelaxモードを使える。年商100万ドルを超える企業には、上位のプランの契約が求められる。売上や従業員の数は公表されていない。
:::

:::fact
学習データをめぐる訴訟は、証拠を集める段階にある。2025年6月11日にDisneyとUniversalが、9月4日にWarner Bros. Discoveryが、著作権侵害を理由にカリフォルニア州中部地区の連邦地裁に提訴し、11月に2件は併合された。Midjourneyはフェアユースなどで争っている。訴訟の記録をまとめたDatapactsによれば、2026年11月16日の時点で、侵害の有無やフェアユースについての判断はまだなく、公判の日も決まっていない。当事者はV8の学習に使ったソースコードの開示をめぐって争っており、すべての申し立ての期限は2027年4月26日とされている。
:::

:::guess
少人数のチームで高い収益を上げているとされる同社の効率性は、外部資金を持たないことの裏返しとみられる。株主への説明や急成長の圧力がない分、機能拡張よりモデル品質とインフラ効率に投資を集中できた。GPU時間課金というモデルは、原価（クラウドの計算コスト）と売上を直結させる設計で、無料プランを持たないことと合わせて、使われるほど赤字が膨らむという生成AIの落とし穴を避けている。

医療機器への進出も、同じ構造から出てきたと考えられる。投資家がいれば、画像生成の競争が激しくなる時期に、実績のないハードウェアへ資源を割くことは通りにくい。自分の利益で動く会社だから選べた賭けだ。ただし、自由と同じ理由で、外から歯止めをかける仕組みも弱い。画像生成の訴訟で不利な判断が出れば、その自由の元手が揺らぐとみられる。
:::

自社アプリを作らずに始め、投資家を入れず、黒字で自由を買った。Midjourneyは、AI業界の常識とされる「まず巨額調達、後から収益化」という順番をひっくり返した会社だ。その自由の使い道が全身スキャナーだったことは、この会社が自分を画像生成の会社ではなく研究所だと考えていることを、何よりはっきり示している。
