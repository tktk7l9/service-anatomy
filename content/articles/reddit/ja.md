---
service: "Reddit"
title: "誰でも読めた掲示板が、扉を閉めはじめた — 270億件の投稿とコメントを抱えるRedditを解剖する"
description: "Redditは、話題ごとの掲示板に1日1億3,000万人が訪れる米国のサービスだ。売上の95%は広告で、GoogleやOpenAIには投稿をAIの学習に使わせる契約を売る。2026年は、RSSと公開APIの終了、読むだけでもログインを求める方針、AnthropicやPerplexityとの裁判、英国の制裁金が重なった。PythonからGoへの移行、国ごとに6倍近く違う1人あたりの売上、Googleとの契約の最後の120日、書いた内容がAIの学習に使われるかまで、公開情報から分析する（2026年12月23日時点）。"
lead: "知りたいことの後ろに「reddit」と付けて検索する。広告ではない人の言葉を読むための、世界中の人の小さな裏技だ。2026年、その裏技が効きにくくなった。検索の上にはAIの答えが並び、Redditのほうも、RSSを止め、APIを閉じ、読むだけの人にもログインを求めようとしている。会話を書いたのは利用者なのに、それを誰に、いくらで見せるかを決めるのは会社だ。"
category: media
tags: [community, forum, social-media, advertising, data-licensing, ai-training]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2026-12-31"
    claim: "米国外の一部の市場でのログイン前提のテストを10〜12月と書いている。結果や対象の国が発表されたかを確かめる"
  - date: "2027-01-11"
    claim: "登録していないアプリの停止（2027年1月12日から）を予定として書いている。始まったら現在形に直す"
  - date: "2027-02-28"
    claim: "公開APIは2027年3月に終了と書いている。日付や変更が発表されたかを確かめる"
  - date: "2027-04-15"
    claim: "Googleとのデータ契約は12月17日から最後の120日と書いている。更新されたかを確かめる"
serviceUrl: "https://www.reddit.com/"
vendor: "Reddit, Inc."
origin: "US"
heroTheme: "reddit"
scores: { product: 4.0, ux: 3.0, tech: 4.0, business: 4.0 }
techStack:
  - layer: "画面"
    name: "Lit (Web Components)"
    confidence: confirmed
    evidence: "Redditのエンジニアが2024年10月、一般の利用者が見て使う画面のほとんどはLitに移し終えたと書いている。2026年10月の求人はTypeScript、React、Next.jsも挙げる"
    evidenceUrl: "https://simonwillison.net/2024/Oct/1/jim-simon/"
  - layer: "画面とサーバーの間"
    name: "GraphQL / gRPC / Thrift"
    confidence: confirmed
    evidence: "Web基盤の求人（2026-10-20）が、扱う通信の方式としてREST、GraphQL、gRPC、Thriftを挙げている"
    evidenceUrl: "https://jobs.a16z.com/jobs/reddit/8303798--senior-software-engineer-web-platform"
  - layer: "サーバー"
    name: "Go + Python"
    confidence: confirmed
    evidence: "1つの大きなPythonのプログラムから、コメントとアカウントをGoの小さなサービスへ移し終え、投稿とコミュニティは移行の途中（2025年11月時点）"
    evidenceUrl: "https://www.infoq.com/news/2025/11/reddit-comments-go-migration"
  - layer: "データの保存"
    name: "PostgreSQL + Memcached + Redis"
    confidence: confirmed
    evidence: "コメントはPostgreSQLに保存し、Memcachedを一時的な置き場所に、Redisを変更の記録に使う"
    evidenceUrl: "https://www.infoq.com/news/2025/11/reddit-comments-go-migration"
  - layer: "データの受け渡し"
    name: "Apache Kafka (Strimzi) on Kubernetes"
    confidence: confirmed
    evidence: "500台を超えるKafkaのサーバーと1PBを超えるデータを、止めずにAmazon EC2からKubernetesへ移した"
    evidenceUrl: "https://blog.bytebytego.com/p/how-reddit-migrated-petabyte-scale"
sources:
  - label: "Wikipedia: Reddit（沿革・業績・年表）"
    url: "https://en.wikipedia.org/wiki/Reddit"
    accessedAt: "2026-12-23"
  - label: "PPC Land: Redditの2026年第3四半期の業績（2026-10-29発表分）"
    url: "https://ppc.land/reddit-ad-revenue-gains-54-to-847m-as-daily-users-stall-at-130-3m/"
    accessedAt: "2026-12-23"
  - label: "Reddit 2026年第3四半期の決算説明会の書き起こし（Webull掲載）"
    url: "https://www.webull.com/news/15837795565200384"
    accessedAt: "2026-12-23"
  - label: "App Store（日本）: Reddit（対応言語・アプリ内課金の価格）"
    url: "https://apps.apple.com/jp/app/1064216828"
    accessedAt: "2026-12-23"
  - label: "InfoQ: コメントの仕組みをPythonからGoへ移行（2025-11-28）"
    url: "https://www.infoq.com/news/2025/11/reddit-comments-go-migration"
    accessedAt: "2026-12-23"
  - label: "ByteByteGo: コメント機能のGoへの移行の詳細（2025-12-07）"
    url: "https://blog.bytebytego.com/p/how-reddit-migrated-comments-functionality"
    accessedAt: "2026-12-23"
  - label: "ByteByteGo: KafkaをEC2からKubernetesへ移行（2026-03-17）"
    url: "https://blog.bytebytego.com/p/how-reddit-migrated-petabyte-scale"
    accessedAt: "2026-12-23"
  - label: "Simon Willison: RedditのJim Simon氏の発言（Litへの移行・2024-10-01）"
    url: "https://simonwillison.net/2024/Oct/1/jim-simon/"
    accessedAt: "2026-12-23"
  - label: "Redditの求人: Senior Software Engineer, Web Platform（2026-10-20）"
    url: "https://jobs.a16z.com/jobs/reddit/8303798--senior-software-engineer-web-platform"
    accessedAt: "2026-12-23"
  - label: "Fortune: APIの有料化への抗議（2023-06-16）"
    url: "https://fortune.com/2023/06/16/reddit-blackout-thrid-party-apps-api/"
    accessedAt: "2026-12-23"
  - label: "PPC Land: 公開APIを2027年3月に終了、1万4,000のアプリが登録"
    url: "https://ppc.land/reddit-to-halt-public-data-api-access-in-march-2027-as-14-000-apps-register/"
    accessedAt: "2026-12-23"
  - label: "TNW: RSSを11月13日に終了、理由はAIの収集（2026-09-30の発表）"
    url: "https://thenextweb.com/news/reddit-rss-feeds-shut-down-old-reddit-ai-scraping"
    accessedAt: "2026-12-23"
  - label: "Feeder: RedditのRSSの終了と代わりの手段（2026-12-17更新）"
    url: "https://feeder.co/ja/knowledge-base/rss-feed-creation/reddit-rss-shutdown/"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: Redditがログイン必須の方向へ（2026-10-30）"
    url: "https://gigazine.net/news/20261030-reddit-log-in-only-experience/"
    accessedAt: "2026-12-23"
  - label: "INTERNET Watch: Redditがログイン前提のサービスへ（2026-11-02）"
    url: "https://internet.watch.impress.co.jp/docs/yajiuma/2153000.html"
    accessedAt: "2026-12-23"
  - label: "INTERNET Watch: 商品レビューの「Reddit Reviews」（2026-11-11）"
    url: "https://internet.watch.impress.co.jp/docs/yajiuma/2155364.html"
    accessedAt: "2026-12-23"
  - label: "TNW: Googleとのデータ契約の見直しの報道（2026-07-23）"
    url: "https://thenextweb.com/news/reddit-google-ai-content-deal-publishers-traffic"
    accessedAt: "2026-12-23"
  - label: "WeRSM: Googleとの契約が最後の120日に（2026-12-19）"
    url: "https://wersm.com/reddit-google-data-deal-final-120-days/"
    accessedAt: "2026-12-23"
  - label: "Crowell & Moring: Reddit対Anthropic、州の裁判所へ差し戻し（2026-03-30の決定）"
    url: "https://www.crowell.com/en/insights/client-alerts/northern-district-of-california-court-holds-state-tort-and-contract-claims-not-preempted-by-federal-copyright-act-remands-reddit-v-anthropic-to-state-court"
    accessedAt: "2026-12-23"
  - label: "MediaPost: Reddit対Perplexity・SerpApi、主な訴えは続行（2026-07-31の判断）"
    url: "https://www.mediapost.com/publications/article/416950/reddit-can-proceed-with-scraping-claims-against-perplexity.html"
    accessedAt: "2026-12-23"
  - label: "Help Net Security: 人かどうかの確認と自動アカウントの表示（2026-03-26）"
    url: "https://www.helpnetsecurity.com/2026/03/26/reddit-human-verification-changes/"
    accessedAt: "2026-12-23"
  - label: "9to5Mac: 無断のAIの実験（2025-04-29）"
    url: "https://9to5mac.com/2025/04/29/reddit-users-psychologically-manipulated-by-unauthorized-ai-experiment/"
    accessedAt: "2026-12-23"
  - label: "Hunton: 英ICOが1,447万ポンドの制裁金（2026-02-24）"
    url: "https://www.hunton.com/privacy-and-cybersecurity-law-blog/uk-ico-fines-reddit-14-47-million-for-failing-to-protect-childrens-privacy"
    accessedAt: "2026-12-23"
  - label: "TNW: オーストラリアの16歳未満の禁止をめぐる最高裁の審理（2026-11-03）"
    url: "https://thenextweb.com/news/reddit-australia-under-16-ban-high-court"
    accessedAt: "2026-12-23"
  - label: "Reddit利用規約（2026-07-01発効。ニューヨーク州司法長官への提出文書）"
    url: "https://ag.ny.gov/sites/default/files/social-media-policy-report/2026-q1q2-reddit-inc-policy-1.pdf"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "すべての利用者"
      use: always
  note: "投稿した内容を、AIと機械学習のモデルの学習に使う権利が、利用規約の許可に含まれる。許可は取り消せない。GoogleやOpenAIには、契約で投稿を提供している。学習だけを断る方法の説明は、確認した文書にはなかった。"
  sourceUrls:
    - "https://ag.ny.gov/sites/default/files/social-media-policy-report/2026-q1q2-reddit-inc-policy-1.pdf"
upcoming:
  - date: "2027-01-12"
    kind: "ending"
    title: "登録していないアプリが、順に使えなくなる"
    summary: "RedditのデータをAPIで読むアプリのうち、登録を済ませていないものが順に止まる。非公式の閲覧アプリや自作のツールが当てはまる。"
    advice: "ふだんのアプリで開けなくなったら、公式のアプリかサイトに切り替える。"
    sourceUrls:
      - "https://ppc.land/reddit-to-halt-public-data-api-access-in-march-2027-as-14-000-apps-register/"
  - date: "2027-03"
    kind: "ending"
    title: "公開APIが終わる"
    summary: "誰でも申し込めた公開APIが2027年3月に終わる。書面の契約を結んだアプリや、目の不自由な人のためのアプリなどは使い続けられる。"
    sourceUrls:
      - "https://ppc.land/reddit-to-halt-public-data-api-access-in-march-2027-as-14-000-apps-register/"
---

Redditは、話題ごとに分かれた掲示板の集まりだ。日本では長く「検索するとよく出てくる英語の掲示板」だった。旅行の失敗談も、家電の本音も、プログラムのエラーの直し方も、たいてい誰かがここで話している。

2026年、その「検索すると出てくる」が揺らいだ。この記事では、Redditが何を売って稼いでいるのか、なぜ入口を閉じはじめたのか、日本から使うなら何を知っておけばよいのかを、公開されている情報から読み解く。

## サービス解説

掲示板の一つひとつは「subreddit」と呼ばれ、`r/` で始まる名前を持つ。投稿とコメントには、誰でも賛成か反対の票を入れられ、票の多いものが上に来る。掲示板ごとの決まりを作り、守らせるのは、会社の社員ではなく、利用者の中から出た無償のモデレーターだ。

:::fact
Wikipediaによれば、Redditは2005年6月に、バージニア大学のルームメイトだったSteve Huffman氏とAlexis Ohanian氏が始めた。翌年にCondé Nastが買収し、2024年3月にニューヨーク証券取引所に上場している。2025年の売上は22億ドル、社員は2,555人だった。

2026年7〜9月の業績では、1日に訪れる人が1億3,030万人、売上が8億9,500万ドル（前年の同じ時期より53%増）、純利益が2億8,330万ドルになった（PPC Land）。経営陣は決算説明会で、これまでの投稿とコメントは270億件あり、3か月で10億件増えたと述べている。
:::

:::pull
会話を書いたのは利用者で、整えたのは無償のモデレーター。それを広告とデータの契約で売上に変えるのが、Redditという会社だ。
:::

::scorecard

## UX分析

- **名前ではなく、話の中身で選ばれる**。本名も顔写真もいらない。誰が書いたかより、何票集めたかで並ぶので、有名でない人の一言が一番上に来る。ほかのSNSでは言いにくい失敗や悩みが集まるのは、この作りのおかげだ。
- **掲示板ごとに、別の国のように決まりが違う**。投稿の形、使ってよい言葉、宣伝の可否まで、モデレーターが決める。初めて書き込む人は、よく決まりを知らずに消される。先に掲示板の説明欄を読むのが近道だ。
- **票の仕組みは、少数の意見を沈める**。反対の票が集まったコメントは畳まれる。質の低い書き込みを減らす働きと、その場の多数派に合わせやすくする働きが、同じ仕組みから生まれている。
- **日本語でも使えるが、話題の厚みは英語に及ばない**。App Storeのページによれば、アプリは日本語を含む43の言語に対応する。広告を消す有料プランの「Reddit Premium」は、アプリ内課金で800円、年払いなら6,400円だ（2026年12月23日確認）。
- **機械翻訳のページは、検索で見つかりにくくなった**。英語の投稿を各国の言葉に訳したページを検索に載せて、Redditは米国の外の読者を増やしてきた。Huffman氏は10月の決算説明会で、Googleが機械翻訳のページの順位を下げ、おもに米国の外に影響が出ると説明している。

:::fact
2026年11月には、商品のレビューをまとめる「Reddit Reviews」を本格的に始めた。家電、ゲーム、美容などについて、利用者の書き込みをAIが集めて要約する。2月から米国で試していて、ほかの国にも広げる予定だ（INTERNET Watch）。
:::

## 技術構成

::techstack

:::fact
Redditは長いあいだ、Pythonで書かれた1つの大きなプログラムで動いてきた。2024年から、これをGoで書いた小さなサービスに分けている。InfoQ（2025年11月）によれば、最初に移したのは、データが最も多く、書き込みも最も激しいコメントだ。古い仕組みでは、書き込みに15秒かかることもあった。移行後は、遅いほうから1%の処理時間が半分になった。コメントとアカウントは移し終え、投稿と掲示板は移行の途中だという。
:::

移し方が慎重だ。読み出しは、本物のアクセスを新旧の両方に流し、答えが同じかを比べてから切り替えた。書き込みは二重に行うと票やコメントが重複してしまうので、確認用の別の保存先に書き、3つの保存先の結果を1つずつ突き合わせている。

:::fact
裏側では、できごとを受け渡す仕組みのKafkaも、止めずに引っ越した。500台を超えるサーバーと1PBを超えるデータを、Amazon EC2からKubernetesへ移している。250を超えるサービスの接続先を、先に別名へ書き換えておき、利用する側の作りを変えずに中身を入れ替えた（ByteByteGo）。
:::

:::guess
どちらの移行も、動いているものを止めず、比べながら少しずつ入れ替える点が共通している。20年分の会話は作り直しのきかない資産なので、速さより、失わないことを優先しているとみられる。
:::

:::fact
モデレーターの仕事にも、機械の手が入った。経営陣は10月の決算説明会で、決まりに反する書き込みに対応するまでの時間の中央値が、AIを使う道具で58時間から5秒に縮んだと述べている。
:::

## ビジネスモデル

売上のほとんどは広告だ。2026年7〜9月は、8億9,500万ドルのうち8億4,700万ドル（約95%）を広告が占めた。残りの4,800万ドルが「その他」で、前年より35%増えている。

:::fact
国による差が大きい。1日に訪れる人は、米国が5,070万人、米国の外が7,960万人だ。いっぽう、1人あたりの売上は、米国が13.82ドル、米国の外が2.43ドルで、6倍近く開いている。人の61%がいる米国の外から入る売上は、全体の約20%にとどまる（PPC Land。割合は当サイトの計算）。
:::

広告を載せる相手として強いのは、読者が自分で話題を選んでいるからだ。登山靴の掲示板を読んでいる人は、登山靴を探している。年齢や行動から好みを推し量らなくても、開いている掲示板が答えになる。

:::fact
もう一つの商品が、会話そのものだ。Redditは2024年、投稿をAIの学習などに使う契約をGoogle、OpenAIと結んだ。Googleとの契約は年6,000万ドルと報じられている。Adweekの報道として、2025年2月の時点で、両社との契約が売上の1割近くを占めるとWikipediaは記している。
:::

## 会話を売り、会話を守る

売り物になると分かれば、黙って持っていかれることは損失になる。Redditは、契約を結ばずに集めたとする相手を訴えはじめた。

:::fact
2025年6月4日、Redditは[Claude](/ja/articles/claude)を作るAnthropicを、カリフォルニア州の裁判所に訴えた。利用規約に反して、機械で投稿を集めたという主張だ。争いは一度連邦の裁判所に移ったが、2026年3月30日、州の裁判所へ戻された。この決定は、著作権法によって訴えが退けられるわけではない、と判断したもので、どちらが正しいかは決めていない。

[Perplexity](/ja/articles/perplexity)と、検索結果を集めるSerpApiにも訴えを起こしている。ニューヨークの連邦地裁は2026年7月31日、訴えの一部を退けたうえで、技術的な防御をかいくぐったという中心の主張は続けてよいと判断した。
:::

売る側の交渉も難しくなった。

:::fact
Wall Street Journalは2026年7月、RedditがGoogleのAIに投稿を使わせない選択肢を検討していると伝えた。次の契約では、決まった額ではなく、使った量に応じた支払いを求めているという。Redditは12月17日、いまの契約が最後の120日に入ったと公表した。その間は条件が変わらず、Googleの支払いも続く。更新の交渉は続いていて、期限のあとにどうなるかは示していない。
:::

:::guess
GoogleはRedditにとって、投稿を買う客であり、読者を連れてくる入口でもある。その入口が細くなった。AIが検索結果の上で答えを出せば、元の掲示板を開く人は減る。決まった額で売り切る契約より、使われた分だけ受け取る契約を望むのは、読者が来なくなった分を取り戻すためとみられる。
:::

## 閉じていく入口

2026年の秋、Redditは、20年間開けていた扉を続けて閉めた。

| 時期 | 変わること |
| --- | --- |
| 2026年10月31日 | 公開APIの新しい申し込みを締め切り |
| 2026年11月13日 | RSSの提供を終了 |
| 2026年10〜12月 | 米国の外の一部の市場で、ログインを前提にした形を試す |
| 2027年1月12日から | 登録していないアプリの利用を順に停止 |
| 2027年3月 | 残っている公開APIを終了 |

:::fact
理由としてRedditが挙げるのは、AIのための大量の収集だ。RSSについては「大規模な収集と自動化された悪用に広く使われている」と説明している。RSSリーダーのFeederの確認では、配信が実際に止まったのは11月17日の夜（協定世界時）だった。モデレーター以外には、公式の代わりの手段はない。

昔からの画面（old.reddit.com）も、すでにログインが必要になっている。今後は、直近の6か月に使った人とモデレーターだけに絞られる。書面の契約を結んだアプリや、目の不自由な人のためのアプリなどは、APIを使い続けられる（PPC Land）。
:::

いちばん大きいのは、読むだけでもログインを求める方向だ。

:::fact
Huffman氏は10月29日の決算説明会で、「これはテストだが、私たちはこの移行を実行する」と述べた。検索からの流入は、10月に週平均で100万件を超えるペースで減った。会社は、10〜12月に1日の利用者が1割強減る可能性があると予告した。それでも、ログインせずに開けるトップページは大切だとしていて、どこまでを閉じるかは決まっていない。
:::

:::guess
ログインしている人は、広告の相手として価値が高く、機械による収集も見分けやすい。いまの利用者のうち、ログインしているのは4割ほどだ。残る6割の多くは、検索でたまたま来て、答えを読んで帰る人とみられる。その人たちを失っても、深く使う人に絞るほうが得だと判断したと推測される。ただ、新しい人が掲示板に出会う場所も、同じ検索だった。
:::

2023年にも、似た衝突があった。APIを有料にする発表に、9,000近くの掲示板が抗議して閉鎖し、人気のアプリ「Apollo」は、年に約2,000万ドルかかるとして終了した。会社は方針を変えず、その後の上場と成長につなげている。

## 人が書いているのか

会話が商品なら、その会話が人のものであることが値打ちになる。

:::fact
2025年4月、チューリヒ大学の研究者が、議論の掲示板「r/changemyview」に、AIが書いたコメントを無断で投稿していたことが分かった。人の意見を変えられるかを調べる実験だった。モデレーターは倫理の重大な違反だと抗議し、大学は責任者に正式な警告を出している。

Redditは2026年3月、機械のような動きをするアカウントに、人が操作しているかの確認を求めると発表した。方法としては、パスキーや、外部の会社による生体認証などを検討している。自動で動くアカウントには「App」の表示が付く。同社は、1日に約10万のアカウントを削除しているという。
:::

Huffman氏は、どの方法でも「現実の身元がRedditに知られることはない」と約束している。匿名で話せることは、この場所の土台だ。人であることの証明と、匿名でいられることを、両方守れるかが問われる。

## 年齢の確認をめぐって

:::fact
英国の情報保護の当局（ICO）は2026年2月24日、13歳未満の子どもの情報を適切に扱わなかったとして、Redditに1,447万ポンドの制裁金を科した。規約では13歳未満の利用を禁じていたが、2025年7月まで、年齢を確かめる仕組みがなかったとしている。

オーストラリアでは、16歳未満の利用を禁じる法律の取り消しを求めて、Redditが最高裁で争っている。11月に審理が始まった。Redditは、人のつながりではなく話題を中心にした場所で、内容の多くはアカウントがなくても読めるので、対象にすべきでないと主張している（TNW）。
:::

:::guess
「アカウントがなくても読める」という主張と、「ログインを前提にする」という方針は、向きが逆だ。移行が進めば、裁判で使った説明は弱くなる可能性がある。
:::

## AIの学習に使われるか

使われる。利用規約（2026年7月1日発効）は、投稿した内容についてRedditが受け取る許可に「AIと機械学習のモデルの学習に使う権利」が含まれると、はっきり書いている。許可は永久で、取り消せない。確認した文書には、学習だけを断る方法の説明はなかった。公開の掲示板に書くことは、GoogleやOpenAIのような契約の相手に渡ることも含むと考えておくのがよい。ほかのサービスの扱いは、[AIの学習に使われるかの一覧](/ja/ai-training)にまとめている。

## まとめ

Redditの強みは、20年かけて積もった、宣伝ではない人の言葉だ。その言葉を守るために入口を閉じ、同じ言葉を売って稼いでいる。読むだけの人は、これからログインを求められる場面が増えると考えておくとよい。RSSや自作の道具で追いかけていた人は、2027年3月までに別の方法を決める必要がある。書き込む人は、名前を出さなくても、書いた中身は永く使われるものとして扱うのが安全だ。
