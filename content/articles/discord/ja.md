---
service: "Discord"
title: "ゲーマーの溜まり場が国家規模になった — 数兆メッセージを支えるDiscordの現実主義"
description: "2億人が集まるコミュニケーション基盤Discord。ElixirにRustを足し、CassandraをScyllaDBに替え、数兆件のメッセージを9日で移行した現実主義のエンジニアリングと、広告を拒んできたNitro中心のビジネスモデルを公式ブログの一次情報から解剖する。"
lead: "ゲーム中の音声チャットから始まった溜まり場は、2022年の時点で数兆件のメッセージを蓄え、約200万req/秒でデータベースを叩く国家規模のインフラになっていた。Discordの技術史は流行の追跡ではなく「困るまで替えない」現実主義の記録だ。公式エンジニアリングブログを一次情報として解剖する。"
category: consumer-app
tags: [chat, community, elixir, rust, realtime]
publishedAt: "2026-07-17"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://discord.com/"
vendor: "Discord"
origin: "US"
heroTheme: "discord"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 3.5 }
techStack:
  - layer: "リアルタイム基盤"
    name: "Elixir (BEAM)"
    confidence: confirmed
    evidence: "Elixir公式サイトの導入事例に、ゲートウェイ等のリアルタイム基盤として大規模採用と明記（2020-10）"
    evidenceUrl: "https://elixir-lang.org/blog/2020/10/08/real-time-communication-at-scale-with-elixir-at-discord/"
  - layer: "メッセージデータベース"
    name: "ScyllaDB (migrated from Cassandra)"
    confidence: confirmed
    evidence: "公式エンジニアリングブログ（2023-03）にCassandra 177ノード→ScyllaDB 72ノードへの移行と明記"
    evidenceUrl: "https://discord.com/blog/how-discord-stores-trillions-of-messages"
  - layer: "メッセージデータベース（2022年まで）"
    name: "Apache Cassandra"
    confidence: confirmed
    evidence: "公式エンジニアリングブログ（2023-03）に、2022年初頭にCassandra 177ノードで数兆件のメッセージを保持し、その後ScyllaDBへ移行したと明記"
    evidenceUrl: "https://discord.com/blog/how-discord-stores-trillions-of-messages"
  - layer: "データサービス層"
    name: "Rust"
    confidence: confirmed
    evidence: "同記事に、APIとDBの間のデータサービスとリクエスト合流(coalescing)をRustで実装と明記"
    evidenceUrl: "https://discord.com/blog/how-discord-stores-trillions-of-messages"
  - layer: "クラウド基盤"
    name: "Google Cloud (Persistent Disk / Local SSD)"
    confidence: confirmed
    evidence: "公式ブログ（2022-08）に「ハードウェアの大半はGoogle Cloud上」と明記。Local SSDとPersistent Diskを組み合わせた「スーパーディスク」構成を解説"
    evidenceUrl: "https://discord.com/blog/how-discord-supercharges-network-disks-for-extreme-low-latency"
  - layer: "音声/映像"
    name: "WebRTC"
    confidence: confirmed
    evidence: "公式ブログ（2018）に同時250万音声ユーザーをWebRTCで捌く構成として明記"
    evidenceUrl: "https://discord.com/blog/how-discord-handles-two-and-half-million-concurrent-voice-users-using-webrtc"
  - layer: "クライアント"
    name: "React / React Native"
    confidence: confirmed
    evidence: "公式ブログにReact Native継続採用の技術判断を明記（2018時点・以降の構成変更は各公式記事参照）"
    evidenceUrl: "https://discord.com/blog/why-discord-is-sticking-with-react-native"
  - layer: "CDN"
    name: "Cloudflare"
    confidence: likely
    evidence: "当サイトのHTTPヘッダー実観測（server: cloudflare / cf-cache-status: HIT、2026-09-28）。公式ドキュメントでの明言は見当たらない"
sources:
  - label: "Discord公式ブログ: How Discord Stores Trillions of Messages（2023-03）"
    url: "https://discord.com/blog/how-discord-stores-trillions-of-messages"
    accessedAt: "2026-09-28"
  - label: "Discord公式ブログ: ネットワークディスクの高速化（2022-08・GCP明記）"
    url: "https://discord.com/blog/how-discord-supercharges-network-disks-for-extreme-low-latency"
    accessedAt: "2026-09-28"
  - label: "Elixir公式: Real time communication at scale with Elixir at Discord（2020-10）"
    url: "https://elixir-lang.org/blog/2020/10/08/real-time-communication-at-scale-with-elixir-at-discord/"
    accessedAt: "2026-07-17"
  - label: "Discord公式ブログ: WebRTCで同時250万音声ユーザー（2018）"
    url: "https://discord.com/blog/how-discord-handles-two-and-half-million-concurrent-voice-users-using-webrtc"
    accessedAt: "2026-07-17"
  - label: "Business of Apps: Discord統計（MAU2億超等の推計・随時更新）"
    url: "https://www.businessofapps.com/data/discord-statistics/"
    accessedAt: "2026-07-17"
  - label: "Wikipedia: Discord（MAU・IPO申請報道・Nitro料金の集約）"
    url: "https://en.wikipedia.org/wiki/Discord"
    accessedAt: "2026-09-28"
  - label: "BleepingComputer: Discord to let search engines index public server messages（2026-10-28）"
    url: "https://www.bleepingcomputer.com/news/security/discord-to-let-search-engines-index-public-server-messages/"
    accessedAt: "2026-12-21"
  - label: "Discord公式ブログ: Getting Global Age Assurance Right: What We Got Wrong and What's Changing（2026-02-24）"
    url: "https://discord.com/blog/getting-global-age-assurance-right-what-we-got-wrong-and-whats-changing"
    accessedAt: "2026-12-22"
  - label: "The Next Web: Discord rolls out global age checks that sort most users automatically（2026-09-27）"
    url: "https://thenextweb.com/news/discord-global-age-checks-teen-default"
    accessedAt: "2026-12-22"
  - label: "shattered.io: Discord Age Verification（2025年10月の委託先からの流出と2026年12月の規約の改定の整理、2026-12-18）"
    url: "https://shattered.io/discord-age-verification-ico-13-of-14-providers-dec-15-privacy-policy-dec-18/"
    accessedAt: "2026-12-22"
  - label: "Discord公式: Nitro"
    url: "https://discord.com/nitro"
    accessedAt: "2026-12-22"
  - label: "Discordヘルプ: File Attachments FAQ（2026-12-21更新）"
    url: "https://support.discord.com/hc/en-us/articles/25444343291031"
    accessedAt: "2026-12-23"
  - label: "Discord公式ブログ: すべての音声・ビデオ通話がエンドツーエンド暗号化に（2026-05-18）"
    url: "https://discord.com/blog/every-voice-and-video-call-on-discord-is-now-end-to-end-encrypted"
    accessedAt: "2026-12-23"
  - label: "FOX 7 Austin: テキサス州でDiscordが英国並みの安全設定に合意（2026-07-27）"
    url: "https://www.fox7austin.com/news/texas-forces-discord-implement-uk-style-age-verification-safety-rules"
    accessedAt: "2026-12-22"
  - label: "Courthouse News Service: フロリダ州司法長官がDiscordを提訴（2026-10-15）"
    url: "https://www.courthousenews.com/florida-ag-sues-discord-over-child-safety-concerns/"
    accessedAt: "2026-12-22"
  - label: "LegalHelp: Discordをめぐる各州の訴訟のまとめ（2026-12-22閲覧）"
    url: "https://legalhelp.us/discord-lawsuit-state-ag-suits-texas-order-and-mdl/"
    accessedAt: "2026-12-22"
  - label: "PPC Land: Discordの12月15日の規約と広告IDの収集（2026）"
    url: "https://ppc.land/discords-december-15-policy-names-ad-ids-it-collects-on-sponsored-content/"
    accessedAt: "2026-12-22"
  - label: "Pryv: DiscordはデータをAIに使うか"
    url: "https://www.pryv.ai/guides/does-discord-use-your-data-for-ai"
    accessedAt: "2026-12-22"
  - label: "Digital Citizen: DiscordのボットDouble Counterの情報流出（2026年10月、英語）"
    url: "https://www.digitalcitizen.life/double-counter-discord-bot-breach-275000-emails/"
    accessedAt: "2026-12-23"
  - label: "Discord公式: サポートの委託先への不正アクセス（2025-10-03、10-09更新）"
    url: "https://discord.com/press-releases/update-on-security-incident-involving-third-party-customer-service"
    accessedAt: "2026-12-23"
  - label: "GameBusiness.jp: Twitchの新しい社長にDiscordの会長（2026-12-04）"
    url: "https://www.gamebusiness.jp/article/2026/12/04/28989.html"
    accessedAt: "2026-12-23"
  - label: "Discordヘルプ: Nitroの解約（英語）"
    url: "https://support.discord.com/hc/articles/19580873036695"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "メッセージなどのデータ"
      use: unstated
  note: "年齢層の推定などの機械学習に使うことはあると書くが、大規模言語モデルの学習に使うかは述べていない。改善のための利用は「Use Data to Improve Discord」でオフにできる。"
  sourceUrls:
    - "https://ppc.land/discords-december-15-policy-names-ad-ids-it-collects-on-sponsored-content/"
    - "https://www.pryv.ai/guides/does-discord-use-your-data-for-ai"
incidents:
  - date: "2025-10-03"
    kind: "leaked"
    via: "5CA（サポートの委託先）"
    summary: "サポートに問い合わせた人の氏名、メールアドレス、やり取りの内容などが流出した。年齢の確認のために送った身分証の写真も、約7万人分が見られた可能性がある。パスワードとカード番号の全桁は含まれない。"
    advice: "Discordからの連絡は noreply@discord.com からのメールだけで、電話はかけないという。"
    sourceUrls:
      - "https://discord.com/press-releases/update-on-security-incident-involving-third-party-customer-service"
  - date: "2026-10-04"
    kind: "leaked"
    via: "Double Counter（他社のボット）"
    summary: "荒らしを見分けるボットの運営会社が侵入され、約2,800万人分のDiscordのIDとユーザー名、約2,700万件のIPアドレスとおおまかな位置、約100万件のメールアドレスが写し取られた。Discordのシステムへの侵入ではない。"
    advice: "自分のサーバーに入れているボットと、その権限を見直す。"
    sourceUrls:
      - "https://www.digitalcitizen.life/double-counter-discord-bot-breach-275000-emails/"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Nitro Basic", monthly: 2.99 }
    - { name: "Nitro", monthly: 9.99 }
  note: "米国向けの表示の額。日本の円の料金は、申し込みの画面で確かめる。"
  sourceUrls:
    - "https://discord.com/nitro"
cancellation:
  plan: "Nitro"
  ends: period-end
  refund: conditional
  note: "請求期間の終わりまで特典が続く。それまでは、やめる手続きを取り消せる。買ったのと同じ種類の端末でやめる必要があり、iPhoneで買った人はAppleの画面でやめる。返金は、公式の返金の条件に当てはまるときだけ。"
  sourceUrls:
    - "https://support.discord.com/hc/articles/19580873036695"
---

2015年、ゲーム中に使える軽い音声チャットとして生まれたDiscordは、いつの間にか勉強会・OSS・推し活・AIコミュニティまで、あらゆる「常設の溜まり場」の既定値になった。その裏側は、流行の技術を次々と試す実験場ではない。「困るまで替えない、困ったら躊躇なく替える」という現実主義の見本市だ。

## サービス解説

Discordはサーバー（コミュニティ）単位で集まる、テキスト・音声・映像のコミュニケーションサービスだ。ゲームを起点にしつつ、現在は用途を限定しない常設コミュニティ基盤として使われている。

:::fact
公式エンジニアリングブログによれば、蓄積されたメッセージは2022年初頭時点で数兆件に達し、2022年8月の記事の時点でデータベース群はおよそ200万リクエスト/秒を処理していた。業界統計ではMAUは2億人超とされる（Business of Apps集計。Wikipedia集約でも2025年時点で2億人）。収益はNitroとNitro Basicの二段のサブスクリプション、サーバーブースト、および近年導入されたQuests等のスポンサー型施策が柱で、ユーザーデータを売る広告モデルを長年採ってこなかった。
:::

:::pull
Discordの技術選定には一貫した文体がある——「ElixirはRustが必要になるまで使い、CassandraはScyllaDBが必要になるまで使う」。
:::

::scorecard

## UX分析

DiscordのUXは「常設の場所」という比喩に忠実に作られている。

- **サーバー=建物、チャンネル=部屋**。会話がスレッドの奔流に流されるSNSと違い、Discordの会話は場所に属する。この空間メタファーが、コミュニティに「帰ってくる場所」の感覚を与える。
- **音声チャンネルは「入室すれば会える」**。通話を「発信する」のではなく、部屋に入る。この非同期と同期の中間にある設計が、ゲーム由来でありながら雑談・作業通話・イベントまで自然に拡張できた理由だ。
- **通話の中身は、運営にも聞こえない**。公式ブログ（2026-05-18）によれば、2026年3月から、ステージチャンネルを除くすべての音声とビデオの通話が、初めからエンドツーエンドで暗号化されている。使っているのは公開された手順のDAVEで、パソコン、スマートフォン、ブラウザー、ゲーム機、ボットのどれでも同じだ。文字の会話は対象外で、多くの機能が文字を読める前提で作られているため、広げる計画は今はないとしている。
- **ボットAPIが文化を作った**。役職付与、音楽再生、モデレーション、ミニゲーム——サーバー主が自分の場を拡張できるボット生態系は、プラットフォームの機能開発をコミュニティに外注する仕組みとして機能している。
- **弱点は新規参加者の認知負荷**。サーバーごとに構造・ルール・文化が違い、通知設計も複雑だ。「住めば都、入るまで迷宮」という構造的な入りにくさは、成長の上限を規定し続けている。

:::fact
BleepingComputer（2026年10月28日）によれば、Discordはメンバー1,000人以上の公開コミュニティ「Discoverable Servers」（約6万3,000サーバー）について、アカウントや招待なしにWebで読める「Server Web Page」を設け、会話を検索エンジンにインデックスさせる方針を発表した。11月16日以降の会話から自動要約をページに載せ、12月中旬から対象メッセージ自体の掲載・インデックスを段階的に始める。非公開サーバーとDMは対象外で、管理者はチャンネル単位で、利用者は自分の今後のメッセージについて除外でき、18歳未満は自動的に除外される。EU・英国・カナダ・ブラジル・オーストラリア・韓国では既定で無効（オプトイン）とされる。これを含む新しい利用規約とプライバシーポリシーは、12月15日に発効した。
:::

:::fact
年齢の確認も、2026年に全利用者へ広がった。Discordは2月、確認が済むまで全員を10代向けの設定にする「teen-by-default」を3月に世界で始めると発表したが、反発を受けて年の後半に延ばした。共同創業者でCTOのStanislav Vishnevskiy氏は公式ブログ（2026-02-24）で、顔の撮影や身分証が全員に必要だと多くの人に受け取られたのは説明が足りなかったからだと認めている。世界展開は9月22日に始まった。The Next Web（2026-09-27）によれば、アカウントの古さや参加しているサーバー、活動の様子から、90%超の利用者は何も出さずに「大人」「10代」「未確認」に振り分けられ、メッセージの中身は読まないという。残りの人は、クレジットカード、アプリストアの年齢の情報、端末の中で処理する自撮りの動画、身分証の読み取りなどから選ぶ。大人と確認されないうちは、年齢制限のあるチャンネルに入れず、刺激の強い画像はぼかされる。
:::

:::fact
子どもの安全をめぐって、各州の司法長官による訴えも続いている。ニュージャージー（2025年4月）に始まり、2026年5月にネバダ、インディアナ、テキサス、10月15日にフロリダが加わった。いずれも、安全だという説明が実態と違う、年齢の確認が足りない、といった主張で、裁判所が事実を認定したものではない。テキサスでは7月、Discordが英国向けの年齢確認と安全の初期設定を90日以内に同州の利用者にも広げる仮の差し止め命令に合意した。FOX 7 Austinによれば、Discordは主張も責任も認めておらず、本案の審理は2027年に行われる。フロリダの訴えについて、Discordの広報担当者はCourthouse News Serviceに、訴状の描写は「私たちが作ってきたプラットフォームを反映していない」と述べ、アルゴリズムによるフィードや無限スクロール、公開の「いいね」がないことを挙げた。
:::

:::guess
身分証に慎重にならざるを得ない理由は、Discord自身の過去にある。2025年10月、サポートを委託していた会社が侵入され、年齢確認のために送られた身分証の写しなどが流出した。Discordの発表では、身分証の写真を見られた可能性があるのは約7万人で、委託先は5CAだった。その後、手作業で身分証を確かめる方法はやめている。「誰が、どんな立場でその部屋にいるか」を運営が知らなくても成り立ってきたのがDiscordの気楽さだった。公開サーバーの会話を検索できるようにし、同時に年齢を推定する2026年の変更は、閉じた溜まり場を、外から見え、中の人の属性も問われる場所へ少しずつ近づけているとみられる。
:::
:::fact
規約とプライバシーポリシーは、2026年12月15日に新しくなった。PPC Landによれば、利用者のデータを、年齢層の推定や通知の並べ替えなどの機械学習モデルの開発に使うことがあると書かれたが、「AI」や「生成」という言葉は出てこず、大規模言語モデルの学習に使うかどうかは述べていない。スポンサー付きの内容に反応したときの広告IDの収集も書き加えられた。Pryvによれば、機能の改善のための利用は、ユーザー設定の「データ・プライバシー」にある「Use Data to Improve Discord」でオフにできるが、安全のための利用は止まらない。
:::

## 技術構成

::techstack

:::fact
リアルタイム基盤はElixirで、Elixir公式の導入事例に大規模採用が記録されている。メッセージ保存は公式ブログ（2023年3月）に詳しく、Cassandra 177ノードの運用が限界を迎え、ScyllaDB 72ノードへ移行。過去メッセージ取得のp99レイテンシは40〜125msから15msへ、書き込みは5〜70msから5msへ改善した。移行ツールはRustで書き直され、秒間320万件を処理して数兆件を9日間で移し切った。APIとDBの間にはRust製データサービスを挟み、ホットパーティションへのリクエストを合流させる。ハードウェアの大半はGoogle Cloud上で、Local SSDとPersistent Diskを組み合わせた「スーパーディスク」により、ピーク負荷時にもディスク操作の滞留が起きなくなったことも公式に解説されている。音声・映像はWebRTCベースだ。
:::

:::fact
ボットは外の会社が動かしているので、守りの強さも会社ごとに違う。2026年10月4日、荒らしや別アカウントを見分けるボット「Double Counter」を運営するフランスのTellterが侵入された。Digital Citizenによれば、同社の報告では、約2,800万人分のDiscordのIDとユーザー名、約2,700万件のIPアドレスとおおまかな位置の記録、約100万件のメールアドレスが写し取られた。攻撃者はボットの権限も奪い、約50の大きなサーバーに自分のサーバーへの招待を投稿した。

Discordは、自社のシステムは侵入されていないとしたうえで、調査のあいだ、このボットを新しく入れられないようにした。パスワードやカード番号は含まれていないという。
:::

:::guess
構成の変遷から読み取れるのは「言語もDBも道具であり、痛みが実測されるまで替えない」という運用哲学だ。ElixirとRustの分担——並行接続の管理はBEAM、CPUバウンドな高速処理はRust——は、両言語の教科書的な適所適材として今後も参照され続けるだろう。CDNとしてCloudflareが観測されるが、静的アセット中心の利用とみられ、リアルタイム経路は自前のゲートウェイ群が担っていると推測される。
:::

訂正（2026年9月28日）。初版では、スーパーディスクの導入で「I/O待ちを約半減させた」と書いていたが、誤りだった。公式ブログ（2022年8月）が述べているのは、ピーク負荷時にディスク操作が滞留しなくなり、クエリのレイテンシも悪化しなかったこと、未処理のディスク読み取りがPersistent Diskより少なくなったことで、「約半減」という数字は記事中に見当たらない。

## ビジネスモデル

Discordの収益設計は、SNSの標準である広告モデルからの意図的な逸脱として読むのが正しい。

:::fact
公式のNitroのページ（2026年12月22日確認、米国向けの表示）によれば、Nitro Basicは月2.99ドル、Nitroは月9.99ドルだ。無料のまま送れるファイルは20MBまでで、2024年9月に25MBから10MBへ下げた上限を、2026年8月に引き上げた。Basicでは、どのサーバーでも使えるカスタム絵文字と50MBまでのファイルの送信、Nitroではそれに加えて1GBまでの送信、高画質の動画配信、Xbox Game PassのStarter Editionなどが付く。
:::

:::fact
柱はNitro（上位）とNitro Basic（廉価）のサブスクリプションで、アップロード上限やカスタム絵文字などの快適さを売る。コミュニティ側にはサーバーブーストという「場への課金」があり、近年はゲーム連動のQuestsなどスポンサー型の収益も導入された。Wikipedia集約によれば、2026年1月にゴールドマン・サックスとJPモルガンを引受人として非公開でIPOを申請したと報じられている（報道）。当サイトが確認した範囲では、2026年12月21日時点で上場や公開の登録届出書（S-1）の提出を伝える報道は見当たらない。
:::

:::fact
2026年12月、Discordの会長を6年務めたStephen Gillett氏が、2027年1月に[Twitch](/ja/articles/twitch)の社長になると発表された。Discordの会長は年の初めに退く（GameBusiness.jp）。Discordの後任の会長は、確認した記事には書かれていない。
:::

:::guess
推計ではNitro系が収益の過半を占めるとされ、広告を排してきた歴史はプライバシーとコミュニティの居心地をブランド資産に変えてきた。一方でMAU2億人という規模に対して収益化率は控えめで、報道されるIPO準備は「居心地を壊さずに単価を上げる」という難題への回答を市場に示す試験になる。Questsのような「広告ではなく報酬」型の設計は、その妥協点の探索と読める。
:::

ゲーマー向けチャットが国家規模のインフラになるまで、Discordは一度も「全部作り直し」をしていない。困った箇所だけを、実測に基づいて、確実に強い道具へ置き換える——数兆メッセージの裏にあるのは、この地味で強靭な工学の文体だ。
