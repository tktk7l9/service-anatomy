---
service: "Instagram"
title: "DMの暗号化は終わり、足跡を消す機能は月319円に — Instagramの2026年を解剖する"
description: "Instagramは、世界で月に30億人以上が使う、写真と動画の共有サービスだ。友だちの写真から知らない人の動画へと中身が変わった理由、月319円のInstagram Plusで増えること、2026年5月に終わったDMの暗号化、公開アカウントの投稿をAIに使わせない設定、AIの窓口の欠陥による2万件の乗っ取り、日本のティーンアカウントと米国で始まる1日2時間の上限、1,000を超えるおすすめのモデルまで、公開情報から分析する（2026年12月23日時点）。"
lead: "2026年、Instagramでは、いくつもの約束が書き換わった。DMの中身を運営会社からも隠す仕組みはなくなり、公開の写真はAIの材料になりうるようになった。足跡を残さずにストーリーズを見る機能には、月319円の値段が付いた。米国の10代には、1日2時間の上限が付く。使い慣れた画面の裏で何が変わり、何を設定しておけばよいのか。"
category: media
tags: [social-network, short-video, creator-economy, advertising, privacy, child-safety]
publishedAt: "2026-12-23"
updatedAt: "2026-12-24"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-31"
    claim: "米国の10代への1日2時間の上限は「2027年2月に始まる予定」と書いている。始まったら現在形に直し、ほかの国や日本への広がりも確かめる"
serviceUrl: "https://www.instagram.com/"
vendor: "Meta Platforms, Inc."
origin: "US"
heroTheme: "instagram"
scores: { product: 4.5, ux: 3.5, tech: 4.5, business: 4.5 }
techStack:
  - layer: "おすすめの仕組み"
    name: "Recommendation models (1,000+)"
    confidence: confirmed
    evidence: "公式の技術ブログ（2025-05-21）が、1,000を超える機械学習のモデルが動いていて、候補集め、粗い順位付け、細かい順位付けの3段階で絞り込むと説明"
    evidenceUrl: "https://engineering.fb.com/2025/05/21/production-engineering/journey-to-1000-models-scaling-instagrams-recommendation-system/"
  - layer: "生配信の送り方"
    name: "Media over QUIC (MoQ)"
    confidence: confirmed
    evidence: "公式の技術ブログ（2026-10-12）が、iPhoneとAndroidからの生配信の送信を、自社の方式RUSHから標準化の進むMoQへ移したと説明"
    evidenceUrl: "https://engineering.fb.com/2026/10/12/video-engineering/shipping-media-over-quic-at-meta-scale-for-instagram-live-ingest/"
  - layer: "Androidアプリの画面"
    name: "Jetpack Compose"
    confidence: confirmed
    evidence: "公式の技術ブログ（2025-01-24）が、Android版への導入を担当者に聞く回を紹介している"
    evidenceUrl: "https://engineering.fb.com/2025/01/24/android/bringing-jetpack-compose-to-instagram-for-android/"
  - layer: "サーバー"
    name: "Django (Python)"
    confidence: likely
    evidence: "技術解説のByteByteGoが、サーバーの中心はPythonのDjangoで、計算の重い部分をC++に置き換えたと説明"
    evidenceUrl: "https://blog.bytebytego.com/p/how-instagram-scaled-its-infrastructure"
  - layer: "データベース"
    name: "PostgreSQL / Apache Cassandra"
    confidence: likely
    evidence: "同じ解説が、プロフィールやコメントなどにPostgreSQLを、フィードや行動の記録にCassandraを使うと説明"
    evidenceUrl: "https://blog.bytebytego.com/p/how-instagram-scaled-its-infrastructure"
sources:
  - label: "Wikipedia: Instagram（沿革・国別の利用者・主な出来事）"
    url: "https://en.wikipedia.org/wiki/Instagram"
    accessedAt: "2026-12-23"
  - label: "exchange4media: 月間利用者30億人、リールとDMに重点（2025-09-25）"
    url: "https://www.exchange4media.com/digital-news/instagram-crosses-3bn-monthly-users-strengthens-focus-on-reels-and-dms-147825.html"
    accessedAt: "2026-12-23"
  - label: "Meta公式: 日本の月間利用者が3,300万を超える（2019-06-07）"
    url: "https://about.fb.com/ja/news/2019/06/japan_maaupdate-2/"
    accessedAt: "2026-12-23"
  - label: "Social Media Today: サービスごとの伸び（2026-10-22）"
    url: "https://socialmediatoday.com/news/meta-offers-insights-on-individual-platform-growth/833807"
    accessedAt: "2026-12-23"
  - label: "MediaPost: Metaの2026年第3四半期の決算（2026-10-22）"
    url: "https://www.mediapost.com/publications/article/418930/meta-q3-boosts-ad-biz-users.html"
    accessedAt: "2026-12-23"
  - label: "Euronews: 独占をめぐる裁判でMetaが勝ち、FTCは控訴（2026-01-21）"
    url: "https://euronews.com/business/2026/01/21/ftc-presses-on-with-appeal-after-metas-monopoly-battle-win"
    accessedAt: "2026-12-23"
  - label: "Web担当者Forum: Instagram Plusを日本でも提供、月額319円（2026-06-08）"
    url: "https://webtan.impress.co.jp/n/2026/06/08/52761"
    accessedAt: "2026-12-23"
  - label: "Meta公式: Instagram Plusのご紹介（2026-06-05）"
    url: "https://about.fb.com/ja/news/2026/06/introducing-instagram-plus/"
    accessedAt: "2026-12-23"
  - label: "INSTA LAB: おすすめの調整がメインのフィードにも（2026-06-11）"
    url: "https://find-model.jp/insta-lab/instagram-algorithm-update-main-feed/"
    accessedAt: "2026-12-23"
  - label: "Meta公式: 米国の州司法長官との合意（2026-08-26、27更新）"
    url: "https://about.fb.com/news/2026/08/agreement-with-state-attorneys-general-supporting-teens/"
    accessedAt: "2026-12-23"
  - label: "iGeeksBlog: 米国の10代は1日2時間まで（2026-12-17）"
    url: "https://www.igeeksblog.com/meta-teen-two-hour-limit-instagram-facebook/"
    accessedAt: "2026-12-23"
  - label: "Al Jazeera: ニューメキシコ州の裁判所が5億6,700万ドルの支払いを命令（2026-08-07）"
    url: "https://www.aljazeera.com/news/2026/8/7/new-mexico-court-orders-meta-to-pay-567m-over-harm-to-youths"
    accessedAt: "2026-12-23"
  - label: "Meta公式: 日本でティーンアカウントを開始（2025-01-21）"
    url: "https://about.fb.com/ja/news/2025/01/instagram-teen-accounts-in-japan/"
    accessedAt: "2026-12-23"
  - label: "Meta公式: ティーンアカウントの新しいコンテンツ基準（2026-05-08）"
    url: "https://about.fb.com/ja/news/2026/05/instagram-teen-accounts-13-movie-ratings/"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: AIによる年齢の推定を日本でも開始（2026-11-10）"
    url: "https://www.watch.impress.co.jp/docs/news/2155108.html"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: DMのエンドツーエンド暗号化を終了（2026-03-15）"
    url: "https://gigazine.net/news/20260315-instagram-e2ee-dm-end/"
    accessedAt: "2026-12-23"
  - label: "Malwarebytes: 会話の秘密をめぐるMetaの方針（2026-05）"
    url: "https://www.malwarebytes.com/blog/news/2026/05/metas-confusing-new-approach-to-chat-privacy"
    accessedAt: "2026-12-23"
  - label: "BleepingComputer: AIの窓口の欠陥で2万件の乗っ取り（2026-06-08）"
    url: "https://www.bleepingcomputer.com/news/security/meta-ai-support-data-breach-affects-20-000-instagram-accounts/"
    accessedAt: "2026-12-23"
  - label: "ゴリミー: 頼んでいないパスワード再設定のメール（2026-01-12）"
    url: "https://gori.me/facebook/instagram/163035"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: Meta Oneと各Plusの日本の料金（2026-09-16）"
    url: "https://gigazine.net/news/20260916-meta-one"
    accessedAt: "2026-12-23"
  - label: "ITmedia NEWS: 公開アカウントの再利用を防ぐ設定（2026-07-08）"
    url: "https://www.itmedia.co.jp/news/article/2607/08/1260708087/"
    accessedAt: "2026-12-23"
  - label: "Is It Training On Me?: Metaの公開の投稿とAIの学習"
    url: "https://isittrainingonme.com/app/metaai/"
    accessedAt: "2026-12-23"
  - label: "Meta技術ブログ: おすすめを支える1,000のモデル（2025-05-21）"
    url: "https://engineering.fb.com/2025/05/21/production-engineering/journey-to-1000-models-scaling-instagrams-recommendation-system/"
    accessedAt: "2026-12-23"
  - label: "Meta技術ブログ: 生配信をMedia over QUICへ移行（2026-10-12）"
    url: "https://engineering.fb.com/2026/10/12/video-engineering/shipping-media-over-quic-at-meta-scale-for-instagram-live-ingest/"
    accessedAt: "2026-12-23"
  - label: "ByteByteGo: Instagramの基盤の広げ方"
    url: "https://blog.bytebytego.com/p/how-instagram-scaled-its-infrastructure"
    accessedAt: "2026-12-23"
  - label: "総務省: 令和7年度 情報通信メディアの利用時間と情報行動に関する調査報告書（2026-06-26公表、PDF）"
    url: "https://www.soumu.go.jp/main_content/001079136.pdf"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "公開の投稿とコメント"
      use: on
  note: "設定の切り替えではなく、Metaのプライバシーのページから異議を申し立てるフォームを送る。効くのは、その後に始まる学習だけ。友だちとのDMは、AIに見せないかぎり使わないと説明されている。"
  sourceUrls:
    - "https://isittrainingonme.com/app/metaai/"
incidents:
  - date: "2026-06-08"
    kind: "takeover"
    summary: "ログインできない人を助けるAIの窓口に欠陥があり、本人のものではないメールアドレスに、パスワードを変えるリンクを送っていた。2万225件のアカウントが乗っ取られた。"
    advice: "奪われたのは、2段階の認証を設定していなかったアカウントだった。設定から入れておく。"
    sourceUrls:
      - "https://www.bleepingcomputer.com/news/security/meta-ai-support-data-breach-affects-20-000-instagram-accounts/"
upcoming:
  - date: "2027-02"
    kind: "terms"
    title: "米国で、18歳未満は1日2時間までになる"
    summary: "州の司法長官との合意に基づき、InstagramとFacebookを合わせて1日2時間までの上限が、2027年2月に始まる予定。保護者は外せる。対象は合意に加わった州などで、日本で始めるという発表はない。"
    sourceUrls:
      - "https://www.igeeksblog.com/meta-teen-two-hour-limit-instagram-facebook/"
      - "https://about.fb.com/news/2026/08/agreement-with-state-attorneys-general-supporting-teens/"
---

Instagramは、写真と動画を見せ合うサービスだ。2010年に、撮った写真を加工して友だちに見せるアプリとして始まり、いまは世界で月に30億人以上が使う。

ただし、いま開いて最初に目に入るのは、友だちの写真とは限らない。この記事では、中身がどう変わったのか、月額319円の有料プランで何が増えるのか、そして、DM、公開の投稿、10代の子どもについて2026年に変わった決まりを、公開されている情報から読み解く。

## サービス解説

投稿の場所は、大きく4つに分かれる。残しておく写真や動画の「投稿」、24時間で消える「ストーリーズ」、短い動画の「リール」、そして1対1やグループでやり取りする「DM」だ。

:::fact
月間の利用者は、2025年9月に30億人を超えた。前に公表された2022年の数字は20億人だった。責任者のAdam Mosseri氏は、伸びのほとんどは「DM、リール、おすすめ」によるものだと述べ、アプリの作りをこの3つに寄せると話している（exchange4media）。
:::

:::fact
日本の利用者について、Metaの公式サイトで確認できた数字は、2019年3月の3,300万が最後だった。Wikipediaに載っている推計では、2025年1月に約5,750万人で、国別では6番目に多い。

2025年12月に総務省が13〜79歳の1,800人に聞いた調査では、54.8%がInstagramを使っていた。20代が82.6%で最も高く、30代は76.6%、40代は67.1%、70代でも15.8%が使っている。前の年より増え、女性のほうが多い。
:::

:::pull
伸ばしたのは「DM、リール、おすすめ」。友だちの近況を並べて見せる、もとの画面の名前は、そこにない。
:::

::scorecard

## UX分析

- **探さなくても、好みに寄ってくる**。リールやおすすめには、フォローしていない人の投稿が並ぶ。2026年7〜9月に薦められたリールの45%近くは、投稿されて1日以内のものだった。新しいものがすぐ届く代わりに、友だちの投稿は埋もれやすい。
- **おすすめは、自分で直せるようになった**。何に興味があると見られているかの一覧が出て、話題を足したり消したりできる。はじめはリールで、2026年6月にはメインのフィードにも広がったと伝えられている。見たくない話題が続くときは、一つずつ「興味なし」を押すより早い。
- **消えるから、気軽に出せる**。ストーリーズは24時間で消え、反応は本人にしか見えない。きれいな写真でなくてよいという逃げ道が、投稿する人の数を支えてきた。
- **見たことが、相手に伝わる**。ストーリーズを開くと、見た人の一覧に名前が残る。この気まずさを消す機能は、いまは有料プランに入っている。
- **やめどきが分かりにくい**。リールには終わりがない。米国では、この作りそのものが裁判で争われ、10代の利用時間に上限が付くことになった。

## 有料プランで、何が増えるか

2026年6月、「Instagram Plus」が日本でも始まった。料金はアプリで月319円だ。ふつうに使うだけなら、これまでどおり無料でいられる。

| できること | 無料 | Plus（月319円） |
| --- | --- | --- |
| ストーリーズを、見たと知られずに下見する | できない | できる |
| ストーリーズの公開時間 | 24時間 | 48時間まで延ばせる |
| 見せる相手を分けるリスト | 「親しい友達」の1つ | いくつでも |
| プロフィールの上に固定する投稿 | 3件 | 6件 |
| 友だちの画面での順番 | ふつう | 優先される |
| 自分のストーリーズが見返された回数 | 見られない | 見られる |

:::fact
発表の記事が挙げている機能は、ストーリーズ、見る側の下見、プロフィールの飾りの3つにまとまっている。広告がなくなるとは書かれていない（Meta公式、Web担当者Forum）。

2026年9月には、Instagram、Facebook、[WhatsApp](/ja/articles/whatsapp)の3つのPlusと、Meta AIの利用枠をまとめた「Meta One Core」も月949円で始まった。3つを別々に契約すると合わせて月877円なので、差の72円がAIの分にあたる（GIGAZINE）。
:::

:::guess
319円で買えるのは、便利さより「人からどう見えるか」に関わるものが多い。毎日ストーリーズを出し、見せる相手を細かく分けたい人には意味がある。見るだけの人が払う理由は、足跡を残さない下見くらいだとみられる。いっぽう、見られた側からは、だれが下見したのかを知る方法がなくなる。
:::

## 2026年に変わったこと、設定しておきたいこと

使い方は同じでも、裏側の約束はこの1年で大きく変わった。確かめておきたいのは3つある。

### 1. DMは、運営会社にも読める前提で使う

:::fact
2026年5月8日、InstagramのDMで選べた「エンドツーエンド暗号化」が終了した。送った人と受け取った人しか中身を読めなくする仕組みだ。Metaは、使う人がとても少なかったためと説明している。初めから有効だったわけではなく、設定の深いところにあった（GIGAZINE、Malwarebytes）。
:::

Malwarebytesは、InstagramのDMはMetaが読めるものとして扱うべきだとし、パスワードや口座の情報、人に見られて困る写真を送らないよう勧めている。大事な話には、初めから暗号化されている[Signal](/ja/articles/signal)のようなアプリがある。

### 2. 公開アカウントの写真は、AIの材料になりうる

:::fact
2026年7月、Metaは画像を作るAI「Muse Image」を公開した。公開アカウントの投稿は、初めから「再利用」が許可されていて、ほかの人がAIで作り変えられる。発表の時点で、この機能自体は日本では使えなかったが、日本の人の公開の投稿が、ほかの国の人に使われる可能性はあった（ITmedia NEWS、2026年7月8日）。
:::

止めるには、プロフィールの右上のメニューから「共有と再利用」を開き、「投稿」と「リール動画」をオフにする。オフにする前に作られたものは消えない。非公開のアカウントは対象外だ。

### 3. 2段階の認証を入れる

:::fact
2026年6月、Metaは、ログインできなくなった人を助けるAIの窓口に欠陥があり、2万225件のアカウントが乗っ取られたと明らかにした。窓口が、本人のものではないメールアドレスに、パスワードを変えるリンクを送っていた。奪われたのは、2段階の認証を設定していなかったアカウントだった（BleepingComputer）。

1月には、頼んでいないパスワード再設定のメールが多くの人に届いた。セキュリティ会社は1,750万件の情報が出回っていると報告し、Instagramは「システムへの侵入はなかった」と説明している（ゴリミー）。
:::

パスワードがどれだけ長くても、窓口の側から破られたら守れない。設定から2段階の認証を入れておけば、上の件では被害を避けられた。身に覚えのないメールのリンクは、開かないのがよい。

## 子どもが使うとき

日本でも、13歳から17歳の人には、自動で「ティーンアカウント」の制限がかかる。

:::fact
アカウントは非公開になり、DMはつながりのある人からだけ届く。1日に60分使うと、終わりにするよう知らせが出る。夜10時から朝7時までは通知が止まる。16歳未満の人がこれをゆるめるには、保護者の承認がいる（Meta公式、2025年1月）。

2026年5月には、見せる内容の基準を13歳以上向けの映画の考え方に合わせ、保護者がさらに厳しくできる設定も加えた。11月からは、大人の生年月日で登録していても、AIが10代だと判断したアカウントに同じ制限をかける仕組みが、日本でも始まった。
:::

米国では、もっと強い決まりが動き出す。

:::fact
Metaは2026年8月、若者への害をめぐって訴えていた州などの司法長官と合意した。18歳未満は、InstagramとFacebookを合わせて1日2時間まで、深夜0時から朝6時までは使えなくする。保護者が許可すれば外せる。1日2時間の上限は、2027年2月に始まる予定だ。

支払いは10年で最大約180億ドル。このうち約3割は、TikTokとYouTubeが同じような対策と支払いに応じた場合にだけ支払われる。対象は、合意に加わった州などに限られる。
:::

:::fact
合意に加わっていないニューメキシコ州では、2026年3月に陪審が3億7,500万ドルの支払いを命じ、8月には裁判官が、若者の治療などのために5億6,700万ドルを払うよう命じた。Metaは控訴するとしている（Al Jazeera）。
:::

:::guess
日本の10代に2時間の上限がかかるという発表は、確認した資料の中にはなかった。日本では、60分の知らせを見て自分でやめるか、保護者が設定を足すことになる。仕組みはすでにアプリの中にあるので、求める声が強まれば、ほかの国に広がるのは技術の問題ではなく、決めるかどうかの問題だとみられる。
:::

## 技術構成

::techstack

30億人のそれぞれに、違う画面を作る。Instagramの技術の中心は、写真を置いておくことよりも、「次に何を見せるか」を決めるほうに移っている。

:::fact
公式の技術ブログによれば、おすすめには1,000を超える機械学習のモデルが動いている。まず軽い計算で大量の候補を集め、段階ごとに絞り込み、最後の少数にだけ重い計算を使う。モデルが増えすぎて、どれが大事かも分からなくなったため、台帳を作って重要さの順位を付け、新しいモデルを出すまでの日数を、数日から数時間に縮めた。
:::

:::fact
生配信では、2026年10月に、スマートフォンから映像を送る方式を、自社だけのものから「Media over QUIC」へ移したと明らかにした。画質や安定性は以前と同じで、目的は速さではなく、業界で標準になりつつある方式にそろえることだった。
:::

:::guess
もとの仕組みは、Pythonで書かれた一つの大きなプログラムだ。解説記事によれば、計算の重い部分だけをC++に書き換えながら、作り直さずに使い続けてきた。全部を新しくするより、苦しいところだけを直す。30億人になっても通用したという事実は、小さなサービスにとって心強い前例だとみられる。
:::

## ビジネスモデル

収入のほとんどは広告とみられるが、Instagramだけの数字は公表されていない。

:::fact
Metaの2026年7〜9月の売上は646億ドルで、前の年の同じ時期より26%増えた。このうち広告は630億6,000万ドル。広告が表示された回数は10%、1回あたりの値段は14%増えている。Instagramで1人が過ごす時間は、2けたの割合で伸び続けているという（MediaPost）。
:::

:::guess
319円のプランは、この規模の中ではごく小さい。それでも始めたのは、広告に使える個人の情報への規制が各国で強まるなかで、広告以外の収入の道を持っておくためと推測される。無料で使い続ける人から「見た人の一覧」のような機能が消えたわけではなく、足跡を消せる側を売り物にした点に、この会社らしさがある。
:::

Metaが2012年に10億ドルでInstagramを買ったことは、裁判にもなった。

:::fact
米国の連邦取引委員会（FTC）は、競争相手を買い取って独占を保ったとして、切り離しを求めていた。2025年11月、裁判所は、TikTokやYouTubeという本物の競争相手がいるとして、Metaが今も独占しているとは証明されていないと判断した。FTCは2026年1月に控訴している（Euronews）。
:::

友だちの近況を見る場所から、知らない人の動画を見る場所へ変わったこと。使い慣れた人には寂しいその変化が、裁判では「TikTokやYouTubeと同じ土俵にいる」証拠として、会社を守った形になる。

## AIの学習に使われるか

公開の投稿とコメントは、初めから学習の対象になっている。断るには、設定の切り替えではなく、Metaのプライバシーのページから異議を申し立てるフォームを送る。効くのは、その後に始まる学習だけだ。友だちとのDMは、AIに見せないかぎり使わないと説明されている。ほかのサービスは、[AIの学習に使われるかの一覧](/ja/ai-training)にまとめた。

## まとめ

見るだけなら無料のままで困らない。319円を払う意味があるのは、ストーリーズを毎日のように使う人だ。それより先に、2段階の認証を入れ、公開アカウントなら「共有と再利用」を確かめ、DMに秘密を書かないこと。この3つは今日のうちに、数分でできる。子どもがいる家庭では、60分の知らせで足りるのか、上限まで付けるのかを、米国の2時間の決まりが始まる2月を機に話し合ってみるのもよい。

人とのつながりより、髪型や部屋の「こんな感じ」を画像で集めたいだけなら、[Pinterest](/ja/articles/pinterest)のほうが早い。写真より文章で話したい人には、同じアカウントで始められる[Threads](/ja/articles/threads)がある。ただし、公開か非公開かは別々に決まるので、始めた日に確かめておきたい。
