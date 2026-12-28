---
service: "LINE"
title: "閉じたトークと、数えきれない出口 — 国内1億人が使うLINEで、2026年に問われたのは中身ではなく縁だった"
description: "2025年12月末に国内の月間利用者が1億人を超えたLINE。1対1と小さなグループのトークは運営にも読めない形で暗号化され、1日数百億件のメッセージをHBaseとKafkaが運ぶ。その一方で2026年は、提携先が作ったゲームからの約803万件の外部送信で総務省の行政指導を受け、12月には同じ会社の9つのアプリの設定不備も公表された。NAVERとのシステム分離、有料になった送信取消・編集・予約、トークに入ってきたAI「Agent i」までを、公開情報から解剖する。"
lead: "LINEの守りを語るとき、注目されるのはいつもトークの中身だ。中身は暗号化され、会社にも読めない。ところが、2023年から続いた問題で漏れたのは、トークの中身ではなかった。利用者を見分ける番号、使った履歴、そして外の会社へつながる道のほうだった。2026年、会社は韓国NAVERとの長い分離作業の完了を報告し、その10日後に別の件で行政指導を受けた。1億人の連絡網で難しいのは、鍵をかけることより、出口を数え切ることなのかもしれない。"
category: consumer-app
tags: [messaging, encryption, privacy, mobile-app, advertising, subscription, kafka, ai-agent]
publishedAt: "2026-12-22"
updatedAt: "2026-12-28"
lastVerified: "2026-12-22"
expires:
  - date: "2027-01-15"
    claim: "カカクコムの買収合戦を「12月28日の時点で決着はついていない」と書いている。結果か期限の延長を確かめて書き直す"
  - date: "2027-02-28"
    claim: "LINEヤフーの業績とLYPプレミアムの会員数は2026年度第2四半期（11月5日発表）が最新。第3四半期の決算で差し替える"
  - date: "2027-02-28"
    claim: "プレミアムブロックと「あなたを追加したユーザー」はLINEラボで無料で試せる段階。正式な提供（今冬以降、LYPプレミアムの特典）が始まったら書き直す"
  - date: "2027-03-31"
    claim: "12月4日に公表した9アプリの外部送信について、対象者数と行政の対応はまだ示されていない"
serviceUrl: "https://line.me/"
vendor: "LINEヤフー株式会社"
origin: "JP"
heroTheme: "line"
scores: { product: 4.5, ux: 3.5, tech: 4.5, business: 4.5 }
techStack:
  - layer: "メッセージの暗号化"
    name: "Letter Sealing (end-to-end encryption)"
    confidence: confirmed
    evidence: "公式の暗号化状況レポート（2025年）に、1対1と50人以下のグループのトーク、1対1の通話を対象とする端末間の暗号化だと明記"
    evidenceUrl: "https://www.lycorp.co.jp/ja/privacy-security/security/transparency/encryption-report/2025/"
  - layer: "通信の暗号化"
    name: "TLS 1.2 / 1.3"
    confidence: confirmed
    evidence: "同じレポートに、通信の標準はTLSで、1.2と1.3に対応し、鍵交換はDHEかECDHEだとある"
    evidenceUrl: "https://www.lycorp.co.jp/ja/privacy-security/security/transparency/encryption-report/2025/"
  - layer: "イベントの受け渡し"
    name: "Apache Kafka"
    confidence: confirmed
    evidence: "公式技術ブログ（2026-07-27）が、毎秒最大100万件を受けるトピックに端末間と同じ考え方の暗号化を加えた経緯を説明している"
    evidenceUrl: "https://techblog.lycorp.co.jp/en/applying-e2ee-to-apache-kafka-in-line-app"
  - layer: "メッセージの保存"
    name: "Apache HBase / Redis / YugabyteDB"
    confidence: confirmed
    evidence: "LINE Platformのメッセージング担当の募集要項が、開発環境としてRedis、HBase、YugabyteDBを挙げている"
    evidenceUrl: "https://www.lycorp.co.jp/ja/recruit/career/job-categories/ly00093/"
  - layer: "サーバーの言語"
    name: "Java / Kotlin / Scala (Spring Framework)"
    confidence: confirmed
    evidence: "同じ募集要項が、Java、Kotlin、Scala、Spring Frameworkを挙げている"
    evidenceUrl: "https://www.lycorp.co.jp/ja/recruit/career/job-categories/ly00093/"
  - layer: "動かす場所"
    name: "Kubernetes on private cloud (Flava / Verda)"
    confidence: confirmed
    evidence: "同じ募集要項が、Kubernetesと自社のプライベートクラウド（Flava / Verda）を挙げている"
    evidenceUrl: "https://www.lycorp.co.jp/ja/recruit/career/job-categories/ly00093/"
  - layer: "トークの中のAI"
    name: "Gemini Enterprise Agent Platform / OpenAI API"
    confidence: likely
    evidence: "テクノエッジ（2026-12-07）が、「お願い」機能が使うAPIとして両者を挙げている。当サイトは公式の文書では確認していない"
    evidenceUrl: "https://www.techno-edge.net/article/2026/12/07/5924.html"
sources:
  - label: "LINEヤフー: LINEの国内月間利用者数が1億ユーザーを突破（2026-01-29）"
    url: "https://www.lycorp.co.jp/ja/news/release/020058/"
    accessedAt: "2026-12-22"
  - label: "LINEヤフー: LINE暗号化状況レポート（2025年）"
    url: "https://www.lycorp.co.jp/ja/privacy-security/security/transparency/encryption-report/2025/"
    accessedAt: "2026-12-22"
  - label: "LINEヤフー技術ブログ: LINEアプリのApache KafkaへのE2EEの適用（2026-07-27、英語）"
    url: "https://techblog.lycorp.co.jp/en/applying-e2ee-to-apache-kafka-in-line-app"
    accessedAt: "2026-12-22"
  - label: "LINEヤフー: メッセージングバックエンドエンジニアの募集要項"
    url: "https://www.lycorp.co.jp/ja/recruit/career/job-categories/ly00093/"
    accessedAt: "2026-12-22"
  - label: "総務省: LINEヤフー株式会社に対する措置（指導）（2026-07-31）"
    url: "https://www.soumu.go.jp/menu_news/s-news/01kiban18_01000286.html"
    accessedAt: "2026-12-22"
  - label: "LINEヤフー: 総務省からの行政指導を踏まえた再発防止策及び進捗状況（2026-07-21更新）"
    url: "https://www.lycorp.co.jp/ja/privacy-security/recurrence-prevention/mic/"
    accessedAt: "2026-12-22"
  - label: "ITmedia Mobile: LINEヤフーの個人情報の流出（2023-11-27）"
    url: "https://www.itmedia.co.jp/mobile/amp/2311/27/news128.html"
    accessedAt: "2026-12-22"
  - label: "ScanNetSecurity: LINEヤフー委託先への不正アクセスの調査結果（2024-02-26）"
    url: "https://scan.netsecurity.ne.jp/article/2024/02/26/50631.html"
    accessedAt: "2026-12-22"
  - label: "共同通信（OANDA掲載）: LINE、システムの分離完了（2026-04-17）"
    url: "https://www.oanda.jp/lab-education/market_news/kn_2026041701001090/"
    accessedAt: "2026-12-22"
  - label: "Impress Watch: 一部アプリの利用者情報が外部の広告効果測定サービスに送信（2026-12-07）"
    url: "https://www.watch.impress.co.jp/docs/news/2162494.html"
    accessedAt: "2026-12-22"
  - label: "Impress Watch: LINEの送信取消が1時間以内に（2025-11-08）"
    url: "https://www.watch.impress.co.jp/docs/news/2061611.html"
    accessedAt: "2026-12-22"
  - label: "gori.me: メッセージ編集が10月20日からLYPプレミアムの特典に（2026-10-07）"
    url: "https://gori.me/line/line-news/171019"
    accessedAt: "2026-12-22"
  - label: "ケータイ Watch: メッセージ予約がLYPプレミアムの特典に（2026-12-10）"
    url: "https://k-tai.watch.impress.co.jp/docs/news/2163507.html"
    accessedAt: "2026-12-22"
  - label: "Impress Watch: LINEヤフーの2026年度第2四半期決算（2026-11-06）"
    url: "https://www.watch.impress.co.jp/docs/news/2154114.html"
    accessedAt: "2026-12-22"
  - label: "LINEヤフー: 2026年3月期 決算短信（2026-05、PDF）"
    url: "https://www2.jpx.co.jp/disc/46890/140120260507518938.pdf"
    accessedAt: "2026-12-22"
  - label: "Impress Watch: LINE 15周年の発表（2026-07-02）"
    url: "https://www.watch.impress.co.jp/docs/news/2121989.html"
    accessedAt: "2026-12-22"
  - label: "LINEヤフー: Agent i in chatの発表（2026-07-02）"
    url: "https://www.lycorp.co.jp/ja/news/release/020594/"
    accessedAt: "2026-12-22"
  - label: "Web担当者Forum: 「お願い」機能の提供開始（2026-12-08）"
    url: "https://webtan.impress.co.jp/n/2026/12/08/53731"
    accessedAt: "2026-12-22"
  - label: "テクノエッジ: 「@Agent i」と呼ぶとAIが会話に参加（2026-12-07）"
    url: "https://www.techno-edge.net/article/2026/12/07/5924.html"
    accessedAt: "2026-12-22"
  - label: "AIエージェントナビ: Agent iを非表示にする設定と消せない所（2026-12-11更新）"
    url: "https://aiagent-navi.com/generation-ai/line-ai-agent-i-hide/"
    accessedAt: "2026-12-22"
  - label: "LINEヤフープライバシーポリシー（2026-10-15改定）"
    url: "https://www.lycorp.co.jp/ja/company/privacypolicy/"
    accessedAt: "2026-12-22"
  - label: "総務省 利用者情報ワーキンググループ: LINEヤフーの2026年度ヒアリングシート（PDF）"
    url: "https://www.soumu.go.jp/main_content/001087571.pdf"
    accessedAt: "2026-12-22"
  - label: "LINEヤフー プレスリリース: 「プレミアムブロック」と「あなたを追加したユーザー」をLINEラボで提供（2026-12-01）"
    url: "https://www.lycorp.co.jp/ja/news/release/020970/"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: LINE「プレミアムブロック」、正式提供は今冬以降でLYPプレミアムの特典に（2026-12-01）"
    url: "https://www.watch.impress.co.jp/docs/news/2160752.html"
    accessedAt: "2026-12-23"
  - label: "総務省: 令和7年度 情報通信メディアの利用時間と情報行動に関する調査報告書（2026-06-26公表、PDF）"
    url: "https://www.soumu.go.jp/main_content/001079136.pdf"
    accessedAt: "2026-12-23"
  - label: "アプリオ: LYPプレミアムの解約と、使えなくなるもの"
    url: "https://appllio.com/lyp-premium-cancellation"
    accessedAt: "2026-12-23"
  - label: "The社史: カカクコムの買収争奪戦（2026年）"
    url: "https://the-shashi.com/tse/2371/decisions/buyout-battle-2026/"
    accessedAt: "2026-12-28"
  - label: "coki: カカクコム争奪戦、LINEヤフー陣営が1株3,850円を提示（2026-12-25）"
    url: "https://coki.jp/article/column/104358/"
    accessedAt: "2026-12-28"
  - label: "商事法務 CODE: カカクコムのTOBの経過（2026年12月）"
    url: "https://code.shojihomu.jp/document/01a273e1ba7b1ff364ac5a2a"
    accessedAt: "2026-12-28"
aiTraining:
  plans:
    - name: "友だちとのトークの履歴"
      use: none
    - name: "Agent iに入力した内容"
      use: none
  note: "会社の発表と、総務省への2026年度の回答による（回答は「現時点で」としている）。一方、プライバシーポリシーは、文章などを作るサービスの入力をモデルの開発・改善に使うことを目的に挙げており、断る方法の説明は見つからなかった。"
  sourceUrls:
    - "https://www.lycorp.co.jp/ja/news/release/020594/"
    - "https://www.soumu.go.jp/main_content/001087571.pdf"
    - "https://www.lycorp.co.jp/ja/company/privacypolicy/"
incidents:
  - date: "2026-07-31"
    kind: "leaked"
    via: "Treenod（LINEゲームの提携先）"
    summary: "「LINEゲーム」のアプリの1つから、利用者を見分ける番号などが、承認も通知もないまま外部の会社へ約4年間送られていた。件数は約803万件。総務省が行政指導をした。"
    sourceUrls:
      - "https://www.soumu.go.jp/menu_news/s-news/01kiban18_01000286.html"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "LYPプレミアム スタンダード", monthly: 508, inApp: { monthly: 650 } }
    - { name: "LYPプレミアム with Netflix", monthly: 890 }
  note: "LINEのトークと通話は無料。月290円のライトもあるが、メッセージの編集や予約は使えない。"
  sourceUrls:
    - "https://k-tai.watch.impress.co.jp/docs/news/2163507.html"
cancellation:
  plan: "LYPプレミアム"
  ends: varies
  refund: none
  note: "ウェブで入った人は、手続きが終わった時点で特典が止まる。請求は毎月1日なので、月末にやめる。アプリの中から入った人は、有効期限まで使える。どちらも、アルバムの動画は30日後に消える。"
  sourceUrls:
    - "https://appllio.com/lyp-premium-cancellation"
---

家族への「着いたよ」も、店の予約も、学校の連絡も、同じ緑のアプリを通る。LINEは、使うかどうかを選ぶ道具というより、使っている前提で物事が進む土台になった。土台になったものは、便利さよりも、壊れ方と漏れ方で評価される。この記事は、LINEが何を閉じ、どこが開いていたのかを、2026年の出来事から見る。

## サービス解説

LINEは、1対1やグループで文字、スタンプ、写真、通話をやり取りする無料のアプリだ。その周りに、店や自治体が使う公式アカウント、ニュース、買い物、[PayPay](/ja/articles/paypay)とつながる支払い、マンガや音楽が並ぶ。

:::fact
LINEは2011年6月23日に始まった。LINEヤフーの発表（2026年1月29日）によれば、国内の月間利用者は2025年12月末に1億人を超えた。スマートフォンに結び付いたアカウントを持ち、1か月に一度でもLINEを起動したiOSとAndroidの利用者を数えた値だ。

総務省が同じ2025年12月に13〜79歳の1,800人に聞いた調査では、92.9%がLINEを使っていた。30代は97.9%、いちばん低い70代でも77.8%だ。
:::

:::fact
運営するLINEヤフーは、旧LINEと旧ヤフーなどが一緒になった会社だ。2026年3月期の決算短信によれば、売上収益は2兆363億円（前年比6.2%増）、調整後EBITDAは4,966億円。内訳は、広告が中心のメディア事業が7,351億円、買い物のコマース事業が8,576億円、PayPayなどの戦略事業が4,457億円で、伸びたのは30.6%増の戦略事業だった。
:::

15周年にあたる2026年7月、会社はLINEを「買う」と「頼む」の入口に広げる計画を示した。

:::fact
Impress Watch（2026年7月2日）によれば、記念の催しで発表されたのは、グループの3億点以上の商品を扱うショッピングタブ（9月の正式版を予定）、LINEとPayPayのアカウント連携、LINEとヤフーのサービスをまたぐAI「Agent i」の3つが柱だった。
:::

:::pull
鍵はかかっていた。問われたのは、鍵のかかった部屋から外へ出る廊下が、何本あるかだった。
:::

::scorecard

## UX分析

無料で使える範囲は広い。ただこの1年あまり、「送ったあと」の操作が、少しずつ有料の側へ移っている。

- **取り消しの時間が短くなった**。2025年11月7日から、無料で送信を取り消せるのは送ってから1時間までになった。有料会員は最大7日。
- **書き直しは有料になった**。送ったメッセージの編集は、試験提供の「LINEラボ」では無料で使えたが、2026年10月20日からLYPプレミアムの特典になった。直せるのは送ってから15分以内。
- **予約も有料になった**。メッセージの予約も、同じ道をたどって12月9日に特典へ移った。
- **ブロックにも有料の段ができる**。LINEヤフーは2026年12月1日、「プレミアムブロック」を発表した。ふつうのブロックと違い、相手の友だちリストから自分の名前とアイコンが消える。自分を友だちに追加した人の一覧を見る機能とあわせて、12月2日からLINEラボで無料で試せるようにし、正式に始まるとLYPプレミアムの特典になる。
- **対象は上のプランだけ**。月290円のライトプランでは、編集も予約も使えない。

:::fact
発表とImpress Watch（2026年12月1日）によれば、プレミアムブロックをしても、それまでのトークや履歴は相手の側から消えない。相手のLINEが古い版（スマートフォンは26.6.0、PCは26.2.0より前）だと、名前が残って見えることがある。正式な提供は「今冬以降」で、月508円のスタンダードプランなどが対象になる。解約すると、30日後にふつうのブロックへ変わる。
:::

:::fact
gori.me（2026年10月7日）とケータイ Watch（12月10日）によれば、編集と予約が使えるのは「スタンダードプラン」と「with Netflix」。スタンダードは、Webから申し込むと月508円、アプリからだと月650円。with Netflixは月890円から。予約は、契約がないまま指定の時刻になると、画面に残っていても送られない。
:::

:::guess
どれも、相手との関係で「しまった」と思ったときに効く機能だ。まず無料で配って便利さを覚えてもらい、期間を区切って有料に移す。広告を増やすのに比べれば穏やかな稼ぎ方だが、失敗を取り消す力に値段が付いたとも言える。連絡網としてほぼ全員が使っているから、別のアプリへ移る理由にはなりにくいと会社は見ているとみられる。
:::

### 会話に入ってきたAI

:::fact
2026年12月7日、トークの中で「@Agent i」と呼ぶとAIが答える「お願い」機能が始まった。Web担当者Forumとテクノエッジによれば、直近最大300件のテキストのメッセージを読んで答え、質問と回答はトークの全員に見える。呼ばれたときだけ動き、オープンチャットや公式アカウントとのトークでは使えない。テクノエッジは、使っているAIとしてGoogleのGemini Enterprise Agent PlatformとOpenAIのAPIを挙げている。
:::

:::fact
AIエージェントナビ（2026年12月11日更新、公式ヘルプを確認した記事）によれば、使う人は初めに情報の利用に同意する。入力欄の横のアイコンは30日間隠せるが、完全に消す設定は公式ヘルプに書かれていない。同じトークの誰かが呼んだ場合の回答を、自分の設定で止める方法も書かれていない。
:::

:::guess
同意するのは呼んだ人で、読まれるのは全員のメッセージだ。1対1で交わした言葉が、相手の一声でAIへ渡ることになる。端末の間で暗号化していても、受け取った側の端末は中身を読める。そこから外へ出すかどうかは、もともと相手しだいだった。AIの機能は、その昔からの弱点を、押しやすいボタンに変えたと読める。
:::

## 技術構成

::techstack

LINEの中心にあるのは、届いた文字を途切れさせずに配り続ける仕組みだ。

:::fact
メッセージングの担当者の募集要項によれば、LINEの基盤は1日に数百億件のメッセージと、数億人の利用者を支える。開発環境には、Java、Kotlin、Scala、保存のRedis、HBase、YugabyteDB、受け渡しのKafka、自社のプライベートクラウドの上のKubernetesが並ぶ。
:::

:::fact
トークの中身を守るのは「Letter Sealing」という端末の間の暗号化だ。公式の暗号化状況レポートによれば、1対1と50人以下のグループの文字、位置情報、写真や動画などと、1対1の通話が対象で、2021年からはすべての地域で初めから有効になり、手動で切ることもできない。写真や動画への適用は2024年11月に全利用者へ行き渡った。対象にならないのは、グループ通話、オープンチャット、公式アカウントとのトーク、アルバム、ボットが入ったトークなど。AppleやGoogleのクラウドに取ったバックアップは、この暗号化がかかっていない状態で保存される。
:::

:::fact
運ぶ途中の守りも足している。公式技術ブログ（2026年7月27日）によれば、端末の間の暗号化とは別に、社内でメッセージの情報を受け渡すKafkaの中でも、送る側から受け取る側まで中身を暗号化したままにした。毎秒最大100万件が流れるトピックで、1%、10%、50%、100%と2週間ほどかけて広げ、障害は起きなかった。サーバー1台あたりの負荷の増加は、計測では約1%以下だったという。
:::

:::guess
端末の間で暗号化してあるのに、社内の通り道でも暗号化を重ねるのは、中身よりも、誰が誰にいつ送ったかという周りの情報を守るためだとみられる。運営に見えるのはそこだけで、見えるものは漏れうる。次の章で見る事案は、どれもこの「周りの情報」の側で起きている。
:::

## 中身ではなく、縁から漏れた

2023年からの出来事を並べると、破られたのはトークの暗号ではなく、ほかの会社との境目だったことが分かる。

:::fact
2023年11月27日、LINEヤフーは、社内のシステムへの不正アクセスで利用者の情報30万2,569件などが漏えいしたと公表した。含まれていたのは、利用者を見分ける内部の番号に結び付いたサービスの利用履歴などで、トークの内容は含まれないとしている。原因は、関係会社のNAVER Cloudが仕事を頼んでいた会社のPCが、マルウェアに感染したこと。NAVER Cloudと旧LINEは社員の認証の仕組みを共有しており、そこを通って入られた。
:::

:::fact
総務省は2024年3月5日と4月16日に行政指導を行い、NAVERとの共通のシステムの分離を含む管理体制の強化を求めた。LINEヤフーの報告（2026年7月21日更新）によれば、自社のシステムと認証の分離は2025年3月末に、国内外の子会社の分離とNAVERの技術の利用の終了は2026年3月末に終えた。残っていたデータの削除は6月末に終わり、7月に最終報告を出した。
:::

2年余りの作業に区切りを付けた報告から10日後、別の道についての指導が出た。

:::fact
総務省は2026年7月31日、LINEヤフーに文書で行政指導を行った。「LINEゲーム」のアプリの1つで、開発と運営を受け持つ提携先のTreenodが、広告の分析のために、LINEヤフーの承認も利用者への通知もないまま、利用者を見分ける番号などを外部の会社へ送っていた。期間は2022年5月25日から2026年4月3日までの約4年間、件数は約803万件で、うち国内の利用者は約752万件。
:::

:::fact
12月4日には、同じ会社の「Yahoo! JAPAN」側のアプリでの外部送信を公表した。Impress Watchによれば、iPhone版などの[Yahoo!メール](/ja/articles/yahoo-mail)のウィジェットからメールを開くと件名や送信者が、9つのアプリでは特定のリンクから移ったときにログイン用の情報が、広告の効果を測る外部のサービスへ送られていた。最も長いもので2019年10月から約7年に及ぶ。社内の点検で見つかり、送信は止めた。不正アクセスではなく設定の不備だとし、影響を受けた人数は公表していない。LINEのアプリは、この9つに含まれない。
:::

:::guess
3件に共通するのは、悪意のある侵入かどうかではなく、外の会社へつながる道を、会社が数え切れていなかったことだとみられる。委託先の先の会社、提携先が入れた分析の部品、広告の計測の設定。どれも、作った時点では普通の仕事だった。12月の件が自社の点検で見つかったことは、数え直しが進んでいる表れとも読めるし、7年間数えていなかった表れとも読める。
:::

## ビジネスモデル

トークは無料のまま、稼ぎは三方向から来る。店が払う公式アカウント、利用者が払うLYPプレミアム、そして買い物と支払いだ。

:::fact
決算短信によれば、公式アカウントなどの「アカウント広告」の売上は、2026年3月期に前年同期比15.3%増えた。お金を払うアカウントが増え、送った数に応じた料金も伸びたためとしている。Impress Watch（2026年11月6日）によれば、一部の企業の公式アカウントには、11月からAIが応対する機能を広げるという。
:::

:::fact
同じ記事によれば、LYPプレミアムの直接の会員は1,090万人。数え方を変え、LINE MUSICとライトプランの会員を含めた値だ。編集や予約が使えるスタンダードの会員は727万人で、3か月前の667万人から60万人増え、売上は前年同期より27.2%伸びた。
:::

:::guess
公式アカウントは、店が客に届く道を売る商売だ。1億人が使うからこそ値段が付く。そこへAIの応対が入ると、会社は「届ける数」だけでなく「答える数」でも料金を取れるようになると推測される。その一方で、店との会話は端末の間の暗号化の対象外だ。中身を読めることが、AIの応対を可能にしている。閉じたトークで信頼を集め、開いたトークで稼ぐ。この二つを同じアプリの中で見分けられるようにすることが、これからの説明の仕事になるとみられる。
:::

### 食べログの会社を買いに行く

LINEヤフーは2026年、「どの店に行くか」を調べる場所まで手に入れようとしている。相手は[食べログ](/ja/articles/tabelog)と価格.comを運営するカカクコムだ。

:::fact
5月、投資会社EQT側が1株3,000円でカカクコムの株の買い集め（TOB）を始めた。LINEヤフーはベインキャピタルと組んで、より高い値段を示して対抗した。10月26日には3,700円まで上げたが（The社史）、12月11日、カカクコムの取締役会は3,750円に上げたEQT側への応募を株主に勧め、LINEヤフー側の案の検討を終えた。LINEヤフー側は12月23日、3,850円を新しく示した（coki）。翌24日には、19.52%を持つ株主のオアシスが、3,850円以上でLINEヤフー側に応じる契約を結んだ（商事法務の「CODE」）。12月28日の時点で、決着はついていない。
:::

:::guess
LINEには、店が客に送るトークと、支払いのPayPayがある。足りないのは、まだ行ったことのない店を探す場所だ。食べログが加われば、探す、予約する、払う、また来てもらう、までが1つの会社の中でつながるとみられる。使う側にとっては便利になる一方で、どの店に行ったかという記録も同じ会社に集まる。
:::

LINEを使うのをやめる、という選択は、多くの人にとって現実的ではない。だからこそ、見るべきなのは暗号の有無だけではない。どのトークが閉じていて、どのトークが開いているか。AIを呼ぶと何が渡るか。バックアップはどこに、どんな形で残るか。どれも公式の文書に書かれているが、アプリの画面から自然に目に入るとは言いにくい。1億人の土台に次に求められるのは、新しい鍵よりも、部屋の見取り図のほうだろう。
