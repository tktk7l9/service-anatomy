---
service: "Granola"
title: "会議に誰も来ないAI議事録 — ボットをなくしたGranolaが、知らせる役目を利用者に渡すまで"
description: "Granolaは、会議にボットを参加させず、パソコンの音をそのまま書き起こすAIのメモ帳だ。自分で打った走り書きをAIが肉付けする作り、音声を保存しない約束、無料では30日で隠れる履歴、書き起こしをClaudeやChatGPTに渡すMCP。そして2026年7月30日、参加者に知らせずに記録しているとして米国で集団訴訟を起こされた。便利さと同意の問題が同じ設計から生まれていることを、公式の文書と訴状の要点から解剖する。"
lead: "AIの議事録ツールの多くは、会議に『もう1人の参加者』として入ってくる。Granolaはそれをやめた。パソコンが鳴らす音とマイクの音を直接聞き、画面には何も現れない。利用者には軽く、相手には見えない。この見えなさは2026年、15億ドルの評価額と、1件の集団訴訟の両方につながった。記録していることを誰が相手に伝えるのか。Granolaの答えは『利用者』だ。当サイトは製品を試しておらず、公開された文書から設計の理由と代償を読み解く。"
category: productivity
tags: [ai, note-taking, productivity, subscription, privacy, mcp, aws]
publishedAt: "2026-12-22"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
expires:
  - date: "2027-03-31"
    claim: "Granolaへの集団訴訟（Chamberlain v. Granola）は、当サイトが読んだ範囲で裁判所の判断が出ていない"
serviceUrl: "https://www.granola.ai"
vendor: "Granola"
origin: "GB"
heroTheme: "granola"
scores: { product: 4.5, ux: 4.5, tech: 3.5, business: 4.0 }
techStack:
  - layer: "言語とサーバー"
    name: "TypeScript / Node.js"
    confidence: confirmed
    evidence: "公式の採用ページ（バックエンド担当）が、使う技術としてTypeScriptとNode.jsを挙げている"
    evidenceUrl: "https://www.granola.ai/jobs/product-engineer-backend"
  - layer: "データベース"
    name: "Postgres"
    confidence: confirmed
    evidence: "同じ採用ページが、Postgresの性能を保つことを担当者の仕事に挙げている"
    evidenceUrl: "https://www.granola.ai/jobs/product-engineer-backend"
  - layer: "クラウド"
    name: "AWS (Lambda)"
    confidence: confirmed
    evidence: "同じ採用ページにAWSとLambdaを多く使うとあり、セキュリティのページもメモと書き起こしを米国のAWSに置くと書く"
    evidenceUrl: "https://www.granola.ai/security"
  - layer: "インフラの管理"
    name: "Terraform"
    confidence: confirmed
    evidence: "公式の採用ページ（バックエンド担当）がTerraformを挙げている"
    evidenceUrl: "https://www.granola.ai/jobs/product-engineer-backend"
  - layer: "音声の書き起こし"
    name: "Deepgram / AssemblyAI"
    confidence: confirmed
    evidence: "公式のセキュリティのページが、書き起こしの提供元としてDeepgramとAssemblyを挙げている"
    evidenceUrl: "https://www.granola.ai/security"
  - layer: "要約と会話のAIモデル"
    name: "OpenAI / Anthropic"
    confidence: confirmed
    evidence: "公式のセキュリティのページが、AIの提供元としてOpenAIとAnthropicを挙げている"
    evidenceUrl: "https://www.granola.ai/security"
  - layer: "デスクトップアプリ"
    name: "Electron / React"
    confidence: likely
    evidence: "出資者の求人一覧に載った過去の募集（受付は終了）が、Windows版とmacOS版のElectronアプリの開発と、React、Node.js、TypeScriptを挙げている。いまの版の構成は確かめていない"
    evidenceUrl: "https://jobs.firstminute.capital/companies/granola/jobs/49915456-electron-engineer-windows"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Business", monthly: 14 }
  note: "1人分の料金。無料では、30日より前のメモを見られない。"
  sourceUrls:
    - "https://www.granola.ai/pricing"
sources:
  - label: "Granola公式: 料金"
    url: "https://www.granola.ai/pricing"
    accessedAt: "2026-12-22"
  - label: "Granola公式: セキュリティ"
    url: "https://www.granola.ai/security"
    accessedAt: "2026-12-22"
  - label: "Granola公式ブログ: プランごとの学習の扱い（2026-10-16）"
    url: "https://www.granola.ai/blog/does-granola-train-ai-models-on-your-meetings-model-training-policy-by-plan"
    accessedAt: "2026-12-22"
  - label: "Granola公式ヘルプ: セキュリティとデータのFAQ"
    url: "https://docs.granola.ai/help-center/consent-security-privacy/security-privacy-data-faqs"
    accessedAt: "2026-12-22"
  - label: "Granola公式ヘルプ: 共有の設定"
    url: "https://docs.granola.ai/help-center/consent-security-privacy/sharing-controls.md"
    accessedAt: "2026-12-22"
  - label: "Granola公式ヘルプ: メモの共有"
    url: "https://docs.granola.ai/help-center/sharing/sharing-notes.md"
    accessedAt: "2026-12-22"
  - label: "Granola公式ヘルプ: 参加者に知らせる機能"
    url: "https://docs.granola.ai/help-center/consent-security-privacy/transparency-solutions/introduction"
    accessedAt: "2026-12-22"
  - label: "Granola公式ヘルプ: 参加者に知らせる機能（個人の設定）"
    url: "https://docs.granola.ai/help-center/consent-security-privacy/transparency-solutions/for-individuals.md"
    accessedAt: "2026-12-22"
  - label: "Granola公式ヘルプ: 多言語"
    url: "https://docs.granola.ai/help-center/customising-granola/multi-language.md"
    accessedAt: "2026-12-22"
  - label: "Granola公式: MCP"
    url: "https://www.granola.ai/mcp"
    accessedAt: "2026-12-22"
  - label: "Granola公式: 更新の一覧（2026-12-01まで）"
    url: "https://granola.ai/updates"
    accessedAt: "2026-12-22"
  - label: "Granola公式: バックエンド担当の採用ページ"
    url: "https://www.granola.ai/jobs/product-engineer-backend"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Granola debuts an AI notepad for meetings（2024-05-22）"
    url: "https://techcrunch.com/2024/05/22/granola-debuts-an-ai-notepad-for-meetings"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Granola raises $125M（2026-03-25）"
    url: "https://techcrunch.com/2026/03/25/granola-raises-125m-hits-1-5b-valuation-as-it-expands-from-meeting-notetaker-to-enterprise-ai-app/"
    accessedAt: "2026-12-22"
  - label: "Platformer: CEOへのインタビュー（2026-07-30）"
    url: "https://platformer.news/granola-chris-pedregal-interview"
    accessedAt: "2026-12-22"
  - label: "訴状: Chamberlain v. Granola, Inc.（カリフォルニア北部地区連邦地裁、2026-07-30）"
    url: "https://storage.courtlistener.com/recap/gov.uscourts.cand.475308/gov.uscourts.cand.475308.1.0.pdf"
    accessedAt: "2026-12-22"
  - label: "Computerworld: Granolaへの訴訟（2026-08-06）"
    url: "https://www.computerworld.com/?p=4206255"
    accessedAt: "2026-12-22"
  - label: "Pipedot: The Vergeの記事の抜粋（2026-04-02）"
    url: "https://pipedot.org/74PAV"
    accessedAt: "2026-12-22"
  - label: "Baird Holm: Otter.aiの訴訟で主な訴えが残った（2026-08-24）"
    url: "https://www.bairdholm.com/blog/core-privacy-claims-against-ai-note-taking-platform-survive-dismissal/"
    accessedAt: "2026-12-22"
aiTraining:
  plans:
    - name: "Basic（無料）"
      use: on
    - name: "Business"
      use: on
    - name: "Enterprise"
      use: off
  note: "匿名にしたデータを自社のモデルと機能の改善に使う。BasicとBusinessは初めから有効で、設定（Settings → Preferences → Data & sharing）で1人ずつ止める。止めても、それより前に使われた分が除かれるとは限らない。Enterpriseは初めから無効。OpenAIやAnthropicなど外部の提供元には、どのプランでも学習に使うことを契約で禁じている。"
  sourceUrls:
    - "https://www.granola.ai/blog/does-granola-train-ai-models-on-your-meetings-model-training-policy-by-plan"
    - "https://docs.granola.ai/help-center/consent-security-privacy/security-privacy-data-faqs"
---

会議の記録を機械に任せると、場の空気が少し変わる。参加者の一覧に見慣れない名前が増え、誰かが「これは何ですか」と聞く。Granolaは、その瞬間をなくすことから始まった製品だ。なくなったのは、ボットだけではなかった。

## サービス解説

Granolaは、会議のあいだに自分で打った走り書きを、AIが書き起こしをもとに整ったメモへ仕上げるソフトウェアだ。全部を機械に任せる議事録ではなく、人が書いた数語を芯にする。

:::fact
会社は2023年3月にロンドンで始まった。創業者は、宿題を写真で質問できるアプリSocraticを作ってGoogleに売ったChris Pedregal氏（CEO）と、メモアプリのIdeaflowにいたSam Stephenson氏。TechCrunchによれば、2024年5月22日にMac版を公開したときは、最初の25回の会議が無料で、その後は月10ドルだった。
:::

:::fact
2026年3月25日には、Index Venturesの主導で1億2,500万ドルを集め、評価額は15億ドルになった。前年5月の調達では2億5,000万ドルだった。TechCrunchによれば、会社は顧客にVanta、Gusto、Asana、Cursor、Mistral AIなどを挙げている。CEOは7月のインタビューで、社員は70〜80人ほどだと話した。
:::

使える場所は、2026年に一気に広がった。

:::fact
公式の更新の一覧によれば、7月1日にAndroid版、7月28日にApple Watch版が出た。9月2日には対応する言語が32になった。ヘルプによれば日本語も含まれ、パソコンでは1つの会議に複数の言語が混じっても書き起こせる。スマートフォンでは、会議ごとに1つの言語を選ぶ。会議中の同時翻訳はない。
:::

:::pull
消えたのはボットの名前だけではない。「記録しています」という合図も、一緒に消えた。
:::

::scorecard

## UX分析

当サイトはGranolaを試していない。以下は、公式の文書と報道に書かれた設計を読んだ分析で、書き起こしの正確さや操作感の評価ではない。

- **白紙から始めない、丸投げもしない**。会議中に「10K」とだけ打つと、終わったあとに「撮影の予算は1万ドルまで」のように肉付けされる。何が大事かを決めるのは人で、AIは前後を埋める。
- **誰が書いたかが色で分かる**。2024年の公開時の記事によれば、自分の文字は黒、AIの文字は灰色で、AIの文からは元の書き起こしにたどれる。
- **どの会議アプリでも同じ動き**。パソコンの音を聞くので、[Zoom](/ja/articles/zoom)、Google Meet、Teams、Slack、Webexを区別しない。対面の会議でも使える。
- **会議の前にも出てくる**。5月20日に加わったBriefsは、これから会う人と、前回話したことを短くまとめる（有料プラン）。
- **渡した相手にも質問させる**。共有のリンクを開いた人は、要約を読み、その会議についてAIに質問できる。書き起こしの全文は見せない。

:::guess
うまいのは、「AIが書いた議事録」にしなかったことだとみられる。全自動の要約は、外れたときに誰の責任か分からない。自分の走り書きが芯に残っていれば、読み返したときに記憶とつながり、間違いにも気づきやすい。書く手間を少しだけ残したことが、信用の土台になっていると推測される。
:::

## 技術構成

::techstack

Granolaの技術の要は、AIモデルではなく、音をどこから取るかにある。

:::fact
セキュリティのページによれば、macOSとWindowsでは、音声はその場で書き起こされ、保存されない。スマートフォンでは、会議のあいだ一時的にためて、終わったあとに書き起こし、そのあと消す。残るのは書き起こしとメモで、米国のAWSに暗号化して置かれる。欧州や英国にデータを置く選択肢はない。初めの設定では、利用者が消すまで期限なく残る。
:::

:::fact
書き起こしはDeepgramとAssembly、要約と会話はOpenAIとAnthropicに頼る。採用ページによれば、サーバーはTypeScriptとNode.jsで、AWSのLambdaを多く使い、データはPostgresに入れる。仕事の中身には、新しい音声モデルを比べて入れ替えることや、AIに長い作業をさせる仕組みを作ることが並ぶ。
:::

:::guess
音声もモデルも他社のものだとすると、自前の強みは「音の取り方」と「メモの形」にある。どちらも、OSや会議アプリを作る会社がその気になれば届く場所だ。TechCrunchは、AIの議事録はありふれたものになりつつあると書いている。だから会社は、1回の会議のメモより、たまった会議の記録そのものを価値にしようとしているとみられる。
:::

### 記録を、よそのAIに渡す

:::fact
2026年2月に始めたMCPのサーバーを使うと、Claude、ChatGPT、Gemini、Cursorなどから会議の記録を探せる。メモに予定を足す、フォルダーに分ける、といった書き込みもできる。無料のプランでは直近30日の自分のメモだけ、Businessでは全期間と書き起こしまで。Enterpriseでは初めは無効で、管理者が範囲を決める。11月11日には、毎日の仕事をAIのエージェント向けにまとめる「agent brief」が加わった。
:::

:::fact
この入口は、反発のあとに整えられたものでもある。TechCrunchによれば、手元のデータベースの保存の仕方を変えたことで、それを直接読んでいた利用者のAIが動かなくなり、投資会社a16zのパートナーも不満を述べた。Pedregal氏は、データを閉じ込める意図はなかったと説明し、まとめて取り出せる仕組みを約束した。3月の資金調達と同時に出たAPIが、その答えにあたる。
:::

## ビジネスモデル

無料で始められ、30日を過ぎた記録を読み返したくなったところで有料になる。

:::fact
公式の料金ページ（2026年12月22日確認）によれば、Basicは無料、Businessは1人月14ドル、Enterpriseは1人月35ドルから。Basicで見られる履歴は30日分。Businessでは履歴が無期限になり、NotionやHubSpotなどとの連携、API、会議前のまとめが付く。Enterpriseには、シングルサインオン（50席以上）、管理者による共有の制限、HIPAAに対応した環境がある。審査に通った新興企業と学生は、Businessを12か月無料で使える。
:::

:::guess
30日という線は、うまく引かれているとみられる。会議のメモは、書いた週より、数か月後に「あのとき何と言っていたか」で必要になる。無料で使うほど、読めない記録がたまっていく。料金は機能より、過去を読み返す権利に付いていると読める。
:::

会社に売りながら、会社の言いなりにはならないとも言っている。

:::fact
CEOはPlatformerのインタビュー（2026年7月30日）で、経営者から全員の書き起こしを見たいと求められても断っていると話した。メモは書いた本人だけのもので、上司のための裏口は「作りたい未来ではない」という。ヘルプも、Enterpriseの管理者は公開リンクを禁じることはできるが、個人の非公開のメモは見られないと書く。
:::

:::guess
この線引きは、社員の側から広まった製品にとって理にかなう。上司に読まれるメモ帳には、本音を書けない。ただし守られているのは「書いた人」の側だ。同じ会議で話した人の発言も、書いた人のメモとして残る。見える相手を選ぶのも、消すのも、話した人ではなく書いた人になる。
:::

## 記録していると、誰が伝えるのか

:::fact
2026年7月30日、フロリダ州の住民が、カリフォルニア北部地区の連邦地裁にGranolaを訴えた。訴えは、全米の「記録された人」を代表する集団訴訟として認めるよう求めている。訴状は、参加者に知らせない初期設定が「意図的なもの」だと主張し、「部屋にいるほかの人は気づかない」という宣伝文句を引用した。学習への利用が初めから有効で、止めても過去の分には効かない点も問題にしている。根拠は、連邦の盗聴を禁じる法律や、会話の全員の同意を求めるカリフォルニア州の法律などだ。いずれも原告の主張で、事実と認められたわけではない。
:::

:::fact
Granolaには、知らせるための機能が2つある。会議のチャットに「Granolaで書き起こしています」と自動で書き込むものと、自分の映像に印を重ねるもの。公式ヘルプは、個人なら設定の画面で選び、Enterpriseなら管理者が全員に強制できると説明する。Computerworldの記事（8月6日）は、これを任意の機能と書き、訴訟について会社から回答はなかったと伝えた。
:::

:::fact
CEOの説明は、訴えと同じ日に公開されたPlatformerの記事にある。会議に入ってくるボットは「優雅でなく、人間味を損なう」ので好きではない。そのかわり相手は書き起こしに気づかないので、使う人が伝える必要がある。ZoomやGoogle Meetには同意を取るための窓口がなく、映像に印を重ねる方法を自分たちで作った、という。
:::

:::guess
ボットには、嫌われる理由と役に立つ理由が同じところにあった。目立つから煩わしく、目立つから知らせになる。Granolaは煩わしさを消すと同時に、知らせる仕事を製品から利用者へ移した。機能は用意したが、使うかどうかは任せている。便利さを売りにする製品が、その便利さを少し損なう設定を初めから有効にするのは難しい。争われているのは、その「任せる」がどこまで許されるかだとみられる。
:::

:::fact
先に訴えられた同業のOtter.aiでは、2026年8月に判断の一部が示された。法律事務所Baird Holmの解説（8月24日）によれば、同じ地裁は、カリフォルニア州の盗聴の規定や連邦法などに基づく主な訴えを退けず、審理を続けることを認めた。会話のデータを自社のモデルの開発に使ったという主張があれば、Otterは会議の主催者に頼まれただけの業者ではなく、第三者として盗み聞きしたと主張できる、という考え方だ。訴えの中身が正しいと認めたものではない。
:::

:::guess
この考え方がGranolaにも及ぶなら、分かれ目は録音の有無やボットの有無より、データを自社の学習に使うかどうかになる。Granolaが無料とBusinessで学習を初めから有効にしていることは、精度を上げる材料であると同時に、裁判での弱みにもなりうるとみられる。
:::

### 「非公開」という言葉の中身

:::fact
2026年4月2日、The Vergeは、Granolaのメモはリンクを知っていれば誰でも見られるのが初期設定だと報じた（Pipedotの抜粋による）。公式ページの「初めから非公開」という説明と合わない、という指摘だ。いまのヘルプは、メモは初めから非公開で、共有のリンクは「非公開」「会社の人だけ」「リンクを知っている全員」の3段階だと書く。新しいメモの共有リンクがどの段階で始まるかは、当サイトが読んだページには書かれていなかった。
:::

:::guess
会社の言う「非公開」は、リンクを渡さない限り誰にも届かない、という意味だったとみられる。利用者が受け取るのは、開けるのは自分だけ、という意味だろう。使うなら、最初に設定の「Default link sharing」と、学習に使う設定の2つを確かめておくのがよい。
:::

使う側ができることは、難しくない。チャットへの自動の書き込みを有効にし、会議の初めに一言伝える。訴訟は米国の法律に基づくもので、日本での扱いはこの記事では検討していないが、相手への礼儀としては国を問わない。

Granolaは、会議のメモから機械の気配を消すことで選ばれた。次に問われているのは、消してはいけない気配があったかどうかだ。
