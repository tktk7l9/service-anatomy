---
service: "TypeSafe AI"
title: "文章を書かないAI — TypeSafe AIの「Jev」は、選択肢と確率だけを返して、コードの中の判断を引き受けようとしている"
description: "TypeSafe AIは、文章を生成せず「選択・点数・はい/いいえ」と確率だけを返すモデルJevを、2026年9月15日に公開した米サンフランシスコのAIラボ。入力10億トークンあたり42ドル・出力は無料という料金、「193.6倍速い」「238倍安い」という同社の主張とその測り方、第三者の評価で見えた得意と不得意、公開から1か月で決まった8億7,000万ドルの調達、OpenAIが出した同じ形のAPIまでを、公式サイト・ドキュメント・規約・GitHub・報道から解剖する。"
lead: "トップページには「193.6倍速く、444.6倍安い」「10億トークンあたり42ドル」と並ぶ。どれもTypeSafe AI自身の主張で、当サイトが測った数字ではない。ただし同社は、その数字が自社に有利に出る理由まで自分で書き、モデルの苦手を9項目並べたページも公開している。ChatGPTの土台になった学習手法の論文に名を連ねる研究者が、2年間の非公開期間を経て出した「文章を書かないAI」を、公開情報だけで解剖する。"
category: ai-tool
tags: [ai, api, automation, developer-tools, structured-output]
publishedAt: "2026-10-01"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
expires:
  - date: "2026-12-31"
    claim: "Jev 1.16の導入価格（100万トークン0.021ドル）を2026年12月31日までとする記述（翌日以降の料金を確認して書き直す）"
serviceUrl: "https://typesafe.ai/"
vendor: "TypeSafe AI, Inc."
origin: "US"
heroTheme: "typesafe-ai"
scores: { product: 3.5, ux: 4.0, tech: 3.5, business: 3.0 }
revisions:
  - date: "2026-10-01"
    scores: { product: 3.5, ux: 3.5, tech: 3.5, business: 2.5 }
    note: "初回の解剖時点の採点。順番待ちがまだあると誤って読んでいたこと、資金が非公開だったことを反映していた。"
techStack:
  - layer: "モデル"
    name: "Jev (System One model, in-house)"
    confidence: confirmed
    evidence: "公式ドキュメントのModelsページに、jev-1.13.0・1.14.0・1.16.0の3つのモデル、料金（10億トークン42ドル）、文脈長64kトークン、入力はテキストと画像（PNG・JPEG）と明記（2026-12-22確認）。構造（パラメータ数・層の構成）は公開されていない"
    evidenceUrl: "https://docs.typesafe.ai/models"
  - layer: "学習手法"
    name: "RLCD (Reinforcement Learning for Calibrated Decisions)"
    confidence: confirmed
    evidence: "公式ドキュメントのAI primerが、RLHF・RLVRに続く3つ目の事後学習としてRLCDを説明し、文章を生成せず判断と校正された確率を返すと明記。手法の詳細や論文は公開されていない"
    evidenceUrl: "https://docs.typesafe.ai/introduction/machine-learning-primer"
  - layer: "API"
    name: "REST API (POST /v1/systemone)"
    confidence: confirmed
    evidence: "公式APIリファレンスに、state・model・questionsを送りanswersを受け取る単一のエンドポイントとBearer認証を明記。当サイトの観測（2026-10-01）でも、鍵なしの要求にapi.typesafe.aiがJSONのauthentication_errorとx-typesafe-request-idヘッダーを返した"
    evidenceUrl: "https://docs.typesafe.ai/api"
  - layer: "SDK"
    name: "Python SDK (typesafe-sdk) / TypeScript SDK (@typesafe-ai/sdk)"
    confidence: confirmed
    evidence: "GitHubのtypesafe-ai組織に、公式のPython・TypeScript/JavaScriptライブラリがMITライセンスで公開されている。Python版の依存はhttpx2・pydantic・tenacityなど"
    evidenceUrl: "https://github.com/typesafe-ai"
  - layer: "評価コード"
    name: "WorkflowEvals (Python)"
    confidence: confirmed
    evidence: "evals.typesafe.aiの結果を再現するためのコードをGitHubで公開（Apache-2.0）。4つのワークフロー・計705件の事例と、OpenAI・Anthropic・Fireworksなどの提供元を切り替える実行手順をREADMEに記載"
    evidenceUrl: "https://github.com/typesafe-ai/WorkflowEvals"
  - layer: "Webサイト"
    name: "Framer"
    confidence: confirmed
    evidence: "当サイトの観測（2026-10-01）で、typesafe.aiが server: Framer と framer-site-id ヘッダーを返し、HTMLに generator: Framer のmetaタグがあり、www.typesafe.aiのCNAMEが sites.framer.app を指す"
    evidenceUrl: "https://typesafe.ai/"
  - layer: "ドキュメント"
    name: "Mintlify"
    confidence: likely
    evidence: "当サイトの観測（2026-10-01）で、docs.typesafe.aiのCNAMEが cname.mintlify.builders を指し、画像が mintcdn.com から配信され、llms.txtへのLinkヘッダーが付く。各ページのMarkdown版（.md）の末尾には「This documentation is built and hosted on Mintlify」の一文がある（2026-10-02確認）。TypeSafe AI自身による技術構成の説明ではないためlikely扱い"
  - layer: "CDN・DNS"
    name: "Cloudflare"
    confidence: likely
    evidence: "当サイトの観測（2026-10-01）で、typesafe.aiのネームサーバーが ns.cloudflare.com で、api・console・evals・docsの各サブドメインが server: cloudflare と cf-ray ヘッダーを返す"
  - layer: "コンテナ基盤"
    name: "Kubernetes"
    confidence: likely
    evidence: "公式の採用ページに「Member of Technical Staff, Infrastructure (Kubernetes Specialist)」の募集がある。製品の実行基盤としての明言は見当たらない"
    evidenceUrl: "https://jobs.ashbyhq.com/typesafe-ai"
  - layer: "採用管理"
    name: "Ashby"
    confidence: confirmed
    evidence: "公式サイトの「Open roles」が jobs.ashbyhq.com/typesafe-ai に飛び、typesafe.ai/careers も同じAshbyの求人ボードを返す"
    evidenceUrl: "https://jobs.ashbyhq.com/typesafe-ai"
  - layer: "セキュリティ・コンプライアンス"
    name: "Vanta"
    confidence: likely
    evidence: "データ処理補足契約が下請け処理者の一覧として指す trust.typesafe.ai が、当サイトの観測（2026-10-01）でVantaのスクリプトを読み込むTrust Centerだった。取得済みの認証は確認できていない"
  - layer: "プロダクト分析"
    name: "PostHog"
    confidence: likely
    evidence: "当サイトの観測（2026-10-01）で、typesafe.aiのHTMLに us.posthog.com への参照がある。プライバシーポリシーが名前を挙げる分析サービスはGoogle Analyticsで、PostHogの記載は見当たらない"
  - layer: "メール"
    name: "Google Workspace / SendGrid"
    confidence: likely
    evidence: "当サイトの観測（2026-10-01）で、typesafe.aiのMXレコードがGoogleのメールサーバーを指し、SPFレコードが _spf.google.com と sendgrid.net を含む"
  - layer: "認証"
    name: "Stytch"
    confidence: speculative
    evidence: "当サイトの観測（2026-10-01）で、typesafe.aiのTXTレコードに stytch_verification_dns があった。ドメイン確認の記録であり、コンソールのログインに使っているかは確認できていない"
sources:
  - label: "TypeSafe AI公式: トップページ（193.6倍・444.6倍・42ドル・238倍の表示）"
    url: "https://typesafe.ai/"
    accessedAt: "2026-12-22"
  - label: "TypeSafe AI公式ブログ: Introducing System One Models & Jev（2026-09-15）"
    url: "https://typesafe.ai/blog/introducing-system-one-models-and-jev"
    accessedAt: "2026-10-01"
  - label: "TypeSafe AI公式ブログ: Lies, Damned Lies, and Benchmarks（2026-09-11）"
    url: "https://typesafe.ai/blog/antibenchmaxxing"
    accessedAt: "2026-10-01"
  - label: "TypeSafe AI公式: Manifesto"
    url: "https://typesafe.ai/manifesto"
    accessedAt: "2026-10-01"
  - label: "TypeSafe AI公式: Team（創業者・所在地・働き方）"
    url: "https://typesafe.ai/team"
    accessedAt: "2026-10-01"
  - label: "TypeSafe AI公式ドキュメント: Models（モデルの一覧・料金・文脈長・入力の種類）"
    url: "https://docs.typesafe.ai/models"
    accessedAt: "2026-12-22"
  - label: "TypeSafe AI公式ドキュメント: System One"
    url: "https://docs.typesafe.ai/concepts/system-one"
    accessedAt: "2026-10-01"
  - label: "TypeSafe AI公式ドキュメント: Introduction（Choice・Score・Noul）"
    url: "https://docs.typesafe.ai/introduction"
    accessedAt: "2026-10-01"
  - label: "TypeSafe AI公式ドキュメント: AI primer（RLCD）"
    url: "https://docs.typesafe.ai/introduction/machine-learning-primer"
    accessedAt: "2026-10-01"
  - label: "TypeSafe AI公式ドキュメント: Model jaggedness（苦手の一覧）"
    url: "https://docs.typesafe.ai/model-jaggedness"
    accessedAt: "2026-12-22"
  - label: "TypeSafe AI公式ドキュメント: Jev with coding agents"
    url: "https://docs.typesafe.ai/introduction/coding-agents"
    accessedAt: "2026-10-01"
  - label: "TypeSafe AI公式ドキュメント: API reference"
    url: "https://docs.typesafe.ai/api"
    accessedAt: "2026-10-01"
  - label: "TypeSafe AI公式ドキュメント: Legal（ZDRは企業向け）"
    url: "https://docs.typesafe.ai/legal"
    accessedAt: "2026-10-01"
  - label: "TypeSafe AI公式: Workflow evals"
    url: "https://evals.typesafe.ai/"
    accessedAt: "2026-10-01"
  - label: "GitHub: typesafe-ai（公式の組織ページ）"
    url: "https://github.com/typesafe-ai"
    accessedAt: "2026-10-01"
  - label: "GitHub: typesafe-ai/WorkflowEvals（評価コード）"
    url: "https://github.com/typesafe-ai/WorkflowEvals"
    accessedAt: "2026-10-01"
  - label: "GitHub: typesafe-ai/system-one-adapter-python（LLMを同じAPIの形で呼ぶアダプター）"
    url: "https://github.com/typesafe-ai/system-one-adapter-python"
    accessedAt: "2026-10-01"
  - label: "TypeSafe AI公式: Privacy Policy（2025-11-19更新）"
    url: "https://typesafe.ai/legal/privacy-policy"
    accessedAt: "2026-10-01"
  - label: "TypeSafe AI公式: Terms of Use（2026-09-19更新・所在地・準拠法）"
    url: "https://typesafe.ai/legal/terms"
    accessedAt: "2026-10-01"
  - label: "TypeSafe AI公式: Master Customer Agreement（2026-09-23更新）"
    url: "https://typesafe.ai/legal/mca"
    accessedAt: "2026-10-01"
  - label: "TypeSafe AI公式: Data Processing Addendum（2026-04-24更新）"
    url: "https://typesafe.ai/legal/data-processing"
    accessedAt: "2026-10-01"
  - label: "TypeSafe AI公式: 採用ページ（Ashby）"
    url: "https://jobs.ashbyhq.com/typesafe-ai"
    accessedAt: "2026-10-01"
  - label: "arXiv: Training language models to follow instructions with human feedback（InstructGPT論文・2022-03-04）"
    url: "https://arxiv.org/abs/2203.02155"
    accessedAt: "2026-10-01"
  - label: "TechCrunch: A new kind of AI model from a ChatGPT inventor is thrilling developers（2026-09-18）"
    url: "https://techcrunch.com/2026/09/18/a-new-kind-of-ai-model-from-a-chatgpt-inventor-is-thrilling-developers/"
    accessedAt: "2026-10-01"
  - label: "Hacker News: Introducing System One Models and Jev（2026-09-15の投稿）"
    url: "https://news.ycombinator.com/item?id=49717558"
    accessedAt: "2026-10-01"
  - label: "Claude Platform公式ドキュメント: Pricing（Claude Fable 5.1の入力単価）"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    accessedAt: "2026-10-01"
  - label: "Tech Times: TypeSafe AI raises $870M（2026-10-13）"
    url: "https://www.techtimes.com/articles/328875/20261013/typesafe-ai-raises-870m-jev-decision-model-that-never-generates-text.htm"
    accessedAt: "2026-12-21"
  - label: "TypeSafe AI公式ドキュメント: Box（画像の中の位置を返す質問。本番向けではない旨の注記）"
    url: "https://docs.typesafe.ai/primitives/box"
    accessedAt: "2026-12-22"
  - label: "VKTR: Jev 1.16とLTSafe（2026-12-17）"
    url: "https://www.vktr.com/ai-platforms/typesafe-ai-debuts-jev-116-its-first-long-term-support-model/"
    accessedAt: "2026-12-22"
  - label: "ギズモード・ジャパン: Jev 1.14の画像対応とBox、公式の社内評価（2026-10-16）"
    url: "https://www.gizmodo.jp/article/2610-jev-1-14-release/"
    accessedAt: "2026-12-22"
  - label: "Crypto Briefing: Jevの順番待ちの廃止（2026-09-20）"
    url: "https://cryptobriefing.com/typesafe-jev-ai-public-access/"
    accessedAt: "2026-12-22"
  - label: "Vals AI: Independent evaluation of Jev（2026-10-06・Jev 1.13.0の独立した評価）"
    url: "https://www.vals.ai/research/independent-evaluation-of-jev"
    accessedAt: "2026-12-22"
  - label: "AWS Builder Center: Jev after eight days of independent tests（2026-09-24・AWSコミュニティの個人によるまとめ）"
    url: "https://builder.aws.com/content/3JmH7ON9tBtYKBo0r4TIQbEgzQr/jev-after-eight-days-of-independent-tests-level-with-mid-price-llms-behind-the-frontier"
    accessedAt: "2026-12-22"
  - label: "a16z: Investing in TypeSafe AI（2026-10-09）"
    url: "https://a16z.com/announcement/investing-in-typesafe-ai/"
    accessedAt: "2026-12-22"
  - label: "Implicator.ai: 8億7,000万ドルの調達と競合の登場（OpenAI・AWS・Cloudflare）"
    url: "https://www.implicator.ai/typesafe-ai-raises-870-million-for-jev-as-openai-amazon-and-cloudflare-ship-rivals/"
    accessedAt: "2026-12-22"
  - label: "OpenAI公式ドキュメント: Decisions API（質問の種類・対応モデル・料金）"
    url: "https://developers.openai.com/api/docs/guides/decisions"
    accessedAt: "2026-12-22"
  - label: "Unite.AI: OpenAIのDecisions APIが一般提供に（2026-10-22）"
    url: "https://unite.ai/openai-makes-decisions-api-generally-available-with-gpt-6-luna"
    accessedAt: "2026-12-22"
aiTraining:
  plans:
    - name: "すべて"
      use: none
  note: "利用者の入力でモデルを学習・微調整しないと書いている。技術ログや統計などは、契約でサービスの改善に使える。"
  sourceUrls:
    - "https://typesafe.ai/legal/privacy-policy"
    - "https://docs.typesafe.ai/models"
upcoming:
  - date: "2026-12-31"
    kind: "price"
    title: "Jev 1.16の導入価格（半額）が終わる"
    summary: "長期サポート版のJev 1.16は、12月31日まで100万トークン0.021ドルで使える。そのあとは、ほかの版と同じ0.042ドルになる。"
    sourceUrls:
      - "https://docs.typesafe.ai/models"
---

チャットAIは、人に読ませる文章を返す。プログラムがその答えを使うには、文章を読み解いて、形が合っているかを確かめる必要がある。TypeSafe AIは、この手間を「モデルの側で無くす」ことに賭けた会社だ。同社のモデルは文章を1文字も書かない。返すのは、あらかじめ決めた選択肢のどれか、点数、はい/いいえの確率だけである。

## サービス解説

TypeSafe AIは、自社を「ソフトウェアの中で判断を下すための、機械向けの知能基盤を作るAIラボ」と説明する。最初の公開モデルが「Jev」（ジェブ）で、同社はこの種のモデルを「System One Model」と呼ぶ。

使い方は単純だ。判断の材料になるテキストやJSONを「state」として渡し、そこに「質問」を付ける。基本の質問は3種類しかない。

- **Choice**。決めた選択肢から1つを選ぶ。選んだ答えと、選択肢ごとの確率、確信度が返る。
- **Score**。決めた段階に沿って点数を付ける。点数と、段階ごとの確率、確信度が返る。
- **Noul**。はい/いいえの問いに、「はい」である確率（0〜1）を返す。

10月に出たJev 1.14では、画像の中で対象がどこにあるかを四角形で返す4つ目の質問「Box」が加わった。ただし画像とBoxは実験的な機能で、公式ドキュメントは「本番で使える水準にはまだ達していない」とし、専用のヘッダーを付けた要求だけで使えるようにしている（2026年10月28日時点のページ）。

返ってくるのはこの値だけなので、受け取ったプログラムは `if` や並べ替えにそのまま使える。公式ドキュメントは、返品の依頼を例に挙げる。顧客の文面・取引履歴・返金規定をstateに入れ、「返金を求めているか」「二重請求の証拠があるか」「規定は返金を認めるか」を別々の質問として同時に尋ね、答えをコード側の決まりと組み合わせて、処理するか人に回すかを決める。

「System 1」は、心理学者ダニエル・カーネマンが著書『ファスト&スロー』で広めた言葉で、速く直感的な思考を指す。じっくり考える「System 2」と対になる。同社の説明に沿えば、汎用のLLMが文章を1トークンずつ順に書きながら考えるのに対し、Jevは「よく知っている人が、材料を見て数秒で下せる判断」だけを引き受ける。複数の要素を比べる込み入った判断は、小さな質問に分けて、足し合わせ方はコードに書く、というのが同社の勧める作り方だ。

:::fact
公式ブログ（2026年9月15日）は、創業者のディオゴ・アルメイダの名前で、2年間の非公開期間を経てJevを早期アクセスで公開したと発表した。Crypto Briefingによれば、同社は5日後の9月20日に順番待ちを無くし、誰でも登録できるようにした。新しいアカウントには5ドル分のクレジットが付く。公式のTeamページによれば、創業者はCEOのアルメイダ、COOのサーシャ・シェン、CTOのエリック・ガフニの3人。同ページはアルメイダを「RLHFとInstructGPTの共同発明者」で、以前はGoogle Brainに在籍したと紹介している。InstructGPTの論文（arXiv・2022年3月）の著者20人の中に、Diogo Almeidaの名前がある。利用規約によれば運営会社はTypeSafe AI, Inc.で、所在地はサンフランシスコのCalifornia St 255番地。Teamページは、チームが週5日、サンフランシスコのオフィスに出社して働くと書く。GitHubの組織ページは2024年5月28日に作られている。
:::

:::fact
公開から1か月のあいだに、伏せられていた資金の情報が明らかになった。Tech Times（2026年10月13日）によれば、TypeSafe AIは10月9日に、Andreessen Horowitz（a16z）が主導しSequoia Capitalも加わるシリーズAで8億7,000万ドルを評価額75億ドルで調達したと発表した。9月の公開時には、4,000万ドルのシードを評価額2億ドルで調達していたという。a16zも同じ日に、出資を伝える記事を出している。Tech Timesは、公開から1週間ほどで1日約1兆トークンを処理した、Fortune 500の約3分の1が採用したといった会社の主張を紹介しつつ、いずれも独立に検証されていないと注記している（a16zの記事は、Fortune 500の25%が組み込んだと書いている）。従業員数、監査された売上、顧客の社名、Jevのパラメータ数や構造は、いまも公開されていない。
:::

:::pull
Jevは文章を書かない。返すのは、選択肢のどれか、点数、はい/いいえの確率だけだ。
:::

::scorecard

採点について。当サイトはコンソールとAPIを実際には使っておらず、速さ・精度・料金の体感は確かめていない。このため、点数は公式ドキュメント・規約・公開コード・第三者の評価から読み取れる範囲で付けた。サービス設計（3.5）は、質問の型の絞り込みと、できないことの明記を評価し、画像対応がまだ実験段階で、英語以外の精度が落ちる点を差し引いた。UX（4.0）は、順番待ちなしで登録でき、ドキュメントが充実している点を見て、初回の3.5から上げた。技術（3.5）は、公開された評価コードと独立した評価で主張の一部が裏づけられた一方、構造が非公開で、苦手な領域では比べた中で最下位だったことの両方を見た。ビジネス（3.0）は、資金が明らかになったので初回の2.5から上げたが、同じ形のAPIをOpenAIが出したことと、価格の持続性が確かめられないことを差し引いた。

## UX分析

Jevの「利用者」は開発者と、開発者の書いたコードだ。体験の設計も、画面よりAPIの形とドキュメントに表れている。

- **質問の型が少ない**。Choice・Score・Noulのどれかに当てはめる（画像の位置だけはBox）、という制約そのものが設計になっている。1回の要求に3種類を混ぜて入れられ、公式ドキュメントによれば各質問は同じstateに対して並列に、互いに独立して評価される。
- **確信度で「機械に任せるか、人に回すか」を分ける**。ChoiceとScoreの答えには確信度が付く。公式ドキュメントは、確信度が高ければ自動で処理し、低ければ人や推論型のモデルに回す、という作り方を「Confidence-gated routing」として説明している。
- **できないことを先に書く**。コーディングエージェント向けのページは、JevはClaude CodeやCursorの裏にあるLLMの置き換えではない、と冒頭で断っている。文章を書かず、コードも書かず、会話もしないからだ。
- **苦手を並べたページがある**。「Model jaggedness」は、文字どおりに読みすぎる、数を確実には数えられない、日付の前後の比較が当てにならない、何段も推論が要る問いに弱い、関係のない情報が多いと精度が落ちる、誘導する文面に動かされうる、など9項目を挙げ、それぞれに回避策を書いている。
- **AIエージェントが読みやすい入口**。docs.typesafe.aiは `llms.txt` を置き、各ページを `.md` で返す。Claude CodeやCodex向けの「agent skill」も公開しており、GitHubのスター数は2,513だった（2026年10月1日時点）。

:::fact
公式ドキュメントのModelsページ（2026年12月22日確認）には、3つのモデルが並ぶ。安定版の最新は `jev-1.14.0` で、12月16日に出た `jev-1.16.0` はプレビュー扱いだ。1.16は「LTSafe」と呼ぶ長期サポートの対象で、24か月（少なくとも2028年12月16日まで）使えることと、廃止を12か月以上前に知らせることを約束する初のモデルになる。価格は10億トークン42ドルで他と同じだが、2026年12月31日までは導入価格として半額（100万トークン0.021ドル）になる。

入力はテキストと画像（PNG・JPEG）で、音声と動画には対応しない。文脈長は1リクエスト64kトークン、1つの質問あたり32kまでが標準で、ヘッダーを付ければ262kまで広げられる。言語は英語が主な学習言語で精度が最も高く、日本語を含むCJKの文字も扱えるが同等ではないため、英語以外で使う前に自分のデータで試すよう勧めている（2026年10月1日時点の記載）。レート制限は、10月1日には毎秒10万トークン・毎秒40リクエストと書かれていたが、いまは組織ごとに決まり、コンソールで確かめる形になっている。
:::

:::fact
当サイトはJevを試していない。当サイトの観測（2026年10月1日）では、鍵を付けずに `api.typesafe.ai/v1/models` を呼ぶと、認証エラーを示すJSONが返った。TechCrunchは、公開直後に需要が大きすぎて、APIが一時的に利用者へ応答できなくなったと報じている。
:::

訂正（2026年12月22日）。この記事は公開時から、Jevは順番待ちから招待される、と書いていた。実際には、公開より前の9月20日に順番待ちが無くなっていた。公式ブログの9月15日の記述をそのまま使ったための誤りで、本文と採点を直した。

## 技術構成

::techstack

:::fact
公式ブログは、Jevのために「新しいモデル構造」「並列のサンプラー」「RLCDという学習手法」を作ったと書く。同社の説明では、LLMが1トークンずつ順に出力するのに対し、Jevはすべての答えの確率を1回の処理で並列に出す。出力の形はあらかじめ決まっているので、型の合わない答えは返らない。公式ドキュメントのAI primerは、RLCDを「文章を生成せず、判断と確率を返す」「確率が高いほど正解である見込みが高くなるよう学習する」手法と説明する。ただし、構造の詳細、パラメータ数、学習の手順、論文は公開されていない。TechCrunchはJevを「transformerベースだがLLMではないモデル」と書き、アルメイダは構造について口が堅く、外部には「公開されているLLMの重みを土台にしているのでは」という見方があると伝えている。同記事でアルメイダは、学習データはすべて合成データだと述べている。
:::

:::fact
同社の「ハルシネーションはゼロ」という表現は、意味を絞って読む必要がある。公式ブログは、この数字は実測ではなく、出力が決めた形に必ず一致することから0%と書いている、と自分で注記している。一方、公式ドキュメントは「校正は予測のまとまりについて測るもので、個々の答えが正しいことは保証しない」と書く。つまり、形の外れた答えは返らないが、選択肢の中で間違ったものを選ぶことはありうる。
:::

:::fact
GitHubの `typesafe-ai` 組織には、公式のPython・TypeScript SDK（MIT）、評価コードのWorkflowEvals（Apache-2.0）、LLMをJevと同じ形のAPIで呼ぶためのアダプター、n8n用のノードなどが公開されている。同じ組織には、LLMの推論エンジン `vllm` と、拡散型の言語モデルの実装 `LLaDA` のフォークもある。
:::

:::guess
Jevの中身について、公開情報から言えることは少ない。入力の単価がClaude Fable 5.1の定価と比べて2桁安く、出力を無料にできている点、文脈長が64kトークンである点、質問を何個足しても応答時間がほとんど変わらないと説明されている点からは、stateを1回だけ読み込み、質問ごとの答えを短い計算で同時に取り出す構造だと推測される。Hacker Newsでは、分類や回帰向けに学習し直したエンコーダー型のtransformerではないか、という見方も出ていた。組織にvllmとLLaDAのフォークがあることは、同社が既存の推論基盤や、順番に生成しない方式の言語モデルを調べていたことを示すとみられるが、Jevがそれらを使っているかどうかは分からない。
:::

:::guess
観測できる範囲の周辺技術は、人数の少ない会社らしい組み合わせに見える。公式サイトはFramer、ドキュメントはMintlify、採用はAshby、Trust CenterはVantaと、モデル以外は外部のサービスで組み、手を掛ける場所をモデルと推論基盤に絞っているとみられる。公式ブログは、公開している評価を「西海岸のノートPCから」測っており、サービスも現在は西海岸に置いていると書いている。日本を含む遠い地域から呼ぶと、同社の言う70〜500ミリ秒に通信の往復が上乗せされると推測される。
:::

## ビジネスモデル

収益の柱は、APIの従量課金の1本だ。

:::fact
公式ドキュメントによれば、料金は入力10億トークンあたり42ドル（100万トークンあたり0.042ドル）で、出力は無料。レート制限の引き上げは「カスタムおよびエンタープライズのプラン」で提供し、営業への問い合わせを案内している。月額のプランや無料枠の一覧は、公式サイトにもドキュメントにも見当たらなかった。Master Customer Agreement（2026年9月23日更新）によれば、支払いは前払いのクレジット方式で、入力を送るたびにクレジットが減る。購入したクレジットは、別の定めがなければ購入から12か月で失効し、払い戻しはできない。残高が尽きたときの自動補充は利用者が選んで有効にする。同社が任意で配る無料の「プロモーションクレジット」の条項もあるが、配る義務はないと書かれている。
:::

:::fact
トップページの数字は、どれも同社自身の主張で、比べる相手が決まっている。「238倍」は、入力単価をClaude Fable 5.1と比べたものだ。Anthropicの公式の料金表では、Fable 5.1の入力は100万トークンあたり10ドルで、0.042ドルで割ると約238になる。出力の単価（同50ドル）は、Jevの出力が無料なので比べていない。「193.6倍速い、444.6倍安い」は、公式ブログによれば、同社が作った「ワークフロー評価」の結果だ。4つの業務（請求書の処理、顧客対応、エージェントの記録の監視、セキュリティ警告の仕分け）をコードの流れとして書き、各モデルに同じ質問を投げ、GPT-6 AstraとClaude Fable 5.1の答えの平均を「正解」の基準にして比べる。評価コードと705件の事例は公開されている。
:::

:::fact
同社は、この数字に自分で但し書きを付けている。公式ブログによれば、193.6倍・444.6倍は「実際の利用で得られる改善の上のほう」になる見込みで、評価に使った業務は自社のモデル能力チームが作ったため偏りがありうる。比べる側のLLMは、同社のアダプター経由で確率付きの答えを出させており、確率なしで答えさせるより遅く高くなる傾向がある。公開した測定は西海岸のノートPCから行っている。価格については「補助されていないことは証明できない」と書き、長い時間をかけて示すしかないとしている。別のブログ記事は、同社が標準的なベンチマークの表をモデルの発表に載せない方針だと説明している。10月14日の1.14では、同社が社内の評価で他社のモデルと並べたグラフを公開したが、ギズモード・ジャパンによれば「自社モデルに有利な偏りがありうる」と自ら断っている。
:::

:::fact
第三者の評価も出てきた。AIの評価を手がけるVals AI（2026年10月6日）は、Jev 1.13.0を11のモデルと並べて2種類の課題で測った。大企業の年次報告書をもとに、文が裏づけられるかを判定する400問では、正答率0.975でGPT-6 Astraと並び、費用はその約498分の1、応答は0.10〜0.12秒だった。一方、法律文書のLegalBenchから選んだ396問では0.730で、12のうち最下位だった。確率の当てになり具合も、前者では最も良く、後者では最も悪い。AWSコミュニティの個人による公開8日後のまとめ（2026年9月24日）は、Jevの正確さを「中価格帯のLLMと同じくらいで、最前線のモデルには届かない」とし、独立した測定での速さの差は0.5〜12.1倍、費用の差は0.6〜478倍と、比べ方で大きく変わると整理している。
:::

:::fact
同じ形の製品は、公開から1か月のうちに大手からも出た。OpenAIは10月6日にDecisions APIのベータ版を出し、10月22日に一般提供へ移した。公式ドキュメントによれば、確率を返す `predicate`、選択肢から選ぶ `choice`、段階で点数を付ける `score` の3種類の質問に答え、テキスト・画像・JSONを受け取り、出力には課金しない。対応するモデルはgpt-6-lunaだけで、入力は100万トークンあたり0.10ドルだ。Implicator.aiによれば、AWSもStrands Decider 2BをApache 2.0で公開し、Cloudflareも自社のWorkers AIで同種のモデルを提供している。
:::

:::fact
データの扱いは規約に書かれている。プライバシーポリシーは、利用者の入力でAIモデルを学習・微調整しないこと、入力をサービス提供者以外の第三者に開示しないこと、サービスは米国でホストされることを明記する。Modelsページも、Jevは顧客の要求と応答で学習せず、同じ重みが全アカウントに使われると書く。データを保持しない設定（ZDR）は企業向けに提供し、営業への問い合わせを案内している。一方、Master Customer Agreementは、技術ログや統計などの「Telemetry」を、サービス改善を含めて制限なく処理できると定めている。同契約の責任の上限は、過去12か月の支払額か50ドルの大きいほうで、サービスは「現状のまま」提供される。Jevの出力を使ってモデルを蒸留することや、出力を真似るモデルを学習することは禁じられている。
:::

:::guess
出力を無料にし、入力を10億トークン単位で値付けするやり方は、「1回あたりの判断を、気にせず大量に呼べる値段にする」ことを狙っていると推測される。モデルの名前は、石炭の利用効率が上がると消費がかえって増えると論じた経済学者ジェヴォンズに由来すると公式ブログは説明しており、安くすることで使い道そのものを増やす、という考えを名前に込めているとみられる。ただし、この値段で利益が出るのか、投資家の資金で支えているのかは、外からは分からない。同社自身がそれを証明できないと書いている。OpenAIのDecisions APIは標準の入力単価がJevの約2.4倍（当サイトの計算、0.10÷0.042）で、質問の型も近い。値段の差だけで選ばれ続けるのは難しくなりうるため、12月に長期サポートを約束したのは、安さとは別の「本番で長く使える」という理由を作る動きとも読める。
:::

:::guess
規約と採用の様子からは、今後の売り方も読み取れる。請求書払いと注文書を前提にした契約、企業向けのZDR、営業・財務・マーケティングの最初の担当者の募集は、従量課金の入口に加えて、企業との個別契約を伸ばす準備とみられる。Jevが引き受けるのは、仕分け・点数付け・確認といった、これまでLLMに「JSONで返して」と頼んでいた部分だ。LLMを置き換えるというより、LLMの手前や後ろに置く部品として広がるかどうかが、この事業の行方を決めると考えられる。
:::

TypeSafe AIが出したのは、何でもできるAIではなく、答えの形を数種類に絞ったAIだ。同社の数字は大きいが、独立した評価を並べると姿がはっきりしてくる。材料に照らして正誤を確かめるような仕事では、最前線のモデルと並ぶ答えを桁違いに安く速く返す。込み入った法律文書の読み取りでは、比べた中で最も弱い。資金は8億7,000万ドル集まり、順番待ちも無くなった。その代わりに、同じ形のAPIを、はるかに大きな会社が出している。「文章を書かない」という引き算が正しかったことは、競合が増えたことでむしろ裏づけられたとも読める。次に問われるのは、その引き算をどこまで自分の強みとして守れるかだと考えられる。
