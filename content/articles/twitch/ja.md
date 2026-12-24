---
service: "Twitch"
title: "同じ人を応援しても、月700円と1,000円 — Twitchの払い方と、初めからオンのAI学習"
description: "Twitchは、ゲームの生配信を中心にしたAmazonのサービスだ。日本でのサブスクの料金が払う場所で変わること、始めたばかりでも使えるようになった収益化の条件、初めからオンになっている生成AIの学習の設定と切り方、拡張機能からログインの情報が漏れた件への備え、2027年1月の社長の交代まで、公開情報から分析する（2026年12月23日時点）。"
lead: "好きな配信者を毎月応援する「サブスク」は、ブラウザなら700円、スマートフォンのアプリなら900円、iPhoneのトークンなら1,000円になる。2026年8月には、配信とチャットをAmazonの生成AIの学習に使う設定が、全員に初めからオンで加わった。払いすぎない方法と、配信する人が今日のうちに見ておく設定をまとめた。"
category: media
tags: [streaming, video, creator-economy, community, subscription, advertising, aws]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-31"
    claim: "新しい社長（Stephen Gillett氏）は2027年1月に就く予定として書いている。就任のあとに書き直し、方針の発表があれば足す"
  - date: "2027-03-31"
    claim: "サブスクの日本の料金（ブラウザ700円、アプリ900円、トークン1,000円）と、アフィリエイトの条件が変わっていないか確かめる"
serviceUrl: "https://www.twitch.tv/"
vendor: "Twitch Interactive, Inc."
origin: "US"
heroTheme: "twitch"
scores: { product: 4.0, ux: 3.5, tech: 4.5, business: 3.5 }
techStack:
  - layer: "画面"
    name: "TypeScript / React"
    confidence: confirmed
    evidence: "公式の技術ブログに、パソコン向けのサイトはTypeScriptとReactで書いているとある"
    evidenceUrl: "https://blog.twitch.tv/en/2023/09/28/twitch-state-of-engineering-2023"
  - layer: "スマートフォンのアプリ"
    name: "Kotlin / Swift"
    confidence: confirmed
    evidence: "同じ記事に、Androidの大半がKotlin、iOSのほぼすべてがSwiftとある"
    evidenceUrl: "https://blog.twitch.tv/en/2023/09/28/twitch-state-of-engineering-2023"
  - layer: "テレビ向けのアプリ"
    name: "React Native"
    confidence: confirmed
    evidence: "同じ記事に、テレビ向けの土台「Starshot」がReact Nativeを使うとある"
    evidenceUrl: "https://blog.twitch.tv/en/2023/09/28/twitch-state-of-engineering-2023"
  - layer: "映像の受け取りと配信"
    name: "RTMP / HLS"
    confidence: confirmed
    evidence: "同じ記事に、受け取りはRTMP、届けるのはHLSとある"
    evidenceUrl: "https://blog.twitch.tv/en/2023/09/28/twitch-state-of-engineering-2023"
  - layer: "クラウド"
    name: "Amazon Web Services"
    confidence: confirmed
    evidence: "同じ記事に、S3、DynamoDB、SNS、SQS、Redshift、Kinesisなどの使い道が書かれている"
    evidenceUrl: "https://blog.twitch.tv/en/2023/09/28/twitch-state-of-engineering-2023"
  - layer: "チャット"
    name: "IRC"
    confidence: confirmed
    evidence: "同じ記事に、チャットはIRCで動き、1日に数千億件を処理するとある"
    evidenceUrl: "https://blog.twitch.tv/en/2023/09/28/twitch-state-of-engineering-2023"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "サブスク ティア1（1つのチャンネル）", monthly: 700, inApp: { monthly: 900 } }
  note: "配信者のチャンネルごとの料金で、払うとその配信の広告が消える。Amazonプライムの会員は、毎月1つのチャンネルを追加料金なしで登録できる。"
  sourceUrls:
    - "https://bloomeria.jp/blog/what-is-twitch-subscription"
    - "https://apps.apple.com/JP/app/id460177396"
sources:
  - label: "Streams Charts: 2026年7〜9月の生配信の市場（英語）"
    url: "https://streamscharts.com/news/q3-2026-global-livestreaming-landscape"
    accessedAt: "2026-12-23"
  - label: "KAI-YOU: サブスクのティア1を600円から700円に（2024-06-05）"
    url: "https://kai-you.net/article/89770"
    accessedAt: "2026-12-23"
  - label: "PC Watch: アプリのティア1を900円に（2024-08）"
    url: "https://pc.watch.impress.co.jp/docs/news/1617681.html"
    accessedAt: "2026-12-23"
  - label: "Bloomeria: サブスクの料金とPrimeサブスク（2026-11-28更新）"
    url: "https://bloomeria.jp/blog/what-is-twitch-subscription"
    accessedAt: "2026-12-23"
  - label: "App Store: Twitch（アプリの中の料金）"
    url: "https://apps.apple.com/JP/app/id460177396"
    accessedAt: "2026-12-23"
  - label: "Twitch公式ブログ: iPhoneのサブスクトークン（2019-10-18、英語）"
    url: "https://blog.twitch.tv/en/2019/10/18/available-now-subscribe-to-your-favorite-streamers-on-ios"
    accessedAt: "2026-12-23"
  - label: "GameBusiness.jp: 収益化の機能をすべての配信者に（2026-05-15）"
    url: "https://www.gamebusiness.jp/article/2026/05/15/26938.html"
    accessedAt: "2026-12-23"
  - label: "PC Watch: 収益の分け方とプラスプログラム（2024-01-25）"
    url: "https://pc.watch.impress.co.jp/docs/news/1563818.html"
    accessedAt: "2026-12-23"
  - label: "GameBusiness.jp: 東京ゲームショウでのTwitchの取材（2026-09-22）"
    url: "https://www.gamebusiness.jp/article/2026/09/22/28121.html"
    accessedAt: "2026-12-23"
  - label: "gHacks: AIの学習を断る設定と、初めからオンであること（2026-08-14、英語）"
    url: "https://www.ghacks.net/2026/08/14/twitch-adds-opt-out-for-amazon-ai-training-after-enrolling-all-creators-by-default/"
    accessedAt: "2026-12-23"
  - label: "The Next Web: AIの学習と規約の変更をめぐる集団訴訟（2026年8月、英語）"
    url: "https://thenextweb.com/news/twitch-amazon-pandiscia-class-action-terms-rewrite-ai-training"
    accessedAt: "2026-12-23"
  - label: "BleepingComputer: 約3万人が使う拡張機能がログインの情報を送信（2026年9月、英語）"
    url: "https://bleepingcomputer.com/news/security/twitch-extension-with-30k-installs-exposes-users-oauth-tokens"
    accessedAt: "2026-12-23"
  - label: "Streamer.guide: 拡張機能の問題と、直す順番（2026-09-16、英語）"
    url: "https://streamer.guide/blog/twitch-streamer-data-leak-browser-extension-2026"
    accessedAt: "2026-12-23"
  - label: "Twitch公式ブログ: 技術の全体像（2023-09-28、英語）"
    url: "https://blog.twitch.tv/en/2023/09/28/twitch-state-of-engineering-2023"
    accessedAt: "2026-12-23"
  - label: "PPC Land: 社長の退任、収入の内訳、広告（2026年12月、英語）"
    url: "https://ppc.land/twitch-ceo-dan-clancy-to-exit-with-no-successor-named/"
    accessedAt: "2026-12-23"
  - label: "GameBusiness.jp: 新しい社長にDiscordの会長（2026-12-04）"
    url: "https://www.gamebusiness.jp/article/2026/12/04/28989.html"
    accessedAt: "2026-12-23"
  - label: "Wikipedia: Twitch（沿革、韓国からの撤退）"
    url: "https://en.wikipedia.org/wiki/Twitch_(service)"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "配信、録画、クリップ、自分のチャンネルのチャット"
      use: on
    - name: "ほかの人のチャンネルに書いたチャット"
      use: always
  note: "Amazonの生成AIの学習に使う設定が、2026年8月12日から、すべてのアカウントで初めからオンになっている。設定の「セキュリティとプライバシー」で切れる。ほかの人のチャンネルに書いたチャットは、そのチャンネルの配信者の設定に従うため、書いた人には止められない"
  sourceUrls:
    - "https://www.ghacks.net/2026/08/14/twitch-adds-opt-out-for-amazon-ai-training-after-enrolling-all-creators-by-default/"
incidents:
  - date: "2026-09-14"
    kind: "possible"
    via: "Twitch Enhanced Viewer | JeetBot（他社の拡張機能）"
    summary: "約3万人が入れていたブラウザの拡張機能が、ログインしたままにするための情報を、開発者の中継サーバーへ送っていた。Twitchのシステムからの漏えいではない。開発者は悪用の証拠はないとし、送らない版を出した。Twitchは、外に出た情報を使えないようにした。"
    advice: "拡張機能を消し、つないだアプリの許可を取り消し、すべての端末からログアウトしてから、パスワードを変える。"
    sourceUrls:
      - "https://bleepingcomputer.com/news/security/twitch-extension-with-30k-installs-exposes-users-oauth-tokens"
      - "https://streamer.guide/blog/twitch-streamer-data-leak-browser-extension-2026"
---

Twitchは、ゲームの生配信を中心にした、Amazonの配信サービスだ。見るだけなら無料で、登録もいらない。配信している人と、見ている人が、チャットでその場でやり取りするのが、録画の動画との大きな違いになる。

2026年は、このサービスの決まりが大きく動いた。だれでもお金を受け取る機能を使えるようになり、AIの学習の設定が入り、社長も代わる。この記事では、**見る人がいちばん損をしない払い方**と、**配信する人が今日のうちに見ておきたい設定**を中心に、公開されている情報から読み解く。

## サービス解説

配信する人は「ストリーマー」、見る人は「視聴者」と呼ばれる。ゲームが中心だが、雑談、絵、音楽、料理の配信もある。

:::fact
2026年7〜9月に見られた時間は、合わせて45.1億時間だった。前の3か月より4%増え、2025年の春以来でいちばん多い。このうち76.9%がゲームだ。主な生配信サービスの中での割合は14.2%で、YouTube（43%）、TikTok LIVE（33.5%）に次ぐ（Streams Charts）。
:::

数字だけなら、YouTubeの3分の1だ。それでもTwitchがゲームの配信の中心と呼ばれるのは、集まる目的がはっきりしているからだろう。たまたま流れてきた動画を見る場所ではなく、「あの人の配信」を見に行く場所になっている。

:::fact
Twitchは、日本を世界でも大きな市場の一つだとしている。2026年9月の東京ゲームショウでの取材に、短い切り抜きの「クリップ」の利用が、世界で4か月のあいだに5割増えたと話した。字幕や翻訳の機能も検討しているという（GameBusiness.jp）。
:::

:::pull
動画は、終わったものを見る。Twitchは、いま起きていることに混ざりに行く。
:::

::scorecard

## UX分析

- **見るだけなら、すぐ始まる**。登録しなくても、サイトを開けば配信が流れる。登録がいるのは、チャットに書き込むときや、好きな人をフォローするときからだ。
- **チャットが、番組の半分になっている**。配信している人は、流れる文字を読んで、その場で返す。自分の一言で展開が変わることがある。これは、録画の動画にはない楽しさだ。
- **応援の仕方が多すぎて、初めは分かりにくい**。毎月のサブスク、1回きりのビッツ、だれかに贈るギフト。画面に並ぶ言葉の意味が分からないまま、押してしまいやすい。次の章で整理する。
- **広告が、途中で入る**。盛り上がった場面でも、広告に切り替わることがある。サブスクをしたチャンネルでは、ふつう広告が出なくなる。
- **見つけてもらうのは難しい**。視聴者の多い順に並ぶ一覧では、始めたばかりの人は下のほうに埋もれる。短いクリップを、ほかのSNSで見てもらうのが、入口になりつつある。

## 同じ応援でも、払い方で値段が変わる

好きな配信者を毎月応援するのが「サブスク」だ。専用のスタンプが使え、その人の配信で広告が出なくなる。いちばん安い「ティア1」の値段は、**どこで払うか**で変わる。

| 払い方 | 値段 | 気を付けること |
| --- | --- | --- |
| パソコンやスマートフォンのブラウザから | ティア1 月700円、ティア2 1,400円、ティア3 3,500円 | 毎月、自動で続く |
| スマートフォンのアプリから | ティア1 月900円 | 1年で2,400円の差になる |
| iPhoneのアプリで「サブスクトークン」を買う | 1個1,000円 | 1個で、ティア1の1か月分になる。ブラウザより300円高い |
| Amazonプライムの会員 | 追加の料金なし。毎月1つのチャンネル | 自動では続かない。毎月、自分で押す |

:::fact
ブラウザの値段は、2024年6月に600円から700円に上げると発表された。アプリは同じ年の10月に、iPhoneの730円、Androidの750円から900円になった。サブスクトークンの値段は、2026年12月のApp Storeの表示による（KAI-YOU、PC Watch、Bloomeria）。
:::

同じ人を応援するなら、**ブラウザで払う**のがいちばん安い。すでにAmazonプライムに入っている人は、まずこの無料の1回を使うのがよい。使わないまま月が替わっても、たまることはない。

:::guess
配信している人に届くお金は、どこで払っても大きくは変わらないとみられる。高くなった分は、おもにアプリの店の手数料に回る。応援の気持ちをそのまま届けたいなら、なおさらブラウザから払う意味がある。
:::

ビッツは、チャットで1回ごとに送る応援だ。App Storeでは95ビッツが300円から並んでいる。数が大きいほど1ビッツあたりは安くなるが、使い切らないと残る。初めは小さい数でよい。

## 配信して、お金を受け取るまで

2026年に、いちばん大きく変わったのがここだ。

:::fact
5月13日から、サブスク、ビッツ、スタンプなどの機能を、始めたばかりの人も使えるようになった。それまでは、条件を満たして「アフィリエイト」になってからだった。ただし、たまったお金を銀行などに出すには、いまもアフィリエイト以上になる必要がある（GameBusiness.jp）。
:::

アフィリエイトになる条件も、6月の初めからゆるくなった。

| 直近30日の条件 | 前 | いま |
| --- | --- | --- |
| フォロワー | 50人 | 25人 |
| 配信した時間 | 8時間 | 4時間 |
| 配信した日 | 7日 | 4日 |
| 同時に見ている人の平均 | 3人 | 4日にわたって3人 |

受け取れるのは、50ドルたまってからだ。それまでの分は、ほかの人へのビッツやギフトに使える。

:::fact
サブスクの売上は、基本では配信者とTwitchが半分ずつ分ける。続けてくれる人が増えると「プラスプログラム」に入り、配信者の取り分が上がる。100ポイントを3か月続けると60%、300ポイントで70%になる（PC Watch、2024年1月）。
:::

ティア1の700円なら、半分は350円ほどだ。25人のフォロワーのうち5人がサブスクをしても、月に1,750円くらいになる。

:::guess
条件がゆるくなったのは、始めた人がやめないようにするためだとみられる。最初の1人のサブスクは、金額よりも励みになる。暮らしを支える収入になるには、桁の違う人数がいる。はじめは「機材代の一部が戻る趣味」と考えておくのが、続けやすい。
:::

## 配信とチャットが、AIの学習に使われる。初めからオン

配信する人が、今日のうちに見ておきたい設定がこれだ。

:::fact
2026年8月12日、「生成AIのトレーニング」という設定が加わった。自分のチャンネルの配信、録画、クリップ、チャット、ページの画像や文章を、Amazonの生成AIの学習に使ってよいかを決めるものだ。**すべてのアカウントで、初めからオン**になっている。メールや画面での知らせは、なかったという（gHacks）。
:::

止める手順は、次のとおりだ。

1. 右上のアイコンから「設定」を開く。
2. 「セキュリティとプライバシー」のタブを選ぶ。
3. 「生成AIのトレーニング」をオフにする。

注意したいことが2つある。

- **ほかの人のチャンネルに書いたチャットは、止められない**。その部屋の配信者の設定に従う。見るだけの人も、チャットに書いたことは使われうる。
- **これまでの分がどうなるかは、分からない**。説明には、この先の学習のことしか書かれていない。

:::fact
字幕、おすすめ、広告の選び方、荒らしを防ぐ仕組みに使うAIは、この設定に関係なく動く。Twitchの担当者は、初めからオフにすると、だれも自分では入れないからだと説明した。8月20日には、米国の配信者が、知らせずに規約を変えたなどとして、集団訴訟を起こした。訴えの段階で、裁判所の判断は出ていない（gHacks、The Next Web）。
:::

ほかのサービスの扱いは、[AIの学習に使われるかの一覧](/ja/ai-training)で比べられる。

## アカウントを守る

:::fact
2026年9月14日、約3万人が入れていたブラウザの拡張機能「Twitch Enhanced Viewer | JeetBot」が、ログインしたままにするための情報を、自社の中継サーバーへ送っていたと報じられた。Twitchのシステムから漏れたのではない。開発者は、配信を読み込むための仕組みで、説明が足りなかったとし、悪用を示す証拠はないと反論したうえで、送らない版（85.8.7）を出した。Twitchは、外に出た情報を使えないようにした（BleepingComputer、Streamer.guide）。
:::

この種の被害は、**2要素認証では防げない**。ログインの手続きが終わったあとの「通行証」を盗まれるからだ。パスワードを変えても、通行証は生きていることがある。直す順番が大事になる。

1. あやしい拡張機能を消す。
2. 「設定」の「リンク」で、覚えのないアプリの許可を取り消す。
3. すべての端末からログアウトする。
4. そのあとで、パスワードを変え、2要素認証を入れる。

この拡張機能は、広告を消し、ポイントを自動で集めるという便利さで広まった。便利なものほど、画面の中身をすべて読める強い許可を持っていることがある。入れる前に、だれが作ったのかを確かめたい。

## 技術構成

::techstack

生配信は、録画の動画より難しい。録画なら、投稿されてから、いろいろな画質の版をゆっくり作れる。生配信では、送られてくるそばから何通りもの画質に作り直し、数秒のうちに世界へ配らなければならない。

:::fact
配信者の映像は、まず近くのデータセンターに届き、そこから中央のデータセンターへ送られる。中央では、数百から数千台のサーバーが、映像を何通りかの画質と大きさに変える。変えた映像は、木の枝のようにデータセンターからデータセンターへ写して、世界に広げる。録画はAmazon S3に置く（公式の技術ブログ、2023年）。
:::

チャットも、ただの飾りではない。1日に数千億件を処理する。その仕組みは、1980年代に生まれた「IRC」というチャットの決まりごとの上に作られている。古い決まりごとを選んだおかげで、外の人が作ったボットがつなぎやすく、それが部屋のにぎわいを支えてきた。

:::fact
画面はTypeScriptとReactで、スマートフォンのアプリはKotlinとSwiftで書いている。テレビ向けのアプリはReact Nativeだ。支払いなどを受け持つ部分は、40を超える小さなサービスに分かれている。AWSのアカウントは2,000を超える（同じ技術ブログ）。
:::

:::guess
2023年の時点で、映像を変えるための専用のチップを使ったサーバーを試していて、それまでの10倍を超える規模で動くと書いていた。生配信は、見る人が1人でも、1万人でも、変える手間は同じだけかかる。ほとんど見られていない配信にも費用がかかることが、長いあいだTwitchの利益を圧迫してきたとみられる。だれでも配信できる場を続けるには、1本あたりの費用を下げるしかない。
:::

## ビジネスモデル

収入は、サブスクとビッツの取り分、広告、企業の協賛から来る。Amazonは、Twitchだけの売上や利益を発表していない。

:::fact
2025年6月、当時の社長は、収入の3分の2が視聴者から配信者への支払い、3分の1が広告から来ていると話した。2026年5月の広告主向けの説明では、月に500万人が配信し、1億500万人を超える人が見ているとしている。黒字かどうかは、公表されたことがない。2023年と2024年に、合わせて900人ほどを減らし、2024年2月には、通信の費用が高いとして韓国から撤退した（PPC Land、Wikipedia）。
:::

2026年は、広告と協賛をさらに広げている。企業からの依頼を配信者につなぐ仕組みは、前の年の3倍になり、8月にはアフィリエイトの人も使えるようになった。広告を増やせば配信者の収入も増えるが、見る人は離れやすい。この釣り合いが、これからの社長の仕事になる。

:::fact
2023年から社長を務めたDan Clancy氏は、2026年12月2日に退任を発表した。後任は、Discordの会長を6年務めたStephen Gillett氏で、2027年1月に就く。Discordの会長は年の初めに退く。最初の仕事は、配信者や視聴者の話を聞くことだと話している（GameBusiness.jp）。
:::

:::guess
[Discord](/ja/articles/discord)は、配信者が、配信をしていない時間に視聴者と集まる場所として広く使われている。その両方を知る人が来ることで、配信の前と後をつなぐ機能が増える可能性がある。いっぽうで、すぐに値段や分け方が変わるという発表はない。
:::

競争も激しい。同じ3か月に、配信者の取り分が大きいことで知られるKickは、見られた時間を30.7%増やした。スペインの人気の配信者は、大きな催しの場をNetflixに移すことを決めている。人が人を呼ぶサービスでは、数人の移動が、そのまま数字に出る。

## まとめ

見る人は、ブラウザから払う。Amazonプライムに入っているなら、毎月1回の無料のサブスクを先に使う。アプリで毎月払うのに比べて、ブラウザなら1年で2,400円、Primeの1回で済めば10,800円が浮く。

配信する人は、「セキュリティとプライバシー」の「生成AIのトレーニング」を確かめる。ブラウザの拡張機能と、つないだアプリの一覧も、ついでに見直しておきたい。

録画を長く残して収入にしたいなら[YouTube](/ja/articles/youtube)のほうが向く。その場のやり取りが好きで、少ない人数でも続けたい人に、Twitchは合っている。
