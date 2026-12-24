---
service: "Signal"
title: "照会されても渡せるのは2つの日付だけ — Signalが徹底する「持たない」という設計"
description: "エンドツーエンド暗号化メッセンジャーSignal。政府の照会に開示できるのが登録日と最終接続日だけになるまでデータ保持を削った設計、耐量子暗号PQXDHへの先行移行、約50人（2023年時点）で回し、2025年に年約5,000万ドルを見込む非営利の台所事情までを公式ブログと公開資料から解剖する。"
lead: "裁判所の召喚状にSignalが提出できるのは、アカウント登録日と最終接続日——2つの日付だけだ。渡さないのではなく、設計として持っていない。約50人のチームが寄付だけで運営し、量子コンピュータ時代の暗号にも先行して移行したこの非営利メッセンジャーの構造を解剖する。"
category: consumer-app
tags: [messaging, encryption, privacy, nonprofit, open-source]
publishedAt: "2026-07-21"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://signal.org/"
vendor: "Signal Technology Foundation"
origin: "US"
heroTheme: "signal"
scores: { product: 4.0, ux: 4.0, tech: 5.0, business: 3.5 }
techStack:
  - layer: "暗号プロトコル"
    name: "Signal Protocol (PQXDH)"
    confidence: confirmed
    evidence: "公式ブログ（2023-09-19）に、鍵合意プロトコルをPQXDHへ更新し、既存のX25519に耐量子のCRYSTALS-Kyberを組み合わせて「両方を破らないと復号できない」設計にしたと明記"
    evidenceUrl: "https://signal.org/blog/pqxdh/"
  - layer: "耐量子鍵カプセル化"
    name: "CRYSTALS-Kyber + X25519"
    confidence: confirmed
    evidence: "公式ブログに、Harvest Now, Decrypt Later（今収集して量子計算機で後に復号する）攻撃への対策として両方式の併用を明記"
    evidenceUrl: "https://signal.org/blog/pqxdh/"
  - layer: "耐量子ラチェット"
    name: "SPQR + ML-KEM"
    confidence: confirmed
    evidence: "公式ブログ（2025-10-02）に、既存のDouble Ratchetと並行して動くSparse Post-Quantum Ratchet（SPQR）を導入し、両者の鍵を混ぜる「Triple Ratchet」にしたと明記。鍵カプセル化はML-KEM 768"
    evidenceUrl: "https://signal.org/blog/spqr/"
  - layer: "コアライブラリ"
    name: "libsignal + Rust"
    confidence: confirmed
    evidence: "公式GitHubリポジトリ（signalapp/libsignal）の主要言語がRustであることを実確認（2026-09-28）。クライアント横断の暗号実装をRustで共通化"
    evidenceUrl: "https://github.com/signalapp/libsignal"
  - layer: "サーバー"
    name: "Signal-Server + Java"
    confidence: confirmed
    evidence: "公式GitHubリポジトリ（signalapp/Signal-Server）が公開されており、主要言語がJavaであることを実確認（2026-09-28）"
    evidenceUrl: "https://github.com/signalapp/Signal-Server"
  - layer: "公式サイト配信"
    name: "Cloudflare"
    confidence: confirmed
    evidence: "当サイトのHTTPヘッダー実観測（server: cloudflare・cf-cache-status・cf-ray、2026-07-21に観測し2026-09-28に再観測して変化なし）"
    evidenceUrl: "https://signal.org/"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "有料のバックアップ", monthly: 1.99 }
  note: "メッセージと通話は無料。お金がかかるのは、100GBまでの写真や動画を残すバックアップだけ。"
  sourceUrls:
    - "https://techcrunch.com/2025/09/08/signal-introduces-free-and-paid-backup-plans-for-your-chats"
sources:
  - label: "Signal公式ブログ: Signal is expensive（運営コスト内訳・年約5,000万ドル・2023-11-16）"
    url: "https://signal.org/blog/signal-is-expensive/"
    accessedAt: "2026-09-28"
  - label: "Signal公式ブログ: PQXDH — 耐量子鍵合意への移行（2023-09-19）"
    url: "https://signal.org/blog/pqxdh/"
    accessedAt: "2026-09-28"
  - label: "Signal公式: Government Requests（照会対応の全文公開・開示できるのは登録日と最終接続日のみ）"
    url: "https://signal.org/bigbrother/"
    accessedAt: "2026-12-21"
  - label: "Signal公式ブログ: 電話番号プライバシーとユーザーネーム導入"
    url: "https://signal.org/blog/phone-number-privacy-usernames/"
    accessedAt: "2026-09-28"
  - label: "Signal公式ブログ: Signal Protocol and Post-Quantum Ratchets（SPQR・Triple Ratchet・2025-10-02）"
    url: "https://signal.org/blog/spqr/"
    accessedAt: "2026-09-28"
  - label: "Signal公式ブログ: Signal is Serious About Protecting Your Privacy（OSのAIエージェントへの対策・2026-11-20）"
    url: "https://signal.org/blog/protecting-your-privacy/"
    accessedAt: "2026-12-21"
  - label: "Help Net Security: Signal blocks AI assistants from peeking at your private messages（2026-11-23）"
    url: "https://www.helpnetsecurity.com/2026/11/23/signal-blocks-ai-assistants-screenshots/"
    accessedAt: "2026-12-21"
  - label: "Signal公式ブログ（記事一覧: 2026年のメッセージのピン留め・Automatic Key Verification ほか）"
    url: "https://signal.org/blog/"
    accessedAt: "2026-12-21"
  - label: "TechCrunch: Signal introduces free and paid backup plans for your chats（2025-09-08）"
    url: "https://techcrunch.com/2025/09/08/signal-introduces-free-and-paid-backup-plans-for-your-chats"
    accessedAt: "2026-12-22"
  - label: "CyberInsider: Signal vows to leave European market if Chat Control becomes law"
    url: "https://cyberinsider.com/signal-vows-to-leave-european-market-if-chat-control-becomes-law/"
    accessedAt: "2026-12-22"
  - label: "Wikipedia: Chat Control（2026年の採決と規則2026/1881の経過）"
    url: "https://en.wikipedia.org/wiki/Chat_Control"
    accessedAt: "2026-12-22"
  - label: "Patrick Breyer: Chat Control 2.0 Talks End Without Deal（2026-12-09・法案に反対する元欧州議会議員のブログ）"
    url: "https://www.patrick-breyer.de/en/chat-control-2-0-talks-end-without-deal-eu-member-states-block-child-protection-law/"
    accessedAt: "2026-12-22"
  - label: "The Hacker News: FBI Warns Russian Intelligence Hackers Target Signal Backup Recovery Keys（2026-06-26）"
    url: "https://thehackernews.com/2026/06/fbi-warns-russian-intelligence-hackers.html"
    accessedAt: "2026-12-22"
  - label: "BleepingComputer: Signal adds security warnings for social engineering, phishing attacks（2026-05-12）"
    url: "https://www.bleepingcomputer.com/news/security/signal-adds-security-warnings-for-social-engineering-phishing-attacks/"
    accessedAt: "2026-12-22"
  - label: "A Digital Boom: Signalはカナダを離れるのか（2026-12-17）"
    url: "https://adigitalboom.com/news/is-signal-leaving-canada/"
    accessedAt: "2026-12-22"
  - label: "CyberInsider: カナダで法案C-22が成立（2026-12-10）"
    url: "https://cyberinsider.com/canada-bill-c-22-lawful-access-privacy/"
    accessedAt: "2026-12-22"
incidents:
  - date: "2026-06-26"
    kind: "takeover"
    summary: "サポートを名乗る相手が、バックアップの復元用の鍵をチャットに貼らせる手口に、FBIなどが注意を呼びかけた。3月の警告では、世界で数千のアカウントが被害に遭ったとされる。Signalの暗号やアプリが破られたわけではない。"
    advice: "復元用の鍵は、だれにも渡さない。渡してしまったら設定で作り直し、「リンク済みデバイス」に知らない端末がないかを見る。"
    sourceUrls:
      - "https://thehackernews.com/2026/06/fbi-warns-russian-intelligence-hackers.html"
---

## サービス解説

Signalはエンドツーエンド暗号化を既定とするメッセンジャーだ。運営は501(c)(3)の非営利団体Signal Technology Foundationで、広告も投資家も持たず、寄付で運営される。メッセージ・通話・プロフィール・グループ情報・連絡先——運営自身がそのどれにもアクセスできない設計を掲げる。

:::fact
公式の照会対応ページには、実際に受けた召喚状・捜索令状と回答が原文で公開されている（2016年の初例から、2026年3月と11月に受けたワシントンD.C.の連邦地裁の大陪審召喚状まで）。エンドツーエンド暗号化とデータ最小化により、法的強制があってもSignalが提供できるのは「アカウント登録日時」と「最終接続日」の2点だけだと明記される。運営コストも公式ブログ（2023年11月）で開示されている。2023年時点の年額はストレージ130万ドル・サーバー290万ドル・帯域280万ドル・SMS認証約600万ドルで、インフラ全体で約1,400万ドル。人件費は約50人のフルタイムスタッフで約1,900万ドル。そのうえで、2025年には運営に年約5,000万ドルが必要になると見積もっている。
:::

:::pull
「渡さない」のではない。「持っていない」。照会への回答が2つの日付になるのは方針ではなく、アーキテクチャの帰結だ。
:::

訂正（2026年12月22日）。これまでの版では、有料のプランを持たないと書いていたが、誤りだった。2025年9月に、写真や動画も残せる月1.99ドルの有料バックアップが始まっている。

訂正（2026年9月28日）。初版では、ストレージ・サーバー・帯域・SMS認証・人件費の内訳を「2025年の年約5,000万ドル」の内訳として書いていたが、誤りだった。公式ブログの内訳はいずれも2023年時点の年額で、年約5,000万ドルは2025年の見込み額である（内訳の合計は5,000万ドルにならない）。あわせて、出典を示せない他社の運営規模との比較を削除した。

::scorecard

## UX分析

SignalのUXは「セキュアであることを意識させない」ことに向けられている。暗号は設定項目ではなく前提であり、使い心地は普通のメッセンジャーと変わらない。

- **暗号化はオプトインではなくデフォルト**。セキュリティを「上級者向け設定」にしない判断が、暗号化メッセージングを専門家の道具から日常の道具に変えた。
- **普通のアプリとして成立している**。ステッカー・音声/ビデオ通話・ストーリーと、機能面で主流メッセンジャーに追随する。「安全だが不便」という定番のトレードオフを拒否する製品方針だ。
- **電話番号への依存を段階的に手放している**。ユーザーネーム機能の導入で、電話番号を知らせずに会話を始められるようになった。連絡先=電話帳という同期の簡単さと、番号という個人情報の露出のバランスを取り直している。
- **メタデータ最小化の代償も見える**。既読やプロフィールの同期が競合よりも保守的に振る舞う場面があり、「持たない」設計は時に利便の遅れとして表面化する。

:::fact
2026年11月20日の公式ブログで、SignalはOSに組み込まれたAIエージェントから会話を守る対策を発表した。Help Net Securityによれば、iOS 27ではアプリ内のスクリーンショットを止めてSiriのAIにメッセージを読ませない設定「Block Siri AI」を加え、AndroidではGeminiなどのAIアシスタントが画面を読もうとすると「画面セキュリティ」を自動で有効にする。macOSでは確実に止める手段がOSから提供されていないとして、Siriの設定でSignalを除外するよう案内している。プレジデントのメレディス・ウィテカーは、こうした歯止めのないままOSに統合されたAIエージェントを、アプリの層でのプライバシーに対する「存亡に関わる脅威」と書いた。
:::

## 技術構成

::techstack

:::fact
Signalの暗号プロトコルは2023年9月、鍵合意をPQXDHへ更新した。既存の楕円曲線X25519に耐量子のCRYSTALS-Kyberを重ね、「攻撃者は両方を破らない限り鍵を得られない」構成で、今のうちに暗号文を収集し将来の量子計算機で復号するHarvest Now, Decrypt Later攻撃に先回りした。

2025年10月にはさらに、既存のDouble Ratchetと並行して耐量子のSparse Post-Quantum Ratchet（SPQR、鍵カプセル化はML-KEM 768）を動かし、両者の鍵を混ぜる「Triple Ratchet」の段階的な展開を公式ブログで発表した。

2026年8月には、セーフティナンバーの照合に加えて、暗号化されたセッションに想定外の相手が入っていないかを確かめる「Automatic Key Verification」を導入している。最初の鍵合意だけでなく、会話の途中で鍵を更新し続ける部分まで耐量子化する。実装も公開されており、クライアント横断の暗号コアlibsignalはRust、サーバー実装Signal-ServerはJavaで、いずれも公式GitHubで確認できる。
:::

:::guess
主要メッセンジャーの中で最初期に耐量子暗号へ移行した動きは、Signalの本当の製品が「アプリ」ではなく「プロトコルへの信頼」であることの表れとみられる。暗号学界からの信頼が寄付と採用（他社製品への波及を含む）の源泉である以上、暗号の世代交代で後手に回ることは事業リスクそのものになる。コアをRustに寄せた設計も、メモリ安全性の欠陥が一発で信頼を毀損するという、この組織特有のリスク構造から導かれた選択と推測される。
:::

## 暗号は破られず、人がだまされる

:::fact
2026年は、Signalのアカウントを乗っ取る手口への警告が続いた。The Hacker Newsによれば、FBIとCISAは3月、ロシアの情報機関とつながる攻撃者のフィッシングで、世界で数千のアカウントがすでに侵害されたと注意を促し、6月26日には手口の変化を伝えた。Signalのサポートを名乗る相手が、バックアップを有効にさせ、復元用の鍵をチャットに貼らせる。鍵が渡ると、過去のメッセージを読まれ、アカウントも奪われうる。Signalの暗号やアプリが破られたわけではない。もし渡してしまったら、設定で新しい鍵を作り直し、「リンク済みデバイス」に見覚えのない端末がないかを確かめるよう勧めている。
:::

:::fact
Signalも画面の側で手を打った。BleepingComputerによれば、5月に、直接連絡してきた相手への「名前は未確認」という表示、共通のグループがないことの表示、新しい相手からの連絡を受ける前の確認などを加えた。Signalが登録コードやPIN、復元用の鍵を尋ねることはない、とその場で伝える。
:::

:::guess
復元用の鍵は、2025年に始まったバックアップとともに生まれた。端末をなくしても会話を取り戻せる便利さは、その鍵を持つ人なら誰でも取り戻せることと表裏の関係にある。運営が中身を持たない設計を貫くほど、最後の守りは利用者の手元の鍵に集まり、攻撃もそこへ向かうとみられる。
:::

## ビジネスモデル

Signalの収益の柱は寄付だ。広告もデータ販売も持たない。有料の機能は、2025年9月に始めたバックアップの追加容量だけだ。

:::fact
公式ブログ（2023年11月）は運営コストの内訳を公開し、2025年に年約5,000万ドルを要すると見積もる。2023年時点の内訳では、SMS認証費用が年約600万ドルと、ストレージ（130万ドル）や帯域（280万ドル）を大きく上回る。運営は約50人のフルタイムスタッフで、人件費は年約1,900万ドルとされる（いずれも2023年時点）。
:::

:::fact
2025年9月、Signalは初めての有料の機能を出した。TechCrunchによれば、端末で作った64文字の鍵で暗号化してから預けるバックアップで、無料では文章（100MBまで）と直近45日分の写真や動画を、月1.99ドルを払うと100GBまでの写真や動画をすべて残せる。Signalは、有料にしたのは保存の費用をまかなうためだと説明している。
:::

:::guess
コスト全文を公開するという異例の行動自体が、寄付モデルの営業活動とみられる。監視型広告を拒否する以上、支払う理由を作れるのは透明性だけであり、「あなたのデータで稼がない代わりに、台所事情をすべて見せる」という交換を提示している。ただし年5,000万ドルを寄付で恒常的に賄えるかは未知数で、利用者数に比例して帯域・認証コストが増える構造は、成長がそのまま財務リスクになるという非営利特有の緊張を抱えていると推測される。
:::

## 法律が「持つこと」を求めたとき

:::fact
EUでは、児童の性的虐待の画像を見つけるためにメッセージの走査を求める、通称「Chat Control」の議論が続いている。CyberInsiderによれば、Signalは、暗号化された会話を走査させる法律ができれば欧州の市場から離れると表明している。2026年の経過をまとめたWikipediaによれば、事業者が自主的に走査することを認める時限の規則は4月3日にいったん切れ、7月に新しい規則（2026/1881）として復活して、2028年4月3日まで続く。恒久的な法律の交渉は、反対派の元欧州議会議員Patrick Breyer氏のブログによれば、2026年12月8日の夜に合意のないまま終わり、2027年に再開される可能性がある。
:::

:::fact
カナダでも同じ問いが現実になった。2026年12月16日、指定した事業者に通信の記録を最長6か月保存させることなどができる法律（法案C-22）が成立した。A Digital Boom（12月17日）によれば、Signalの副社長Udbhav Tiwari氏は6月に下院の委員会で、「頼ってくれる人々を裏切るか、市場を離れるかの選択を迫られたら、私たちは離れる」と述べていた。成立後の新しい声明は見当たらず、事業者の義務を定める部分が始まる日も決まっていない。
:::

:::guess
Signalにとって、この議論は料金や機能の問題ではなく、製品が成り立つかどうかの問題だとみられる。「持っていないから渡せない」という説明は、持つことを法律で義務づけられた瞬間に使えなくなる。市場から離れるという宣言は脅しというより、設計を変えないことを先に決めた組織に残る、唯一の答え方だと読める。
:::

X vs Blueskyの比較解剖で見た「見る透明性」と「出る透明性」に続けるなら、Signalの答えは第三の透明性——「そもそも見るものが存在しない」だ。照会への回答が2つの日付に縮むまでデータを削り、コストは全公開し、暗号は量子時代に先回りする。持たないことを徹底する設計は、信頼をアーキテクチャで証明するという、もっとも硬い形の約束である。
