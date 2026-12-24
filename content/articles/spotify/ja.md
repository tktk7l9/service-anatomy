---
service: "Spotify"
title: "「Spotifyモデル」はもう存在しない — 実在するのは1万個のリポジトリを一斉更新する仕組みだった"
description: "音楽ストリーミングの巨人Spotify。アジャイル業界で伝説化した「スクワッド」組織論の実態と現在地、KafkaからGoogle Cloud Pub/Subへの移行、数千リポジトリを自動一斉更新する「Fleet Management」までを公式エンジニアリングブログと決算資料から解剖する。"
lead: "「Spotifyモデル」という組織論を知らないアジャイル実践者はいないだろう。だが当のSpotify自身は、2012年のスナップショットに過ぎなかったその型をとうに手放している。伝説の裏で今も動いているのは、もっと地味で、もっと効いている仕組みだ。"
category: media
tags: [music-streaming, cloud-migration, engineering-culture, subscription, audio]
publishedAt: "2026-07-20"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://open.spotify.com/"
vendor: "Spotify Technology S.A."
origin: "SE"
heroTheme: "spotify"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.0 }
techStack:
  - layer: "クラウド基盤"
    name: "Google Cloud Platform"
    confidence: confirmed
    evidence: "公式エンジニアリングブログに、2016年から段階的にGCPへ移行し2018年に自社データセンター4拠点すべてを退役させたと明記"
    evidenceUrl: "https://engineering.atspotify.com/2019/12/views-from-the-cloud-a-history-of-spotifys-journey-to-the-cloud-part-1-2"
  - layer: "イベント配信基盤"
    name: "Google Cloud Pub/Sub (migrated from Kafka)"
    confidence: confirmed
    evidence: "公式エンジニアリングブログに、旧バージョンのKafkaベース基盤から2016〜2017年にGoogle Cloud Pub/Subへ移行し2017年2月に旧システムを廃止したと明記"
    evidenceUrl: "https://engineering.atspotify.com/2019/11/spotifys-event-delivery-life-in-the-cloud"
  - layer: "インフラ運用モデル"
    name: "Fleet Management (automated changes across thousands of repos)"
    confidence: confirmed
    evidence: "公式エンジニアリングブログ（2023-04）に、個別対応ではなく数千リポジトリを自動的に一斉変更する運用へ転換し、Log4j脆弱性対応を9時間で本番の80%に展開したと明記"
    evidenceUrl: "https://engineering.atspotify.com/2023/04/spotifys-shift-to-a-fleet-first-mindset-part-1"
  - layer: "エッジ/ロードバランサ"
    name: "Envoy"
    confidence: confirmed
    evidence: "公式エンジニアリングブログのインシデント報告（2025-05-09）に、ネットワーク境界のシステムにEnvoy Proxyを使っていると明記。当サイトのHTTPヘッダー実観測（server: envoy / x-envoy-upstream-service-time、2026-07-20・2026-09-28）とも一致する"
    evidenceUrl: "https://engineering.atspotify.com/2025/05/incident-report-spotify-outage-on-april-16-2025"
sources:
  - label: "Spotify公式エンジニアリングブログ: Fleet Management at Spotify Part 1（2023-04）"
    url: "https://engineering.atspotify.com/2023/04/spotifys-shift-to-a-fleet-first-mindset-part-1"
    accessedAt: "2026-07-20"
  - label: "Spotify公式エンジニアリングブログ: クラウド移行の歴史（2019-12）"
    url: "https://engineering.atspotify.com/2019/12/views-from-the-cloud-a-history-of-spotifys-journey-to-the-cloud-part-1-2"
    accessedAt: "2026-07-20"
  - label: "Spotify公式エンジニアリングブログ: Event Delivery – Life in the Cloud（2019-11・Kafka→Pub/Sub移行）"
    url: "https://engineering.atspotify.com/2019/11/spotifys-event-delivery-life-in-the-cloud"
    accessedAt: "2026-07-20"
  - label: "Spotify IR: 2025年第4四半期アップデート（株主向け資料・Form 6-K 添付資料99.1・2026-02-10）"
    url: "https://s29.q4cdn.com/175625835/files/doc_financials/2025/q4/Q4-2025-Shareholder-Deck-FINAL.pdf"
    accessedAt: "2026-11-03"
  - label: "45 Degrees: The death of the 'Spotify Model' のInternet Archive保存版（2026-04-22・原ページは掲載終了）"
    url: "https://web.archive.org/web/20260422230135/https://45degrees.be/the-death-of-the-spotify-model/"
    accessedAt: "2026-10-10"
  - label: "Spotify IR: 2026年第2四半期アップデート（株主向け資料・2026-08-04）"
    url: "https://s29.q4cdn.com/175625835/files/doc_financials/2026/q2/Q2-2026-Shareholder-Deck-FINAL.pdf"
    accessedAt: "2026-11-03"
  - label: "Spotify Newsroom: Spotify Reports Third Quarter 2026 Earnings（2026-10-22）"
    url: "https://newsroom.spotify.com/2026-10-22/spotify-q3-2026-earnings/"
    accessedAt: "2026-12-21"
  - label: "Spotify公式エンジニアリングブログ: 2025年4月16日の障害のインシデント報告（2025-05-09・境界でEnvoy Proxyを使用）"
    url: "https://engineering.atspotify.com/2025/05/incident-report-spotify-outage-on-april-16-2025"
    accessedAt: "2026-09-28"
  - label: "Music Business Worldwide: Spotify cuts around 400 jobs（2026-12-09）"
    url: "https://www.musicbusinessworldwide.com/spotify-cuts-around-400-jobs-approximately-5-of-its-global-workforce/"
    accessedAt: "2026-12-22"
  - label: "TorrentFreak: Anna's Archiveに3億2,200万ドルの支払い命令（2026-04-15）"
    url: "https://torrentfreak.com/annas-archive-loses-322-million-spotify-piracy-case-without-a-fight/"
    accessedAt: "2026-12-22"
  - label: "Music Business Worldwide: Anna's Archiveがサーバーから締め出されたと告知（2026-12-17）"
    url: "https://www.musicbusinessworldwide.com/annas-archive-sued-by-spotify-and-the-majors-over-86m-track-scrape-says-it-is-locked-out-of-its-servers-this-will-likely-be-the-end/"
    accessedAt: "2026-12-22"
  - label: "ねあげ年表: Spotifyの料金と値上げの年表"
    url: "https://neage-nenpyo.com/spotify/"
    accessedAt: "2026-12-23"
  - label: "NPR: SpotifyのDaniel Ek氏、CEOを退任へ（2025-09-30、英語）"
    url: "https://www.npr.org/2025/09/30/nx-s1-5558012/spotifys-daniel-ek-announces-that-hell-step-aside-as-ceo"
    accessedAt: "2026-12-23"
  - label: "Spotify公式: Premiumでロスレス再生を開始（2025-09-10、英語）"
    url: "https://newsroom.spotify.com/2025-09-10/lossless-listening-arrives-on-spotify-premium-with-a-richer-more-detailed-listening-experience/"
    accessedAt: "2026-12-23"
  - label: "Spotify公式: AIに関する保護を強化（2025-09-25、英語）"
    url: "https://newsroom.spotify.com/2025-09-25/spotify-strengthens-ai-protections/"
    accessedAt: "2026-12-23"
  - label: "Spotify公式サポート: Premiumをやめる方法（英語）"
    url: "https://support.spotify.com/au/article/cancel-premium/"
    accessedAt: "2026-12-23"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Standard（1人）", monthly: 1080 }
    - { name: "Duo", monthly: 1480, people: 2 }
    - { name: "Family", monthly: 1880, people: 6 }
  note: "学生は月580円。2025年8月に、1人用は100円、Familyは300円上がった。"
  sourceUrls:
    - "https://neage-nenpyo.com/spotify/"
cancellation:
  plan: "Premium"
  ends: period-end
  refund: unstated
  note: "次の請求日まで使え、そのあと広告つきの無料になる。プレイリストは残る。無料の体験の途中でやめると、その場で無料版に変わることがある。家族のプランは、管理者がやめると全員が無料に戻る。"
  sourceUrls:
    - "https://support.spotify.com/au/article/cancel-premium/"
---

「スクワッド」「トライブ」「チャプター」「ギルド」——アジャイル業界でこの4つの単語を知らない人はいないだろう。「Spotifyモデル」として世界中の企業がコピーしようとした組織論だ。だが当のSpotifyは、この型を10年以上前に手放している。伝説の裏側で今も現役なのは、もっと地味で、もっと規模の大きい仕組みだった。

## サービス解説

Spotifyはスウェーデン発の音楽・ポッドキャスト・オーディオブックのストリーミングサービスだ。2006年創業、現在は米国預託証券としてNYSE上場している。

:::fact
2025年第4四半期の株主向け資料によれば、2025年末の月間アクティブユーザー（MAU）は7億5,100万人、有料会員（Premium）は2億9,000万人に達し、年間売上は171.9億ユーロ（前年比9.7%増）、うちPremium会員収益が153.5億ユーロと全社売上の89.3%を占める。2026年6月末にはMAUが7億7,700万人、有料会員が3億人に増え（2026年第2四半期の株主向け資料）、9月末にはMAUが7億8,800万人（前年同期比11%増）、有料会員が3億600万人（同9%増）になった（2026年第3四半期の決算発表）。「Spotifyモデル」という組織論は、開発者Henrik Kniberg氏とAnders Ivarsson氏が2012年に発表した論文『Scaling Agile @ Spotify』が起源で、両氏自身が後に「当時のスナップショットに過ぎず、汎用フレームワークとして意図したものではない」と繰り返し説明している。
:::

:::fact
創業者のDaniel Ek氏は、2026年1月1日にCEOを退いて会長に移り、Gustav Söderström氏とAlex Norström氏が共同CEOになった。NPR（2025-09-30）によれば、発表の数か月前には、Ek氏の投資会社Prima Materiaが、軍事技術を開発するドイツのHelsingに7億ドル超を投資していた。これに反対して、DeerhoofやMassive Attackなどが自分たちの曲をSpotifyから引き上げている。
:::

:::pull
世界が「Spotifyモデル」をコピーし続けている間に、Spotify自身はとっくに次の問題——1万個のリポジトリをどう一斉に動かすか——に移っていた。
:::

::scorecard

## UX分析

SpotifyのUXは「機械学習によるキュレーション」を核に据え、能動的な検索を最小化する方向に磨き込まれている。

- **Discover Weekly / Wrapped が体験の顔になった**。個人の再生履歴から自動生成されるプレイリストと年次まとめは、機能というよりSpotifyというブランドそのものの象徴になっている。
- **無料プランは制約込みで「体験の入口」として機能する**。広告と一部機能制限のある無料プランは、有料転換のファネルであると同時に、音楽以外（ポッドキャスト・オーディオブック）への接触機会にもなっている。
- **オーディオブックへの拡張はUXの一貫性を試している**。音楽アプリの中に本を組み込む拡張は、既存ユーザーには機能過多に映る場面もあり、プラットフォームの守備範囲が広がるほど「音楽アプリとしてのシンプルさ」との綱引きが続く。
- **値上げへの反応は静かだが確実に効いている**。Premium収益が売上の9割近くを占める以上、価格改定への感応度がビジネス全体の健全性に直結する構造だ。

:::fact
音質の弱みは、2025年に消えた。公式発表（2025-09-10）によれば、最大24ビット・44.1kHzのロスレス再生がPremiumに加わり、日本は最初に始まった市場の1つだった。

AIで作られた曲への線引きも、同じ秋に示された。公式発表（2025-09-25）によれば、それまでの12か月で7,500万を超える迷惑な曲を取り除いた。他人の声をまねる曲は、本人が許した場合だけ認める。大量の投稿や重複、極端に短い曲を見分けるフィルターも入れ、該当する曲はおすすめに出さない。作り方にAIを使ったことを曲のクレジットに書ける仕組みもあるが、書かれていないからといってAIを使っていないとは限らないと断っている。
:::

## 技術構成

::techstack

:::fact
公式エンジニアリングブログによれば、Spotifyは2016年から段階的にGoogle Cloud Platformへ移行し、2018年までに自社運用してきた4つのデータセンターすべてを退役させた。イベント配信基盤はもともと旧バージョンのKafkaとHadoopに依存していたが、2016〜2017年にGoogle Cloud Pub/Subへ移行し、2017年2月に旧システムを完全停止した。2023年4月の公式ブログでは、数千に及ぶリポジトリを個別対応ではなく自動的に一斉変更する「Fleet Management」への転換を報告しており、Log4j脆弱性の修正を9時間で本番環境の80%に展開できた事例を紹介している。あるJavaランタイムの一斉アップグレードには8ヶ月・約2,000件の半自動プルリクエストを要したとも記されている。利用者の通信を最初に受けるネットワーク境界にはEnvoy Proxyを使っていると、2025年5月の公式インシデント報告が明記している。
:::

:::fact
音源そのものが持ち出される事件も起きた。影の図書館と呼ばれる「Anna's Archive」は2025年12月、Spotifyから8,600万曲分の音声ファイルを集めたと発表し、一部を公開した。Spotifyと大手レコード会社3社は提訴し、TorrentFreakによれば、ニューヨークの連邦地裁は2026年4月14日、出廷しなかった運営者に計3億2,220万ドルの支払いを命じた。うち3億ドルがSpotifyの分で、コピー防止の仕組みを破った12万曲に1曲2,500ドルを掛けた額だ。Music Business Worldwideによれば、運営者は12月16日、サーバーから締め出されたとして、おそらくこれで終わりだと告知した。運営者の身元は分かっていない。
:::

:::guess
KafkaからGoogle Cloud Pub/Subへの移行は、当時のKafkaバージョンがイベントの永続化に対応しておらずHadoopが単一障害点になっていたという技術的制約への対処であり、汎用的な「Kafka嫌い」ではなく具体的な設計上の弱点への反応だったとみられる。Fleet Managementへの投資は、開発チーム数が数百に及ぶ組織で「変更を各チームの善意に頼る」運用が限界を迎えたことの表れで、「Spotifyモデル」が体現した自律分散組織の理想と、実際の大規模運用に必要な中央集権的な一括制御は、当のSpotify社内でも綱引きが続いてきたことを示唆している。
:::

## ビジネスモデル

Spotifyの収益は、Premium会員のサブスクリプションが9割近くを占める構造だ。

:::fact
日本の料金は、値上げの記録を集める「ねあげ年表」（2026-11-01に公式ページで確認とある）によれば、1人用のStandardが月1,080円、2人用のDuoが月1,480円、最大6人のFamilyが月1,880円、学生用のStudentが月580円。2016年に月980円で始まってから2025年8月まで、1人用の値段は変わらなかった。その2025年8月に全プランが上がり、上げ幅は1人用で100円、Familyで300円だった。
:::

:::fact
株主向け資料によれば、2025年通期売上171.9億ユーロのうちPremium会員収益は153.5億ユーロ（89.3%）、広告収益を含むAd-Supported事業は残り約1割にとどまる。2025年末の有料会員は2億9,000万人、MAUは7億5,100万人。2026年第2四半期は売上47.77億ユーロのうちPremiumが43.31億ユーロ（90.7%）、Ad-Supportedが4.46億ユーロで、6月末の有料会員は3億人、MAUは7億7,700万人だった。2026年10月22日の第3四半期決算発表では、売上は50億ユーロ（前年同期比16%増、為替影響を除くと14%増）、売上総利益率は33.0%、営業利益は6.72億ユーロだった。
:::

:::fact
好調な決算の約7週間後の2026年12月9日、Spotifyは約400人（全社員の約5%）の削減を社内に知らせた。Music Business Worldwideによれば、共同CEOのAlex Norström氏とGustav Söderström氏は従業員へのメモで、経営の体制を変えて仕事の進め方を簡素にし、主要な都市に人材を集めると説明した。オランダのオフィスの閉鎖と、ドイツの開発拠点の縮小を提案していて、2027年にはさらに約250人の職に影響する可能性がある（各国の従業員代表との協議を経て決まる）。第4四半期に4,000万〜4,500万ユーロの費用を見込む。9月末の正社員は7,284人だった。
:::

:::guess
Premium収益への極端な依存は、音楽ストリーミング事業の粗利率がレーベルへの原盤使用料支払いで構造的に薄いことの裏返しとみられ、ポッドキャスト・オーディオブックへの拡張は、この薄利構造を補う高粗利事業の獲得が狙いだったと推測される。無料会員の規模（MAUと有料会員の差、4億人超）は広告在庫として大きな潜在価値を持つが、Ad-Supported事業の売上比率がなお1割程度にとどまっている点は、音楽以外のコンテンツで広告収益を本格的に立ち上げられるかが今後の焦点であることを示している。
:::

「Spotifyモデル」という神話は、実物のSpotifyよりも長生きしている。当のSpotifyは自律的なスクワッドの理想を掲げながら、1万個のリポジトリを一斉に動かす中央集権的な仕組みを黙々と作っていた——理想と規模の現実がせめぎ合う様子こそが、この会社を最もよく物語っている。
