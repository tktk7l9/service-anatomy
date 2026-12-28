---
service: "Threads"
title: "インスタの知り合いに、どこまで見えるか — Threadsを解剖する"
description: "月間5億人を超え、「Xを抜いた」とMetaが語るThreads。日本では利用時間が1年で2.3倍になった。インスタの知り合いに見える範囲と止め方、50人だけに見せるThreads Friends、流れてくる投稿の直し方、子どもの設定、「稼げる」という話の実際、5か月で作った技術までを、公開情報から分析する（2026年12月24日時点）。"
lead: "Instagramに鍵をかけていても、Threadsは公開のままかもしれない。プロフィールのバッジからは、だれでもThreadsのページへ移れる。始める前に確かめたいことと、始めたあとに画面を整える方法を、数字と作りの話と合わせて読み解く。"
category: media
tags: [social-network, advertising, privacy, child-safety, activitypub, django]
publishedAt: "2026-12-24"
updatedAt: "2026-12-28"
lastVerified: "2026-12-24"
expires:
  - date: "2026-12-31"
    claim: "AIが10代だと判断したアカウントに制限をかける仕組みは「年内にThreadsにも入れる予定」と書いている。始まったか、日本が入ったかを確かめて直す"
  - date: "2027-03-31"
    claim: "Threads Friendsは「日本でもまだ出ていないアカウントがある」と書いている。全員に広がったら直す。日本の利用者数（2,060万人）も新しい数字を確かめる"
serviceUrl: "https://www.threads.com/"
vendor: "Meta Platforms, Inc."
origin: "US"
heroTheme: "threads"
scores: { product: 4.0, ux: 4.0, tech: 4.5, business: 3.5 }
techStack:
  - layer: "サーバー"
    name: "Django (Python)"
    confidence: confirmed
    evidence: "公式の技術ブログが、InstagramのPython（Django）の仕組みを使い回したと説明"
    evidenceUrl: "https://engineering.fb.com/2023/09/07/culture/threads-inside-story-metas-newest-social-app/"
  - layer: "Androidアプリの画面"
    name: "Jetpack Compose"
    confidence: confirmed
    evidence: "Android開発者向けの公式ブログが、アプリの9割以上をComposeで作ったと紹介"
    evidenceUrl: "https://android-developers.googleblog.com/2023/10/meta-built-threads-in-only-5-months-using-jetpack-compose.html"
  - layer: "iPhoneアプリ"
    name: "Swift"
    confidence: confirmed
    evidence: "同じ技術ブログが、iOS版は主にSwiftで作ったと説明"
    evidenceUrl: "https://engineering.fb.com/2023/09/07/culture/threads-inside-story-metas-newest-social-app/"
  - layer: "データベース"
    name: "ZippyDB / TAO (MySQL)"
    confidence: confirmed
    evidence: "インフラの解説が、数を数える部分にZippyDB、つながりの保存にTAOとMySQLを挙げている"
    evidenceUrl: "https://engineering.fb.com/2023/12/19/core-infra/how-meta-built-the-infrastructure-for-threads/"
  - layer: "急がない処理"
    name: "Async (XFaaS)"
    confidence: confirmed
    evidence: "フォローの引き継ぎなどを、空いた時間に回す自社の仕組みで処理したと説明"
    evidenceUrl: "https://engineering.fb.com/2023/12/19/core-infra/how-meta-built-the-infrastructure-for-threads/"
  - layer: "ほかのSNSとの接続"
    name: "ActivityPub"
    confidence: confirmed
    evidence: "W3Cの標準の約束ごとを使い、引用だけは非公式の方法を2つ併用すると説明"
    evidenceUrl: "https://engineering.fb.com/2024/03/21/networking-traffic/threads-has-entered-the-fediverse/"
sources:
  - label: "Wikipedia: Threads（沿革、DM、ゴースト投稿）"
    url: "https://en.wikipedia.org/wiki/Threads_(social_network)"
    accessedAt: "2026-12-24"
  - label: "The Motley Fool: Metaの決算説明会の書き起こし（2026-10-21）"
    url: "https://www.fool.com/earnings/call-transcripts/2026/10/21/meta-meta-q3-2026-earnings-call-transcript/"
    accessedAt: "2026-12-24"
  - label: "Meta公式: 月間5億を超え、コミュニティを日本でも開始（2026-06-17）"
    url: "https://about.fb.com/ja/news/2026/06/meta-launching-new-features-500-million-monthly-threads-users/"
    accessedAt: "2026-12-24"
  - label: "TechCrunch: 1日の利用者数の推計（Similarweb、2026-08-11）"
    url: "https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/"
    accessedAt: "2026-12-24"
  - label: "uniad: 主なSNSの日本の利用者数（2026年12月）"
    url: "https://www.uniad.co.jp/260204"
    accessedAt: "2026-12-24"
  - label: "Impress Watch: 日本の利用時間が2.3倍、流れてくる投稿の管理（2026-07-02）"
    url: "https://www.watch.impress.co.jp/docs/news/2121668.html"
    accessedAt: "2026-12-24"
  - label: "ケータイ Watch: 話題のトピックにAIの要約（2026-03-04）"
    url: "https://k-tai.watch.impress.co.jp/docs/news/2090593.html"
    accessedAt: "2026-12-24"
  - label: "MediaNama: Dear Algoの仕組み（2026-02-13）"
    url: "https://www.medianama.com/2026/02/223-meta-threads-dear-algo-feature-to-personalise-algorithms/"
    accessedAt: "2026-12-24"
  - label: "CM-NET: Instagramとの連携で見えるもの、バッジとおすすめの止め方（2026年12月）"
    url: "https://instagram.cm-net.tokyo/threads-instagram-renkei/"
    accessedAt: "2026-12-24"
  - label: "ソレゾレ: アカウントの作り方、Instagramなしの場合（2026-11-19更新）"
    url: "https://solezore.co.jp/blog/threads-create-account/"
    accessedAt: "2026-12-24"
  - label: "ニューオーダー: Threads Friendsの使い方（2026-12-12）"
    url: "https://www.neworder.co.jp/2026/12/12/threads-friends/"
    accessedAt: "2026-12-24"
  - label: "Digital Trends: Threads Friendsの注意点（2026-12-11）"
    url: "https://www.digitaltrends.com/social-media/threads-finally-gets-its-own-close-friends-with-a-twist-worth-knowing-first/"
    accessedAt: "2026-12-24"
  - label: "ITmedia NEWS: DMが日本でも始まる（2025-07-15）"
    url: "https://www.itmedia.co.jp/news/articles/2507/15/news068.html"
    accessedAt: "2026-12-24"
  - label: "Threads Dashboard: おすすめについてMetaが認めていること（2026-12-13）"
    url: "https://www.threadsdashboard.com/blog/threads-algorithm-how-it-works"
    accessedAt: "2026-12-24"
  - label: "Meta公式: 保護者が見守る機能（2026-09-16）"
    url: "https://about.fb.com/ja/news/2026/09/new-parental-supervision-tools-coming-threads/"
    accessedAt: "2026-12-24"
  - label: "Meta公式: 10代と推定される人にも制限（2026-11-09）"
    url: "https://about.fb.com/ja/news/2026/11/expanding-teen-account-protections-to-teens-around-the-world/"
    accessedAt: "2026-12-24"
  - label: "フォー・ナウ: 収益化の条件を公式の情報で確かめる（2026-12-14確認）"
    url: "https://for-now.co.jp/column/threads-monetization-conditions/"
    accessedAt: "2026-12-24"
  - label: "INTERNET Watch: 簡単な副業への注意（2026-05-20）"
    url: "https://internet.watch.impress.co.jp/docs/news/2110126.html"
    accessedAt: "2026-12-24"
  - label: "Replia: フェディバース共有の今（2026年4月）"
    url: "https://replia.net/blog/threads-fediverse-explained"
    accessedAt: "2026-12-24"
  - label: "Meta技術ブログ: Threadsの作り方（2023-09-07）"
    url: "https://engineering.fb.com/2023/09/07/culture/threads-inside-story-metas-newest-social-app/"
    accessedAt: "2026-12-24"
  - label: "Android Developers Blog: Jetpack Composeで5か月（2023年10月）"
    url: "https://android-developers.googleblog.com/2023/10/meta-built-threads-in-only-5-months-using-jetpack-compose.html"
    accessedAt: "2026-12-24"
  - label: "Meta技術ブログ: Threadsを支えたインフラ（2023-12-19）"
    url: "https://engineering.fb.com/2023/12/19/core-infra/how-meta-built-the-infrastructure-for-threads/"
    accessedAt: "2026-12-24"
  - label: "Meta技術ブログ: フェディバースへの接続（2024-03-21）"
    url: "https://engineering.fb.com/2024/03/21/networking-traffic/threads-has-entered-the-fediverse/"
    accessedAt: "2026-12-24"
  - label: "Glitchwire: Metaの約6時間の障害（2026-12-14）"
    url: "https://glitchwire.com/news/metas-six-hour-outage-knocked-facebook-instagram-and/"
    accessedAt: "2026-12-24"
  - label: "Al Jazeera: 障害の原因についてのMetaの説明（2026-12-14）"
    url: "https://www.aljazeera.com/economy/2026/12/14/instagram-facebook-whatsapp-restored-after-a-widespread-outage-hit-users"
    accessedAt: "2026-12-24"
  - label: "Meta公式: 米国と日本で広告のテストを開始（2025年1月）"
    url: "https://about.fb.com/ja/news/2025/01/ads-for-threads/"
    accessedAt: "2026-12-24"
  - label: "INTERNET Watch: 広告を全世界へ（2026-01-23）"
    url: "https://internet.watch.impress.co.jp/docs/yajiuma/2080167.html"
    accessedAt: "2026-12-24"
  - label: "Breaking Social Media: Instagramなしで広告を出せるように（2026-09-23）"
    url: "https://breakingsocialmedia.news/threads-ads-no-longer-require-an-instagram-account/2026/"
    accessedAt: "2026-12-24"
  - label: "DeleteMe: MetaのAIの学習と、断り方"
    url: "https://joindeleteme.com/ai-privacy-settings/how-to-opt-out-of-meta-ai-training/"
    accessedAt: "2026-12-24"
  - label: "LUFT: 利用解除と削除の違い（2026-11-03更新）"
    url: "https://www.luft.co.jp/media/threads-account-deletion/"
    accessedAt: "2026-12-24"
aiTraining:
  plans:
    - name: "公開の投稿とコメント"
      use: on
  note: "設定の切り替えではなく、Metaのプライバシーセンターから異議を申し立てるフォームを送る。ヨーロッパと英国の外では、認められるとは限らない。友だちとのDMは、だれかがAIに見せないかぎり使わないと説明されている。"
  sourceUrls:
    - "https://joindeleteme.com/ai-privacy-settings/how-to-opt-out-of-meta-ai-training/"
upcoming:
  - date: "2026-12"
    kind: "terms"
    title: "大人として登録した10代にも制限（Threads）"
    summary: "AIが10代だと判断したアカウントに、ティーンアカウントの制限（非公開、夜の通知を止めるなど）をかける仕組みを、年内にThreadsでも世界で始める予定。Instagramでは11月から日本でも始まっている。"
    advice: "子どものアカウントの生年月日が違っていたら、正しく直しておく。ファミリーセンターで、親子のアカウントもつないでおける。"
    sourceUrls:
      - "https://about.fb.com/ja/news/2026/11/expanding-teen-account-protections-to-teens-around-the-world/"
---
2023年7月の開始から3年で、Threadsの月間の利用者は5億を超え、Metaは2026年10月に「Xを抜いた」と語った。日本では、使われる時間が1年で2.3倍になっている。いっぽうで、はじめる人の心配は昔から変わらない。インスタの知り合いに見つからないか、書いたことがどこまで届くのか。この記事では、数字の意味と作りを確かめたうえで、見える範囲の決め方、流れてくる投稿の直し方、子どもが使うときの設定、「スレッズで稼げる」という話の実際までを、公開情報から読み解く。

## サービス解説

Threadsは、[Instagram](/ja/articles/instagram)の会社Metaが作った、文章を中心にしたSNSだ。500文字までの文に写真や動画を付けて投稿し、返信で会話を続ける。見た目も使い方も[X](/ja/articles/x)に近く、利用は無料だ。

:::fact
2023年7月5日（米国時間）に始まり、5日で1億人が登録した。月間の利用者は2025年8月に4億、2026年6月16日に5億を超えたとMetaが発表している。

2026年10月の決算の説明会で、Mark Zuckerberg氏は、月間の利用者数でXを抜いたと述べた。1人が使う時間は、1年で20%以上増えたという（The Motley Fool）。
:::

スマートフォンで毎日使う人の数でも、2026年にはThreadsが前に出ている。

:::fact
調査会社Similarwebの推計では、2026年7月に1日あたりモバイルアプリを使った人は、Threadsが1億4,700万人、Xが1億2,370万人だった（TechCrunch、2026年8月11日）。Webで使う人は、この数に入っていない。
:::

日本では、順番が違う。

:::fact
SNSの支援会社uniadが公表資料から集めた数字（2026年12月）では、日本の月間の利用者は、LINEが1億人、Instagramが8,200万人、Xが6,740万人、TikTokが4,950万人、Threadsが2,060万人だ。

Metaによれば、日本でThreadsが使われる時間は、前の年より130%増えた。日本では、写真や動画の付かない、文章だけの投稿の割合が世界の平均より高く、見られているもののうち返信が占める割合も大きい（Impress Watch、2026年7月2日）。
:::

:::pull
世界では、もうXより使われている。日本では、まだXの3分の1にも届かない。
:::

::scorecard

## UX分析

- **主役は、投稿より返信**。世界で見られているもののうち、半分以上が返信だ。だれかの問いかけに答えが集まる場所に近く、フォロワーがゼロでも、返信からなら会話に入れる。
- **知らない人の投稿も混ざる**。おすすめの画面には、フォローしていない人の投稿も並ぶ。選んだ人だけを新しい順に見たいときは、「フォロー中」に切り替える。
- **話題の理由が、読む前に分かる**。2026年3月から、日本でも「話題のトピック」に、なぜ話題なのかをAIがまとめた短い文が付いた。便利だが、まとめの元は目立っている投稿なので、事実かどうかは別に確かめたい。
- **Instagramの続きとして始められる**。登録に使うのはInstagramかFacebookのアカウントで、名前も写真も引き継げる。始めやすさの理由が、そのまま「知り合いに見つかりそう」という不安の理由にもなっている。
- **英語圏で先に来る機能がある**。投稿に「Dear Algo」と書いて見たい話題を伝えると3日間おすすめが変わる機能は、2026年7月の時点で、日本での予定が決まっていない。

## インスタの知り合いに、どこまで見えるか

ThreadsとInstagramは、つながっているところと、別になっているところがある。混ぜて考えると、見せたくない相手に見えてしまう。

| 項目 | つながり方 | 変え方 |
| --- | --- | --- |
| ログイン | つながったまま | 切れない |
| 相手の画面のバッジ | 双方に出る | 消せる |
| 投稿のおすすめ | インスタやFacebookにも出る | 止められる |
| 公開か非公開か | 別々 | それぞれで決める |
| フォロワー | 別々 | それぞれで決める |

:::fact
Threadsを始めると、Instagramのプロフィールに小さなバッジが付く。Instagramを非公開にしていても、プロフィールを開いた人にはバッジが見え、押すとThreadsのページへ移る。バッジは、どちらのアプリの「プロフィールを編集」からでも消せる。

投稿がInstagramやFacebookにおすすめとして出るのを止めるには、Threadsの「プライバシー」にある「他のアプリで投稿をおすすめする」を、それぞれオフにする（CM-NET、2026年12月）。
:::

いちばん見落としやすいのは、**公開の範囲が別々**だという点だ。Instagramに鍵をかけていても、Threadsが公開のままなら、書いたことはだれでも読める。始めた日に、Threadsの側でも確かめておきたい。

バッジとおすすめを止めても、同じ名前と同じ写真を使っていれば、検索で見つかる。知られたくない用途なら、Instagramの側に別のアカウントを作り、そこから登録するほうが確実だ。

:::fact
Instagramのアカウントがなくても、Facebookのアカウントで登録できる。公式ヘルプで確かめた記事（ソレゾレ、2026年11月19日）は、登録にはInstagramかFacebookのどちらかが要ると説明している。電話番号やメールアドレスだけで登録するテストは以前から伝えられているが、日本で広く使えるようになったという発表は、確認した資料の中にはなかった。
:::

## 見せる相手を、投稿ごとに選ぶ

2026年は、「全員に見せるか、だれにも見せないか」の間が埋まった年でもある。

| 方法 | 見る人 | 残る時間 |
| --- | --- | --- |
| 公開の投稿 | だれでも | 消すまで |
| ゴースト投稿 | だれでも | 24時間 |
| Threads Friends | 選んだ50人まで | 消すまで |
| 非公開アカウント | 認めた人 | 消すまで |
| DM | 送った相手 | 消すまで |

:::fact
「Threads Friends」は、自分で選んだ50人までにだけ見せる投稿だ。2026年10月下旬から、日本、アイルランド、イタリアで先にテストが始まり、12月には米国にも広がった。日本でも、まだ出ていないアカウントがある（ニューオーダー、Digital Trends）。
:::

Instagramの「親しい友達」に似ているが、**入っている人どうしが、たがいに見える**ところが違う。

:::fact
リストに入れたり外したりしても、相手に通知は届かない。ただし、その投稿には印が付くので、見た人は自分がリストに入っていると分かる。リストの人の「いいね」と返信は、名前とともに、ほかのリストの人にも見える。あとから加えた人は、前の投稿もさかのぼって読める（Digital Trends）。
:::

職場の人と昔からの友だちを同じリストに入れると、返信の欄で顔を合わせることになる。1つのグループだけで使うのが無難だ。

DMは、秘密の話に向かない。

:::fact
DMは2025年7月に日本でも始まり、18歳以上の人だけが使える。初めの設定では、相手は自分のフォロワーか、Instagramでたがいにフォローしている人に限られる（ITmedia NEWS）。送った人と受け取った人しか読めなくする「エンドツーエンド暗号化」は付いていない（Wikipedia）。
:::

## 流れてくるものを、自分で直す

おすすめの画面が荒れてきたと感じたら、直す道具は4つある。

1. **「興味なし」を押す**。似た投稿が減る。1回で直らなくても、気づくたびに押すと効いてくる。
2. **言葉で消す**。見たくない言葉を登録すると、その言葉を含む投稿と返信が出なくなる。ネタバレや、つらい話題を避けたいときに効く。
3. **返信を、確かめてから載せる**。自分の投稿に付く返信を、承認したものだけ見せる設定がある。
4. **「フォロー中」に切り替える**。選んだ人の投稿だけが、新しい順に並ぶ。

:::fact
Metaは、おすすめの作り方を3つの段階で説明している。候補を集め、過去の行動から見たい度合いをAIが点数にし、時間ではなく点数の順に並べる。何をどれだけ重く見るかの数字は公表していない（Threads Dashboard、2026年12月13日）。
:::

:::guess
「最初の30分で決まる」「何文字以上の返信が有利」といった話は、Metaが認めたものではない。責任者のAdam Mosseri氏が繰り返しているのは、返信することには投稿するのと同じくらいの価値がある、という点だ。伸ばしたい人にとっても、裏技を探すより、会話を続けるほうが近道だとみられる。
:::

## 子どもが使うとき

日本でも、13歳から17歳の人には、自動で「ティーンアカウント」の制限がかかる。

:::fact
アカウントは初めから非公開で、不適切な内容と言葉を隠す設定も入っている。2026年9月16日からは、日本でも、保護者が見守るための機能が順に加わった。1日に使った時間を見る、上限を決める、曜日や時間帯で使えなくする、タグ付けできる人を決める、の4つだ。

夜10時から朝7時までは通知が止まる。13〜15歳の人がこれらの設定をゆるめるには、保護者の承認が要る（Meta公式）。
:::

大人の生年月日で登録していると、この制限はかからない。

:::fact
Instagramでは2026年11月から、AIが10代だと判断したアカウントに、同じ制限をかける仕組みが日本でも始まった。Threadsにも、年内に世界で入れる予定だと発表されている（Meta公式、2026年11月9日）。
:::

## 「スレッズで稼げる」は、本当か

日本では、見られた回数に応じてMetaからお金が出る仕組みは、案内されていない。

:::fact
2024年に、招待された一部の人へのボーナスがあったが、対象は主に米国だった。2025年の春に支払いが止まったと、海外で報じられている。「フォロワー1万人から」「有料の認証が必要」といった条件の話は、Metaの発表やヘルプでは確かめられない（フォー・ナウ、2026年12月14日確認）。
:::

稼いでいる人がいるとしたら、自分の店や商品、企業から頼まれた紹介につなげている人だ。投稿するだけでお金が入るわけではない。そこにつけ込む誘いもある。

:::fact
国民生活センターは2026年5月、SNSや動画の広告から始まる「いいねを押すだけ」「スクリーンショットを撮るだけ」の副業に注意を呼びかけた。はじめに少額を払って信用させ、そのあと「失敗したので連帯責任」などと言って振り込ませる手口だ（INTERNET Watch）。
:::

先にお金を払う副業は、断る。払ってしまったら、消費者ホットライン「188」か、警察の相談電話「#9110」に連絡する。

## ほかのSNSとつながる

Threadsには、Xにない性質がある。会社の外のSNSと、投稿をやり取りできることだ。

:::fact
設定で「フェディバース共有」をオンにすると、公開の投稿が、Mastodonなど、同じ約束ごと（ActivityPub）を使うほかのSNSからも読める。2024年3月に米国、カナダ、日本で始まった。初めはオフで、DMは対象にならない。オフに戻すと消すよう求める知らせが相手側に送られるが、消えるかどうかは相手のサーバーによる（Replia、2026年4月）。
:::

:::guess
ほとんどの人は、オフのままで困らない。意味があるのは、ブログのように広く読まれたい人や、Mastodonに読者がいる人だ。ただし、出した投稿を引っ込めにくくなる。[Bluesky](/ja/articles/bluesky)とは別の約束ごとなので、オンにしてもBlueskyには直接は届かないとみられる。
:::

## 技術構成

::techstack

5か月で作り、5日で1億人を受け止めた。速さの理由は、新しく作らなかったところにある。

:::fact
サーバーの側は、InstagramのPython（Django）の仕組みをそのまま使った。人や投稿の扱い方、不正を防ぐ仕組みも引き継いでいる。作ったエンジニアは、いちばん多いときで60人ほどだった。キーワード検索とDMは、開始に間に合わせるためにあと回しにされた（Meta技術ブログ、2023年9月）。
:::

いっぽう、手で触れる画面は、全部新しく書いた。

:::fact
Android版は、9割以上を「Jetpack Compose」という新しい方法で作った。Instagramの大きなコードを作り直すより、新しく書くほうが速いと判断したという。動画の表示と、写真を選ぶ画面だけは、以前の方法が残った（Android Developers Blog、2023年10月）。
:::

:::fact
インフラの担当者が開始を知らされたのは、2日前だった。数を数えるデータベースZippyDBを、始まる前に置き場所から作り直し、アプリを止めずに混雑をさばいた。フォローしている人をInstagramから引き継ぐ処理は、急がない仕事をあとに回す仕組みに任せ、落ち着いた時間に少しずつ進めた（Meta技術ブログ、2023年12月）。
:::

:::fact
同じ土台に乗っているので、止まるときも一緒だ。2026年12月14日の昼すぎ（日本時間）には、Instagram、Facebook、WhatsAppとともに、Threadsも世界の各地で使えなくなった。Metaは社内のシステムの問題だとし、サイバー攻撃ではないと説明した（Glitchwire、Al Jazeera）。
:::

:::guess
5日で1億人に耐えたのは、特別な新技術があったからではなく、毎日何億人もが使う仕組みの上に、薄いアプリを1枚足したからだとみられる。強さと弱さは、同じところから来ている。
:::

## ビジネスモデル

利用者が払うお金はない。収入は広告だ。

:::fact
2025年1月に米国と日本の一部で広告のテストが始まり、4月に世界の広告主が使えるようになった。2026年1月には、すべての国の利用者に広告を出していくと発表した。FacebookやInstagramと同じ細かさで、見る人に合わせて選ばれる（INTERNET Watch、2026年1月23日）。2026年9月からは、Instagramのアカウントを持たない会社も広告を出せる（Breaking Social Media）。
:::

Threadsだけの売上は公表されていない。

:::guess
2026年10月の決算の説明会でThreadsに触れたのは、使う人の数と時間の話だけで、広告の話は出なかった。いまは広告を詰め込んで稼ぐより、使う時間を伸ばす段階だと推測される。Instagramと同じ広告の仕組みにのせるだけで済むので、広げると決めれば増やすのは難しくない。いまの見やすさがずっと続くとは考えないほうがよい。
:::

## AIの学習に使われるか

:::fact
Metaは、大人が公開した投稿や写真、コメントを、AIの学習に使っている。DeleteMeは、FacebookとInstagramに加えてThreadsも対象だと説明している。友だちとのDMは、だれかがAIの機能に見せないかぎり使われない。
:::

断るには、設定の切り替えではなく、Metaのプライバシーセンターから異議を申し立てるフォームを送る。ヨーロッパと英国の外では、認められるとは限らない。非公開のアカウントにしておくのが、いちばん確かだ。ほかのサービスは、[AIの学習に使われるかの一覧](/ja/ai-training)にまとめた。

## やめるとき

Threadsだけをやめても、Instagramは残る。

:::fact
2023年の開始のころは、Threadsを消すにはInstagramも消す必要があったが、同じ年の12月から別々に消せるようになった。いまは、隠すだけの「利用解除」と、消す「削除」を選べる。利用解除なら、もう一度ログインすれば戻る。削除は、申し込んでから30日ほどの間にログインすると取り消しになる（LUFT、2026年11月3日）。
:::

しばらく離れたいだけなら、利用解除で足りる。残したい投稿があるなら、消す前に保存しておきたい。

## まとめ

始めるなら、最初の5分で、Threadsの公開の範囲、Instagramのバッジ、「他のアプリで投稿をおすすめする」の3つを確かめる。これで「知らないうちに知り合いに見つかった」の多くは避けられる。

ニュースの速さや、好きな分野の人の多さでは、日本ではまだXに分がある。とがった言い合いに疲れて、日常のことを文章で話したい人には、Threadsが合う。場面ごとの違いは[Xとの比較](/ja/compare/threads-vs-x)にまとめた。身内だけで話したいなら、どちらでもなく、[LINE](/ja/articles/line)のグループや、暗号化された[Signal](/ja/articles/signal)のほうが向いている。
