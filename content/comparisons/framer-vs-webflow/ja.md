---
title: "FramerとWebflowの比較 — 絵を描くように作るか、CSSを組むように作るか"
description: "コードを書かずにWebサイトを作って公開できるFramerとWebflowを、公式の料金ページとヘルプから比べる。編集画面の考え方、ブログを載せたときと2言語にしたときの月額、記事の件数と通信量の上限、コードを持ち出せるか、AIエージェントのつなぎ方、入力がAIの学習に使われるか。どちらが向くかを条件ごとに分けて書く（2026年12月23日時点）。"
lead: "どちらも、画面の上で作ったものがそのまま本番のサイトになる。分かれるのは、画面に何が並んでいるかだ。Framerの編集画面はデザインツールで、Webflowの編集画面はCSSの設定表に近い。この違いは、覚える早さだけでなく、記事が増えたときの料金と、やめるときに手元に残るものにも続いている。"
slugA: "framer"
slugB: "webflow"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
sources:
  - label: "Framer公式: 料金ページ"
    url: "https://www.framer.com/pricing"
    accessedAt: "2026-12-23"
  - label: "Webflow公式: Plans & pricing"
    url: "https://webflow.com/pricing"
    accessedAt: "2026-12-23"
  - label: "Framer公式ヘルプ: Can I export my website to HTML and self-host it?"
    url: "https://www.framer.com/help/articles/can-i-export-my-website-to-html-and-self-host-it/"
    accessedAt: "2026-12-23"
  - label: "Webflow公式ヘルプ: How do I export my Webflow site code?"
    url: "https://help.webflow.com/hc/en-us/articles/33961386739347"
    accessedAt: "2026-12-23"
  - label: "Framer公式: Framer vs Webflow（Framer側の比較ページ）"
    url: "https://www.framer.com/compare/framer-vs-webflow"
    accessedAt: "2026-12-23"
  - label: "Webflow公式: Webflow vs Framer（Webflow側の比較ページ）"
    url: "https://webflow.com/vs/framer"
    accessedAt: "2026-12-23"
  - label: "Framer公式: External agents（Framer MCP）"
    url: "https://www.framer.com/agents/external"
    accessedAt: "2026-12-21"
  - label: "Framer公式ブログ: Building Agents for Framer（2026-06-16）"
    url: "https://www.framer.com/blog/building-framer-agents/"
    accessedAt: "2026-09-29"
  - label: "Framer公式ブログ: Traffic-aware Pre-Rendering（2025-10-22）"
    url: "https://www.framer.com/blog/dynamic-optimization/"
    accessedAt: "2026-09-29"
  - label: "Webflow公式ブログ: Webflow Cloudの発表"
    url: "https://webflow.com/blog/webflow-cloud"
    accessedAt: "2026-09-28"
  - label: "Webflow公式アップデート: GSAPを100%無料に（2025-04-30）"
    url: "https://webflow.com/updates/gsap-becomes-free"
    accessedAt: "2026-09-28"
  - label: "Webflow公式ブログ: Webflow Conf 2026の主な発表（2026-09）"
    url: "https://webflow.com/blog/webflow-conf-2026-announcements"
    accessedAt: "2026-12-21"
  - label: "Framer公式: AI Notice 第1.3版（2026-11-12施行）"
    url: "https://www.framer.com/legal/ai-notice"
    accessedAt: "2026-12-22"
  - label: "Webflow公式: Webflow AI: Our approach（顧客データと学習）"
    url: "https://webflow.com/ai/our-approach"
    accessedAt: "2026-12-22"
---

[Framer](/ja/articles/framer)と[Webflow](/ja/articles/webflow)は、コードを書かずにサイトを組み、同じ会社のサーバーで公開するところまでを引き受けるサービスだ。会社の紹介サイトや新製品のページを、デザイナーが一人で作って出したいときに、並べて名前が挙がることが多い。

この記事は、両社の料金ページとヘルプを読んで、2026年12月23日にまとめた。金額は米ドルで、年払いを選んだときの1か月あたりの額だ。両社とも相手と自社を比べるページを出しているが、そこにあるのは自社の主張なので、数字は料金ページとヘルプで確かめられたものを使う。

## 編集画面に、何が並んでいるか

Framerは、画面の案を描くためのデザインツールとして始まり、2022年にサイトを公開する道具へ作り直された。キャンバスの好きな場所に要素を置いて動かす感覚が、いまも中心にある。Webflowは2013年の創業からずっと、CSSを画面で組む道具だ。パネルにはflexbox、grid、margin、paddingという言葉がそのまま並ぶ。

| | Framer | Webflow |
| --- | --- | --- |
| 作り方の感覚 | デザインツール | CSSの設定を画面で組む |
| 早く慣れる人 | Figmaなどでデザインをしてきた人 | HTMLとCSSの考え方を知っている人 |
| 公開されるもの | Reactで動くサイト | HTMLとCSSのサイト。コードで作った部品も置ける |
| 動きの付け方 | Motion（もとは自社のライブラリ） | GSAP（2024年に事業ごと買収） |
| 同じサイトの隣でアプリを動かす | なし（部品やプラグイン、APIで広げる） | Webflow Cloud（Next.jsやAstroのアプリ） |

どちらの会社も、この違いを自分で認めている。Framerの比較ページは、CSSのクラスで考えるチームにはWebflowが向くと書く。Webflowの比較ページは、Framerのほうがたいてい早く覚えられると書く。

:::guess
早く覚えられることと、あとで困らないことは別の話だ。ページが数枚なら、Framerの自由さがそのまま速さになる。数十枚を何人かで直し続けるなら、Webflowのように、見た目の決まりをクラスにまとめておく作り方のほうが、直し漏れは出にくいとみられる。
:::

## 毎月の料金

| | Framer | Webflow |
| --- | --- | --- |
| 無料 | 通信量5GB。Framerのドメインで公開 | 静的ページ2枚、通信量1GB、記事など50件まで。webflow.ioのドメインで公開 |
| 安いプラン | Basic：10ドル。30ページ、通信量50GB、記事など1,000件（種類は2つまで） | Basic：15ドル。静的ページ300枚、通信量10GB。記事の管理（CMS）はなし |
| 上のプラン | Pro：30ドル。150ページ、通信量100GB、記事など2,500件（10種類まで） | Premium：25ドルから。通信量50GBから、記事など20,000件（40種類まで） |
| 編集する人を1人増やす | 20ドル | 39ドル（全機能）か15ドル（機能を絞った席） |
| 言語を増やす | 1言語につき20ドル | 9ドル（3言語、月1万語まで）か29ドル（10言語、月5万語まで） |

いちばん大きな分かれ目は、ブログやお知らせのように、同じ形のページを増やしていく仕組み（CMS）がどのプランから付くかだ。Framerは10ドルのBasicから使える。Webflowは15ドルのBasicには付かず、25ドルのPremiumからになる。

当サイトの計算では、代表的な使い方の月額は次のようになる。

| 作るもの | Framer | Webflow |
| --- | --- | --- |
| 数ページの紹介サイト | 10ドル | 15ドル |
| 紹介サイトとブログ | 10ドル | 25ドル |
| 紹介サイトとブログを、2言語で | 30ドル | 34ドル |
| 記事が5,000件ある読み物のサイト | 30ドル（Basicと記事の追加） | 25ドルから |

記事が1,000件までならFramerが安く、それを超えるとWebflowが安くなる。Framerは10,000件ごとに20ドルで枠を足せて、40,000件が上限だ。Webflowは25ドルの時点で20,000件まで入る。記事の数より先に、種類の数で上のプランが要ることもある。ブログ、事例、スタッフ紹介と3種類を分けて持つだけで、FramerのBasicの枠を超える。

:::fact
Webflowの料金は二階建てになっている。サイトを公開するためのプランとは別に、作業場所（ワークスペース）のプランがあり、無料のStarterのほか、Coreが19ドル、Growthが49ドル、個人で受託する人向けのFreelancerが16ドルだ。上の計算は無料のStarterで足りる場合の額で、コードの書き出しや、公開前のサイトを3つ以上並べたいときは、作業場所の分が加わる。
:::

## やめるときに、何が手元に残るか

:::fact
Framerの公式ヘルプは、自分のサーバーに置くためのHTMLの書き出しは提供していないと答えている。サイトの表示の速さや公開の仕組みが、Framerのサーバーで動く部分に頼っているためだという。
:::

:::fact
Webflowは、有料のワークスペースのプランで、全ページのHTML、CSS、JavaScript、画像を書き出せる。ただし、書き出したものはそのままでは元のサイトと同じには動かない。公式ヘルプによれば、記事を並べた部分は空になり、フォームの受け付けとサイト内検索は動かず、言語は主なもの1つだけになり、パスワードをかけていたページは誰でも見られる状態になる。記事のデータは、別にCSVで書き出せる。
:::

「Webflowはコードを持ち出せる」という説明は正しいが、持ち出せるのは見た目と文章だ。ブログのあるサイトを引っ越すなら、どちらから出るときも作り直しに近い。違いが効くのは、数ページの紹介サイトを、いつか自分のサーバーに移すかもしれない場合になる。

:::pull
Framerはサイトを書き出せない。Webflowは書き出せるが、記事とフォームは置いてくることになる。
:::

## AIに頼めること

両社とも、文章で頼めばページを作り、直すAIを編集画面に入れている。どちらも、作ったあとに手で直せる状態で残る。違いは、AIの使用量の数え方と、外のAIからのつなぎ方に出る。

- **Framer**：無料で月500、Basicで1,000、Proで3,000のAIクレジットが付く。2026年6月の公式ブログによれば、1ページを丸ごと作るのに40秒から100秒ほどかかる。ClaudeやChatGPTなどの外のAIからは、Framer MCPという接続口を通してキャンバスと記事を直せる。変更は、公開を指示するまで下書きのままだ。
- **Webflow**：作業場所のプランごとに月200から400のAIクレジットが付く。外のAIからはWebflow MCPでつなぐ。2026年9月の発表会では、既にあるプログラムとサイトを一つの環境で扱うSource（限られた人への試験公開）や、サイト全体を枝分かれさせて大きな公開を準備するReleasesを並べた。

クレジットの数は、数え方が会社ごとに違うので、500と200をそのまま比べても意味はない。

## 入力した内容は、AIの学習に使われるか

:::fact
Framerは、Enterprise以外のプランでは、設定でオフにしない限り、入力と出力を自社のAIの学習と改善に使える（2026年11月12日施行のAI Notice）。Webflowは、顧客のデータを生成AIの学習に使わず、モデルの提供元にも契約で禁じていると書いている。
:::

お客のサイトを預かって作る人は、Framerを使うなら、最初にワークスペースの設定で学習をオフにしておきたい。各社の扱いは[AIの学習に使われるかの一覧](/ja/ai-training)にまとめている。

## どう選ぶか

- **数ページのサイトを、早く、安く出したい**。Framerになる。10ドルで独自ドメインとブログまでそろう。
- **記事や事例を増やし続ける**。Webflowが向く。記事が1,000件か、種類が2つを超えると、料金の関係が逆になる。
- **HTMLとCSSがわかる。見た目の決まりをそろえて、何人かで直していく**。Webflowのほうが、覚えたことが無駄にならない。
- **いつか自分のサーバーに移すかもしれない**。書き出せるWebflowになる。フォームと記事の仕組みは作り直す前提で考える。
- **サイトと同じドメインで、会員向けの画面や計算の道具も動かしたい**。Webflow Cloudがある。コードを書ける人がいるなら、サイトだけ別の道具で作り、アプリは[Vercel](/ja/articles/vercel)や[Cloudflare](/ja/articles/cloudflare)に置く形も比べたい（[VercelとCloudflareの比較](/ja/compare/vercel-vs-cloudflare)）。
- **日本語の画面と日本語の相談窓口がほしい**。[STUDIO](/ja/articles/studio)も候補になる（[STUDIOとWebflowの比較](/ja/compare/studio-vs-webflow)）。

どちらも無料のまま試せる。見比べるなら、トップページの1枚目ではなく、2枚目のページを作ってみるのがいい。1枚目で決めた見た目を、2枚目でどうやって使い回すか。そこで手が止まらないほうが、自分に合った道具だ。
