---
service: "Cursor"
title: "コピーではなくフォークを選んだ理由 — 約13か月で年換算売上20億ドルと報じられたCursorの設計判断"
description: "VS Codeをフォークして生まれたAIコードエディタCursor。拡張機能では不可能だったエディタ深部へのAI統合、独自の高速コード編集モデル、経常収益1億ドル超（2025年1月・公式発表）から年換算20億ドル（2026年2月・報道）までの約13か月の成長、2026年8月のSpaceXによる買収、11月のGrok Buildへの改称までを、公式情報から解剖する。"
lead: "拡張機能として作れば早かったはずのAIコードエディタを、Cursorはあえてゼロからのフォークとして作った。その回り道が、エディタの奥深くにAIを埋め込む自由度を生んだ。経常収益は2025年1月に1億ドルを超え（公式発表）、2026年2月には年換算20億ドルに達したと報じられている。VS Code資産を活かしながら独自インフラを積み上げる設計思想を解剖する。"
category: dev-tool
tags: [ai, code-editor, vscode, developer-tools, funding]
publishedAt: "2026-07-20"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://cursor.com/"
vendor: "Anysphere, Inc.（2026年8月にSpaceXが買収。11月にGrok Buildへ改称）"
origin: "US"
heroTheme: "cursor"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.0 }
techStack:
  - layer: "エディタ基盤"
    name: "VS Code (based on Code - OSS)"
    confidence: confirmed
    evidence: "Grok Build（旧Cursor）の公式ドキュメントに「Grok Build is based upon the VS Code codebase」と明記。拡張機能・テーマ・設定・キーバインドの一括移行機能も提供（2026-12-21再確認。旧cursor.com/docsのURLはここへ転送される）"
    evidenceUrl: "https://docs.grok.com/build/agents-window/configuration/migrations/vscode"
  - layer: "コード編集モデル"
    name: "Fast Apply (fine-tuned Llama-3-70B + speculative decoding)"
    confidence: confirmed
    evidence: "推論インフラ提携先Fireworks AIの公式ブログ（2024-06-23）に、Cursorがファインチューニングした Llama-3-70B を投機的デコードAPIで配信し、約1,000トークン/秒（通常推論比約13倍）を達成と明記。2024年時点の構成で、現在も同じ構成かは公式情報では確認できない"
    evidenceUrl: "https://fireworks.ai/blog/cursor"
  - layer: "推論インフラ（2024年時点）"
    name: "Fireworks AI"
    confidence: confirmed
    evidence: "Fireworks AI公式ブログ（2024-06-23）に、CursorのFast Applyモデルを同社の投機的デコードAPIで配信していると明記。2024年6月時点の情報。Unite.AI（2026-11-13）によれば、Fireworks AIへの不正アクセスを受けて、Cursorは推論の通信をすべて同社から移した"
    evidenceUrl: "https://fireworks.ai/blog/cursor"
  - layer: "自社コーディングモデル"
    name: "Composer 2.5"
    confidence: confirmed
    evidence: "公式ドキュメントのModels & Pricingが、Composer 2.5をSpaceXSIの自社モデルとして掲載（2026-12-21確認。2026-10-02の確認時は「Cursor Models」枠）。初代Composerは公式ブログ（2025-10-29）で「同等の知能を持つモデルの4倍速い」と説明されている"
    evidenceUrl: "https://docs.grok.com/build/agents-window/models-and-pricing"
  - layer: "Composerの土台モデル"
    name: "Kimi K2.5 (Moonshot AI)"
    confidence: confirmed
    evidence: "Composer 2.5の公式ブログ（2026-05-18）に、Composer 2と同じオープンソースのチェックポイントであるMoonshotのKimi K2.5の上に構築したと明記（2026-10-02再確認）"
    evidenceUrl: "https://cursor.com/blog/composer-2-5"
  - layer: "グループのフロンティアモデル"
    name: "Grok (4.7 / 4.6 / 4.5)"
    confidence: confirmed
    evidence: "公式ドキュメントのModels & Pricingが、Grok 4.7・4.6・4.5をComposer 2.5と並ぶSpaceXSIのモデルとして掲載している（2026-12-21確認。2026-10-02の確認時は、GrokとComposerを「first-party Cursor models」と呼んでいた）。Grok 4.6は公式ブログ（2026-08-12）でSpaceXAIと共同でのリリースと説明されている"
    evidenceUrl: "https://docs.grok.com/build/agents-window/models-and-pricing"
  - layer: "他社モデル（Other Models枠）"
    name: "Anthropic / OpenAI / Google"
    confidence: confirmed
    evidence: "公式ドキュメントのModels & Pricingに、OpenAIのGPT-6系、AnthropicのClaude 5系、GoogleのGemini 4系などが並ぶ（2026-12-21確認）。使えるのはPremium以上のプランで、APIの定価を前払いのクレジットから支払う。OpenAIは一度は提供の終了を告げたが、2026-12-02にSpaceXと新たに合意した"
    evidenceUrl: "https://docs.grok.com/build/agents-window/models-and-pricing"
  - layer: "配信基盤"
    name: "Vercel + Next.js"
    confidence: likely
    evidence: "当サイトのHTTPヘッダー実観測（server: Vercel / x-vercel-id / x-nextjs-prerender、2026-10-02再観測）。公式ドキュメントでの明言は見当たらない"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Plus", monthly: 8 }
    - { name: "Premium", monthly: 30 }
    - { name: "Super", monthly: 100 }
    - { name: "Ultra", monthly: 200 }
  note: "X、Grok、Cursorの有料プランは、1つの契約「The X Subscription」にまとまっている。エージェントに任せられる量は、PremiumがPlusの4倍、Superが15倍、Ultraが50倍。"
  sourceUrls:
    - "https://grok.com/pricing"
sources:
  - label: "Cursor公式ブログ: Cursor is now a part of SpaceX（2026-08-14・SpaceXによる買収の完了）"
    url: "https://cursor.com/blog/joining-spacex"
    accessedAt: "2026-10-02"
  - label: "Cursor公式ブログ: Cursor partners with SpaceX on model training（2026-04-21・モデル学習での提携）"
    url: "https://cursor.com/blog/spacex-model-training"
    accessedAt: "2026-10-02"
  - label: "SpaceX Form S-1（2026-05-20提出・Collaboration with Cursor: 計算資源契約とオプション契約の条件）"
    url: "https://www.sec.gov/Archives/edgar/data/1181412/000162828026036936/spaceexplorationtechnologi.htm"
    accessedAt: "2026-10-02"
  - label: "CNBC: SpaceXがCursorを600億ドルで買収できる権利を得たと発表（2026-04-21）"
    url: "https://www.cnbc.com/2026/04/21/spacex-says-it-can-buy-cursor-later-this-year-for-60-billion-or-pay-10-billion-for-our-work-together.html"
    accessedAt: "2026-10-02"
  - label: "CNBC: OpenAIがCursorへのモデル提供を終了すると発表（2026-08-29）"
    url: "https://www.cnbc.com/2026/08/29/openai-cursor-spacex-model-access.html"
    accessedAt: "2026-10-02"
  - label: "TechCrunch: Cursorの資金調達交渉と年換算売上（2026-04-17・Bloomberg報道の引用を含む）"
    url: "https://techcrunch.com/2026/04/17/sources-cursor-in-talks-to-raise-2b-at-50b-valuation-as-enterprise-growth-surges/"
    accessedAt: "2026-10-02"
  - label: "Cursor公式ブログ: Series D（2025-11-13・$2.3B調達・評価額$29.3B・年換算売上10億ドル超）"
    url: "https://cursor.com/blog/series-d"
    accessedAt: "2026-10-02"
  - label: "Cursor公式ブログ: Series C（2025-06-06・$900M調達・評価額$9.9B・ARR5億ドル超）"
    url: "https://cursor.com/blog/series-c"
    accessedAt: "2026-10-02"
  - label: "Cursor公式ブログ: Series B（2025-01-16・$105M調達・経常収益1億ドル超）"
    url: "https://cursor.com/blog/series-b"
    accessedAt: "2026-10-02"
  - label: "SpaceXSI公式: Cursor is now Grok Build（2026-11-30・Grok Buildへの改称）"
    url: "https://grok.com/news/cursor-is-now-grok-build"
    accessedAt: "2026-12-21"
  - label: "OpenAI公式: Our decision on Cursor following its acquisition by SpaceX（2026-08-28・12-02の新たな合意の追記を含む）"
    url: "https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/"
    accessedAt: "2026-12-21"
  - label: "Grok公式: Pricing（X Subscriptionのプランと価格。旧cursor.com/pricingの転送先）"
    url: "https://grok.com/pricing"
    accessedAt: "2026-12-21"
  - label: "Grok Build公式ドキュメント: Models & Pricing（モデル一覧・利用枠）"
    url: "https://docs.grok.com/build/agents-window/models-and-pricing"
    accessedAt: "2026-12-21"
  - label: "Cursor公式ブログ: Introducing Cursor 2.0 and Composer（2025-10-29）"
    url: "https://cursor.com/blog/2-0"
    accessedAt: "2026-10-02"
  - label: "Cursor公式ブログ: Introducing Composer 2.5（2026-05-18・Kimi K2.5が土台）"
    url: "https://cursor.com/blog/composer-2-5"
    accessedAt: "2026-10-02"
  - label: "Cursor公式ドキュメント: Cloud Agents（旧Background Agents）"
    url: "https://cursor.com/docs/cloud-agent"
    accessedAt: "2026-10-02"
  - label: "Grok Build公式ドキュメント: VS Code Migration（コードベースの基盤について）"
    url: "https://docs.grok.com/build/agents-window/configuration/migrations/vscode"
    accessedAt: "2026-12-21"
  - label: "Fireworks AI公式ブログ: Fast Apply（投機的デコードの技術詳細・2024-06）"
    url: "https://fireworks.ai/blog/cursor"
    accessedAt: "2026-10-02"
  - label: "Unite.AI: Cursor Traces Breach to Access Key Exposed by Fireworks AI（2026-11-13）"
    url: "https://www.unite.ai/cursor-traces-breach-to-access-key-exposed-by-fireworks-ai/"
    accessedAt: "2026-12-22"
  - label: "Cursor公式: Data Use & Privacy Overview（2026-09-03更新）"
    url: "https://cursor.com/data-use"
    accessedAt: "2026-12-22"
  - label: "Grok Build（旧Cursor）公式ヘルプ: Privacy and data"
    url: "https://docs.grok.com/build/agents-window/help/security-and-privacy/privacy"
    accessedAt: "2026-12-22"
aiTraining:
  plans:
    - name: "個人"
      use: unstated
    - name: "チーム"
      use: off
  note: "「プライバシーモード」がオフなら使われることがあり、オンなら使われない。チームは全員が初めからオンで、個人の初期設定は確認したページに書かれていなかった。まず設定を開いて確かめたい。"
  sourceUrls:
    - "https://cursor.com/data-use"
    - "https://docs.grok.com/build/agents-window/help/security-and-privacy/privacy"
incidents:
  - date: "2026-11-13"
    kind: "leaked"
    via: "Fireworks AI（推論の委託先）"
    summary: "主に2025年のコーディングエージェントの記録が写し取られた。プライバシーモードを使っていない利用者の0.05%未満が対象。10月29日には、不正に作られた「Claude Code」の拡張機能が、多くて5,000人に配られた可能性もある。"
    advice: "エージェントとの会話に鍵を書いたことがある人は、その鍵を作り直す。"
    sourceUrls:
      - "https://www.unite.ai/cursor-traces-breach-to-access-key-exposed-by-fireworks-ai/"
---

拡張機能として作れば、開発は数ヶ月早く終わったはずだ。CursorはあえてVS Codeをフォークするという回り道を選んだ。[Linear](/ja/articles/linear)と同じく「開発者ツールの速度」を追求するこの会社は、公式発表によれば2025年1月に経常収益が1億ドルを超え、同年11月には年換算売上が10億ドルを超えた。

## サービス解説

CursorはAIをエディタの奥深くに統合したコードエディタだ。MIT出身の4人が創業したAnysphere, Inc.が開発し、2026年8月からはSpaceXの傘下にある。2026年11月30日には、SpaceXSIのコーディング製品とまとめられて**Grok Build**に改称された。この記事では、改称前の経緯を語る部分では旧名のCursorを使う。

:::fact
Cursor公式ドキュメントによれば、CursorはVS Codeのコードベース（オープンソース版のCode - OSS）を土台にしており、既存VS Codeの拡張機能・テーマ・設定・キーバインドを一括移行できる。

公式ブログによれば、2025年6月のSeries C時点でARRは5億ドルを超え、NVIDIA・Uber・Adobeを含むFortune 500の半数以上が利用していた。5ヶ月後のSeries D（2025年11月）では年換算売上が10億ドルを超え、従業員は300名超と説明されている。そして公式ブログ（2026年8月14日）は、CursorがSpaceXに正式に買収されたと発表した。

SpaceXSIの公式ブログ（2026年11月30日）によれば、CursorはGrok Buildのデスクトップアプリになり、SpaceXSIのGrok Build TUIがそのターミナル版になった。IDE・エージェントのセッション・他社モデルはそれまでどおり動くとされ、Slackなどでの呼び出しは12月7日から@Cursorではなく@Buildになった。Grok Buildのドキュメントも「Grok Build is based upon the VS Code codebase」と書いている。
:::

:::fact
書いたコードがAIの学習に使われるかどうかは、「プライバシーモード」で決まる。公式の説明（2026年9月3日更新）によれば、オフのときは、コードベースのデータ、プロンプト、エディタでの操作、コードの断片を保存し、AI機能の改善とモデルの学習に使うことがある。オンにすれば、コードは学習に使われない。チームでは全員が初めからオンで、管理者が固定できる。個人の初期設定は、確認したページには書かれていなかった。
:::

:::pull
拡張機能では届かない場所にAIを埋め込むために、CursorはVS Codeのコードベースを土台に、エディタそのものを作った。既存の拡張機能・設定・キーバインドは、そのまま持ち込める。
:::

::scorecard

## UX分析

CursorのUXは「馴染みと侵入」という一見矛盾する2つの体験を両立させている。

- **移行コストをゼロに設計**。VS Codeの拡張機能・設定・キーバインドがそのまま持ち込めるため、既存ユーザーは学習コストなしに乗り換えられる。エディタ市場で最大のスイッチングコストを公式ツールで解消した設計だ。
- **エディタ内蔵だからこそ実現する機能**。タブ補完やShadow Workspace（見えない場所での提案生成）などは、拡張機能APIの権限では実装できない領域まで踏み込んでいる。フォークという回り道が機能の差別化に直結している。
- **既存VS Code拡張との摩擦も報告される**。フォーク由来の互換性問題や、コミュニティからの「VS Codeエコシステムの分断」への懸念は、この戦略の代償として指摘され続けている。
- **エージェント化が体験をエディタの外へ広げた**。公式サイトは自らを「コーディングエージェント」と紹介し、製品はデスクトップのエディタに加えて、ターミナルで動くCLI、クラウド上の隔離されたVMで動くCloud Agents（旧称Background Agents）、iOSアプリ、コードレビューのBugbotへ広がっている。UXの主戦場は単発の補完から、複数ステップの作業を任せて結果を確認する体験へ動いている。改称の発表は、エージェントを扱う主画面として書き直したAgents Windowを公開ベータにし、数十から数百のエージェントを並行して管理するための設計で、IDEのVS Codeの内部の上には作っていないと説明している。

## 技術構成

::techstack

:::fact
Fireworks AIの公式ブログ（2024年6月）によれば、Cursorのコード編集機能「Fast Apply」はファインチューニング済みのLlama-3-70Bを投機的デコードで配信し、通常推論比で約13倍の約1,000トークン/秒を実現した。Cursor公式ブログ（2025年10月）は、初の自社コーディングモデル「Composer」を、同等の知能を持つ他モデルの4倍の速度で動くと説明している。

2026年10月時点の公式ドキュメントは、Composer 2.5とGrok 4.7・4.6・4.5を「Cursor Models」という自社枠にまとめ、Anthropic・OpenAI・Googleなどの他社モデルを「Other Models」枠で提供していた。改称後の12月のドキュメントでは、Composer 2.5とGrokはSpaceXSIのモデルとして並び、他社のモデルはPremium以上のプランで使う形になっている。

SpaceXのForm S-1（2026年5月提出）によれば、2026年4月19日の契約でSpaceXはGPUクラスタの計算資源をCursorに提供し、両社はGrokを含む既存モデルの改良に協力する。
:::

:::guess
ファインチューニングした外部モデル（Fast Apply）、自社モデル（Composer）、そして親会社のGPUで鍛えるGrokという順番から、Cursorは「まず外部モデルの微調整で市場投入し、収益が確立してから自社モデルに資源を投じ、最後に計算資源そのものを確保する」という段階的な内製化を進めてきたとみられる。これはNani翻訳が複数のLLM APIをルーティングで使い分ける戦略とも、DeepLが最初から自社LLMに全振りする戦略とも異なる、第三の道だ。VS Codeフォークという選択も含め、Cursorの技術選定は「土台は借りて、差別化点だけ自作する」という効率重視の思想で貫かれていると推測される。ただし買収後は、借りていた土台の一部（計算資源とフロンティアモデル）がグループ内のものに置き換わりつつあるとも読める。
:::

## 2026年10月の不正アクセス

:::fact
Unite.AI（2026-11-13）がCursorの事故報告として伝えたところでは、2026年10月、推論の委託先だったFireworks AIへの不正アクセスで、Cursorが渡していたアクセスキーが第三者の手に渡った。そのキーで、Fireworks AIとの共有用の保管場所から、主に2025年のコーディングエージェントの記録が写し取られた。対象は、プライバシーモードを使っていない利用者の0.05%未満で、APIの認証情報が見られたのは顧客の0.01%未満だという。記録に残っていた認証情報を足がかりに、一部の社内ツールと、本番では使っていない古いソースコードの保管場所にも入られた。
:::

:::fact
同じ報告によれば、10月29日には、Cursor用の拡張機能の配信キャッシュに、不正に作られた「Claude Code」の拡張機能が置かれた。約11時間のあいだに、多くて5,000人が受け取った可能性がある。Anthropicが公開したものではなく、Open VSXには広がっていない。Cursorは10月30日に利用者への通知を始め、推論の通信をすべてFireworks AIから移し、社内の認証情報を入れ替えた。顧客のコードの保管場所や本番のシステム、アプリの公式の更新には影響がないとしている。
:::

:::guess
エディタの奥までAIを組み込む設計は、コードとやり取りの記録が、エディタの外の複数の会社を通ることも意味する。プライバシーモードを使っていたかどうかで影響が分かれたとされる点は、初期設定のまま使う人にとって、その1つの設定がエディタの機能と同じくらい重いことを示しているとみられる。
:::

## ビジネスモデル

Cursorの年換算売上は、公式発表の数字だけを追っても、2025年1月の1億ドル超から同年11月の10億ドル超へ、10か月でおよそ10倍になった。そして2026年、その成長は独立企業としてではなくSpaceXの一部として続くことになった。

:::fact
公式ブログによれば、経常収益は2025年1月に1億ドルを超え、同年11月には年換算売上が10億ドルを超えた。2026年2月に年換算20億ドルに達したという数字は公式発表ではなく、Bloombergの報道をTechCrunch（2026年4月17日）が引用したものである。資金調達はSeries C（2025年6月・9億ドル・評価額99億ドル）からSeries D（2025年11月・23億ドル・評価額293億ドル）へと5ヶ月で評価額が約3倍になり、Series DにはNVIDIAとGoogleが新規投資家として参加した。これらは買収前に公式に発表された最後の調達の記録である。

CNBC（2026年4月21日）によれば、SpaceXは同日、Cursorを年内に600億ドルで買収できる権利、または共同作業の対価として100億ドルを支払う取り決めを得たと発表した。SpaceXのForm S-1はこの条件を、Cursorの株式価値を600億ドルとみなしたClass A普通株での支払い、および不成立時の解約金15億ドルと繰延サービス料85億ドルとして記している。Cursor公式ブログは2026年8月14日に買収の完了を発表した。

料金は、2026年10月の確認時点では無料のHobby、個人向けのPro（月20ドル）・Pro Plus（月60ドル）・Ultra（月200ドル）、Teams（Standardが1ユーザー月40ドル、Premiumが月120ドル）、個別見積もりのEnterpriseという構成だった。現在は旧cursor.com/pricingがgrok.com/pricingに転送され、Grok BuildはX Subscriptionの一部として売られている（2026-12-21確認）。Free（月0ドル・エージェントの利用は限られる）、Plus（月8ドル）、Premium（月30ドル・Plusの4倍の利用量、クラウドのエージェントと自動化つき）、Super（月100ドル・15倍）、Ultra（月200ドル・50倍）と、個別見積もりのEnterpriseからなる。SpaceXSIのモデルは有料プランの週ごとの利用枠から使い、他社のモデルはPremium以上でAPIの定価を前払いのクレジットから支払う。FreeとPlusでは他社のモデルは使えない。
:::

:::fact
CNBC（2026年8月29日）によれば、OpenAIは買収完了後に、Cursor経由での自社モデルの提供を終了すると発表し、終了予定日を2026年11月12日とした。CursorのCEOは、OpenAIのモデルが占めるのは利用トラフィックの約5%で、解決に向けてOpenAIと協議していると述べている。同記事によれば、Anthropicの共同創業者はClaudeの提供を続けると投稿した。2026年10月2日時点の公式ドキュメントには、OpenAIのモデルも引き続き掲載されていた。OpenAIの発表に追記された経過によれば、OpenAIは11月12日に提供を一時的に延長し、12月2日にSpaceXと新たに合意した。新しい合意では、Grok BuildでOpenAIのモデルを使い続けられ、Astraのモデルへのアクセスも広がる。モデルとその出力の使い方についての保護も強めたとしている。12月21日の確認では、Grok BuildのドキュメントにGPT-6系（GPT-6.3 Astraまで）が並んでいる。
:::

:::guess
SpaceXはForm S-1で、この取引を「計算基盤・モデル・アプリケーションを垂直統合する戦略の延長」と位置づけ、コーディング作業から得られるデータがGrokを含むモデルの学習を強化すると見込んでいると述べている。Cursorにとっては、推論コストの重いAIアプリケーションの原価を、親会社の計算資源と自社枠のモデルで下げられる可能性があるとみられる。料金体系で自社枠（GrokとComposer）に多めの利用量を割り当て、Teams向けの上乗せ料金を自社モデルには課さない設計は、利用を原価の低い自社モデルへ寄せる狙いを持つと推測される。一方で、他社モデルを選べる中立性はCursorの価値の一部でもあった。グループにGrokを抱える以上、モデル提供元との関係は買収前より複雑になると考えられる。改称後の料金で他社のモデルがPremium以上に限られたことも、利用を自社のモデルへ寄せる方向と合っているとみられる。どこまで「どのモデルも選べるエディタ」であり続けられるかが、今後の観察点になりそうだ。
:::

拡張機能ではなくフォークを選ぶという、一見遠回りな技術判断が、エディタの深部にAIを組み込む余地をつくった。その上で年換算売上は、公式発表によれば10か月で1億ドル超から10億ドル超へ伸びた。「土台を借りて、差別化点だけ自作する」という戦略で育ったCursorは、Grok Buildと名前を変え、計算資源とモデルを持つ親会社の内側で、その戦略がどこまで通用するかを試す新しい段階にいる。
