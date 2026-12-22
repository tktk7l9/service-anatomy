---
title: "預かるノート、預からないノート — NotionとObsidianを分けた「データの置き場所」という一点"
description: "すべてをブロックとして自社のPostgresに預かるNotionと、すべてをMarkdownファイルとして端末に残すObsidian。同じノートアプリでありながら正反対を選んだ2社を、両記事の構造化データから比較解剖する。共有技術はたった1つ——それも製品の外側だった。"
lead: "Notionはノートを預かることで1億ユーザーのSaaSを建て、Obsidianは預からないことを理念に10人に満たないチームで世界的プロダクトを築いた。両記事のtechStackを突き合わせると、重なった技術は1つだけ——それはノートを支える技術ではなく、両社の公式サイトを配信するCDNだった。"
slugA: "notion"
slugB: "obsidian"
publishedAt: "2026-07-21"
updatedAt: "2026-12-22"
lastVerified: "2026-12-21"
sources:
  - label: "Notion公式ブログ: Herding elephants — 全要素をブロックとしてPostgresに格納（2021）"
    url: "https://www.notion.com/blog/sharding-postgres-at-notion"
    accessedAt: "2026-07-21"
  - label: "Notion公式ブログ: The Great Re-shard — 無停止での96インスタンス化（2023）"
    url: "https://www.notion.com/blog/the-great-re-shard"
    accessedAt: "2026-07-21"
  - label: "Notion公式ブログ: 100 million of you — ユーザー1億人到達（2024-09）"
    url: "https://www.notion.com/blog/100-million-of-you"
    accessedAt: "2026-07-21"
  - label: "Notion公式ブログ: GIC・Sequoia・Indexによる従業員株式売却（評価額110億ドル・2026-01）"
    url: "https://www.notion.com/blog/gic-sequoia-index-purchase-notion-shares"
    accessedAt: "2026-09-28"
  - label: "Obsidian About（チーム規模・理念・資金方針）"
    url: "https://obsidian.md/about"
    accessedAt: "2026-12-21"
  - label: "Obsidian Pricing（SyncのE2E暗号化・課金構造）"
    url: "https://obsidian.md/pricing"
    accessedAt: "2026-12-21"
  - label: "Notion公式: Fireworks AI incident（セキュリティ勧告、2026-11-12更新）"
    url: "https://www.notion.com/security/advisories/security-incident-involving-a-third-party-ai-vendor"
    accessedAt: "2026-12-22"
  - label: "Elastic Security Labs: Phantom in the vault（2026-04-14）"
    url: "https://www.elastic.co/security-labs/phantom-in-the-vault"
    accessedAt: "2026-12-22"
  - label: "Matthias Frank: Notion無料プランのブロック上限と全プランのファイル容量上限（2026年12月）"
    url: "https://matthiasfrank.de/en/notion-updates/notion-free-plan-block-limit-for-one-person-workspaces-and-a-file-storage-limit-on-every-plan/"
    accessedAt: "2026-12-22"
---

[Notion](/ja/articles/notion)と[Obsidian](/ja/articles/obsidian)は、どちらも「ノート」を扱う。カテゴリは同じ生産性ツールで、タグにはどちらもnote-takingが付いている。だが両記事のtechStackを機械的に突き合わせると、重なった技術は1つだけだった——Cloudflare。それもノートを支える技術ではなく、両社の公式サイトを配信する層で観測されたものだ。同じものを扱う2つのプロダクトが、技術の中身ではほぼ完全にすれ違っている。

:::fact
Notionはテキストも画像もデータベースの行も、すべてを「ブロック」として自社のPostgresに格納する。シャーディングは2021年に32インスタンスで始まり、2023年には無停止で96インスタンスへ拡張され、2024年9月にはユーザー1億人到達を公式発表した。Obsidianは逆に、ノートをローカルのMarkdownファイルとして端末に保存し、公式サイトに「データは端末に保存され、運営からはアクセスできない」と明記する。公式Aboutページに掲載されているメンバーは7名（2026年9月28日時点）で、外部投資家を入れない方針も公式に掲げる。なお両記事のtechStackで唯一共有と判定されたCloudflareは、どちらも公式サイト配信層の観測であり（Notion側は当サイトのヘッダー実観測に基づくlikely。2026年9月28日の再観測でも両サイトでcf-rayヘッダーを確認）、製品本体の構成ではない。
:::

:::pull
両記事で唯一重なった技術は、ノートを支える何かではなく、会社の看板を配信するCDNだった。同じ市場にいる2社が、技術的にはほぼ別の産業を営んでいる。
:::

## 「預かる」が生む技術、「預からない」が生む技術

Notionの技術リストを眺めると、その大半が「他人のデータを預かる」ことから発生している。Postgresのアプリケーションレベルシャーディング、Kafka+DebeziumのCDC、S3+Hudi+Sparkのデータレイク、Snowflakeの分析基盤——どれも膨大なブロックを預かり続けるための装置だ。2度のシャーディングを無停止でやり遂げた公式ブログの記録は、預かるという選択の技術的コストを正直に見せている。

Obsidianの技術リストにはサーバーサイドがほとんど登場しない。Electron、CodeMirror、コミュニティプラグインAPI——すべてアプリの中身であり、データは最初からユーザーの手元にある。同期（Sync）は有料サービスとして提供されるが、エンドツーエンド暗号化で「運営が読めない」形に限定されている。預からないという選択を、課金機能ですら崩していない。

:::guess
10人に満たないチーム規模は、この設計の帰結とみられる。預からなければ、スケールに比例して膨らむサーバーサイドの複雑さが発生せず、組織を大きくする理由そのものが生まれにくい。逆にNotionは、預かるからこそ全文検索・共同編集・AIといった「データを横断する価値」を作れる。データの置き場所の選択が、提供できる価値の種類と組織の形まで、同時に決めていたとみられる。
:::

訂正（2026年9月28日）。初版ではObsidianのチームを「約10人」と書いていたが、公式Aboutページに掲載されているメンバーは2026年9月28日時点で7名（共同創業者2名、CEO、エンジニアリング担当3名、カスタマーサクセス担当1名）だった。本文の人数の記述を、この掲載に合わせて改めた。両記事のtechStackで共有される技術がCloudflareの1つだけという照合結果は、同日の再観測でも変わっていない。2026年12月21日に再確認した際も、Aboutページの掲載は同じ7名で（ほかに事務所の猫が載っている）、「投資家ではなく利用者に100%支えられている」という記述と、Syncのエンドツーエンド暗号化（AES-256）の説明も変わっていなかった。

## 2026年に起きた事故も、置き場所の通りだった

:::fact
Notionのセキュリティ勧告（2026年11月12日更新）によれば、Notion AIの一部のモデルを動かしていた外部の事業者Fireworks AIが不正アクセスを受け、そこにあったNotion AIのチャットの記録が第三者に取得された。影響を受けたのは全ワークスペースの1%未満で、Notionのシステムそのものへの侵入ではないとしている。一方、Elastic Security Labsは2026年4月14日、Obsidianの共有の保管庫（Vault）に相手を招き入れ、コミュニティプラグインに仕込んだ命令を動かす手口を公表した。Obsidianの欠陥を突いたものではなく、相手がプラグインの同期を自分で有効にしたときに成り立つ。
:::

:::guess
預かる側の事故は、預けた先のさらに先にいる事業者で起き、利用者には防ぐ手立てがほとんどなかった。預からない側の攻撃は利用者の端末を狙い、最後の一押しは利用者自身の操作だった。どちらが安全かというより、何かあったときに頼れるのが会社の対応か、自分の注意かが、置き場所によって入れ替わるとみられる。
:::

## ビジネスモデルは置き場所に従う

Notionはフリーミアムからエンタープライズへ広がる典型的なSaaSで、2026年1月には評価額110億ドルでの従業員株式売却を公式発表した。VC資本で成長を買い、預かったデータを軸に企業契約を積み上げる王道を歩いている。

Obsidianは本体を無料で配り、SyncとPublishという「ローカルであることの不便の解消」だけを売る。外部投資家はいない。ユーザー数もARRも公表していない。

Notionの無料プランには、2026年11月23日以降に1人で作ったワークスペースから、ブロック合計5,000個、ファイル合計512MBの上限が付いた。Obsidianの本体は、ノートを利用者の端末に置くので、会社が容量に線を引く場面がそもそもない。預かる側は置き場所の費用を払い続けるので、無料の範囲に線を引く必要がある。

:::guess
この対比は、スイッチングコストの設計の違いとして読めるとみられる。Notionはデータを預かる構造上、離脱には移行作業が伴い、それが企業向けの単価と契約の継続性を支えている。ObsidianのデータはただのMarkdownファイルであり、明日アプリを捨てても何も失われない——公式が掲げる「file over app」は、スイッチングコストを意図的に放棄する宣言でもある。縛れない代わりに信頼を売る商売は、投資家への成長の約束と両立しにくい。投資家ゼロという資金方針は理念であると同時に、このビジネスモデルの必然だったとみられる。
:::

NotionとObsidianの対決は、機能比較表では捉えられない。2社を分けたのは機能ではなく、ノートを誰が預かるかという一点であり、そこからエンジニアリングも、組織の規模も、課金の形も、ほぼすべてが導かれている。共有技術が会社サイトの配信層の1つだけだったという計測結果は、同じ「ノート」という言葉の下に、預かる産業と預からない産業という2つの別の産業があることを示している。
