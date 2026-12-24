---
service: "WhatsApp"
title: "番号を教えなくてもつながれるように — WhatsAppを解剖する"
description: "WhatsAppは世界で月に33億人が使う、無料のメッセージと通話のアプリだ。日本から使う人に向けて、LINEとの違い、電話番号を見せないユーザーネームの予約、乗っ取りを防ぐ設定、月239円のWhatsApp Plus、「最新情報」に入った広告、会話がAIの学習に使われるか、Rustでの作り直しとEUの命令まで、公開情報から分析する（2026年12月23日時点）。"
lead: "海外の人とつながるとき、最初に聞かれるのはLINEではなくWhatsAppだ。そのWhatsAppで、いちばん古い約束が変わろうとしている。電話番号を教えなくても、名前だけで連絡を受けられる。いっぽうで、広告が入り、月239円の有料プランができ、AIのボタンが並んだ。33億人の連絡帳は、静かなままでいられるのか。"
category: consumer-app
tags: [messaging, encryption, privacy, advertising, subscription, rust]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-31"
    claim: "ユーザーネームは順に広がっている途中と書いている。全員が使えるようになったかを確かめて書き直す"
serviceUrl: "https://www.whatsapp.com/"
vendor: "Meta Platforms, Inc."
origin: "US"
heroTheme: "whatsapp"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.0 }
techStack:
  - layer: "写真や動画の検査"
    name: "Rust"
    confidence: confirmed
    evidence: "公式の技術ブログ（2026-01-27）が、約16万行のC++を約9万行のRustに置き換え、すべての利用者に配ったと説明"
    evidenceUrl: "https://engineering.fb.com/2026/01/27/security/rust-at-scale-security-whatsapp/"
  - layer: "サーバー"
    name: "Erlang"
    confidence: likely
    evidence: "Wikipediaが、報道をもとに、Erlangで書かれていると記載"
    evidenceUrl: "https://en.wikipedia.org/wiki/WhatsApp"
  - layer: "会話の暗号化"
    name: "Signal Protocol"
    confidence: likely
    evidence: "EUの報告書を伝える記事が、つなぐ相手のアプリにSignal Protocolと同等の暗号化を求めていると説明"
    evidenceUrl: "https://ppc.land/metas-2026-dma-report-reveals-whatsapp-ads-a-eu200m-fine-and-a-defiant-stance-on-personalized-advertising/"
  - layer: "会話を渡すAIの処理"
    name: "Private Processing"
    confidence: likely
    evidence: "2026年11月の欠陥の解説が、信頼できる専用の機器で動いているかを確かめる仕組みだと説明"
    evidenceUrl: "https://cybersecuritynews.com/whatsapp-android-flaws/"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "WhatsApp Plus", monthly: 239 }
    - { name: "Meta One Core", monthly: 949 }
  note: "メッセージと通話は無料。Meta One Coreには、InstagramとFacebookの有料の機能も入る。"
  sourceUrls:
    - "https://gigazine.net/news/20260916-meta-one"
sources:
  - label: "Wikipedia: WhatsApp（沿革・国ごとの制限・2025〜2026年の出来事）"
    url: "https://en.wikipedia.org/wiki/WhatsApp"
    accessedAt: "2026-12-23"
  - label: "TNW: WhatsApp Plusの試験、利用者33億人、企業向けの売上（2026-04-20）"
    url: "https://thenextweb.com/news/whatsapp-plus-instagram-premium-subscription-meta"
    accessedAt: "2026-12-23"
  - label: "ルフト: WhatsAppとLINEの違い、始め方（2026-09-22時点）"
    url: "https://www.luft.co.jp/media/what-is-whatsapp/"
    accessedAt: "2026-12-23"
  - label: "WhatsApp公式: ユーザーネームのよくある質問"
    url: "https://www.whatsapp.com/usernames-faq?lang=ja"
    accessedAt: "2026-12-23"
  - label: "Cyber Security News: ユーザーネームの予約の始まり（2026-06-29）"
    url: "https://cybersecuritynews.com/whatsapp-username-feature-2/"
    accessedAt: "2026-12-23"
  - label: "MacRumors: 一部の利用者でユーザーネームが有効に（2026-07-17）"
    url: "https://www.macrumors.com/2026/07/17/whatsapp-rolling-out-new-username-feature/"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: Meta Oneと各Plusの日本の料金（2026-09-16）"
    url: "https://gigazine.net/news/20260916-meta-one"
    accessedAt: "2026-12-23"
  - label: "WhatsApp公式: WhatsApp Plusでできること"
    url: "https://www.whatsapp.com/plus?lang=ja"
    accessedAt: "2026-12-23"
  - label: "Meta公式: 「最新情報」タブの広告と、使う情報（2025-06）"
    url: "https://about.fb.com/news/2025/06/helping-you-find-more-channels-businesses-on-whatsapp/"
    accessedAt: "2026-12-23"
  - label: "PPC Land: EUでの広告の開始と、ほかのアプリとの接続（2026年3月の報告書）"
    url: "https://ppc.land/metas-2026-dma-report-reveals-whatsapp-ads-a-eu200m-fine-and-a-defiant-stance-on-personalized-advertising/"
    accessedAt: "2026-12-23"
  - label: "Neowin: EUが、ほかの会社のAIを戻すようMetaに命令（2026-06-10）"
    url: "https://www.neowin.net/news/eu-says-meta-must-restore-rival-chatbots-access-to-whatsapp/"
    accessedAt: "2026-12-23"
  - label: "Meta公式: 生成AIと利用者の情報（2023-09、2025-11-21更新）"
    url: "https://about.fb.com/news/2023/09/privacy-matters-metas-generative-ai-features/"
    accessedAt: "2026-12-23"
  - label: "EFF: 「高度なチャットプライバシー」の本当の働き（2025-09）"
    url: "https://eff.org/deeplinks/2025/09/what-whatsapps-advanced-chat-privacy-really-does"
    accessedAt: "2026-12-23"
  - label: "SecurityWeek: 詐欺の対応中に見つかった欠陥を修正（2026-11-20）"
    url: "https://www.securityweek.com/whatsapp-fixes-flaw-uncovered-while-disrupting-scam-campaign/"
    accessedAt: "2026-12-23"
  - label: "Cyber Security News: Android版などの3つの欠陥と直った版（2026-11-21）"
    url: "https://cybersecuritynews.com/whatsapp-android-flaws/"
    accessedAt: "2026-12-23"
  - label: "Al Jazeera: Metaのアプリの大規模な障害と復旧（2026-12-14）"
    url: "https://www.aljazeera.com/economy/2026/12/14/instagram-facebook-whatsapp-restored-after-a-widespread-outage-hit-users"
    accessedAt: "2026-12-23"
  - label: "Meta技術ブログ: WhatsAppの安全を守るRust（2026-01-27）"
    url: "https://engineering.fb.com/2026/01/27/security/rust-at-scale-security-whatsapp/"
    accessedAt: "2026-12-23"
  - label: "WhatsApp公式ブログ: バックアップの暗号化に指紋や顔を使う（2025-10-30）"
    url: "https://blog.whatsapp.com/encrypting-your-whatsapp-chat-backup-just-got-easier?lang=ja"
    accessedAt: "2026-12-23"
  - label: "Meta決算発表（Morningstar掲載）: 2026年第3四半期（2026-10-21）"
    url: "https://www.morningstar.com/news/pr-newswire/20261021sf75627/meta-reports-third-quarter-2026-results"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "家族や友人とのメッセージ"
      use: none
    - name: "Meta AIに話しかけた内容、AIに見せたメッセージ"
      use: on
  note: "私的なメッセージの中身は学習に使わないとMetaが説明している。ただし、会話に参加しているだれかがAIに見せた部分は使われることがある。断るには、Metaのプライバシーのページから異議を申し立てるフォームを送る。"
  sourceUrls:
    - "https://about.fb.com/news/2023/09/privacy-matters-metas-generative-ai-features/"
    - "https://eff.org/deeplinks/2025/09/what-whatsapps-advanced-chat-privacy-really-does"
---

WhatsAppは、電話番号だけで始められる、無料のメッセージと通話のアプリだ。日本では[LINE](/ja/articles/line)のほうがずっと身近だが、世界では月に33億人が使う。旅行先の宿、海外の取引先、外国に住む友人から「WhatsAppはありますか」と聞かれて、初めて入れる人も多い。

いま、その土台が動いている。電話番号を教えずにつながる仕組みが始まり、広告が入り、有料プランもできた。この記事では、日本で使う人が知っておきたいことを中心に、公開されている情報から読み解く。

## サービス解説

できることは、LINEの基本の部分とよく似ている。文字、写真、音声、ビデオ通話、グループ。スタンプやお店の公式アカウントで広がったLINEに対し、WhatsAppは「電話帳にいる人と、すぐに話せる」ことに絞って育った。

:::fact
会社は2009年2月、Yahoo!にいたJan Koum氏とBrian Acton氏が作り、アプリは同じ年の5月に出た。2014年2月、Facebook（いまのMeta）が190億ドルで買うと発表した。2016年1月には、年1ドルの料金をやめて無料になった（Wikipedia）。
:::

:::fact
月間の利用者は、2025年5月に30億人を超え、2026年4月の記事では33億人とされる。日本だけの利用者数は、確認した資料には載っていなかった。
:::

使えない国もある。

:::fact
ロシアは2026年2月11日、WhatsAppを全面的に止めた。国内には少なくとも1億人の利用者がいた（Wikipedia）。
:::

:::pull
LINEが「日本の暮らしの入口」なら、WhatsAppは「国境をまたぐ電話帳」だ。
:::

::scorecard

## UX分析

- **番号があれば、すぐ始められる**。国に「日本（+81）」を選び、届いた6桁の数字を入れるだけだ。相手が電話帳にいて、WhatsAppを使っていれば、友だち追加の手間なしで話せる。
- **読まれたかどうかが、細かく分かる**。送った、届いた、読まれた、の3段階を、チェックの数と色で見せる。LINEの「既読」に慣れた人は、最初に見方を覚える必要がある。
- **初めから暗号化されている**。1対1でもグループでも、文字も通話も、送った人と受け取った人にしか読めない。設定を探す必要がない。
- **つながり方が電話番号に寄っていた**。グループに入ると、知らない人にも番号が見える。便利さの裏にあったこの不安に、2026年にようやく答えが出た。
- **画面にAIと広告が入ってきた**。会話の一覧は静かなままだが、隣の「最新情報」のタブには広告が並び、AIのボタンも置かれるようになった。

## 電話番号を教えずに、つながれるようになる

2026年6月29日、「ユーザーネーム」の予約が始まった。自分で決めた名前を伝えれば、電話番号を見せずに連絡を受けられる。

:::fact
名前は3〜35文字で、英字、数字、ピリオド、下線が使える。名前を一覧から探す機能はなく、正確に知っている人しか連絡できない。さらに「ユーザーネームキー」を付けると、初めての相手は、名前とキーの両方を知らなければ連絡できない。登録と利用には、これからも電話番号がいる（WhatsApp公式）。
:::

予約は、最新のアプリの「設定」から「アカウント」、「ユーザーネーム」と進む。7月には、予約した名前が使えるようになった人が出始めた。公式の説明では、2026年の後半から世界へ順に広げるとしている。まだ使えない人は、名前だけ先に押さえておける。

:::guess
電話番号は、一度知られると変えにくい。フリーマーケットの相手、旅先で一度だけ会った人、仕事の問い合わせ先には、番号より名前を渡すほうが安心だ。ただし、偽物を名乗る人にとっても、本当の番号を見せずに近づけることになる。初めての連絡に出る、相手の国や共通のグループの表示を見てから返事をするのがよいとみられる。
:::

電話番号を鍵にする仕組みの弱さは、研究でも示されていた。

:::fact
2025年、オーストリアの研究者は、番号が登録されているかを確かめる機能を1時間に約1億回使い、約35億人分の電話番号を集められたと報告した。Metaは10月に対策を取った（Wikipedia）。
:::

## 安全に使うための設定

会話の中身は守られている。だから、狙われるのは中身ではなく、アカウントそのものだ。

1. **6桁の数字は、だれにも教えない**。家族や「サポートの担当者」を名乗る人に聞かれても同じだ。この数字を渡すと、アカウントを乗っ取られる。
2. **公式サイトの外で見つけたQRコードを読み取らない**。ほかの人の端末が、自分のアカウントにつながってしまうことがある。つながっている端末は、アプリの一覧で確かめられる。
3. **バックアップにも鍵をかける**。会話は端末の間では暗号化されるが、GoogleやiCloudへのバックアップを暗号化するかどうかは、自分で選ぶ。「設定」「チャット」「チャットのバックアップ」の中にある。2025年10月からは、指紋や顔、画面ロックのコードを鍵にできる。パスワードか64桁の鍵を選んだ場合は、なくすと戻せない。
4. **アプリを最新にする**。次の欠陥は、更新していれば塞がっている。

:::fact
2026年11月、WhatsAppは3つの欠陥を公表した。このうちAndroid版の1つは、広告への返信をよそおったメッセージを表示しただけで、端末のIPアドレスが相手に分かるもので、詐欺に使われたとみられる。2.26.17.4以降で直っている。残りの2つは、使われた形跡はなかったとしている（SecurityWeek、Cyber Security News）。
:::

暗号化が隠すのは、話の中身だ。だれと、いつ連絡したかは、別の話になる。

:::fact
2021年に報じられた米国のFBIの文書では、WhatsAppは裁判所の令状などに応じて、連絡先を含む利用者の情報を渡すとされていた（Wikipedia）。
:::

中身だけでなく、つながりも残したくない人には、集める情報を極端に減らした[Signal](/ja/articles/signal)がある。

## 有料プランと広告

ふつうに使うかぎり、これからも無料だ。変わったのは、その周りである。

| | 日本の料金 | 内容 |
| --- | --- | --- |
| WhatsApp | 無料 | メッセージ、通話、グループ、暗号化 |
| WhatsApp Plus | 月239円 | 上に固定できる会話が3件から20件に。色、アイコン、着信音、通知を受ける時間帯の設定など |
| Meta One Core | 月949円 | WhatsApp、Instagram、Facebookの3つのPlusと、Meta AIの利用枠の追加 |

3つのPlusを別々に契約すると、月239円、319円、319円で合わせて877円になる。Coreとの差は72円だ。AIで画像を作る量を増やしたい人だけが、Coreを選べばよい。

:::fact
広告は2025年6月に入った。出るのは、チャンネルとステータスが並ぶ「最新情報」のタブだけで、会話の画面には出ない。広告を選ぶのに使うのは、国や街、言語、フォローしているチャンネル、広告への反応など。会話、通話、入っているグループは使わないと説明している（Meta公式）。
:::

:::guess
WhatsAppを、InstagramやFacebookと「アカウントセンター」で結び付けると、広告に使われる情報の範囲が広がる。まとめて管理できて便利だが、連絡用のアプリだけは切り離しておきたいなら、つながないという選び方がある。
:::

## 技術構成

::techstack

知らない人から写真や動画が届くアプリでは、ファイルを開く部分がいちばん狙われやすい。WhatsAppは、そこから作り直した。

:::fact
公式の技術ブログによれば、動画などのファイルを調べて整える部分を、約16万行のC++から約9万行のRustへ置き換えた（行数の数え方はそろっていない）。Metaの重大な欠陥の多くが、C++などでメモリーの扱いを誤ることから生まれていたためだ。置き換えはすべての利用者に行き渡り、速さとメモリーの使用量でも前の版を上回ったとしている。
:::

暗号化されたまま、会話をAIに要約させる、という難しい課題にも取り組んでいる。「Private Processing」は、中を見られない専用の機器の上でAIを動かし、Metaの社員にも読めないようにする仕組みだ。

:::fact
2026年11月に公表された欠陥の1つは、この仕組みの確認の手順にあった。Metaの内部にいる人が、条件がそろえば確認をすり抜けられるおそれがあった。WhatsAppは、悪用はなかったとし、アプリを直している（Cyber Security News）。
:::

止まらないことも、連絡用のアプリの性能のうちだ。2026年12月14日には、Instagram、Facebookとともに、世界の広い範囲で使えなくなった。大事な相手とは、もう一つ別の連絡手段を決めておきたい。

## ビジネスモデル

個人が無料で使えるのは、会社が払っているからだ。

:::fact
予約の確認や配送のお知らせなど、会社が送るメッセージには料金がかかる。2025年7月からは、会話ごとではなく1通ごとの料金になった。この収入は、2025年の終わりの時点で、年に直して20億ドルを超えるペースで、前の年より54%増えていた（TNW）。
:::

:::fact
Metaの決算では、有料のメッセージや月額プランは、広告とは別の「その他の売上」に入る。2026年7〜9月は10億9,700万ドルで、前の年の6億9,000万ドルから増えた。Meta全体の売上646億100万ドルの、2%に満たない。
:::

33億人が使っているのに、直接の収入はまだ小さい。だからこそMetaは、広告、有料プラン、店の代わりに答えるAIを、続けて足している。ただし、その入口をMetaのAIだけに使わせることは、EUが止めた。

:::fact
Metaは、ChatGPTやCopilotなど、ほかの会社のAIがWhatsAppの中で動くことを禁じた。その後、料金を払えば戻れるようにしたが、欧州委員会は2026年6月、高すぎて実際には禁止と変わらないとし、2025年10月15日より前と同じ条件に戻すよう命じた。独占禁止法の調査が終わるまでの、仮の命令だ（Neowin）。
:::

EUでは、ほかのアプリとの間でメッセージをやり取りできるようにもなった。2025年11月にBirdyChatなどがつながっている。日本の利用者がこの機能を使えるという説明は、確認した資料にはなかった。

## 会話は、AIの学習に使われるか

家族や友人との会話は、使われない。AIに見せたものは、別だ。

:::fact
Metaは、家族や友人との私的なメッセージの中身を、AIの学習に使わないと説明している。ただし、会話に参加しているだれかがAIに見せることを選んだ場合は、その部分が学習に使われることがある（Meta公式、2025年11月21日の更新）。会話の中で「@Meta AI」を呼び出したやり取りは、暗号化の対象にもならない（EFF）。
:::

「設定を切らないと、AIに全部の会話を読まれる」という話が広まったことがあるが、EFFは誤りだとしている。「高度なチャットプライバシー」という設定は、会話の書き出しや、写真の自動保存、一部のAIの機能を止めるものだ。大事なグループでは入れておく意味がある。ほかのサービスは[AIの学習に使われるかの一覧](/ja/ai-training)で比べられる。

## まとめ

国内の家族や友人との連絡なら、LINEから移る理由は少ない。海外の人とやり取りする予定があるなら、出発の前に入れて、番号の確認まで済ませておくと、現地で困らない。

すでに使っている人が今日できることは3つ。ユーザーネームを予約する。バックアップの暗号化を入れる。アプリを更新する。月239円のPlusは、固定した会話が3件では足りなくなってから考えればよい。
