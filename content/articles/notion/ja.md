---
service: "Notion"
title: "「すべてはブロック」という賭け — Notionを1億人に届けた一枚岩のデータモデル"
description: "ドキュメントもデータベースもWikiも、すべてを「ブロック」1種類で表すNotion。2,000億ブロックを支えるPostgresシャーディング、S3+Hudi+Kafkaのデータレイク、フリーミアムからFortune 500へ広がるビジネス、2026年11月に公表した委託先経由のAIチャットの流出までを公式エンジニアリングブログから解剖する。"
lead: "ページも、箇条書きも、データベースの行も、Notionの中ではすべて同じ「ブロック」だ。プロダクトの柔軟性とエンジニアリングの複雑さを同時に生むこの設計判断が、どうやって1億ユーザー・2,000億ブロックまでスケールしたのか。公式エンジニアリングブログの一次情報で解剖する。"
category: productivity
tags: [note-taking, collaboration, block-editor, postgres, saas]
publishedAt: "2026-07-17"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://www.notion.com/"
vendor: "Notion Labs"
origin: "US"
heroTheme: "notion"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 5.0 }
revisions:
  - date: "2026-07-17"
    scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.5 }
    note: "初回解剖時点のスコア。評価額は2024年4月Forbes報道の100億ドル・ユーザー1億人（2024年9月公式発表）を根拠としていた。"
techStack:
  - layer: "データモデル"
    name: "Block model (every element in a single block tree)"
    confidence: confirmed
    evidence: "公式エンジニアリングブログに、テキスト・画像・DB行まで全てをブロックとしてPostgresに格納すると明記"
    evidenceUrl: "https://www.notion.com/blog/sharding-postgres-at-notion"
  - layer: "データベース"
    name: "PostgreSQL (application-level sharding)"
    confidence: confirmed
    evidence: "公式ブログ2本（2021シャーディング・2023再シャーディング）。ワークスペースIDをキーに32→96物理インスタンスへ無停止拡張と明記"
    evidenceUrl: "https://www.notion.com/blog/the-great-re-shard"
  - layer: "変更データキャプチャ"
    name: "Kafka + Debezium CDC"
    confidence: confirmed
    evidence: "公式データレイク構築記事（2024-07）にPostgresからの増分取り込み経路として明記"
    evidenceUrl: "https://www.notion.com/blog/building-and-scaling-notions-data-lake"
  - layer: "データレイク"
    name: "Amazon S3 + Apache Hudi + Apache Spark"
    confidence: confirmed
    evidence: "公式データレイク構築記事（2024-07）に、更新の多いワークロード向けにHudiでupsert・Sparkで大規模変換と明記"
    evidenceUrl: "https://www.notion.com/blog/building-and-scaling-notions-data-lake"
  - layer: "分析ウェアハウス"
    name: "Snowflake"
    confidence: confirmed
    evidence: "公式データレイク構築記事に下流の分析・レポート用途として明記"
    evidenceUrl: "https://www.notion.com/blog/building-and-scaling-notions-data-lake"
  - layer: "公式サイト配信"
    name: "Next.js / Vercel / Cloudflare"
    confidence: likely
    evidence: "当サイトのHTTPヘッダー実観測（x-powered-by: Next.js / x-vercel-id / cf-ray、2026-07-17。2026-10-19の再観測でも同じ3つを確認）。マーケティングサイト（notion.com）についての観測で、アプリ本体の構成とは別"
sources:
  - label: "Notion公式ブログ: Herding elephants — Postgresシャーディングの教訓（2021）"
    url: "https://www.notion.com/blog/sharding-postgres-at-notion"
    accessedAt: "2026-10-19"
  - label: "Notion公式ブログ: The Great Re-shard — 無停止での96インスタンス化（2023）"
    url: "https://www.notion.com/blog/the-great-re-shard"
    accessedAt: "2026-10-19"
  - label: "Notion公式ブログ: データレイクの構築とスケール（2024-07）"
    url: "https://www.notion.com/blog/building-and-scaling-notions-data-lake"
    accessedAt: "2026-10-19"
  - label: "Notion公式ブログ: 100 million of you — ユーザー1億人到達（2024-09）"
    url: "https://www.notion.com/blog/100-million-of-you"
    accessedAt: "2026-10-19"
  - label: "Forbes: $10B Productivity Startup Notion（2024-04・評価額と企業動向）"
    url: "https://www.forbes.com/sites/kenrickcai/2024/04/11/10-billion-productivity-startup-notion-wants-to-build-your-ai-everything-app/"
    accessedAt: "2026-10-19"
  - label: "Notion公式ブログ: GIC・Sequoia・Indexによる従業員株式売却（評価額110億ドル・2026-01）"
    url: "https://www.notion.com/blog/gic-sequoia-index-purchase-notion-shares"
    accessedAt: "2026-10-19"
  - label: "Forbes: Notion従業員株式売却、評価額110億ドルでAI成長を反映（2025-12）"
    url: "https://www.forbes.com/sites/annatong/2025/12/15/notion-kicks-off-employee-share-sale-at-11-billion-valuation-as-ai-accelerates-its-growth/"
    accessedAt: "2026-10-19"
  - label: "Notion公式ブログ: Introducing Notion AI for Work — AIをBusiness・Enterpriseプランに同梱（2025-05-13）"
    url: "https://www.notion.com/blog/notion-ai-for-work"
    accessedAt: "2026-10-19"
  - label: "Notion公式ヘルプ: What is Notion AI? FAQs（AIはBusiness・Enterpriseで利用可、Free・Plusは試用分のみ）"
    url: "https://www.notion.com/help/notion-ai-faqs"
    accessedAt: "2026-10-19"
  - label: "Notion公式: 料金プラン（プラン構成・AIの提供範囲・カスタムエージェントの従量課金）"
    url: "https://www.notion.com/pricing"
    accessedAt: "2026-12-23"
  - label: "CNBC: Notion rides AI boom to $500 million in annual revenue（2025-09・2021年10月のシリーズCで評価額100億ドル）"
    url: "https://www.cnbc.com/2025/09/18/notion-launches-ai-agent-as-it-crosses-500-million-in-annual-revenue.html"
    accessedAt: "2026-10-19"
  - label: "Notion公式ブログ: Notion AI more for less（2026-10-19）"
    url: "https://www.notion.com/blog/notion-ai-more-for-less"
    accessedAt: "2026-12-21"
  - label: "Notionヘルプ: Standard, Select & Notion credits: eligible features"
    url: "https://www.notion.com/help/standard-select-and-notion-credits-eligible-features"
    accessedAt: "2026-12-21"
  - label: "Notion公式: Fireworks AI incident（セキュリティ勧告、2026-11-12更新）"
    url: "https://www.notion.com/security/advisories/security-incident-involving-a-third-party-ai-vendor"
    accessedAt: "2026-12-22"
  - label: "BleepingComputer: Notion says Fireworks breach exposed customer AI chat transcripts（2026-11-11）"
    url: "https://www.bleepingcomputer.com/news/security/notion-says-fireworks-breach-exposed-customer-ai-chat-transcripts/"
    accessedAt: "2026-12-22"
  - label: "サイバーセキュリティ.com: Notion委託先への不正アクセスでAIチャットが流出し国内上場約20社に波及（2026年12月）"
    url: "https://cybersecurity-jp.com/news/120741"
    accessedAt: "2026-12-22"
  - label: "Notion公式ヘルプ: Notion AI security & privacy practices"
    url: "https://www.notion.com/help/notion-ai-security-practices"
    accessedAt: "2026-12-22"
  - label: "Matthias Frank: Notion無料プランのブロック上限と全プランのファイル容量上限（2026年12月）"
    url: "https://matthiasfrank.de/en/notion-updates/notion-free-plan-block-limit-for-one-person-workspaces-and-a-file-storage-limit-on-every-plan/"
    accessedAt: "2026-12-22"
  - label: "Fast Company: Notion’s AI pivot is alienating the users who made it popular（2026-12-07）"
    url: "https://fastcompany.com/91654035/notions-ai-pivot-is-alienating-the-users-who-made-it-popular"
    accessedAt: "2026-12-22"
  - label: "9to5Mac: NotionがメールアプリのNotion Mailを終了へ（2026-06-25、英語）"
    url: "https://9to5mac.com/2026/06/25/notion-shutting-down-its-ai-powered-email-client-including-mac-and-ios-apps/"
    accessedAt: "2026-12-23"
  - label: "Notionヘルプ: プランの変更（英語）"
    url: "https://www.notion.com/help/upgrade-or-downgrade-your-plan"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "すべてのプラン"
      use: off
  note: "初期設定では、NotionもAIの提供元も顧客のデータを学習に使わない。AIの提供元に内容が残る期間は、Free・Plus・Businessが30日以内、Enterpriseは大半のモデルで残らない。"
  sourceUrls:
    - "https://www.notion.com/help/notion-ai-security-practices"
incidents:
  - date: "2026-11-11"
    kind: "leaked"
    via: "Fireworks AI（AIの委託先）"
    summary: "Notion AIとの会話の記録が、管理者向けの分析機能のために残っていた場所から取得された。影響は全ワークスペースの1%未満。ページの本体は含まれない。日本の会社でも、従業員が書いた内容を通じて漏えいの発表が続いた。"
    advice: "対象の利用者には連絡が届いている。AIとの会話に鍵や個人の情報を書いていたら、鍵は作り直す。"
    sourceUrls:
      - "https://www.notion.com/security/advisories/security-incident-involving-a-third-party-ai-vendor"
      - "https://www.bleepingcomputer.com/news/security/notion-says-fireworks-breach-exposed-customer-ai-chat-transcripts/"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Plus", yearly: 120 }
    - { name: "Business", yearly: 240 }
  note: "1人分の料金。毎月払いにすると、最大で2割ほど高くなる。AIを制限なく使えるのはBusinessから。"
  sourceUrls:
    - "https://www.notion.com/pricing"
cancellation:
  plan: "有料プラン"
  ends: period-end
  refund: conditional
  note: "請求期間の終わりまで有料の機能が使える。返金は、月払いなら申し込みから3日以内、年払いなら30日以内にやめたとき。無料プランに戻ると、ファイルの容量はワークスペース全体で512MBになる。"
  sourceUrls:
    - "https://www.notion.com/help/upgrade-or-downgrade-your-plan"
---

ノート、Wiki、タスク管理、データベース。普通は別々のアプリになる機能を、Notionはたった1つの抽象——ブロック——で全部表現するという賭けに出た。この賭けはプロダクトの柔軟性として実を結んだ一方、エンジニアリングには「全ユーザーの全コンテンツが1種類の巨大なテーブルに集まる」という重い代償を課した。ローカルファイルに賭けた[Obsidian](/ja/articles/obsidian)とは正反対の道を選んだ、クラウド側の代表を解剖する。

## サービス解説

Notionは「オールインワン・ワークスペース」を掲げるコラボレーションツールだ。ページの中に文章もデータベースもカンバンも埋め込め、個人のメモから企業のナレッジベースまでを同じ道具でまかなう。

:::fact
公式ブログによれば、Notionは2024年にユーザー1億人に到達した。Forbes（2024年4月）は評価額100億ドルの企業として報じている。データ規模の一次情報もある——公式エンジニアリングブログは、Postgres上のブロック行が2021年初頭の200億から2024年には2,000億超・数百TB（圧縮後）に達したと明かしている。
:::

:::fact
広げた製品をたたむこともある。9to5Mac（2026-06-25）によれば、2025年4月に始めたメールアプリのNotion Mailは、2026年9月22日で終わると発表された。書き出さなかった下書きや送信予約はこの日に消え、メールそのものはGmailに残る。Notionが挙げた理由は「利用者の半数以上が、受信箱を開かずにメールを処理している」ことで、受信箱の画面ではなく、代わりに処理するエージェントに力を入れるとしている。
:::

:::fact
書いた内容がAIの学習に使われるかどうかについて、公式ヘルプ（2026年12月22日確認）は「初期設定では、NotionもAIの提供元も、顧客のデータをモデルの学習に使わない」と書き、提供元との契約でも禁じているとする。違いが出るのは、AIの提供元に内容が残る期間だ。Free、Plus、Businessでは30日以内に削除され、Enterpriseでは大半のモデルが応答の後に何も残さない。
:::

:::pull
プロダクトの言葉で「何でも作れる」は、エンジニアリングの言葉では「何が来るか予測できない」と同義だ。Notionのインフラ史はその翻訳作業の記録である。
:::

::scorecard

## UX分析

Notionの体験は「白紙の万能さ」と「白紙の途方もなさ」の間で揺れる。

- **ブロックが学習を転移させる**。箇条書きをトグルに、テキストをToDoに——1つの操作体系を覚えれば全機能に応用が効く。機能ごとにUIを覚え直す従来型スイートとの決定的な差だ。
- **データベースビューが「表計算の呪い」を解く**。同じデータをテーブル・カンバン・カレンダー・ギャラリーで見替えられる設計は、Excelを疑似DBとして使う文化への直接の回答になっている。
- **一方で自由度は導入コストとして跳ね返る**。白紙から始める負荷は高く、テンプレートギャラリーとコミュニティがその補助輪を担う。組織導入では「Notion職人」の存在が定着を左右しがちだ。
- **オフラインと動作速度は長年の弱点**。クラウド前提の設計は、ローカル完結の[Obsidian](/ja/articles/obsidian)のような即応性と可用性を構造的に持てない。ここはデータモデルの賭けの裏面だ。

## 技術構成

::techstack

:::fact
公式エンジニアリングブログによれば、Notionの全コンテンツはブロックとしてPostgreSQLに格納される。2021年にワークスペースIDをシャードキーとするアプリケーションレベルシャーディングで32物理インスタンス（480論理シャード）へ移行し、2023年には無停止で96物理インスタンスへ再シャーディングした。分析系は2024年に自前データレイクへ移行——PostgresからKafka+Debezium CDCで取り込み、S3上のApache Hudiでupsertを捌き、Sparkで変換、下流のSnowflakeで分析する。移行の動機として、480本のFivetranコネクタの運用負荷と「upsertの90%が更新」というNotion特有のワークロードが挙げられている。
:::

:::guess
マーケティングサイト（notion.com）はNext.js+Vercel+Cloudflareで配信されていることがヘッダーから観測できるが、アプリ本体（notion.so）はCloudflare越しで内部構成のヘッダーを出しておらず、公式ブログもアプリケーション層の言語やフレームワークには踏み込んでいない。ブロックモデルという単一の抽象は、AI機能にとっても好都合とみられる——構造が均質なため、検索・要約・エージェントの操作対象として扱いやすく、Notion AIの展開速度はこのデータモデルの配当と推測される。
:::

## 2026年11月に公表したAIチャットの流出

:::fact
Notionのセキュリティ勧告（2026年11月12日更新）によれば、Notion AIの一部のモデルを動かしていた外部の事業者Fireworks AIが不正アクセスを受け、そこにあったNotion AIのチャットの記録が第三者に取得された。対象は、管理者が利用状況を見るための「Insights」機能で使っていた記録で、影響を受けたのは全ワークスペースの1%未満。大半は、書いた人もワークスペースも分からない形だったという。Notionのシステム自体への侵入ではなく、ほかの機能への影響もないとしている。11月2日にFireworks AIから連絡を受け、翌日に接続を切り、4日までに預けていたデータを消した。最終的な対象が分かったのは8日で、9日に対象の利用者へ連絡した。その後、Insightsを止め、記録の中に見つかったNotionのAPIキーを無効にし、他社のキーは発行元へ知らせた。
:::

:::fact
BleepingComputer（2026-11-11）によれば、Fireworks AIはNotionのデータを保存しない契約（ゼロデータ保持）を結んでいたと、Notionは説明している。サイバーセキュリティ.comが日本経済新聞の報道として伝えたところでは、12月10日までに、漏えいやその可能性を発表した日本の上場企業は約20社にのぼる。キリンホールディングス、セイコーエプソン、メルカリなどが公表し、キリンの場合は従業員や採用の応募者など計260名の氏名や連絡先が含まれていた。
:::

:::guess
ブロックという1つの形に社内の知識を集め、それをAIに読ませる強みは、AIに話しかけた内容がどこに残るかという弱みと表裏だとみられる。流出したのはページの本体ではなく、管理者向けの分析機能のために外部の事業者へ残っていた会話だった。利用者から見れば、契約書の「保存しない」という一文より、どの機能が何をどこへ送るかの方が、守りの強さを決めると推測される。
:::

## ビジネスモデル

Notionの収益はフリーミアムSaaSの教科書に、ボトムアップ導入という現代的なひねりを加えたものだ。

:::fact
個人向けは無料プランがあり、有料はPlus・Business・Enterpriseの段階制。AI機能は長く追加課金のアドオンだったが、公式ブログ（2025年5月13日）によれば「Notion AI for Work」でBusiness・Enterpriseプランに同梱され、Businessは1ユーザー月額20ドルからになった。公式ヘルプも「Notion AIはBusinessとEnterpriseプランで利用できる」とし、Free・Plusは試用分の回答に限られる。

公式ブログ（2026年10月19日）によれば、BusinessとEnterpriseの席には毎月、Notionがモデルを選ぶ作業に使うStandardクレジット1,500と、利用者がモデルを選ぶ作業と自分のカスタムエージェントに使うSelectクレジット500が付くようになり、既存の顧客は11月2日にこの仕組みへ移った。カスタムエージェントは、先にクレジットを買わなくても毎月のSelectクレジットで試せるようになった。

ヘルプによれば、席の枠を使い切ると、その種類の機能は翌月まで止まるが、ワークスペースの所有者が許可すれば、ワークスペースで買うNotionクレジットで続けられ、Notion MCPとAPIからの通常の読み書きはクレジットを使わない。料金ページ（2026年12月21日確認）でも、Businessは1席月20ドル（年払い）のままだ。公式発表の1億ユーザーという規模が、このファネルの入口になっている。
:::

:::fact
【**定点観測 2026-07-17**】Notion公式ブログ（2026年1月）によれば、GIC（新規）・Sequoia Capital・Index Ventures（既存）が参加する約2億7,000万ドルの従業員株式売却（tender offer）を評価額110億ドルで実施した。評価額の更新は2021年10月のシリーズC（2億7,500万ドル調達・評価額100億ドル）以来で、CNBC（2025年9月）はこれを最後に外部資金調達をしていないと報じている。同ブログは「ARRの50%超がAI対応顧客からのもので、その比率は過去1年で2倍以上になった」と明かしている。Forbes（2025年12月）は年間経常収益（ARR）が2025年末までに6億ドルを超えたと報じた。初回解剖時（2024年4月Forbes報道の評価額100億ドル）にはなかった、AI収益比率という定量的な裏付けが加わったため、ビジネス軸のスコアを4.5→5.0に更新する。
:::

:::fact
個人が無料で使える範囲は、2026年11月に狭くなった。Notionの更新を追うMatthias Frankのまとめによれば、11月23日以降に1人で作った無料のワークスペースは、作れるブロックが合計5,000個までになった。消しても個数は戻らず、上限に達すると3日の猶予の後、今ある内容の閲覧や編集はできても、新しいブロックは足せない。それより前に作ったワークスペースと有料プランには、個数の上限がない。ファイルの合計容量も全プランで決められ、公式の料金ページ（2026年12月22日確認）では無料が512MB、Plusが256GBから、Businessが512GBから。Fast Company（2026年12月7日）は、古い無料のワークスペースを無制限のまま保つとは、Notionが約束していないと伝えている。
:::

訂正（2026年10月19日）。初版では直前の評価額100億ドルを2022年のものとしていたが、CNBC（2025年9月）とForbes（2025年12月）はいずれも2021年10月のシリーズCの評価額としており、本文を改めた。

:::guess
典型的な浸透経路は「個人が無料で使い始める→チームに持ち込む→情報資産が蓄積して離脱コストが上がる→全社契約」というボトムアップ型で、コンテンツが増えるほど乗り換えが難しくなるデータ重力そのものがロックイン装置として働く。AI機能を追加課金から上位プランへの同梱に切り替えた値付けは、蓄積された社内ナレッジを推論の文脈として使えるNotionの位置取りをプランのアップグレードとして収益化する動きであり、「ワークスペース」から「社内知識のインターフェース」への転換を狙っているとみられる。ARRの過半をAI対応顧客が占めるという構図は、この転換がすでに数字として実現しつつあることを示している。
:::

すべてをブロックにするという2013年由来の設計判断は、プロダクトの柔軟性・インフラの難易度・AI時代の適合性という三つの顔で同じ会社を規定し続けている。Notionは、初期のデータモデル設計がその後の10年を決めるという意味で、ソフトウェア設計の教材そのものだ。
