---
service: "pixiv"
title: "人気順は有料、300円の品は手取りが2割減る — pixivの無料の境目と、描く人の手取り"
description: "pixivは、登録者が1億2,800万人を超えたイラスト、マンガ、小説の投稿サービスだ。無料とプレミアム（月590円）の違い、BOOTH、FANBOX、リクエストの手数料と手取り、2026年11月に始まったMastercardの一部停止、AI作品の外し方と描く人の守り方まで、公開情報から分析する（2026年12月23日時点）。"
lead: "見るのも投稿するのも無料だが、人気順の検索は有料の会員だけのものだ。描く人が売る場所では、2025年の値上げで、300円の品から62円が引かれるようになった。2026年11月には、FANBOXの一部の支援でMastercardが使えなくなっている。無料で楽しむこつと、手取りを減らさない売り方をまとめた。"
category: media
tags: [creator-economy, community, subscription, marketplace, php, advertising]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-03-31"
    claim: "プレミアムの月590円とチケットの料金、BOOTHの5.6%と45円、FANBOXの10%と12.9%が変わっていないか、Mastercardの扱いに続報がないかを確かめる"
serviceUrl: "https://www.pixiv.net/"
vendor: "pixiv Inc."
origin: "JP"
heroTheme: "pixiv"
scores: { product: 4.0, ux: 3.5, tech: 4.0, business: 3.5 }
techStack:
  - layer: "サーバー側"
    name: "PHP / Node.js"
    confidence: confirmed
    evidence: "登壇資料に、アプリを動かす言語として書かれている"
    evidenceUrl: "https://speakerdeck.com/harukasan/pixiv-infrastructure-geekcamp-academia-20240704"
  - layer: "画面"
    name: "TypeScript / React / Next.js"
    confidence: confirmed
    evidence: "求人の利用技術の一覧にある"
    evidenceUrl: "https://hrmos.co/pages/pixiv/jobs/2204527434237288448"
  - layer: "データベース"
    name: "MySQL / Redis"
    confidence: confirmed
    evidence: "登壇資料に、役割ごとに分けたMySQLと、Redisが書かれている"
    evidenceUrl: "https://speakerdeck.com/harukasan/pixiv-infrastructure-geekcamp-academia-20240704"
  - layer: "検索"
    name: "Apache Solr"
    confidence: confirmed
    evidence: "登壇資料に、検索エンジンとして書かれている"
    evidenceUrl: "https://speakerdeck.com/harukasan/pixiv-infrastructure-geekcamp-academia-20240704"
  - layer: "画像の置き場所"
    name: "Ceph / Amazon S3 / Google Cloud Storage"
    confidence: confirmed
    evidence: "登壇資料に、オブジェクトストレージとして3つが挙がっている"
    evidenceUrl: "https://speakerdeck.com/harukasan/pixiv-infrastructure-geekcamp-academia-20240704"
  - layer: "配信"
    name: "Cloudflare"
    confidence: confirmed
    evidence: "登壇資料に、CDNとしてCloudflare Enterpriseが挙がっている。日本向けの画像は自社の仕組みで配る"
    evidenceUrl: "https://speakerdeck.com/harukasan/pixiv-infrastructure-geekcamp-academia-20240704"
  - layer: "分析"
    name: "Google BigQuery"
    confidence: confirmed
    evidence: "登壇資料に、2013年ごろから全社で使うとある"
    evidenceUrl: "https://speakerdeck.com/harukasan/pixiv-infrastructure-geekcamp-academia-20240704"
  - layer: "百科事典"
    name: "PHP 8.5 / Kubernetes / Next.js 15"
    confidence: confirmed
    evidence: "ピクシブ百科事典の構成として、登壇資料に書かれている"
    evidenceUrl: "https://speakerdeck.com/ahuglajbclajep/the-modern-tech-stack-powering-pixiv-encyclopedia-in-its-16th-year"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "pixivプレミアム", monthly: 590, yearly: 5880, inApp: { monthly: 600 } }
  note: "1年分は、電子マネーやコンビニで先に払う12か月のチケットの値段。人気順の検索は、このプランだけで使える。"
  sourceUrls:
    - "https://www.pixiv.help/hc/ja/articles/235583728"
    - "https://apps.apple.com/JP/app/id337248563"
sources:
  - label: "ピクシブ公式: pixivの19周年（登録者1億2,800万人、2026-09-10）"
    url: "https://www.newswire.com/news/pixiv-celebrates-its-19th-anniversary-over-128-million-registered-22858525"
    accessedAt: "2026-12-23"
  - label: "pixivヘルプセンター: プレミアムの料金と支払い方法"
    url: "https://www.pixiv.help/hc/ja/articles/235583728"
    accessedAt: "2026-12-23"
  - label: "App Store: pixiv（アプリの中の料金）"
    url: "https://apps.apple.com/JP/app/id337248563"
    accessedAt: "2026-12-23"
  - label: "appmatch: pixivの無料とプレミアムの違い（2026-12-11時点）"
    url: "https://appmatch.jp/gsc-mxi7ffk2/"
    accessedAt: "2026-12-23"
  - label: "pixivFANBOX公式ヘルプ: サービスの手数料と振り込みの手数料"
    url: "https://fanbox.pixiv.help/hc/ja/articles/360003726293"
    accessedAt: "2026-12-23"
  - label: "BOOTH公式: 手数料の改定（2025-10-28から）"
    url: "https://booth.pm/announcements/834"
    accessedAt: "2026-12-23"
  - label: "GameBusiness.jp: BOOTHの手数料の値上げ（2025-07-24）"
    url: "https://www.gamebusiness.jp/article/2025/07/24/24711.html"
    accessedAt: "2026-12-23"
  - label: "pixiv公式: リクエスト機能の公開と手数料（2020-09-30）"
    url: "https://www.pixiv.net/info.php?id=6258"
    accessedAt: "2026-12-23"
  - label: "Koubo: pixivFANBOXの8周年（2026-04-25）"
    url: "https://koubo.jp/article/74736"
    accessedAt: "2026-12-23"
  - label: "電ファミニコゲーマー: FANBOXのMastercardの一部終了（2026-11-27）"
    url: "https://news.denfaminicogamer.jp/news/2611272m"
    accessedAt: "2026-12-23"
  - label: "AUTOMATON: FANBOXのMastercardの一部終了と、その前の停止（2026年11月、英語）"
    url: "https://automaton-media.com/en/news/pixiv-fanbox-partially-discontinues-mastercard-support-affecting-payments-to-creators-posting-adult-content/"
    accessedAt: "2026-12-23"
  - label: "pixiv公式: AI生成作品の方針（2022年10月、英語）"
    url: "https://www.pixiv.net/info.php?id=8711"
    accessedAt: "2026-12-23"
  - label: "pixiv公式: AIをめぐる対応の説明（2023-05-09）"
    url: "https://www.pixiv.net/info.php?id=9524"
    accessedAt: "2026-12-23"
  - label: "pixiv公式: AI学習への利用などを禁じる規約の改定（2023-05-31）"
    url: "https://www.pixiv.net/info.php?id=9640"
    accessedAt: "2026-12-23"
  - label: "ITmedia NEWS: pixivの作品の非公開が相次ぐ（2023-05-08）"
    url: "https://www.itmedia.co.jp/news/article/2305/08/1230508068/"
    accessedAt: "2026-12-23"
  - label: "NBER: 生成AIは人の描き手を減らすのか、pixivの研究（2026年、英語）"
    url: "https://www.nber.org/papers/w34733"
    accessedAt: "2026-12-23"
  - label: "同じ論文の本文（PDF、英語）"
    url: "https://sueyoul-econ.github.io/website-files/Pixiv-paper-recent.pdf"
    accessedAt: "2026-12-23"
  - label: "AUTOMATON: 国と地域ごとの表現の制限（2025年、英語）"
    url: "https://automaton-media.com/en/?p=53361"
    accessedAt: "2026-12-23"
  - label: "Niche Gamer: 国と地域ごとの表現の制限（2025年、英語）"
    url: "https://nichegamer.com/pixiv-adds-new-censorship-restrictions-to-comply-with-international-laws"
    accessedAt: "2026-12-23"
  - label: "ピクシブ公式: Notion AIの委託先への不正アクセス（2026-11-16）"
    url: "https://www.pixiv.co.jp/2026/11/16/170000"
    accessedAt: "2026-12-23"
  - label: "Smartscope: Notion AIの会話の記録と、対象の件数（2026年）"
    url: "https://smartscope.blog/blog/pixiv-potential-leak-internal-notion-ai-chat-logs-2026/"
    accessedAt: "2026-12-23"
  - label: "ピクシブの登壇資料: pixivのインフラ（2024-07-04）"
    url: "https://speakerdeck.com/harukasan/pixiv-infrastructure-geekcamp-academia-20240704"
    accessedAt: "2026-12-23"
  - label: "ピクシブの登壇資料: ピクシブ百科事典の技術構成（2026年1月）"
    url: "https://speakerdeck.com/ahuglajbclajep/the-modern-tech-stack-powering-pixiv-encyclopedia-in-its-16th-year"
    accessedAt: "2026-12-23"
  - label: "ピクシブの求人: 使う技術"
    url: "https://hrmos.co/pages/pixiv/jobs/2204527434237288448"
    accessedAt: "2026-12-23"
  - label: "GameBusiness.jp: pixiv Adsの規模（2026-11-24）"
    url: "https://www.gamebusiness.jp/article/2026/11/24/28827.html"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "投稿した作品"
      use: unstated
  note: "ほかの人が、断りなく作品を集めてAIの学習に使い、投稿した人に不利益を与えることは、2023年5月31日の改定で規約が禁じている。pixiv自身が投稿をAIの学習に使うかどうかは、このお知らせには書かれていない"
  sourceUrls:
    - "https://www.pixiv.net/info.php?id=9640"
incidents:
  - date: "2026-11-16"
    kind: "possible"
    via: "Fireworks AI（Notion AIの委託先）"
    summary: "社内で使っていたNotion AIの会話の記録が漏れたおそれがある。取引先の人の連絡先や問い合わせの内容などで、対象は19件とされる。利用者のメールアドレス、パスワード、カードの情報は含まれない。"
    advice: "ピクシブやNotionを名乗るメールのリンクは開かず、公式のサイトを自分で開いて確かめる。"
    sourceUrls:
      - "https://www.pixiv.co.jp/2026/11/16/170000"
      - "https://smartscope.blog/blog/pixiv-potential-leak-internal-notion-ai-chat-logs-2026/"
---
pixivは、イラスト、マンガ、小説を投稿して見せ合うサービスだ。2007年に始まり、登録者は1億2,800万人、作品は1億7,700万点を超えた。いまは、作品を売る店の「BOOTH」、月ごとに支援を受け取る「pixivFANBOX」、絵を頼める「リクエスト」まで、描く人がお金を受け取る仕組みがひととおりそろっている。

見る人にも描く人にも、知らないと損をする境目がある。人気順で探せるのは有料の会員だけで、BOOTHの手数料は2025年の秋に上がり、安い品ほど重くなった。2026年の11月からは、FANBOXで一部の支払いにMastercardが使えなくなっている。この記事では、無料でできる範囲、売る場所ごとの手取り、AIとの付き合い方を、公開されている情報から見ていく。

## サービス解説

:::fact
運営するピクシブは2005年7月25日にできた会社で、pixivは2007年9月に始まった。2026年8月の時点で登録者は1億2,800万人を超え、作品は1年で11%増えて1億7,700万点を超えた。240以上の国と地域から使われ、動いている利用者の49%は日本語のほかの言語で使っている。投稿のおよそ3分の1も海外からだ（19周年の発表、2026-09-10）。
:::

見るのも投稿するのも、基本は無料だ。お金がかかるのは、便利に探したいときと、作り手に払うときの2つになる。

| サービス | できること | 使う人が払うお金 |
| --- | --- | --- |
| pixiv | 作品を見る、投稿する | 無料。広告が付く |
| pixivプレミアム | 人気順の検索、広告なし、長い履歴 | 月590円から600円 |
| リクエスト | 好きな作り手に、絵や小説を頼む | 頼む金額 |
| pixivFANBOX | 作り手を毎月支援し、限定の投稿を見る | 作り手が決めた月額 |
| BOOTH | 本、グッズ、データを売り買いする | 品物の値段と送料 |

::scorecard

## 無料のままで困るのは、どんな人か

無料とプレミアムのいちばん大きな違いは、検索の並び順だ。無料では、新しい順にしか並ばない。1億7,700万点の中から評判のよい絵を探したい人には、ここがはっきりした境目になる。

| | 無料 | プレミアム |
| --- | --- | --- |
| 検索の並び | 投稿された日の順 | 人気の順も選べる |
| 見た作品の履歴 | 5件まで | 180日分 |
| 見たくないタグや人を隠す（ミュート） | 1件 | 500件まで |
| 広告 | 出る | 出ない（パソコンでは一部が残る） |

:::fact
プレミアムは、ブラウザから申し込むと月590円（税込）。電子マネーやコンビニで先に払うチケットなら、6か月で3,240円、12か月で5,880円になる（pixivヘルプセンター）。iPhoneのアプリの中では月600円だ（App Store）。無料とプレミアムの違いは、アプリの紹介サイトappmatchの記事（2026年12月11日時点）による。
:::

長く使うと決めているなら、12か月のチケットが安い。1か月あたり490円で、iPhoneで毎月払うより1年で1,320円少なく済む。
:::pull
お金を払わずに名作を探すなら、検索ではなくランキングから入る。並び順の壁は、ここでは関係がない。
:::

無料のまま上手に使うこつは3つある。

- **検索ではなく、ランキングと、好きな作り手がフォローしている人からたどる**。人気の順に並ばない不便を、人のつながりで補える。
- **ミュートは1件しか使えないので、いちばん見たくないものに取っておく**。AIで作った作品は、検索の設定で別に外せる。
- **あとで見たい絵は、その場でブックマークする**。履歴は5件で消えるので、あてにしない。

:::fact
アプリを消しても、プレミアムの自動更新は止まらない。申し込んだ場所（App Store、Google Play、ウェブ）で解約がいる（appmatch）。
:::

## 描く人の手取りは、売る場所でどう変わるか

同じ1,000円でも、どこで受け取るかで引かれ方が違う。

| 受け取り方 | 手数料 | 1,000円の手取り | 500円の手取り |
| --- | --- | --- | --- |
| リクエスト | 10% | 900円 | 450円 |
| FANBOX（全年齢） | 10% | 900円 | 450円 |
| FANBOX（R-18） | 12.9% | 871円 | 436円 |
| BOOTH | 5.6%と45円 | 約899円 | 約427円 |

:::fact
FANBOXの手数料は公式のヘルプ、BOOTHの手数料は公式のお知らせとGameBusiness.jpによる。リクエストの10%は、2020年9月30日に機能を公開したときのお知らせにある数字だ。
:::

割合だけを見ると、BOOTHの5.6%がいちばん安く見える。ところが、1回の注文ごとに45円が足されるので、安い品では逆転する。

| BOOTHでの値段 | 前の手数料（5.6%と22円） | いまの手数料（5.6%と45円） | 値段に占める割合 |
| --- | --- | --- | --- |
| 100円 | 約28円 | 約51円 | 51% |
| 300円 | 約39円 | 約62円 | 21% |
| 1,000円 | 78円 | 101円 | 10% |
| 3,000円 | 190円 | 213円 | 7% |

:::fact
BOOTHは2025年10月28日の13時に、注文ごとの手数料を22円から45円へ上げた。倉庫から送るときの手数料も、1個26円から、値段の2.5%と1個25円を足した額に変わった（GameBusiness.jp、BOOTHのお知らせ）。
:::

ここから、描く人にとっての実用的な答えが出る。

- **100円から300円の品は、1つずつ売らない**。ポストカードやアイコンの素材は、数点をまとめて500円以上にすると、45円の重さが薄まる。
- **毎月続く支援ならFANBOX、1回きりの依頼ならリクエストを選ぶ**。固定の金額が引かれないので、少額でも割合は変わらない。
- **FANBOXの売上は、ためてから受け取る**。銀行への振り込みは、3万円未満なら1回200円、3万円以上なら300円が引かれる。PayPalで受け取るなら、FANBOXの側の手数料はかからない。

:::fact
振り込みの手数料は、FANBOXの公式のヘルプによる。FANBOXは2026年4月に8周年を迎え、利用者は1,500万人、作り手は30万人、投稿は700万件になった。利用者の半分以上は海外にいて、1年間に140万人が新しく支援を始めた（Koubo、2026-04-25）。
:::

文章を売りたいなら、[note](/ja/articles/note)や[Substack](/ja/articles/substack)のほうが向く。pixivの強みは、絵と小説を探しに来る人がすでに大勢いることだ。

## Mastercardが使えなくなった支払い

FANBOXで支援している人は、いま一度、支払いの方法を確かめておきたい。

:::fact
pixivFANBOXは2026年11月27日に、R-18の設定をしている作り手への支援で、Mastercardを使えなくすると発表した。12月初めの更新のときに、支援は自動で止まる。止まると、支援した人だけが見られる投稿も見られなくなる。PayPalにMastercardを登録して払っている場合は、全年齢の作り手への支援も含めて、11月25日から使えない（電ファミニコゲーマー）。
:::

全年齢の作り手への支援なら、Mastercardのカードをそのまま使えるが、国や地域によっては使えないこともある。止まった人は、Visa、JCB、American Expressのカードに変えればよい。発表には、止める理由は書かれていない。

:::fact
その2か月ほど前には、投稿の停止や手直しを求められたという描き手の声が相次いだ。運営が挙げたのは、決済の会社から指摘された問題だった。性的でない作品も、題名や説明に「臓器」「死体」のような言葉があるために対象になった例がある（AUTOMATON）。
:::

:::guess
作り手から見ると、自分の努力と関係のないところで収入が細る出来事になる。海外のカード会社の方針で売り場が変わることは、これからも起こりうるとみられる。支援、作品の販売、依頼の3つに収入を分け、連絡先を自分でも持っておくことが、現実的な備えになる。
:::

## AIとの付き合い方

pixivは、AIで作った作品を締め出してはいない。印を付けさせ、分けて見せるやり方を選んだ。

:::fact
2022年10月の方針で、投稿するときに「AI生成」の印を付けること、検索で外せるようにすること、ランキングを分けることを決め、完全に禁止する予定はないとした。2023年5月31日の改定では、投稿した人に断りなく作品を集めてAIの学習に使い、その人に不利益を与える行為を規約で禁じた。リクエストとFANBOXでは、AIで作った作品を扱えない（ピクシブのお知らせ）。
:::

きっかけは、描く人たちの抗議だった。

:::fact
2023年5月、pixivの絵を集めて特定の人の絵柄をまねる方法が広まり、フォロワーが数十万人いる描き手たちが、相次いで作品を非公開にした（ITmedia NEWS、2023-05-08）。
:::

AIが描く人をどれだけ減らしたのかは、研究の対象にもなっている。

:::fact
全米経済研究所（NBER）から2026年に出た論文は、pixivの約1,048万件の投稿を調べた。画像を作るAI「NovelAI」が公開された2022年10月3日のあと、イラストを描く人の投稿は、マンガを描く人と比べて約10%減った。イラストに付くブックマークも、約3割減っている。2022年11月には、イラストの投稿の約22%がAIによるものだった。
:::

:::guess
減り方は人によって違う。論文では、投稿の多い上位1%の人が約15%減らし、少ない側の半分の人は約7%増やした。描いて稼ぐ人ほど離れ、気軽に描く人は残ったとも読める。数字は2023年3月までのもので、いまの姿をそのまま表すわけではない。
:::

使う人にできることは、次のとおりだ。

- **見る人は、検索の設定でAI生成の作品を外す**。印を付けていない作品は残るので、気になるときは投稿者のほかの作品も見る。
- **描く人は、公開の範囲を選ぶ**。全体、ログインした人だけ、「マイピク」（互いに認めた人）だけ、非公開の4つがある。ログインした人だけにすると、外の検索やプログラムからは見えにくくなる。
- **完成した大きな画像は、全体には公開しない**。縮めた画像を見せ、元の大きさはFANBOXやBOOTHで渡す。

規約での禁止は、守らない相手を止める壁にはならない。見せる範囲を自分で決めることが、いちばん確かな守りになる。pixiv自身が投稿をAIの学習に使うかどうかは、上のお知らせには書かれていない。ほかのサービスの扱いは[AIの学習に使われるかの一覧](/ja/ai-training)で比べられる。

## UX分析

- **絵を見ることに集中できる**。文字は少なく、絵が大きく出る。次に見る絵のおすすめが、下へ続いていく。
- **人気順が有料だと、初めての人には分かりにくい**。検索の結果が新しい順に並ぶ理由は、画面を触ってみて初めて気づく。評判のよい絵に早く出会えないまま、離れてしまう人もいるだろう。
- **AIの作品を外せる**。見たくない人と見せたい人の両方に、場所を残している。
- **国によって、見られるものが違う**。同じ作品でも、住んでいる場所で表示されないことがある。

:::fact
アメリカとイギリスでは2024年4月から、特定の表現の作品を見ることも投稿することもできない。2025年の秋には、EUの国々、オーストラリア、カナダ、ニュージーランドにも広がった。国や地域の法律に合わせるためだと説明している（AUTOMATON、Niche Gamer）。
:::

海外に見る人が多い描き手は、作品が届かない国があることを前もって知っておくとよい。

## 仕事で使っていたAIからの、漏えいのおそれ

:::fact
ピクシブは2026年11月16日、社内で使っていたNotion AIの会話の記録が漏れたおそれがあると発表した。Notionが処理を任せていたFireworks AIへの不正なアクセスが原因だ。取引先の人の連絡先や、問い合わせの内容が含まれる可能性がある。pixivの利用者のメールアドレス、パスワード、カードの情報は対象に入っていない（ピクシブの発表）。対象は19件とされる（Smartscope）。
:::

絵を見たり投稿したりしているだけなら、急いですることはない。ピクシブやNotionを名乗るメールが届いたら、リンクは開かずに、公式のサイトを自分で開いて確かめる。同じ原因の漏えいは、[ほかのサービスの漏えいの一覧](/ja/incidents)にもまとめてある。

## 技術構成

::techstack

pixivの裏側は、画像を安く速く配ることを中心に作られている。

:::fact
ピクシブの登壇資料（2024年7月）によれば、土台は東京都内などのデータセンターに置いた自社の機械で、新しいサービスではAWSとGoogle Cloudも使う。日本に向けた画像は、外の配信網（CDN）ではなく、自社の配信の仕組みから送る。100Gbpsの回線を何本も引き、SSDを大量に積んだ機械に画像をためている。画像は1枚の平均が60KBで、最大は15MBだ。
:::

外のCDNを使わないのには理由がある。よく見られる絵だけでなく、昔の絵も少しずつ見られるので、CDNにためた画像が使い回されにくい。

:::fact
画像の変換と配信の仕組み「ImageFlux」は、[さくらインターネット](/ja/articles/sakura-rental-server)と共同で作り、外の会社にも売っている。データベースのMySQLは、イラスト、小説、閲覧の履歴のように役割で分け、1つの表を何台にも割ることはしていない。分析に使うBigQueryには、約7.8PiBがたまっている（同じ資料）。ピクシブ百科事典は、PHP 8.5、Kubernetes、Next.js 15で動く（登壇資料、2026年1月）。
:::

:::guess
20年近く動いてきたPHPの仕組みを捨てず、版を新しくしながら使い続けている。画像の配信のように、使う量が多く、自分で持つほうが安いところだけに人を割いている点が、クラウドに全部を移す会社とは違うとみられる。
:::

## ビジネスモデル

収入の柱は、見る人の会費、広告、作り手の売上からの手数料の3つだ。

| 収入の元 | 誰が払うか | 分かっている数字 |
| --- | --- | --- |
| プレミアムの会費 | 見る人 | 人数は見つからなかった |
| 広告 | 会社 | 400社以上、毎月およそ4,000万人に届く |
| 手数料 | 買う人と支援する人の代金から | BOOTH 5.6%と45円、FANBOX 10%か12.9% |

:::fact
広告の「pixiv Ads」は、2026年6月の時点で400社以上に使われ、1か月に約4,000万人に届く（GameBusiness.jp、2026-11-24）。リクエストは、累計で39万件を超えた（19周年の発表）。
:::

当サイトが調べた範囲では、売上と利益の数字は見つからなかった。

:::guess
無料で見る人が多いほど広告の価値が上がり、描く人には売れる場所になる。その描く人の売上から、手数料が入る。人気順の検索を有料にしているのは、毎日のように探す人なら、払ってでも使うからだとみられる。
:::

:::guess
弱いのは、カード会社と各国の決まりに売り方を左右されることだ。成人向けの作品を扱うほど、使える支払いの方法は減っていく。2025年の手数料の値上げも、2026年のMastercardの停止も、表現の場を保つための費用が、作り手と支援する人に回ってきたものと読める。
:::

## まとめ

見るだけなら、無料で十分に楽しめる。ランキングと、好きな作り手のつながりからたどり、AIの作品が気になるなら検索で外す。毎日のように検索する人だけが、プレミアムを考えればよい。

売る人は、300円より安い品をBOOTHで1つずつ売らない。毎月の支援はFANBOX、1回の依頼はリクエストに分ける。収入の入り口を1つにしぼらないことが、決まりが急に変わったときの支えになる。
