---
service: "Obsidian"
title: "ファイルはアプリより長生きする — Obsidianが少人数で築いた「所有できるノート」"
description: "ローカルのMarkdownファイルにすべてを保存し、投資家を入れず、10人に満たないチームで世界的ノートアプリになったObsidian。File over appの思想と、無料本体+Sync/Publishの課金構造を解剖する。"
lead: "ノートアプリの主流がクラウドへ向かった10年に、Obsidianは逆を張った。データはただのMarkdownファイルとして手元に残り、運営は中身に触れられない。投資家ゼロ・10人に満たないチームがこの思想だけで世界的プロダクトを築いた構造を解剖する。"
category: productivity
tags: [markdown, local-first, electron, plugins, note-taking]
publishedAt: "2026-07-16"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://obsidian.md/"
vendor: "Obsidian"
origin: "CA"
heroTheme: "obsidian"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.0 }
techStack:
  - layer: "デスクトップアプリ"
    name: "Electron"
    confidence: confirmed
    evidence: "公式チェンジログにインストーラのElectron更新が継続的に記載（2026年11月12日のv1.15.1でElectron v43.8.9等）"
    evidenceUrl: "https://obsidian.md/changelog"
  - layer: "エディタエンジン"
    name: "CodeMirror"
    confidence: confirmed
    evidence: "公式チェンジログに更新記載（v1.13.1「Upgraded CodeMirror to the latest version」等）"
    evidenceUrl: "https://obsidian.md/changelog"
  - layer: "データ形式"
    name: "Local Markdown files"
    confidence: confirmed
    evidence: "公式の理念に「データは端末に保存され、運営からはアクセス不能」と明記"
    evidenceUrl: "https://obsidian.md/about"
  - layer: "拡張機構"
    name: "Community plugin API (JavaScript)"
    confidence: confirmed
    evidence: "公式のコミュニティプラグインディレクトリ"
    evidenceUrl: "https://obsidian.md/plugins"
  - layer: "同期"
    name: "Obsidian Sync (E2E encryption)"
    confidence: confirmed
    evidence: "料金ページにエンドツーエンド暗号化と版履歴を明記"
    evidenceUrl: "https://obsidian.md/pricing"
  - layer: "公式サイト配信"
    name: "Cloudflare / Fastly"
    confidence: confirmed
    evidence: "当サイトによるHTTPヘッダー観測（cf-ray と x-served-by: cache-nrt…/via: varnish が併存、2026-07-16。2026-09-28の再観測でも同じ）"
    evidenceUrl: "https://obsidian.md/"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Sync（端末の間の同期）", yearly: 48 }
    - { name: "Publish（1つのサイト）", yearly: 96 }
  note: "アプリそのものは、仕事で使っても無料。お金がかかるのは、同期と公開だけ。"
  sourceUrls:
    - "https://obsidian.md/pricing"
sources:
  - label: "Obsidian 公式サイト"
    url: "https://obsidian.md/"
    accessedAt: "2026-09-28"
  - label: "Obsidian About（チーム・理念・資金方針）"
    url: "https://obsidian.md/about"
    accessedAt: "2026-12-21"
  - label: "Obsidian Pricing（無料範囲・Sync/Publish/Catalyst/Commercial）"
    url: "https://obsidian.md/pricing"
    accessedAt: "2026-12-21"
  - label: "Obsidian Changelog（Electron/CodeMirror更新の一次記録）"
    url: "https://obsidian.md/changelog"
    accessedAt: "2026-12-21"
  - label: "Elastic Security Labs: Phantom in the vault（2026-04-14）"
    url: "https://www.elastic.co/security-labs/phantom-in-the-vault"
    accessedAt: "2026-12-22"
  - label: "Obsidian公式ヘルプ: Plugin security"
    url: "https://obsidian.md/help/plugin-security"
    accessedAt: "2026-12-22"
  - label: "Obsidian公式: プライバシー"
    url: "https://obsidian.md/privacy"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: Obsidian（2026-12-13確認）"
    url: "https://isittrainingonme.com/app/obsidian/opt-out/"
    accessedAt: "2026-12-22"
  - label: "GIGAZINE: Obsidianのプラグインの配布と審査の刷新（2026-05-13、英語版）"
    url: "https://www.gigazine.net/gsc_news/en/20260513-obsidian-plugin-future"
    accessedAt: "2026-12-23"
  - label: "Obsidian公式ブログ: Cure53とTrail of BitsによるSyncの監査（2026-05-13）"
    url: "https://obsidian.md/ja/blog/cure53-tob-sync-audits/"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "手元のノートと、初期設定のSync"
      use: none
    - name: "標準の暗号化を選んだSync"
      use: unstated
  note: "ノートは端末に保存され、会社は中身を読めない。外部のAIにつなぐプラグインを使うときは、つなぎ先の規約が当てはまる。"
  sourceUrls:
    - "https://obsidian.md/privacy"
    - "https://isittrainingonme.com/app/obsidian/opt-out/"
---

NotionやEvernoteが「クラウドにすべてを預ける」方向へ進んだ10年間、その逆——「すべてを手元のファイルに残す」——を選んで世界的プロダクトになったのがObsidianだ。VCの資金を一円も入れず、10人に満たないチーム（と1匹のオフィス猫）で運営されるこのノートアプリを解剖する。

## サービス解説

Obsidianは、ローカルのMarkdownファイルを「Vault」と呼ぶただのフォルダで管理するノートアプリだ。ノート同士を`[[リンク]]`でつなぎ、知識のネットワーク（グラフ）として育てられる。

:::fact
公式のAboutページによれば、創業は2020年、共同創業者はShida Li氏とErica Xu氏で、現CEOはSteph Ango（kepano）氏。同ページに掲載されているメンバーは7名（2026年12月21日時点。共同創業者2名、CEO、エンジニアリング担当3名、カスタマーサクセス担当1名）で、「100% supported by our users, not investors」と投資家資金に頼らない方針を明記している。掲げる原則は Yours / Durable / Private / Malleable / Independent の5つで、「データは端末に保存され、運営からはアクセス不能」とされる。アプリは個人・商用を問わず無料で使える。
:::

:::fact
ノートが手元のファイルであることは、AIの学習を考えるときにも効いてくる。公式のプライバシーのページは、データはすべて端末に保存され、サーバーには送らないと書いている。Syncも初期設定のエンドツーエンド暗号化なら、Obsidianのチームは中身を読めない。Is It Training on Me?（2026年12月13日確認）によれば、標準の暗号化を選んだ場合は会社が鍵を持ち、学習についての説明は公式の文書に見当たらない。外部のAIにつなぐプラグインを入れたときは、つなぎ先の規約が当てはまる。
:::

:::pull
アプリはいつか終わる。ファイルは残る——Obsidianの価値提案は、機能ではなく「所有」の再定義にある。
:::

::scorecard

## UX分析

ObsidianのUXは、一般的な「使いやすさ」の物差しでは測れない。

- **所有感がUXの核**。ノートはベンダーのDBのレコードではなく、自分のディスクの.mdファイルだ。サービス終了・値上げ・規約変更への不安が構造的に存在しないことが、道具への信頼＝長期利用を生む。
- **ローカルゆえの速度**。検索もリンクもグラフもオフラインで即時に動く。ネットワーク越しのノートアプリとの体感差は、ノートが数千件を超えたときに決定的になる。
- **可鍛性（Malleable）**。コミュニティプラグインとテーマで、タスク管理からZettelkastenまで自分専用の道具に組み替えられる。使い手が道具を育てるという、ソフトウェアでは希少な体験を提供する。
- **弱点は入口の急坂**。素のMarkdown、無数の設定、プラグインの海——初心者には「何をすればいいか分からない」道具でもある。クラウド同期が有料アドオンである点も、モバイル中心のライトユーザーには摩擦になる。

つまりObsidianは、万人向けの快適さを捨てて「道具を育てたい人」に全振りしたUXであり、その割り切りこそが熱量の高いコミュニティを作っている。

## 技術構成

::techstack

:::fact
デスクトップ版はElectron製で、エディタはCodeMirrorベース——いずれも公式チェンジログのアップデート記録（インストーラのElectron更新、CodeMirror更新）で確認できる。2026年12月21日時点の最新デスクトップ版は12月9日の1.16.1で、10月以降、Basesのカンバン表示（1.14）、Mermaid図の描画の刷新（1.15）、Web Clipperと同じ本文抽出エンジンDefuddleによるリーダー表示（1.16.0）、モバイル版のネイティブUI（1.16.0）などが加わった。同期アドオンのObsidian Syncはエンドツーエンド暗号化を明記しており、平文のノートが運営サーバーに置かれない設計だ。公式サイトは当サイトの観測でCloudflareとFastly（varnish/cache-nrt）の痕跡が併存していた。
:::

:::guess
データ形式が「ただのMarkdownファイル」であることは、技術選定というより事業戦略とみられる。ユーザーのスイッチングコストを意図的にゼロへ近づける（いつでも他のツールで開ける）ことで、ロックインの代わりに信頼で引き留める構造だ。プラグインAPIをJavaScriptで開放したことも、少人数の開発リソースという制約を、数千のコミュニティ開発者で補う leverage として機能していると推測される。
:::

## 自由に組み替えられる道具が、入口に使われるとき

:::fact
2026年4月14日、Elastic Security Labsは、Obsidianのプラグインを悪用して遠隔操作のマルウェア「PhantomPulse」を送り込む手口を公表した。金融や暗号資産の関係者を狙ったもので、投資会社を装ってLinkedInで近づき、Telegramのグループに誘い、共有の保管庫（Vault）にログインさせる。相手がコミュニティプラグインの同期を自分で有効にすると、正規のプラグイン「Shell Commands」に仕込まれた命令が、保管庫を開いたときに動く。Elasticによれば、Obsidianの欠陥を突いたものではなく、本来の機能を悪用している。保管庫の同期だけでプラグインが勝手に入ることはなく、観測した1件の侵入は途中で止められた。公式ヘルプによれば、Obsidianは初期状態でコミュニティプラグインを動かさない制限モードになっていて、有効にしたプラグインはパソコンのファイルを読み、ネットワークに接続し、別のプログラムを入れることまでできる。
:::

:::fact
この1か月後の2026年5月、Obsidianはプラグインの配り方を作り直した（GIGAZINE、2026-05-13、英語版）。2020年からの累計で4,000を超えるプラグインとテーマが作られ、ダウンロードは1億2,000万回を上回り、少人数の手作業の審査では追いつかなくなっていた。いまは提出のたびに、規約、コードの質、既知の脆弱性、マルウェアを自動で調べ、新しい版が出るたびにもやり直す。プラグインのページには安全性の採点が載る。通信やファイル、クリップボードを使うかどうかを示す表示も予定している。

同期サービスのSyncは、外部の会社に2回調べてもらった結果を公開している（公式ブログ、2026-05-13）。2024年10月に終えたCure53の監査では、中程度が1件、低いものが4件。2025年12月に終えたTrail of Bitsの監査では11件が見つかった。直したものは監査会社が確かめ、残した3件は、何が残っているかを文書に書いている。
:::

:::guess
プラグインがコマンドまで動かせる自由は、Obsidianを自分専用の道具にする力であり、同じ強さで悪用にも働く。他人から渡された保管庫では有効にしない、という一線が実用上の守りになるだろう。
:::

## ビジネスモデル

本体は無料のまま、選択的な課金だけで運営を成立させている。

:::fact
料金ページによれば、アプリ本体は個人・商用とも無料。有料はデバイス間同期のSync（年払いで月4ドル）、WebサイトとしてノートをホストするPublish（年払いで月8ドル/サイト）、ベータ早期アクセスのCatalyst（買い切り25ドル）、任意の商用ライセンス（ユーザーあたり年50ドル）で構成される。
:::

:::guess
この構造は「思想への共感がそのまま課金理由になる」設計とみられる。SyncとPublishは、ローカルファーストの弱点（マルチデバイス・共有）だけをピンポイントで補う機能であり、本体の無料性と競合しない。VC資金がないことは成長速度の制約である一方、「ユーザー以外に説明責任を負わない」という理念の担保として、むしろプロダクトの競争力に転化している。10人に満たないチーム規模から逆算すると、数十万人規模の課金ユーザーで十分に持続する損益構造と推測される。
:::

ファイルはアプリより長生きする。Obsidianは、AI時代にますます増える「自分の知識をどこに置くか」という不安に対して、最も保守的で、それゆえ最も先進的な答えを出したプロダクトだ。
