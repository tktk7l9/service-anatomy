---
service: "X"
title: "無料で書けるのは1日50件 — 変わり続けるXを、自分に合わせて使う"
description: "日本で13〜79歳の44.7%が使うX（旧Twitter）。2026年は、無料の投稿が1日50件までになり、DMは「チャット」に替わり、収益分配は終わり、有料プランはAIとひとまとめになった。円の料金、流れてくる投稿の直し方、写真をGrokに加工させない設定、保護者の機能、報酬の条件と、おすすめのコードを公開するSpaceX傘下の会社の形を解剖する（2026年12月28日時点）。"
lead: "無料の投稿は1日50件まで。一番安い有料プランは月1,280円。DMは暗号化できるようになったが、いつもではない。2026年に変わったことを、読むだけの人、書く人、子どもに使わせる人の順に確かめ、おすすめの計算式を公開しながらロケットの会社の一部になったXの形まで読み解く。"
category: media
tags: [social-media, ai, open-source, moderation, x-corp, messaging, child-safety, creator-economy]
publishedAt: "2026-07-20"
updatedAt: "2026-12-28"
lastVerified: "2026-12-22"
serviceUrl: "https://x.com/"
vendor: "X Corp. (Space Exploration Technologies Corp.)"
origin: "US"
heroTheme: "x"
scores: { product: 3.5, ux: 3.5, tech: 4.0, business: 3.0 }
techStack:
  - layer: "分散データベース"
    name: "Manhattan"
    confidence: confirmed
    evidence: "公式エンジニアリングブログが、毎秒数百万件のクエリを低遅延で処理するために開発した自社製のリアルタイム多テナント分散DBと説明（2014年4月2日公開。2026-10-02時点で公式ページはボット確認画面を返すため、Wayback Machineの2026-06-03保存分で本文を確認）"
    evidenceUrl: "https://blog.x.com/engineering/en_us/a/2014/manhattan-our-real-time-multi-tenant-distributed-database-for-twitter-scale"
  - layer: "サービス間通信"
    name: "Finagle"
    confidence: confirmed
    evidence: "GitHub公式リポジトリ（twitter/finagle）で、耐障害性を備えたプロトコル非依存のRPCシステムとして公開。2026年8月13日の更新を確認"
    evidenceUrl: "https://github.com/twitter/finagle"
  - layer: "推薦アルゴリズム"
    name: "X For You Feed Algorithm (open source)"
    confidence: confirmed
    evidence: "GitHub公式リポジトリ（xai-org/x-algorithm）で「For You」フィードの中核コードを公開。2026年1月作成・Rust中心・Apache-2.0・3.3万Star超、2026-10-01の更新を確認。2023年3月公開の旧リポジトリ twitter/the-algorithm（7.3万Star超）は2025年9月で更新が止まっている（いずれも2026-10-02時点）"
    evidenceUrl: "https://github.com/xai-org/x-algorithm"
  - layer: "モデレーション"
    name: "Community Notes (scoring algorithm open source)"
    confidence: confirmed
    evidence: "GitHub公式リポジトリ（twitter/communitynotes）でノート採点・ランキングのコードとデータを公開し継続更新中（2026-10-01時点の更新を確認）"
    evidenceUrl: "https://github.com/twitter/communitynotes"
  - layer: "AI統合"
    name: "Grok (xAI)"
    confidence: confirmed
    evidence: "SpaceXのForm S-1（2026-05-20）が、XにGrokのモデルをネイティブ統合しており、当時のBasic・Premium・Premium+の各プランがGrokの優先利用を含むと説明。SpaceXSI（旧xAI）の開発者向けドキュメント（docs.grok.com）は最新のテキストモデルをGrok 4.7と表示（2026-12-22）"
    evidenceUrl: "https://www.sec.gov/Archives/edgar/data/1181412/000162828026036936/spaceexplorationtechnologi.htm"
  - layer: "エッジ/CDN"
    name: "Cloudflare + Envoy"
    confidence: likely
    evidence: "当サイトのHTTPヘッダー実観測（server: cloudflare envoy、2026-10-02）。公式ドキュメントでの明言は見当たらない"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Plus", monthly: 1280, yearly: 12800, inApp: { monthly: 1580 } }
    - { name: "Premium", monthly: 5280, yearly: 52800 }
    - { name: "Super", monthly: 17800, yearly: 178000, inApp: { monthly: 19800 } }
    - { name: "Ultra", monthly: 34800, yearly: 348000, inApp: { monthly: 40800 } }
  note: "X、Grok、Cursorの有料プランは、1つの契約「The X Subscription」にまとまっている。前からX Premium（月980円）を払っている人は同じ料金のまま続けられ、切り替えると元には戻せない。"
  sourceUrls:
    - "https://grok.com/pricing"
    - "https://forest.watch.impress.co.jp/docs/news/2147453.html"
    - "https://www.gamebusiness.jp/article/2026/10/14/28307.html"
    - "https://www.comnico.jp/we-love-social/x-subscription"
sources:
  - label: "SEC: SpaceX Form S-1（2026-05-20提出。xAI・Xの取得、MAU、有料会員数、売上内訳、Xの借入）"
    url: "https://www.sec.gov/Archives/edgar/data/1181412/000162828026036936/spaceexplorationtechnologi.htm"
    accessedAt: "2026-10-02"
  - label: "SpaceX IR: Form 10-Q（2026年6月期。IPOの完了、広告売上、Xのタームローン返済）"
    url: "https://s21.q4cdn.com/184289198/files/doc_financials/2026/q2/dc41a8f3-2234-40ec-95e3-3867336ae181.pdf"
    accessedAt: "2026-11-03"
  - label: "Elon Musk（公式X投稿）: xAIによるX買収発表・評価額$80B+$33B（2025-03-28）"
    url: "https://x.com/elonmusk/status/1905731750275510312?lang=en"
    accessedAt: "2026-10-02"
  - label: "GitHub公式: X For You Feed Algorithm（xai-org/x-algorithm）"
    url: "https://github.com/xai-org/x-algorithm"
    accessedAt: "2026-10-02"
  - label: "GitHub公式: The X Recommendation Algorithm（旧リポジトリ）"
    url: "https://github.com/twitter/the-algorithm"
    accessedAt: "2026-10-02"
  - label: "GitHub公式: Community Notes（採点コード・継続更新）"
    url: "https://github.com/twitter/communitynotes"
    accessedAt: "2026-10-02"
  - label: "GitHub公式: Finagle"
    url: "https://github.com/twitter/finagle"
    accessedAt: "2026-10-02"
  - label: "X公式エンジニアリングブログ: Manhattan（2014）"
    url: "https://blog.x.com/engineering/en_us/a/2014/manhattan-our-real-time-multi-tenant-distributed-database-for-twitter-scale"
    accessedAt: "2026-10-02"
  - label: "SpaceXSI開発者向けドキュメント（docs.grok.com）: Grokのモデル一覧と料金"
    url: "https://docs.grok.com/developers/models"
    accessedAt: "2026-12-22"
  - label: "Stock Titan: SpaceX Q3 2026 earnings（2026-10-20発表の決算まとめ）"
    url: "https://www.stocktitan.net/articles/spacex-q3-2026-earnings-ai-revenue-passes-starlink"
    accessedAt: "2026-12-21"
  - label: "Grok公式: Pricing（The X Subscriptionのプランと価格）"
    url: "https://grok.com/pricing"
    accessedAt: "2026-12-22"
  - label: "窓の杜: 「The X Subscription」の発表（2026-10-13・プラン・価格・既存契約者の扱い）"
    url: "https://forest.watch.impress.co.jp/docs/news/2147453.html"
    accessedAt: "2026-12-22"
  - label: "Tech Policy Press: Xへの1億2,000万ユーロの制裁金の決定文（2026年）"
    url: "https://www.techpolicy.press/eu-decision-behind-120m-fine-on-musks-x-released-by-us-lawmakers/"
    accessedAt: "2026-12-22"
  - label: "Ofcom: Xの違法コンテンツへの対応とGrokの調査の続報（2026-10-14）"
    url: "https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/ofcom-update-monitoring-xs-response-to-hate-and-terror-content-and-grok-investigation-latest"
    accessedAt: "2026-12-22"
  - label: "X公式ヘルプ: Grokについて（学習への利用と設定）"
    url: "https://help.x.com/en/using-x/about-grok"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: X（2026-12-13確認）"
    url: "https://isittrainingonme.com/app/x/"
    accessedAt: "2026-12-22"
  - label: "MacRumors: 投稿をGrokの学習に使う設定が初めからオンで追加（2024-07-26）"
    url: "https://www.macrumors.com/2024/07/26/x-grok-ai-tweets-auto-opt-in/"
    accessedAt: "2026-12-22"
  - label: "TechSpot: X Moneyが米国の全利用者に（2026-12、英語）"
    url: "https://techspot.com/news/115018-elon-musk-x-money-now-open-all-us.html"
    accessedAt: "2026-12-23"
  - label: "TechCrunch: 1日の利用者数の推計（Similarweb、2026-08-11）"
    url: "https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/"
    accessedAt: "2026-12-24"
  - label: "総務省: 令和7年度 情報通信メディアの利用時間と情報行動に関する調査報告書（2026-06-26公表、PDF）"
    url: "https://www.soumu.go.jp/main_content/001079136.pdf"
    accessedAt: "2026-12-23"
  - label: "X公式ヘルプ: 投稿、返信、フォロー、DMの1日の上限"
    url: "https://help.x.com/en/rules-and-policies/x-limits"
    accessedAt: "2026-12-28"
  - label: "Engadget: 認証のないアカウントは1日50件に（2026-05-18）"
    url: "https://www.engadget.com/2175771/x-accounts-are-limited-to-50-posts-and-200-replies-a-day/"
    accessedAt: "2026-12-28"
  - label: "auニュース（GIGAZINE）: 無料の投稿の上限が2,400件から50件に、当時の有料プランの価格（2026-05-19）"
    url: "https://article.auone.jp/detail/1/3/7/48_7_r_20260519_1779161302583195"
    accessedAt: "2026-12-28"
  - label: "BigGoファイナンス: コミュニティ機能を5月末で終了"
    url: "https://finance.biggo.jp/news/Tb-evp0ByH9TLH69PujY"
    accessedAt: "2026-12-28"
  - label: "GameBusiness.jp: 「記事」を無料の人も投稿可能に（2026-12-26）"
    url: "https://www.gamebusiness.jp/article/2026/12/26/29369.html"
    accessedAt: "2026-12-28"
  - label: "GameBusiness.jp: 新しい有料プランの円の価格と、旧プランからの切り替え（2026-10-14）"
    url: "https://www.gamebusiness.jp/article/2026/10/14/28307.html"
    accessedAt: "2026-12-28"
  - label: "コムニコ: The X Subscriptionの料金とAIの利用枠（2026-11-12）"
    url: "https://www.comnico.jp/we-love-social/x-subscription"
    accessedAt: "2026-12-28"
  - label: "Shiritomo: 解約しても青いマークが残る理由と、返金の扱い（2026-12-01更新）"
    url: "https://hashout.jp/sns/15159/"
    accessedAt: "2026-12-28"
  - label: "SpaceXSI公式ドキュメント: The X Subscriptionの解約"
    url: "https://docs.grok.com/x-subscription/cancel"
    accessedAt: "2026-12-28"
  - label: "ケータイ Watch: 災害のときは「フォロー中」を新しい順に（2026-07-28）"
    url: "https://k-tai.watch.impress.co.jp/docs/news/2128672.html"
    accessedAt: "2026-12-28"
  - label: "GitHub公式: おすすめのスコアの重み（param.rs）"
    url: "https://github.com/xai-org/x-algorithm/blob/main/home-mixer/params/param.rs"
    accessedAt: "2026-12-28"
  - label: "X公式ヘルプ: チャットの暗号化、番号、申請の上限"
    url: "https://help.x.com/en/using-x/about-chat"
    accessedAt: "2026-12-28"
  - label: "AI革命: DMがチャットに替わるまでの経緯"
    url: "https://ai-revolution.co.jp/media/what-is-xchat/"
    accessedAt: "2026-12-28"
  - label: "Wikipedia: Grokによる性的な画像の加工の問題と、各国の対応"
    url: "https://en.wikipedia.org/wiki/Grok_sexual_deepfake_scandal"
    accessedAt: "2026-12-28"
  - label: "ITmedia NEWS: 「Grokによる修正をブロック」を選べるように（2026-03-09）"
    url: "https://www.itmedia.co.jp/news/articles/2603/09/news075.html"
    accessedAt: "2026-12-28"
  - label: "ISSOH: 画像の加工を断る手順と、効かない経路（2026年11月）"
    url: "https://www.issoh.co.jp/tech/details/10456/"
    accessedAt: "2026-12-28"
  - label: "ITmedia NEWS: ペアレンタルコントロールを導入（2026-11-27）"
    url: "https://www.itmedia.co.jp/news/article/2611/27/2000003506/"
    accessedAt: "2026-12-28"
  - label: "X公式ヘルプ: オリジナルコンテンツ報酬の条件"
    url: "https://help.x.com/en/using-x/original-content-rewards"
    accessedAt: "2026-12-28"
  - label: "電ファミニコゲーマー: 収益分配は9月7日で終了（2026-08-08）"
    url: "https://news.denfaminicogamer.jp/news/260808m"
    accessedAt: "2026-12-28"
aiTraining:
  plans:
    - name: "公開の投稿とGrokとの会話"
      use: on
  note: "「プライバシーと安全」の「データ共有とカスタマイズ」にあるGrokの項目でオフにできる。アカウントを非公開にすれば投稿は使われない。X自身のAIの学習を断る方法は、プライバシーポリシーに書かれていない。"
  sourceUrls:
    - "https://help.x.com/en/using-x/about-grok"
    - "https://isittrainingonme.com/app/x/"
cancellation:
  plan: "The X Subscription、X Premium"
  ends: period-end
  refund: none
  note: "申し込んだ場所（Web、App Store、Google Play）で手続きをする。アプリを消しただけでは止まらない。新しいプランをやめても、前のX Premiumには戻れない。"
  sourceUrls:
    - "https://hashout.jp/sns/15159/"
    - "https://docs.grok.com/x-subscription/cancel"
expires:
  - date: "2027-01-31"
    claim: "「記事」の新しい画面は、Androidでは「近く」と書いている。始まったら直す。旧X Premiumの人を新しいプランへ移す時期が発表されていないかも確かめる"
---

Xは、短い文章で「いま起きていること」を伝え合うSNSだ。2023年までの名前はTwitter。日本では13歳から79歳の44.7%が使い、地震の揺れや電車の遅れを、ここで確かめる人もいる。

そのXの使い方が、2026年に大きく変わった。無料で投稿できるのは1日50件までになり、DMは「チャット」という別の仕組みに替わり、見られた数に応じてお金を配る制度は終わった。有料プランは、AIの利用料とひとまとめになった。

この記事では、無料で使う人に何が変わったか、画面と写真をどう守るか、お金を払う意味はあるかを先に書く。後半で、おすすめの仕組みを丸ごと公開しながら、宇宙開発の会社の一部になったという、ほかにない会社の形を読み解く。

## サービス解説

:::fact
総務省が2025年12月に13〜79歳の1,800人に聞いたところ、Xを使う人は44.7%だった。20代が73.4%で最も高く、30代は67.7%、40代は57.0%、10代は56.4%と続く。

世界では、スマートフォンで毎日使う人の数で、Metaの[Threads](/ja/articles/threads)に抜かれた。Similarwebの推計では、2026年7月の1日あたりの利用者はXが1億2,370万人、Threadsが1億4,700万人だ（TechCrunch、Webの利用は含まない）。
:::

持ち主は、短い間に何度も変わった。

:::fact
2022年10月にElon Musk氏が買い取り、株式の公開をやめた。2025年3月、氏のAI企業xAIがXを取り込む。Musk氏のX投稿によれば、Xの評価額は330億ドル（負債を除く）だった。2026年2月2日、そのxAIがSpaceXの子会社になり、Xの運営会社もSpaceXの孫会社にあたる位置に移った。SpaceXは6月にNasdaqへ上場している（Form S-1、Form 10-Q）。

同じ書類によれば、2026年3月末の月間利用者は、AIの[Grok](/ja/articles/xai)とXを合わせて約5.5億、有料会員は約440万だ。
:::

:::pull
おすすめの計算式はGitHubで、売上は証券取引委員会の書類で読める。X単体の損益だけが、どちらにも載っていない。
:::

::scorecard

## UX分析

- **「いま」を探す場所として使える**。検索の結果は「最新」に切り替えると、新しい順に並ぶ。災害や障害のときに役立つのは、この速さだ。
- **誤った投稿に、利用者が注釈を付けられる**。「コミュニティノート」は、ふだん意見が合わない人どうしが「役に立つ」と認めたときだけ表示される。採点の計算式も公開されている。
- **初めの画面は、選んだ人の新しい順ではない**。「おすすめ」はもちろん、「フォロー中」も、初めは人気順に並ぶ。
- **AIが、画面のあちこちに出てくる**。検索にも、投稿の説明にも、画像の加工にもGrokがいる。便利だと感じる人と、放っておいてほしい人に分かれる。
- **決まりの変更が、知らされないことがある**。無料の投稿の上限は、公式の発表ではなく、ヘルプの書き換えで分かった。

## 無料で使う人に、何が変わったか

| 項目 | 前 | いま |
| --- | --- | --- |
| 投稿 | 1日2,400件 | 1日50件と返信200件 |
| 長い文章 | 有料だけ | 「記事」を無料で |
| コミュニティ | 使えた | 5月30日で終了 |
| 知らない人へのDM | 相手の設定しだい | 申請は1日7件まで |
| 一番安い有料プラン | 月368円 | 月1,280円 |

:::fact
50件の上限は、認証を受けていないアカウントが対象だ。30分ごとに小分けにされ、使えるアプリや端末を変えても合算される。フォローは1日400人、DMは1日500通まで（公式ヘルプ、2026年12月24日確認）。変更は5月18日ごろ、上限に当たった人の指摘から広まった（Engadget）。

コミュニティ（話題ごとの集まり）は、使う人が全体の0.4%に満たないのに、迷惑行為の報告の約80%を占めていたことが、終了の理由に挙げられた（BigGoファイナンス）。
:::

ふつうに読み書きする人が、1日50件に当たることはまずない。困るのは、スポーツや番組の実況をする人と、お店やイベントの自動投稿だ。実況の日は、1つの投稿に返信をつなげていくと、200件の枠のほうを使える。

:::fact
12月25日には、見出しや画像を入れた長い文章を出せる「記事」が、無料の人にも開かれた。画面の刷新はiPhoneが先で、Androidは「近く」とされている。公開したあとで直すには、いったん非公開に戻す（GameBusiness.jp、2026年12月26日）。
:::

## 有料プランは、いくらか

2026年10月12日から、X、Grok、開発者向けのCursorの契約は「The X Subscription」1つにまとまった。

| プラン | Web 月払い | Web 年払い | iPhoneアプリ 月払い |
| --- | --- | --- | --- |
| Plus | 1,280円 | 12,800円 | 1,580円 |
| Premium | 5,280円 | 52,800円 | 5,280円 |
| Super | 17,800円 | 178,000円 | 19,800円 |
| Ultra | 34,800円 | 348,000円 | 40,800円 |

:::fact
Plusには認証マークと広告の削減が、Premiumには前のX Premium+の特典が入る。その先はAIを使える量の差で、Plusと比べてPremiumが約4倍、Superが約15倍、Ultraが約50倍だ（コムニコ、2026年11月）。前からX Premium（月980円）を払っている人は、同じ料金と機能のまま続けられる。切り替えるとPlusは月300円高くなり、元のプランには戻せない（窓の杜、GameBusiness.jp、2026年10月）。
:::

:::guess
認証マークや長い投稿のために払うなら、Plusで足りる。同じものを、アプリから申し込むと1年で3,600円高い。旧Premiumの人は、案内のボタンを押す前に、いまの料金が安いことを思い出してほしい。前は月368円の安いプランがあった。その入口がなくなったのは、AIを使わない人にとっては値上げに近い。
:::

やめるときは、申し込んだ場所で手続きをする。支払いの済んだ期間の終わりまでは使え、残りの日数の返金は原則ない。アプリを消しただけでは止まらない。

## 見たいものを、見たい順に直す

:::fact
「フォロー中」の画面は、初めは人気順だ。災害のときに避難の情報を時間の順に追うには、「フォロー中」のタブで並び順を「新しい順」に変える。Xの日本法人の代表が、2026年7月にそう案内した（ケータイ Watch）。
:::

この切り替えは、揺れてから探すより、今日のうちに一度試しておくほうがいい。自治体や鉄道会社をフォローしておけば、その日に画面が役に立つ。

「おすすめ」が荒れてきたときに何が効くかは、公開された計算式から分かる。

| あなたがしそうなこと | 重み |
| --- | --- |
| いいね | 0.708 |
| 返信、引用 | 5 |
| リンクをコピーして共有 | 20 |
| 「興味がない」を押す | −53.07 |
| ミュート | −58.8 |
| 通報 | −234 |

:::fact
数字は、公開されているコードの初めの値だ。反応の回数ではなく、「この人がそうする見込み」に掛ける。実際のサービスで同じ値を使っているかは、書かれていない（GitHub、2026年11月11日時点の写し）。
:::

:::guess
いやな投稿に反論の返信をすると、「返信しそうな人」として扱われ、似た投稿が増えかねない。黙って「興味がない」かミュートを押すほうが、画面を直す力はずっと強いとみられる。
:::

## DMは「チャット」に変わった

2025年の終わりから、DMは中身を暗号化できる「チャット」に置き換わった。ただし、**いつでも暗号化されるわけではない**。

:::fact
暗号化されるのは、相手もチャットの登録を済ませ、互いにやり取りのある関係のときだ。相手が登録していなければ、そのまま送られる。送信ボタンの横に、開いた鍵の印が出る。知らない人への申請も、受け入れられるまでは暗号化されない。会話にGrokを加えると、外すまでの中身はXとAIの会社が読める（公式ヘルプ、2026年12月24日確認）。
:::

:::fact
鍵は4桁の番号で守る。20回間違えると、過去の会話は二度と読めない。だれと、いつやり取りしたかは暗号化されない。鍵が1つ盗まれると、その端末の過去の会話もすべて読めてしまうことを、公式ヘルプが認めている。
:::

4桁の番号は、誕生日を避け、パスワードを管理するアプリに控えておく。人に知られて困る話には、過去の会話まで守る仕組みのある[Signal](/ja/articles/signal)のほうが向いている。

## 写真と文章を、AIからどう守るか

2025年の終わりから、他人の写真をGrokで性的に加工する行為が広がった。日本でも2026年1月、内閣府が日本法人に改善を求めている。いまは、投稿するときに加工を断れる。

:::fact
画像を付けたあと、編集の画面にある「Grokによる修正をブロックする」を選ぶ。すると画像のそばの加工ボタンが消え、返信でGrokに頼んでも応じなくなる。投稿ごとの設定で、出したあとに変える方法は確認できていない。保存した画像をGrokのアプリに読み込ませる加工は、止められない（ITmedia NEWS、2026年3月。ISSOH、2026年11月）。
:::

効くのは、Xの中で手軽に加工されることだけだ。子どもの顔や、部屋の中が分かる写真は、設定に頼らず、出さないのがいちばん確かだ。

:::fact
公開した投稿は、AIの学習にも使われる。公式ヘルプによれば、投稿とその反応、プロフィール、Grokとのやり取りが対象になる。「プライバシーと安全」の「データ共有とカスタマイズ」にあるGrokの項目でオフにでき、アカウントを非公開にすれば投稿は使われない。この設定は2024年7月に、利用者への知らせなしに、初めからオンで加わった（MacRumors）。X自身のAIの学習については、断る方法が書かれていないという指摘もある（Is It Training on Me?）。
:::

## 子どもが使うとき

:::fact
2026年11月25日、13〜17歳を保護者が見守る機能が始まり、日本でも使える。1日の利用時間の上限を15分単位で決め、「おすすめ」をフォローしている人の投稿だけにし、センシティブな画像を隠せる。だれとチャットしているかは見えるが、中身、検索した言葉、見た投稿は見えない。始めるには子どもの同意がいる（ITmedia NEWS、2026年11月27日）。
:::

設定は「セキュリティとアクセス」の「ペアレンタルコントロール」から始める。中身が見えないことは、弱点というより、子どもに同意してもらいやすくする工夫だ。生年月日を大人にして登録していると働かないので、先に確かめておく。

## 投稿でお金をもらう条件

見られた数に応じてお金を配る「収益分配」は、2026年9月7日で終わった。

:::fact
いまあるのは「オリジナルコンテンツ報酬」だ。18歳以上、有料プラン（Plusから）、認証を受けたフォロワー500人、過去90日で50万回の表示がいる。数えるのは、認証を受けた人のホーム画面での表示だけで、返信への表示は入らない。日本も対象で、支払いは2週間ごと、30ドルから。条件を満たしても、審査がある（公式ヘルプ、2026年12月23日確認）。

他人の投稿の写し、自動での投稿、「稼ぎ方」だけを教える投稿、役に立つと認められたコミュニティノートが付いた投稿は、対象にならない。
:::

:::guess
話題の投稿に意味のない返信を付けて表示を稼ぐやり方は、これで割に合わなくなったとみられる。いっぽう、認証を受けたフォロワー500人は、始めたばかりの人には高い壁だ。月1,280円を払えばもうかる、という誘いには乗らないほうがいい。
:::

## 技術構成

::techstack

XがほかのSNSと違うのは、おすすめを作るコードと、コミュニティノートの採点のコードを、だれでも読める形で出していることだ。

:::fact
おすすめのコードは2023年3月に「The Algorithm」として公開され、2025年9月で更新が止まった。2026年1月からは、xAIの側の「x-algorithm」で公開が続く。Rustが中心で、投稿の順位付けにはトランスフォーマーモデルを使う。8月には、スコアの重みと、表示を抑える決まりも加わった。READMEには「このリポジトリに含まれないもの」という節があり、どこまで見せているかを自分で断っている。

土台には、Twitterのころに自分たちで作った道具が残る。毎秒数百万件の問い合わせをさばくデータベース「Manhattan」と、内部の通信をつなぐ「Finagle」だ。
:::

:::guess
古いほうの公開が止まり、4か月後にxAIの側で新しい場所ができた経緯は、おすすめの仕組みそのものがAIの会社の技術で作り直されたことを映しているとみられる。コミュニティノートは更新が途切れておらず、投稿の正しさを確かめる仕組みの公開は、持ち主が変わっても守られている。
:::

## 欧州と英国からの規制

:::fact
2025年12月、欧州委員会は、Xに1億2,000万ユーロの制裁金を科した。青い認証マークの見せ方が利用者を誤解させること、研究者へのデータの提供が足りないこと、広告の一覧が不十分なことの3点が理由だ（Tech Policy Press）。2026年1月26日には、Grokの画像生成についても調査が始まった。英国のOfcomの続報（10月14日）によれば、Xは、違法の疑いがあると通報されたテロやヘイトの投稿を平均24時間以内に確かめると約束し、最初の四半期は守っていた。どれだけ消せているかには、懸念が残るとしている。
:::

:::guess
有料の認証マークが、最初の制裁の理由に入ったことの意味は小さくない。本人の印だったものを売り物に変えた代わりに、「この印は何を保証するのか」という問いが残った。読む側としては、青い印は「本人」ではなく「払っている人」と受け取るのが安全だ。
:::

## ビジネスモデル

収入は、広告、有料プラン、Grokの3つだ。SpaceXの決算では、まとめて1つの部門に入っている。

:::fact
広告の売上は、2023年が23.23億ドル、2024年が17.28億ドル、2025年が18.44億ドルだった（Form S-1）。2026年4〜6月は3.67億ドルで、前の年の4.26億ドルから減り、会社は新しい広告の仕組みへの移行を理由に挙げた。7〜9月は、同じ部門の広告の売上が5.38億ドルに戻っている（Stock Titanの決算まとめ）。買収のときの借入の枠は合計で約132億ドルあり、一部はSpaceXの借入で返した。X単体の損益は、分けて示されていない。
:::

:::fact
お金を預かって送る役目も加わった。「X Money」は、米国の50州とワシントンD.C.の18歳以上に開かれている。預けたお金の利回りは年4%だ（TechSpot）。日本では使えない。
:::

:::guess
会社の書類はXを「AIの仕組みに情報を届け、集める土台」と位置づけている。広告で稼ぐSNSから、Grokの使い手と学習の材料を集める場所へ、役目が移りつつあるとみられる。認証マークがAIの料金表に載ったのも、同じ流れだ。
:::

## まとめ

読むのが中心なら、無料のままで困らない。「フォロー中」を新しい順に変え、いやな投稿には「興味がない」を押し、Grokの学習をオフにする。この3つで、使い心地は大きく変わる。

自分の文章を長く残したい人や、決まりが急に変わることに疲れた人には、分散型の[Bluesky](/ja/articles/bluesky)や、日常の話が中心の[Threads](/ja/articles/threads)がある（[2つの比較](/ja/compare/threads-vs-x)）。ただ、使う人の数で見ると、日本で「いま何が起きたか」を知る場所は、まだXだ。
