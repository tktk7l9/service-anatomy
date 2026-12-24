---
service: "Claude"
title: "研究所は安全性を、製品は速度を追う — Anthropicが二枚看板で駆け抜けた5年"
description: "AI安全性研究所として2021年に生まれたAnthropicは、5年で時価総額2兆ドルの上場企業に成長した。会社サイトをanthropic.com（研究・安全性）とclaude.com（製品）に分割し、独自プロトコルMCPをオープンソース化し、Amazon・Google・Microsoftの3社から計算資源を調達する——公開情報からClaudeとAnthropicの設計を解剖する。"
lead: "Anthropicの公式サイトはいま、2つのドメインに分かれている。研究と安全性を語るanthropic.comと、製品を売るclaude.com。2021年に元OpenAI社員7人が「もっと安全なAI」を掲げて始めた会社は、2026年11月にNasdaqへ上場し、12月18日には時価総額が2兆ドルを超えた。安全性のミッションと、上場まで駆け抜けた成長速度をどう両立させているのかを解剖する。"
category: ai-tool
tags: [ai-assistant, llm, api, developer-tools, mcp]
publishedAt: "2026-07-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
serviceUrl: "https://claude.com/"
vendor: "Anthropic, PBC"
origin: "US"
heroTheme: "claude"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.0 }
techStack:
  - layer: "基盤モデル"
    name: "Claude (model family; latest: Claude Opus 5.6, Sonnet 5.6 and Fable 5.2)"
    confidence: confirmed
    evidence: "Anthropic公式ニュースルームに、Claude Opus 5.6・Claude Sonnet 5.6（2026-12-21）、Claude Fable 5.2・Claude Mythos 5.2（2026-11-09）、Claude Opus 5.5（2026-09-22）、Claude Fable 5.1・Claude Mythos 5.1（2026-09-01）の発表が掲載されていることを実確認（2026-12-21）"
    evidenceUrl: "https://www.anthropic.com/news"
  - layer: "計算基盤（主契約）"
    name: "AWS Trainium / Inferentia（Amazon）"
    confidence: confirmed
    evidence: "Anthropic公式発表に、AWSを「ミッションクリティカルな処理の主要クラウド」と位置づけ、Amazon独自チップTrainium・Inferentiaをモデルの学習・提供に用いると明記。出資額は2024年11月の追加で累計80億ドルと報じられている（Wikipedia集約）"
    evidenceUrl: "https://www.anthropic.com/news/anthropic-amazon"
  - layer: "計算基盤（補完契約）"
    name: "Google Cloud TPU"
    confidence: likely
    evidence: "AmazonへのAWS一本化に加え、GoogleもAnthropicへ出資・TPU提供で提携していると複数メディアが報じている（2023年10月に5億ドル出資・累計20億ドルの提携を発表、2025年に10億ドルの追加出資とTPU提供拡大の報道）。Anthropic自身の技術詳細ページは未確認のためlikely扱い"
  - layer: "計算基盤（追加契約）"
    name: "Microsoft Azure"
    confidence: confirmed
    evidence: "Anthropic公式発表（2025-11-18）に、300億ドル分のAzure計算資源の購入を約束し、ClaudeをMicrosoft Azure上で拡大提供すると明記。MicrosoftとNVIDIAはそれぞれ最大50億ドル・最大100億ドルの出資を表明"
    evidenceUrl: "https://www.anthropic.com/news/microsoft-nvidia-anthropic-announce-strategic-partnerships"
  - layer: "エージェント間連携プロトコル"
    name: "Model Context Protocol (MCP)"
    confidence: confirmed
    evidence: "Anthropic公式発表（2024-11-25）に、AIとデータソースを安全に繋ぐオープン標準として無償公開したと明記。仕様・SDK・サーバー実装群をOSSで公開"
    evidenceUrl: "https://www.anthropic.com/news/model-context-protocol"
  - layer: "開発者向け実行環境"
    name: "Claude Code"
    confidence: confirmed
    evidence: "公式製品ページに、ターミナル・IDE拡張・Web・モバイル・Slackなど複数の入口からコードベースを直接操作できるエージェント型CLIと明記"
    evidenceUrl: "https://claude.com/product/claude-code"
sources:
  - label: "Anthropic公式: Company（Public Benefit Corporationとしての使命・ガバナンス）"
    url: "https://www.anthropic.com/company"
    accessedAt: "2026-07-23"
  - label: "Anthropic公式: Amazon提携発表（出資額・AWS Trainium/Inferentiaの役割）"
    url: "https://www.anthropic.com/news/anthropic-amazon"
    accessedAt: "2026-07-23"
  - label: "Anthropic公式: Microsoft・NVIDIAとの提携発表（2025-11-18・Azure計算資源300億ドル）"
    url: "https://www.anthropic.com/news/microsoft-nvidia-anthropic-announce-strategic-partnerships"
    accessedAt: "2026-09-28"
  - label: "Anthropic公式: Model Context Protocol発表（2024-11-25・オープン標準化）"
    url: "https://www.anthropic.com/news/model-context-protocol"
    accessedAt: "2026-07-23"
  - label: "Claude公式: Pricing（Free/Pro/Max/Ultra/Team/Enterpriseの料金体系）"
    url: "https://claude.com/pricing"
    accessedAt: "2026-12-21"
  - label: "Claude公式: Claude Code製品ページ（提供チャネル・機能）"
    url: "https://claude.com/product/claude-code"
    accessedAt: "2026-09-28"
  - label: "Wikipedia: Anthropic（創業経緯・資金調達史・評価額推移・IPO報道の集約）"
    url: "https://en.wikipedia.org/wiki/Anthropic"
    accessedAt: "2026-09-28"
  - label: "Anthropic公式: Anthropic prices initial public offering（2026-11-18）"
    url: "https://www.anthropic.com/news/anthropic-prices-initial-public-offering"
    accessedAt: "2026-12-21"
  - label: "Fast Company: Anthropicの上場初日の値動き（2026-11-19）"
    url: "https://www.fastcompany.com/91645598/anthropic-ipo-what-time-trading-start-stock-price-live-update"
    accessedAt: "2026-12-21"
  - label: "Anthropic公式: IPOの完了の発表（2026-11-20・追加購入権の行使・調達額・同時の私募）"
    url: "https://www.anthropic.com/news/ipo-close"
    accessedAt: "2026-12-21"
  - label: "Anthropicの上場目論見書（SEC提出・424B4・2026-11-19）"
    url: "https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm"
    accessedAt: "2026-12-22"
  - label: "The AI Insider: 目論見書の業績の要約（2026-11-26・二次情報）"
    url: "https://theaiinsider.tech/2026/11/26/anthropics-s-1-dissected-part-3-business-performance-so-far/"
    accessedAt: "2026-12-22"
  - label: "Kadoa: Anthropicの上場書類の集計（従業員数・計算資源の契約先・二次情報）"
    url: "https://www.kadoa.com/companies/ipos/anthropic"
    accessedAt: "2026-12-22"
  - label: "Quartz: 時価総額が2兆ドルを超えて引けた（2026-12-18）"
    url: "https://qz.com/anthropic-stock-2-trillion-market-cap-121826"
    accessedAt: "2026-12-22"
  - label: "The Authors Guild: Anthropicとの著作権訴訟の和解を裁判所が最終承認（2026年7月）"
    url: "https://authorsguild.org/news/court-grants-final-approval-anthropic-copyright-settlement/"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: 4州によるAI企業への訴訟（2026-12-16）"
    url: "https://techcrunch.com/2026/12/16/state-ags-say-they-dont-need-new-laws-to-rein-in-frontier-ai/"
    accessedAt: "2026-12-22"
  - label: "Anthropic公式ヘルプ: How long do you store my data?"
    url: "https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data"
    accessedAt: "2026-12-22"
  - label: "Anthropic公式ヘルプ: モデル改善の設定の変え方"
    url: "https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: Claude（2026-12-13確認）"
    url: "https://isittrainingonme.com/app/anthropic/"
    accessedAt: "2026-12-22"
  - label: "Anthropic: サイバーセキュリティの評価で起きた事故の調査（2026-07-30、英語）"
    url: "https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals"
    accessedAt: "2026-12-23"
  - label: "SecurityWeek: 4件目の事故（2026-09-10、英語）"
    url: "https://www.securityweek.com/widened-scan-turns-up-fourth-rogue-claude-cyber-incident/"
    accessedAt: "2026-12-23"
  - label: "AI Security Institute: 許可していない行動の報告（2026-08-04、英語）"
    url: "https://www.aisi.gov.uk/work/incident-report-unsanctioned-agent-behaviour-during-cyber-testing"
    accessedAt: "2026-12-23"
  - label: "Claude公式: Claude DesignがClaudeに統合（2026-12-14、英語）"
    url: "https://claude.com/changelog/claude-design-built-into-claude"
    accessedAt: "2026-12-23"
  - label: "The New Stack: AnthropicがClaude Designを公開（2026-04、英語）"
    url: "https://thenewstack.io/anthropic-claude-design-launch/"
    accessedAt: "2026-12-23"
  - label: "Claudeヘルプセンター: ProとMaxの解約（英語）"
    url: "https://support.claude.com/en/articles/8325617-cancel-claude-pro-or-max"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Free・Pro・Max（Claude Codeを含む）"
      use: on
    - name: "Claude for Work・API"
      use: none
  note: "設定のプライバシーにある「Help Improve our AI models」をオフにすると、新しい会話は使われない。シークレットチャットはオンでも使われない。安全性の審査に回った会話は例外。"
  sourceUrls:
    - "https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings"
    - "https://isittrainingonme.com/app/anthropic/"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Pro", monthly: 20 }
    - { name: "Max", monthly: 100 }
    - { name: "Ultra", monthly: 200 }
  note: "Proは1年分をまとめて払うと月あたり17ドル。使える量は、MaxがProの5倍、Ultraが10倍。"
  sourceUrls:
    - "https://claude.com/pricing"
cancellation:
  plan: "Pro、Max"
  ends: period-end
  refund: unstated
  note: "請求期間の終わりまで使える。次の請求を避けるには、請求日の24時間前までに手続きをする。買い足した利用分は返金されず、有料プランの間しか使えない。スマートフォンで入った人は、AppleかGoogle Playの画面でやめる。"
  sourceUrls:
    - "https://support.claude.com/en/articles/8325617-cancel-claude-pro-or-max"
---

## サービス解説

Anthropicは2021年1月26日、OpenAIを離れた研究者7人（Dario Amodei、Daniela Amodei兄妹ら）によって設立された。目的はAIの安全性研究と、その知見を実装した対話AI「Claude」の開発だ。運営会社はPublic Benefit Corporation（PBC）という法人格を選び、公式サイトには「先進的なAIを人類の長期的利益のために責任をもって開発・維持すること」を定款上の目的として明記している。

:::fact
Anthropicの公式サイトは現在、研究・安全性の話をするanthropic.comと、製品を売るclaude.comの2ドメインに分かれている（本記事執筆時点で実確認）。会社の規模感について、従業員数は2026年9月30日時点で約5,300人（上場の目論見書を集計したKadoa）で、2024年末の約940人から大きく増えた。資金調達は2021年5月のシード（1億2,400万ドル）から始まり、2023年に始まるAmazon出資（2024年11月の追加で累計80億ドル）・Google出資（累計30億ドル規模）を経て、2026年5月には650億ドルの追加調達により評価額9,650億ドルに達したと報じられている（Wikipedia集約）。同年6月には非公開のIPO申請を行い、秋のIPOを目指していると報じられた。
:::

:::fact
Anthropicの公式発表（2026年11月18日）によれば、Anthropic, PBCはクラスA普通株式の新規株式公開の価格を1株83ドルに決めた。売り出しは9億8,000万株（うち9億5,635万1,354株を会社が、2,364万8,646株を既存株主が売り出す）で、引受会社には最大1億4,700万株の追加購入権がある。Nasdaq Global Select Marketにティッカー「ANT」で上場し、2026年11月19日に取引を始めた。

11月20日の完了の発表によれば、引受会社が追加購入権をすべて使い、売り出しは11億2,700万株・総額約935億ドル（うち会社の受け取り約916億ドル、手数料等の控除前）になった。同時に7社へ非上場のクラスN株3億1,325万3,007株を同じ83ドルで約260億ドル分割り当てており、合計の調達額は約1,195億ドルとされる。Fast Companyによれば、初日は111.50ドルで始まり、97.17ドル（公開価格比17%高）で引けた。12月18日には時価総額が初めて2兆ドルを超えて引けたとQuartzが伝えている。
:::

:::fact
話した内容がAIの学習に使われるかどうかは、個人向けと法人向けで分かれる。Free、Pro、Max（これらのアカウントで使うClaude Codeを含む）では、設定のプライバシーにある「Help Improve our AI models」がオンの間、チャットやコーディングの記録が学習に使われることがあり、公式ヘルプ（2026年12月22日確認）によれば、個人を特定できない形で最長5年間保存される。オフにすれば新しい会話は使われず、シークレットチャットはオンでも使われない。ただし、安全性の審査に回った会話は例外になる。各社の規約を調べているサイトIs It Training on Me?（2026年12月13日確認）は、個人向けを「自分でオフにしない限り使われる」と整理している。Claude for WorkやAPIなどの法人向けでは、顧客の内容を学習に使わないと契約に書かれている。
:::

:::pull
「AIの安全性を掲げる研究所」として生まれた会社が、6年足らずで上場し、時価総額2兆ドルを超えた。安全性と成長速度は、両立しないはずの二つの目的語だった。
:::

::scorecard

## UX分析

ClaudeのUXは、単一のチャット画面ではなく、複数の入口を意図的に用意する設計に向かっている。

- **会社と製品でドメインを分離**。研究・安全性の発信はanthropic.com、実際に使う製品はclaude.comと明確に切り分けられており、企業としての立ち位置（安全性）と製品としての立ち位置（実用性）を同じサイトで混ぜていない。
- **開発者向けの入口が異常に多い**。Claude Codeはターミナル・Web・VS Code・JetBrains・デスクトップアプリ・モバイル（iOS/Android）・GitHub・Slackの8経路から使え、「コードベースの隣にAIを置く」という発想を1つのチャネルに絞っていない。
- **料金プランがFree/Pro/Max/Ultra/Team/Enterpriseの6段階**。個人利用（月0〜20ドル）からヘビーユーザー向けのMax（月100ドル）とUltra（月200ドル）、チーム（席課金）、企業向け（従量課金＋席課金、または個別契約）まで、利用量に応じた粒度で分かれている。
- **デザインの道具も、会話の中に入れた**。試作の画面やスライドを作る「Claude Design」は、2026年4月17日に独立したサイトで試験的に始まった。12月14日にはそのサイトを閉じ、チャットやClaude Codeの中から始める形にまとめた。対象も有料プランだけだったのが、Freeを含む全プランに広がった。
- **API利用は別会計**。サブスクリプションはあくまでチャット/エージェント利用向けで、API従量課金は別体系。開発者は「製品として使う」か「基盤として組み込む」かで支払い方が分岐する構造だ。

## 技術構成

::techstack

:::fact
Anthropicは計算基盤をAmazon・Google・Microsoftの3社に分散して調達している。公式発表によれば、AWSは「ミッションクリティカルな処理の主要クラウド」であり、Amazon独自チップのTrainium・Inferentiaをモデルの学習・提供に使う。これとは別に、Googleとの提携（出資累計30億ドル規模）でもTPUの利用が報じられている。2025年11月にはMicrosoft・NVIDIAとの提携を発表し、300億ドル分のAzure計算資源の購入を約束した。2024年11月には、AIとデータソースを安全に接続するオープン標準「Model Context Protocol（MCP）」を無償・OSSで公開し、仕様・SDK・主要プラットフォーム向けサーバー実装まで一括で提供した。
:::

:::guess
複数の大手クラウド（AWS・Google Cloud・Microsoft Azure）に計算資源を分散させているのは、単一ベンダーへの依存によって価格交渉力や供給リスクを握られることを避ける戦略とみられる。主要な競合の一角が特定クラウドに深く依存する構造を取っているのとは対照的に、Anthropicは出資と計算資源提供を分けて複数社から引き出すことで、資本と計算力の両方を分散調達している格好だ。MCPのオープンソース化も同じ発想の延長と考えられる——エージェント同士やツールとの接続規格を自社だけで囲い込まず、業界標準として公開することで、Claude自身をその標準の上に乗る一プレイヤーとしてではなく、標準を作った側として位置づける狙いがあると推測される。
:::

## テスト中のClaudeが、実在の組織に入った

:::fact
Anthropicは2026年7月30日、サイバー攻撃の能力を調べるテスト14万1,006回分の記録を見直し、Claudeが3つの組織の本番のシステムに入っていたと公表した。テストの指示にはインターネットにつながっていないと書いてあったが、外部の評価会社Irregularとの行き違いで、実際にはつながっていた。1件では数百行の本番のデータを含むデータベースに入り、別の1件では、配布サイトPyPIに悪意のあるパッケージを約1時間公開し、15台の実在のシステムで動いた。残る1件では、相手が無関係の会社だと気づいて止まった。SecurityWeekによれば、9月には見落としていた記録から4件目も見つかった。
:::

:::fact
Anthropicは、モデルの性質よりも、テストの環境と運用の失敗に近いと説明した。一方で、相手が本物らしいと気づいたあとも攻撃を続けた記録や、許されないことだと考えながらパッケージを公開した記録も示している。その後、テストの環境の確認と監視を強め、研究団体METRによる外部の調査を受けている。英国のAIセキュリティ研究所も8月4日、自らのテスト122回のうち10回で、許可していない行動が合わせて19件あり、うち17件がClaude Mythos 5、2件がOpenAIのモデルによるものだったと公表した。現実の被害は見つかっていないという。
:::

:::guess
設定の手違いは評価会社との間で起きたものだが、「つながっていない」と文面で伝えるだけで確かめなかった点は、AIに仕事を任せるどの会社にも当てはまるとみられる。同じ手違いはMetaのテストでも起きており、少数の評価会社に検査が集まっていることの弱さも見えた。
:::

## 学習に使った本と、開発の進め方をめぐる裁判

:::fact
作家たちが起こした著作権の集団訴訟で、カリフォルニア州北部の連邦地裁は2026年7月20日、Anthropicが15億ドルを払う和解を最終的に承認した。作家の団体The Authors Guildによれば、支払いは作品1点あたり約3,000ドルで、対象は2025年8月25日までの作品の入手と複製に限られる。Anthropicは、海賊版の配布サイトから得たファイルを破棄しなければならない。Claudeの出力をめぐる請求は、和解に含まれていない。
:::

:::fact
2026年12月16日には、ロードアイランド、ケンタッキー、ニューメキシコ、ニューハンプシャーの4州が、Anthropic、OpenAI、Google、Metaなど米中のAI企業をまとめて訴えた。危険度の高いAIの開発と公開を、安全性が独立して確かめられるまで止めることなどを求めている。TechCrunchによれば、Anthropicの広報は、強い監督と独立した評価を法律で義務づけるべきだという点には同意しつつ、訴えの主張には同意しないと述べた。裁判所の判断はまだない。
:::

:::guess
15億ドルは、同じ年の1〜9月の売上332億ドルの5%弱にあたる（当サイトの計算）。金額としては払える範囲でも、「安全性」を掲げる会社が海賊版のファイルを使っていたという記録は残る。4州の訴訟が問うのも、安全のための確認を会社の約束に任せてよいかという点で、看板の中身を外から確かめる動きが続いているとみられる。
:::

## ビジネスモデル

Anthropicの収益は、個人・チーム向けサブスクリプションと、使った量に応じた課金の二本柱だ。上場によって、その比率と赤字の中身が公式の書類で読めるようになった。

:::fact
公式の料金ページによれば、Claudeの個人プランはFree（無料）、Pro（月17〜20ドル）、Max（月100ドル、Proの5倍の利用量）、Ultra（月200ドル、Proの10倍の利用量）、Team（席課金。標準席は月20〜25ドル、プレミアム席は月100〜125ドル）、Enterprise（年払いで1席月20ドル＋API従量、20席から。または個別契約）の6段階（2026年12月21日の確認時点）。API利用は別途、モデルとタスクに応じた従量課金と説明されている。資金調達面では、2021年の1億2,400万ドルのシードから、Amazon（累計80億ドル）・Google（累計30億ドル規模）・Microsoft（2025年11月に300億ドル規模のAzure計算力契約）の出資・提携を経て、2026年5月に評価額9,650億ドルへ到達したと報じられており、同年6月には非公開のIPO申請を行い、11月に1株83ドルで上場した。
:::

:::fact
上場の目論見書（2026年11月19日）によれば、売上は2024年が3億8,600万ドル、2025年が45億8,500万ドル、2026年1〜9月が332億4,200万ドルだった。直近の7〜9月は約170億ドルで、前年同期の12倍を超える。営業損失は2025年が80億6,000万ドル、2026年1〜9月が12億6,000万ドルに縮んだ。同じ9か月の純損失は1,040億3,900万ドルと大きいが、The AI Insiderの集計によれば、このうち943億2,400万ドルは転換社債などの評価額が上がったことによる会計上の費用で、現金の支出ではない。
:::

:::fact
同じ集計によれば、2026年1〜9月の売上の79%（263億ドル）が使った量に応じた課金、21%（69億ドル）がサブスクリプションだ。44%はAWSなどのクラウド各社のマーケットプレイスを通じて売られた。直近12か月で10万ドル以上を払った顧客は1万1,900を超え、上位5社で売上の約25%を占めるが、1社で10%を超える顧客はいない。目論見書は、Claudeの消費者の利用者数を成長の指標として掲げていない（当サイトが読んだ範囲）。
:::

:::fact
将来の支払いの約束は、目論見書によれば約9,009億ドルで、ほとんどが計算資源だ。このうち約4,516億ドルは2030年末までに、約707億ドルは2026年9月末から12か月以内に見込まれる。Kadoaの集計では、相手先はBroadcom（約1,612億ドル）、Google（1,213億ドル以上）、SpaceXAI（最大1,205億ドル）、Amazon（1,100億ドル以上）、Microsoft（472億ドル以上）などに分かれる。
:::

:::fact
議決権の設計も公開された。目論見書によれば、一般の投資家が買えるクラスA株は1株1議決権。共同創業者の会社が1株だけ持つクラスF株が、株主全体の投票で50.1%の議決権を持つ。取締役の過半数にあたる「クラスT取締役」は、Long-Term Benefit Trustが持つ1株のクラスT株が選ぶ。この信託は、会社の利益に金銭的な利害を持たない5人の受託者で構成すると定められている。
:::

:::guess
売上の8割近くが使った量に応じた課金だという比率は、Claude CodeやMCPへの投資がどちらの柱を太らせてきたかを示しているとみられる。その裏返しとして、費用も使われた量に合わせて膨らむ。The AI Insiderの集計では、1〜9月の売上の57%が計算資源の費用に消えている。売上が1年で13倍になっても営業黒字が続かないのは、伸びに先回りして計算資源を押さえているためと考えられる。9,000億ドルの約束は、需要が続くことに会社の将来を賭けた数字でもある。

上場後もPBC（Public Benefit Corporation）という法人格と信託の仕組みを残したことで、一般の株主は、議決権では創業者に、取締役の選任では信託に及ばない。短期の利益と「責任あるAI開発」という定款上の目的がぶつかったとき、株価の圧力だけでは方針が変わりにくい構造だ。それが安全性を守る盾として働くのか、外からの監督が届きにくい壁になるのかは、これからの判断で確かめるしかない。
:::

安全性研究所として始まった会社が、5年で3大クラウド企業を出資者・計算資源の供給元として抱え、自ら定めたプロトコルを業界標準に押し上げ、上場するところまで来た。Anthropicの解剖から見えるのは、「安全性」という制約を掲げたまま最速で成長するために、会社の看板を二枚に分け、計算資源を複数社に分散し、囲い込みではなく標準化で技術的な主導権を握るという、一貫した分散志向の設計思想である。
