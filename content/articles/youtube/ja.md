---
service: "YouTube"
title: "ショートの収益化は2027年2月から倍の条件に — 日本の8,000万人が見るYouTubeの、料金と稼ぎ方を解剖する"
description: "YouTubeは、日本で月に8,000万人が使う動画サービスだ。2025年の売上は600億ドルを超え、直近の4年でクリエイターなどに1,000億ドル以上を支払った。広告を消すのにいくらかかるか（iPhoneのアプリから申し込むと年4,800円高い）、2027年2月に倍になる収益化の条件、AIで量産した動画の扱い、自社で作った動画変換用のチップ、オーストラリアの16歳未満の制限と米国の裁判、投稿した動画がAIの学習に使われるかまで、公開情報から分析する（2026年12月23日時点）。"
lead: "日本の18〜29歳は、地上波テレビの全部の局を合わせたより長く、YouTubeを見ている。見る側には無料で、作る側には広告の売上の55%を渡す。その約束が、20年かけて、世界中の映像が集まる場所を作った。2027年2月、約束の細かい字が書き換わる。新しく収益を得るための条件が、これまでの2倍になる。"
category: media
tags: [video, streaming, creator-economy, advertising, subscription, google]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-31"
    claim: "パートナープログラムの新しい条件（2027年2月1日から）とソフトバンクの割引の縮小を予定として書いている。始まったら現在形に直す"
serviceUrl: "https://www.youtube.com/"
vendor: "Google LLC"
origin: "US"
heroTheme: "youtube"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.5 }
techStack:
  - layer: "動画の変換"
    name: "VCU (custom chip)"
    confidence: confirmed
    evidence: "公式ブログ（2021-04-21）が、動画の変換専用のチップVCUを自社で作り、以前の仕組みより計算の効率を最大20〜33倍に高めたと説明"
    evidenceUrl: "https://blog.youtube/inside-youtube/new-era-video-infrastructure/"
  - layer: "動画の形式"
    name: "H.264 / VP9 / AV1"
    confidence: confirmed
    evidence: "同じ記事が、H.264よりデータの小さいVP9を使い、次の世代のチップでAV1に対応すると書く"
    evidenceUrl: "https://blog.youtube/inside-youtube/new-era-video-infrastructure/"
  - layer: "データベース（2010年代）"
    name: "MySQL + Vitess"
    confidence: confirmed
    evidence: "Computerworld（2012-12-14）が、Goで書かれたVitessの部品をYouTubeがMySQLの前段で使っていると伝えた。現在の構成は公表資料では確かめられなかった"
    evidenceUrl: "https://www.computerworld.com/article/2493815/youtube-scales-mysql-with-go-code.html"
  - layer: "開発言語"
    name: "Python / C++ / Java / Go / JavaScript"
    confidence: likely
    evidence: "Wikipediaの基本情報の欄が、Python、C、C++、Java、Go、JavaScriptを挙げている"
    evidenceUrl: "https://en.wikipedia.org/wiki/YouTube"
sources:
  - label: "Wikipedia: YouTube（沿革・業績・開発言語）"
    url: "https://en.wikipedia.org/wiki/YouTube"
    accessedAt: "2026-12-23"
  - label: "PPC Land: YouTubeの2026年第3四半期の広告収入（2026-10-28発表分）"
    url: "https://ppc.land/youtube-ad-revenue-gains-9-to-11-2bn-its-slowest-growth-of-2026/"
    accessedAt: "2026-12-23"
  - label: "YouTube公式ブログ: CEOの書簡、2026年の計画（2026-01-21）"
    url: "https://blog.youtube/inside-youtube/the-future-of-youtube-2026/"
    accessedAt: "2026-12-23"
  - label: "AdverTimes: Brandcast 2026、日本の月間利用者8,000万人超（2026-11-04）"
    url: "https://www.advertimes.com/?p=563063"
    accessedAt: "2026-12-23"
  - label: "pricey: YouTube Premiumの日本の料金とLiteとの違い（2026-10-07時点）"
    url: "https://www.pricey.jp/web/articles/4636"
    accessedAt: "2026-12-23"
  - label: "ギズモード・ジャパン: 米国でYouTube Premiumが値上げ（2026-04-14）"
    url: "https://www.gizmodo.jp/2026/04/youtube-premium-price-hike-usa-2026.html"
    accessedAt: "2026-12-23"
  - label: "ソフトバンク: YouTube Premiumの割引の変更（2026-11-11）"
    url: "https://www.softbank.jp/mobile/info/personal/news/price_plan/20261111a/"
    accessedAt: "2026-12-23"
  - label: "YouTube公式ブログ: 動画の変換のための専用チップ（2021-04-21）"
    url: "https://blog.youtube/inside-youtube/new-era-video-infrastructure/"
    accessedAt: "2026-12-23"
  - label: "Vitess公式ドキュメント: 沿革"
    url: "https://vitess.io/docs/overview/history/"
    accessedAt: "2026-12-23"
  - label: "Computerworld: YouTubeがGoで書いたVitessでMySQLを拡張（2012-12-14）"
    url: "https://www.computerworld.com/article/2493815/youtube-scales-mysql-with-go-code.html"
    accessedAt: "2026-12-23"
  - label: "窓の杜: YouTubeの障害、原因はおすすめの仕組み（2026-02-18）"
    url: "https://forest.watch.impress.co.jp/docs/news/2086752.html"
    accessedAt: "2026-12-23"
  - label: "YouTube公式ブログ: 2027年のパートナープログラムの変更（2026-08-11）"
    url: "https://blog.youtube/intl/ja-jp/news-and-events/youtube-partner-program-updates-2027-new-opportunities-earn/"
    accessedAt: "2026-12-23"
  - label: "XenoSpectrum: 収益化の条件が2027年2月から2倍に"
    url: "https://xenospectrum.com/youtube-ypp-2027-monetization-thresholds/"
    accessedAt: "2026-12-23"
  - label: "Engadget: AIで量産した動画の収益化の方針（2026-08-05）"
    url: "https://engadget.com/2226445/youtube-explains-ai-slop-policy-why-some-creators-wont-get-paid/"
    accessedAt: "2026-12-23"
  - label: "Tubefilter: 全部がAIの曲を定額の分配から外す（2026-12-07）"
    url: "https://www.tubefilter.com/2026/12/07/youtube-demonetizing-ai-music/"
    accessedAt: "2026-12-23"
  - label: "CNBC（NBC Bay Area掲載）: GoogleがYouTubeの動画でAIを学習（2025-06-19）"
    url: "https://www.nbcbayarea.com/news/business/money-report/google-is-using-youtube-videos-to-train-its-ai-video-generator/3896620/"
    accessedAt: "2026-12-23"
  - label: "YouTube公式ヘルプ: コンテンツと第三者による学習"
    url: "https://support.google.com/youtube/answer/15509945"
    accessedAt: "2026-12-23"
  - label: "YouTube公式ヘルプ: オーストラリアの16歳未満の利用の制限"
    url: "https://support.google.com/youtube/answer/16758081"
    accessedAt: "2026-12-23"
  - label: "Insurance Journal: 若者の依存をめぐる裁判、再審理を認めず（2026-06-11）"
    url: "https://amp.insurancejournal.com/news/national/2026/06/11/873311.htm"
    accessedAt: "2026-12-23"
  - label: "総務省: 令和7年度 情報通信メディアの利用時間と情報行動に関する調査報告書（2026-06-26公表、PDF）"
    url: "https://www.soumu.go.jp/main_content/001079136.pdf"
    accessedAt: "2026-12-23"
  - label: "YouTubeヘルプ: Premiumの解約（英語）"
    url: "https://support.google.com/youtube/answer/6308278?hl=en"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "動画を投稿する人"
      use: always
  note: "Googleは、YouTubeの動画の一部を自社のAIの学習に使っていると認めていて、投稿した人がそれを断る方法はないと報じられている。ほかの会社による学習は、設定で許可しないかぎり認めず、初めはオフになっている。"
  sourceUrls:
    - "https://www.nbcbayarea.com/news/business/money-report/google-is-using-youtube-videos-to-train-its-ai-video-generator/3896620/"
    - "https://support.google.com/youtube/answer/15509945"
upcoming:
  - date: "2027-02-01"
    kind: "terms"
    title: "収益化の条件が2倍になる"
    summary: "広告の収入を受け取るのに要る再生が、長い動画は1年で4,000時間から8,000時間に、ショートは90日で1,000万回から2,000万回に上がる。すでに入っている人は、そのまま続けられる。"
    advice: "今の条件を満たしているなら、1月のうちに申し込む。"
    sourceUrls:
      - "https://blog.youtube/intl/ja-jp/news-and-events/youtube-partner-program-updates-2027-new-opportunities-earn/"
  - date: "2027-02-01"
    kind: "price"
    title: "ソフトバンクのPremiumの割引が小さくなる"
    summary: "ソフトバンクの携帯電話の利用者が受けられるYouTube Premiumの割引が、最大25%から10%になる。"
    sourceUrls:
      - "https://www.softbank.jp/mobile/info/personal/news/price_plan/20261111a/"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Premium Lite", monthly: 780 }
    - { name: "Premium（1人）", monthly: 1280, yearly: 12800, inApp: { monthly: 1680 } }
    - { name: "ファミリー", monthly: 2280, people: 6 }
  note: "学生はPremiumが月780円。Premium Liteでは、ショートなどに広告が残る。"
  sourceUrls:
    - "https://www.pricey.jp/web/articles/4636"
cancellation:
  plan: "YouTube Premium"
  ends: period-end
  refund: unstated
  note: "請求期間の終わりまで特典が続く。やめる代わりに、一時停止もできる。iPhoneのアプリから入った人は、Appleのアカウントの画面でやめる。"
  sourceUrls:
    - "https://support.google.com/youtube/answer/6308278?hl=en"
---

YouTubeは、誰でも動画を投稿でき、誰でも無料で見られるサービスだ。日本では月に8,000万人が使う。18歳以上でインターネットを使う人の95%にあたり、もはや使っていない人を探すほうが難しい。

ただし、年代による差はまだある。総務省が2025年12月に13〜79歳の1,800人に聞いた調査では、使う人は全体で81.5%だった。10代から40代までは9割を超え、60代は72.6%、70代は48.5%と、およそ半分にとどまる。

この記事では、広告を消すのにいくらかかるのか、投稿する人はどういう条件でお金を受け取れるのか、そして2027年2月に何が変わるのかを、公開されている情報から読み解く。

## サービス解説

投稿、視聴、コメント、生配信、短い動画の「ショート」、音楽、映画、子ども向けのアプリまで、動画に関わることのほとんどがそろっている。投稿した動画に付いた広告の売上は、条件を満たした人と分け合う。この「見られたら、作った人にお金が入る」仕組みが、投稿を増やし続けてきた。

:::fact
Wikipediaによれば、YouTubeは2005年2月、PayPalの元社員だったChad Hurley氏、Steve Chen氏、Jawed Karim氏が作り、2006年11月にGoogleが16億5,000万ドルで買収した。2025年の広告収入は404億ドルで、定額サービスなどを含めた売上は600億ドルを超える。

2026年1月のCEOの書簡によれば、ショートは1日に平均2,000億回再生され、直近の4年間に、クリエイター、アーティスト、メディア企業へ1,000億ドル以上を支払った。
:::

:::fact
日本の数字は、Googleが2026年10月29日の広告主向けの催し「Brandcast 2026」で示した。18〜29歳がYouTubeを見る時間は、地上波テレビの全局を合わせた時間を上回る。テレビの画面で見るインターネットの動画の中でも、視聴時間は3年続けて1位だという（AdverTimes）。
:::

:::pull
テレビに勝ったのは、テレビに似た番組ではない。投稿した人に売上の半分以上を渡すという、約束のほうだ。
:::

::scorecard

## UX分析

- **探さなくても、次が出てくる**。トップページも、動画の横の一覧も、その人の見た履歴から選ばれる。登録したチャンネルを開かなくても、見るものが途切れない。便利さと、やめどきの分かりにくさは、同じ仕組みの表と裏だ。
- **言葉の壁が低くなった**。別の言語の音声をAIで付ける「自動吹き替え」を10分以上見た人は、2025年12月に1日平均600万人を超えた。日本語しか話せなくても海外の解説を見られるし、日本の投稿者が海外の人に見つけてもらえる。
- **動画に質問できる**。再生中の動画の内容をAIに尋ねる機能「Ask」は、2026年6月に1億4,000万人以上が使った。半年前の12月は2,000万人あまりだった。長い動画から必要なところだけを知りたい人には助かるが、最後まで見る人は減るかもしれない。
- **テレビの前に戻ってきた**。もともとはパソコンのサービスだったが、米国ではテレビの視聴時間の15.8%をYouTubeが占めた（ニールセン、2026年8月）。ショートも、テレビの画面で月に20億時間見られている。
- **広告は、避けにくい**。無料で見るなら、広告は動画の前にも途中にも入る。減らす方法は、次に見る有料プランだけだ。

:::fact
おすすめの仕組みは、止まると入口ごと止まる。2026年2月18日の午前10時ごろ、トップページに動画が並ばなくなった。検索や登録チャンネルからは再生できた。原因はおすすめの仕組みの不具合で、午後1時すぎまでに全体が元に戻った（窓の杜）。
:::

## 広告を消すのに、いくらかかるか

日本の料金は次のとおりだ（税込、月額。2026年10月7日時点）。

| プラン | 月額 | 広告 |
| --- | --- | --- |
| Premium（Webから申し込み） | 1,280円（年払い12,800円） | すべて消える |
| Premium（iPhoneのアプリから） | 1,680円 | すべて消える |
| Premium Lite | 780円 | ショートなどには残る |
| ファミリー（6人まで） | 2,280円 | すべて消える |
| 学割 | 780円 | すべて消える |

:::fact
同じ内容でも、iPhoneのアプリから申し込むと毎月400円高い。年に4,800円の差になる（当サイトの計算）。Liteには、2026年2月に、別のアプリを開いたまま聞ける機能と、保存して見る機能が加わった。ただし、音楽とショートは対象外だ。
:::

:::fact
米国では2026年に値上げがあり、個人プランは月13.99ドルから15.99ドルになった。日本では、2023年8月に1,180円から1,280円へ上がったあと、変わっていない。前回は、米国の値上げのあとに日本も続いた。ソフトバンクは、携帯電話の利用者向けの割引を、2027年2月1日から最大25%引きから10%引きへ縮める。
:::

:::guess
毎日の通勤で音楽を聞くなら、音楽のアプリまで付くPremiumが、動画だけならLiteが合う。家族でPremiumを2人以上が使うなら、ファミリープランのほうが安い。値上げは日本にも来るとみておき、続けると決めている人は、年払いで1年分の値段を先に決めておくのも手だ。
:::

## 技術構成

::techstack

毎分500時間を超える動画が届く。それを、古いスマートフォンでも、大きなテレビでも、細い回線でも見られるように、大きさと形式の違う何通りもの動画に作り変える。YouTubeの技術の中心は、この「変換」にある。

:::fact
動画を小さくする技術は、新しいほど計算に手間がかかる。公式ブログによれば、VP9という形式は、H.264よりきれいに小さくできるが、変換に約5倍の計算がいる。YouTubeは2015年から、変換だけを受け持つ専用のチップ「VCU」を自社で作り、それまでの仕組みと比べて、計算の効率を最大で20〜33倍に高めた。次の世代のチップは、さらに小さくできるAV1に対応するとしている。
:::

:::guess
専用のチップを作っても元が取れるのは、同じ作業を桁違いの量で繰り返す会社だけだ。動画が小さくなれば、送る費用も、見る人の通信量も減る。ほかの動画サービスが追いつきにくい理由は、集まっている投稿者の数だけでなく、この1本あたりの費用の差にもあるとみられる。
:::

もう一つ、外の世界に残したものがある。

:::fact
2010年、YouTubeのチームは、増え続ける負荷でMySQLというデータベースが限界に近づいたとき、データを何台にも分けて持たせ、プログラムからは1つに見せる仕組みを作った。これが「Vitess」だ。のちに公開され、作った人たちが[PlanetScale](/ja/articles/planetscale)を始めている。YouTubeがいまも使っているかどうかは、確認した資料には書かれていない。
:::

## ビジネスモデル

売上は2つの柱でできている。広告と、毎月の定額だ。

:::fact
2026年7〜9月の広告収入は112億ドルで、前の年の同じ時期より9%増えた。伸び率は、1〜3月の11%、4〜6月の13%より低く、この年でいちばん小さい。いっぽう、音楽とPremiumの会員は、お試しを含めて世界で1億5,000万人を超えた（PPC Land）。
:::

動画に付く広告の売上は、作った人が55%、YouTubeが45%を受け取る。ショートの場合は、作った人の取り分は45%だ。

:::guess
2025年の売上600億ドルから広告の404億ドルを引くと、約200億ドルが広告以外になる。すでに3分の1が、見る人から直接もらうお金だ。広告は景気に左右されるが、定額は毎月入る。日本で780円のLiteを広げているのは、1,280円は払わない人からも、広告より多くの収入を得るためと推測される。
:::

## 作る人の条件が、2027年2月に変わる

広告の売上を受け取るには、「YouTubeパートナープログラム」に入る。その条件が、2027年2月1日から厳しくなる。

| 広告収入を受け取る条件（新しく申し込む人） | 2027年1月まで | 2027年2月1日から |
| --- | --- | --- |
| 長い動画（直近365日） | 4,000時間の再生 | 8,000時間の再生 |
| ショート（直近90日） | 1,000万回の再生 | 2,000万回の再生 |

2つのうち、どちらかを満たせばよい。チャンネル登録者数などの条件は別にあり、確認した記事には、変わるという記載はなかった。

:::fact
すでに入っている人には、新しい条件は当てはまらない。ただし、ショートの収入には別の決まりができる。直近90日の再生が1,000万回に届かないあいだは、ショートの広告と定額の分配が止まり、届けば自動で再開する。長い動画の収入は、そのまま受け取れる。視聴者からの支援（スーパーチャットなど）とショッピングの条件は変わらない（YouTube公式ブログ、2026年8月11日）。
:::

:::guess
短い動画は、作るのも、AIで量産するのも簡単になった。再生の少ないチャンネルに薄く配るより、続けて見られている人に集めるほうが、質を保てると考えたとみられる。これから始める人は、ショートで見つけてもらい、長い動画で収入を作る、という組み立てが現実的になる。
:::

申し込みを考えていて、いまの条件に届きそうな人は、2027年1月のうちに申し込めるかを確かめておきたい。

## AIが作った動画を、どう扱うか

YouTubeは、AIで作る道具を配る側であり、AIで作られた動画の山を片づける側でもある。

:::fact
2025年12月には、YouTubeのAIの制作機能を、1日に100万以上のチャンネルが使った。いっぽうで、収益化の決まりは厳しくした。「繰り返しの多い内容」としていた対象を「本物でない内容」に改め、型どおりに量産した動画や、AIの人物がお金などの大事な話を助言する動画を、収益の対象から外す。どの道具で作ったかは問わないと、担当の副社長は説明している（Engadget、2026年8月5日）。

12月には、全部をAIが作った曲を、PremiumとYouTube Musicの分配から外しはじめた。歌手の声をまねたAIの歌を見つけ、本人が削除を求められる仕組みも広げている（Tubefilter）。
:::

:::guess
AIかどうかではなく、手間と工夫があるかで線を引く考え方だ。ただし、それを見分けるのは機械と、限られた数の人だ。まじめに作った動画が巻き込まれることも起きるとみられ、異議を申し立てる手順の使いやすさが問われる。
:::

## 子どもと若者

:::fact
オーストラリアでは、2025年12月10日から、16歳未満の人はYouTubeにログインできない。登録や高評価、投稿はできなくなり、チャンネルは16歳になるまで隠される。データは消えず、16歳になれば戻せる（YouTube公式ヘルプ）。

米国では2026年3月、若者がSNSに依存し心の健康を害したとする裁判で、カリフォルニア州の陪審が、MetaとGoogleに過失があったと認め、600万ドルの賠償を命じた。6月、裁判官は2社が求めた裁判のやり直しを退けた。Googleは控訴する考えを示している。
:::

:::guess
裁判官は、争われているのは投稿の中身ではなく、サービスの作りだと述べた。次々に再生する仕組みや、おすすめの出し方そのものが責任を問われるなら、影響は若者だけにとどまらない。便利さの中心にある部品だからだ。
:::

## AIの学習に使われるか

使われる。Googleは2025年6月、YouTubeの動画の一部を、自社のAIの学習に使っていると認めた（CNBC）。投稿した人が、Googleによる学習だけを断る方法はないと報じられている。ほかの会社の学習については、設定で許可しないかぎり認めない。初めはオフなので、何もしなくてよい。見る人の履歴の扱いは、ここでは調べていない。ほかのサービスは、[AIの学習に使われるかの一覧](/ja/ai-training)にまとめている。

## まとめ

見る人にとっては、申し込む場所を選ぶだけで年に4,800円変わる。Webから申し込み、ショートの広告が気にならず、音楽のアプリもいらなければ、Liteで足りる。作る人にとっては、2027年1月までが、いまの条件で申し込める最後の期間になる。すでに収益化している人は、ショートの90日間の再生数を確かめておくとよい。
