---
service: "Rex"
title: "本体は閉じ、つなぎ目の仕様は開く — Ghosttyの作者が作る端末Rexの、サーバーと2つのエスケープシーケンス"
description: "Mitchell Hashimoto氏らの会社Superlogicalが2026年12月3日に一般公開した端末、Rex。端末アプリとマルチプレクサを1つにし、作業をサーバーに置く。無料・アカウント不要・計測なしを掲げる一方、ソースは非公開で、収益の計画はまだ示されていない。プログラムの状態を伝えるOSC 7501と、再開の方法を伝えるOSC 7577という2つの公開仕様、オープンソースのlibghosttyとの関係、利用規約、Zellijの作者からの指摘までを、公開情報から解剖する。"
lead: "ノートPCを閉じても作業が続き、戻ってくると、どれが自分を待っているのかが分かる。Rexが約束するのはそれだけで、tmuxやHerdrがすでに答えてきた問いでもある。違うのは作り手と、開け方だ。土台のlibghosttyは誰でも使えるMITライセンス、プログラムと端末をつなぐ仕様は公開、そしてRex本体のソースは非公開。何が開いていて、何が閉じていて、何がまだ言われていないのか。公式の文書と利用規約から切り分ける。当サイトは実機での試用はしていない。"
category: dev-tool
tags: [ai, terminal, developer-tools]
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
expires:
  - date: "2027-03-31"
    claim: "RexのWindows版はアルファで、一般公開は2027年初めの見込み。Linux版のクライアントは2027年に着手の予定"
serviceUrl: "https://superlogical.com/rex"
vendor: "Superlogical, Inc."
origin: "US"
heroTheme: "rex"
scores: { product: 4.0, ux: 4.0, tech: 4.5, business: 2.5 }
techStack:
  - layer: "端末エミュレーション"
    name: "libghostty"
    confidence: confirmed
    evidence: "公式ドキュメントが、Rexのネイティブアプリはlibghosttyの中核を囲む形で作られていると説明している"
    evidenceUrl: "https://www.superlogical.com/rex/docs/what-is-rex"
  - layer: "プロセス構成"
    name: "Client / server (Rex Server)"
    confidence: confirmed
    evidence: "公式ドキュメントに、シェルとプログラムを動かし画面と履歴を持つのはRex Serverで、Mac・iOS・Windowsのアプリと rex コマンドはそこに接続するクライアントだと書かれている"
    evidenceUrl: "https://www.superlogical.com/rex/docs/what-is-rex"
  - layer: "接続"
    name: "Unix domain socket / SSH / Tailscale"
    confidence: confirmed
    evidence: "公式ドキュメントに、クライアントはUnixソケット・SSH・Tailscaleで複数のサーバーに接続できるとある。既定ではどのサーバーモードもローカルのUnixソケットだけで待ち受ける"
    evidenceUrl: "https://www.superlogical.com/rex/docs/linux/server-modes"
  - layer: "設定とスクリプト"
    name: "Lua (init.lua)"
    confidence: confirmed
    evidence: "公式ドキュメントに、設定は1つの init.lua に書き、Luaのスクリプトがイベントに反応できると明記"
    evidenceUrl: "https://www.superlogical.com/rex/docs/what-is-rex"
  - layer: "状態の報告"
    name: "OSC 7501 (Program Status Protocol)"
    confidence: confirmed
    evidence: "作者のMitchell Hashimoto氏が2026年10月6日に仕様の考え方を公開し、libghosttyとRexに実装したと書いている"
    evidenceUrl: "https://mitchellh.com/writing/program-status-osc7501"
  - layer: "再開の手がかり"
    name: "OSC 7577 (Program Resume Protocol)"
    confidence: confirmed
    evidence: "公式ドキュメントに仕様の草案がある。版は0.1（2026-11-18）から0.6（2026-12-01）まで進んでいる"
    evidenceUrl: "https://www.superlogical.com/rex/docs/build/program-resume"
  - layer: "制御API"
    name: "Rex Server API (JSON / JSON Schema)"
    confidence: confirmed
    evidence: "公式ドキュメントに、引数と結果はJSONで、各メソッドの入出力がJSON Schemaで説明されるとある。シェルからは rex api、Luaからは rex.call で呼ぶ"
    evidenceUrl: "https://www.superlogical.com/rex/docs/automate/server-api"
  - layer: "macOS版の更新"
    name: "Sparkle"
    confidence: likely
    evidence: "公式のプライバシー文書は、Mac版が1日1回ほど更新を確認すると書くが、仕組みの名前は挙げていない。第三者の詳細な解説（flaviocopes.com、2026-12-17更新）がSparkleだと書いている"
sources:
  - label: "Rex公式サイト（製品ページ）"
    url: "https://superlogical.com/rex"
    accessedAt: "2026-12-22"
  - label: "Superlogical公式: Rex is available to everyone（2026-12-03）"
    url: "https://www.superlogical.com/updates/rex-available-to-everyone"
    accessedAt: "2026-12-22"
  - label: "Superlogical公式: Public testing is beginning（2026-10-05）"
    url: "https://www.superlogical.com/updates/public-testing-beginning"
    accessedAt: "2026-12-22"
  - label: "Superlogical公式: Vision"
    url: "https://superlogical.com/vision"
    accessedAt: "2026-12-22"
  - label: "Rex公式ドキュメント: What is Rex"
    url: "https://www.superlogical.com/rex/docs/what-is-rex"
    accessedAt: "2026-12-22"
  - label: "Rex公式ドキュメント: Session restore"
    url: "https://www.superlogical.com/rex/docs/features/session-restore"
    accessedAt: "2026-12-22"
  - label: "Rex公式ドキュメント: Program Resume Protocol（OSC 7577の草案）"
    url: "https://www.superlogical.com/rex/docs/build/program-resume"
    accessedAt: "2026-12-22"
  - label: "Rex公式ドキュメント: Server API"
    url: "https://www.superlogical.com/rex/docs/automate/server-api"
    accessedAt: "2026-12-22"
  - label: "Rex公式ドキュメント: Server modes"
    url: "https://www.superlogical.com/rex/docs/linux/server-modes"
    accessedAt: "2026-12-22"
  - label: "Rex公式ドキュメント: Privacy（通信先の一覧）"
    url: "https://www.superlogical.com/rex/docs/security/privacy"
    accessedAt: "2026-12-22"
  - label: "Rex公式ドキュメント: Adopt Rex at work（SOC 2などの進み具合）"
    url: "https://www.superlogical.com/rex/docs/security/adopt-rex-at-work"
    accessedAt: "2026-12-22"
  - label: "Superlogical公式: Rexの利用規約（EULA、2026-12-18更新）"
    url: "https://www.superlogical.com/terms"
    accessedAt: "2026-12-22"
  - label: "Mitchell Hashimoto: Superlogical（2026-07-29）"
    url: "https://mitchellh.com/writing/superlogical"
    accessedAt: "2026-12-22"
  - label: "Mitchell Hashimoto: OSC 7501 — Program Status（2026-10-06）"
    url: "https://mitchellh.com/writing/program-status-osc7501"
    accessedAt: "2026-12-22"
  - label: "Notable Capital: Backing Mitchell Hashimoto again（2026-08-29）"
    url: "https://notablecap.com/blog/backing-mitchell-hashimoto-again-12-years-later"
    accessedAt: "2026-12-22"
  - label: "Zellij公式: Rexが非公開ソースであることについて（Aram Drevekenin、2026-12-08）"
    url: "https://zellij.dev/news/rex-closed-source/"
    accessedAt: "2026-12-22"
  - label: "Zellij 0.46 リリース記事（OSC 7501への対応・2026-11-11）"
    url: "https://zellij.dev/news/terminal-inbox-session-previews/"
    accessedAt: "2026-12-22"
  - label: "GitHub: herdrdev/herdr-app の README（OSC 7577への対応）"
    url: "https://github.com/herdrdev/herdr-app"
    accessedAt: "2026-12-22"
  - label: "GitHub: herdrdev/herdr-core の README（OSC 7501への対応）"
    url: "https://github.com/herdrdev/herdr-core"
    accessedAt: "2026-12-22"
  - label: "Flavio Copes: Rexの詳細な解説（第三者、2026-12-17更新）"
    url: "https://flaviocopes.com/rex/"
    accessedAt: "2026-12-22"
---

新しい端末が出るたびに、比べられるのは速さと見た目だ。Rexの面白さはそこではない。画面を描く部品は誰でも使えるオープンソースで、プログラムと端末のあいだの約束ごとは公開の仕様で、その両方を同じ人が書いている。ところが、それらを組み上げた製品のソースは公開されていない。どこまでが共有物で、どこからが会社のものなのか。この記事は、その線がどこに引かれているかを追う。

## サービス解説

Rexは、端末アプリとマルチプレクサ（1つの画面で複数の端末を切り替え、切断しても作業を残す道具）を1つにまとめた製品だ。公式ドキュメントは「新しい種類の端末」と呼ぶ。作っているのはSuperlogicalという会社で、共同創業者の1人は、HashiCorpの共同創業者で[Ghostty](/ja/articles/ghostty)の作者でもあるMitchell Hashimoto氏だ。

:::fact
公式ドキュメントによれば、Rexは2つの部分からなる。Rex Serverがシェルとプログラムを動かし、それぞれの端末の画面と履歴を持ち、アプリが1つも接続していなくても動き続ける。クライアントは、Mac版・iOS版・Windows版（アルファ）のアプリと、`rex` コマンドだ。1つのクライアントから複数のサーバーに接続できる。作業の単位は、関連する仕事をまとめるセッション、タブに当たるウィンドウ、ペインに当たるブロックの3つで、それぞれに変わらないIDが付く。
:::

:::fact
公式の告知によれば、公開試験は2026年10月5日に始まり、12月3日に、順番待ちも招待もアカウントもなしで誰でも使えるようになった。告知は、それまでに14万人弱に招待を送り、数万人が毎日使っていると書いている（いずれも会社側の発表で、数え方の説明はない）。必要な環境はmacOS 15以降、iPhoneとiPadはiOS 26以降。サーバーはLinux、FreeBSD、Windowsでも動く。Windows版のアプリはアルファで、一般公開は2027年の早い時期の見込み、Linux版のアプリは年明けに作り始めるとしている。
:::

:::fact
Hashimoto氏は2026年7月29日の文章で会社の設立を発表し、最初の製品は端末マルチプレクサだと書いた。公式のVisionページは、共同創業者としてほかに、HashiCorpの最初の従業員で同社のエンジニアリング担当VPを務めたJack Pearkes氏、Vercelのデザイン担当VPだったAlasdair Monk氏、Hector Simpson氏を挙げている。掲げる言葉は「すべての仕事のためのマルチプレクサ」で、優れたマルチプレクサを作り、組み合わせられるようにし、本番環境でも安全に使えるようにする、という順番が示されている。
:::

:::pull
画面を描く部品は開いている。プログラムとの約束ごとも開いている。閉じているのは、その2つを組み上げた製品だけだ。
:::

::scorecard

## UX分析

当サイトはRexをインストールして試していない。以下は、公式の文書に書かれた設計を読んだ分析で、操作感や速さの評価ではない。

- **「どれが待っているか」を並べ替えの軸にする**。製品ページによれば、セッションは「作業中」「あなたを待っている」「完了」に分かれて並ぶ。タブの順番ではなく、人の手が要るかどうかが一覧の軸になる。
- **離れたマシンを手元のように扱う**。SSHまたは[Tailscale](/ja/articles/tailscale)で遠隔のサーバーに接続し、クリップボードの共有、ドラッグ&ドロップでのファイル転送、ポートの転送ができると説明されている。
- **アカウントを作らせない**。クライアントもサーバーもアカウントなしで使え、サーバーは自分のマシンに置く。会社のサーバーに作業を預ける形ではない。
- **iPhoneとiPadのアプリがある**。10月の試験はMacから始まったが、12月の一般公開ではiOS版も同時に使えるようになり、同じサーバーに接続して同じセッションを開く。

状態の並べ替えは、画面の文字を読んで推測するのではなく、プログラムが自分で報告する形を取る。ここがRexの設計の中心にある。

:::fact
Hashimoto氏は2026年10月6日の文章で、端末の中のプログラムが自分の状態を伝えるためのエスケープシーケンス、OSC 7501を説明した。状態は、待機中・作業中・完了・ブロック中（理由は許可・質問・認証）・エラーなどで、libghosttyとRexに実装したという。同じ文章は、画面の表示から状態を推測する既存の方法の例としてHerdrを挙げ、この仕組みはそうした推測を要らなくするためのものだと説明している。
:::

再起動のあとに何が戻るかも、文書に細かく書かれている。

:::fact
公式ドキュメント（Session restore）によれば、アプリを閉じて開き直すだけなら、セッションは履歴ごとそのまま戻る。サーバーを再起動した場合は、セッションとタブとペインがラベル付きで戻り、プログラムは、再開の方法を報告しているか、再開のルールに当てはまるものだけが起動し直され、それ以外は最後の作業フォルダでシェルが開く。Claude Codeは `rex skill setup` で入れる設定があれば再開する。Codex、OpenCode、Gemini CLI、Copilot CLI、Crushは、ルールは用意されているが、報告する側がまだないため現時点では再開しない、と書かれている。再開を試みるのは1回だけだ。
:::

:::fact
同じ文書によれば、保存されたセッションのファイルは、サーバーのアカウントだけが読める権限で置かれるが、暗号化はされておらず、保存されたコマンドに秘密の情報が含まれることがある。暗号化は「計画中」とされる。
:::

:::guess
期待できる範囲と、まだできないことを同じページに並べて書く姿勢は、長い作業を預ける道具として読み手の助けになるとみられる。一方で、状態の並べ替えも再開も、相手のプログラムが報告してくれることが前提になる。Rexの使い勝手は、Rex自身の出来だけでなく、周りのプログラムがこの約束ごとをどれだけ採用するかに左右されると推測される。
:::

## 技術構成

::techstack

:::fact
公式ドキュメントは、Rexのネイティブアプリがlibghosttyの中核を囲む形で作られていると書く。libghosttyは、Ghosttyの端末エミュレーションと描画を切り出したライブラリで、MITライセンスで公開されている。Hashimoto氏は7月の文章で、Superlogicalは誰でも使えるものと同じMITライセンスの部品の上に作り、共通する端末の改善は上流に戻すと書いた。Rex本体の実装言語は、当サイトが読んだ範囲の公式の文書には書かれていない。
:::

サーバーの置き方は3通りある。1人で使うか、チームで1つの作業場を共有するか、1台のマシンに複数人が各自のアカウントで入るか、という違いだ。

:::fact
公式ドキュメント（Server modes）によれば、Personalは自分のアカウントで動き、root権限が要らない。Sharedは専用の `rex` アカウントで動き、グループの全員がすべてのセッションを見て入力できる。Loginはrootで動き、接続してきた人をローカルのアカウントかTailscaleのログインで見分け、許可した人だけを各自のアカウントのサーバーへ通す。最初の状態では誰も入れない。どのモードも、既定ではローカルのUnixソケットだけで待ち受ける。Windowsで使えるのはPersonalだけだ。
:::

:::fact
もう1つの公開仕様がOSC 7577、Program Resume Protocolだ。公式ドキュメントの草案によれば、プログラムは自分を再開するためのコマンドを端末に伝え、端末は再起動のあとにそれを実行できる。端末は起動時に各プログラムへ秘密のトークンを環境変数で渡し、報告にはそのトークンを混ぜたハッシュを付けさせる。表示された文字列や離れたホストが、勝手に再開の記録を作るのを防ぐためだ。仕様は「再開は手がかりであって保証ではない」と書いている。
:::

:::fact
公式のプライバシー文書は、Rexに利用状況の計測も、独自のクラッシュレポートも、アカウントやライセンスの確認もないと書き、通信先を一覧にしている。既定の設定では、サーバーと `rex` コマンドは外へ接続しない。Mac版とWindows版は1日1回ほど更新を確認し、その際にIPアドレスとユーザーエージェントが会社のサーバーに届く。Mac版の更新確認は止められない、とも書かれている。
:::

:::fact
仕様はすでにRexの外で使われている。Zellijは2026年11月11日の0.46で、OSC 7501の報告を集める「attention inbox」を加えた。同じ分野の[Herdr](/ja/articles/herdr)は、新しい常駐プログラム herdr-core のREADMEで、状態はOSC 7501で報告されたものだけを使い、画面の文字から推測しないと書いている。HerdrのデスクトップアプリのREADMEは、OSC 7577の説明としてRexの公式ドキュメントへリンクしている。
:::

:::guess
2つの仕様を製品より広く配る判断は、理にかなっているとみられる。端末の側が画面を読んで推測する方法では、相手のプログラムの画面が変わるたびに直す必要がある。報告する側と受け取る側が同じ約束ごとを使えば、その手間は消える。ただし約束ごとは、多くのプログラムが使って初めて役に立つ。競合の端末が採用しても、Rexにとっては得になると推測される。
:::

## ビジネスモデル

Rexは無料で、収益をどう得るかはまだ示されていない。公開されているのは、何では稼がないかのほうだ。

:::fact
10月5日の告知は「Rexは今もこれからもずっと無料」と書き、クライアントとサーバーそのものを直接の収益源にはしないと述べた。収益化の計画については「今日はまだ共有する準備ができていない」とし、安定版の一般公開の前に詳しく話すとしていた。12月3日の一般公開の告知は、料金について「ゼロ。Rexは無料で、これからもずっと無料」と書くが、当サイトが読んだ範囲では、会社がどう収益を得るかの説明は見当たらなかった。
:::

:::fact
資金は投資家から得ている。Notable Capitalは2026年8月29日の記事で、同社がシードラウンドを主導したと書いた。Visionページには、ほかにAmplify Partnersと、Armon Dadgar氏（HashiCorp共同創業者）、Patrick Collison氏（Stripe）、Tobias Lütke氏（Shopify）、Guillermo Rauch氏（Vercel）、Aaron Levie氏（Box）らの名前が並ぶ。金額は、どちらのページにも書かれていない。
:::

:::fact
利用規約（EULA、2026年12月18日更新）は、個人でも商用でも、適法な目的であれば自分の機器に入れて使うことを認めている。一方で、ソースコードを会社の営業秘密とし、競合する製品を作るために使うことや、第三者へ商業目的で配ることを認めない。料金の章には「有料のアップグレード」を選んだ場合の支払いの条件があるが、当サイトが確認した時点で、有料のアップグレードにあたる商品は見当たらない。準拠法は米国カリフォルニア州法だ。
:::

企業向けの準備は進んでいる。公式ドキュメントには「職場でRexを採用する」という章があり、SOC 2は準備中、第三者による点検は進行中、端末管理（MDM）からの設定配布は完了、と項目ごとの進み具合が並ぶ。

:::guess
無料のクライアントとサーバー、企業向けの管理と監査の準備、「本番環境でも安全に」というVisionの3番目の段階を並べると、個人からではなく、組織が多数のマシンで使うときの管理や権限の部分で収益を得る形が考えられる。Hashimoto氏が前に共同創業したHashiCorpも、オープンソースの道具の上に企業向けの機能を載せていた。ただし、これは公開された文書の並びからの推測で、会社はそう発表していない。
:::

## 開いた部品と、閉じた製品のあいだ

Rexの公開は、同じ分野の作り手から疑問も呼んだ。どちらの言い分も公開されているので、並べておく。

:::fact
Zellijの作者Aram Drevekenin氏は2026年12月8日の記事で、Rexがソース非公開で、ベンチャー資金を受け、事業の計画を示していないことを指摘した。あわせて、libghosttyの最終決定権を持つ人がRexを作る会社の創業者でもあるため、非営利団体の枠組みだけでは、ライブラリの方向が会社の都合に寄ることを防げないと論じている。同じ記事は、OSC 7501については功績を認めている。Zellijも端末のマルチプレクサを作っており、これは競合する側からの見解である。
:::

:::fact
Hashimoto氏の側の説明は、会社の設立を発表した7月の文章にある。Ghosttyは2025年に非営利団体へ寄付しており、「使命、運営、ライセンス、技術的な目標、ロードマップは変わらない」「Ghosttyを商業化するつもりは一切ない」と書いた。同じ文章は、libghosttyを、TurborepoなどSuperlogical以外のソフトウェアも使う共有の部品だと説明している。Rexのソースを公開するかどうかは、この文章にも、当サイトが読んだRexの公式の文書にも書かれていない。
:::

:::guess
この2つの説明は、必ずしも矛盾しない。Ghosttyの商標と知的財産は非営利団体に移っており、libghosttyのライセンスはMITのままだ。心配されているのは、所有ではなく、どの機能を先に作るかという優先順位のほうだとみられる。それを外から確かめる材料は、libghosttyの開発がこれから公開の場でどう進むか、Rexのために必要になった改善がどれだけ上流に戻るかになると推測される。
:::

使う側にとっての整理は単純だ。Rexに預けるのは、自分のマシンの上で動く端末であって、会社のサーバーではない。計測もなく、やめるときはほかの端末に戻ればよい。その代わり、中身を自分で確かめたり、開発が止まったときに引き継いだりする道は、いまのところ用意されていない。次に見るべきは、会社が収益の計画をいつ、どんな形で示すかだ。
