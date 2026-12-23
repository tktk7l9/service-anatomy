---
service: "モバイルSuica"
title: "2万円の財布の横に、30万円の財布が付いた — モバイルSuicaの2026年を解剖する"
description: "モバイルSuicaは、JR東日本のSuicaをスマートフォンで使うサービスで、約4,500万枚が発行されている。30万円まで払えるコード決済「teppay」とSuicaの使い分け、機種変更と紛失の手順、2026年夏の不具合で使えたもの、2027年3月13日に運賃の計算がサーバーへ移る理由、クレジットカードのタッチ乗車との違いまで、公開情報から分析する（2026年12月23日時点）。"
lead: "毎朝、何も考えずにかざしている。そのモバイルSuicaに2026年10月、30万円まで払える別の財布が付いた。2027年3月13日には、改札機がその場でしてきた運賃の計算が、サーバーへ移る。2026年の夏に止まったとき、使えたものと使えなかったものは、きれいに分かれていた。違いを知っておくと、次に困らない。"
category: consumer-app
tags: [payments, mobile-app, points, travel, family]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-03-12"
    claim: "SuicaエリアのJR東日本内での統合と「新しい改札システム」は「2027年3月13日から」の予定として書いている。始まったら現在形に直し、初日の不具合の有無も確かめる"
  - date: "2027-03-31"
    claim: "モバイルPASMOでのteppay（2027年春の予定）と、加盟店の手数料無料の申込期限（3月31日）を確かめて直す"
serviceUrl: "https://www.jreast.co.jp/mobilesuica/"
vendor: "East Japan Railway Company"
origin: "JP"
heroTheme: "mobile-suica"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.0 }
techStack:
  - layer: "改札とのやり取り"
    name: "13.56MHz contactless IC (200 ms target)"
    confidence: confirmed
    evidence: "JR東日本の技術資料が、通信の目標を200ミリ秒以下とし、1997年の第三次試験で13.56MHzを使ったと記す"
    evidenceUrl: "https://www.jreast.co.jp/development/tech/pdf_4/24-31.pdf"
  - layer: "運賃の計算（2027年3月13日から）"
    name: "Server-side fare calculation"
    confidence: confirmed
    evidence: "Impress Watch（2026-12-15）が、運賃の計算などを改札機や券売機からサーバーへ移すと伝えている"
    evidenceUrl: "https://www.watch.impress.co.jp/docs/news/2164934.html"
  - layer: "スマートフォンのウォレット"
    name: "Apple Pay / Google Pay / Osaifu-Keitai"
    confidence: confirmed
    evidence: "公式サイトが、Apple PayのSuica、Google PayのSuica、Wear OSへの対応を案内している"
    evidenceUrl: "https://www.jreast.co.jp/mobilesuica/"
  - layer: "コード決済"
    name: "teppay / Smart Code"
    confidence: confirmed
    evidence: "JR東日本の発表（2026-10-06）が、Smart Codeの加盟店でも使えると説明"
    evidenceUrl: "https://www.jreast.co.jp/press/2026/20261006_ho03.pdf"
sources:
  - label: "JR東日本公式: モバイルSuica（できること、お知らせ）"
    url: "https://www.jreast.co.jp/mobilesuica/"
    accessedAt: "2026-12-23"
  - label: "JR東日本: teppayの開始とモバイルSuicaの枚数（2026-10-06、PDF）"
    url: "https://www.jreast.co.jp/press/2026/20261006_ho03.pdf"
    accessedAt: "2026-12-23"
  - label: "JetStream Blog: teppayの使い方と上限（2026-10-20）"
    url: "https://jetstream.blog/2026/10/20/teppay-suica-code-payment-starts/"
    accessedAt: "2026-12-23"
  - label: "タビリス: teppayの使える店とポイント（2026年10月）"
    url: "https://tabiris.com/archives/teppay2610/"
    accessedAt: "2026-12-23"
  - label: "JR東日本公式: アプリの中でのteppayの使い方"
    url: "https://www.jreast.co.jp/mobilesuica/use/teppay/index.html"
    accessedAt: "2026-12-23"
  - label: "ネットショップ担当者フォーラム: teppayとは（2025-11-27）"
    url: "https://netshop.impress.co.jp/n/2025/11/27/15191"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: SuicaとPASMOが「新しい改札システム」へ（2026-12-15）"
    url: "https://www.watch.impress.co.jp/docs/news/2164934.html"
    accessedAt: "2026-12-23"
  - label: "トライシー: JR東日本のSuicaエリア統合（2026-12-11）"
    url: "https://www.traicy.com/posts/20261211395948/"
    accessedAt: "2026-12-23"
  - label: "JR東日本: Suicaの将来の計画（2024-12-10、PDF）"
    url: "https://www.jreast.co.jp/press/2024/20241210_ho03.pdf"
    accessedAt: "2026-12-23"
  - label: "ビジネス+IT: ウォークスルー改札とJR東日本の業績（2026年）"
    url: "https://www.sbbit.jp/article/st/188883"
    accessedAt: "2026-12-23"
  - label: "Business Insider Japan: 次の時代のSuicaとウォークスルー改札（2026年11月）"
    url: "https://www.businessinsider.jp/article/2611-next-gen-suica-purple-rabbit/?page=2"
    accessedAt: "2026-12-23"
  - label: "JR東日本の技術資料: Suicaの開発の経緯（PDF）"
    url: "https://www.jreast.co.jp/development/tech/pdf_4/24-31.pdf"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: 運賃をサーバーで計算する最初の改札機（2023-06-02）"
    url: "https://www.watch.impress.co.jp/docs/series/suzukij/1505490.html"
    accessedAt: "2026-12-23"
  - label: "ITmedia NEWS: Suicaがサーバー型へ移る理由（2023-04-05）"
    url: "https://www.itmedia.co.jp/news/article/2304/05/1230405131/2"
    accessedAt: "2026-12-23"
  - label: "JR東日本: 6月30日と7月1日の不具合の原因と補償（2026-07-10、PDF）"
    url: "https://www.jreast.co.jp/press/2026/20260710_ho03.pdf"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: モバイルSuicaの不具合（2026年7月）"
    url: "https://www.watch.impress.co.jp/docs/news/2121504.html"
    accessedAt: "2026-12-23"
  - label: "Luft: モバイルSuicaの機種変更の手順（2026-11-11）"
    url: "https://www.luft.co.jp/media/mobile-suica-device-change-transfer/"
    accessedAt: "2026-12-23"
  - label: "JR東日本公式: 紛失・盗難・故障のときの手続き"
    url: "https://www.jreast.co.jp/mobilesuica/procedure/losstheft.html"
    accessedAt: "2026-12-23"
  - label: "乗りものニュース: 首都圏11社局のタッチ決済の相互利用（2026年3月）"
    url: "https://trafficnews.jp/post/629365"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: タッチ乗車とJR東日本の立場（2025年11月）"
    url: "https://www.watch.impress.co.jp/docs/series/suzukij/2059561.html"
    accessedAt: "2026-12-23"
  - label: "ScanNetSecurity: 一部のFeliCaのICチップの脆弱性（2026-07-23）"
    url: "https://scan.netsecurity.ne.jp/article/2026/07/23/55760.html"
    accessedAt: "2026-12-23"
  - label: "JR東日本公式: Suicaのデータの使い方と除外の申し込み"
    url: "https://www.jreast.co.jp/suica/corporate/suicadata/"
    accessedAt: "2026-12-23"
  - label: "Wikipedia: モバイルSuica（沿革）"
    url: "https://ja.wikipedia.org/wiki/モバイルSuica"
    accessedAt: "2026-12-23"
upcoming:
  - date: "2027-03-13"
    kind: "feature"
    title: "Suicaのエリアが1つになり、定期券を買える区間が増える"
    summary: "SuicaとPASMOの運賃の計算が、改札機からサーバーに移る。使い方は変わらない。JR東日本に6つあったSuicaのエリアは1つになり、32の駅が新しく対応する。"
    advice: "使う人がする準備は案内されていない。エリアをまたいで通っている人は、定期券にまとめられるかを確かめておく。"
    sourceUrls:
      - "https://www.watch.impress.co.jp/docs/news/2164934.html"
      - "https://www.traicy.com/posts/20261211395948/"
---
モバイルSuicaは、JR東日本のICカード「Suica」を、スマートフォンに入れて使うサービスだ。改札にかざす、店で払う、定期券やグリーン券を買う。画面を開かなくてもかざすだけで通れるので、アプリとして意識されることは少ない。

2026年は、その土台が続けて動いた年だった。10月に30万円まで払えるコード決済「teppay」が加わり、2027年3月13日には、運賃の計算が改札機からサーバーへ移る。この記事では、teppayとの使い分け、機種変更でつまずかない手順、2026年夏に止まったときに何が使えたのかを、公開されている情報から見ていく。

## サービス解説

:::fact
モバイルSuicaは2006年1月28日に始まった。2016年10月25日にiPhoneのApple Payで、2018年5月24日にGoogle Payで使えるようになり、年会費は2020年2月に無料になった（Wikipedia）。発行は約4,500万枚で、JR東日本は2031年度に7,000万枚を目標にしている（2026年10月6日の発表）。
:::

かざすSuicaと、新しいteppayは、同じアプリの中にある別の財布だ。残高もポイントも分かれている。

| | Suica | teppay |
| --- | --- | --- |
| 使う場所 | 改札、店、自動販売機 | 店とネットの買い物 |
| 払い方 | 端末にかざす | コードを見せるか、読み取る |
| 入れておける額 | 2万円 | 本人確認のあとは30万円 |
| 先に入金するか | 必要 | ビューカードとつなげば不要 |
| 使える店 | 交通系の電子マネーの店、約235万（2026年8月末） | teppayの店と、Smart Codeの店170万以上 |
| ポイント | ビューカードでのチャージに1.5%（JRE POINT） | 残高払いに0.5%、ビューカード払いに1% |
| 人に送る | できない | teppayどうしで送れる |

:::fact
本人確認にはマイナンバーカードを使う。残高は、ビューカード、銀行口座、セブン銀行とローソン銀行のATMから入れられる。ネットの買い物には「teppay JCBプリカ」を使う。モバイルPASMOでも、2027年春に始まる予定だ（JR東日本、JetStream Blog、タビリス）。

teppayの残高から、Suicaに入金したり、定期券やグリーン券を買ったりもできる。ただし、残高を現金として引き出すことはできない。払い戻しも、teppayの残高に戻る（JR東日本公式、ネットショップ担当者フォーラム）。
:::

Suicaのマークがある店で、teppayが使えるとは限らない。逆も同じだ。会計の前に、店の表示がどちらなのかを見る癖をつけたい。

:::pull
0.2秒で改札を通す財布の上限は、2万円のまま。高い買い物は、別の財布で受けることにした。
:::

::scorecard

## UX分析

- **画面を開かなくてよい**。改札では、眠っているスマートフォンをそのままかざせば通れる。毎日何度も使うものほど、手順が一つ少ないことの価値は大きい。
- **定期券や券を、並ばずに買える**。通勤と通学の定期券、普通列車のグリーン券、新幹線の予約とのひも付けまで、アプリの中で済む。
- **2つの財布を、使う人が切り替える**。アプリの下にあるteppayのマークを押すと、画面が入れ替わる。店のマークを見て、どちらを出すかを決めるのも使う人だ。teppayを主に使うなら、起動したときの画面に選んでおける。
- **夜中は止まる**。機種変更は午前2時から4時まで、再発行の登録は午前0時50分から5時まで受け付けない。新しいスマートフォンに替えた夜や、なくした夜に困りやすい。
- **ウォレットだけの人は、移る先が限られる**。iPhoneでは、アプリを入れずにSuicaを使い始められる。手軽な代わりに、会員登録がないとAndroidへは移せない。

## 機種変更と、なくしたとき

残高と定期券は、正しい順番で移せば、そのまま引き継がれる。使い切ったり、払い戻したりする必要はない。

| 場面 | 手順 |
| --- | --- |
| iPhoneからiPhone | 古い方のウォレットでSuicaを開き「カードを削除」。新しい方で「以前ご利用のカード」から追加する |
| AndroidからAndroid | 古い方のアプリで「カードを預ける（機種変更）」。新しい方で受け取る |
| iPhoneとAndroidの間 | 会員登録をしてから、古い方で預け、同じ会員で受け取る |
| なくした、壊れた | 会員メニューサイトで利用停止と再発行を登録する。同じOSのスマートフォンでだけ受け取れる |

:::fact
「カードを削除」は、残高を捨てる操作ではなく、サーバーに預ける操作だ。古いスマートフォンを初期化するのは、新しい方で残高を確かめてからにする。Suicaの番号が変わることがあり、JRE POINTやエクスプレス予約に登録した番号は直す必要がある（Luft）。

なくしたときの再発行では、定期券は手続きをした当日から使えるが、残高が使えるのは翌日になる。利用停止が終わるまでは、オートチャージで他人の買い物の分が請求されるおそれもある（JR東日本公式）。
:::

壊れてから登録しようとしても間に合わない。iPhoneのウォレットだけで使っている人は、動いているうちに会員登録をしておくと、選べる手が増える。

## 2026年の夏、何が止まり、何が動いたか

:::fact
2026年6月30日、iPhoneの一部の機能が、午前4時41分から7時24分までと、8時10分から8時58分まで使えなくなった。ほかの会社の決済の仕組みの不具合だった。翌7月1日は、午前7時56分から午後5時34分まで、入金や定期券の購入など、通信を使うサービスの全体が不安定になった。アクセスが急に増え、外部とつなぐサーバーが不安定になったためと説明している。

どちらの日も、スマートフォンにすでに入っていた残高と定期券は、改札でも店でも使えた。別の方法で運賃を払った人には補償をした（JR東日本、Impress Watch）。
:::

:::guess
7月1日は、4月に買った3か月の定期券を更新する人が集まる日にあたる。かざすことはスマートフォンの中だけで済み、入金と更新には通信がいる。この分かれ方を知っていれば、備えは難しくない。残高に余裕を持たせ、定期券は切れる前の日までに買う。朝の改札の前で更新するのが、いちばん弱い使い方だとみられる。
:::

## 技術構成

::techstack

Suicaの設計は、混んだ改札から始まっている。

:::fact
JR東日本の技術資料によれば、開発では、カードと改札機のやり取りを200ミリ秒以下にすることを目標に置いた。1994年の第一次試験では、かざしても止められてしまう割合が、磁気の定期券の20倍以上あった。周波数を変えて試験を重ね、1997年の第三次試験で磁気の定期券と同等以上になった。2001年11月18日に424駅で始まり、設備の更新を含む投資は約460億円だった。
:::

速く、止まらずに通すために、運賃は改札機がその場で計算してきた。そのかわり、改札機が知っている範囲の外へは出にくい。首都圏で入って、別のエリアの駅で出ることができなかったのは、そのためだ。

:::fact
2027年3月13日、SuicaとPASMOは「新しい改札システム」へ移り、運賃の計算をサーバーで行うようになる。Suicaの鉄道9社とPASMO協議会の27社が参加する。使い方は変わらない。通信が一時的に途切れても通れるようにし、その分の運賃は、次に改札を入るときなどにまとめて精算する（Impress Watch）。

同じ日、JR東日本に6つあったSuicaのエリアが1つになり、32駅が新しく対応する。経路の途中にSuicaが使えない駅があっても、出発と到着の駅が対応していれば、定期券を買えるようになる（トライシー）。
:::

サーバーで運賃を計算する改札機は、2023年5月に青森、盛岡、秋田のエリアで先に動き始めていた。筆者の体験として、従来の改札機と速さの違いは分からなかったと伝えられている（Impress Watch、2023年6月）。

:::guess
改札機が賢いと、一台ずつに運賃表を配り、止まっても一台で済む。サーバーが賢いと、割引や後払いのような新しい売り方を、改札機を替えずに足せる。25年守ってきた「その場で完結する」強さを手放すわけではなく、通信が切れたら後で精算する道を残した。夏の不具合のあとだけに、この逃げ道がどれだけ働くかが、最初に試されるところだとみられる。
:::

:::fact
JR東日本は、かざさずに通れる「ウォークスルー改札」を、2028年春から、山手線の全駅や成田・羽田空港の駅など40駅に入れると2026年11月に発表した。UWBという、距離を細かく測れる無線を使う（ビジネス+IT、Business Insider Japan）。
:::

## 安全とデータ

:::fact
2026年7月21日、2017年以前に出荷された一部のFeliCaのICチップに脆弱性があると公表された。特別な操作で暗号の強さが下がり、中の情報を読まれたり書き換えられたりするおそれがある。使う人には、カードの盗難やスキミングに気をつけるよう案内されている（ScanNetSecurity）。モバイルSuicaの公式サイトにも、同じ日付でお知らせが載っている。スマートフォンの中のSuicaが対象に入るのかは、確認した記事には書かれていなかった。
:::

:::fact
乗り降りと買い物の記録は、名前や電話番号を除いて統計にし、自治体などJR東日本グループの外にも提供している。モバイルSuicaの記録も含まれる。提供から外してほしい人は、公式サイトのフォームに、JEで始まる17桁のSuicaの番号を入力して申し込む（JR東日本公式）。
:::

番号は、アプリやウォレットのカードの詳細で確かめられる。機種変更で番号が変わったら、もう一度申し込むのが確実だろう。

## ビジネスモデル

使う人は、年会費も手数料も払わない。

:::fact
JR東日本の2026年4〜9月の売上は1兆5,853億円、営業利益は2,629億円で、利益の約7割は鉄道などの運輸が稼いだ。それでも、成長のための3.1兆円の投資のうち8割超は、生活に関わる事業へ向ける計画だ（ビジネス+IT）。Suicaだけの売上や利益は、確認した資料には出ていない。
:::

:::fact
teppayでは、店を増やすために、申し込みが2027年3月31日までの店の決済手数料を最大12か月無料にしている（JR東日本）。
:::

競争相手は、[PayPay](/ja/articles/paypay)のようなコード決済だけではない。クレジットカードをそのまま改札にかざす乗り方が、首都圏でも広がっている。

:::fact
2026年3月25日、東京メトロや都営、東急、小田急など11社局の54路線729駅で、クレジットカードのタッチ決済で乗り継げるようになった。JR東日本は入っていない（乗りものニュース）。2025年11月の取材に、JR東日本は導入の計画はないと答えている（Impress Watch）。
:::

:::guess
カードのタッチ乗車が広がるほど、海外からの客や、たまに乗る人にとって、Suicaを用意する理由は薄くなる。JR東日本が急いでいるのは、改札の道具から、買い物と金融の入口へ役割を移すことだとみられる。改札で毎日使うという強さは、ほかの決済が持っていない。それが買い物でも選ばれる理由になるかどうかは、2つに分かれた財布が、使う人の目に1つに見えるようになるかにかかっている。
:::

## まとめ

電車と少額の買い物は、これまでどおりSuicaをかざせばよい。teppayを足す意味があるのは、2万円を超える買い物をする人、家族や友だちと残高をやり取りしたい人、ビューカードを持っている人だ。

それより先に、済ませておきたいことが2つある。会員登録をして、機種変更や紛失のときの道を確保すること。定期券と残高は、切れる前の日までに用意しておくこと。2027年3月13日の切り替えで、使う人がする準備は案内されていない。新しいエリアの定期券が使えるかどうかは、その前に確かめておくとよい。
