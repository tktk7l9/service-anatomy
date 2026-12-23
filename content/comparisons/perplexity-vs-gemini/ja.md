---
title: "検索を壊しにいく側が、壊す相手のモデルも売っている — PerplexityとGeminiの共犯関係"
description: "Google検索に挑むAI答えエンジンPerplexityと、Google自身のAI Gemini。対立関係に見えて、実はPerplexityのAgent APIはGoogleのGeminiを含む複数モデルを、各モデルの公表料金のままルーティング先に加えている。配信網をゼロから作ろうとするPerplexity(Cometブラウザ)と、Search・Android・Workspaceという配信網をすでに持つGemini——2社の非対称な戦いを解剖する。"
lead: "PerplexityはGoogle検索の存在意義そのものに挑む「答えエンジン」だ。それなのに、Perplexity自身のAPIドキュメントには、ルーティング先の1つとしてGoogleの名前が並ぶ。壊しにいく相手のモデルを、自社製品の一部として売っている。配信網をChromiumベースの自社ブラウザCometでゼロから作ろうとするPerplexityと、Search・Android・Workspaceという世界最大級の配信網をすでに持つGemini——机上の対立関係と、実際の依存関係が食い違う2社を解剖する。"
slugA: "perplexity"
slugB: "gemini"
publishedAt: "2026-07-23"
updatedAt: "2026-12-22"
lastVerified: "2026-12-21"
sources:
  - label: "Perplexity公式APIドキュメント: Pricing（Agent APIがGoogle等のモデルを各モデルの公表料金で提供）"
    url: "https://docs.perplexity.ai/getting-started/pricing"
    accessedAt: "2026-12-21"
  - label: "Perplexity公式APIドキュメント: Agent API Models（Geminiモデル8種の掲載）"
    url: "https://docs.perplexity.ai/docs/agent-api/models"
    accessedAt: "2026-12-21"
  - label: "Google DeepMind公式: Geminiモデルページ"
    url: "https://deepmind.google/models/gemini/"
    accessedAt: "2026-12-21"
  - label: "Google One公式: AI Plans（Google AI Plus/Pro/Ultra）"
    url: "https://one.google.com/about/google-ai-plans/"
    accessedAt: "2026-12-21"
  - label: "Wikipedia: Perplexity AI（Cometブラウザ・資金調達推移の集約）"
    url: "https://en.wikipedia.org/wiki/Perplexity_AI"
    accessedAt: "2026-12-21"
  - label: "TechCrunch: Perplexity raises at $35B valuation with participation from Nvidia（2026-12-14）"
    url: "https://techcrunch.com/2026/12/14/perplexity-raises-at-35-billion-valuation-with-participation-from-nvidia/"
    accessedAt: "2026-12-21"
  - label: "SiliconANGLE: Perplexity AI reveals Nvidia backed it with fresh funding at a cool $35B valuation（2026-12-14）"
    url: "https://siliconangle.com/2026/12/14/perplexity-ai-reveals-nvidia-backed-it-with-fresh-funding-at-a-cool-35b-valuation/"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Google will pay SpaceX $920M per month for compute（2026-06-05）"
    url: "https://techcrunch.com/2026/06/05/google-will-pay-spacex-920m-per-month-for-compute/"
    accessedAt: "2026-12-22"
  - label: "Google公式ブログ: Q3 2026 earnings call: Remarks from our CEO（2026-10-28）"
    url: "https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/"
    accessedAt: "2026-12-22"
---

[Perplexity](/ja/articles/perplexity)は、リンク一覧ではなく引用付きの回答を返す「答えエンジン」として、Google検索という巨人の存在意義そのものに挑んでいる。それなのに、Perplexity自身のAPIドキュメントを読むと、ルーティング先の1つとして挑んでいる相手——Google——の名前が並ぶ。

## 壊しにいく相手のモデルを、自社製品として売る

:::fact
[Perplexity](/ja/articles/perplexity)の記事によれば、公式APIドキュメントにはAgent APIがOpenAI・Anthropic・Google・xAI等のサードパーティモデルを、モデルごとに示した料金で提供すると明記されている（2026年12月21日の料金ページは「各モデルの料金とツールの料金」でトークン単位に課金すると書く）。モデル一覧には、Gemini 3.1 ProやGemini 3.8 FlashなどGoogleのモデル8種が並んでいた（2026年9月28日確認）。

2026年12月21日の一覧も8種で、顔ぶれはGemini 4 Argon・Carbon・Hydrogen・Neon、Gemini Helium、Gemini 3.8・3.7・3.6 Flashに入れ替わっている。[Gemini](/ja/articles/gemini)の記事によれば、GoogleはGemini 4 Carbon・Neon・Hydrogen等の自社モデル群を、Google DeepMindの公式ページで公開している（2026年12月21日確認。9月28日時点はGemini 3.8 Flash・Gemini 3.1 Pro等）。
:::

Perplexityのユーザーは、Google検索を経由せずに情報へたどり着くためにPerplexityを使う。それでいて、その回答生成の裏側では、Googleが作ったモデル自体を選んで使うことができる。競合関係と依存関係が、同じ製品の中で同居している。

:::pull
検索の存在意義を壊しにいく側が、壊す相手のモデルを自社の商品棚に並べている。競合というより、同じ土俵の中でレイヤーだけがずれた関係だ。
:::

:::guess
この構図は、Perplexityにとって「どのAIモデルを使うか」と「どう情報を届けるか」が別々の勝負であることを示していると考えられる。モデルの性能そのものでは、自社開発のSonarに加えて他社の最良のモデルを取り込む方が製品として強く、そこにGoogleを含めない理由はない。一方で「情報の届け方」——引用付きの回答、2025年末までに広告をやめた画面——という体験の層こそが、Perplexityが実際にGoogleと戦っている場所だ。技術的には協力し、体験の層で対立するという二重構造が、AI企業同士の競合が単純な敵対関係では説明できないことを示している。
:::

## 配信網をゼロから作る側と、すでに持つ側

情報を届ける「場所」をめぐる戦いでは、両社の立ち位置は非対称だ。

:::fact
[Perplexity](/ja/articles/perplexity)の記事によれば、Chromiumベースの自社ブラウザCometは2025年7月にサブスクリプション限定でリリースされ、同年10月に無料開放された。[Gemini](/ja/articles/gemini)の記事によれば、Geminiは既にGoogle Search・Workspace（Gmail/Docs/Sheets）・Android・Chrome・Google Photos・Messagesという既存のGoogle製品群に組み込まれ、PixelやGalaxyでは標準アシスタントとして採用されている。Geminiアプリの月間利用者は、2026年第3四半期に10億人を超えた。
:::

:::guess
Perplexityがブラウザという入り口をゼロから作らなければならないのは、検索エンジンでもOSでもデバイスでも配信網を持たない独立系企業だからだと考えられる。Cometは、Googleがすでに持っている「ユーザーが最初に開く画面」という資産を、後発が獲得するための唯一の現実的な手段とみられる。対してGeminiは、[Geminiの記事](/ja/articles/gemini)で見た「チップも配信網も自社所有」という構造の一部として、新しいアプリを作る必要すらなく既存製品への機能追加だけで数十億人に届く。Perplexityが評価額212億ドル(2026年初頭)、2026年12月には350億ドル（CEOのLinkedIn投稿を伝えたTechCrunchの報道。調達額は非公表）という独立企業としての資金調達を積み重ねてこの差を埋めようとしているのに対し、GeminiはAlphabetという親会社の既存の配信網と資本を前提にできる——同じAI競争の中で、必要な投資の性質がまったく異なっている。
:::

## 2026年に、二つの前提が動いた

:::fact
[Perplexity](/ja/articles/perplexity)の記事によれば、CEOは2026年12月、今年処理したトークンの74%を、作業を代行するエージェント（ComputerとTeammates）が使ったと述べた。売上の50%超は従量課金、48%は企業向けだという。[Gemini](/ja/articles/gemini)の記事によれば、Googleは2026年10月から、月9億2,000万ドルでSpaceXのデータセンターのGPUを借りている。
:::

:::guess
初めの対立の軸は「検索」と「配信網」だった。1年のあいだに、Perplexityの主戦場は検索から企業の作業へ移り、Googleの側では、自前で足りていたはずの計算資源が足りなくなった。Perplexityは配信網を正面から奪いにいくより、企業の仕事の中に場所を取るほうへ力を移し、Googleは配信網で集めた10億人の利用を、どの計算資源でまかなうかを問われているとみられる。検索の席を奪い合う関係は、両社の競争の一部にすぎなくなってきたと考えられる。
:::

Perplexityは、壊しにいく相手のモデルを自社製品の一部として使いながら、その相手が既に持っている配信網だけは自力で作らなければならない。機械比較で重なるのは、Perplexityがルーティング先として扱うGeminiモデルの1件だけで、チップ・配信網・課金基盤といった残りの層は重ならない。両社が同じ市場で、モデル・配信網という異なるレイヤーに異なる立ち位置で臨んでいるからだ。PerplexityとGeminiの解剖から見えるのは、AI企業同士の競合が、技術的な協力と体験層での対立を同時に抱えながら進む、単純な敵対関係には収まらない構図である。

訂正（2026年9月28日）。初版では「機械比較の共有技術がゼロ」と書いていたが、誤りだった。Perplexityの記事のtechStackに、本文で述べていたルーティング先のGeminiモデルと、クラウド基盤（AWS、Microsoft Azure）が入っていなかった。項目を足して照合し直すと、共有技術はGeminiの1件になる。
