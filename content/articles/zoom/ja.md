---
service: "Zoom"
title: "会議の会社が、「会議のあと」を売り始めた — Zoomを解剖する"
description: "ZoomはTeamsやMeetがあるのに選ぶ意味があるのか。無料プランの40分と有料プロ（年間契約で月1,806円ほど）の差、追加料金のないAI、2026年夏に見つかった重大な欠陥と会議を開く人の設定、会議の中身がAIの学習に使われるか、時価総額の約3分の1にあたると推計されるAnthropicの株まで、公開情報から分析する（2026年12月23日時点）。"
lead: "会社のパソコンには、はじめからTeamsやGoogle Meetが入っている。それでもZoomの会社向けの売上は、この3年あまりでいちばん速く伸びている。売っているのは、もう会議だけではない。要約、メモ、電話。会議が終わったあとの仕事を引き受けて、他社の会議にまで入り込もうとしている。無料の40分で足りる人と、払う意味のある人は、どこで分かれるのか。"
category: productivity
tags: [video-conferencing, collaboration, ai, b2b, subscription, security]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-02-28"
    claim: "2027年度第3四半期（2026年8〜10月）の決算とAnthropicの株の推計を最新とする記述。2027年2月下旬に出る見込みの通期の決算で差し替え、円とドルの料金も確かめ直す"
serviceUrl: "https://www.zoom.com/"
vendor: "Zoom Communications, Inc."
origin: "US"
heroTheme: "zoom"
scores: { product: 4.0, ux: 4.5, tech: 4.5, business: 4.0 }
techStack:
  - layer: "映像の中継"
    name: "Multimedia Router (MMR)"
    confidence: likely
    evidence: "技術解説のStream（2026-09-25）が、映像を混ぜたり作り直したりせず、必要な分だけ各参加者へ転送する中継サーバーだと説明"
    evidenceUrl: "https://getstream.io/blog/how-zoom-works/"
  - layer: "映像の圧縮"
    name: "H.264 / AV1"
    confidence: likely
    evidence: "同じ解説が、端末が対応していればAV1、そうでなければH.264を使い、画質の違う映像を最大4本同時に送れると説明"
    evidenceUrl: "https://getstream.io/blog/how-zoom-works/"
  - layer: "ブラウザ版"
    name: "WebRTC"
    confidence: likely
    evidence: "同じ解説が、ブラウザ版は標準のWebRTCで動き、アプリは独自に変えた方式を使うと説明"
    evidenceUrl: "https://getstream.io/blog/how-zoom-works/"
  - layer: "AI"
    name: "Zoom LLM / SLM + OpenAI + Anthropic + NVIDIA Nemotron"
    confidence: confirmed
    evidence: "公式の発表（2025-12-15）が、自社のモデルと、OpenAIとAnthropicのモデル、公開モデルを組み合わせると説明"
    evidenceUrl: "https://investors.zoom.us/news-releases/news-release-details/zoom-launches-ai-companion-30-agentic-workflows-transforming"
  - layer: "会議の暗号化（選択制）"
    name: "ML-KEM + X25519 / ECDH"
    confidence: confirmed
    evidence: "公式ブログ（2026-12-03更新）が、将来の量子コンピューターに備え、新旧の方式を組み合わせて鍵を交換すると説明"
    evidenceUrl: "https://www.zoom.com/ja/blog/guide-to-post-quantum-end-to-end-encryption"
  - layer: "クラウド"
    name: "Oracle Cloud Infrastructure"
    confidence: confirmed
    evidence: "Oracleの導入事例が、1日7ペタバイト以上がOracleのサーバーを通ると説明"
    evidenceUrl: "https://www.oracle.com/customers/zoom/"
  - layer: "クラウド"
    name: "AWS"
    confidence: likely
    evidence: "技術解説（2020-05-14）が、自社の設備で足りない分の多くをAWSが引き受けたと説明"
    evidenceUrl: "https://highscalability.com/a-short-on-how-zoom-works/"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "プロ", yearly: 21672 }
  note: "無料では、1回の会議が40分で切れる。毎月払いのプロは、ドルで月15.99ドルと表示されていた。"
  sourceUrls:
    - "https://atsoho.com/apps/p/zoom-workplace"
    - "https://www.zoom.com/ja/products/collaboration-tools/zoom-workplace-pro/"
sources:
  - label: "Wikipedia: Zoom Communications（沿革・社名の変更・2020年の安全性の問題）"
    url: "https://en.wikipedia.org/wiki/Zoom_Communications"
    accessedAt: "2026-12-23"
  - label: "Zoom公式: Zoom Workplace プロ（無料プランとの違い）"
    url: "https://www.zoom.com/ja/products/collaboration-tools/zoom-workplace-pro/"
    accessedAt: "2026-12-23"
  - label: "@SOHO: Zoom Workplaceの円の料金（2026-07-28確認）"
    url: "https://atsoho.com/apps/p/zoom-workplace"
    accessedAt: "2026-12-23"
  - label: "tl;dv: Zoomの料金の解説（2026-11-23更新、価格は6月に確認）"
    url: "https://tldv.io/ja/blog/zoom-pricing/"
    accessedAt: "2026-12-23"
  - label: "Flat: Zoomの無料プランの制限（2026-03-25）"
    url: "https://flat.social/ja/guides/zoom-pricing"
    accessedAt: "2026-12-23"
  - label: "ITmedia AI+: TeamsもMeetもあるのに「ZoomのAI」を使う意味（2026-04-28）"
    url: "https://www.itmedia.co.jp/aiplus/articles/2604/28/news061.html"
    accessedAt: "2026-12-23"
  - label: "Zoom公式: AI Companion 3.0の提供開始（2025-12-15）"
    url: "https://investors.zoom.us/news-releases/news-release-details/zoom-launches-ai-companion-30-agentic-workflows-transforming"
    accessedAt: "2026-12-23"
  - label: "Zoom公式: 新機能の一覧（Meet・Teams・Webexでのメモ取り）"
    url: "https://www.zoom.com/ja/products/whats-new/"
    accessedAt: "2026-12-23"
  - label: "Zoom公式: AIホワイトペーパー、データの管理とプライバシー"
    url: "https://library.zoom.com/technical-library/ja/ai/ai-whitepaper/data-governance-and-privacy"
    accessedAt: "2026-12-23"
  - label: "@IT: 同意なしにAIの学習に使わないとZoomが発表（2023-08-10）"
    url: "https://atmarkit.itmedia.co.jp/ait/articles/2308/10/news045.html"
    accessedAt: "2026-12-23"
  - label: "シンガポール サイバーセキュリティ庁: Windows版Zoomの重大な欠陥（2026-07-16）"
    url: "https://www.csa.gov.sg/alerts-and-advisories/alerts/al-2026-090/"
    accessedAt: "2026-12-23"
  - label: "Malwarebytes: 参加者がほかの参加者を攻撃できる欠陥「Zoomsday」（2026-08-12）"
    url: "https://www.malwarebytes.com/blog/bugs/2026/08/zoomsday-flaws-could-let-one-zoom-participant-attack-another"
    accessedAt: "2026-12-23"
  - label: "Zoom公式: 耐量子のエンドツーエンド暗号化（2026-12-03更新）"
    url: "https://www.zoom.com/ja/blog/guide-to-post-quantum-end-to-end-encryption"
    accessedAt: "2026-12-23"
  - label: "Cyber Security News: zoom.usのドメインが止まった障害（2025年4月）"
    url: "https://cybersecuritynews.com/global-zoom-outage/amp/"
    accessedAt: "2026-12-23"
  - label: "Stream: Zoomの仕組み（2026-09-25）"
    url: "https://getstream.io/blog/how-zoom-works/"
    accessedAt: "2026-12-23"
  - label: "High Scalability: Zoomの仕組み（2020-05-14）"
    url: "https://highscalability.com/a-short-on-how-zoom-works/"
    accessedAt: "2026-12-23"
  - label: "Oracle公式: Zoomの導入事例"
    url: "https://www.oracle.com/customers/zoom/"
    accessedAt: "2026-12-23"
  - label: "Zoom決算発表（Morningstar掲載）: 2027年度第3四半期（2026-11-23）"
    url: "https://www.morningstar.com/news/globe-newswire/9883693/zoom-communications-reports-financial-results-for-the%20-third-quarter-of-fiscal-year-2027"
    accessedAt: "2026-12-23"
  - label: "24/7 Wall St.: Zoomの時価総額の約3分の1はAnthropicの株（2026-12-21）"
    url: "https://247wallst.com/investing/2026/12/21/about-a-third-of-zoom-stocks-entire-value-is-now-its-anthropic-stake/"
    accessedAt: "2026-12-23"
  - label: "Zoom公式: Common Roomの買収（2026-07-02）"
    url: "https://www.zoom.com/en/blog/zoom-to-acquire-common-room/"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "会議・チャット（Zoom Workplace）"
      use: none
    - name: "問い合わせ窓口向け（Contact Center、Virtual Agent）"
      use: off
  note: "音声、映像、チャット、画面共有、添付ファイルは学習に使わないと公式の資料が書いている。学習への提供を許可できるのは、問い合わせ窓口向けの商品の契約者だけ（2026年12月時点）。無料プランを分けた説明は見当たらない。"
  sourceUrls:
    - "https://library.zoom.com/technical-library/ja/ai/ai-whitepaper/data-governance-and-privacy"
---

Zoomは、離れた人と顔を見て話すためのサービスだ。送られてきたリンクを開けば会議に入れる。2020年、外出できなくなった世界でいっせいに使われ、「Zoomする」は会議を開くことの言い換えにもなった。

あれから6年。会社のパソコンには、はじめからTeamsやGoogle Meetが入っている。それでもお金を払ってZoomを使う理由はどこにあるのか。この記事では、無料で使える範囲と有料との差、会議を開く人が確かめたい設定、AIの扱い、そして会社の値打ちの約3分の1を占めるという意外な財産まで、公開されている情報から読み解く。

## サービス解説

いまのZoomは、会議だけの商品ではない。会議、チャット、電話、文書、短い動画、予定の調整をまとめた「Zoom Workplace」が中心にある。2024年11月には、社名の「Zoom Video Communications」から「Video」を外した。

:::fact
始まりは2011年4月。CiscoでWebexの開発を率いていたEric Yuan氏が、約40人の技術者とともに会社を出て作った。サービスの開始は2013年1月で、当時の会議の上限は25人だった。2019年4月18日に1株36ドルで上場し、初日に72%を超えて値上がりした（Wikipedia）。
:::

:::fact
会議に参加した人の数は、2019年12月の1日1,000万人から、2020年4月には1日3億人へ増えた（Oracleの導入事例）。
:::

会議の外にも手を広げている。2025年の秋には採用面接のAIを作るBrightHireを、2026年7月には、買ってくれそうな会社を見つけるCommon Roomを買収した。会議で話した内容を、採用や営業の仕事へつなげる動きだ。

:::pull
売り物は、会議そのものから「会議のあと」へ移っている。
:::

::scorecard

## UX分析

- **受け取った人が迷わない**。会議のリンクを開くだけで入れる。会社どうしの約束でも、授業でも、親せきの集まりでも、相手に使い方を教える時間が短い。広まった理由の中心はここにある。
- **回線が細くても、声が残る**。通信が悪くなると、映像の細かさやなめらかさから先に落とす。固まった画面を見つめる時間が短いことは、機能の一覧には出てこない長所だ。
- **開く人だけが身構える**。待合室、パスコード、画面共有の許可など、会議を開く人が決めることは多い。参加する側の手軽さは、開く側の設定に支えられている。
- **画面の中が込み合ってきた**。チャット、文書、電話、AIのボタンが増え、会議だけをしたい人には余計なものも目に入る。
- **40分で切れる**。無料の会議は、話が乗ってきたところで終わりの知らせが出る。不便だが、だらだら続かないという人もいる。

## 無料と有料で、何が変わるか

まず、無料のままで足りるかどうかを見る。

| | 無料（ベーシック） | 有料（プロ） |
| --- | --- | --- |
| 1回の会議の長さ | 40分まで | 30時間まで |
| 参加できる人数 | 100人まで | 100人まで |
| 録画をクラウドに残す | できない | 1契約あたり10GB |
| 会議の要約などのAI | 公式の表では含まれない | 追加料金なしで含まれる |
| 短い動画（クリップ） | 2分までを5本 | 制限なし |

:::fact
円の料金は、公式の料金ページをもとにした@SOHOの一覧（2026年7月28日確認）で、年間契約のプロが月あたり1,806円、300人まで入れるビジネスが月あたり2,336円。プロは1年で21,672円になる。公式の日本語の商品ページは、確認した時点ではドルで表示され、月払いのプロは月15.99ドルだった。
:::

料金の情報は、サイトによって食い違う。比較サイトのtl;dvは、2026年6月の確認として、プロを月払いで16.99ドル、年払いで月14.16ドルと書いている。申し込みの画面に出る金額で決めてほしい。

無料プランの「40分」にも、書き方の差がある。公式の表は1回の会議を40分までとしていて、人数による違いは見当たらない。解説記事には、1対1なら時間の制限はないと書くものもある。大事な1対1の相談では、途中で切れてもよいように、次の会議のリンクを先に送っておくと安心だ。

:::guess
時間の上限は、会議を開く人の契約で決まる。参加するだけの人は払わなくてよい。5人の集まりなら、いつも開く1人だけがプロにすれば足りる。月に1、2回、30分ほど話すだけなら、無料のままで困らないとみられる。逆に、週に何度も40分を超えるなら、切れるたびに入り直す手間と比べて、月1,806円は高くない。
:::

## TeamsやMeetがあるのに、Zoomを選ぶ理由

会社がMicrosoft 365やGoogle Workspaceを契約していれば、会議の機能ははじめから付いてくる。ITmediaの取材に、Zoomの担当者は、選ばれる理由として2つを挙げている。

- **AIの追加料金がない**。有料の契約があれば、会議の要約や、聞き逃したところへの質問に使えるAIが付く。比べられているMicrosoft 365 Copilotは、1人あたり月に約30ドルかかる。
- **電話が入っている**。会社の電話をZoomにまとめ、通話も文字にして要約できる。なお、編集部の注は、Teamsにも電話の機能はあるが、外線には通信会社を別に選ぶ必要があると補っている。

:::fact
2025年12月には、ブラウザから使える「AI Companion 3.0」が始まった。会議の要約や文字起こし、Google ドライブやOneDriveの文書をまとめて探し、次にやることを書き出せる。有料の契約がない人には、AIだけを月10ドルで売る（Zoom公式）。
:::

もう一つの変化は、ほかの会社の会議にも手を伸ばしたことだ。「My Notes」というメモの機能は、Google Meet、Microsoft Teams、Webexの会議でも使える。会議の場所でZoomが選ばれなくても、記録と要約はZoomに残してもらう、という考えだ。同じ場所をねらうサービスには、会議アプリを選ばない[Granola](/ja/articles/granola)がある。

:::guess
AIを追加料金なしで配るのは、使う人が増えるほど計算の費用がかさむやり方でもある。ITmediaの記事も、いつまで続けられるかはこれから確かめる必要があると書いている。無料で付くことを決め手にして長い契約を結ぶなら、更新のときに条件が変わることも考えておきたい。
:::

## 会議を開く人が、確かめておきたい設定

2026年の夏、Zoomでは大きな欠陥が続けて見つかった。

:::fact
7月16日、シンガポールの政府機関が、Windows版のZoomの欠陥（CVE-2026-53412）に注意を呼びかけた。深刻さは10点満点の9.8。ログインしていない攻撃者が、ネットワーク越しにアカウントを乗っ取れるおそれがあった。7.0.0より前の版が対象だ。

8月12日には、会議で画面に書き込む機能の3つの欠陥が公表され、「Zoomsday」と呼ばれた。会議の参加者が、ほかの参加者を攻撃できるおそれがある。パソコンやスマートフォンのZoom Workplaceは、7.1.5（7.0の系列は7.0.6）で直っている（Malwarebytes）。
:::

会議を開く前に、次の4つを見ておきたい。

1. **アプリを最新にする**。ずっと更新していないパソコンは、会議に入る前に更新する。しばらく使わないなら、消しておいてもよい。
2. **待合室かパスコードを使う**。知らない人が入ってくるのを防ぐ。会議ごとに違うリンクを使うと、古いリンクから入られる心配も減る。
3. **使わない機能を切る**。書き込み、ホワイトボード、遠隔操作、ファイルの送信は、要らない会議では止めておく。だれでも入れる説明会では、とくに効く。
4. **本当に秘密の話は、暗号化を強める**。「エンドツーエンド暗号化」を選ぶと、Zoomの会社にも中身が読めなくなる。

:::fact
エンドツーエンド暗号化を選ぶと、クラウドへの録画、My Notes、会議のあとも続くチャットは使えない。全員が、Zoomのアプリか専用の会議室の機器から入る必要がある。量子コンピューターの時代に備えた方式にも対応している（Zoom公式、2026年12月3日更新）。
:::

便利さと秘密は、ここで引き換えになる。ふだんの会議はそのまま、人事や契約の話だけ切り替える、という使い分けが現実的だ。

相手が本人かどうか、という新しい心配もある。Zoomは2026年4月、顔をまねるAIへの対策として、人であることを証明する「World ID」との連携を発表した。お金や契約の話で急がされたら、いったん切って、知っている番号へかけ直すのがいちばん確実だ。

## 技術構成

::techstack

テレビ会議のむずかしさは、人数が増えるほど、映像の組み合わせがふくらむことにある。

:::fact
技術解説によれば、Zoomの中継サーバーは、映像を1枚にまとめたり、作り直したりしない。参加者の端末が画質の違う映像を最大4本送り、サーバーは、受け取る人の画面の大きさと回線に合うものだけを選んで転送する。2人だけの通話なら、サーバーを通さず直接つなぐこともできる（Stream、2026年9月25日）。
:::

重い仕事を、サーバーではなく、みんなの端末に分けて持たせている。だから、サーバーは軽いまま、多くの会議を受け持てる。2020年に利用が30倍になっても持ちこたえたのは、この分け方と、足りない分をAWSやOracleのクラウドへすぐに広げたことによる。Oracleによれば、準備を始めてから本番で動くまでは9時間だった。

:::fact
それでも、止まるときは思わぬところから止まる。2025年4月16日（日本時間17日の明け方）、世界中で約2時間使えなくなった。Zoomの機械は動いていたが、住所にあたる「zoom.us」が、ドメインを管理する会社の間の行き違いで止められていた（Cyber Security News）。
:::

## ビジネスモデル

収入の柱は、月ごと、年ごとの利用料だ。会社向けの大きな契約と、個人や小さな会社がWebから申し込む契約に分かれる。

| 2026年8〜10月 | 売上 | 前の年の同じ時期との差 |
| --- | --- | --- |
| 会社向け | 8億540万ドル | 8.6%増 |
| Webからの申し込み | 4億8,530万ドル | 0.6%減 |
| 合計 | 12億9,060万ドル | 4.9%増 |

:::fact
Webから申し込んだ人のうち、1か月にやめる割合は平均2.8%で、1年前の2.7%から少し上がった。直近1年で10万ドルを超えて払った会社は4,732社。2026年12月には、1株0.25ドルの配当も始めた（決算発表、2026年11月23日）。
:::

毎月2.8%がやめるなら、1年で約3割が入れ替わる計算になる（当サイトの計算）。個人の契約は、入ってくる人とやめる人が、ほぼつり合っている。伸びているのは会社向けで、AIや電話、問い合わせ窓口の仕組みを足して、1社あたりの金額を増やそうとしている。

:::fact
もう一つの財産が、AIの会社Anthropicの株だ。Zoomは2023年5月に5,100万ドルを出資し、2026年に入ってから3億90万ドルを足した。24/7 Wall St.は、12月18日の株価で計算すると約82億ドルになり、Zoomの時価総額229億8,000万ドルの約36%にあたると推計している。税金を引く前の数字で、すぐに売ることはできない。Zoomが公表した金額ではない。
:::

:::guess
本業の伸びは年に5%ほどでも、出資した会社の値動きで、会社の値打ちが大きく揺れる。利用者にとっては、サービスを急いで値上げしなければならない状況ではない、という見方もできる。ただ、株の値上がりは、会議の使いやすさを良くしてはくれない。長く使えるかを見るなら、株価よりも、会社向けの契約が増え続けるかを見るほうがよいとみられる。
:::

## 会議の中身は、AIの学習に使われるか

使われない、というのが公式の説明だ。

:::fact
公式の資料は、利用者の音声、映像、チャット、画面共有、添付ファイルを、アカウントの設定で許可した場合を除いて、Zoomやほかの会社のAIの学習に使うことはないと書いている。2026年12月の時点で、許可を選べるのは、問い合わせ窓口向けの2つの商品の契約者だけだ。要約などにはOpenAIやAnthropicのモデルも使われるが、これらの会社は中身を保存しないとしている（不正の検出などの限られた例外がある）。
:::

この約束には、きっかけがある。2023年8月、利用規約の書き方が「会議の中身をAIに学ばせるのでは」と受け取られて騒ぎになり、Zoomは、同意なしには使わないと発表した。

ただし、学習に使われないことと、記録が残らないことは別だ。要約や文字起こしは、会議を開いた側に残る。話したくないことがあるときは、AIのメモが動いていないかを、はじめに聞いてよい。ほかのサービスは[AIの学習に使われるかの一覧](/ja/ai-training)にまとめている。

## まとめ

40分で足りる人は、無料のままでよい。週に何度も長く話すなら、会議を開く人だけがプロを契約する。会社でTeamsやMeetを使っているなら、選び直す理由になるのは、会議の質よりも、追加料金のないAIと電話だ。

どの使い方でも、今日できることが一つある。Zoomのアプリを開いて、更新が残っていないかを確かめることだ。2026年の夏に見つかった欠陥は、更新していれば塞がっている。
