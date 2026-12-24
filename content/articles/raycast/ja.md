---
service: "Raycast"
title: "軽さで選ばれた道具が、重くなる道を選んだ — Raycast 2.0の4つの実行環境と、クレジット制になったAI"
description: "キーボードから何でも呼び出すMac用ランチャーとして広まったRaycast。2026年8月25日の2.0で、Swiftだけの作りをやめ、画面をWebの技術で書き直した。ElectronもTauriも選ばなかった理由、メモリが約200〜300MBから約350〜450MBに増えたという自己申告、拡張機能の守り、試用中は無料だった機能の有料化、9月のクレジット制への変更と利用者の反発、AIに入力した内容の扱いまでを、公開情報から解剖する。"
lead: "ランチャーは、呼び出してから閉じるまでが数秒の道具だ。だから軽さと速さがそのまま価値になる。Raycastはその分野で、Mac専用の作り込みによって選ばれてきた。ところが2026年、会社はその土台を自分で取り替えた。画面をWebの技術で書き直し、メモリの使用量が増えることも数字で認めた。得たのはWindowsと、作る速さと、AIを載せる余地だ。何を差し出し、何を守ろうとしたのか。会社が公開した技術文書と料金の変化から読む。当サイトは実機での試用はしていない。"
category: dev-tool
tags: [ai, ai-agent, developer-tools, productivity, subscription]
publishedAt: "2026-12-22"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
expires:
  - date: "2027-03-31"
    claim: "公式マニュアルが、Enterpriseプランの利用者にv2への更新を控えるよう案内している"
serviceUrl: "https://www.raycast.com"
vendor: "Raycast"
origin: "GB"
heroTheme: "raycast"
scores: { product: 4.5, ux: 4.5, tech: 4.5, business: 3.5 }
techStack:
  - layer: "macOSの外枠"
    name: "Swift / AppKit"
    confidence: confirmed
    evidence: "公式の技術記事に、macOS版のホストアプリはSwiftとAppKitで書かれていると明記"
    evidenceUrl: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
  - layer: "Windowsの外枠"
    name: "C# / .NET 8 / WPF"
    confidence: confirmed
    evidence: "公式の技術記事に、Windows版のホストアプリはC#・.NET 8・WPFで書かれていると明記"
    evidenceUrl: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
  - layer: "画面"
    name: "React"
    confidence: confirmed
    evidence: "公式の技術記事に、画面は両OSで共有する1つのReactとTypeScriptのプロジェクトで、窓ごとに入口を分けているとある"
    evidenceUrl: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
  - layer: "言語（画面とバックエンド）"
    name: "TypeScript"
    confidence: confirmed
    evidence: "公式の技術記事に、画面・Nodeのバックエンド・拡張機能でTypeScriptを使うとある"
    evidenceUrl: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
  - layer: "画面を描く部品"
    name: "WKWebView / WebView2"
    confidence: confirmed
    evidence: "公式の技術記事に、macOSではWKWebView、WindowsではWebView2を使うとある"
    evidenceUrl: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
  - layer: "バックエンドと拡張機能"
    name: "Node.js"
    confidence: confirmed
    evidence: "公式の技術記事に、データベースの読み書きと拡張機能の実行を、常駐する1つのNodeのプロセスが受け持つとある"
    evidenceUrl: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
  - layer: "共通のデータ層とファイル検索"
    name: "Rust"
    confidence: confirmed
    evidence: "公式の技術記事に、iOS版とも共有するデータ層、サーバーと共有する同期の定義、ファイルの索引作りをRustで書いているとある"
    evidenceUrl: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Pro", monthly: 10, yearly: 96 }
    - { name: "Pro+", monthly: 20 }
    - { name: "Max", monthly: 50 }
  note: "クリップボードの履歴、定型文、窓の整列は、無料のまま使える。お金がかかるのは、AIと同期。"
  sourceUrls:
    - "https://manual.raycast.com/billing.md"
sources:
  - label: "Raycast公式: A Technical Deep Dive Into the New Raycast（2026-05-14）"
    url: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
    accessedAt: "2026-12-22"
  - label: "Raycast公式: The New Raycast（公開ベータの告知、2026-05-14）"
    url: "https://www.raycast.com/blog/the-new-raycast.md"
    accessedAt: "2026-12-22"
  - label: "Raycast公式: macOS版 2.0の変更履歴（2026-08-25）"
    url: "https://www.raycast.com/changelog/macos/2-0"
    accessedAt: "2026-12-22"
  - label: "Raycast公式: macOS版の変更履歴（2026-12-18まで）"
    url: "https://www.raycast.com/changelog/macos"
    accessedAt: "2026-12-22"
  - label: "Raycast公式マニュアル: What’s New in Raycast for Mac V2"
    url: "https://manual.raycast.com/new-in-v2.md"
    accessedAt: "2026-12-22"
  - label: "Raycast公式: Why We’re Changing How Raycast AI Is Priced（2026-09-10）"
    url: "https://www.raycast.com/blog/changing-how-raycast-ai-is-priced"
    accessedAt: "2026-12-22"
  - label: "Raycast公式マニュアル: 料金と請求"
    url: "https://manual.raycast.com/billing.md"
    accessedAt: "2026-12-22"
  - label: "Raycast公式マニュアル: Raycast AI Privacy & Security"
    url: "https://manual.raycast.com/ai/raycast-ai-privacy-security.md"
    accessedAt: "2026-12-22"
  - label: "Raycast開発者向け文書: 拡張機能の安全性"
    url: "https://developers.raycast.com/information/security"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Raycast raises $30M（2024-09-25）"
    url: "https://techcrunch.com/2024/09/25/raycast-raises-30m-to-bring-its-mac-productivity-app-to-windows-and-ios"
    accessedAt: "2026-12-22"
  - label: "iFun.de: 新しいAIの料金に利用者が反発（2026-09-14、ドイツ語）"
    url: "https://www.ifun.de/raycast-veraergert-nutzer-mit-neuem-ki-preismodell-288857/"
    accessedAt: "2026-12-22"
  - label: "MacGeneration: Raycast 2と、不満を持つ利用者（2026-08-20、フランス語）"
    url: "https://www.macg.co/logiciels/2026/08/raycast-2-une-mise-jour-majeure-qui-fait-le-plein-dia-et-fache-les-puristes-310469"
    accessedAt: "2026-12-22"
  - label: "Magica: Raycast 2.0でAIが有料の層に（2026-08-25）"
    url: "https://magica.com/news/raycast-v2-byok-local-models-pro-only"
    accessedAt: "2026-12-22"
aiTraining:
  plans:
    - name: "すべてのプラン（Raycastが用意するモデル）"
      use: none
  note: "公式マニュアルは、入力した内容をAIの学習に使わないと書き、モデルの提供元との契約でも禁じているとする。自分のAPIキーやアカウントをつないだ場合は、つないだ先の決まりに従う。AIの機能は丸ごと無効にもできる。"
  sourceUrls:
    - "https://manual.raycast.com/ai/raycast-ai-privacy-security.md"
---

道具が大きくなるとき、作り手はどこかで土台を問い直すことになる。Raycastは、アプリを開き、計算し、コピーした文字の履歴をたどる小さな入力欄から始まった。いまはAIとの会話、メモ、音声の書き起こし、ファイルの検索までが同じ入力欄に入る。2026年の作り直しは、その重さをどう支えるかという問いへの、会社の答えだった。

## サービス解説

Raycastは、ショートカットキーで呼び出す入力欄に数文字を打ち、アプリの起動から社内の道具の操作までを済ませるソフトウェアだ。足りない機能は、利用者が作った拡張機能で足せる。

:::fact
会社は2020年にロンドンで始まった。創業者は、Facebookの技術者だったThomas Paul Mann氏（CEO）とPetr Nikolaev氏（CTO）。TechCrunch（2024年9月25日）によれば、Atomicoの主導でシリーズBとして3,000万ドルを集め、それ以前の2回の調達は合わせて1,770万ドルだった。当時の社員は30人で、毎日使う人は「数十万人」、拡張機能を作る開発者は2万人超としている。2026年の利用者数は、当サイトが読んだ範囲の公式の文書では見つからなかった。
:::

:::fact
2.0は2026年5月14日に公開ベータとなり、8月25日に正式版になった。公式マニュアルによれば、必要な環境はmacOS Tahoe（Appleシリコン）か、Windows 10以降。macOSでは2.0への更新が1.0を置き換える。Enterpriseプランの利用者には、今は更新しないよう案内している。
:::

正式版のあとも、機能は毎週のように増えている。向かう先は、自分のAIを持つことと、よそのAIから使われることの両方だ。

:::fact
変更履歴によれば、11月18日の2.13で「Raycast MCP」が加わり、ClaudeやCodex、CursorなどのエージェントがRaycastの機能を呼び出せるようになった。11月27日の2.14では、RaycastのAIがブラウザを操作し、ページを開き、フォームに記入し、タブや履歴を読めるようになった。12月18日の2.18では、コードの作業を任せる別の無料アプリ「Raycast Agents」を出した。
:::

:::pull
差し出したのはメモリで、受け取ったのはWindowsだった。会社はその交換を、数字を付けて公開した。
:::

::scorecard

## UX分析

当サイトはRaycastを試していない。以下は、公式の文書に書かれた設計を読んだ分析で、操作感や速さの評価ではない。

- **入口を1つに保つ**。機能がいくら増えても、始まりは同じ入力欄だ。2.0ではファイル、フォルダー、連絡先も同じ欄から探せるようになり、AIへの質問と会話も入力欄の形をそろえた。
- **手をキーボードから離さない**。`fn` のような修飾キーを1回押すだけの割り当てや、左右の修飾キーの区別まで設定できる。
- **コピーした形を残す**。クリップボードの履歴は、文字だけでなく元の形式をすべて保つ。
- **無料でも核は使える**。クリップボードの履歴、定型文、窓の整列は無料のままだ。10月28日の2.10では、無料プランのメモの件数の上限もなくした。

:::fact
ファイルの検索は、macOSに備わるSpotlightの情報に頼るのをやめ、自前の索引に替えた。技術記事によれば、Rustで書いた別のプロセスがディスクを直接読んで索引を作り、変更があれば追いかける。Windowsでは、ファイルの一覧を収めたNTFSの領域を直接読むことで、ドライブ全体を数秒で処理するという。
:::

:::guess
機能の追加が続くほど、入力欄1つという形は強みにも重荷にもなる。何でも同じ場所から始まるなら、覚えることは少ない。一方で、打った文字がアプリ名なのか、ファイル名なのか、AIへの質問なのかを当てる仕事は難しくなる。12月11日の2.16で検索結果の上に小さなウィジェットを置いたのは、打つ前に見せるという、これまでと逆の方向の試みと読める。
:::

## 技術構成

::techstack

2.0の作り直しは、社内で「X-Ray」と呼ばれた。会社は理由、比べた案、困ったことまでを1本の長い記事で公開している。

:::fact
技術記事（2026年5月14日、Nikolaev氏とMann氏の連名）によれば、作り直した主な理由は4つある。Windowsへ広げたいこと、コードを組み立てる時間が延びていたこと、AppKitでは作りにくい画面が増えたこと、Mac専用の開発ができる人を採りにくいこと。OSごとに別々に作る案は、手間が2倍になり、Windows側の画面の部品の先行きにも不安があるとして退けた。Electronは、OSとの細かな連携がしにくく、macOSでは備え付けのWebKitを使いたいという理由で、Tauriは、外枠を細かく制御しにくく当時はまだ若いという理由で選ばなかった。
:::

選んだのは、外枠だけをOSごとに書き、中身を共有する形だ。

:::fact
同じ記事によれば、外枠はmacOSがSwift、WindowsがC#。中の画面は1つのReactのプロジェクトで、OSに備え付けのWeb表示の部品に描く。拡張機能とデータの読み書きは、常駐するNodeのプロセスが受け持つ。iOS版とも共有するデータの層と、ファイルの索引はRustで書く。動く環境が4つに増え、不具合の追跡は難しくなったと認めている。
:::

:::fact
メモリの使用量も公開した。よくある使い方で、1.0は約200〜300MB、2.0は約350〜450MB。主な窓を隠した状態の内訳は、Web表示が約120〜200MB、Nodeが約150〜200MB、Swiftの外枠が約40MBだ。会社はmacOSの `phys_footprint` という値で測っており、アクティビティモニタの数字は共有の部品を二重に数えると説明している。
:::

Webの技術で書いた画面は、放っておくとWebページのように動く。それを隠す工夫が、記事の後半を占める。

:::fact
macOSのWebKitは、見えていない窓の動きを遅くする。Raycastは、窓を閉じる代わりに透明にして「見えている」扱いのまま待たせ、呼び出したらすぐ出るようにした。窓を広げるときに空白が見えないよう、中のWeb表示は初めから広げた大きさにしてある。絵文字の一覧が遅れないよう、起動時に絵文字の書体を読み込んでおく、という細工まで書かれている。
:::

:::guess
この記事は、利用者への釈明と、開発者への求人を兼ねているとみられる。「Webで作ると重くて不自然になる」という反発は、公開の前から予想できた。フランスのMacGenerationは8月20日の記事で、滑らかさやメモリへの心配を持つ利用者がいることを伝えている。会社は増えたメモリを先に数字で示し、不自然さを消す手順を1つずつ書くことで、その議論を自分の土俵に置こうとしたと推測される。
:::

### 拡張機能の守り

:::fact
開発者向けの文書によれば、拡張機能はすべてソースが公開され、社員と有志が確かめてから一覧に載る。動くときは1つのNodeのプロセスの中で、拡張機能ごとに区切られた実行環境に入り、Raycastとは決められた窓口だけで話す。ただし、ファイルの読み書きや通信は「それ以上は隔離されていない」。書類フォルダーや画面の録画のような場所は、macOSがRaycastに与えた許可に従う。コードの危険を機械で調べる仕組みは、計画中とされている。
:::

:::guess
守りの中心は、技術の壁よりも、公開と人の目にあるとみられる。裏を返せば、Raycastに広い許可を与えた人ほど、入れた拡張機能にも同じ広さを渡すことになる。許可はアプリ単位で、拡張機能単位ではないからだ。使わなくなった拡張機能を消すことが、利用者の側でできる一番確かな守りだと推測される。
:::

## ビジネスモデル

入力欄は無料で、AIと同期が有料。2026年は、その境目と数え方の両方が動いた。

:::fact
公式マニュアル（2026年12月22日確認）によれば、個人向けは、無料、Pro（月10ドル、年払い96ドル）、Pro+（月20ドル）、Max（月50ドル）の4段階。毎月のAIクレジットは順に、なし、500、3,000、7,500。チーム向けは1人月15ドルのPro、25ドルのPro+、65ドルのMaxと、共有できるコマンドが5つまでの無料プランがある。使い残したクレジットは60日で消える。
:::

:::fact
8月25日の正式版で、試用の間は無料だった音声の書き起こしとAIとの会話が、Proの機能になった。Magicaの同日の記事によれば、自分のAPIキーを持ち込む使い方もProに含まれる。無料の利用者には、12月3日の2.15で、2,000語分の書き起こしが1回限りで付いた。
:::

9月10日には、AIの数え方が変わった。

:::fact
公式ブログによれば、AIは定額で使える形から、月ごとのクレジットを使う形になった。月額は変えず、これまで上乗せの料金だったAdvanced AIはPro+に名前を変え、Maxを新設した。理由として、AIへの頼みごとが1回の質問から何段階もの作業に変わり、費用が増えたこと、モデルを作る大企業のように費用を肩代わりできないことを挙げている。ProではClaudeやChatGPTの自分の契約をつなぐこともできる。
:::

:::fact
ドイツのiFun.de（2026年9月14日）は、利用者の反発を伝えている。年払いの途中で条件が変わったこと、すでにモデルの会社に払っている人もRaycastの有料契約が要ること、24時間たたずに1,000クレジットを使い切ったという報告があること、の3点だ。会社は、年払いの利用者には契約が終わるまでクレジットを5割増しにするとした。
:::

:::guess
同じ動きは、[Warp](/ja/articles/warp)や[Cursor](/ja/articles/cursor)など、他社のモデルを使って開発者向けの道具を作る会社に続いてきた。定額で始め、使われ方が重くなると、量で数える形に移る。Raycastに固有の難しさは、入力欄そのものが無料で十分に役立つことだろう。AIの条件に納得しない人は、AIだけを使わずに残れる。会社が「丸ごと無効にできる」と書くのは配慮であると同時に、離れる人を無料の利用者として引き留める設計にもなっているとみられる。
:::

## AIに渡した内容は、どこに残るか

入力欄には、何でも打ち込まれる。だから、AIに渡した文字の行き先は、ほかの道具より気にかける理由がある。

:::fact
公式マニュアルは「利用者のデータをAIモデルの学習に使わない」と書き、Raycastが用意するモデルについては、提供元が学習に使うことを契約で禁じているとする。Raycastは入力した内容を記録せず、使った量などの情報だけを残す。提供元にも原則として残らないが、例外がある。Mistral AIとxAIは30日間、AnthropicのClaude Fable 5.1と5.2、Claude Opus 5.6も30日間、内容を保持する。自分のAPIキーをつないだ場合の扱いは、このページには書かれていない。
:::

:::guess
例外がモデルの名前まで書かれていることは、選ぶ側の助けになる。仕事の内容を入れるなら、賢さや値段だけでなく、残る日数でモデルを選べるからだ。ただし、クレジットの消費を抑えるために自分の契約をつなぐと、守られ方もその契約のものに変わる。節約の手段が、約束の切り替わる境目でもある点は、見落とされやすいとみられる。
:::

Raycastの2026年は、作り手の都合を隠さずに出した1年だった。Windowsへ行くために重くなること、AIの費用を肩代わりできないこと。どちらも利用者にとってうれしい知らせではないが、理由と数字は公開されている。残る問いは、増えた150MBとクレジットの分だけ、入力欄が役に立つようになったと感じる人がどれだけいるかだ。
