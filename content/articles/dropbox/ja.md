---
service: "Dropbox"
title: "同じPlusが年14,400円にも19,200円にもなる — Dropboxの買い方と、2027年に終わる機能"
description: "Dropboxは、登録者が7億人を超えるファイルの保管と同期のサービスだ。無料の2GBと3台の壁、申し込む場所で年4,800円変わる料金、2026年8月に約5,000のアカウントに他人が入った経緯と備え、2027年2月のDashの終了、ファイルがAIの学習に使われるかまで、公開情報から分析する（2026年12月23日時点）。"
lead: "ブラウザで1年分を払えば14,400円のPlusが、iPhoneの中で毎月払うと19,200円になる。2026年8月には、別の会社の会員サイトを通って約5,000のアカウントに他人が入った。2027年にはAIの道具Dashが終わり、規約も変わる。損をしない買い方と、ファイルをなくさず守る使い方をまとめた。"
category: productivity
tags: [subscription, cloud, rust, data-center, collaboration]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-12"
    claim: "毎月払いの人は、この日から順にDashを使えなくなる。終わり方の案内が変わっていないか確かめる"
  - date: "2027-02-12"
    claim: "Dashが終わる日。終わったあとの新しい画面が日本でも使えるようになったかを確かめて書き直す"
  - date: "2027-03-31"
    claim: "iPhoneの中の料金（Simple 900円、Plus 1,600円）と、ブラウザでの年払いの料金が変わっていないか確かめる"
serviceUrl: "https://www.dropbox.com/"
vendor: "Dropbox, Inc."
origin: "US"
heroTheme: "dropbox"
scores: { product: 4.0, ux: 4.0, tech: 4.5, business: 3.5 }
techStack:
  - layer: "ファイルの置き場所"
    name: "Magic Pocket"
    confidence: confirmed
    evidence: "自社のデータセンターで動く保管の仕組みとして、技術ブログに書かれている"
    evidenceUrl: "https://dropbox.tech/infrastructure/seventh-generation-server-hardware"
  - layer: "サーバーとディスク"
    name: "AMD EPYC / SMR HDD"
    confidence: confirmed
    evidence: "技術ブログに、採用したCPUと、99%以上がSMRのディスクであることが書かれている"
    evidenceUrl: "https://dropbox.tech/infrastructure/seventh-generation-server-hardware"
  - layer: "同期の仕組み"
    name: "Rust"
    confidence: confirmed
    evidence: "技術ブログに、PythonからRustへ作り直したとある"
    evidenceUrl: "https://dropbox.tech/infrastructure/rewriting-the-heart-of-our-sync-engine"
  - layer: "外の会社のAI"
    name: "OpenAI"
    confidence: confirmed
    evidence: "プライバシーポリシーの説明で、情報を渡す先の一覧に載っている"
    evidenceUrl: "https://help.dropbox.com/ja-jp/security/privacy-policy-faq"
  - layer: "外のクラウド"
    name: "Amazon Web Services / Google Cloud"
    confidence: confirmed
    evidence: "同じ一覧に、Amazon Web ServicesとGoogleが載っている"
    evidenceUrl: "https://help.dropbox.com/ja-jp/security/privacy-policy-faq"
sources:
  - label: "Dropbox: 2026年7〜9月期の決算（2026-11-05、英語）"
    url: "https://www.morningstar.com/news/business-wire/20261105521246/dropbox-announces-third-quarter-2026-results"
    accessedAt: "2026-12-23"
  - label: "The Next Web: 創業者の退任と後任（2026-05-26、英語）"
    url: "https://thenextweb.com/news/dropbox-ceo-drew-houston-steps-down-ashraf-alkarmi"
    accessedAt: "2026-12-23"
  - label: "Dropbox公式ヘルプ: つなげる機械の数"
    url: "https://help.dropbox.com/ja-jp/account-access/computer-limit"
    accessedAt: "2026-12-23"
  - label: "Dropbox公式ヘルプ: 消したファイルを戻せる期間"
    url: "https://help.dropbox.com/ja-jp/account-settings/data-retention-policy"
    accessedAt: "2026-12-23"
  - label: "Dropbox公式ヘルプ: Dropbox Simple（英語）"
    url: "https://help.dropbox.com/plans/dropbox-simple"
    accessedAt: "2026-12-23"
  - label: "LUFT: Dropboxの日本円の料金"
    url: "https://www.luft.co.jp/media/dropbox-pricing-plans/"
    accessedAt: "2026-12-23"
  - label: "App Store: Dropbox（アプリの中の料金）"
    url: "https://apps.apple.com/JP/app/id327630330"
    accessedAt: "2026-12-23"
  - label: "PricingSaaS: Dropboxの料金とその変化（2026-10-26時点、英語）"
    url: "https://pricingsaas.com/companies/dropbox"
    accessedAt: "2026-12-23"
  - label: "BleepingComputer: Lenovoの会員サイトを通した不正なログイン（2026-09-02、英語）"
    url: "https://bleepingcomputer.com/news/security/dropbox-accounts-breached-through-lenovo-email-verification-flaw"
    accessedAt: "2026-12-23"
  - label: "9to5Mac: 不正なログインの範囲と会社の説明（2026年9月、英語）"
    url: "https://9to5mac.com/2026/09/01/dropbox-login-breach-seemingly-caused-by-egregious-authentication-failure/"
    accessedAt: "2026-12-23"
  - label: "Dropbox公式ヘルプ: 利用規約とプライバシーポリシーの改定（2027-01-01から）"
    url: "https://help.dropbox.com/ja-jp/security/terms-service-privacy-policy"
    accessedAt: "2026-12-23"
  - label: "Dropbox公式ヘルプ: Dashの終了（2027-02-12、英語）"
    url: "https://help.dropbox.com/installs/dash-deprecation"
    accessedAt: "2026-12-23"
  - label: "Dropbox公式ヘルプ: 新しい画面とAIの扱い（2026-12-22更新、英語）"
    url: "https://help.dropbox.com/installs/dropbox-new-experience"
    accessedAt: "2026-12-23"
  - label: "Dropbox公式ヘルプ: Dropbox Passwordsの終了（2025-10-28）"
    url: "https://help.dropbox.com/ja-jp/installs/dropbox-passwords-discontinuation"
    accessedAt: "2026-12-23"
  - label: "Dropbox公式ヘルプ: プライバシーポリシーの説明（2024-04-08更新）"
    url: "https://help.dropbox.com/ja-jp/security/privacy-policy-faq"
    accessedAt: "2026-12-23"
  - label: "Dropboxの技術ブログ: 7世代目の自社サーバー（2025-07-02、英語）"
    url: "https://dropbox.tech/infrastructure/seventh-generation-server-hardware"
    accessedAt: "2026-12-23"
  - label: "Dropboxの技術ブログ: 同期の仕組みの作り直し（2020-03-09、英語）"
    url: "https://dropbox.tech/infrastructure/rewriting-the-heart-of-our-sync-engine"
    accessedAt: "2026-12-23"
  - label: "StockStory: 2026年7〜9月期の決算説明会の要点（英語）"
    url: "https://stockstory.org/us/stocks/nasdaq/dbx/news/earnings-call/dbx-q3-2026-deep-dive-ai-initiatives-and-tigris-acquisition-shift-growth-narrative"
    accessedAt: "2026-12-23"
  - label: "Dropboxヘルプ: 個人用プランのキャンセルと変更"
    url: "https://help.dropbox.com/ja-jp/billing/cancel-subscription"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "保管した文書とその付随情報（Dropbox自身のモデル）"
      use: always
  note: "検索の改善や文書の要約のための自社のモデルを、利用者の文書とメタデータで学習させることがあると説明している。学習だけを断る方法は書かれていない。OpenAIなど外の会社のAIに送った内容は、その会社の学習には使われないとしている"
  sourceUrls:
    - "https://help.dropbox.com/ja-jp/security/privacy-policy-faq"
    - "https://help.dropbox.com/installs/dropbox-new-experience"
incidents:
  - date: "2026-09-01"
    kind: "takeover"
    via: "Lenovoの会員サイト（Lenovo ID）"
    summary: "Lenovoの会員サイトの本人確認の穴を使って、8月4日から21日に約5,000のアカウントへ他人が入り、そのうち約1,500ではファイルを持ち出した。Dropboxのパスワードは破られていない。"
    advice: "設定で、つながっている機械とブラウザを確かめ、覚えのないものを切る。2段階の確認を有効にする。"
    sourceUrls:
      - "https://bleepingcomputer.com/news/security/dropbox-accounts-breached-through-lenovo-email-verification-flaw"
      - "https://9to5mac.com/2026/09/01/dropbox-login-breach-seemingly-caused-by-egregious-authentication-failure/"
upcoming:
  - date: "2027-01-01"
    kind: "terms"
    title: "利用規約とプライバシーポリシーが変わる"
    summary: "改定した利用規約とプライバシーポリシーが効力を持つ。多くの人には、いまの扱いを分かりやすく書き直すもので、データの使い方は変わらないと説明している。"
    sourceUrls:
      - "https://help.dropbox.com/ja-jp/security/terms-service-privacy-policy"
  - date: "2027-02-12"
    kind: "ending"
    title: "AIの検索の道具「Dash」が終わる"
    summary: "会社の中の情報をまとめて探すDropbox Dashが終わり、検索の索引と会話の履歴が消される。毎月払いの人は、1月12日から2月12日の間の更新日に使えなくなる。"
    advice: "会話の履歴を残したい人は、2月12日までにDropboxのサポートへ頼む。Dropboxに置いたファイルは、そのまま残る。"
    sourceUrls:
      - "https://help.dropbox.com/installs/dash-deprecation"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Plus", yearly: 14400, inApp: { monthly: 1600, yearly: 15400 } }
    - { name: "Professional", yearly: 24000 }
  note: "無料は2GBで、つなげる機器は3台まで。アプリの中では、500GBで月900円のSimpleも選べる。"
  sourceUrls:
    - "https://www.luft.co.jp/media/dropbox-pricing-plans/"
    - "https://apps.apple.com/JP/app/id327630330"
cancellation:
  plan: "個人の有料プラン"
  ends: period-end
  refund: none
  note: "支払いの期間の最後の日まで使え、そのあと2GBのBasicになる。超えていると同期や共有が止まり、そのままだとファイルを消されることがあるので、やめる前に移す。App StoreやGoogle Playで入った人は、それぞれのストアでやめる。"
  sourceUrls:
    - "https://help.dropbox.com/ja-jp/billing/cancel-subscription"
---
Dropboxは、パソコンやスマホに入れたファイルを、どの機械からも同じように開けるようにするサービスだ。2007年に始まり、登録者は7億人を超える。片方で直せばもう片方も直る「同期」を、だれでも使える形にして広めた。

いまのDropboxは、大きな変わり目にいる。創業者が社長を退くと決め、AIの道具「Dash」は2027年2月に終わる。2026年の夏には、パソコンの会社の会員サイトを通って、約5,000のアカウントに他人が入り込んだ。この記事では、無料と有料の境目、申し込む場所で変わる料金、不正なログインへの備えを、公開されている情報から見ていく。

## サービス解説

:::fact
登録者は7億人を超える（The Next Web、2026年5月）。このうちお金を払っている人は1,820万人で、2026年7〜9月の売上は6億3,730万ドル（前の年より0.5%増）だった（Dropboxの決算、2026-11-05）。
:::

割り算をすると、お金を払っている人は100人に3人もいない。残りの人は無料の「Basic」を使っている。

| プラン | 容量 | つなげる機械の数 | 消したファイルを戻せる期間 |
| --- | --- | --- | --- |
| Basic（無料） | 2GB | 3台 | 30日 |
| Simple | 500GB | 3台 | 記載なし |
| Plus | 2TB | 制限なし | 30日 |
| Family（6人まで） | 合わせて2TB | 制限なし | 30日 |
| Professional | 3TB | 制限なし | 180日 |

:::fact
台数と戻せる期間、Simpleの容量は、Dropboxの公式のヘルプによる。ほかの容量は、アプリの解説サイトLUFTの記事による。
:::

::scorecard

## 無料の2GBで足りるのは、どんな人か

2GBは、いまのスマホの写真なら数百枚で埋まる。写真の置き場所にするには小さい。書類やメモを、2台か3台の機械で行き来させるだけなら足りる。

3台の壁は、思ったより早く来る。スマホ、家のパソコン、仕事のパソコンで、もう終わりだ。4台目からは、ブラウザで開けばよい。ブラウザで見る分は、台数に入らない。

:::pull
同期は、バックアップではない。片方で消せば、もう片方からも消える。戻せるのは、無料でもPlusでも30日までだ。
:::

ここを取り違えると、大事なファイルをなくす。

- **消してはいけないものは、別の場所にも1つ置く**。外付けのディスクでも、ほかのサービスでもよい。
- **間違えて消したと気づいたら、その日のうちに戻す**。30日を過ぎると、自分では戻せない。
- **仕事で使うなら、180日戻せるProfessionalを考える**。月末や期末に見直して気づく間違いは、30日では間に合わないことがある。

## 同じプランでも、申し込む場所で値段が変わる

:::fact
iPhoneのアプリの中では、Simpleが月900円、Plusが月1,600円か年15,400円、Familyが月2,800円、Professionalが月2,600円だ（App Store、2026年11月時点）。ブラウザから1年分を払うと、Plusは月あたり1,200円、Professionalは月あたり2,000円になる（LUFT）。
:::

| Plusの買い方 | 1年で払う額 | いちばん安い買い方との差 |
| --- | --- | --- |
| ブラウザで1年分 | 14,400円 | 0円 |
| iPhoneで1年分 | 15,400円 | 1,000円 |
| iPhoneで毎月 | 19,200円 | 4,800円 |

Simpleにも気をつけたい。500GBで月900円だから、1年では10,800円になる。あと3,600円を足すと、4倍の容量があり台数の制限もないPlusに届く。スマホの容量が足りなくなって、あわてて押したくなる場面ほど、いったんブラウザを開いて比べるとよい。

:::fact
Simpleは、iPhoneとAndroidのアプリの中でだけ、一部の国で売られている。やめると、支払った期間の終わりに無料のBasicへ戻る（公式のヘルプ）。
:::

## 5,000のアカウントに、他人が入った

:::fact
2026年8月4日から21日にかけて、Dropboxのアカウントに他人が入り込み、一部ではファイルを見たり持ち出したりした。パスワードは破られていない。パソコンの会社Lenovoの会員サイトは、メールアドレスの持ち主かどうかの確かめ方に穴があり、他人のアドレスでも会員になれた。Dropboxは、Lenovoの会員ならその人だと信じて通していた。入られたのは約5,000アカウントで、そのうち約1,500ではファイルを持ち出された（BleepingComputer、9to5Mac）。
:::

Dropboxは、Lenovoを通したログインをすべて切り、いまはDropboxのパスワードも求めるように直した。使ったことがない仕組みから入られたのだから、持ち主に落ち度はない。それでも、自分で確かめられることはある。

- **設定の「セキュリティ」で、つながっている機械とブラウザを見る**。覚えのないものは切る。
- **2段階の確認を有効にする**。パスワードだけの状態より、入り込める道が減る。
- **身分証の写し、契約書、パスワードの一覧は置かない**。どうしても置くなら、ファイルそのものに鍵をかける。

:::guess
別の会社のアカウントで入れる「〇〇でログイン」は、便利なぶん、その会社の確かめ方の弱さまで引き受ける。使う側は、どの会社とつながっているかを知らないことが多い。つなぐ先を増やすほど守りは薄くなると、考えておくのがよいとみられる。
:::

ほかのサービスで公表された漏えいは、[情報は漏れたかの一覧](/ja/incidents)にまとめてある。

## 2027年に変わること

:::fact
2027年1月1日に、利用規約とプライバシーポリシーの改定が効力を持つ。多くの人には、いまの扱いを分かりやすく書き直すもので、データの使い方や渡し方は変わらないと説明している（公式のヘルプ）。
:::

:::fact
会社の中の情報をまとめて探すAIの道具「Dropbox Dash」は、2027年2月12日に終わる。検索の索引や会話の履歴は、そのあと消される。残せるのは会話の履歴だけで、それまでにサポートへ頼む必要がある。毎月払いの人は、1月12日から2月12日の間の更新日に使えなくなる（公式のヘルプ）。
:::

AIの機能は、Dropboxの画面の中に移る。ただし、日本の利用者はまだ待つことになりそうだ。

:::fact
新しい画面を使えるのは、いまのところ、請求先がアメリカ、イギリス、オーストラリアにあり、英語で使っているチームだけだ。AIを使わず、これまでの画面に戻すこともできる（公式のヘルプ）。
:::

パスワードを覚える道具「Dropbox Passwords」も、2025年10月28日に終わっている（公式のヘルプ）。Dropboxの追加の機能は、長く続くとは限らない。頼るのはファイルの置き場所としての基本の機能にとどめると、あとで困りにくい。

## UX分析

- **ふつうのフォルダーと同じように使える**。新しい操作を覚えなくてよい。19年たっても、ここがいちばんの強みだ。
- **リンクを1つ送れば、相手に登録させずに渡せる**。大きなファイルを取引先に送る場面では、いまも手軽だ。
- **無料の人には、狭さがはっきり伝わる**。2GBと3台の壁で、早めに払うか離れるかを選ばせるつくりだ。
- **機能の名前と中身がよく変わる**。Dash、Passwordsのように、始まって数年で終わるものがある。

書類をいっしょに書くなら、[Google Workspace](/ja/articles/google-workspace)や[Notion](/ja/articles/notion)のほうが速い。Dropboxが向くのは、写真、動画、設計図のように、専用のソフトで作ったファイルを、そのままの形で受け渡す仕事だ。

## ファイルは、AIの学習に使われるか

ここは、分けて考える必要がある。

:::fact
Dropboxのプライバシーポリシーの説明（2024年4月8日更新）は、検索の結果を良くしたり、文書を要約したりするための自社のモデルを、利用者の文書とその付随情報で学習させることがあると書いている。このページに、学習だけを断る方法の説明はない。一方、OpenAIなど外の会社のAIに送った内容は、その会社のモデルの学習には使われず、外の会社のサーバーからも消されるとしている（新しい画面の説明）。
:::

中身を外の会社に渡さないことと、自社の機能を良くするために使うことは、別の話だ。気になる人は、見られて困るファイルを、鍵をかけてから置く。[Proton](/ja/articles/proton)のように、運営する会社にも中身が見えないつくりのサービスを選ぶ手もある。ほかのサービスの扱いは、[AIの学習に使われるかの一覧](/ja/ai-training)で比べられる。

## 技術構成

::techstack

Dropboxは、クラウドの大手から離れて、自分の倉庫を持った会社として知られる。

:::fact
2015年に、外の会社に預けていたアメリカの利用者のデータを、自社で運営するデータセンターへ移した。当時の約600PBのうち、90%を超える量だ。いまは数万台のサーバーと数百万台のディスクを動かし、その99%以上に、書き込み方を工夫して多く詰め込むSMRというディスクを使っている（Dropboxの技術ブログ、2025-07-02）。
:::

:::guess
ファイルを預かる商売では、置き場所の費用がもうけを決める。自分で持つと最初にお金がかかるが、量が多ければ1つあたりは安くなる。売上のうち8割が粗利として残っているのは、この選択が効いているからだとみられる。
:::

:::fact
手元の機械で同期を受け持つ部分は、2020年にPythonからRustへ作り直した。4年ほどかけた仕事で、古い仕組みではファイルを動かしたときに同じものだと見分けにくかったことが理由だ。毎日、何百万通りもの場面を機械で試している（Dropboxの技術ブログ、2020-03-09）。
:::

## ビジネスモデル

収入のほとんどは、毎月か毎年の会費だ。

:::fact
2026年7〜9月は、お金を払っている人が1,820万人、1人が1年に払う額は平均138.76ドルだった。売上から原価を引いた割合は80.6%、営業利益の割合は27.5%。手元に残った現金は、3か月で2億5,180万ドルになった（Dropboxの決算）。
:::

よくもうかっているが、伸びてはいない。払っている人は、3か月で2万人しか増えなかった。

:::fact
2026年5月26日、19年間社長を務めた創業者のドリュー・ヒューストンが退くと発表した。引き継ぐのは、2024年11月に入社したアシュラフ・アルカルミで、いまは2人で社長を務める（The Next Web）。10月には、社員の約9%を減らすと決めた。11月5日には、AIを作る会社向けにデータの置き場所を売る「DBX Agent Cloud」を始め、同じ分野のTigris Dataを約3億5,000万ドルで買うと発表した（Dropboxの決算、StockStory）。
:::

:::guess
パソコンやスマホを作るAppleとGoogleとMicrosoftが、自前の置き場所を最初から付けて売っている。個人の客を増やすのは難しく、自分の倉庫と運ぶ技術を、AIを作る会社に売る道を選んだとみられる。個人向けの料金が大きく下がることは、期待しにくい。
:::

使う人にとって大事なのは、会社がすぐに傾く心配は小さいこと、そして新しい機能に力が入るのは、仕事で使うチーム向けだということだ。

## まとめ

スマホの写真をしまう場所を探しているだけなら、まずスマホに付いてくる置き場所を見る。iPhoneならiCloud、AndroidならGoogleだ。はじめからつながっているので、手間が少ない。

Dropboxを選ぶのは、違う会社の機械をまたいで、大きなファイルをそのままの形で行き来させたい人だ。そのときは、ブラウザから1年分を払う。そして、消えて困るものは、もう1か所に置く。
