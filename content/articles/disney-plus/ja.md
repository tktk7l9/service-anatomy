---
service: "Disney+"
title: "入る場所で、やめ方まで変わる — Disney+を解剖する"
description: "Disney+（ディズニープラス）の日本の料金は、2020年の770円から1,250円になった。公式サイト、ドコモ、Hulu、DMM TVのどこから入ると得か、年払いが向く人、離れて暮らす家族の追加メンバー、解約と一時停止の決まり、海外で話題になった広告の規約、テレビのアプリの作り、決算を、公開情報から分析する（2026年12月28日時点）。"
lead: "Disney+は、公式サイト、ドコモ、Hulu、DMM TV、ABEMAのどこからでも入れる。料金は少しずつ違い、離れて暮らす家族を足せるか、休めるか、やめた日から見られなくなるかも、入った場所で変わる。2年続けて春に値上げがあったいま、どこから入るかを先に決めておきたい。"
category: media
tags: [streaming, video, subscription, family, aws]
publishedAt: "2026-12-28"
updatedAt: "2026-12-28"
lastVerified: "2026-12-28"
expires:
  - date: "2027-03-31"
    claim: "2025年4月と2026年3月に続く値上げがないか、料金、セットの料金、追加メンバーの料金を確かめる。日本の利用規約の改訂日と、広告の条項も確かめる"
serviceUrl: "https://www.disneyplus.com/ja-jp"
vendor: "ウォルト・ディズニー・カンパニー"
origin: "US"
heroTheme: "disney-plus"
scores: { product: 4.0, ux: 3.5, tech: 4.0, business: 4.0 }
techStack:
  - layer: "テレビやゲーム機の画面"
    name: "Rust + WebAssembly"
    confidence: confirmed
    evidence: "2022年の記事が、アプリの画面をRustで書いてWebAssemblyに変え、機器の起動時に配ると説明。いまの構成は公表を確認できていない"
    evidenceUrl: "https://www.publickey1.jp/blog/22/disneywebassembly2019.html"
  - layer: "動画の再生"
    name: "C++"
    confidence: confirmed
    evidence: "同じ記事が、動画の再生の部品（DSS-NVE）をC++で書いたと説明"
    evidenceUrl: "https://www.publickey1.jp/blog/22/disneywebassembly2019.html"
  - layer: "出来事の記録と処理"
    name: "Amazon Kinesis + Apache Flink"
    confidence: confirmed
    evidence: "AWSのページが、1時間に数十億件を受け取り、おすすめと運用の監視に使うと説明"
    evidenceUrl: "https://aws.amazon.com/kinesis/data-streams/customers/"
  - layer: "クラウド"
    name: "AWS"
    confidence: confirmed
    evidence: "上の2つの資料が、アプリの配信と記録の処理にAWSを使うと説明"
    evidenceUrl: "https://www.publickey1.jp/blog/22/disneywebassembly2019.html"
sources:
  - label: "charagoo: ディズニープラスの料金と入り方（2026-12-18）"
    url: "https://charagoo.jp/disneyplus-price/"
    accessedAt: "2026-12-28"
  - label: "uzurea.net: Huluとのセットの値上げと、料金の推移（2026-04-27）"
    url: "https://uzurea.net/hulu-disneyplus-setplan-price-increase-202605/"
    accessedAt: "2026-12-28"
  - label: "ipodtouching: 2026年3月の値上げの日程"
    url: "https://movie.ipodtouching.info/disney-plus-neage-20260325/"
    accessedAt: "2026-12-28"
  - label: "オリコン顧客満足度: セットプランと別々の契約の差"
    url: "https://life.oricon.co.jp/rank-svod/special/knowledge/disneyplus-fee/"
    accessedAt: "2026-12-28"
  - label: "アニメ！アニメ！: アカウントの共有と追加メンバー（2026-12-14）"
    url: "https://animeanime.jp/article/2026/12/14/105621.html"
    accessedAt: "2026-12-28"
  - label: "Disney+ヘルプセンター: 解約と一時停止"
    url: "https://help.disneyplus.com/ja/article/disneyplus-cancel"
    accessedAt: "2026-12-28"
  - label: "Disney+: 日本の利用規約"
    url: "https://www.disneyplus.com/ja-jp/welcome/subscriber-agreement"
    accessedAt: "2026-12-28"
  - label: "Impress Watch: 日本での開始（2020年5月）"
    url: "https://www.watch.impress.co.jp/docs/news/1255387.html"
    accessedAt: "2026-12-28"
  - label: "GENIC PRESS: 2025年の動画配信市場とシェア（GEM Partners）"
    url: "https://genicpress.com/2010521/amp/"
    accessedAt: "2026-12-28"
  - label: "Disney+: 日本でのESPNの配信"
    url: "https://www.disneyplus.com/ja-jp/explore/articles/espn-on-disney-plus"
    accessedAt: "2026-12-28"
  - label: "Wikipedia: 日本のHuluの運営会社"
    url: "https://en.wikipedia.org/wiki/Hulu_Japan"
    accessedAt: "2026-12-28"
  - label: "GeekSpin: 広告なしのプランの規約の変更（2026-09-20）"
    url: "https://geekspin.co/disney-to-put-ads-on-its-ad-free-plans/"
    accessedAt: "2026-12-28"
  - label: "BroadcastPro ME: 規約の変更と米国のヘルプの説明（2026-09-21）"
    url: "https://www.broadcastprome.com/news/disney-terms-change-allows-promotional-content-and-ads-on-all-tiers/"
    accessedAt: "2026-12-28"
  - label: "Dpost: 縦の動画「Verts」（2026-03-13）"
    url: "https://dpost.jp/2026/03/13/wp-133617/"
    accessedAt: "2026-12-28"
  - label: "GV Wire: TikTokの動画をDisney+に（2026-12-14）"
    url: "https://gvwire.com/2026/12/14/disney-tiktok-to-bring-short-form-creator-videos-to-disney-streaming-service/"
    accessedAt: "2026-12-28"
  - label: "Publickey: Disney+のアプリとWebAssembly（2022年）"
    url: "https://www.publickey1.jp/blog/22/disneywebassembly2019.html"
    accessedAt: "2026-12-28"
  - label: "AWS: Kinesis Data Streamsの利用企業（Disney+）"
    url: "https://aws.amazon.com/kinesis/data-streams/customers/"
    accessedAt: "2026-12-28"
  - label: "Broadband TV News: 2026年度の決算と各国の自社作品（2026-11-18）"
    url: "https://www.broadbandtvnews.com/2026/11/18/disney-to-triple-international-originals-as-streaming-profits-double/"
    accessedAt: "2026-12-28"
  - label: "Business Model Analyst: 会員の数と利益の発表の終わり"
    url: "https://businessmodelanalyst.com/disney-streaming-profit-disclosure-ends/"
    accessedAt: "2026-12-28"
  - label: "ウォルト・ディズニー・ジャパン: THE SEVENとの契約（2026-04-21）"
    url: "https://www.disney.co.jp/corporate/news/2026/20260421"
    accessedAt: "2026-12-28"
  - label: "charagoo: Huluの料金と、2026年10月の値上げ（2026-12-11）"
    url: "https://charagoo.jp/hulu-price/"
    accessedAt: "2026-12-28"
cancellation:
  plan: "公式サイトで契約した人"
  ends: period-end
  refund: none
  note: "月払いなら一時停止もできる。ドコモから入った人は解約するとすぐ見られなくなり、その月の料金は全額かかる。DMM TVとのセットは、申し込みから20日間は解約できない。"
  sourceUrls:
    - "https://help.disneyplus.com/ja/article/disneyplus-cancel"
    - "https://www.disneyplus.com/ja-jp/welcome/subscriber-agreement"
    - "https://charagoo.jp/disneyplus-price/"
pricing:
  currency: JPY
  free: false
  plans:
    - { name: "スタンダード", monthly: 1250, yearly: 12500 }
    - { name: "プレミアム", monthly: 1670, yearly: 16700 }
  note: "公式サイトの料金。離れて暮らす人の追加メンバーは月540円で1人まで。Hulu、DMM TV、ABEMAとのセットもある。"
  sourceUrls:
    - "https://charagoo.jp/disneyplus-price/"
---
子どもが同じアニメ映画をくり返し見る家では、Disney+の月1,250円は安く感じられる。大人が話題のドラマを1本見るために入り、そのまま忘れている家では高くつく。日本の料金は2025年、2026年と2年続けて春に上がった。この記事では、どこから入ると安いのか、離れて暮らす家族はどう扱われるのか、やめるときに何が残るのかを先に確かめ、そのあとで、作りとお金の流れを見る。

## サービス解説

Disney+（ディズニープラス）は、ウォルト・ディズニー・カンパニーの定額制の動画配信だ。ディズニー、ピクサー、マーベル、スター・ウォーズ、ナショナル ジオグラフィックに加えて、大人向けのドラマや映画、韓国のドラマ、日本のアニメも並ぶ。

:::fact
日本では2020年6月11日に、NTTドコモとの協業で始まった。前の年からあった「ディズニーデラックス」の会員は、追加の料金なしで移れた（Impress Watch）。GEM Partnersの推計では、2025年の日本の定額制動画配信の市場は6,017億円で、Disney+の割合は8.4%。Netflix、U-NEXT、Prime Videoに次ぐ4位だ。
:::

スポーツも増えた。いまの料金のままで、米国のスポーツ専門チャンネルESPNの番組の一部を見られる。ただし英語だけで、日本語の字幕は、時期を決めずに「今後」とされている。

:::pull
10か月以上見るなら年払い。見ない月があるなら、月払いで止めながら使う。
:::

::scorecard

## 日本の料金は、6年で1.6倍になった

| 変わった日 | スタンダード | プレミアム |
| --- | --- | --- |
| 2020年6月（開始） | 770円 | なし |
| 2021年10月 | 990円 | なし |
| 2023年11月 | 990円 | 1,320円 |
| 2025年4月 | 1,140円 | 1,520円 |
| 2026年3月 | 1,250円 | 1,670円 |

:::fact
2026年は、新しく入る人が3月25日から、前からの会員は5月1日以降の請求から、いまの料金になった。年払いはスタンダードが12,500円、プレミアムが16,700円（いずれも税込）。無料で試せる期間はない。日本のプランは、どちらも広告なしと案内されている。
:::

2つのプランの差は月420円。違うのは、画質（1080pか4K）、音、同時に見られる数（2台か4台）の3つだ。見られる作品は変わらない。スマートフォンやタブレットで見ることが多いなら、スタンダードで足りる。家族が別々の部屋で3台以上を同時に使うなら、プレミアムを選ぶ。

年払いは、月払いの10か月分と同じ額だ。途中でやめても残りの月の分は戻らないので、**10か月以上見ると分かっているときだけ**選ぶ。

### どこから入ると安いか

| 入り方 | スタンダード | プレミアム |
| --- | --- | --- |
| 公式サイト、ドコモ、J:COM | 1,250円 | 1,670円 |
| DMM TVとのセット | 1,490円 | 1,790円 |
| Huluとのセット | 1,890円 | 2,150円 |

:::fact
別々に契約した合計と比べると、スタンダードの場合、DMM TVとのセットは310円安い（オリコン）。Huluとのセットは680円安い。Huluだけの料金が2026年10月に1,320円へ上がり、セットは据え置かれたためだ（charagoo、2026-12-11）。ABEMAとのセットもあり、月1,640円からだ。ドコモは、対象の料金プランの人に割引やポイントの還元がある。App StoreやGoogle Playからの新しい申し込みは、できなくなった（charagoo、2026-12-18）。
:::

訂正（2026年12月28日）。公開したときは、Huluとのセットは386円安いと書いていた。Huluの値上げの前の料金で計算した数字だった。

DMM TVとのセットは、公式サイトの料金に240円足すだけで、もう1つのサービスが付く計算だ。アニメをよく見る家なら、これがいちばん得になりやすい。

ただし、セットやドコモの経由で入ると、年払い、次に書く「追加メンバー」、「一時停止」は使えない。DMM TVとのセットは、申し込んでから20日間は解約できない。安さだけで決めず、下の2つを読んでから選びたい。

なお、[日本のHulu](/ja/articles/hulu-japan)は日本テレビの子会社が運営していて、米国のHuluとは別の会社だ。米国では2026年12月から、Disney+とHuluを1つのアプリにまとめた形で使えるようになったが、日本のHuluの契約とは関係がない。

## 家族で使う、離れて暮らす人を足す

:::fact
追加の料金なしで一緒に使えるのは、同じ「ご利用世帯」の人だけだ。世帯は、自宅のインターネットの接続などから判断される。実家の親や、一人暮らしの子どもは、家族でも世帯の外になる。

離れて暮らす人は「追加メンバー」として足せる。月540円で、1つの契約につき1人まで。18歳以上で、同じ国に住んでいることが条件だ。見られるのは1台、プロフィールは1つになる。公式サイトで契約した人だけが使える（アニメ！アニメ！、2026-12-14）。
:::

- **旅行や帰省のとき**は、「外出中として視聴する」を選び、メールに届く番号を入れれば見られる。
- **プロフィール**は7つまで。子どもには「ジュニアモード」を選び、大人のプロフィールには4桁の番号を付けておく。
- **ダウンロード**は10台まで。30日を超えてインターネットにつながないと、見られなくなる。飛行機の前には、一度つないで確かめる。
- **追加メンバーをやめるとき**は、相手を消すだけでは料金が止まらない。追加メンバーの契約そのものを解約する。

## やめるとき、休むとき

:::fact
公式サイトで契約した人は、解約の手続きをしても、払った期間の終わりまで見られる。規約では、使いかけの期間の返金はしないとしている。月払いなら「一時停止」もでき、止めているあいだは料金がかからない。止めると、追加メンバーも見られなくなる。

ドコモから入った人は、解約するとすぐに見られなくなり、その月の料金は全額かかる（charagoo）。
:::

公式サイトの契約なら、見たい作品を見終えた日に解約の手続きをしておけばよい。ドコモなら、月の終わりの直前にする。同じサービスでも、入り口で正しい日が変わる。

## 広告なしのプランにも、広告が入るのか

2026年9月、海外で利用規約の書き換えが話題になった。

:::fact
英国などの会員に届いたメールには、どのプランでも、作品の前後に宣伝、協賛、広告が入ることがあると書かれていた。子ども向けのジュニアモードは除かれる。米国のヘルプは、プレミアムの作品は原則として途中に広告が入らないと説明している（GeekSpin、BroadcastPro ME）。
:::

日本向けの利用規約は、この記事のために確かめた版では改訂日が2023年9月23日のままで、広告を入れるという条項は見当たらなかった。日本でも入ると決まったわけではない。規約が変わるときは、メールで知らせが来る。

## UX分析

- **作品の数より、世界で選ばせる**。最初の画面には、ディズニー、ピクサー、マーベルといったブランドの入り口が並ぶ。題名を知らない子どもでも、絵で選べる。
- **大人向けの作品は、題名で探すほうが早い**。会社の名前から「子ども向け」と思われやすいが、大人向けのドラマや映画も多い。棚を送って探すより、題名や俳優の名前で検索する。
- **短い縦の動画で探す画面が、米国で始まった**。2026年3月に始まった「Verts」は、作品の場面を縦に送りながら見られる。12月14日には、TikTokの利用者が作った動画も流すと発表した。日本で使えるかは、確認できなかった。

:::guess
見たいものが決まっている人には、いまの画面で困ることは少ない。縦の動画は、「何か見たいが決まらない」人をアプリの中にとどめる工夫とみられる。子どもの端末では、プロフィールをジュニアモードにしておくと、出てくる動画の範囲も絞りやすい。
:::

## 技術構成

::techstack

:::fact
テレビやゲーム機で動くアプリは、「ADK」という共通の土台の上に作られている。画面の部分はRustという言語で書き、WebAssemblyという小さな形式に変えて、機器の電源を入れたときにAWSから受け取る。動画の再生はC++で書いた部品が受け持つ（Publickey、2022年）。
:::

テレビは、何年も買い替えない。機器ごとにアプリを作り直し、それぞれの店の審査を待っていては、直すのに時間がかかる。中身を後から配る形なら、古いテレビにも同じ画面を届けられる。

:::fact
見た記録などの出来事は、1時間に数十億件が集まる。AWSのKinesisで受け取り、Apache Flinkで処理して、おすすめの作品や運用の監視に使っている（AWS）。
:::

## ビジネスモデル

:::fact
2026年度（2025年10月から2026年9月ごろ）の動画配信の営業利益は、Disney+とHuluを合わせて25億7,000万ドルで、前の年のほぼ2倍。利益率は11.5%だった。7〜9月期の売上は60億5,000万ドルで、うち広告は9億3,100万ドルになる（Broadband TV News、2026-11-18）。

会員の数は、2025年度の終わりの合わせて1億9,600万件を最後に、発表をやめた。動画配信だけの利益も、次の決算からは分けて出さない。
:::

会員を増やすために安く売る時期は終わり、いまいる会員から利益を出す段階に入っている。日本で2年続けて値上げがあったのも、この流れの中にある。

:::guess
日本の市場6,017億円の8.4%は、およそ505億円になる。この規模で料金を上げ続けるには、日本でしか見られない作品が要る。ディズニーは2026年4月、TBS系の制作会社THE SEVENと、日本の実写ドラマを一緒に作る複数年の契約を結んだ。各国の自社作品を3年で約3倍にするとも話しており、値上げの理由づけは、昔の名作から新しいドラマへ移っていくとみられる。
:::

## まとめ

- **小さな子どもがいて、1年を通して見る**: 公式サイトの年払い。スタンダードで足りることが多い。
- **アニメもよく見る**: DMM TVとのセット。
- **見たい作品があるときだけ**: 公式サイトの月払い。見終えたら、解約か一時停止をする。
- **離れて暮らす家族に見せたい**: 公式サイトで契約し、追加メンバーを足す。
- **いろいろなジャンルを1つで見たい**: [NetflixとU-NEXTの比較](/ja/compare/netflix-vs-unext)を先に読む。

春の値上げが2年続いたので、2027年の春の前にも、一度料金の案内を見ておきたい。
