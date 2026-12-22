---
title: "同じ問いへの正反対の回答 — XとBlueskyが描く「プラットフォームは誰のものか」の分岐点"
description: "旧Twitterの後継Xと、分散型SNSのBluesky。「透明性」という同じ言葉を掲げながら、技術構成に共有技術ゼロというまったく異なる答えに辿り着いた2社を、公開の中身・所有構造・利用者の推計・収益の作り方の4点で比べる。"
lead: "Xは自社アルゴリズムをGitHubで公開する。Blueskyはプラットフォームそのものを乗り換え可能な仕様として公開する。同じ「透明性」という言葉を掲げながら、両社は技術も所有構造もまったく別の答えに辿り着いた。DeepL vs Nani翻訳に続き、ここでも共有技術はゼロだった。"
slugA: "x"
slugB: "bluesky"
publishedAt: "2026-07-20"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
sources:
  - label: "Elon Musk（公式X投稿）: xAIによるX買収発表（2025-03-28）"
    url: "https://x.com/elonmusk/status/1905731750275510312?lang=en"
    accessedAt: "2026-07-20"
  - label: "Bluesky公式ブログ: $100MシリーズB開示（2026-03・PBC/CEO交代の言及）"
    url: "https://bsky.social/about/blog/03-19-2026-series-b"
    accessedAt: "2026-09-28"
  - label: "Bluesky公式ドキュメント: Federation Architecture（PDS/Relay/AppView）（Internet Archive）"
    url: "https://web.archive.org/web/20260806102822/https://docs.bsky.app/docs/advanced-guides/federation-architecture"
    accessedAt: "2026-10-03"
  - label: "AT Protocol公式: Protocol Overview（DID・署名付きリポジトリによるサーバーの関与なしの移行）"
    url: "https://atproto.com/guides/overview"
    accessedAt: "2026-10-03"
  - label: "GitHub公式: xai-org/x-algorithm（For Youフィードの現行公開コード・2026-01〜）"
    url: "https://github.com/xai-org/x-algorithm"
    accessedAt: "2026-09-28"
  - label: "SpaceX IR: Form 10-Q（Space Exploration Technologies Corp.・2026年第2四半期・xAI買収とAIセグメント）"
    url: "https://s21.q4cdn.com/184289198/files/doc_financials/2026/q2/dc41a8f3-2234-40ec-95e3-3867336ae181.pdf"
    accessedAt: "2026-09-28"
  - label: "Stock Titan: SpaceX Q3 2026 earnings（2026-10-20発表の決算まとめ）"
    url: "https://www.stocktitan.net/articles/spacex-q3-2026-earnings-ai-revenue-passes-starlink"
    accessedAt: "2026-12-21"
  - label: "TechCrunch: XとBlueskyの利用者数の推計（Similarweb・2026-08-11）"
    url: "https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/"
    accessedAt: "2026-12-22"
  - label: "Skyscraper: Blueskyの登録者数の推移（第三者の集計・2026年12月）"
    url: "https://getskyscraper.com/blog/how-many-people-use-bluesky-2026-user-growth"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Blueskyの送金機能の計画（2026-10-15）"
    url: "https://techcrunch.com/2026/10/15/bluesky-wants-to-make-it-easier-to-buy-sell-and-fundraise-on-the-network/"
    accessedAt: "2026-12-22"
  - label: "AT Protocol公式ブログ: IETFのATP作業部会（2026-04-02）"
    url: "https://atproto.com/blog/kicking-off-the-atp-working-group"
    accessedAt: "2026-12-22"
  - label: "Public Ledger of Credentials Organization: 設立の発表（2026-09-28）"
    url: "https://blog.plcred.org/3mwlphq42d227"
    accessedAt: "2026-12-22"
---

[X](/ja/articles/x)と[Bluesky](/ja/articles/bluesky)は、SNSに対する同じ不満——運営がプラットフォームを握り、ユーザーは間借り人でしかない——への回答として生まれた。だが両記事のtechStackを機械的に突き合わせると、共有技術は1つも見つからなかった。同じ問題意識から出発しながら、2社はインフラのレベルでまったく異なる答えに辿り着いている。

:::fact
Xは推薦アルゴリズム（2023年公開のThe Algorithmと、2026年1月からのx-algorithm）とCommunity Notesの採点コードという2つのコンポーネントをGitHubで公開しているが、サービス間通信のFinagleもライブラリとして公開している。一方で、土台となる分散DBのManhattanは設計がブログで説明されているだけで、本番のインフラは自社で運用している。Blueskyは逆に、土台となるプロトコル（AT Protocol）とサーバー実装（PDS）そのものをOSSで公開し、誰でも自前のPDSを立てて参加できる設計になっている。両者のtechStackに重なる技術トークンはゼロだった。
:::

:::pull
Xは「アルゴリズムを見せる」ことで透明性を語り、Blueskyは「運営を乗り換えられる」ことで透明性を語る。同じ単語が、まったく違う設計思想の看板になっている。
:::

## 「公開する」の中身が違う

Xの公開は、中央集権アーキテクチャの上に乗った「窓」だ。推薦アルゴリズムのコードは読めるが、それが動いている本番の基盤は、Manhattanをはじめ自社の運用のなかにある。2023年公開のリポジトリは2025年9月で更新が止まったものの、2026年1月からはxAI名義の「x-algorithm」で公開が続き、2026年9月の更新も確認できる。ただし運用主体は1社のままで、XはxAI（現在の名称はSpaceXSI）とともにSpaceXの傘下にある。

Blueskyの公開は、アーキテクチャそのものの設計原則だ。PDS（個人データサーバー）はDIDと署名付きリポジトリで検証可能なため、運営元のBluesky Social, PBCが気に入らなくなれば、ユーザーはデータとフォローグラフを持って別のPDSへ移れる。公式ドキュメントが明記する「サーバーの協力なしに移行できる」という設計は、Xの「見せる透明性」とは次元が異なる「乗り換えられる透明性」だ。

2026年には、この仕様そのものを会社の外へ出す動きも進んだ。

:::fact
AT Protocolの公式ブログ（2026年4月2日）によれば、標準化団体のIETFにこのプロトコルの作業部会ができた。アカウントの識別子を管理するPLCディレクトリも、スイスの登録団体「Public Ledger of Credentials Organization」が9月28日に設立を発表し、Blueskyから資産と運用を引き継ぐ予定だとしている。
:::

:::guess
この違いは、両社が「誰が運営してもいい」という前提を受け入れているかどうかに帰着するとみられる。Xの公開はあくまで現運営（SpaceX）の説明責任の一部として設計されており、運営そのものを代替可能にする発想は組み込まれていない。Blueskyは逆に、運営元が交代可能であることを仕様の中心に据えており、公式ドキュメント自身が「Relayは少数の大規模事業者に収斂する」という将来像を語りながらも、PDS単位での自律性は手放していない。透明性という同じ言葉が、Xでは「見る権利」、Blueskyでは「出る権利」を指している。
:::

訂正（2026年9月28日）。初版では、Xの推薦アルゴリズムについて「コードの更新自体も2025年9月で止まっている。公開は象徴的なジェスチャー」と書いていたが、誤りだった。更新が止まったのは2023年公開のリポジトリで、2026年1月19日からは別のリポジトリ「x-algorithm」で公開が続いている。運用主体の記述も、2026年2月のSpaceXによるxAI買収に合わせて改めた。追記（2026年10月2日）。Finagleを非公開の自社インフラと書いていた箇所も、公式リポジトリで公開されているライブラリであることに合わせて直した。

## 所有構造という、もう1つの分岐点

Xは2022年に非公開化され、2025年3月にxAIと合併し、2026年2月にはそのxAIごとSpaceXに買収された。SpaceXは2026年6月にNasdaqへ上場したため、Xはいま上場企業の傘下にある。SpaceXの10-QはXをAIセグメントに含めて開示しており、2026年第2四半期の広告売上は3.67億ドルだった。2026年10月20日に発表された第3四半期（7〜9月）では、Super Intelligence部門の広告売上が5.38億ドルで、前四半期から約47%増えた（Stock Titanの決算まとめによる）。どちらの期も、X単体の損益は区分して示されていない。買収・合併という資本取引によって所有構造が決まる、伝統的な株式会社の枠組みの中にいる。

Blueskyの運営元は公益法人（PBC）で、監視型広告への依存を避ける方針を掲げている。とはいえBlueskyもまた1億ドル規模の資金調達を受けたベンチャー企業であり、無償の理想だけで動いているわけではない。収益は公表されていないが、2026年10月15日のTechCrunch Disruptで、CEOのToni Schneider氏らは「今後数か月のうちに」送金の機能を入れると話した。広告に頼らずに稼ぐ第一歩という位置づけで、手数料や開始日は示されていない。

:::guess
資本構造の違いは、両社が「誰のために作っているか」という優先順位の違いとして現れているとみられる。Xは非公開化からxAI、SpaceXへと所有者を変えるなかで、Musk氏の経営判断に所有構造が連動してきたように見え、Blueskyは公益法人という器を選ぶことで、少なくとも建前上は広告主・投資家よりもユーザーの利益を優先する立場を取っている。ただしBlueskyの収益化はまだ計画の段階で、資金が尽きればこの理念を維持できるかは未知数だ。「見せる透明性」を掲げるXの単体の損益が外から見えにくいのと同様に、「乗り換えられる透明性」を掲げるBlueskyも、収益化という一点では最も不透明な部分を抱えている。
:::

## 利用者の推計では、差は40倍ある

設計の優劣と、使われている量は別の話だ。

:::fact
TechCrunch（2026年8月11日）が伝えたSimilarwebの推計では、2026年7月のモバイルアプリの日間利用者は、Xが1億2,370万人（前年同月比7%減）、Blueskyが約300万人（同25.6%減）だった。Blueskyの月間利用者は、2024年第4四半期の平均約2,210万人から2026年第2四半期の1,070万人へ減った。登録者の累計は増え続けており、第三者の集計で2026年12月に4,800万人を超えた。推計はモバイルアプリだけを数え、Web版や他社製のアプリを含まない。Blueskyは日間・月間の利用者数を公表していない。
:::

:::guess
どちらも減っているが、意味は違うとみられる。Xの減少は、広告の売上に直接響く。Blueskyの減少は、まだ売上のない会社にとって、これから始める送金の土台が小さくなることを意味する。一方で、AT Protocolの上には他社製のアプリも増えており、Blueskyのアプリの利用者数だけでは仕様の広がりを測れない。TechCrunchも、Schneider氏はアプリそのものよりプロトコルを重く見ていると伝えている。
:::

XとBlueskyは、SNSへの同じ不満から出発しながら、透明性を「見る権利」に翻訳するか「出る権利」に翻訳するかで袂を分かった。techStackに共有技術がゼロだったという事実は、この分岐が思想だけでなくインフラの選択そのものに刻まれていることを示している。どちらの答えが正しいかではなく、同じ問いにこれほど違う実装があり得るという事実そのものが、この対決解剖の収穫だ。

訂正（2026年9月28日）。初版では「Xは非公開企業（現在はxAI Holdings Corpの一部）で、財務諸表を一切公開していない」と書いていたが、公開時点ですでに事実と合っていなかった。SpaceXは2026年2月2日にxAIを買収し、2026年6月に上場している。Xの広告売上はSpaceXの提出書類でAIセグメントの一部として開示されている。techStackの機械照合の結果（共有技術ゼロ）は変わらない。
