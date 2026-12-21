---
service: "Perplexity"
title: "モデルの利ざやでは稼がない、検索インフラの従量課金で稼ぐ — Perplexityの収益設計と出版社訴訟"
description: "引用付きの回答を返すAI検索エンジンPerplexity。OpenAI・Anthropic・Google等のモデルを各モデルの公表料金のままルーティングし、収益は検索API・ツール呼び出しの従量課金に寄せる設計を取る。一方でBBC・New York Times・讀賣新聞・朝日新聞・日本経済新聞など複数の報道機関から著作権をめぐる訴えを受けている。公式情報からPerplexityの構造を解剖する。"
lead: "Perplexityは、回答に使うサードパーティのAIモデルを「各モデルの公表料金」で課金すると公式ドキュメントに明記している。モデル自体の利ざやでは稼がず、検索APIやツール呼び出しの従量課金で収益を立てる設計だ。だがその回答の元になっているのは報道機関のコンテンツで、BBC・New York Times・讀賣新聞・朝日新聞・日本経済新聞が相次いで著作権侵害を主張している。答えを売るが、答えの元は作らない会社の構造を解剖する。"
category: ai-tool
tags: [ai-search, answer-engine, llm-routing, api, publisher-licensing]
publishedAt: "2026-07-23"
updatedAt: "2026-12-21"
lastVerified: "2026-12-21"
serviceUrl: "https://www.perplexity.ai/"
vendor: "Perplexity AI, Inc."
origin: "US"
heroTheme: "perplexity"
scores: { product: 4.0, ux: 4.0, tech: 3.5, business: 3.0 }
techStack:
  - layer: "検索特化自社モデル"
    name: "Sonar (perplexity/sonar, served through the Agent API)"
    confidence: confirmed
    evidence: "Perplexity公式APIドキュメントのモデル一覧（2026年10月下旬の版、2026-12-21に確認）に、自社モデルとしてperplexity/sonarが他社モデルと並んで掲載されている。2026-09-28の確認時はSonar / Sonar Pro / Sonar Reasoning Pro / Sonar Deep Researchの4段階と、Sonar Chat CompletionsはAgent APIへ移りSonarのサポートは2026年9月27日までとする告知があったが、10月下旬の版ではモデル一覧がAgent APIに一本化され、告知も消えている"
    evidenceUrl: "https://docs.perplexity.ai/getting-started/models"
  - layer: "サードパーティモデルルーティング"
    name: "OpenAI / Anthropic / Google / xAI (multi-LLM routing)"
    confidence: confirmed
    evidence: "Perplexity公式APIドキュメントに、Agent APIがOpenAI・Anthropic・Google・xAI・Z.AI・Moonshot AI・NVIDIAのサードパーティモデルを、各モデルの公表料金による透明なトークン課金で提供すると明記（2026-12-21再確認）"
    evidenceUrl: "https://docs.perplexity.ai/getting-started/pricing"
  - layer: "ルーティング先モデル（Google製）"
    name: "Gemini (4 Argon / 3.8 Flash, etc.)"
    confidence: confirmed
    evidence: "Perplexity公式APIドキュメントのAgent APIモデル一覧（2026年10月下旬の版、2026-12-21に確認）に、google/gemini-4-argon・google/gemini-3.6-flash・3.7-flash・3.8-flashの4種が単価つきで掲載されている（2026-09-28の確認時はgemini-3.1-pro-previewを含む8種）"
    evidenceUrl: "https://docs.perplexity.ai/docs/agent-api/models"
  - layer: "クラウド基盤"
    name: "AWS (Amazon Bedrock / Amazon SageMaker)"
    confidence: confirmed
    evidence: "AWS公式の導入事例に、PerplexityをAWS上に構築し、自社モデルの学習と推論にAWSを選んだこと、Amazon Bedrock経由でClaudeを提供していること、学習にAmazon SageMaker HyperPodとAmazon EC2を使うことが記載されている"
    evidenceUrl: "https://aws.amazon.com/solutions/case-studies/perplexity-bedrock-case-study/"
  - layer: "クラウド基盤（追加契約）"
    name: "Microsoft Azure"
    confidence: likely
    evidence: "Wikipediaの集約情報（報道ベース）によれば、2026年1月にMicrosoftと3年間・7億5,000万ドルの契約を結び、AzureとFoundryを使うとされる。主たるクラウドは引き続きAWSとされる。公式発表は確認できていないためlikely扱い"
  - layer: "自社ブラウザ"
    name: "Comet (Chromium-based browser)"
    confidence: likely
    evidence: "Wikipediaの集約情報によれば、2025年7月にサブスクリプション限定で提供開始され、同年10月に無料開放されたChromiumベースのAI統合ブラウザとされる。Perplexity公式ページは今回アクセスできず未確認のためlikely扱い"
  - layer: "API課金モデル"
    name: "Search API ($5.00 per 1,000 requests, plus metered tool calls)"
    confidence: confirmed
    evidence: "Perplexity公式APIドキュメントに、Search APIは1,000リクエストあたり5.00ドル（Fast Searchは1.00ドル）のトークン非依存課金、ツール呼び出しはweb_searchが1回0.0025ドル、fetch_urlが1回0.0005ドル、people_searchとfinance_searchが1回0.005ドルと明記（2026-12-21再確認）。その後、image_search（1回0.0025ドル）とsandbox（1セッション0.03ドル）も加わっている"
    evidenceUrl: "https://docs.perplexity.ai/getting-started/pricing"
sources:
  - label: "Perplexity公式APIドキュメント: Models（Sonarモデルファミリーの構成）"
    url: "https://docs.perplexity.ai/getting-started/models"
    accessedAt: "2026-12-21"
  - label: "Perplexity公式APIドキュメント: Pricing（Agent API/Search API/ツール呼び出しの料金体系）"
    url: "https://docs.perplexity.ai/getting-started/pricing"
    accessedAt: "2026-12-21"
  - label: "Perplexity公式APIドキュメント: Agent API Models（ルーティング先モデルの一覧と単価）"
    url: "https://docs.perplexity.ai/docs/agent-api/models"
    accessedAt: "2026-12-21"
  - label: "AWS公式の導入事例: Perplexity（AWS上に構築・Amazon Bedrock経由でClaudeを提供）"
    url: "https://aws.amazon.com/solutions/case-studies/perplexity-bedrock-case-study/"
    accessedAt: "2026-09-28"
  - label: "Google公式: Gemini API料金表（Perplexity掲載単価との照合用）"
    url: "https://ai.google.dev/gemini-api/docs/pricing"
    accessedAt: "2026-09-28"
  - label: "TechCrunch: Perplexity raises at $35B valuation with participation from Nvidia（2026-12-14）"
    url: "https://techcrunch.com/2026/12/14/perplexity-raises-at-35-billion-valuation-with-participation-from-nvidia/"
    accessedAt: "2026-12-21"
  - label: "Wikipedia: Perplexity AI（創業史・資金調達推移・Cometブラウザ・Microsoftとのクラウド契約・出版社との著作権紛争の集約）"
    url: "https://en.wikipedia.org/wiki/Perplexity_AI"
    accessedAt: "2026-09-28"
  - label: "Anthropic公式ドキュメント: Pricing（Claudeの各モデルの100万トークンあたりの単価）"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    accessedAt: "2026-12-21"
---

## サービス解説

Perplexityは2022年8月、Aravind Srinivas氏ら4人が設立したAI検索エンジンだ。同年12月7日に検索サービスを公開した。従来の検索エンジンのようにリンク一覧を返すのではなく、出典を明示した要約回答をその場で生成する「answer engine（回答エンジン）」として位置づけられている。

:::fact
Wikipediaの集約情報によれば、資金調達は2023年4月のシリーズA（2,600万ドル）から始まり、2024年4月には評価額10億ドルを突破、2025年6月に140億ドル、同年9月に200億ドルへと急拡大し、2026年初頭には212.1億ドル（シリーズE-6）に達したとされる。TechCrunchによれば、2026年12月14日にはCEOのSrinivas氏がLinkedInで、Nvidiaの出資を含む新たな調達を評価額350億ドルで実施したと明かした（調達額は非公表）。同氏は売上の48%が企業向けだとしている。主要投資家にはJeff Bezos氏・Nvidia・Databricks等が名を連ねる。Perplexity公式APIドキュメントによれば、検索特化の自社モデル「Sonar」に加え、OpenAI・Anthropic・Google・xAI・Z.AI・Moonshot AI・NVIDIAのサードパーティモデルを、Agent API経由で各モデルの公表料金による透明なトークン課金で提供すると明記されている（2026年12月21日再確認。当サイトの初版では「マークアップなし」という表現で紹介していた）。
:::

:::pull
モデルの利用料には利ざやを乗せない。その代わり、検索インフラの従量課金で稼ぐ。Perplexityは「賢さ」ではなく「調べる速さ」を売っている。
:::

::scorecard

## UX分析

PerplexityのUXは、検索結果ではなく「出典付きの答え」を主役に置く設計だ。

- **回答と出典が同じ画面に同居**。質問に対する要約回答と、その根拠となった情報源のリンクが常に併記され、ユーザーは回答を鵜呑みにせず出典を確認できる。
- **モデル選択をユーザーに開放**。Perplexity Proでは、回答生成に使うモデル（自社Sonarか、GPT・Claude・Gemini等のサードパーティモデルか）をユーザー自身が選べる設計になっている。
- **ブラウザへの拡張で検索の外側まで統合**。2025年7月にリリースされたChromiumベースのCometブラウザは、ページ要約・画像解析・メール作成支援など、単一の検索窓を超えてブラウジング全体にAIを統合する狙いを持つ。
- **無料枠の間口は広いが、出典の質は情報源次第**。登録不要で使える無料枠を用意する一方、回答の質は元になる検索結果・報道機関のコンテンツの質にそのまま依存する構造であり、UXの土台を自社では作っていない。

## 技術構成

::techstack

:::fact
自社開発の検索特化モデル「Sonar」ファミリーは、2026年9月28日の確認時点では、軽量な事実検索向けのSonar、複雑なクエリに対応するSonar Pro、思考の連鎖（Chain of Thought）による推論特化のSonar Reasoning Pro、網羅的な調査を行うSonar Deep Researchの4段階で、公式ドキュメントにはSonar Chat CompletionsはAgent APIへ移り、Sonarのサポートは2026年9月27日までとする告知があった。2026年10月下旬の版（12月21日に確認）では、モデル一覧はAgent APIのものに一本化され、自社モデルとしてはperplexity/sonar（100万トークンあたり入力0.25ドル・出力2.50ドル）が他社モデルと並んで掲載されている。Agent APIでは、OpenAI・Anthropic・Google・xAI・Z.AI・Moonshot AI・NVIDIAのサードパーティモデルを各モデルの公表料金で使えると明記されている。当サイトが2026年9月28日に照合したところ、掲載されているGemini 3.1 ProとGemini 3.8 Flashの単価は、Google公式のGemini API料金表と同額だった。10月下旬の版では、Geminiは4 Argon（2026年11月30日までの導入価格）と3.6/3.7/3.8 Flashの4種に入れ替わっている。課金体系は、Search APIが1,000リクエストあたり5.00ドルのトークン非依存課金、ツール呼び出しはWeb検索（web_search）が1回0.0025ドル、URL取得（fetch_url）が1回0.0005ドル、人物検索と金融検索が1回0.005ドル、画像検索（image_search）が1回0.0025ドル、コード実行環境（sandbox）が1セッション0.03ドルとされる。計算基盤については、AWS公式の導入事例に、PerplexityをAWS上に構築し、Amazon Bedrock経由でClaudeを提供していると記載されている。Wikipediaの集約情報（報道ベース）によれば、2026年1月にはMicrosoftと3年間・7億5,000万ドルの契約を結んでAzureも使い、主たるクラウドは引き続きAWSとされる。
:::

:::fact
Agent APIのモデル一覧のページ（2026-12-21閲覧）は、料金はモデルごとに公表され「提供元の定価と異なる場合がある」と注記している。そこで同日に、一覧にあるAnthropicの4モデル（Claude Fable 5.2・Opus 5.5・Sonnet 5.5・Haiku 5.5）の単価をAnthropicの公式の料金ページと突き合わせると、入力・出力・キャッシュの読み取りと書き込みの100万トークンあたりの単価はすべて一致した（例: Opus 5.5は入力4ドル・出力20ドル）。照合したのはこの4モデルだけで、ほかの提供元のモデルは確かめていない。
:::

:::guess
サードパーティモデルの利用料に利ざやを乗せず、検索インフラ側の従量課金（Search API・ツール呼び出し）で収益化する設計は、モデル性能そのものでの差別化競争から距離を置き、「情報を集めて整形するインフラ」としての立ち位置を明確にする狙いがあると考えられる。自社Sonarモデルを持ちつつサードパーティモデルへのルーティングも維持しているのは、Cursorがまず外部モデルのファインチューニングで立ち上げ（2024年時点）、後から自社モデルを加えながら他社モデルの提供も続けているのと似た、段階的な内製化戦略の一形態とみられる。ただし、答えの生成に使う情報の大部分は報道機関等の第三者コンテンツに依存しており、この依存構造こそが後述の著作権紛争の火種になっていると推測される。
:::

## ビジネスモデル

Perplexityの収益は、個人向けサブスクリプション（Perplexity Pro）と、開発者向けAPI従量課金の二本柱だ。

:::fact
Wikipediaの集約情報によれば、Perplexityは2024年7月、広告収益を報道機関等のパートナーと分配する取り組みを発表した。これは、著作権をめぐる懸念への対応として位置づけられている。同資料によれば、2024年6月にForbesが出典表示の不十分さを批判し、同年10月にNew York Timesが無断利用に対する停止要求を送付、2025年6月から8月にかけてBBC・讀賣新聞・朝日新聞・日本経済新聞が相次いで著作権侵害を主張したとされる。同年8月には、Cloudflareの調査により、robots.txtの指示を回避する未申告のクローラーが指摘されたと報告されている。
:::

:::guess
モデルの利ざやを取らない代わりに検索インフラの従量課金で稼ぐ設計は、報道機関のコンテンツという「原材料」を無償で使い続けられることを前提にした収益構造だとみられる。2024年7月の収益分配プログラムは、この前提が崩れつつあることへの対応と考えられるが、複数の報道機関から著作権侵害の主張が続いている以上、収益分配の範囲や条件次第では、Perplexityの原価構造そのものが見直しを迫られる可能性があると推測される。評価額が2024年の10億ドルから2026年12月の350億ドルへと急拡大している裏で、この著作権紛争がどう決着するかは、Perplexityの持続可能性を左右する未解決の変数として残っている。
:::

モデルの利ざやでは稼がず、検索インフラの従量課金で稼ぐ。答えを売るが、答えの元になるコンテンツは自社では作らない。Perplexityの解剖から見えるのは、情報の「集め方・整形の仕方」に賭けた設計と、その裏側で報道機関との関係という未解決の摩擦を抱えたまま急成長している構図だ。
