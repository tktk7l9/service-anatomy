---
service: "Vercel"
title: "フレームワークを無料で配り、その置き場所を売る — 当サイトも載っていたVercelの構造"
description: "Next.jsを無償のOSSとして配り、その最適なホスティングを売るVercel。直近12ヶ月で5億ダウンロードを超えたフレームワークのファネル構造、サーバーレスの次を狙うFluid compute、評価額93億ドルのAIクラウド転換までを公式ブログとドキュメントから解剖する。なお、当サイトは2026年9月12日までVercelから配信していた（現在はCloudflare Workers）。"
lead: "このサイトのページは2026年9月12日まで、Vercelのサーバーから届いていた。当サイトはNext.jsで書かれ、Vercelにデプロイされていたからだ（その後Cloudflare Workersへ移り、2026年12月23日にはNext.jsからAstroへ書き換えた）。フレームワークを無料で配り、その最適な置き場所を売る——利用者として渦中にいたこのビジネスモデルを、一歩引いて解剖する。"
category: dev-tool
tags: [hosting, nextjs, serverless, rust, ai]
publishedAt: "2026-07-21"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://vercel.com/"
vendor: "Vercel Inc."
origin: "US"
heroTheme: "vercel"
scores: { product: 4.5, ux: 4.5, tech: 4.0, business: 4.0 }
techStack:
  - layer: "フレームワーク"
    name: "Next.js"
    confidence: confirmed
    evidence: "公式Series Fブログ（2025-09-30）に、直近12ヶ月のダウンロードが5億回を超え「2016〜2024年の合計より多い」と明記。Grok・Claude・Cursor等のフロントエンドでの採用にも言及"
    evidenceUrl: "https://vercel.com/blog/series-f"
  - layer: "コンピュート基盤"
    name: "Fluid compute"
    confidence: confirmed
    evidence: "公式ブログ（2025-02-04）に、単発呼び出しのサーバーレスを超える「ミニサーバー」型実行モデルとして発表。1インスタンスで多数リクエストを並行処理し、コンピュートコストを最大85%削減と明記"
    evidenceUrl: "https://vercel.com/blog/introducing-fluid-compute"
  - layer: "バンドラ"
    name: "Turbopack (Rust)"
    confidence: confirmed
    evidence: "Next.js公式ドキュメントに、Rust製のインクリメンタルバンドラでNext.js 16から既定と明記"
    evidenceUrl: "https://nextjs.org/docs/app/api-reference/turbopack"
  - layer: "基盤クラウド"
    name: "AWS"
    confidence: likely
    evidence: "公式リージョンドキュメントの19コンピュートリージョンの内部名称（eu-north-1・ap-northeast-1等）がAWSリージョン名と一致することを実確認（2026-09-28に再確認）"
  - layer: "実装言語"
    name: "Rust"
    confidence: confirmed
    evidence: "Next.js公式ドキュメントに、TurbopackはRustで書かれたインクリメンタルバンドラと明記。Fluid computeの公式発表（2025-02-04）もRust製ランタイムに言及している"
    evidenceUrl: "https://nextjs.org/docs/app/api-reference/turbopack"
  - layer: "公式サイト配信"
    name: "Vercel"
    confidence: confirmed
    evidence: "vercel.com のHTTPヘッダー実観測（server: Vercel、2026-09-28に再確認）。自社製品による自社サイト配信"
    evidenceUrl: "https://vercel.com/"
sources:
  - label: "Vercel公式ブログ: Towards the AI Cloud — Series F（3億ドル調達・評価額93億ドル・2025-09-30）"
    url: "https://vercel.com/blog/series-f"
    accessedAt: "2026-09-28"
  - label: "Vercel公式ブログ: Introducing Fluid compute（2025-02-04）"
    url: "https://vercel.com/blog/introducing-fluid-compute"
    accessedAt: "2026-09-28"
  - label: "Next.js公式ドキュメント: Turbopack（Rust製・Next.js 16で既定バンドラ）"
    url: "https://nextjs.org/docs/app/api-reference/turbopack"
    accessedAt: "2026-09-28"
  - label: "Vercel公式ドキュメント: Global network and regions（126 PoP・19リージョン）"
    url: "https://vercel.com/docs/regions"
    accessedAt: "2026-12-21"
  - label: "Vercel公式ブログ: Fluid compute takes any shape（2026-09-01・月1兆リクエスト）"
    url: "https://vercel.com/blog/fluid-compute-takes-any-shape"
    accessedAt: "2026-09-28"
  - label: "Vercel公式ブログ（記事一覧: 2026年11〜12月のビルドの高速化・日本のカントリーマネージャー就任ほか）"
    url: "https://vercel.com/blog"
    accessedAt: "2026-12-21"
  - label: "AICoder: VercelのToken Passの改定とProのHoliday Bundle（2026-12-19・公式変更履歴の要約）"
    url: "https://aicoder.com/news/news-20261219-vercel-token-pass-5-20-tiers-holiday-bundle"
    accessedAt: "2026-12-22"
  - label: "Vercel公式: Vercel April 2026 security incident（2026-10-16に完了）"
    url: "https://vercel.com/kb/bulletin/vercel-april-2026-security-incident"
    accessedAt: "2026-12-22"
  - label: "SafeDep: フォークのPRによる認証情報の窃取（2026-12-19、12-20更新）"
    url: "https://safedep.io/blog/fork-pull-request-secret-theft-gemini-cli-supabase"
    accessedAt: "2026-12-22"
  - label: "OpenSourceMalware: VercelとNetlifyのプレビューのビルドで攻撃者のコードが動いた件（2026-12-21）"
    url: "https://opensourcemalware.com/blog/github-attack-google-supabase"
    accessedAt: "2026-12-22"
  - label: "The Hacker News: マージされていないPRがビルドで悪意のあるコードを動かす（2026-12-21）"
    url: "https://thehackernews.com/2026/12/attackers-run-malicious-code-in-gemini.html"
    accessedAt: "2026-12-22"
  - label: "Vercel公式変更履歴: 利用規約の更新（AIの学習への利用、2026-03-17）"
    url: "https://vercel.com/changelog/updates-to-terms-of-service-march-2026"
    accessedAt: "2026-12-22"
  - label: "Vercel公式: Pricing"
    url: "https://vercel.com/pricing"
    accessedAt: "2026-12-22"
  - label: "Vercelドキュメント: Flat Rate CDN（2026-12-16更新）"
    url: "https://vercel.com/docs/pricing/flat-rate-cdn"
    accessedAt: "2026-12-22"
  - label: "Vercel公式: React2Shellの告知（2025-12-11更新、英語）"
    url: "https://vercel.com/kb/bulletin/react2shell"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Hobby・Proの試用"
      use: on
    - name: "Pro"
      use: off
    - name: "Enterprise"
      use: none
  note: "チーム設定のData Preferencesか、プロジェクトごとの設定でオフにできる。すでに共有された分は取り消せない。"
  sourceUrls:
    - "https://vercel.com/changelog/updates-to-terms-of-service-march-2026"
incidents:
  - date: "2026-04-19"
    kind: "leaked"
    via: "Context.ai（従業員が使うAIツール）"
    summary: "従業員のアカウントを乗っ取られ、一部の顧客の環境変数のうち、「sensitive」の印が付いていないものを読まれた。配布しているnpmのパッケージは改ざんされていないとしている。"
    advice: "通知を受けた人は、環境変数に入れていた鍵を作り直す。鍵には「sensitive」の印を付ける。"
    sourceUrls:
      - "https://vercel.com/kb/bulletin/vercel-april-2026-security-incident"
---

## サービス解説

VercelはWebアプリのホスティングプラットフォームだ。git pushするだけでビルド・デプロイ・世界配信までが完了する体験を売り、その入口として、Reactフレームワークのデファクトになった[Next.js](https://nextjs.org/)を無償のOSSとして開発・配布している。当サイト自身もNext.jsで書かれ、2026年9月12日まではVercelから配信していた（現在はAstroで書き、Cloudflare Workersで配信している）——この記事は、利用者が自分の足元を解剖する試みでもある。

:::fact
公式のSeries F発表（2025年9月30日）によれば、VercelはAccelとGICの共同リードで3億ドルを調達し、評価額は93億ドル。同時に約3億ドル規模のテンダーオファー（従業員・初期投資家向け）も実施した。Next.jsの直近12ヶ月のダウンロードは5億回を超え、「2016年から2024年の合計より多い」とされる。AI SDKの週間ダウンロードは1年で44.6万から320万に伸び、Grok・Claude・CursorのフロントエンドがNext.jsで動いていることにも言及されている。
:::

:::fact
コードがAIの学習に使われるかどうかは、プランで初期設定が違う。公式の変更履歴（2026年3月17日）によれば、無料のHobbyとProの試用では、コードとVercelのエージェントとの会話、ビルドやデプロイの記録、集計した通信量が、AIモデルの学習に使われる設定が初めからオンになった。チーム設定のData Preferencesでオフにでき、プロジェクトごとにも選べるが、すでに共有された分は取り消せない。有料のProは初めからオフで、Enterpriseは対象外だ。個人情報、環境変数、APIキーは匿名化して取り除くとしている。
:::

:::pull
フレームワークは無料で、どこでも動く。だが「一番よく動く場所」は一つしかない。この非対称がVercelのビジネスの重心だ。
:::

::scorecard

## UX分析

VercelのUXは「デプロイという概念を消す」ことに向けられている。対象は開発者であり、その体験設計は業界の期待値を引き上げてきた。

- **git pushがデプロイになる**。ブランチを押せばプレビューURLが生え、mainに入れば本番へ。CI/CDの構築という概念自体を製品が吸収し、個人開発者にも大企業と同じ配信パイプラインを与えた。
- **プレビューURLが共同作業の単位になる**。変更ごとに世界へ配信される一意のURLは、レビュー・デザイン確認・共有の摩擦を大きく下げた発明で、後発ホスティングが揃って模倣する型になった。
- **ゼロ設定の陰に「最適化の檻」もある**。Next.jsの新機能はVercel上で最も滑らかに動くよう設計され、他ホスティングでは自前の設定や機能差の吸収が必要になる場面がある。簡単さの代償として、事実上の囲い込みが機能している。
- **ダッシュボードは観測装置を兼ねる**。Analytics・Speed Insights・ログが同じ画面に集まり、「配信して終わり」でなく「測って直す」導線が既定で敷かれている。当サイトのWeb AnalyticsもVercelで配信していた当時はこの仕組みの上にあった。

## 技術構成

::techstack

:::fact
Vercelのインフラは126のPoPと19のコンピュートリージョンで構成され（公式ドキュメント・2026年12月21日に再確認。初出の2026年7月時点の記載は20）、公式ドキュメントのリージョン一覧の内部名称はAWSリージョン名と一致する。実行基盤は2025年2月発表のFluid computeで、単発呼び出しで課金される従来型サーバーレスに代えて、1インスタンスが多数のリクエストを並行処理する「ミニサーバー」型を採用し、コンピュートコストを最大85%削減すると公表。公式ブログ（2026年9月1日）によれば、Fluid computeは1日1,500万回超のビルド、週2,500万のサンドボックス、月1兆のリクエストを動かしている。ビルド側はRust製のTurbopackがNext.js 16から既定のバンドラになっている。2026年12月16日の公式ブログは、Linuxカーネルに手を入れてビルドキャッシュの初期化を99%速め、ビルドの開始が平均2.3秒早くなったと報告している。
:::

:::guess
Fluid computeは、AIワークロードの登場でサーバーレスの課金モデルが破綻したことへの応答とみられる。LLM応答を待つ関数は「何もしていないのに課金される」時間が支配的になるため、待ち時間に別のリクエストを処理できる実行モデルへの転換は、AIクラウドを名乗るうえでの必要条件だったと推測される。基盤をAWSに置いたままCDN・実行モデル・ビルドという「体験を決める層」だけを自作する構図は、CanvaやNetflixの解剖でも見た「どの抽象度で作り、どこを買うか」の一つの答えで、Vercelの場合は開発者が触れる面のすべてを自作し、触れない面はすべて借りるという割り切りが一貫している。
:::

:::fact
自社が作るNext.jsの穴を、自社の入口でふさぐ場面もあった。2025年12月に公表された「React2Shell」（CVE-2025-55182、Next.jsではCVE-2025-66478）は、React Server Componentsに細工した要求を送ると、サーバーで任意のコードを動かせる重大な脆弱性だ。公式の告知によれば、Next.js 15.0.0から16.0.6までが影響を受け、12月4日には攻撃用のコードが公開された。Vercelは公表の前にファイアウォールの規則を配り、影響を受ける版の新しいデプロイを止め、防御をすり抜ける方法の報告に最大5万ドルの報奨金をかけた。同時に、規則だけでは完全には防げないとして、更新と秘密の値の交換を求めた。
:::

## 2026年4月の不正アクセス

:::fact
Vercelは2026年4月19日、社内のシステムへの不正アクセスを公表した。公式の報告によれば、攻撃者はまず、Vercelの従業員が使っていた外部のAIツールContext.aiを侵害し、そこから従業員のGoogle Workspaceのアカウント、続いてVercelのアカウントを乗っ取った。社内のシステムを移動し、「sensitive」の印が付いていない環境変数、つまり平文に戻せる形で保存されていた値を復号した。影響を受けた顧客は一部で、該当する顧客には資格情報の交換を勧め、その後の調査で見つかった少数のアカウントにも通知した。同社が配るnpmのパッケージは改ざんされていないと確認している。対応は10月16日にすべて終わり、環境変数の既定の設定や、チーム全体での管理、操作の記録の見やすさが改められた。
:::

:::guess
入口が自社の製品ではなく、従業員がつないだ外部のAIツールだったことは、AIの道具に業務用アカウントの権限を渡す使い方が広がった時期の事故だとみられる。利用者の側から見ると、環境変数に「sensitive」の印を付けていたかどうかが、漏れたかどうかを分けた。デプロイを簡単にするサービスは、顧客の秘密の値を大量に預かる場所でもある。
:::

:::fact
2026年12月には、プレビューの仕組みが攻撃の入口に使われた。SafeDepとOpenSourceMalwareによれば、12月18日から20日にかけて、使い捨てのGitHubアカウントが、公開プロジェクトのビルドの命令を1行書き換えたプルリクエストを次々に送った。どれもマージされていないが、フォークからのPRでもプレビューのビルドが自動で動く設定のプロジェクトでは、攻撃者のコードがVercelのビルド環境で実行された。Supabase、tRPC、Chakra UI、Excalidraw、nodejs.org、Strapiなどが対象になり、スクリプトは環境変数やビルドの管理プロセスのメモリを読もうとした。The Hacker Newsは、盗まれた秘密は確認されていないと伝える。フォークのビルドの前に承認を求めるVercelのGit Fork Protectionは、svelte.devのビルドを止めていた。
:::

## ビジネスモデル

Vercelの収益はホスティングのサブスクリプションと従量課金で、無料のHobbyからPro、そしてエンタープライズ契約へと階段が続く。

:::fact
公式の料金ページとドキュメント（2026年12月22日確認）によれば、Hobbyは無料で、月に100GBの配信、100万リクエスト、関数のCPU時間4時間まで。1人で、商用でない使い方に限られる。Proは月20ドルで、開発者1人と20ドル分の利用料がつき、開発者を1人増やすごとに月20ドルかかる。見るだけの人は無料だ。配信は「Flat Rate CDN」という定額の段階で、Proには月100万リクエストと1TBまでが含まれる。上の段階は月20ドルで1,000万リクエストと50TB、100ドルで5,000万リクエスト、300ドルで1億5,000万リクエスト。急に見られた月も、その月の請求は変わらず、超えた分は次の月から上の段階になる。
:::

:::guess
配信の量で請求が跳ね上がることは、Vercelを使う人の心配の種だったとみられる。定額の段階は、その心配を料金の形から減らす。ただ、関数やAIの利用はいまも使った分だけかかるので、請求の読みにくさが消えたわけではない。
:::

[Netlifyとの比較](/ja/compare/netlify-vs-vercel)では、4つの規模で両社の料金を試算した。

:::fact
Series F発表では、調達資金の使途としてv0（自然言語からのUI生成）・AI Gateway・AI SDK・AI Sandboxの拡大が明記され、「Webページを作る会社」から「AIアプリの基盤」への転換が公式に打ち出されている。AI SDKの週間320万ダウンロードとNext.jsの12ヶ月5億ダウンロードが、その転換の足場として提示されている。日本では2026年11月23日、Kazunari Hanao氏がカントリーマネージャーに就いたと公式ブログで発表した。
:::

:::fact
AIの利用料を月額で売る試みも始まっている。公式の変更履歴をまとめたAICoder（2026年12月19日）によれば、12月18日に改定した「Token Pass」は月5ドルで、AI Gatewayを通して最大100ドル分のモデルを使える。金額はモデルごとに違い、GLM 5.3なら100ドル分、Kimi K3なら25ドル分で、対象は公開された重みのモデルを中心とする一部に限られる。5時間ごとに月の枠の20%までという上限もある。月20ドルの「Token Pass Plus」は枠が2倍になり、5時間の上限がない。
:::

:::guess
Next.jsという無償OSSは、ホスティングという有料製品の獲得コストをほぼゼロにする装置として機能しているとみられる。フレームワークの学習者が最初のデプロイ先に選ぶのは自然とVercelになり、営業なしで世界中から見込み客が流入する。一方でこの構造は「OSSのスチュワードと商業ホスティングの利益相反」という緊張を常に孕み、Next.jsがVercel外でも完全に同等に動くかは、コミュニティが監視し続ける論点であり続けるだろう。評価額93億ドルはARR推定値に対してかなり強気で、AIクラウド転換の成否——v0とAI SDKが第二のNext.jsになれるか——を先取りした価格と推測される。
:::

無料で配ったフレームワークが12ヶ月で5億回落とされ、その置き場所として自社クラウドが選ばれる。当サイトもその5億分の1であり、2026年9月12日まではこの記事もその構造の中から配信されていた。その後Next.jsのままCloudflare Workersへ移り、12月23日にはフレームワークもAstroに替えた。置き場所を離れたあとに、フレームワークからも離れたことになる。OSSをファネルにする戦略の完成形と、その利益相反という宿題——Vercelの解剖は、現代の開発者向けビジネスの教科書そのものだ。
