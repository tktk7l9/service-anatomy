---
service: "Herdr"
title: "画面を読むのをやめ、報告だけを信じる — 端末の中の道具だったHerdrが、デスクトップとスマホのアプリに作り直された2か月"
description: "コーディングエージェントを端末ごと常駐サーバーに預けるオープンソースのツール、Herdr。2026年10月末に、新しい常駐プログラム herdr-core とデスクトップアプリを公開し、11月にはiPhone・iPad・Android版も出した。3月に始まった端末版（Herdr TUI）は、別の系統として残っている。画面の文字から状態を推測する設計から、プログラムの報告だけを使う設計への転換、計測の扱い、600万ドルの調達と、姿を消した「Herdr Cloud」のページまでを、公開リポジトリと公式の資料から解剖する。"
lead: "ノートPCを閉じたら、6時間走らせていたエージェントが止まっていた——Herdrはこの1点から始まった。答えはtmuxと同じ「サーバーが端末を持ち、画面はあとから付け外しする」構造で、そこに、どのエージェントが止まっているのかを画面から読み取る層を足した。半年あまりあと、Herdrはその層を作り直した。新しいHerdrは画面を読まず、プログラムが自分で報告したことだけを信じる。何が変わり、何が残ったのかを、公開されている資料とソースコードだけで確かめる。当サイトは実機での試用はしていない。"
category: dev-tool
tags: [ai, terminal, rust, open-source, developer-tools]
publishedAt: "2026-10-01"
updatedAt: "2026-12-24"
lastVerified: "2026-12-22"
serviceUrl: "https://herdr.dev/"
vendor: "Herdr, Inc."
origin: "TR"
heroTheme: "herdr"
scores: { product: 4.0, ux: 4.0, tech: 4.0, business: 2.5 }
techStack:
  - layer: "実装言語"
    name: "Rust"
    confidence: confirmed
    evidence: "公開リポジトリ herdrdev/herdr の主言語はRust（GitHub APIの言語別バイト数で約94%）。READMEも「Rustの単一バイナリ、Electronなし」と明記"
    evidenceUrl: "https://github.com/herdrdev/herdr"
  - layer: "新しい常駐プログラム"
    name: "herdr-core (hc)"
    confidence: confirmed
    evidence: "公開リポジトリ herdrdev/herdr-core のREADMEが、離れたあとも生き続ける端末の中でプログラムとエージェントを動かすもので、自分では何も描かないと説明している。Rust製で、最新の版は2026年12月1日の0.1.23"
    evidenceUrl: "https://github.com/herdrdev/herdr-core"
  - layer: "状態の報告"
    name: "OSC 7501 (Program Status Protocol)"
    confidence: confirmed
    evidence: "herdr-core のREADMEに、状態はOSC 7501で報告されたものを保存するだけで、画面の文字から推測せず、エージェントの種類も見分けないと明記"
    evidenceUrl: "https://github.com/herdrdev/herdr-core"
  - layer: "herdr-coreのAPI"
    name: "JSON-RPC 2.0 / OpenRPC"
    confidence: confirmed
    evidence: "リポジトリの schema/README.md に、接続は1行1メッセージのJSON-RPC 2.0で始まり、API全体を1つのOpenRPC文書として公開しているとある。段階は「preview」"
    evidenceUrl: "https://github.com/herdrdev/herdr-core/blob/master/schema/README.md"
  - layer: "デスクトップアプリの画面"
    name: "GPUI"
    confidence: confirmed
    evidence: "公開リポジトリ herdrdev/herdr-app のCargo.toml（v0.1.21）の依存に gpui（gpui-pre 0.3.14）がある"
    evidenceUrl: "https://github.com/herdrdev/herdr-app/blob/master/Cargo.toml"
  - layer: "デスクトップアプリの拡張"
    name: "QuickJS (JavaScript mods)"
    confidence: confirmed
    evidence: "リポジトリ内のクレート herdr-shell のCargo.tomlが、GPUI用のスクリプト可能な拡張の実行環境と名乗り、スクリプトエンジンの実装はQuickJSだけだと注記している"
    evidenceUrl: "https://github.com/herdrdev/herdr-app/blob/master/crates/herdr-shell/Cargo.toml"
  - layer: "TUIの描画"
    name: "ratatui / crossterm"
    confidence: confirmed
    evidence: "v0.9.3のCargo.tomlの依存に ratatui 0.30 と crossterm 0.29 がある"
    evidenceUrl: "https://raw.githubusercontent.com/herdrdev/herdr/v0.9.3/Cargo.toml"
  - layer: "端末エミュレーション"
    name: "libghostty-vt (vendored)"
    confidence: confirmed
    evidence: "端末版のリポジトリ内のクレート crates/ghostty-vt のCargo.tomlが、自らを「Herdrが同梱するlibghostty-vtへのバインディング」と説明している。デスクトップアプリも、同じライブラリへのバインディング ghostty-sys を持つ"
    evidenceUrl: "https://github.com/herdrdev/herdr/blob/v0.9.3/crates/ghostty-vt/Cargo.toml"
  - layer: "PTY"
    name: "portable-pty (vendored) / ConPTY on Windows"
    confidence: confirmed
    evidence: "Cargo.tomlが portable-pty 0.9.0 を固定し、リポジトリ内の vendor/portable-pty に差し替えている。Windowsについては公式ドキュメントがConPTYを使うと明記"
    evidenceUrl: "https://raw.githubusercontent.com/herdrdev/herdr/v0.9.3/Cargo.toml"
  - layer: "非同期ランタイム"
    name: "tokio"
    confidence: confirmed
    evidence: "v0.9.3のCargo.tomlの依存に tokio 1（rt-multi-thread・process・io-util ほか）がある"
    evidenceUrl: "https://raw.githubusercontent.com/herdrdev/herdr/v0.9.3/Cargo.toml"
  - layer: "端末版の制御API"
    name: "NDJSON over Unix domain socket / Windows named pipe"
    confidence: confirmed
    evidence: "公式ドキュメント（Socket API）に、ローカルソケット上の改行区切りJSONで、UnixではUnixドメインソケット、Windowsでは名前付きパイプだと明記。スキーマは herdr api schema で出力できる"
    evidenceUrl: "https://herdr.dev/docs/socket-api/"
  - layer: "サーバーの無停止更新"
    name: "PTY master FD transfer via SCM_RIGHTS"
    confidence: confirmed
    evidence: "公式ブログ（2026-05-27）に、旧サーバーがPTYマスターのファイルディスクリプタを複製し、非公開のUnixソケット経由で新サーバーへ渡すと明記。ドキュメント上は herdr update --handoff の実験的機能"
    evidenceUrl: "https://herdr.dev/blog/live-updates-without-killing-your-terminal-processes/"
  - layer: "マシン間の接続"
    name: "SSH (OpenSSH)"
    confidence: confirmed
    evidence: "公式ドキュメントに、保存したSSHマシンを1つの画面に並べること、SSH圧縮を要求すること、OpenSSHの接続を共有することが書かれている"
    evidenceUrl: "https://herdr.dev/docs/connecting-machines/"
  - layer: "配布"
    name: "GitHub Releases / install.sh / Homebrew / mise / Nix"
    confidence: confirmed
    evidence: "公式ドキュメントに、インストールスクリプト・Homebrew・mise・Nix・手動ダウンロードの各手順がある。GitHub Releasesには Linux（x86_64 / aarch64）・macOS（x86_64 / aarch64）・Windows（x86_64）のバイナリが付く"
    evidenceUrl: "https://herdr.dev/docs/install/"
  - layer: "ドキュメントサイト"
    name: "Astro / Starlight"
    confidence: confirmed
    evidence: "当サイトの実観測（2026-10-01 UTC）で、herdr.dev/docs/ のHTMLに generator のメタタグとして Astro v5.18.1 と Starlight v0.36.3 が出力されていた"
    evidenceUrl: "https://herdr.dev/docs/"
  - layer: "サイトの配信"
    name: "Cloudflare"
    confidence: likely
    evidence: "当サイトの実観測（2026-10-01 UTC）で、herdr.dev の応答ヘッダーは server: cloudflare と cf-ray を返し、ネームサーバーも ns.cloudflare.com だった。Cloudflareのどの製品で配信しているかは公式の明言が見当たらない"
sources:
  - label: "Herdr公式サイト（トップページ・FAQ）"
    url: "https://herdr.dev/"
    accessedAt: "2026-12-22"
  - label: "Herdr公式サイト: Herdr TUI"
    url: "https://herdr.dev/tui/"
    accessedAt: "2026-12-22"
  - label: "Herdr公式サイト: Herdr for iPhone, iPad and Android"
    url: "https://herdr.dev/mobile/"
    accessedAt: "2026-12-22"
  - label: "GitHub: herdrdev/herdr-app（README・変更履歴・Cargo.toml）"
    url: "https://github.com/herdrdev/herdr-app"
    accessedAt: "2026-12-22"
  - label: "GitHub: herdrdev/herdr-app の docs/security.md（計測・更新・拡張の権限）"
    url: "https://github.com/herdrdev/herdr-app/blob/master/docs/security.md"
    accessedAt: "2026-12-24"
  - label: "GitHub: herdrdev/herdr-core（README・変更履歴・Cargo.toml）"
    url: "https://github.com/herdrdev/herdr-core"
    accessedAt: "2026-12-22"
  - label: "GitHub: herdrdev/herdr-core の docs/security.md（信頼の境界）"
    url: "https://github.com/herdrdev/herdr-core/blob/master/docs/security.md"
    accessedAt: "2026-12-24"
  - label: "DevelopersIO: herdrのデスクトップアプリとherdr-coreを試す（第三者の試用記事、2026-11-04）"
    url: "https://dev.classmethod.jp/en/articles/reona-herdr-app-herdr-core/"
    accessedAt: "2026-12-22"
  - label: "Herdr公式: agent-guide.md（エージェント向けガイド）"
    url: "https://herdr.dev/agent-guide.md"
    accessedAt: "2026-10-02"
  - label: "Herdr公式ドキュメント: Concepts"
    url: "https://herdr.dev/docs/concepts/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式ドキュメント: Agents"
    url: "https://herdr.dev/docs/agents/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式ドキュメント: Integrations"
    url: "https://herdr.dev/docs/integrations/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式ドキュメント: Session state and restore"
    url: "https://herdr.dev/docs/session-state/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式ドキュメント: How to work with Herdr"
    url: "https://herdr.dev/docs/how-to-work/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式ドキュメント: Connecting machines"
    url: "https://herdr.dev/docs/connecting-machines/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式ドキュメント: Agent automation"
    url: "https://herdr.dev/docs/agent-automation/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式ドキュメント: Socket API"
    url: "https://herdr.dev/docs/socket-api/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式ドキュメント: Plugins"
    url: "https://herdr.dev/docs/plugins/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式ドキュメント: Marketplace"
    url: "https://herdr.dev/docs/marketplace/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式ドキュメント: Install Herdr"
    url: "https://herdr.dev/docs/install/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式ドキュメント: Windows support"
    url: "https://herdr.dev/docs/windows-beta/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式: Compare（他ツールとの比較表）"
    url: "https://herdr.dev/compare/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式: Herdr Cloud（10月1日はウェイトリスト、12月22日はトップページと同じ内容）"
    url: "https://herdr.dev/cloud/"
    accessedAt: "2026-12-22"
  - label: "Herdr公式ブログ: Herdr is joining Y Combinator. The runtime stays open.（2026-08-06）"
    url: "https://herdr.dev/blog/herdr-is-joining-y-combinator/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式ブログ: Herdr raised a $6M seed. We're hiring.（2026-09-08）"
    url: "https://herdr.dev/blog/herdr-raised-a-seed/"
    accessedAt: "2026-10-02"
  - label: "Herdr公式ブログ: Connecting the machines（2026-09-07）"
    url: "https://herdr.dev/blog/connecting-the-machines/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式ブログ: Ten agents, three clients, 95% less CPU（2026-08-03）"
    url: "https://herdr.dev/blog/ten-agents-three-clients-95-percent-less-cpu/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式ブログ: Live updates without killing your terminal processes（2026-05-27）"
    url: "https://herdr.dev/blog/live-updates-without-killing-your-terminal-processes/"
    accessedAt: "2026-10-01"
  - label: "Herdr公式ブログ: Coding agents are becoming runtimes（2026-06-10）"
    url: "https://herdr.dev/blog/coding-agents-are-becoming-runtimes/"
    accessedAt: "2026-10-01"
  - label: "GitHub: herdrdev/herdr（README・ライセンス・スター数）"
    url: "https://github.com/herdrdev/herdr"
    accessedAt: "2026-10-01"
  - label: "GitHub: herdrdev/herdr のリリース一覧"
    url: "https://github.com/herdrdev/herdr/releases"
    accessedAt: "2026-12-21"
  - label: "GitHub: herdrdev/herdr v0.9.3 の Cargo.toml"
    url: "https://raw.githubusercontent.com/herdrdev/herdr/v0.9.3/Cargo.toml"
    accessedAt: "2026-10-10"
  - label: "GitHub: コミット「relicense herdr under apache-2.0」（2026-07-22）"
    url: "https://github.com/herdrdev/herdr/commit/cd5ea1be"
    accessedAt: "2026-10-02"
  - label: "GitHub: コミット「clarify dual licensing」（2026-05-26）"
    url: "https://github.com/herdrdev/herdr/commit/cfffe659"
    accessedAt: "2026-10-02"
  - label: "GitHub: herdrdev/herdr の SPONSORS.md"
    url: "https://raw.githubusercontent.com/herdrdev/herdr/v0.9.3/SPONSORS.md"
    accessedAt: "2026-10-10"
  - label: "Y Combinator: herdr（企業ページ）"
    url: "https://www.ycombinator.com/companies/herdr"
    accessedAt: "2026-10-01"
  - label: "Homebrew Formulae: herdr"
    url: "https://formulae.brew.sh/formula/herdr"
    accessedAt: "2026-10-01"
---

コーディングエージェントは端末の中で動く。1つなら端末のタブを1枚開けば済むが、5つ、10個と並べて何時間も走らせると、別の問題が出てくる。どれが作業中で、どれが許可待ちで止まっているのか。ノートPCを閉じたら全部止まるのか。Herdrは2026年3月、この問題に「端末を持つのは常駐サーバーで、画面はただのクライアント」という古い答えを持ち込んだ。そして10月、半年で4万スターを集めたその道具を残したまま、隣にもう1つのHerdrを作り始めた。

## サービス解説

Herdrは、AIコーディングエージェントを動かし続け、待っているものを見つけるための道具だ。バックグラウンドのサーバーが本物の端末プロセスを持ち、クライアントがそこに接続して描画する。クライアントを閉じても、SSHが切れても、端末の中のプロセスは動き続ける。この芯は3月の初版から変わらない。

変わったのは、その上に載る製品だ。いまのHerdrには、互いに独立した2つの系統がある。

- **herdr-core と、そのアプリ**。herdr-core は端末を持つだけの小さな常駐プログラムで、画面は持たない。その上に、macOS・Linux・Windowsのデスクトップアプリと、iPhone・iPad・Androidのアプリが載る。公式サイトのトップページが紹介するのはこちらだ。
- **Herdr TUI**。3月からある、手持ちの端末の中で動く版。自分専用のサーバーを持ち、公式サイトでは別のページに移った。

:::fact
公式サイトのFAQとモバイル版のページによれば、2つの系統はエージェントを共有しない。TUIで始めたエージェントはアプリに出てこず、スマホのアプリもTUIには対応しない。変更履歴によれば、herdr-core の最初の公開版は2026年10月23日の0.1.10で、デスクトップアプリの履歴も同じ日の0.1.4から始まる。最新は herdr-core が12月1日の0.1.23、アプリが12月8日の0.1.21。スマホのアプリは、公式Xアカウントが11月9日（UTC）に告知した。3つのリポジトリはいずれもApache 2.0で公開されている。
:::

:::fact
端末版の公開リポジトリ herdrdev/herdr は2026年3月27日に作られ、同じ日に v0.1.0 が出た。スターは10月1日の41,769から、12月22日の公式ページの表示では55,828になった。同じページは「これまでのインストール2,938,789件」「コミュニティのプラグイン2,337件」「検出するエージェントCLI 22種」と表示している（インストール件数の数え方は書かれていない）。一方、安定版は10月14日の v0.9.5 が最新のままだ。9月末までの半年で59件の安定版を出していたのと比べると、10月半ば以降の開発の中心は新しい系統に移っている。
:::

:::fact
公式ブログ（2026-08-06）で、作者のCan Celikは「Herdrを作っているのは自分1人」と書き、Y Combinatorの2026年秋バッチ（F26）に入ると発表した。YCの企業ページは、設立2026年、チーム1人、所在地トルコ・アンカラ、創業者兼CEOをCan Celikと記載している。公式ブログ（2026-09-08）によれば、Herdrは600万ドルのシード資金を調達した。主導はBessemer Venture Partnersで、Y Combinator、e2vcのほか、Tobi Lütke（Shopify CEO）、Dane Knecht（Cloudflare CTO）、Görkem Yurtseven（fal共同創業者）らが個人として参加したという。公式サイトのフッターの表記は「© 2026 Herdr, Inc.」。
:::

:::pull
herdr-coreは何も描かず、何も推測しない。知っているのは、プログラムが自分から言ったことだけだ。
:::

「エージェントのためのランタイム」という言葉は広いので、何を含み、何を含まないかを公開資料から切り分けておく。

- **プロセスの持ち主**。どちらの系統でも、端末を持つのはサーバーで、画面はそこに接続するクライアントだ。
- **状態**。TUIは、エージェントの状態を working / blocked / done / idle / unknown の5つに分け、多くのエージェントでは画面の表示から判定する。herdr-core は、OSC 7501という仕組みでプログラムが報告した状態だけを使う。
- **エージェントから使うための口**。TUIには `herdr` のCLIとソケットAPI、herdr-core には `hc` のCLIとOpenRPCのAPIがある。エージェントが別のエージェントを起動し、指示を送り、終わるのを待てる。
- **遠隔のマシン**。どちらもSSHでつなぎ、離れたマシンのエージェントを手元の一覧に並べる。
- **含まないもの**。herdr-core のセキュリティ文書は、自分は「サンドボックスでも、エージェントの権限の仲介役でもない」と書く。接続できる相手は、そのアカウントの権限で何でも実行できる。TUIのプラグインについても、公式ドキュメントは「コードの審査もサンドボックス化もしない」と明記している。

::scorecard

## UX分析

当サイトはHerdrをインストールして試していない。以下は公式ドキュメント・README・公式ブログに書かれた設計を読んだ分析で、操作感の評価ではない。

### デスクトップとスマホのアプリ

- **待っているものを上に集める**。デスクトップアプリのサイドバーは、すべてのマシンのエージェントを1つの一覧にし、作業中・ブロック中・完了・待機中を分けて示す。あるエージェントが起動した別のエージェントは、起動した側の下に並ぶ。
- **画面の作り替えを、エージェントに頼む**。公式サイトの一文は「あなたのエージェントのために作られ、エージェントに作り替えられる」。レイアウト・キー・テーマ・拡張（mod）は `~/.config/herdr-app` に置かれた普通のファイルで、エージェント向けの手引きも同じ場所に入る。壊れた編集をしても、直前の動く版が残る。
- **スマホは、返事をするための画面**。スマホのアプリは、全マシンのエージェントを「あなたを待っている」「完了」「作業中」「待機中」の順に並べる受信箱を持つ。本物の端末を開き、文字やスクリーンショット、音声入力で答えられる。
- **つなぐ相手は自分のマシンだけ**。モバイル版のページによれば、アプリはSSHで各マシンの herdr-core に直接つながり、Herdrのアカウントも、会社が動かすサーバーも通らない。外出先からはTailscaleなどのVPNを使う。広告も追跡も計測もないという。

:::fact
状態の一覧は、相手のプログラムがOSC 7501で報告することを前提にしている。公式サイトのFAQは、対応していないエージェントも動くが、状態は表示されないと書く。DevelopersIOの試用記事（2026-11-04、第三者）は、Claude Codeが2.1.295からOSC 7501に対応したとしたうえで、初回起動時の「このフォルダを信頼するか」の確認では状態が空のままで、待っていることがアプリから見えなかったと報告している。
:::

:::fact
デスクトップアプリの配布版は、利用状況の計測が既定で有効になっている。リポジトリのセキュリティ文書によれば、無作為なインストールIDを付けた小さな報告を1日1回送り、内容はアプリとOSの版、幅で丸めた利用時間と回数、既知のエージェントの名前などだ。端末の文字、プロンプト、ファイルの中身、フォルダのパスは含まないという。設定の「Privacy」で送る内容を確かめ、止めることができる。拡張（mod）は、許可の確認なしにプログラムの実行もファイルの読み取りもできるため、同じ文書は「自分で実行するシェルスクリプトと同じように、入れる前に読む」よう求めている。
:::

### 端末版（Herdr TUI）

- **覚えるキーがなくても使える**。エージェント向けガイドによれば、ペイン・タブ・ワークスペース・分割の境界・右クリックメニューのすべてがクリックでき、キーバインドを覚えなくても使える。キーボードで操作したい人には、tmuxと同じ `ctrl+b` のプレフィックスが既定で用意されている。
- **止まっている1つを探させない**。ドキュメント（Agents）によれば、Herdrは各ペインのプロセスからエージェントを見つけ、ペインの最下部の表示を検出ルール（マニフェスト）に当てて状態を決める。エージェントが完了したとき、または人を必要としたときに通知する。
- **動きは「変化」だけに使う**。公式ブログ（2026-08-03）によれば、以前は作業中のエージェントごとにスピナーが回っていたが、20個並ぶと「どれが自分を待っているのか」がかえって分からなくなるという声を受け、v0.8.0で静止した色付きの印に変えた。
- **スマホからはSSHで開く**。公式のスマホアプリはTUIに対応しない。ドキュメントは、スマホのSSHクライアントから同じセッションを開く方法を案内しており、TUIは狭い画面に合わせて表示を変える。
- **導入は1行、既存の構成は変えない**。インストールは `curl -fsSL https://herdr.dev/install.sh | sh` の1行で、Homebrew・mise・Nixにも対応する。端末アプリを置き換えるのではなく、いま使っている端末の中で動く。

画面から状態を判定する方法には、公式が自分で書いている限界もある。

:::fact
ドキュメント（Agents）によれば、画面を読んで判定するエージェントでは、blockedの検出は「意図的に厳しく」してあり、既知の承認・質問・許可のUIに一致したときだけblockedにする。見たことのない新しいプロンプトは、Herdrがその画面の形を覚えるまでidleと表示されることがある。Codexは、作業中と応答後で画面が同じに見える場合があるため、どのルールにも一致しないときはunknownになる。誤判定が影響するのは表示と待機だけで、Herdrが勝手に入力を送ったり破壊的な操作をしたりする原因にはならない、とドキュメントは説明している。
:::

:::fact
同じドキュメントの対応表には、Claude Code・Codex・GitHub Copilot CLI・Cursor Agent CLI・OpenCode・Pi・Devin CLI・Grok CLIなど18種のエージェントに専用のインテグレーション（`herdr integration install <name>`）がある。インテグレーションはエージェントのセッションをHerdrに伝え、サーバー再起動のあとに同じ会話へ戻れるようにする。OpenCode・Pi・Kimi Code CLI・Kilo Code CLIなどは状態も自分から報告し、その場合Herdrは画面を読む代わりに報告を使う。Amp・Kiro CLI・Gemini CLI・Clineなどは状態の検出のみに対応する。
:::

「何が残り、何が消えるか」を公式が表にしている点も、UXとして大きい。ドキュメント（Session state and restore）によれば、クライアントを切り離すだけならプロセスはそのまま動く。TUIのサーバーを再起動すると元のプロセスは失われ、戻るのはレイアウトと作業ディレクトリ、そしてインテグレーションを入れたエージェントの会話だ。READMEも「元のプロセスは残らない」と書いている。期待できる範囲を先に言い切る書き方は、長時間のジョブを預ける道具として誠実だ。新しい系統はまだここまで戻せない。公式サイトは、マシンが再起動するとペインは同じフォルダのシェルとして開き直し、エージェントは再開しないと説明する。例外は、再開の方法を自分で端末に伝えるプログラム（OSC 7577に対応したもの。READMEはPiを挙げる）だ。

## 技術構成

::techstack

新しい系統は、役割ごとに分かれている。端末を持つ herdr-core、窓を描くアプリ、そしてアプリの中身を決めるJavaScriptの拡張だ。

:::fact
herdr-core のREADMEは「Coreは何も描かない」と書き、シェルから、エージェントから、あるいは自作のアプリから使うものだと説明する。状態については「OSC 7501で報告されたものを保存する。画面の文字から推測せず、エージェントの種類も見分けない」とある。APIはJSON-RPC 2.0で、全体を1つのOpenRPC文書として公開し、公開済みの版を壊す変更はテストで落ちるようにしている。段階は「preview」だ。
:::

:::fact
デスクトップアプリは、Rustの画面用ライブラリGPUIの上に作られ、端末の表示には同梱した libghostty-vt を使う。拡張はJavaScriptで書き、アプリに組み込んだQuickJSが動かす。公式サイトは12月22日の時点で、共有されたレイアウト899件、拡張1,812件、作者1,545人と表示していた。
:::

:::fact
端末版は、v0.9.3のCargo.tomlによれば、単一のRustクレート（説明文は「AIコーディングエージェント向けの端末ワークスペース管理」）で、TUIは ratatui と crossterm、非同期処理は tokio、PTYは portable-pty（リポジトリ内に取り込んだ版に差し替え）を使う。端末エミュレーションは、リポジトリ内のクレート ghostty-vt を通じて、同梱した libghostty-vt を呼ぶ。Linuxでは zbus を使ってsystemd-logindのシャットダウン予告を受け取り、ホストが止まる前にセッションを保存する。READMEは「Rustの単一バイナリ、Electronなし」と書く。
:::

:::fact
公式ドキュメント（Socket API）によれば、動いているサーバーはローカルのソケットで制御でき、プロトコルは改行区切りのJSON、UnixではUnixドメインソケット、Windowsでは名前付きパイプを使う。ドキュメント（Agent automation）は操作の単位をレイアウト・ペイン・エージェントの3つに分け、`agent start`（エージェントの起動）、`agent prompt`（プロンプトの送信）、`agent wait`（状態が変わるまで待つ）などのコマンドを用意している。エージェントがすでにblockedのとき、`agent prompt` は端末に何も送らずに `agent_blocked` を返す。プラグインに専用のSDKはなく、公式ドキュメントは「HerdrのCLI全体がプラグインのAPI」だと説明する。
:::

:::fact
公式ブログ（2026-05-27）によれば、Herdrはサーバーのバイナリを入れ替えるあいだもペインのプロセスを生かしておける。子プロセスを動かすのではなく、子プロセスがつながっているPTYのマスター側のファイルディスクリプタを、SCM_RIGHTSでUnixソケット越しに新しいサーバーへ渡す。ドキュメントはこれを `herdr update --handoff` の実験的な機能としており、成功したときに限ってプロセスが動き続ける「ベストエフォート」だと書く。
:::

:::fact
公式ブログ（2026-09-07）によれば、v0.9でHerdrの外枠のUIはクライアント側で描画するようになった。それまでは1つのクライアントが1つのサーバーに接続し、画面はすべてサーバー側で描いていた。サーバーが各自のセッションを持ち続け、クライアントが複数の独立したサーバーを1つのTUIに束ねる形に変えたことで、`herdr machine add <host>` で追加したSSHマシンのワークスペースとエージェントが、手元のものと並ぶ。同じ記事は、エージェント用のCLIはまだ1つのサーバーの中でしか働かず、別のマシンのエージェントは見えないとも書いている。
:::

:::fact
公式ブログ（2026-08-03）によれば、スピナーの廃止、見えていないペインの描画の省略、変化のないフレームの再描画の省略によって、不要な描画が支配的だった負荷では、サーバーと接続中クライアントの合計CPU使用率が89〜95%下がった。エージェント1つだけが作業している状態では、Linuxで1.467%から0.133%、macOSで3.280%から0.265%になったという（いずれもHerdr自身の計測）。
:::

:::guess
TUIの技術的な賭けは、エージェントを「包む」のではなく「外から読む」ことにあったとみられる。各社のCLIに手を入れず、プロセスと画面の表示から状態を推定するので、対応するエージェントを増やしやすい。その代わり、エージェント側のUIが変わるたびに検出ルールを直す必要があり、公式ブログも検出の修正が頻繁にあると書いていた。半年で59回という安定版リリースの多さは、この追従の負荷を映していた可能性がある。
:::

:::guess
herdr-core は、その負荷を手放す選択と読める。[Ghostty](/ja/articles/ghostty)の作者が10月6日に公開したOSC 7501は、画面からの推測の例としてHerdrを名指しし、プログラムが自分で状態を伝える方法を示した。herdr-core が最初に公開されたのは、その17日後だ。ただし、設計がその文章を受けて決まったのかどうかは、公開資料からは分からない。引き換えに、OSC 7501に対応しないエージェントの状態は何も分からなくなる。どのCLIでも動くことを強みにしてきた道具が、相手の協力を前提にする側へ移ったことになる。
:::

サイト側は軽い。10月1日（UTC）の当サイトの観測では、herdr.dev の応答は `server: cloudflare` で、トップページがsrc属性で読み込むスクリプトはCloudflareのメールアドレス難読化用の1本だけだった。ドキュメントはAstroとStarlightで生成され、英語・日本語・簡体字中国語の3言語がある。エージェントに読ませるための `llms.txt` と、人への説明役を任せるための `agent-guide.md` も置かれている。なお、サイトマップに料金・利用規約・プライバシーポリシーのページはなく、`/pricing` `/terms` `/privacy` を開くとトップページと同じ内容が返ってきた。

## ビジネスモデル

2026年12月22日時点で、Herdrに値段の付いた製品は見当たらない。端末版も、herdr-core も、デスクトップアプリもApache 2.0で、スマホのアプリも無料だ。公式サイトのFAQは「無料か」という問いに「はい」とだけ答えている。

:::fact
ライセンスの表記は2度書き換えられ、ライセンスそのものの変更は1度だ。リポジトリのコミット履歴によれば、初版（2026年3月）はAGPL-3.0で、2026年5月26日のコミットで「AGPL-3.0-or-laterと、AGPLに従えない組織向けの商用ライセンス」の二本立てだと明記され、2026年7月22日のコミットでApache 2.0に切り替わった。公式ブログ（2026-08-06）でCan Celikは、切り替えの理由を「誰にでも自由に使ってほしいから」と書き、「いま使っているランタイムは無料のまま、Apache 2.0のまま」と述べている。リポジトリのSPONSORS.mdによれば、スポンサー募集はすでに締め切られ、過去の支援者の一覧だけが残っている。
:::

:::fact
有料になるとみられていたのは「Herdr Cloud」だ。10月1日の時点で、公式サイトはこれを近日公開として掲げ、「同じマシンを、SSHの設定なしで」「マシンはあなたが用意し、私たちがつなぐ」と説明してウェイトリストを受け付けていた。公式ブログ（2026-09-07）も、1つのアカウントでどこのマシンでもつなげるようにすることを次の目標に挙げていた。12月22日に同じアドレスを開くと、トップページと同じ内容が返り、Herdr Cloudへの言及は見当たらなかった。中止や延期の発表も、当サイトが読んだ範囲では見つかっていない。
:::

:::fact
herdr-core の開発中の版には、手がかりになる変更がある。12月22日の master ブランチのCargo.tomlには、NATの内側にある機器どうしを直接つなぐためのライブラリ iroh と、その中継用の iroh-relay、QRコードを作る qrcode への依存が加わっている。公開済みの0.1.23にはなく、変更履歴にもまだ書かれていない。
:::

:::fact
普及の入口は開発者の手元だ。Homebrewの公開統計によれば、herdr の過去30日のインストールは11,925件（2026-10-01取得）。公式ドキュメント（Marketplace）によれば、プラグインの一覧はGitHubのトピック `herdr-plugin` が付いた公開リポジトリを30分ごとに自動で集めたもので、審査はなく、掲載はHerdrによる保証を意味しない。YCの企業ページは、マーケットプレイスが公開から1か月で500件を超えたと書いている。
:::

:::guess
SSHの設定をなくすという約束は、消えたのではなく形を変えたとみられる。開発中の依存の並びからは、QRコードで機器を組にし、直接つなぐ仕組みを herdr-core 自体に入れる方向が読み取れる。そうなれば、つなぐ手間そのものを売るという前の構想は、そのままでは成り立ちにくい。残る収益源として考えられるのは、中継の提供や、組織向けの管理の機能だが、どれも会社が発表したものではない。売上に関する公開情報はなく、現時点の事業の評価は、利用の広がりと600万ドルの調達が示す期待に基づくものだ。
:::

:::guess
競合との線引きも引き直されつつある。10月の公式の比較ページは、tmuxやZellijを「端末を残すがエージェントの状態を知らない」側に置いていた。しかし11月に[Zellij](/ja/articles/zellij)が、12月に一般公開された[Rex](/ja/articles/rex)が、同じOSC 7501の報告を受け取り、待っているものを集める画面を備えた。状態が分かることは、もうHerdrだけの特徴ではない。差は、画面をエージェントに作り替えさせられることと、スマホから返事ができること、そしてRexに対してはソースが公開されていることに移っていくと推測される。
:::

4万スターを集めた道具の隣に、同じ会社が、互いにつながらないもう1つの道具を置く。使う側には迷いの種だが、理由は公開資料から読み取れる。画面を読む設計は、読む相手が増えるほど重くなる。新しいHerdrは、画面の変化を追いかけ続ける方法をやめ、相手に名乗ってもらう方法に賭け直した。次に問われるのは2つだ。TUIの利用者をいつ、どう迎え入れるのか。そして、つなぐ手間を売るという最初の構想の代わりに、何に値段を付けるのか。
