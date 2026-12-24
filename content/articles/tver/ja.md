---
service: "TVer"
title: "無料の番組には、期限が付いている — TVerを解剖する"
description: "TVerは、民放の番組を放送のあとで無料で見られるサービスだ。基本は1週間という期限、テレビのアプリでは生放送が見られない理由の手がかり、2026年12月からのログインのお願い、アンケートと広告用のデータの止め方を、公開情報から読み解く。"
lead: "2026年10月、TVerを使った端末とブラウザは5,306万と過去最高になった。登録も料金もいらない代わりに、見られる期間と機器は細かく決まっている。いつまで、何で見られるのか。代わりに何を渡しているのかを確かめる。"
category: media
tags: [streaming, video, advertising, aws, kubernetes]
publishedAt: "2026-12-23"
updatedAt: "2026-12-24"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-31"
    claim: "月間ユーザー数5,306万と再生数6.35億は2026年10月の数字。12月や1月の発表が出たら、1台あたりの再生の計算も含めて直す"
  - date: "2027-03-31"
    claim: "サーバーの置き場をKubernetes（EKS）へ移す計画は「2026年以降に順次」。本番の移行が終わったかを技術ブログで確かめる"
serviceUrl: "https://tver.jp/"
vendor: "TVer INC."
origin: "JP"
heroTheme: "tver"
scores: { product: 4.0, ux: 3.5, tech: 4.0, business: 3.0 }
techStack:
  - layer: "サーバー"
    name: "Amazon Web Services (ECS on Fargate)"
    confidence: confirmed
    evidence: "公式の技術ブログに、サービスの中心はAWSのロードバランサーとECS（Fargate）で動くとある。Kubernetes（EKS）への移行を進めている"
    evidenceUrl: "https://techblog.tver.co.jp/entry/nishio/tver-infra-architecture"
  - layer: "入口と、落ちないための仕組み"
    name: "Nginx / Lua / Redis"
    confidence: confirmed
    evidence: "同じ記事に、データベースにつながらないときは少し古い情報を返す構成として書かれている"
    evidenceUrl: "https://techblog.tver.co.jp/entry/nishio/tver-infra-architecture"
  - layer: "テレビ向けのアプリ"
    name: "Solid.js / TypeScript / Vite"
    confidence: confirmed
    evidence: "公式の技術ブログ（2026-12-06）に、作り直しの構成として挙げられている"
    evidenceUrl: "https://techblog.tver.co.jp/entry/2026/12/06/090000"
  - layer: "テレビ向けのアプリの配信"
    name: "Amazon S3 / CloudFront"
    confidence: confirmed
    evidence: "同じ記事に、S3とCloudFrontから配り、切り替える割合をCloudFront Functionsで決めたとある"
    evidenceUrl: "https://techblog.tver.co.jp/entry/2026/12/06/090000"
  - layer: "広告の配信"
    name: "Google Kubernetes Engine / Bigtable / Memorystore"
    confidence: confirmed
    evidence: "Google Cloudの事例に、内製した広告サーバーの構成として書かれている"
    evidenceUrl: "https://cloud.google.com/blog/ja/topics/customers/tver-has-in-house-developed-its-advertising-infra-using-google-cloud?hl=ja"
  - layer: "広告の記録の集計"
    name: "BigQuery"
    confidence: confirmed
    evidence: "同じ事例に、毎日億の単位の記録を分析しているとある"
    evidenceUrl: "https://cloud.google.com/blog/ja/topics/customers/tver-has-in-house-developed-its-advertising-infra-using-google-cloud?hl=ja"
  - layer: "速さの計測"
    name: "New Relic"
    confidence: confirmed
    evidence: "テレビ向けのアプリの記事に、画面の切り替えの速さをNew Relicで測ったとある"
    evidenceUrl: "https://techblog.tver.co.jp/entry/2026/12/06/090000"
sources:
  - label: "TVerの発表: 2026年10月の月間ユーザー数と再生数（2026-11-09）"
    url: "https://digitalpr.jp/r/147819"
    accessedAt: "2026-12-23"
  - label: "TVerの発表: アプリが1億ダウンロードを突破（2026-12-01）"
    url: "https://digitalpr.jp/r/149567"
    accessedAt: "2026-12-23"
  - label: "TVerファクトブックの一覧（2026年4月版）"
    url: "https://tver.co.jp/company/fact-book"
    accessedAt: "2026-12-24"
  - label: "東洋経済オンライン: TVerのトップが語る成長の裏側（2026-09-12）"
    url: "https://toyokeizai.net/articles/-/957351?display=b"
    accessedAt: "2026-12-23"
  - label: "マイナビニュース: 「見逃し配信から脱却」の宣言（2026-10-27）"
    url: "https://news.mynavi.jp/article/20261027-5204147/"
    accessedAt: "2026-12-23"
  - label: "AV Watch: 全デバイスのデザイン刷新（2026-10-27）"
    url: "https://av.watch.impress.co.jp/docs/news/2151400.html"
    accessedAt: "2026-12-23"
  - label: "TVerヘルプ: 新しいデザインについて"
    url: "https://help.tver.jp/hc/ja/articles/62664465938329"
    accessedAt: "2026-12-23"
  - label: "TVerヘルプ: テレビアプリのプロフィールの変更とログインのお願い（2026-12-22更新）"
    url: "https://help.tver.jp/hc/ja/articles/61583700523289"
    accessedAt: "2026-12-23"
  - label: "TVerヘルプ: リアルタイム配信はテレビアプリで見られるか（2026-06-18更新）"
    url: "https://help.tver.jp/hc/ja/articles/8506141673625"
    accessedAt: "2026-12-23"
  - label: "4ktv.jp: TVerの画質、通信量、配信の仕組み（公式ヘルプと総務省の資料にもとづく整理）"
    url: "https://4ktv.jp/streaming/choice-streaming/tver-complete-guide/"
    accessedAt: "2026-12-23"
  - label: "スーログ: TVerのアンケートの項目と、公式ヘルプの引用（2026年8月）"
    url: "https://blog.skeg.jp/archives/2026/08/tver-questionnaire-skip.html"
    accessedAt: "2026-12-23"
  - label: "TVerプライバシーセンター: どんなデータを取得するの？"
    url: "https://privacy.tver.jp/what-data/"
    accessedAt: "2026-12-23"
  - label: "オリコンニュース: TVerのお詫び。アプリの不具合とデータの不適切な取り扱い（2023-10-26）"
    url: "https://www.oricon.co.jp/news/2300381/full/"
    accessedAt: "2026-12-24"
  - label: "TVer Tech Blog: インフラの現在地（2025-12-11）"
    url: "https://techblog.tver.co.jp/entry/nishio/tver-infra-architecture"
    accessedAt: "2026-12-23"
  - label: "TVer Tech Blog: テレビ向けアプリの作り直し（2026-12-06）"
    url: "https://techblog.tver.co.jp/entry/2026/12/06/090000"
    accessedAt: "2026-12-23"
  - label: "Google Cloud: TVerが広告の基盤を内製した事例（2026-03-10）"
    url: "https://cloud.google.com/blog/ja/topics/customers/tver-has-in-house-developed-its-advertising-infra-using-google-cloud?hl=ja"
    accessedAt: "2026-12-23"
  - label: "Screens: 2025年度の「TVer広告」の売上（2026-05-13）"
    url: "https://www.screens-lab.jp/article/31151/intro"
    accessedAt: "2026-12-23"
  - label: "comtri: TVerが無料の理由と、電通「日本の広告費」の数字"
    url: "https://comtri.jp/tver-why-free-business-model/"
    accessedAt: "2026-12-23"
  - label: "RTB SQUARE: TVerの2026年3月期の決算"
    url: "https://rtbsquare.work/archives/60843"
    accessedAt: "2026-12-23"
  - label: "Wikipedia: TVer（沿革と株主）"
    url: "https://ja.wikipedia.org/wiki/TVer"
    accessedAt: "2026-12-23"
---

TVer（ティーバー）は、民放のテレビ番組を、放送のあとで無料で見られるサービスだ。会員登録もいらない。2026年10月には、使った端末とブラウザの数が5,306万と、過去最高になった。

無料で成り立つのは、広告が入るからだ。それと引き換えに、見られる期間も、見られる機器も、細かく決まっている。「昨日はあったのに、今日はない」「テレビでは生放送が見られない」と戸惑う理由は、ほとんどがここにある。この記事では、**いつまで、何で見られるのか**と、**代わりに何を渡しているのか**を、公開されている情報から読み解く。

## サービス解説

2015年10月26日に、東京の民放5局が始めた。当時の動画サイトには番組の違法な動画があふれ、局には1円も入らなかった。それなら自分たちで公式に流そう、というのが出発点だ（東洋経済オンライン）。

| できること | 条件 |
| --- | --- |
| 見逃し配信 | 基本は放送のあと1週間。番組によって違う |
| リアルタイム配信（放送と同時） | スマートフォン、タブレット、パソコン。テレビのアプリでは見られない |
| 追っかけ再生（放送中の番組を初めから） | 同上 |
| スポーツなどのライブ配信 | 機種によって、テレビのアプリでも見られる |
| ダウンロード | できない。録画も禁止 |
| 海外からの視聴 | できない |

:::fact
配信に参加する放送局は110以上、番組は常に約1,000本ある（TVerの発表とファクトブック、2026年）。アプリのダウンロードは、2026年12月1日の発表で1億を超えた。リアルタイム配信は、2021年10月に日本テレビ系が正式に始め、2022年4月に5つの系列がそろった。
:::

番組が消えるまでの1週間は、TVerの使い方を決めている。気になった番組は「お気に入り」に入れておくと、新しい回が出たときに分かる。2026年の秋からは、好きなタレントの出る番組をLINEで知らせる機能も加わった。続きものは、最終回の前に1話へ戻れるとは限らない。見始めるなら、早い回のほうがいい。

:::pull
無料の番組には、値札の代わりに期限が付いている。
:::

::scorecard

## UX分析

- **登録なしで見られる**。その代わり、初めてのときに、生まれた年と月、性別、郵便番号を聞くアンケートが出る。答えないと再生は始まらない。
- **検索より、棚**。局が違っても同じ画面に並ぶ。ホームには、見た履歴をもとにした「あなたへのおすすめ」が大きく出る。
- **倍速は使える。広告は飛ばせない**。再生の速さは変えられるが、番組の前と途中に入る広告は最後まで流れる。
- **テレビでは、できることが減る**。テレビのアプリでは、放送と同時の配信も、追っかけ再生も使えない。スマートフォンからテレビへ飛ばす「キャスト」でも、同時の配信は見られない。ケーブルやAirPlayで画面を映す方法は、推奨されていない。NHKの[NHK ONE](/ja/articles/nhk-one)は、テレビのアプリでも放送中の番組を流す（[2つの比較](/ja/compare/nhk-one-vs-tver)）。
- **データの量が大きい**。30分で、スマートフォンなら約450MB、テレビやパソコンの高画質なら約700MBが目安だ。外で毎日1時間のドラマを見ると、1か月で27GBほどになる。

:::fact
画面は、2026年の9月末から10月にかけて、すべての機器で作り直された。番組の絵を大きくし、TVerの色を抑え、文字の大きさを端末の設定に合わせた。テレビのアプリでは、1人あたりの再生が約10%増えたという（AV Watch、マイナビニュース）。元の画面に戻す方法はない。
:::

### テレビで見ている人は、ログインを

2026年12月15日から、テレビのアプリの起動の画面が順に変わっている。ログインしていない人には「ログインして利用」か「ゲストで利用」かを選ぶ画面が出る。

:::fact
ログインしないで使えるプロフィールは、「ゲスト」の1つだけになる。家族で分けていたプロフィールのうち、TVer IDとつながっていないものは、いちばん上の1つと「ゲスト」を残して消えると、公式のヘルプは説明している。
:::

家族でお気に入りや続きを分けたいなら、1人ずつTVer IDを作っておくと、この先の変更でも失わない。IDは無料だ。

## 技術構成

TVerの負荷は、番組の始まる時刻に合わせて一気に来る。それも、放送局の番組表どおりに。

:::fact
これまでで最大の流入では、1分もたたないうちに、見る人が約15倍になった。大きな番組の前には、サーバーをふだんの4〜10倍に手で増やしておく。年に数回ある（TVerの技術ブログ、2025年12月）。
:::

::techstack

技術ブログは、いまの仕組みを「1.0」、入口をNginxに替えたものを「1.5」、コンテナの置き場をKubernetesへ移すものを「2.0」と呼ぶ。2.0の狙いは、サーバーを増やすのにかかる1〜2分を、1分以内に縮めることだ。「落ちないプロジェクト」も進める。データベースにつながらないときに、エラーの代わりに少し古い情報を返す仕組みだ。

:::fact
テレビ向けのアプリも、2026年の9月末から新しくなった。画面の切り替えは、ホームで約2.5倍、番組の詳しい画面で約3.8倍速い。作り直しでは、変更の8割以上にAIの「Claude Code」が関わったという（TVerの技術ブログ、2026年12月）。
:::

:::guess
テレビは、買い替えまでが長い。技術ブログは、新しいアプリが対応するChromiumの版を51から132までと書いている。51は2016年の版だ。10年前のテレビでも動かす必要があることが、テレビのアプリでできることの少なさや、機能が遅れて来る理由の1つとみられる。放送と同時の配信がテレビで見られない理由を、公式のヘルプは説明していない。
:::

## ビジネスモデル

利用者は1円も払わない。収入は広告だ。番組を作る局と、TVerの両方が広告を売る。

:::fact
TVerが自分で売る「TVer広告」の2025年度の売上は、前の年度の166%になった。広告を出した会社は2,780社。15秒の広告は、96%が最後まで見られている（TVerの発表とファクトブック）。金額は公表していない。2026年3月期の純利益は2億2,900万円で、前の期より約78%少なかった（官報の決算公告、RTB SQUARE）。
:::

:::fact
テレビ番組のネット配信に入る広告は、2025年に日本全体で805億円だった。前の年より23.3%増えた。地上波のテレビ広告は1兆6,333億円で、0.1%減った（電通「日本の広告費」、comtriによる）。
:::

伸びてはいるが、ネットの配信はまだ放送の20分の1ほどだ。株主は放送局で、2020年に東京の5局が同じ割合の筆頭株主になり、2021年に大阪の5局が加わった（Wikipedia）。放送で稼ぐ会社が、放送のあとの番組を無料で流している。TVerの制約は、この立場から見ると分かりやすい。

:::guess
期間を1週間に限るのは、局が自分の有料サービスや、[Netflix](/ja/articles/netflix)などへの販売で、番組をもう一度売る余地を残すためとみられる。会社がそう説明しているわけではない。
:::

### 見る端末は増え、1台あたりの再生は増えていない

:::fact
2025年12月は、4,460万の端末とブラウザで6.5億回の再生があった。2026年10月は、5,306万で6.35億回だった（TVerの発表）。1つあたりにすると、約14.6回から約12.0回になる。
:::

年末と秋では番組が違うので、単純には比べられない。それでも、広げることと、長くいてもらうことは別の課題だと分かる。

2026年10月27日、TVerと東京の5局は初めて合同の発表会を開いた。社長の大場洋士氏は、11年たっても「見逃し配信からまだ脱却できておりません」と話し、たまたま番組に出会うテレビの体験を作り直すと宣言した（マイナビニュース）。11月からは、名場面を縦に送って見る「シーン」という機能が順に始まっている。当サイトが読んだ記事には、配信の期間を延ばすという話はなかった。

## 無料の代わりに渡しているもの

アンケートの答えは、サービスの向上と、合う番組や広告を届けるために使うと、公式のヘルプは説明している（スーログの引用）。1度答えれば、同じ端末ではもう出ない。TVer IDにログインすれば、別の端末でも出なくなる。

| TVerが集めるもの | 例 |
| --- | --- |
| 答えたもの | 生まれた年と月、性別、郵便番号、興味 |
| 見たもの | 番組、見た時間、サイトの中の動き |
| 端末のもの | 広告用のID、IPアドレス、機種 |
| 外の会社から受け取るもの | 買い物の記録、テレビの視聴の記録、位置に関する情報など |

広告に使われるのを止めたいときは、端末の側で広告用のIDを切る。広告の数は減らないが、見たものや属性には合わせなくなる（TVerのプライバシーセンター）。

:::fact
2023年10月には、この「止める」設定が、iPhoneのアプリの不具合で勝手に戻っていたことが分かった。約45万台で、見た番組や、生まれた年と月、郵便番号、性別などが外の会社に渡っていた。名前やメールアドレスは含まれていない（TVerの発表、オリコンニュース）。
:::

名前や電話番号は聞かれない。それでも、生まれた年と月、性別、郵便番号がそろえば、広告を出す側には十分に役立つ。何を集め、どこで止められるかは公開されているので、知ったうえで使いたい。

## まとめ

TVerは、テレビの番組表を、1週間だけ引き延ばしたサービスだ。引き延ばした分は無料で、広告と、見た記録で払う。

使いこなすコツは3つある。続きものは早い回から見始める。テレビで見る家族は、1人ずつIDを作る。生放送は、スマートフォンかパソコンで見る。消える前に見たい番組は、いま「お気に入り」に入れておこう。
