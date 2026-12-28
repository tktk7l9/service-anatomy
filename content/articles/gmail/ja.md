---
service: "Gmail"
title: "1月に終わる機能と、終わらない機能 — Gmailを解剖する"
description: "30億人が使うGmailで、2027年1月に、ほかの会社のメールの取り込み（POP）とGmailifyが終わる。別のアドレスから送る機能は、12月に終了が取り消された。だれが困るのか、代わりの方法、アドレスの変え方、日本でははじめオフのAIの設定、いっぱいになったときに起きること、乗っ取りの防ぎ方、作りとお金の話を、公開情報から分析する（2026年12月28日時点）。"
lead: "ほかの会社のメールをGmailに集めている人は、2027年1月から新しいメールが入ってこなくなる。対象かどうかは、設定の画面を1つ見れば分かる。終わる機能の代わりと、アドレス、AI、容量、安全の設定を、順に確かめていく。"
category: productivity
tags: [email, google, ai, privacy, security, advertising]
publishedAt: "2026-12-28"
updatedAt: "2026-12-28"
lastVerified: "2026-12-28"
expires:
  - date: "2027-01-31"
    claim: "「2027年1月にPOPの取り込みとGmailifyが終わる」と先のこととして書いている。終わったことと、正確な日付を確かめて直す"
  - date: "2027-03-31"
    claim: "AI受信トレイは米国の英語だけ、個人の下書き作成の無料は米国だけ、と書いている。日本で始まっていないか確かめる"
serviceUrl: "https://workspace.google.com/intl/ja/gmail/"
vendor: "Google LLC"
origin: "US"
heroTheme: "gmail"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.5 }
techStack:
  - layer: "保存"
    name: "Colossus"
    confidence: confirmed
    evidence: "Google Cloudの公式ブログが、同じ保存の仕組みがYouTube、ドライブ、Gmailを支えていると説明"
    evidenceUrl: "https://cloud.google.com/blog/products/storage-data-transfer/a-peek-behind-colossus-googles-file-system?hl=en"
  - layer: "障害への備え"
    name: "Synchronous replication (two data centers)"
    confidence: confirmed
    evidence: "2010年の公式ブログが、Gmailでの操作は2つのデータセンターへ同時に写されると説明"
    evidenceUrl: "https://gsuite-developers.googleblog.com/2010/03/how-google-does-disaster-recovery.html"
  - layer: "迷惑メールの判定"
    name: "RETVec (TensorFlow)"
    confidence: confirmed
    evidence: "公式セキュリティブログが、Gmailの迷惑メールの分類に使い、検出率が38%上がったと説明"
    evidenceUrl: "https://security.googleblog.com/2023/11/improving-text-classification.html"
  - layer: "要約と下書き"
    name: "Gemini"
    confidence: confirmed
    evidence: "公式ブログが、要約、下書き、返信の候補、AI受信トレイにGeminiを使うと説明"
    evidenceUrl: "https://blog.google/products-and-platforms/products/gmail/gmail-is-entering-the-gemini-era/"
  - layer: "ほかのソフトとの接続"
    name: "IMAP / POP / Gmail API"
    confidence: confirmed
    evidence: "ヘルプが、ほかのメールソフトからの接続とGmail APIは変わらず使えると説明"
    evidenceUrl: "https://support.google.com/mail/answer/17101213?hl=en"
  - layer: "Androidアプリ"
    name: "Kotlin / Java / Jetpack Compose"
    confidence: likely
    evidence: "第三者がアプリの中身を解析した結果。Googleの公式の説明ではない"
    evidenceUrl: "https://techdevnotes.com/apps/android/gmail/com.google.android.gm/tech-stack"
sources:
  - label: "Gmailヘルプ: 「Send as」は続け、Gmailifyと取り込みは2027年1月に終了（2026-12-16更新）"
    url: "https://support.google.com/mail/answer/17101213?hl=en"
    accessedAt: "2026-12-28"
  - label: "Gmailヘルプ: GmailifyとPOPの終了、代わりの方法"
    url: "https://support.google.com/mail/answer/16604719?hl=ja"
    accessedAt: "2026-12-28"
  - label: "GameBusiness.jp: 別のアドレスからの送信は続くことに（2026-12-19）"
    url: "https://www.gamebusiness.jp/article/2026/12/19/29233.html"
    accessedAt: "2026-12-28"
  - label: "Wikipedia: Gmail（利用者数、容量、広告の変遷）"
    url: "https://en.wikipedia.org/wiki/Gmail"
    accessedAt: "2026-12-28"
  - label: "Google公式ブログ: GmailがGeminiの時代へ（2026-01-08）"
    url: "https://blog.google/products-and-platforms/products/gmail/gmail-is-entering-the-gemini-era/"
    accessedAt: "2026-12-28"
  - label: "ライフハッカー・ジャパン: 配信登録の管理の使い方（2025-12-04）"
    url: "https://www.lifehacker.jp/article/2512use-gmail-manage-subscription-feature/"
    accessedAt: "2026-12-28"
  - label: "ITmedia Mobile: 日本でもアドレスを変更できるように（2026-06-22）"
    url: "https://www.itmedia.co.jp/mobile/articles/2606/22/news077.html"
    accessedAt: "2026-12-28"
  - label: "Googleアカウントのヘルプ: メールアドレスを変更する"
    url: "https://support.google.com/accounts/answer/19870?hl=ja"
    accessedAt: "2026-12-28"
  - label: "Gmailヘルプ: スマート機能の3つの設定と、国ごとの初めの状態"
    url: "https://support.google.com/mail/answer/15604322"
    accessedAt: "2026-12-28"
  - label: "Gmailヘルプ: AIによる概要で会話を要約する"
    url: "https://support.google.com/mail/answer/16561387?hl=ja"
    accessedAt: "2026-12-28"
  - label: "Gmailヘルプ: Geminiの機能ごとの対応言語"
    url: "https://support.google.com/mail/answer/14925782?hl=ja"
    accessedAt: "2026-12-28"
  - label: "Google Workspace Updates: 要約と下書きをより多くの人へ（2026-11-10）"
    url: "https://workspaceupdates.googleblog.com/2026/11/expanding-gemini-in-gmail-to-more-Google-Workspace-users.html"
    accessedAt: "2026-12-28"
  - label: "一創: 日本で使えるGmailのGemini機能（2026-11-10更新）"
    url: "https://www.issoh.co.jp/tech/details/10542/"
    accessedAt: "2026-12-28"
  - label: "ITmedia AI＋: 学習に使われているという投稿とGoogleの説明（2025-12-04）"
    url: "https://www.itmedia.co.jp/aiplus/articles/2512/04/news037.html"
    accessedAt: "2026-12-28"
  - label: "Gmailヘルプ: GeminiはGmailなどのデータをどう扱うか"
    url: "https://support.google.com/mail/answer/14615114?hl=en-GB"
    accessedAt: "2026-12-28"
  - label: "PPC Land: スマート機能をめぐる裁判（2026年10月）"
    url: "https://ppc.land/google-faces-refiled-gemini-gmail-suit-after-judge-found-no-concrete-harm/"
    accessedAt: "2026-12-28"
  - label: "Gmailヘルプ: 保存容量がいっぱいになったとき"
    url: "https://support.google.com/mail/answer/6374270?hl=ja"
    accessedAt: "2026-12-28"
  - label: "INTERNET Watch: 新しいアカウントの容量を5GBにするテスト（2026-05-18）"
    url: "https://internet.watch.impress.co.jp/docs/yajiuma/2109372.html"
    accessedAt: "2026-12-28"
  - label: "Googleアカウントのヘルプ: 2年間使わないアカウントの扱い"
    url: "https://support.google.com/accounts/answer/12418290?hl=ja"
    accessedAt: "2026-12-28"
  - label: "innovatopia: 「25億人データ漏えい」はデマ（2025年）"
    url: "https://innovatopia.jp/cyber-security/cyber-security-news/65226/"
    accessedAt: "2026-12-28"
  - label: "innovatopia: 1億8,300万件の正体（2025年10月）"
    url: "https://innovatopia.jp/cyber-security/cyber-security-news/70559/"
    accessedAt: "2026-12-28"
  - label: "Googleアカウントのヘルプ: 復元オプションを設定する"
    url: "https://support.google.com/accounts/answer/183723?hl=ja"
    accessedAt: "2026-12-28"
  - label: "ITmedia NEWS: Googleパスワードマネジャーのパスキーへの攻撃手法（2026-08-05）"
    url: "https://www.itmedia.co.jp/news/article/2608/05/2000000395/"
    accessedAt: "2026-12-28"
  - label: "Gmailヘルプ: メール送信者のガイドラインのFAQ"
    url: "https://support.google.com/mail/answer/14229414?hl=en"
    accessedAt: "2026-12-28"
  - label: "Google Cloud公式ブログ: Colossusの内側"
    url: "https://cloud.google.com/blog/products/storage-data-transfer/a-peek-behind-colossus-googles-file-system?hl=en"
    accessedAt: "2026-12-28"
  - label: "Google公式ブログ: 災害への備え（2010-03-05）"
    url: "https://gsuite-developers.googleblog.com/2010/03/how-google-does-disaster-recovery.html"
    accessedAt: "2026-12-28"
  - label: "IEEE Spectrum: 消えたメールをテープから戻す（2011年3月）"
    url: "https://spectrum.ieee.org/google-gmail-lost-emails-restored-to-life"
    accessedAt: "2026-12-28"
  - label: "Google公式セキュリティブログ: RETVec（2023-11-29）"
    url: "https://security.googleblog.com/2023/11/improving-text-classification.html"
    accessedAt: "2026-12-28"
  - label: "Google Workspace Updates: Gmail以外の相手にも暗号化して送る（2025-10-02）"
    url: "https://workspaceupdates.googleblog.com/2025/10/send-gmail-end-to-end-encrypted-emails-in-gmail.html"
    accessedAt: "2026-12-28"
  - label: "Google Workspace Updates: 暗号化がスマートフォンでも使えるように（2026-04-09）"
    url: "https://workspaceupdates.googleblog.com/2026/04/gmail-end-to-end-encryption-now-available-on-mobile-devices.html"
    accessedAt: "2026-12-28"
  - label: "TechDevNotes: Android版アプリの中身の解析（2026-12-20）"
    url: "https://techdevnotes.com/apps/android/gmail/com.google.android.gm/tech-stack"
    accessedAt: "2026-12-28"
  - label: "Gmailヘルプ: Gmailの広告のしくみ"
    url: "https://support.google.com/mail/answer/6603?hl=en"
    accessedAt: "2026-12-28"
  - label: "AI時短ラボ: Google Oneの日本の料金（2026-10-08確認）"
    url: "https://www.ai-jitan-hub.com/news/google-one-toha-pricing-2026"
    accessedAt: "2026-12-28"
  - label: "9to5Google: Alphabetの2026年7〜9月の決算（2026-10-28）"
    url: "https://9to5google.com/2026/10/28/alphabet-q3-2026-earnings/"
    accessedAt: "2026-12-28"
aiTraining:
  plans:
    - name: "個人のアカウント（GmailのGemini）"
      use: off
  note: "Googleは、Gmailの内容を生成AIのモデルの学習に使わないと説明している。スマート機能がオンのあいだは、その機能の改善にデータが使われることがある。個人のアカウントで、Geminiのアプリや検索にGmailの内容を渡したときは、学習に使われることがある。"
  sourceUrls:
    - "https://support.google.com/mail/answer/15604322"
    - "https://support.google.com/mail/answer/14615114?hl=en-GB"
upcoming:
  - date: "2027-01"
    kind: "ending"
    title: "ほかのメールの取り込みとGmailifyが終わる（Gmail）"
    summary: "パソコンのGmailで、ほかの会社のメールをPOPで取り込む機能と、Gmailifyが終わる。取り込み済みのメールは残る。別のアドレスから送る機能は続く。"
    advice: "設定の「アカウントとインポート」で「他のアカウントのメールを確認」にアドレスがあれば、元のメールの会社で転送を設定するか、スマートフォンのGmailアプリに足す。"
    sourceUrls:
      - "https://support.google.com/mail/answer/17101213?hl=en"
      - "https://support.google.com/mail/answer/16604719?hl=ja"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Google One 100GB", monthly: 290, yearly: 2900 }
    - { name: "Google One 200GB", monthly: 440 }
  note: "15GBまでは無料。容量はGmail、Google ドライブ、Google フォトで分け合う。400GBでAIも付くGoogle AI Plusは月725円。"
  sourceUrls:
    - "https://www.ai-jitan-hub.com/news/google-one-toha-pricing-2026"
---
Gmailは、2004年に「1GBまで無料」で始まり、いまは世界の30億人が使う。日本でも、買い物の控えから役所のお知らせまで、ここに届くという人は多い。そのGmailで、2027年1月に2つの機能が終わる。ほかの会社のメールをGmailに集めている人は、放っておくと新しいメールが入ってこなくなる。この記事では、だれが困るのか、代わりに何をすればよいかを先に書き、そのあとで、アドレスの変え方、AIの設定、容量、守り方、作りとお金の話を順に見ていく。

## サービス解説

Gmailは、Googleが作るメールのサービスだ。ブラウザでも、スマートフォンのアプリでも使え、個人は無料で使える。会社で独自のアドレスを使うなら、有料の[Google Workspace](/ja/articles/google-workspace)になる。

:::fact
2026年1月の公式ブログは、30億人がGmailを使っていると書いている。2012年の時点では4億2,500万人、2016年に10億人だった（Wikipedia）。
:::

はじめに人を集めたのは、容量だった。

:::fact
2004年4月1日の公開のとき、無料で使える容量は1GBだった。2012年に10GB、2013年にはGoogle ドライブや写真と合わせて15GBになり、その数字は2026年のいまも変わっていない（Wikipedia）。
:::

:::pull
20年で利用者は30億人になった。いま動いているのは、容量ではなく、受信箱の「中身を読む」機能だ。
:::

::scorecard

## UX分析

- **しまわずに、探す**。フォルダに分けるより、検索で見つける作りだ。差出人や期間を言葉で指定でき、古いメールを消さずに残しておける。
- **広告と大事な連絡を、先に分ける**。「メイン」「プロモーション」「ソーシャル」などのタブが、お知らせのメールを自動で脇に寄せる。便利なぶん、待っていた連絡がほかのタブに入って気づかないこともある。
- **たまったメルマガを、1か所で止められる**。左のメニューの「配信登録の管理」を開くと、よく届く順に送り主が並び、その場で解除できる。
- **同じ機能でも、国で違う**。AIの機能は米国の英語から始まる。日本では、使えるものと使えないものが混ざっている。
- **設定の場所が分かれている**。Gmailの設定と、Googleアカウントの設定は別の画面にある。アドレスの変更や再設定用の電話番号は、アカウントの側にある。

## 2027年1月に、何が終わるのか

終わるのは、**ほかの会社のメールを、パソコンのGmailに取り込む機能**だ。プロバイダのメールや、独自ドメインのメールをGmailに集めている人が当てはまる。

| 機能 | 2027年1月から |
| --- | --- |
| ほかのメールの取り込み（POP） | 終わる |
| Gmailify | 終わる |
| 別のアドレスから送る | 続く |
| アプリに別のメールを足す | 続く |
| ほかのメールソフトでGmailを読む | 続く |

:::fact
Googleは2025年9月に終了を予告し、2026年1月に新しい設定の受け付けを止めた。すでに設定している人の分は、2027年1月に止まる。取り込み済みのメールは消えない（Gmailヘルプ）。

Gmailifyは、Yahoo!メールやOutlookなどのアカウントに、Gmailの迷惑メール対策や分類を付ける機能だ。
:::

いちど終わると発表され、**取り消されたもの**もある。

:::fact
Gmailの画面から、別のアドレスを差出人にして送る機能（英語では「Send as」）も終わる予定だった。Googleは2026年12月16日、寄せられた意見を受けて終了をやめると発表した。独自ドメインを外部のSMTPサーバーで使っている場合も含め、設定を変える必要はない（Gmailヘルプ）。
:::

夏から秋に書かれた「Gmailでは独自ドメインから送れなくなる」という記事は、ここが古くなっている。

自分が当てはまるかは、パソコンのGmailで確かめられる。設定の「アカウントとインポート」を開き、「他のアカウントのメールを確認」にアドレスが並んでいたら、対象だ。代わりの方法は3つある。

1. **転送する**。元のメールの会社の設定で、Gmailへの自動転送を入れる。いままでの使い心地にいちばん近い。ただし、[Yahoo!メール](/ja/articles/yahoo-mail)のように、転送に条件が付くところもある。
2. **スマートフォンのGmailアプリに足す**。元のアカウントをそのまま追加する。受信箱は分かれるが、1つのアプリで読める。
3. **元のメールの画面か、メールソフトで読む**。Gmailに集めるのをやめる。

:::guess
転送は手軽だが、転送されたメールは差出人の確認に失敗しやすく、迷惑メールに入ることがある。切り替えてから2週間ほどは、迷惑メールのフォルダも見ておくと安心だ。大事な連絡先には、Gmailのアドレスを直接伝えておくほうが確実とみられる。
:::

この終了に便乗したメールにも気をつけたい。「続けるにはここからログイン」と急がせるメールが来たら、リンクは押さず、自分でGmailを開いて確かめる。

## アドレスを変えられるようになった

学生のころに作ったアドレスを、仕事でも使い続けている。そんな人に向けた変更が、2026年に入った。

:::fact
「@gmail.com」の前の部分を変えられる機能は、日本でも2026年6月の中ごろから使えるようになった（ITmedia Mobile）。変えられるのは12か月に1回、合わせて3回までだ。前のアドレスは予備として残り、どちらに届いたメールも受け取れる（Googleアカウントのヘルプ）。
:::

メールも写真も消えない。ただし、消したいアドレスを消す機能ではない。

- 前のアドレスは、自分のものとして残り続ける。ほかの人が取ることもない。
- 「Googleでログイン」を使っているほかのサイトでは、うまく入れなくなることがある。
- Chromebookやリモートデスクトップでは、設定のやり直しがいることがある。

:::guess
変える前に、「Googleでログイン」で入っているサービスを書き出し、銀行や行政など大事なものは、別の方法でも入れるようにしておくと、困りにくい。1年は次の変更ができないので、名前は長く使えるものにしたい。
:::

## AIに、どこまで読ませるか

2026年のGmailは、AIの[Gemini](/ja/articles/gemini)がメールを要約し、下書きを作り、質問に答えるようになった。日本では、はじめの状態が米国と違う。

:::fact
Gmailには「スマート機能」という設定が3つあり、日本、ヨーロッパ、英国、スイスでは、**はじめはオフ**になっている（Gmailヘルプ）。長いやり取りの要約を使うには、「Gmail、Chat、Meet のスマート機能」と「Google Workspace のスマート機能」の両方をオンにする。
:::

とはいえ、オンになっている人もいる。いまどちらなのかは、設定の「全般」を下へ送ると分かる。

日本で使えるかどうかは、機能とプランで分かれる。

| 機能 | 日本の個人 |
| --- | --- |
| やり取りの要約 | 無料で使える |
| 下書きの作成 | 有料のプラン |
| 文章の校正 | 日本語は未対応 |
| AI受信トレイ | まだ（米国のみ） |

:::fact
要約は2026年11月に、18歳以上の人なら仕事用でも個人用でも使えるように広がった。下書きの作成は、個人のアカウントでは、無料で使えるのは米国だけだ（Gmailヘルプ、一創の2026年11月の解説）。やることと大事な相手のメールを上に並べる「AI受信トレイ」は、2026年11月の時点で米国の英語だけに出ている。
:::

オンにするかは、何と引き換えになるかで決めるとよい。

| | オン | オフ |
| --- | --- | --- |
| タブの自動分類 | 使える | 使えない |
| 文の候補、要約 | 使える | 使えない |
| 予定の自動登録 | 使える | 使えない |
| 改善へのデータ利用 | ありうる | 止まる |

:::fact
スマート機能がオンのあいだは、データが「これらの機能を改善するために使われることがある」とGoogleは書いている。オフにすると、それから先の利用は止まる。ただし、それまでに得られた学びは残ることがある（Gmailヘルプ）。
:::

### 学習に使われるのか

2025年11月、「Gmailの中身がAIの学習に使われている」という投稿が広がった。

:::fact
Googleは、この報道は誤解を招くとして否定し、だれの設定も変えておらず、Geminiのモデルの学習にGmailの内容を使っていないと説明した（ITmedia AI＋、2025年12月4日）。ヘルプにも、GmailのGeminiは内容を生成AIのモデルの学習に使わないと書かれている。
:::

例外は、自分からGmailの外へ持ち出したときだ。

:::fact
個人のアカウントで、Geminiのアプリや検索にGmailなどの内容を渡すと、その内容はモデルの学習や改善に使われることがある（Gmailヘルプ）。
:::

米国では、裁判も続いている。

:::fact
利用者が、同意なくスマート機能を有効にされたとしてGoogleを訴えた。カリフォルニア州の連邦地方裁判所は2026年7月、具体的な被害が示されていないとして訴えを退けたが、書き直しを認めた。8月に新しい訴状が出され、Googleは9月に改めて却下を求めている。法律に違反したかどうかの判断は、まだ出ていない（PPC Land）。
:::

## いっぱいになったら、届かなくなる

無料で使える15GBは、メールだけの数字ではない。Google ドライブの書類と、Google フォトの写真も、同じ15GBに入る。

:::fact
いっぱいになると、メールは送ることも受け取ることもできなくなり、届いたメールは相手に戻される。超えたまま2年たつと、メール、書類、写真が消されることがある（Gmailヘルプ）。
:::

自分では気づきにくい。相手に「戻ってきた」と言われて初めて知ることになる。写真が原因のことが多いので、まず写真と動画から見直すとよい。

:::fact
新しく作るアカウントでは、電話番号を登録しないと5GBになるテストが、2026年5月に一部の地域で確認された。Googleは、安全とデータの復旧のためだと説明している。すでに使っている人には当てはまらない（INTERNET Watch、2026年5月18日）。
:::

長く使っていないアカウントにも、期限がある。

:::fact
個人のGoogleアカウントは、2年間使わないと「無効」とみなされ、中身ごと消されることがある。メールを送る、動画を見る、検索するなど、ログインして何かすれば使っていることになる。子どものアカウントを管理している場合などは、使っていなくても対象から外れる（Googleアカウントのヘルプ）。
:::

写真を預けただけの昔のアカウントや、家族が作ったままのアカウントは、年に1度ログインしておきたい。

## 乗っ取りを防ぐ

Gmailに入られると、メールだけではすまない。ほかのサービスの「パスワードを忘れた」のメールが、全部ここに届くからだ。

:::fact
2025年には「Gmailの25億人分が漏れた」「1億8,300万件のパスワードが流出した」という話が広がった。どちらもGoogleは否定している。後の件は、Gmailが破られたのではなく、ウイルスに感染したパソコンやブラウザから盗まれた、いろいろなサービスのパスワードを集めたものだった（innovatopia）。
:::

漏れたのがGoogleでなくても、同じパスワードを使い回していれば入られる。やっておくことは4つだ。

1. **パスキーか2段階認証を入れる**。パスワードだけで入れる状態をなくす。
2. **再設定用の電話番号とメールを、いまのものにする**。機種変更や解約のあとに古いままだと、自分が入れなくなる。
3. **知らない転送がないか見る**。設定の「メール転送と POP/IMAP」に、覚えのないアドレスがあれば消す。乗っ取った人が、のぞき続けるために残すことがある。
4. **パソコンを守る**。ログイン済みの状態ごと盗まれると、パスキーがあっても防げないことがある。

:::fact
自分が入れなくなったときのために、家族や友人を「アカウント復元用の連絡先」にしておける。頼んだ相手が承諾してから、使えるようになるまで7日かかる（Googleアカウントのヘルプ）。

2026年8月には、ウイルスに感染したWindowsのパソコンで、Chromeに保存したパスキーを悪用できる方法が、セキュリティの研究者から報告された（ITmedia NEWS）。
:::

困ってから設定しても間に合わないので、復元用の連絡先は先に頼んでおく。

## 送ったメールが、相手のGmailに届かないとき

店やサークルのメールが「Gmailの人にだけ届かない」のは、送る側の設定が原因のことが多い。

:::fact
Googleは、個人のGmailに1日5,000通ほど以上を送る人に、SPF、DKIM、DMARCという3つの設定と、1回の操作で配信を止められるしくみを求めている。迷惑メールと報告される割合は0.3%未満に保つ必要がある。2025年11月からは取り締まりを強め、守っていないメールは、一時的または完全に拒否される（送信者ガイドラインのFAQ）。
:::

少ししか送らない店でも、独自ドメインを使っているなら、この3つは入れておきたい。設定する場所は、ドメインやサーバーの会社の管理画面だ。[ムームードメイン](/ja/articles/muumuu-domain)や[エックスサーバー](/ja/articles/xserver)のような国内の会社にも、設定の案内がある。

## 技術構成

::techstack

:::fact
Googleは、クラウドの利用者が使う保存の仕組み「Colossus」が、YouTube、ドライブ、Gmailも支えていると説明している（Google Cloud公式ブログ）。書いた内容は2か所のデータセンターへ同時に写され、片方が止まってももう片方で続けられるように設計されている（2010年の公式ブログ）。
:::

写しがいくつあっても、消えることはある。

:::fact
2011年2月、保存の仕組みの更新に不具合があり、一部の人の受信箱が空になった。はじめ0.08%とされた影響は、0.02%、およそ4万人に直された。複数の写しも同時に消えたが、ネットワークから切り離した磁気テープの控えから戻された（IEEE Spectrum）。
:::

迷惑メールを見分ける部分は、文字の読み方から作り直されている。

:::fact
2023年に入れた「RETVec」は、文字を入れ替えたり、似た形の文字でごまかしたりした文章にも強い仕組みだ。迷惑メールを見つける割合が38%上がり、まちがいは19.4%減り、計算に使うTPUの量は83%減った（Google公式ブログ）。
:::

会社向けには、Googleも中身を読めない送り方が用意されている。

:::fact
エンドツーエンドの暗号化は、2025年10月に、Gmail以外の相手にも送れるようになり、2026年4月にスマートフォンのアプリにも広がった。使えるのは、Enterprise Plusに追加の契約をした会社だけだ（Google Workspace Updates）。
:::

:::guess
個人のGmailには、この暗号化は案内されていない。Googleにも読めないことを重くみる人は、はじめから暗号化を前提にした[Proton](/ja/articles/proton)のようなサービスが候補になる。ただし、検索やAIの便利さは小さくなる。
:::

## ビジネスモデル

無料のGmailを支えているのは、広告と、容量やAIの追加料金、そして会社向けの契約だ。

:::fact
Gmailを開くと、広告が出る。Googleは、広告を見せるためにメールを読んだり調べたりしないと書いている。かつては内容に合わせた広告を出していたが、2017年にやめると発表した。選ぶ手がかりには、Googleにログインしているあいだの行動が使われ、設定で止められる（Gmailヘルプ、Wikipedia）。
:::

:::fact
容量が足りなくなった人には、Google Oneがある。日本では100GBが月290円、200GBが月440円で、AIのプランは月725円から付いてくる（2026年10月8日の確認、AI時短ラボ）。

Alphabetの2026年7〜9月の売上は1,276億ドルで、そのうち、有料の会員や端末などをまとめた区分が142億9,000万ドル、会社向けのGoogle Cloudが307億1,000万ドルだった（9to5Google）。Gmailだけの数字は公表されていない。
:::

:::guess
Gmailは、それ自体で稼ぐより、Googleにログインし続けてもらう入口として働いているとみられる。15GBを写真と分け合う作りは、使うほどいっぱいになり、月290円への道ができる。2026年からは、その先に「読んで片づけてくれるAI」が置かれた。
:::

## まとめ

いますぐ確かめたいのは1つだけだ。パソコンのGmailの設定で「他のアカウントのメールを確認」に何か並んでいたら、1月のうちに転送かアプリに切り替える。並んでいなければ、今回の終了で困ることはない。

あとは、年末年始の空いた時間に、再設定用の電話番号、残りの容量、覚えのない転送の3つを見ておくとよい。どれも、困ってからでは手遅れになりやすいところだ。

AIは、日本でははじめはオフなので、急いで決めなくてよい。長いやり取りを読むのがつらくなったら、オンにして要約を試し、合わなければ戻せばいい。
