---
service: "Telegram"
title: "「匿名で、だれにも読まれない」は本当か — Telegramで守られるもの、渡されるもの"
description: "Telegramは、世界で10億人が使うメッセージのアプリだ。ふつうの会話とグループが端末どうしの暗号ではないこと、当局に渡される情報、「Telegramに移って」と言われたときの考え方と相談先、使うなら初めに変える設定、月650円の有料プラン、国や店に止められた2026年の出来事、売上と赤字まで、公開情報から読み解く（2026年12月23日時点）。"
lead: "Telegramなら匿名で安全だ、という話をよく聞く。実際には、ふつうの会話は運営のサーバーに置かれ、電話番号とIPアドレスは裁判所の命令があれば渡される。日本では、犯罪の募集で移動先に使われるアプリとしても知られている。何が守られ、何が守られないのかを、先に知っておきたい。"
category: consumer-app
tags: [messaging, encryption, privacy, open-source, advertising, subscription]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-02-28"
    claim: "各国での制限（ロシア、イラク、ヨルダン）、フランスとロシアでの創業者の手続き、2025年の通年の業績が出たかを確かめる"
  - date: "2027-03-31"
    claim: "日本のApp Storeの料金（月650円）、ニュースの画面が無料の人にも広がったか、Dictatorの正式版が出たかを確かめる"
serviceUrl: "https://telegram.org/"
vendor: "Telegram FZ-LLC"
origin: "AE"
heroTheme: "telegram"
scores: { product: 4.0, ux: 4.0, tech: 4.0, business: 3.0 }
techStack:
  - layer: "通信の決まり"
    name: "MTProto 2.0"
    confidence: confirmed
    evidence: "公式の技術FAQが、自分たちで作った決まりとして説明している"
    evidenceUrl: "https://core.telegram.org/techfaq"
  - layer: "暗号"
    name: "AES (IGE) / SHA-256 / Diffie-Hellman"
    confidence: confirmed
    evidence: "同じFAQに、ふつうの会話とシークレットチャットの鍵の作り方が書かれている"
    evidenceUrl: "https://core.telegram.org/techfaq"
  - layer: "アプリを作るための部品"
    name: "TDLib"
    confidence: confirmed
    evidence: "公式の説明に、通信、暗号、保存を引き受ける部品で、ボットの仕組みもこの上で動くとある"
    evidenceUrl: "https://core.telegram.org/tdlib"
  - layer: "パソコンのアプリ"
    name: "Qt"
    confidence: confirmed
    evidence: "公式のアプリの一覧に、パソコン版はQtで作っているとある"
    evidenceUrl: "https://telegram.org/apps"
  - layer: "AIの要約"
    name: "Cocoon"
    confidence: likely
    evidence: "Cocoonという、外から中身を見られない形で計算する仕組みの上で動くと紹介されている"
    evidenceUrl: "https://www.adgully.com/post/24714/pavel-durov-unveils-telegram-news-feed-for-premium-users-at-blockchain-life-2026"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Telegram Premium", monthly: 650 }
  note: "iPhoneのアプリの中での値段。"
  sourceUrls:
    - "https://apps.apple.com/JP/app/id686449807"
sources:
  - label: "Telegram公式: よくある質問（英語）"
    url: "https://telegram.org/faq"
    accessedAt: "2026-12-23"
  - label: "Telegram公式: プライバシーポリシー（2026年8月21日改定、英語）"
    url: "https://telegram.org/privacy"
    accessedAt: "2026-12-23"
  - label: "Matthew Green氏のブログ: ふつうの会話とグループは端末どうしの暗号ではない（2024-08-25、英語）"
    url: "https://blog.cryptographyengineering.com/2024/08/25/telegram-is-not-really-an-encrypted-messaging-app/"
    accessedAt: "2026-12-23"
  - label: "ESET: Telegramで変えておきたい設定（2026-12-15更新、英語）"
    url: "https://eset.com/blog/en/home-topics/privacy-and-identity-protection/telegram-privacy-explained"
    accessedAt: "2026-12-23"
  - label: "INTERNET Watch: 裁判所の命令で渡された情報の中身（2026-10-20）"
    url: "https://internet.watch.impress.co.jp/docs/yajiuma/2149499.html"
    accessedAt: "2026-12-23"
  - label: "参議院「立法と調査」: 匿名・流動型犯罪グループ（2026-08-06）"
    url: "https://www.sangiin.go.jp/jpn/shiryo/chousa/rippou_chousa/backnumber/2026pdf/20260806146.pdf"
    accessedAt: "2026-12-23"
  - label: "トレンドマイクロ: Telegramで広がる日本の犯罪マーケット（2025-11-12）"
    url: "https://www.trendmicro.com/ja_jp/research/25/k/japans-criminal-marketplace-on-telegram.html"
    accessedAt: "2026-12-23"
  - label: "神奈川県警: 犯罪の募集に応募してしまった人へ"
    url: "https://www.police.pref.kanagawa.jp/ps/suijyou/entry_10.html"
    accessedAt: "2026-12-23"
  - label: "愛知県警: 闇バイトの流れと相談先"
    url: "https://www.pref.aichi.jp/police/anzen/R06yarunayamibaito.html"
    accessedAt: "2026-12-23"
  - label: "Cybernews: パソコン版の穴と、7.2.9での修正（2026-10-09、英語）"
    url: "https://cybernews.com/security/one-click-telegram-desktop-exploit-hijacks-accounts/"
    accessedAt: "2026-12-23"
  - label: "Tezkun: 音声の穴は夏に修正済みとDurov氏（2026-12-08、英語）"
    url: "https://tezkun.uz/en/technology/2026/12/08/durov-telegram-voice-message-vulnerability-fixed-in-summer-1386"
    accessedAt: "2026-12-23"
  - label: "App Store: Telegram（日本の料金）"
    url: "https://apps.apple.com/JP/app/id686449807"
    accessedAt: "2026-12-23"
  - label: "AdminHub: Telegram Premiumの値段と買い方（2026-12-22更新、英語）"
    url: "https://adminhub.tools/blog/telegram-premium-price/"
    accessedAt: "2026-12-23"
  - label: "Meduza: 有料の人向けのニュースの画面（2026-12-02、英語）"
    url: "https://meduza.io/en/news/2026/12/02/telegram-launches-algorithmic-news-feed-with-channel-recommendations-for-premium-users"
    accessedAt: "2026-12-23"
  - label: "Meduza: AI「Dictator」を試した記事（2026-12-23、英語）"
    url: "https://meduza.io/en/feature/2026/12/23/meet-dictator-telegram-s-new-ai-agent-while-everyone-was-busy-talking-about-chatgpt-and-claude-pavel-durov-quietly-launched-his-own-ai-tool-we-put-it-to-the-test"
    accessedAt: "2026-12-23"
  - label: "となりずむ: App Storeからの一時削除とAppleの説明（2026-08-04）"
    url: "https://www.apple-hacks.com/entry/telegram-app-store-removed-csam"
    accessedAt: "2026-12-23"
  - label: "Telegram公式: 技術のFAQ（MTProto、英語）"
    url: "https://core.telegram.org/techfaq"
    accessedAt: "2026-12-23"
  - label: "Telegram公式: TDLib（英語）"
    url: "https://core.telegram.org/tdlib"
    accessedAt: "2026-12-23"
  - label: "Telegram公式: アプリと公開されているソースコード（英語）"
    url: "https://telegram.org/apps"
    accessedAt: "2026-12-23"
  - label: "TradingView: 2025年上半期の売上と赤字（2026-01-06、英語）"
    url: "https://www.tradingview.com/news/cointelegraph:01e9ad089094b:0-telegram-revenue-jumps-to-870m-in-h1-2025-2b-full-year-target-ft/"
    accessedAt: "2026-12-23"
  - label: "QuantLogix: 上場の見通しと、2つの国での手続き（2026-08-15、英語）"
    url: "https://quantlogix.ai/briefing/quantlogix-ipo-brief-telegram-2026-08-15"
    accessedAt: "2026-12-23"
  - label: "Wikipedia: Telegram（利用者数、各国での制限、沿革、英語）"
    url: "https://en.wikipedia.org/wiki/Telegram_(software)"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "すべてのアカウント"
      use: unstated
  note: "プライバシーポリシー（2026年8月21日改定）に、AIの学習に使うかどうかの記載はない。1対1の会話の中身と連絡先は、広告に使わないとしている"
  sourceUrls:
    - "https://telegram.org/privacy"
---

Telegramは、メッセージのアプリだ。世界では10億人が使い、ニュースを読む場所としても定着している。日本では、もう1つの顔で知られている。犯罪の募集で、連絡に使われるアプリという顔だ。

どちらの場合も、同じ思い込みがついて回る。「Telegramなら匿名で、だれにも読まれない」。これは、半分も当たっていない。この記事では、**何が守られ、何が渡されるのか**と、**「Telegramに移って」と言われたときの考え方**を中心に、公開されている情報から読み解く。

## サービス解説

電話番号で登録し、文字、写真、音声、大きなファイルを送り合う。ここまではほかのアプリと同じだ。違うのは、人を集める力にある。

| できること | 上限 |
| --- | --- |
| グループで話す | 20万人まで |
| 「チャンネル」で大勢に一方的に知らせる | 登録する人の数に上限なし |
| ファイルを送る | 1つ2GBまで。有料なら4GBまで |
| パソコン、タブレット、スマートフォンで同じ会話を見る | 同時に使える |

:::fact
月に使う人が10億人を超えたと、2025年3月に発表した。開発チームの拠点はドバイにある。1対1の会話は無料で、収入は広告と有料プランから得ると説明している（Wikipedia、Telegram公式のFAQ）。
:::

会話が1台の端末ではなく、運営のサーバーに置かれる。だから、新しいスマートフォンに替えても、過去の会話がそのまま出てくる。この便利さが、次に見る「守られ方」の弱さと、裏表になっている。

:::pull
新しい端末で過去の会話が全部出てくるのは、運営のサーバーに全部あるからだ。
:::

::scorecard

## UX分析

- **速くて、軽い**。電波の弱い所でも送りやすいように、通信の決まりを自分たちで作っている。パソコンの版も動きが軽い。
- **機能が多い**。予約して送る、送ったあとで直す、会話をフォルダーで分ける。[LINE](/ja/articles/line)では有料のものが、無料で使えることも多い。
- **守られていない会話に、印がない**。初めの状態の会話が端末どうしの暗号ではないことは、画面を見ても分からない。強い暗号の「シークレットチャット」は、自分で選んで始める必要がある。
- **知らない人から届きやすい**。電話番号や名前で見つけられ、グループに勝手に入れられることもある。初めに設定を変えておきたい。
- **日本語の案内が少ない**。使い方や規約の細かい所は、英語で読むことになる。

## 守られるもの、渡されるもの

ふつうの会話は、アプリとサーバーのあいだで暗号になる。通信の途中では読めない。けれども、サーバーの鍵は運営が持っている。

| 会話の種類 | 端末どうしの暗号 | 置かれる場所 |
| --- | --- | --- |
| ふつうの1対1の会話 | なし | 運営のサーバー |
| グループ、チャンネル | なし | 運営のサーバー |
| シークレットチャット | あり | 2人の端末だけ。ほかの端末では見られない |
| 通話 | あり | 残らない |

シークレットチャットは、相手の画面の「…」から始める。使えるのは2人の会話だけで、グループにはない。始めるときに、相手もオンラインでなければならない（暗号学者のMatthew Green氏の解説、ESET）。

:::fact
公式の説明では、IPアドレス、使った端末、名前の変更の記録などを、最大12か月残すことがある。規約に反する犯罪の容疑者だと確かめる裁判所の命令があれば、IPアドレスと電話番号を当局に渡すことがある（Telegramのプライバシーポリシー、2026年8月改定）。
:::

これは、紙の上だけの話ではない。

:::fact
2024年8月に創業者のPavel Durov氏がフランスで逮捕されてから、当局への提供が増えた。2024年に米国だけで2,200人以上の情報が渡された。2026年10月には、米国の裁判の記録から、利用者の番号、電話番号、IPアドレス、日時を渡していたことが明らかになった。会話の中身は含まれていない（INTERNET Watch）。
:::

中身を守りたいなら、初めから全部が端末どうしの暗号になっている[Signal](/ja/articles/signal)のほうが向いている。家族や友人との普段の連絡なら、LINEや[WhatsApp](/ja/articles/whatsapp)でも、1対1の会話は端末どうしの暗号で守られている。

## 「Telegramに移って」と言われたら

SNSで見つけた仕事や投資の話で、途中からTelegramやSignalへ移るように言われる。日本の警察は、これをはっきりとした危険の印として挙げている。

:::fact
流れは決まっている。SNSに「高額」「即日即金」の募集が出る。応募すると、TelegramやSignalへ移される。身分証や住所、家族のことを送らせ、断れば脅す。2025年に、匿名のグループによるとみられる詐欺や強盗などで捕まった6,679人のうち、約3割は、SNSの募集がきっかけだった（参議院の調査資料、2026年8月）。
:::

身分証を送ってしまったあとでも、遅くはない。

:::fact
警察は「いつの段階であっても」相談してほしいと呼びかけ、相談した人とその家族を保護するとしている。相談の電話は#9110。急ぐときは110番（神奈川県警、愛知県警）。
:::

- **仕事や投資の話で、別のアプリに移る必要はない**。まともな会社は、会社の名前と電話番号で連絡してくる。
- **口座、SIM、身分証を売らない、貸さない**。Telegramでは、日本の口座が30万〜50万円などの値段で募られていることが確認されている（トレンドマイクロ、2025年11月）。渡した人も罪に問われる。
- **家族のスマートフォンに入っていたら、まず聞く**。海外の友人や、ゲーム、技術の集まりで使う人も多い。入っていること自体は、悪いことではない。

## 使うなら、初めに変える設定

「設定」の「プライバシーとセキュリティ」を開き、上から順に見ていく。

1. **電話番号**。見せる相手を「だれにも見せない」にする。初めは、自分を連絡先に入れている人に見える。
2. **グループへの招待**。自分を入れられる人を、連絡先の人だけにする。知らない投資のグループに入れられるのを防げる。
3. **2段階の認証**。SMSの番号に加えて、自分で決めたパスワードを付ける。番号を盗まれても、それだけでは入られない。
4. **ログイン中の端末**。覚えのない端末があれば切る。

届いた番号は、だれにも教えない。「安全のための確認」と名乗るメッセージが来ても、同じだ。

:::fact
パソコン版の7.2.9より前には、細工されたリンクを1回押すだけで、アカウントを乗っ取られるおそれがあった。2026年9月17日の7.2.9で直っている。悪用は報告されておらず、Telegramは危険はほとんどなかったとしている（Cybernews）。
:::

12月には、細工された音声を再生すると危ない、という穴も話題になった。原因は多くのアプリが使う部品で、Telegramは夏のうちに直していたと、Durov氏が説明している。どちらも、**新しい版にしてあれば心配はいらない**。

## 有料プランは、いるか

「Telegram Premium」は、日本のApp Storeで月650円だ。

:::fact
送れるファイルが4GBになり、音声を文字に直せて、広告が消える。12月には、読んでいるチャンネルとおすすめを並べる「ニュース」の画面が、有料の人だけに加わった。公式のボットから買うと、アプリの店の手数料がない分だけ安くなるが、値段は国によって違う（App Store、AdminHub、Meduza）。
:::

連絡に使うだけなら、いらない。海外のニュースのチャンネルを毎日たくさん読む人には、翻訳と要約が役に立つ。

12月には、パソコンの中の作業を代わりに行うAI「Dictator」の試用版も出た。会話の中を探し、用事やファイルを拾い出せる。シークレットチャットは見られない。試した記者は、設定に2時間ほどかかり、個人の情報を任せてよいという説明には納得しにくいと書いている（Meduza）。急いで入れる必要はない。

## ある日、使えなくなるかもしれない

Telegramは、国や店に止められることの多いアプリでもある。

| いつ | 何が起きたか |
| --- | --- |
| 2026年2月 | ロシアが利用を制限した |
| 6月 | インドが、漏れた試験の問題が出回ったとして一時的に止めた |
| 8月4日 | App Storeから約1時間消えた。Appleは、子どもの性的な画像が見つかったためと説明した |
| 11月16日 | イラクとヨルダンが禁じた |

:::fact
Telegramは、2026年に、子どもの性的な画像に関わるグループとチャンネルを33万7,900件以上止めたとしている（Wikipedia）。この数字を外部が確かめたものではない。
:::

仕事や家族の連絡を、これ1つに頼らないほうがよい。海外へ行く前には、行き先で使えるかも見ておきたい。

## 技術構成

::techstack

通信の決まりを自分たちで作ったことが、いちばんの特徴だ。

:::fact
「MTProto」という決まりは、電波の弱い携帯電話でも確実に届くこと、大きなファイルを速く送ることを目指している。シークレットチャットと通話では、運営が知らない鍵を2人の端末だけで作る。通話では、画面に出る4つの絵文字を声で読み合わせ、同じなら途中でのぞかれていないと分かる（Telegramの技術FAQ）。
:::

アプリの中身は公開されている。だれでも、店で配られている版が、公開されたものと同じかを確かめられる。いっぽう、サーバーの中身は公開されていない。

:::guess
すべてを端末どうしの暗号にしないのは、便利さを選んだ結果とみられる。何台もの端末で同じ会話を開き、20万人のグループで過去の話を探すには、サーバーに読める形で置くほうが、ずっと作りやすい。
:::

## ビジネスモデル

長いあいだ、創業者のお金と借り入れで動いてきた。いまは、広告、有料プラン、暗号資産に関わる契約の3つから収入を得ている。

:::fact
2025年1〜6月の売上は8億7,000万ドルで、前の年の同じ時期より65%増えた。その3分の1ほどは、暗号資産のToncoinに関わる契約からだった。いっぽうで、持っていたToncoinの値下がりにより、2億2,000万ドルを超える最終赤字になった。会計の監査を受けていない数字だ（英Financial Timesの報道をTradingViewが紹介）。
:::

個人の情報の扱いも、ほかの広告のサービスと少し違う。広告は、1,000人以上が登録する公開のチャンネルなどに、話題に合わせて出る。1対1の会話の中身と連絡先は、広告に使わないとしている。AIの学習に使うかどうかは、確認したプライバシーポリシーには書かれていない。

:::fact
創業者には、2つの国で手続きが続いている。フランスでは、犯罪を防ぐ対応が足りなかったなどとして捜査を受けている。ロシアは2026年の夏、テロを助けた疑いをかけた。どちらも、有罪と決まったものではない。会社は、株式の上場の前に、法律の問題を片付ける必要があると投資家に説明したと伝えられている（Wikipedia、Meduza、QuantLogix）。
:::

1人の創業者の判断と立場に、10億人のアプリがかかっている。長く使う道具としては、ここがいちばん読みにくい。

## まとめ

Telegramは、大勢に知らせ、大勢で集まるための道具として優れている。海外のニュース、技術の集まり、大きなファイルのやり取りには便利だ。

秘密を守る道具としては、初めの状態のままでは足りない。人に読まれて困ることは、Signalで話す。

そして、仕事や投資の話で「Telegramに移って」と言われたら、そこで話を終わりにする。もう身分証を送ってしまったなら、いま#9110に電話する。
