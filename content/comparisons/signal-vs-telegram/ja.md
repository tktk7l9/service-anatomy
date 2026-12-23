---
title: "SignalとTelegramの比較 — 並べて呼ばれるが、守り方は逆"
description: "SignalとTelegramの違いを、使う人の目線で比べる。運営が会話を読めるか、裁判所に求められたときに何が渡るか、グループの人数とファイルの大きさ、電話番号の見え方、運営のお金の出どころ、「移って」と言われたときの考え方まで。2026年12月23日時点の公開情報による。"
lead: "どちらも「秘匿性の高いアプリ」と呼ばれる。だが、Telegramのふつうの会話とグループは、運営のサーバーに、運営が鍵を持つ形で置かれている。Signalには、運営が読む方法がない。大勢で集まる道具と、秘密を守る道具を、取り違えないための比較だ。"
slugA: "signal"
slugB: "telegram"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-03-31"
    claim: "Telegramの日本の料金（月650円）、Signalの有料バックアップ（月1.99ドル）、グループの人数の上限、各国での制限を確かめる"
sources:
  - label: "Matthew Green氏のブログ: Telegramのふつうの会話とグループの暗号（2024-08-25、英語）"
    url: "https://blog.cryptographyengineering.com/2024/08/25/telegram-is-not-really-an-encrypted-messaging-app/"
    accessedAt: "2026-12-23"
  - label: "Telegram公式: プライバシーポリシー（2026年8月21日改定、英語）"
    url: "https://telegram.org/privacy"
    accessedAt: "2026-12-23"
  - label: "Telegram公式: よくある質問（英語）"
    url: "https://telegram.org/faq"
    accessedAt: "2026-12-23"
  - label: "EFF: Signalの使い方（2026-06-15確認、英語）"
    url: "https://ssd.eff.org/module/how-to-use-signal"
    accessedAt: "2026-12-23"
  - label: "Signal公式サポート: グループの会話（英語）"
    url: "https://support.signal.org/hc/articles/360007319331-Group-chats"
    accessedAt: "2026-12-23"
  - label: "Signal公式サポート: つないだ端末（英語）"
    url: "https://support.signal.org/hc/en-us/articles/360007320551"
    accessedAt: "2026-12-23"
  - label: "Signal公式: 政府からの要求と回答の記録（英語）"
    url: "https://signal.org/bigbrother/"
    accessedAt: "2026-12-23"
  - label: "Signal公式ブログ: 運営にかかる費用（2023-11-16、英語）"
    url: "https://signal.org/blog/signal-is-expensive/"
    accessedAt: "2026-12-23"
  - label: "TechCrunch: Signalの無料と有料のバックアップ（2025-09-08、英語）"
    url: "https://techcrunch.com/2025/09/08/signal-introduces-free-and-paid-backup-plans-for-your-chats"
    accessedAt: "2026-12-23"
  - label: "INTERNET Watch: Telegramが裁判所の命令で渡した情報（2026-10-20）"
    url: "https://internet.watch.impress.co.jp/docs/yajiuma/2149499.html"
    accessedAt: "2026-12-23"
  - label: "TradingView: Telegramの2025年上半期の売上と赤字（2026-01-06、英語）"
    url: "https://www.tradingview.com/news/cointelegraph:01e9ad089094b:0-telegram-revenue-jumps-to-870m-in-h1-2025-2b-full-year-target-ft/"
    accessedAt: "2026-12-23"
  - label: "App Store: Telegram（日本の料金）"
    url: "https://apps.apple.com/JP/app/id686449807"
    accessedAt: "2026-12-23"
  - label: "愛知県警: 闇バイトの流れと相談先"
    url: "https://www.pref.aichi.jp/police/anzen/R06yarunayamibaito.html"
    accessedAt: "2026-12-23"
  - label: "神奈川県警: 犯罪の募集に応募してしまった人へ"
    url: "https://www.police.pref.kanagawa.jp/ps/suijyou/entry_10.html"
    accessedAt: "2026-12-23"
---

[Signal](/ja/articles/signal)と[Telegram](/ja/articles/telegram)は、日本のニュースで「秘匿性の高いアプリ」として、並べて呼ばれることが多い。ところが、中の作りはほとんど逆だ。

先に答えを書くと、**人に読まれたくない話をするならSignal。大勢で集まる、知らせを受け取る、大きなファイルを送るならTelegram**。Telegramを「安全だから」という理由で選ぶのは、向いていない。この記事では、2026年12月23日の時点で確かめられた情報から、その理由を書く。

## 運営に読めるか

| | Signal | Telegram |
| --- | --- | --- |
| ふつうの1対1の会話 | 読めない | 読める作り |
| グループの会話 | 読めない | 読める作り |
| 特別に守られた会話 | すべてが初めから | 「シークレットチャット」を自分で選んだときだけ。2人の会話に限る |
| 通話 | 読めない | 読めない |
| 会話の置き場所 | 自分の端末。預けるバックアップも、端末で暗号にしてから | 運営のサーバー |

:::fact
Telegramのふつうの会話とグループは、アプリとサーバーのあいだで暗号になる。鍵は運営が持つ。グループを端末どうしの暗号にする方法はない。Signalは、文字も、グループも、添付のファイルも、端末どうしの暗号になっている（暗号学者のMatthew Green氏、EFF）。
:::

「読める作り」は、「いつも読まれている」という意味ではない。Telegramは、会話の中身を広告に使わないとしている。違うのは、守られている理由だ。Telegramでは約束が、Signalでは仕組みが守っている。

:::pull
Telegramは「見ません」と約束する。Signalは、見る方法を持たない。
:::

## 求められたとき、何が渡るか

| | Signal | Telegram |
| --- | --- | --- |
| 渡しうるもの | 登録した日時と、最後に接続した日 | 電話番号とIPアドレス |
| 手元に残す記録 | 上の2つだけ | IPアドレス、使った端末などを最大12か月 |
| 渡す条件 | 裁判所の命令などがあったとき | 規約に反する犯罪の容疑者だと確かめる、裁判所の命令があるとき |

:::fact
Telegramは、2024年に米国だけで2,200人以上の情報を渡した。2026年10月に公開された裁判の記録では、利用者の番号、電話番号、IPアドレス、日時が渡されていた。会話の中身は含まれていない（INTERNET Watch）。
:::

犯罪に使っても見つからない、という話は、どちらのアプリにも当てはまらない。相手の端末が押収されれば、そこに会話が残っている。

## できることの大きさ

ここは、Telegramのほうがはるかに大きい。

| | Signal | Telegram |
| --- | --- | --- |
| グループの人数 | 1,000人まで | 20万人まで |
| 一方的に知らせるチャンネル | ない | 登録する人の数に上限なし |
| ファイル | 写真や書類を送るには足りる | 1つ2GBまで。有料なら4GBまで |
| 同じ会話を見られる端末 | スマートフォン1台と、つないだ5台まで | 何台でも。過去の会話が全部出る |
| 新しい端末をつないだとき | 会話の全部と、直近45日分の写真や動画を写せる | サーバーにあるものが、そのまま出る |

:::guess
便利さの差は、守り方の差から生まれている。サーバーに会話を置けば、どの端末でも開け、20万人の話を探せる。置かないと決めれば、その分だけ手間が増える。どちらかが怠けているのではなく、選んだものが違うとみられる。
:::

## 番号を知られずに使えるか

どちらも、登録には電話番号がいる。相手に番号を見せるかどうかは、初めの状態が違う。

:::fact
Signalは、番号を見せる相手が、初めから「だれにも見せない」になっている。番号で自分を探せるかは、初めは「全員」なので、気になる人は変える（EFF、2026年6月）。Telegramは、自分を連絡先に入れている人に番号が見える。どちらも、名前だけでつながることができる（Telegram公式のFAQ）。
:::

Telegramを使うなら、番号を見せる相手と、グループに入れられる人の2つを、初めに変えておきたい。知らない投資のグループに入れられることを防げる。

## お金は、どこから来るか

| | Signal | Telegram |
| --- | --- | --- |
| 運営 | 米国の非営利団体 | ドバイに拠点を置く会社 |
| 収入 | 寄付と、月1.99ドルのバックアップ | 広告、月650円の有料プラン、暗号資産に関わる契約 |
| 広告 | なし | 公開のチャンネルなどに出る |

:::fact
Telegramの2025年1〜6月の売上は8億7,000万ドルで、持っている暗号資産の値下がりにより、2億2,000万ドルを超える赤字だった。監査を受けていない数字だ（TradingViewが紹介したFinancial Timesの報道）。Signalは、年に約5,000万ドルがかかると見積もり、寄付で集めている（Signalの公式ブログ）。
:::

どちらにも、続くかどうかの不安はある。Signalは寄付が細れば、Telegramは創業者の裁判や各国の禁止で、使いにくくなるかもしれない。大切な連絡先は、電話番号でも控えておきたい。

## 「移って」と言われたとき

2つのアプリが並べて呼ばれる理由は、犯罪の募集にある。SNSで「高額」の仕事に応募すると、どちらかに移るように言われる。

:::fact
警察は、特定の通信アプリへの誘導を、闇バイトの印として挙げている。身分証を送ってしまったあとでも、相談すれば本人と家族を保護するとしている。相談の電話は#9110（愛知県警、神奈川県警）。
:::

これは、アプリの良し悪しの話ではない。記者、弁護士、海外と働く人にも、ふつうに使われている。危ないのは、**仕事やお金の話の途中で、別のアプリへ移そうとする相手**のほうだ。

## 選び方

- **家族や友人との、読まれたくない話**: Signal。
- **3人以上で、守られた会話をしたい**: Signal。Telegramのグループは守られない。
- **海外のニュースや、技術の集まりに入りたい**: Telegram。
- **大きな動画や資料を送りたい**: Telegram。ただし、秘密のものは送らない。
- **日本の家族や友人と、ふつうに連絡したい**: どちらでもなく、相手がいる[LINE](/ja/articles/line)のほうが早い。守りの差は[LINEとSignalの比較](/ja/compare/line-vs-signal)にまとめた。

両方を入れて、役割を分ける人も多い。そのときは、1つだけ決めておくとよい。**秘密は、Telegramに書かない**。
