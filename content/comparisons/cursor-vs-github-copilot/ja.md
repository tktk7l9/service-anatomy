---
title: "Cursor と GitHub Copilot の比較 — 同じモデルが同じ値段になった時代に、何で選ぶか。料金・エージェント・データの扱いを公式ページで並べる"
description: "CursorとGitHub Copilotを、2026年11月2日に読んだ公式ページを根拠に比較する。CursorはX Subscriptionの週次の枠に移り、Copilotは月次のクレジットによる従量課金へ移った。Claude Opus 5.5の単価はどちらも入力4ドル・出力20ドルで同じ。違いは、他社モデルがプランの枠に入るか、クラウドエージェントがGitHubの外で動くか、既定でデータが学習に使われるか、そして親会社がどこかに表れる。"
lead: "AIコーディングツールを選ぶとき、かつての比較軸はエディタの体験とモデルの賢さだった。2026年11月の公式の料金表を横に置くと、景色は変わっている。CursorはSpaceX傘下でGrokやXと同じ購読に入り、CopilotはMicrosoft傘下でトークン課金へ移った。Claude Opus 5.5の単価は両者で一致する。同じモデルが同じ値段で買えるなら、差はどこに残るのか。プランの枠、エージェント、データ、親会社の4点から整理する。"
slugA: "cursor"
slugB: "github-copilot"
publishedAt: "2026-11-02"
updatedAt: "2026-12-22"
lastVerified: "2026-11-02"
sources:
  - label: "SpaceXSI公式: Cursor is now Grok Build（2026-11-30・Grok Buildへの改称）"
    url: "https://grok.com/news/cursor-is-now-grok-build"
    accessedAt: "2026-12-21"
  - label: "OpenAI公式: Our decision on Cursor following its acquisition by SpaceX（2026-08-28・12-02の新たな合意の追記を含む）"
    url: "https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/"
    accessedAt: "2026-12-21"
  - label: "Cursor公式: Pricing（X Subscriptionのプランと価格）"
    url: "https://cursor.com/pricing"
    accessedAt: "2026-11-02"
  - label: "Cursor公式ドキュメント: Models & Pricing"
    url: "https://cursor.com/docs/models-and-pricing"
    accessedAt: "2026-12-15"
  - label: "Cursor公式ドキュメント: Legacy Cursor plans（旧プランと対応表）"
    url: "https://cursor.com/docs/account/pricing/legacy-cursor-plans"
    accessedAt: "2026-11-02"
  - label: "Cursorヘルプ: What is The X Subscription?"
    url: "https://cursor.com/help/the-x-subscription/overview"
    accessedAt: "2026-11-02"
  - label: "Cursor公式: Data Use & Privacy Overview（2026-09-03更新）"
    url: "https://cursor.com/data-use"
    accessedAt: "2026-11-02"
  - label: "Cursorヘルプ: Privacy and data"
    url: "https://cursor.com/help/security-and-privacy/privacy"
    accessedAt: "2026-11-02"
  - label: "Cursor公式ドキュメント: Cloud Agents"
    url: "https://cursor.com/docs/cloud-agent"
    accessedAt: "2026-11-02"
  - label: "Cursor公式ドキュメント: Origin（Gitホスティング・アーリーベータ）"
    url: "https://cursor.com/docs/origin"
    accessedAt: "2026-11-02"
  - label: "Cursor公式ドキュメント: Bugbot"
    url: "https://cursor.com/docs/bugbot"
    accessedAt: "2026-11-02"
  - label: "Cursor公式ドキュメント: VS Code Migration"
    url: "https://cursor.com/docs/configuration/migrations/vscode"
    accessedAt: "2026-11-02"
  - label: "Cursor公式ブログ一覧（2026-08-14 Cursor is now a part of SpaceX）"
    url: "https://cursor.com/blog"
    accessedAt: "2026-12-15"
  - label: "CNBC: OpenAIがCursorへのモデル提供を終了すると発表（2026-08-29）"
    url: "https://www.cnbc.com/2026/08/29/openai-cursor-spacex-model-access.html"
    accessedAt: "2026-11-02"
  - label: "GitHub公式ドキュメント: Plans for GitHub Copilot"
    url: "https://docs.github.com/en/copilot/get-started/plans"
    accessedAt: "2026-11-02"
  - label: "GitHub公式ドキュメント: Usage-based billing for individuals"
    url: "https://docs.github.com/en/copilot/concepts/billing-and-usage/individuals/billing"
    accessedAt: "2026-11-02"
  - label: "GitHub公式ドキュメント: Usage-based billing for organizations and enterprises"
    url: "https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/billing"
    accessedAt: "2026-11-02"
  - label: "GitHub公式ドキュメント: Models and pricing"
    url: "https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing"
    accessedAt: "2026-11-02"
  - label: "GitHub公式ドキュメント: About GitHub Copilot Fusion"
    url: "https://docs.github.com/en/copilot/concepts/models/copilot-fusion"
    accessedAt: "2026-12-15"
  - label: "GitHub公式ドキュメント: About Copilot cloud agent"
    url: "https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent"
    accessedAt: "2026-11-02"
  - label: "GitHub公式ドキュメント: About third-party agents"
    url: "https://docs.github.com/en/copilot/concepts/agents/about-third-party-agents"
    accessedAt: "2026-11-02"
  - label: "GitHub公式ドキュメント: About Copilot code review"
    url: "https://docs.github.com/en/copilot/concepts/code-review/code-review"
    accessedAt: "2026-11-02"
  - label: "GitHub公式ドキュメント: Managing GitHub Copilot policies as an individual subscriber"
    url: "https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies"
    accessedAt: "2026-11-02"
  - label: "GitHub Community: FAQ on Copilot data use for model training"
    url: "https://github.com/orgs/community/discussions/188488"
    accessedAt: "2026-11-02"
  - label: "GitHub Changelog: Japanese Consumption Tax (JCT) on your GitHub Account（2024-08-01）"
    url: "https://github.blog/changelog/2024-08-01-japanese-consumption-tax-jct-on-your-github-account/"
    accessedAt: "2026-11-02"
  - label: "GitHub Blog: GitHub Copilot is moving to usage-based billing（2026-04-27）"
    url: "https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/"
    accessedAt: "2026-11-02"
  - label: "GitHub公式: Copilotのプラン比較ページ"
    url: "https://github.com/features/copilot/plans"
    accessedAt: "2026-11-02"
  - label: "GitHub公式ドキュメント: Hosting of models for GitHub Copilot"
    url: "https://docs.github.com/en/copilot/reference/ai-models/model-hosting"
    accessedAt: "2026-11-02"
  - label: "GitHub Blog: Updates to GitHub Copilot interaction data usage policy（2026-03-25）"
    url: "https://github.blog/news-insights/company-news/updates-to-github-copilot-interaction-data-usage-policy/"
    accessedAt: "2026-11-02"
  - label: "GitHub Changelog: MAI-Code-1-Flash available on more Copilot surfaces（2026-06-18）"
    url: "https://github.blog/changelog/2026-06-18-mai-code-1-flash-available-on-more-copilot-surfaces/"
    accessedAt: "2026-11-02"
  - label: "Microsoft IR: FY26 第4四半期 決算説明会（2026-07-29）"
    url: "https://www.microsoft.com/en-us/investor/events/fy-2026/earnings-fy-2026-q4"
    accessedAt: "2026-11-02"
  - label: "Grok Build公式ドキュメント: Models & Pricing（旧Cursorのモデル単価）"
    url: "https://docs.grok.com/build/agents-window/models-and-pricing"
    accessedAt: "2026-12-22"
  - label: "GitHub Changelog: Copilot code review: Max, Adaptive, security scans, and holiday discount（2026-12-15）"
    url: "https://blog.github.com/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/"
    accessedAt: "2026-12-22"
  - label: "Unite.AI: Cursor Traces Breach to Access Key Exposed by Fireworks AI（2026-11-13）"
    url: "https://www.unite.ai/cursor-traces-breach-to-access-key-exposed-by-fireworks-ai/"
    accessedAt: "2026-12-22"
  - label: "GitHub公式ブログ: GitHubの社内リポジトリへの不正アクセスの調査（2026-05-20公開、05-26更新）"
    url: "https://blog.github.com/security/investigating-unauthorized-access-to-githubs-internal-repositories/"
    accessedAt: "2026-12-22"
expires:
  - date: "2026-12-31"
    claim: "CopilotのFusionのモデル費用30%割引（12月31日までに延長）。終了後の扱いを確認する"
  - date: "2027-01-13"
    claim: "Copilotコードレビューの既定がBalancedであること（2027年1月14日にAdaptiveへ変わる予定）。変わったあとの記述に直す"
  - date: "2027-01-31"
    claim: "CopilotのPro・Pro+・Maxのフレックス枠は可変とされている。現在の枠と比較表を確認する"
---

[Cursor](/ja/articles/cursor)と[GitHub Copilot](/ja/articles/github-copilot)は、同じ棚に並べて比べられることが多い。ただし2026年に入って、両方の料金表が別の形へ作り変えられた。Copilotは6月に、リクエスト数からトークンへ課金の単位を移した。Cursorは10月に、新規の顧客にはGrokとXと同じ購読を販売する形になった。この記事は、両社の公式ページを2026年11月2日に読み、書かれている数字と条件を並べる。当サイトは両製品を長期間使い込んだ体験を書いているのではなく、公開されている料金表とドキュメントを突き合わせている。料金はこの数か月で大きく動いているので、契約の前に必ず公式ページを確認してほしい。

追記（2026-12-21）: Cursorは2026年11月30日に、SpaceXSIのコーディング製品とまとめられて**Grok Build**に改称された（SpaceXSIの公式ブログ）。旧cursor.comの料金ページとドキュメントは、grok.comとdocs.grok.comへ転送される。以下の比較は11月2日に読んだ内容で、名前はその時点のCursorのままにしている。

## 料金を並べる

:::fact
以下は、Cursorの料金ページとドキュメント、Copilotのドキュメント（いずれも2026-11-02閲覧）の内容を、当サイトが場面ごとに並べ直したものだ。価格はどちらも米ドルで、Cursorは税別と明記している。

| 項目 | Cursor（X Subscription） | GitHub Copilot |
| --- | --- | --- |
| 無料 | Free（Agent・Chatは制限付き） | Free（補完月2,000回、チャットとエージェントは自動選択の枠内） |
| 入門 | Plus 月8ドル（自社枠のモデルのみ、Cloud Agentsなし） | Pro 月10ドル（クレジット1,500） |
| 中位 | Premium 月30ドル（Plusの4倍） | Pro+ 月39ドル（クレジット7,000） |
| 高頻度 | Super 月100ドル（Plusの15倍）、Ultra 月200ドル（Plusの50倍） | Max 月100ドル（クレジット20,000） |
| チーム | 1席 月30・100・200ドル | Business 1席 月19ドル、Enterprise 1席 月39ドル |
| 枠の単位 | 週次の共有プール。Grokの利用と同じ枠 | 月次のクレジット。未使用分は繰り越さない |
| 枠に含まれるもの | Grok 4.7・4.6・4.5とComposer 2.5 | プランで使える全モデルをトークン単価で消費 |
| 他社モデル | 枠に含まれない。Premium以上でAPI価格、前払いクレジットから | クレジットの枠内で消費。超過分は予算を設定して追加 |
| 枠が尽きたら | 待つ、前払いクレジット、アップグレード | 待つ、追加の予算、差額でアップグレード |
| 法人の上乗せ | 対象の他社モデルに100万トークンあたり0.25ドル（Cursor Token Rate） | 上乗せの記載なし。クレジットは組織でプール |
| 補完 | Tabの扱いは下記 | 補完とNext Editはクレジットの外で、有料プランは無制限 |

年払いはCursorがPlus 80ドル、Premium 300ドル、Super 1,000ドル、Ultra 2,000ドルと案内している。Cursorの旧プラン（Hobby、Pro 月20ドル、Pro+ 月60ドル、Ultra 月200ドル、Teams Standard 1人月40ドル、Teams Premium 1人月120ドル）は既存の顧客には続くが、新規の顧客はX Subscriptionから始まる。旧プランのProなどには無制限のTabが含まれると書かれている。当サイトが読んだX Subscription側の案内には、Tabの扱いの明記を確認できなかった。

Copilotは法人のプランを、クレジットの価格に含める形で据え置き、Copilot accessでは席料0ドルまたは10ドルでトークンを最初から課金する形も用意している。消費税については、GitHubは2024年10月から、カードまたはPayPalで支払う日本のセルフサービス顧客に10%の消費税を課すと案内している。
:::

:::fact
同じモデルの単価を比べると、公開価格は一致している。CursorのModels & PricingとCopilotのModels and pricing（2026-11-02閲覧）の100万トークンあたりの米ドルを並べる。

| モデル | Cursor 入力／キャッシュ／出力 | Copilot 入力／キャッシュ／出力 |
| --- | --- | --- |
| Claude Opus 5.5 | 4／0.2／20 | 4／0.20／20 |
| Claude Fable 5.1 | 10／0.25／50 | 10／0.25／50 |
| Grok 4.7（標準のコンテキスト） | 2／0.5／6 | 2／0.50／6 |
| Composer 2.5 | 0.5／0.2／2.5 | 提供なし |
| MAI-Code-1.1-Flash | 掲載なし | 0.20／0.02／1.20 |

Cursorの自社枠のモデルの単価は、週次の枠を超えた場合に適用される。枠の内側では、モデルごとに異なる速度で枠を消費すると説明されている。

12月に両社のドキュメントを読み直しても（Grok Buildは12月21日、Copilotは12月10日時点の写し）、Claude Opus 5.5、Fable 5.1、Grok 4.7の単価は変わらず一致していた。どちらにもClaude Fable 5.2が8／0.20／40で加わっている。
:::

:::guess
同じAPI単価で買えるのであれば、両者の値段の差はトークンの単価ではなく、月額で何がついてくるかに表れるとみられる。Claude中心で使いたい人にとって、Copilotは月39ドルのPro+に70ドル分のクレジットが付くのに対し、Cursorは月30ドルの枠に他社モデルが入らず、前払いクレジットから別に払う。この比較だけならCopilotに分がある。一方、Grok 4.7やComposer 2.5を主に使うなら、Cursorの週次の枠がそのまま効き、量の面では旧プランの2倍以上とCursorは説明している。どちらが安いかは、使うモデルの比率でほぼ決まると考えられる。フレックス枠は可変とされているので、この差がいつまで続くかは保証されない。
:::

:::pull
単価が同じになったとき、料金の差はトークンではなく、月額の枠に誰のモデルが入っているかに移る。
:::

## モデルの選び方とルーティング

:::fact
Cursorのドキュメントによれば、Autoには費用重視のCost、バランスのBalance、知能重視のIntelligenceの3つがあり、個人プランはCostだけを持つ。Costは、どのモデルが応答しても自社枠のリクエストとして週次の枠から差し引かれる。TeamsとEnterpriseのCursor Routerは他社モデルも選ぶことがあり、その場合は前払いクレジットで支払う。

CopilotのFusionは、Single・Cascade・Critiqueの実行パターンをプロンプトごとに選び、StandardとHighとMaxの努力量を選べる。HighとMaxはPro+以上である。使ったモデルごとの標準料金を払い、有料プランには30%の割引がある（期限は当初の2026年11月30日から12月31日に延びた。2026-12-15確認）。Free・Studentは自動選択のみで、モデルは自分で選べない。Copilotのモデルの範囲はプランによって異なり、Claude Opus 5.5やGPT-5.6 SolはPro+以上である。
:::

:::fact
Cursor側では、OpenAIとの関係が動いている。CNBC（2026年8月29日）によれば、OpenAIは買収後にCursor経由の自社モデルの提供を終えると発表し、終了日として2026年11月12日を提案した。CursorのCEOは、OpenAIのモデルは利用トラフィックの約5%で、解決に向けて協議中だと述べた。2026年11月2日時点のCursorのドキュメントには、GPT-5.6系を含むOpenAIのモデルが引き続き掲載されており、旧世代のモデルの多くは既定で非表示とされている。OpenAIの発表に追記された経過によれば、OpenAIは11月12日に提供を一時的に延長し、12月2日にSpaceXと新たに合意した。新しい合意では、OpenAIのモデルを使い続けられ、Astraのモデルへのアクセスも広がる。

Copilotのプラン比較ページには、Anthropic、OpenAI、Microsoft、Google、xAI、Moonshotのモデルが並ぶ。Copilotの他社モデルにおける学習の扱いやホスティングは、公式のホスティングページに提供元ごとに書かれている。
:::

## エージェントとレビュー

:::fact
両社ともクラウド上でタスクを実行し、プルリクエストを返すエージェントを持つ。

| 項目 | Cursor Cloud Agents | Copilotのクラウドエージェント |
| --- | --- | --- |
| 利用できるプラン | Premium以上、Teams、Enterprise、旧有料プラン | Pro以上（Business・Enterpriseはポリシー次第） |
| 実行環境 | 隔離されたVM。スナップショットやDockerfileで環境を構成 | GitHub Actions、またはクラウドサンドボックス |
| 対応する置き場所 | GitHub、GitLab、Azure DevOps Services、Bitbucket Cloud | GitHubのみ |
| 複数リポジトリ | 変更した各リポジトリにPRを開ける | サンドボックスは組織内の複数リポジトリのセッションに対応。1タスクのPRは1本 |
| 時間の上限 | 当サイトが読んだ範囲に記載なし | Actionsは59分で延長不可 |
| 費用 | プランの枠を消費 | AIクレジットに加えて、Actionsまたはサンドボックスの計測 |
| 他社のエージェント | 掲載なし | ClaudeとCodexを公開プレビューで提供 |

コードレビューは、CursorではBugbotがPremium以上のプランに含まれ、CopilotではPro以上で使える。Copilotのレビューは、既定のBalancedで1回平均約1.5ドルが目安とされ、Actionsの分数が別途かかる。GitHubのChangelog（2026年12月15日）によれば、この既定は2027年1月14日に、プルリクエストごとに努力量を選ぶAdaptiveへ変わる。

Cursorはさらに、自社のGitホスティングOriginをアーリーベータで提供している。リポジトリの作成、GitHubからのミラー、プルリクエストの作成・レビュー・マージができるとされる。Copilotは逆に、GitHub以外のリポジトリには対応しないと明記している。
:::

:::guess
エージェントの比較で実際に効くのは、どこにコードを置いているかだとみられる。GitLabやBitbucketの利用者にとって、Copilotのクラウドエージェントは選択肢にならず、Cursorが先に候補に上がる。GitHubに置いている組織では、Copilotの権限・監査・Actionsの設定をそのまま使えることが強みになると考えられる。他社のエージェントを同じ画面で扱える点も、モデルの好みが割れるチームには意味があるだろう。一方でCursorのOriginは、エージェントの作業場所そのものを自社に寄せる試みとも読めるが、現時点ではアーリーベータである。
:::

## データと学習

:::fact
データの学習の扱いは、既定の設定と法人の扱いで整理できる。

| 項目 | Cursor | GitHub Copilot |
| --- | --- | --- |
| 個人の学習の設定 | Privacy Modeをオンにすると、Cursorは顧客データを学習に使わない。オフならコードベースデータやプロンプトなどを保存・学習に使う場合がある | Free・Pro・Pro+・Maxは、2026年4月24日からインタラクションデータを学習に使う場合がある。設定でDisabledにできる |
| 法人の既定 | Teamsは全メンバーで既定オン。Enterpriseも既定オン。管理者が強制できる | BusinessとEnterpriseの顧客データは学習に使わない |
| 第三者への送信 | Privacy Mode時は全提供元とゼロデータ保持の契約 | 提供元ごとの契約。第三者のモデル提供者には学習用データを共有しない |
| 例外 | ゼロデータ保持外のモデルは表示または管理者の許可が必要 | Claude Fable系はゼロデータ保持の既定の対象外。Student・無料の教員・有料組織のメンバーは学習の対象外 |

Cursorのヘルプは個人向けPrivacy Modeの既定を明記していない。CursorのPrivacy Modeは、Grok Botのような別の製品の扱いには及ばないとヘルプは説明している。
:::

:::guess
どちらの製品も、法人向けには「学習しない」を明確に打ち出し、個人向けには設定の確認を求める形に揃っている。個人のアカウントで業務のコードを扱う人は、CursorならPrivacy Mode、Copilotなら学習の設定を、契約の最初に確認するのが安全だと考えられる。X Subscriptionに移ると、Grok側の製品との関係も確認の範囲に入ると推測される。
:::

### 2026年に両社で起きた不正アクセス

:::fact
Unite.AI（2026-11-13）がCursorの事故報告として伝えたところでは、2026年10月、推論の委託先だったFireworks AIへの不正アクセスから、主に2025年のコーディングエージェントの記録が写し取られた。対象は、プライバシーモードを使っていない利用者の0.05%未満だという。GitHubは2026年5月18日、悪意のあるコードを仕込んだVS Codeの拡張機能によって従業員の端末が侵害されたことを検知した。公式ブログによれば、社内のリポジトリが持ち出されたが、顧客のリポジトリなど、社内のリポジトリの外にある顧客の情報に影響した証拠はない。
:::

:::guess
Cursorの件は、上の表の「Privacy Modeがオフなら保存する場合がある」という1行が、実際の被害の有無を分けたとみられる。GitHubの件は、エディタの拡張機能が入口になった。どちらを選んでも、学習の設定と、入れる拡張機能の2つは自分で決めておく価値があると考えられる。
:::

## どんな開発者にどちらが合いやすいか

ここからは、上の表を当サイトが読んだうえでの整理だ。優劣を付けるものではなく、使い方ごとに、どの行が効いてくるかを示す。

:::guess
- GitHubにコードを置き、ClaudeやGPTを主に使う個人は、Copilotの料金表が当てはまりやすいとみられる。Pro+は月39ドルで70ドル分のクレジットがあり、Opus 5.5も枠の中で消費できる。Visual Studio、JetBrains IDE、Eclipse、Xcodeでも使える。
- 補完中心で、エージェントはたまにしか使わない人は、Copilot Proの月10ドルが手頃と考えられる。補完はクレジットを消費しない。
- Grok 4.7やComposer 2.5を中心に、エディタの中でエージェントを動かしたい人は、Cursorの枠が効きやすいとみられる。Xの特典やGrokの製品を使う人なら、まとめる利点もある。ただしPlusにCloud Agentsは含まれず、Premium以上が必要になる。
- GitLab、Bitbucket、Azure DevOpsにコードを置くチームは、Cursor Cloud Agentsの対応範囲が決め手になりやすい。
- 既にGitHub Enterpriseを使う組織は、Copilotの席料とプール型のクレジット、ポリシー、監査ログの一体運用が利点になりそうだ。チームの席料だけを見ても、Business月19ドルはCursorのTeams最小の月30ドルを下回る。ただし枠の中身が違うので、席料だけの比較では判断できない。
- OpenAIのモデルに依存する業務があるCursor（Grok Build）利用者にとっては、12月2日の新しい合意で提供が続くことになった。ただし改称後の料金では他社のモデルはPremium以上でしか使えないため、プランと合わせて確かめたほうがよいと考えられる。
- 既存のCursorの旧プラン利用者は、切り替えが任意で、切り替えると戻れないとされている点に注意が必要だ。
:::

## なぜ料金表の形が違うのか

:::fact
[Cursorの解剖記事](/ja/articles/cursor)のとおり、CursorはVS Codeのコードベースを土台にしたエディタとして始まり、公式ブログの一覧によれば2026年8月14日にSpaceXの傘下に入ったと発表した。現在の料金ページは、購読の販売元をX Subscription Corpと記している。[Copilotの解剖記事](/ja/articles/github-copilot)のとおり、CopilotはGitHubの補完機能として始まり、GitHub自体は2018年にMicrosoftが買収を発表した。4月のブログは、プレミアムリクエストのモデルは持続できないとして従量課金へ移った理由を説明し、Microsoftの決算説明会（2026年7月29日）は、6月の変更後に利益率が四半期の中で改善したと述べた。
:::

:::guess
料金表の形の違いは、それぞれの会社が何を持っているかから来ているとみられる。Cursorの親会社はGPUとGrokを持つ。だから料金の中心は自社モデルの枠になり、他社モデルは枠の外でAPI価格になると考えられる。利用者を自社モデルへ寄せるほど、原価はグループの内側に収まる。枠が週次なのも、計算資源を平らに使う設計と読める。

GitHubの親会社はAzureと、独占ではないモデル群を持つ。GitHubが持つ最大の資産は、モデルではなくリポジトリとプルリクエストの場所だ。だからCopilotの料金は全モデルを1つのクレジットで買える形になり、Fusionと自社の軽量モデルで費用を下げ、他社のエージェントも自分の場所へ招き入れていると推測される。

もちろん両社は相手の領域に踏み込んでいる。CursorはOriginでGitホスティングへ、CopilotはCopilotアプリやCLIで手元の作業へ広がる。それでも料金表は、親会社が何で稼ぎたいかを映している。
:::

CursorとCopilotは、同じモデルを同じ単価で売りながら、別のものを月額で束ねている。Cursorは自社モデルと、エディタの中の体験と、X全体の購読を束ねる。CopilotはAPI単価のクレジットと、GitHubの中の仕事の流れを束ねる。選ぶ側が見るべきなのは、どちらのベンチマークが高いかより、自分がどのモデルを主に使い、コードをどこに置き、誰のデータの条件で働いているかだ。その3つが決まれば、2つの料金表のどの行を読めばよいかはおのずと決まる。
