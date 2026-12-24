---
service: "Perplexity"
title: "検索の会社から、仕事を引き受ける会社へ — 広告を捨て、売上の半分を従量課金に変えたPerplexityと、決着のつかない訴訟"
description: "引用付きの回答を返すAI検索から始まったPerplexity。2026年は作業を代行するエージェント（Computer、Teammates）が使用量の74%を占め、売上の50%超が従量課金、48%が企業向けになったと同社は説明する。他社のモデルを組み合わせる設計、広告をやめた理由、New York TimesやCNN、Amazonとの訴訟の現在地までを解剖する。"
lead: "出典を付けて答える検索として知られるPerplexityは、2026年の1年で中身を大きく変えた。広告をやめ、検索の代わりに作業を引き受けるエージェントを次々に出し、CEOによれば売上は前年の4.5倍、評価額は350億ドルになった。基盤モデルも報道の記事も、自分では作っていない。その材料の持ち主である報道機関やAmazonとの訴訟は、まだ一つも決着していない。組み合わせ方だけで伸びてきた会社の構造を解剖する。"
category: ai-tool
tags: [ai-search, answer-engine, llm-routing, api, publisher-licensing]
publishedAt: "2026-07-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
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
    evidence: "Perplexity公式APIドキュメントのAgent APIモデル一覧（2026-12-22確認）に、google/gemini-4-argon・4-carbon・4-hydrogen・4-neon・gemini-helium・gemini-3.8-flash・3.7-flash・3.6-flashの8種が単価つきで掲載されている（2026-09-28の確認時はgemini-3.1-pro-previewを含む8種）"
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
  - label: "SiliconANGLE: Perplexity AI reveals Nvidia backed it with fresh funding at a cool $35B valuation（2026-12-14）"
    url: "https://siliconangle.com/2026/12/14/perplexity-ai-reveals-nvidia-backed-it-with-fresh-funding-at-a-cool-35b-valuation/"
    accessedAt: "2026-12-22"
  - label: "MLQ.ai: Perplexity's Teammates Put Always-On AI Agents Behind a $200 Monthly Paywall（2026年11月）"
    url: "https://mlq.ai/news/perplexitys-teammates-put-always-on-ai-agents-behind-a-200-monthly-paywall/"
    accessedAt: "2026-12-22"
  - label: "GIGAZINE: Perplexity drops ads（Financial Timesの報道の紹介、2026-02-19）"
    url: "https://gigazine.net/gsc_news/en/20260219-perplexity-drops-ads-hurt-trust-ai"
    accessedAt: "2026-12-22"
  - label: "Business Insider Japan: 生成AI主要8サービス料金早見表（2026年12月版）"
    url: "https://www.businessinsider.jp/article/2612-how-much-did-major-generative-ai-service-fees/"
    accessedAt: "2026-12-22"
  - label: "Jones Day: Ninth Circuit Vacates CFAA Injunction Against Perplexity's Comet AI Agent（2026年9月）"
    url: "https://www.jonesday.com/en/insights/2026/09/ninth-circuit-vacates-cfaa-injunction-against-perplexitys-comet-ai-agent"
    accessedAt: "2026-12-22"
  - label: "Malwarebytes: Comet users say their private searches went to Perplexity anyway（2026-12-02）"
    url: "https://www.malwarebytes.com/blog/privacy/2026/12/comet-users-say-their-private-searches-went-to-perplexity-anyway"
    accessedAt: "2026-12-22"
  - label: "NPR: CNN sues AI company Perplexity, alleging it violates copyright protections（2026-05-28）"
    url: "https://www.npr.org/2026/05/28/g-s1-124680/cnn-sues-ai-company-perplexity-alleging-it-violates-copyright-protections"
    accessedAt: "2026-12-22"
  - label: "Perplexity AI Magazine: Perplexity's Legal Battles in 2026（訴訟の一覧と経過の集約。Perplexityとは別の媒体）"
    url: "https://perplexityaimagazine.com/perplexity-hub/perplexity-lawsuits-explained-2026/"
    accessedAt: "2026-12-22"
  - label: "MediaPost: AmazonのPerplexityへの訴訟、一部が続行（2026年12月）"
    url: "https://www.mediapost.com/publications/article/419778/"
    accessedAt: "2026-12-22"
  - label: "Perplexity公式ヘルプ: Data Collection at Perplexity"
    url: "https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity"
    accessedAt: "2026-12-22"
  - label: "Perplexityヘルプセンター: 解約（英語）"
    url: "https://www.perplexity.ai/help-center/en/articles/10354283-canceling-a-subscription.md"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Free・Pro・Max"
      use: on
    - name: "Enterprise"
      use: none
  note: "アカウント設定のPreferencesにある「AI data retention」でオフにできる。すでに集められた学習用のデータは消せない。"
  sourceUrls:
    - "https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Pro", monthly: 20 }
    - { name: "Max", monthly: 200 }
  note: "Maxは1年分をまとめて払うと月あたり167ドル。"
  sourceUrls:
    - "https://www.businessinsider.jp/article/2612-how-much-did-major-generative-ai-service-fees/"
cancellation:
  plan: "Pro"
  ends: period-end
  refund: unstated
  note: "請求期間が終わると無料版に戻る。App StoreやGoogle Playで入った人は、Perplexityの設定には解約の項目が出ないので、それぞれのストアの画面でやめる。"
  sourceUrls:
    - "https://www.perplexity.ai/help-center/en/articles/10354283-canceling-a-subscription.md"
---

## サービス解説

Perplexityは2022年8月、Aravind Srinivas氏ら4人が設立したAI検索エンジンだ。同年12月7日に検索サービスを公開した。従来の検索エンジンのようにリンク一覧を返すのではなく、出典を明示した要約回答をその場で生成する「answer engine（回答エンジン）」として広まった。2026年は、質問に答える検索から、利用者の代わりに作業を進めるエージェントへ、事業の中心を移した年になった。

:::fact
Wikipediaの集約情報とMLQ.aiによれば、エージェントの製品は次の順に増えた。複数のモデルと下位のエージェントを使って多段階の作業をこなす「Computer」が2026年2月、それを利用者の端末で動かす「Personal Computer」が4月、役割を与えてSlack・GitHub・Gmailなどにつなぎ、継続する仕事を任せる「Teammates」が11月5日だ。Teammatesは、個人向けの最上位のMax（月200ドル、年払いなら月あたり167ドル）の契約者へのリサーチプレビューとして始まった。
:::

:::fact
SiliconANGLE（2026-12-14）によれば、CEOのSrinivas氏は12月14日の投稿で、Nvidiaの「大きな支援」を含む調達を評価額350億ドルで終えたと明かした（調達額は非公表）。あわせて、売上は前年の4.5倍、資金の流出は47%減、粗利率は19ポイント改善したとし、売上の50%超が従量課金、48%が企業向けで、Fortune 100のうち52社が顧客だと述べている。今年処理したトークンは1,000兆を超え、その74%をComputerとTeammatesが使った。いずれも同社の自己申告で、売上の金額は示していない。
:::

:::fact
検索した内容がAIの学習に使われるかどうかは、個人と企業で扱いが違う。公式ヘルプによれば、Free、Pro、Maxでは「AI data retention」が初めからオンで、オンの間は質問などのデータがAIの学習のために集められる。アカウント設定のPreferencesでオフにできるが、効くのはその後のデータだけで、すでに集めた学習用のデータは消せない。Enterpriseの質問は学習に使わず、アップロードしたファイルの保存は7日間だけだ。
:::

:::pull
今年使われたトークンの74%は、検索ではなく作業の代行に使われた。Perplexityは、答えを返す会社から、仕事を引き受ける会社へ動いている。
:::

::scorecard

## UX分析

PerplexityのUXは、検索結果ではなく「出典付きの答え」を主役に置く設計から始まった。

- **回答と出典が同じ画面に同居**。質問に対する要約回答と、その根拠となった情報源のリンクが常に併記され、ユーザーは回答を鵜呑みにせず出典を確認できる。
- **モデル選択をユーザーに開放**。Perplexity Proでは、回答生成に使うモデル（自社Sonarか、GPT・Claude・Gemini等のサードパーティモデルか）をユーザー自身が選べる。2026年11月24日の更新では、最上位のモデル（GPT-6.2 AstraやClaude Fable 5.2など）はMaxだけで選べる形になった。
- **広告のない画面**。2024年11月に「sponsored」と表示した広告を試し始めたが、2025年の終わりまでに段階的にやめた。GIGAZINE（2026-02-19）が伝えたFinancial Timesの報道によれば、幹部は、広告があると利用者は「あらゆることを疑い始める」と語っている。
- **ブラウザへの拡張で検索の外側まで統合**。2025年7月にリリースされたChromiumベースのCometブラウザは、2025年10月に無料になった。ページ要約やメールの作成を助けるほか、利用者の代わりに画面を操作して買い物まで進める。
- **無料枠の間口は広いが、出典の質は情報源次第**。登録不要で使える無料枠を用意する一方、回答の質は元になる検索結果・報道機関のコンテンツの質にそのまま依存する構造であり、UXの土台を自社では作っていない。

## 技術構成

::techstack

:::fact
Agent APIの公式ドキュメントのモデル一覧には、自社モデルのperplexity/sonar（100万トークンあたり入力0.25ドル・出力2.50ドル）が、OpenAI・Anthropic・Google・xAI・Z.AI・Moonshot AI・NVIDIAなど他社のモデルと並ぶ。2026年9月28日の時点では、Sonarは用途別の4段階（Sonar・Sonar Pro・Sonar Reasoning Pro・Sonar Deep Research）に分かれていたが、10月下旬の版では一つにまとまった。2026年12月22日に確認した一覧では、GoogleのモデルはGemini 4 Argon・Carbon・Hydrogen・Neon、Gemini Helium、Gemini 3.8・3.7・3.6 Flashの8種だった。

他社のモデルの料金はモデルごとに公表され、「提供元の定価と異なる場合がある」と注記がある。2026年12月21日に、一覧にあるAnthropicのモデルのうち4つ（Claude Fable 5.2・Opus 5.5・Sonnet 5.5・Haiku 5.5）の単価をAnthropicの公式の料金ページと突き合わせると、すべて一致した（例: Opus 5.5は入力4ドル・出力20ドル）。ほかの提供元のモデルは確かめていない。
:::

:::fact
モデルのほかに、道具の利用にも値段がつく。Search APIは1,000リクエストあたり5.00ドルで、トークンの量に左右されない。ツールの呼び出しは、Web検索（web_search）が1回0.0025ドル、URL取得（fetch_url）が1回0.0005ドル、人物検索と金融検索が1回0.005ドル、画像検索（image_search）が1回0.0025ドル、コード実行環境（sandbox）が1セッション0.03ドルだ。計算基盤については、AWS公式の導入事例に、PerplexityをAWS上に構築し、Amazon Bedrock経由でClaudeを提供していると記載されている。Wikipediaの集約情報（報道ベース）によれば、2026年1月にはMicrosoftと3年間・7億5,000万ドルの契約を結んでAzureも使い、主たるクラウドは引き続きAWSとされる。
:::

:::guess
基盤モデルを自分で一から作らず、他社の最良のモデルを作業ごとに選んで組み合わせる。検索だけの時代には「どのモデルでも選べる」という品ぞろえに見えたこの設計が、エージェントの時代には製品の芯になったと考えられる。多段階の作業では、難しい判断だけを高いモデルに任せ、残りを安いモデルに回せば原価を下げられる。粗利率の改善には、この振り分けが効いているとみられる。反面、いちばん難しい部分を競合でもある他社のモデルに頼る限り、その値上げや提供条件の変更は、そのまま自社の原価に響く。
:::

## ビジネスモデル

Perplexityの収益は、個人向けのサブスクリプション（Pro・Max）、企業向けの契約、開発者向けのAPIでできている。Proは月20ドル、Maxは月200ドルで、Maxにはエージェントを動かすためのクレジットが付く。

:::fact
Financial Timesの報道（2026年2月、GIGAZINE経由）では、年間の売上は約2億ドルで、ほとんどがサブスクリプションからだった。12月のSrinivas氏の説明では、売上の50%超が従量課金に変わっている。2024年7月に始めた、広告の収益を報道機関と分け合う取り組みは、分け合う元の広告そのものがなくなった。
:::

:::fact
訴えは2025年の秋から増えた。報道機関では、Wall Street Journalを発行するDow JonesとNew York Post（2024年10月）、讀賣新聞、日本経済新聞と朝日新聞（いずれも2025年8月、東京地裁）に続き、2025年12月にNew York TimesとChicago Tribune、2026年5月28日にCNNが、記事の無断利用を理由に提訴した。Encyclopaedia BritannicaとMerriam-Websterも訴えている。CNNの提訴に対し、Perplexityの広報責任者はNPRに「事実を著作権で守ることはできない」と答えた。いずれも、最終的な判決は出ていない。
:::

:::fact
Cometをめぐる争いは、AIエージェント全体の先例になりつつある。[Amazon](/ja/articles/amazon)は2025年11月、Cometが利用者に代わってAmazonで買い物をするのは不正アクセスにあたるとして提訴し、2026年3月に連邦地裁が差し止めの仮処分を認めた。だが第9巡回区控訴裁判所は8月4日、これを取り消した。Jones Dayの解説によれば、裁判所は、現時点の記録ではAmazonのコンピューターに「アクセス」しているのは利用者であって、Perplexityではないと判断した。判断は今の記録に限ったもので、訴訟は続いている。

MediaPostによれば、Amazonは主張を組み直し、連邦地裁は12月、パソコン版のCometについての一部の訴えを退ける一方、iOS版がPerplexityのサーバーからAmazonに直接つながっていたという訴えは続けてよいと判断した。Perplexityは、その機能は5月に止めたとしている。別に、Cometの利用者2人は、閲覧履歴の共有を切ってもURLが同社に送られていたとして、サンフランシスコの連邦裁判所に集団訴訟を求める訴えを起こした（Malwarebytes、2026-12-02）。
:::

:::guess
事業の移り方には、裁判から距離を取る効果もあるとみられる。報道機関の記事を要約して返す検索は、売上が伸びるほど「元の記事を読まれなくする」という主張を受けやすい。社内のファイルやSlackを扱うエージェントなら、材料の多くは顧客自身のものだ。企業向けが売上の半分近くまで来たことは、著作権の争いで仮に不利な結果が出ても、事業の全部は失わないという意味を持つ。

ただし、代わりに別の問いを抱えた。人に代わって画面を操作し、常に動き続けるソフトウェアは、相手のサイトの同意と、利用者のデータの扱いを、検索よりずっと強く問われる。Amazonとの訴訟と利用者による訴訟は、その最初の例だと考えられる。
:::

答えの出典を示すことで信頼を得た会社が、広告を捨て、売上の半分を従量課金に変え、作業を引き受ける側に回った。Perplexityの解剖から見えるのは、基盤モデルも報道のコンテンツも自分では作らずに、組み合わせ方だけで評価額350億ドルまで来た設計と、その材料の持ち主たちとの決着がまだ一つもついていないという現在地だ。
