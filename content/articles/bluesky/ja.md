---
service: "Bluesky"
title: "登録は4,800万人、使う人は半減 — Blueskyが賭けるのは、アプリではなく「引っ越せる仕様」"
description: "分散型SNSのBlueskyを解剖する。PDS/Relay/AppViewを分離するAT Protocolの連合アーキテクチャ、DIDによるアカウント移行、積み替え可能なモデレーション、限られた人だけに見せるSpaces、広告ではなく送金から始める収益化の計画までを、公式の発表と報道で読み解く。"
lead: "SNSの不満は数あれど、根っこは一つ——アカウントも読者も運営に人質に取られていることだ。Blueskyは「アカウントごと引っ越せる」を技術仕様として実装した。登録者は約4,800万人まで増えたが、アプリを毎月開く人は2024年末の半分になったという推計がある。それでも会社は、アプリよりプロトコルのほうへ力を移している。"
category: media
tags: [social-media, decentralized, at-protocol, open-source, community]
publishedAt: "2026-07-17"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
serviceUrl: "https://bsky.app/"
vendor: "Bluesky Social, PBC"
origin: "US"
heroTheme: "bluesky"
scores: { product: 4.0, ux: 4.0, tech: 4.5, business: 2.5 }
techStack:
  - layer: "プロトコル"
    name: "AT Protocol (OSS)"
    confidence: confirmed
    evidence: "AT Protocol公式のプロトコル概要に、atprotoを大規模ソーシャルWebアプリ向けの分散プロトコルとし、Blueskyの基本的なソーシャル機能をapp.bsky.*レキシコンで提供すると明記"
    evidenceUrl: "https://atproto.com/guides/overview"
  - layer: "連合アーキテクチャ"
    name: "PDS / Relay / AppView (role separation)"
    confidence: confirmed
    evidence: "AT Protocol公式のプロトコル概要に、ネットワークの中核サービスをデータ保管(PDS)・更新の集約(Relay)・ネットワーク全体の集計(App View)の3つに分けると明記"
    evidenceUrl: "https://atproto.com/guides/overview"
  - layer: "アイデンティティ"
    name: "DID + signed data repositories"
    confidence: confirmed
    evidence: "AT Protocol公式のプロトコル概要に、サーバーの関与なしに新しいPDSへ移行できるよう、データを署名付きリポジトリに保管しDIDで認証すると明記"
    evidenceUrl: "https://atproto.com/guides/overview"
  - layer: "リファレンス実装"
    name: "TypeScript (official OSS monorepo)"
    confidence: confirmed
    evidence: "公式リポジトリbluesky-social/atprotoの主要言語（GitHub APIで確認・2026-09-28）"
    evidenceUrl: "https://github.com/bluesky-social/atproto"
  - layer: "セルフホスト"
    name: "PDS (official container distribution)"
    confidence: confirmed
    evidence: "公式リポジトリでPDSのコンテナイメージとcompose構成を配布"
    evidenceUrl: "https://github.com/bluesky-social/pds"
  - layer: "モデレーション"
    name: "Ozone (swappable labeler)"
    confidence: confirmed
    evidence: "公式ブログに、モデレーションを独立サービス(ラベラー)として分離しOzoneをOSS公開と明記"
    evidenceUrl: "https://web.archive.org/web/20260808024029/https://docs.bsky.app/blog/blueskys-moderation-architecture"
sources:
  - label: "Bluesky公式ドキュメント: Federation Architecture（PDS/Relay/AppView）（Internet Archive）"
    url: "https://web.archive.org/web/20260806102822/https://docs.bsky.app/docs/advanced-guides/federation-architecture"
    accessedAt: "2026-10-03"
  - label: "AT Protocol公式: Protocol Overview（DID・署名付きリポジトリ・PDS/Relay/App View）"
    url: "https://atproto.com/guides/overview"
    accessedAt: "2026-10-03"
  - label: "Bluesky公式ブログ: $100MシリーズB開示（2026-03・ユーザー4,300万/公開レコード約200億）"
    url: "https://bsky.social/about/blog/03-19-2026-series-b"
    accessedAt: "2026-07-17"
  - label: "Bluesky公式ブログ: Bluesky's Moderation Architecture（Internet Archive）"
    url: "https://web.archive.org/web/20260808024029/https://docs.bsky.app/blog/blueskys-moderation-architecture"
    accessedAt: "2026-10-03"
  - label: "TechCrunch: Bluesky announces $100M Series B after CEO transition（2026-03）"
    url: "https://techcrunch.com/2026/03/19/bluesky-announces-100m-series-b-after-ceo-transition/"
    accessedAt: "2026-07-17"
  - label: "Bluesky公式ブログ: Toni SchneiderをCEOに指名（2026-07-10）"
    url: "https://bsky.social/about/blog/07-10-2026-toni-schneider-ceo"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: 利用者数の推計（Similarweb・2026-08-11）"
    url: "https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/"
    accessedAt: "2026-12-22"
  - label: "Skyscraper: 登録者数の推移（第三者の集計・2026年12月）"
    url: "https://getskyscraper.com/blog/how-many-people-use-bluesky-2026-user-growth"
    accessedAt: "2026-12-22"
  - label: "Bluesky公式ブログ: 障害とDDoS攻撃の報告（2026-04-20）"
    url: "https://bsky.social/about/blog/04-20-2026-bluesky-service-interruption-update3"
    accessedAt: "2026-12-22"
  - label: "Bluesky公式ブログ: モデレーション受信箱（2026-10-30）"
    url: "https://bsky.social/about/blog/10-30-2026-moderation-inbox"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: カスタムフィードを作るAIアプリAttie（2026-03-28）"
    url: "https://techcrunch.com/2026/03/28/bluesky-leans-into-ai-with-attie-an-app-for-building-custom-feeds/"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Attieの調査機能（2026-07-24）"
    url: "https://techcrunch.com/?p=3146304"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Attieでゲームやサイトを作る（2026-10-15）"
    url: "https://techcrunch.com/?p=3178080"
    accessedAt: "2026-12-22"
  - label: "AT Protocol公式ブログ: IETFのATP作業部会（2026-04-02）"
    url: "https://atproto.com/blog/kicking-off-the-atp-working-group"
    accessedAt: "2026-12-22"
  - label: "Public Ledger of Credentials Organization: 設立の発表（2026-09-28）"
    url: "https://blog.plcred.org/3mwlphq42d227"
    accessedAt: "2026-12-22"
  - label: "AT Protocol公式ブログ: Spacesの公開ベータ版（2026-12-01）"
    url: "https://atproto.com/blog/the-spaces-public-beta-is-now-live"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: 送金機能の計画（2026-10-15）"
    url: "https://techcrunch.com/2026/10/15/bluesky-wants-to-make-it-easier-to-buy-sell-and-fundraise-on-the-network/"
    accessedAt: "2026-12-22"
  - label: "Bluesky公式ブログ: プロフィールリンク（2026-10-22）"
    url: "https://bsky.social/about/blog/10-22-2026-introducing-profile-links"
    accessedAt: "2026-12-22"
  - label: "Ivris Tech: The VergeのCEOインタビューの要約（二次情報）"
    url: "https://ivristech.com/bluesky-monetization-2026-affiliate-model/"
    accessedAt: "2026-12-22"
  - label: "Bluesky公式ブログ: 2025年の透明性レポート（2026-01-29）"
    url: "https://bsky.social/about/blog/01-29-2026-transparency-report-2025"
    accessedAt: "2026-12-22"
  - label: "Mississippi Free Press: Blueskyがミシシッピ州の成人向けに再開（2025-12-10）"
    url: "https://www.mississippifreepress.org/bluesky-is-back-for-mississippi-adults-but-larger-social-giants-still-havent-implemented-required-age-checks/"
    accessedAt: "2026-12-22"
  - label: "Bluesky公式アカウント: 投稿を生成AIの学習に使わない（2024-11-15）"
    url: "https://bsky.app/profile/bsky.app/post/3layuzbto2c2x"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: Bluesky（2026-09-10確認）"
    url: "https://isittrainingonme.com/app/bluesky/"
    accessedAt: "2026-12-22"
aiTraining:
  plans:
    - name: "投稿（生成AIの学習）"
      use: none
  note: "公式アカウントでの約束で、プライバシーポリシーには記載がない。公開の投稿を外から集める第三者には及ばない。"
  sourceUrls:
    - "https://bsky.app/profile/bsky.app/post/3layuzbto2c2x"
    - "https://isittrainingonme.com/app/bluesky/"
---

TwitterがXになる過程で、世界は「SNSは運営の持ち物で、ユーザーは間借り人」という当たり前を再確認させられた。Blueskyはその当たり前への技術的な反論だ。アカウント・データ・フォローグラフを運営から切り離せる設計を、理念ではなくプロトコル仕様として実装した。2026年は、その仕様が会社の外へ広がる一方で、アプリの勢いが落ちた年になった。

## サービス解説

Blueskyは一見、往年のTwitterによく似たマイクロブログSNSだ。しかし本体はその下にあるAT Protocol（atproto）で、Blueskyアプリは「プロトコル上の1アプリケーション」に過ぎない。

:::fact
公式ブログ（2026年3月）によれば、2025年4月にBain Capital Cryptoをリードとして1億ドルのシリーズBを実施した（累計調達は1.2億ドル超）。ネットワーク上の公開レコード（投稿・いいね等）は約200億件、atproto上のアプリは毎週1,000以上使われ、SDKは月間40万回以上ダウンロードされるとする。運営は公益法人（PBC）で、創業CEOのJay GraberはChief Innovation Officerへ移り、2026年3月から暫定CEOを務めたToni Schneider氏が7月10日に正式なCEOになった。同氏はWordPress.comを運営するAutomatticの創業時のCEOだ。
:::

利用者の数は、2つに分けて読む必要がある。登録した人の累計と、いま使っている人だ。

:::fact
登録者は、第三者の集計（Bluesky Stats by Jazの数字をSkyscraperが引用）で2026年12月1日に4,794万8,492人、12月8日に4,810万人を超えた。一方、Blueskyは日間・月間の利用者数を公表していない。TechCrunch（2026年8月11日）が伝えたSimilarwebの推計では、モバイルアプリの月間利用者は2024年第4四半期の平均約2,210万人から2026年第2四半期の1,070万人へ約52%減り、2026年7月の日間利用者は約300万人だった。同じ推計で、Threadsの日間利用者は1億4,700万人、Xは1億2,370万人。この推計はモバイルアプリだけを数え、Web版や他社製のアプリは含まない。
:::

2026年4月には、大規模なDDoS攻撃による障害も経験した。公式ブログは4月20日の時点で、アプリは16日の夜からおおむね安定しており、非公開の利用者データへの不正アクセスの証拠はないと書いている。

:::fact
投稿をAIの学習に使わないことも、早くから約束している。Blueskyは2024年11月15日の公式アカウントの投稿で、利用者の内容を生成AIの学習に使っておらず、「そうするつもりもない」と書いた。Is It Training on Me?（2026年9月10日確認）によれば、プライバシーポリシーには学習についての記載がない。また、開かれたネットワークなので、この約束は、公開の投稿を外から集める第三者には及ばない。
:::

:::pull
Blueskyの製品は「Xの代替アプリ」ではない。「SNSの運営を交代可能にする仕様」であり、アプリはその実演にすぎない。
:::

::scorecard

## UX分析

Blueskyの体験設計は、「分散を意識させない分散SNS」に徹している。

- **見た目は保守的、思想は過激**。UIは旧Twitterの文法をほぼ踏襲し、乗り換えの学習コストを最小化する。分散・連合の複雑さはプロトコル側に沈め、表層では見せない判断が一貫している。
- **フィードを選べる・作れる**。アルゴリズムは単一の「For You」ではなく、カスタムフィードとして選択・自作できる。タイムラインの編集権を運営からユーザー側に寄せた、思想が最も体験に出ている機能だ。
- **モデレーションも「積み替え可能」**。ラベラーを購読する方式で、何を見たくないかの判断を複数の主体から選べる。中央集権の一律基準とも、無法地帯とも違う第三の道を狙う。2026年10月30日には、自分の通報・受けた措置・異議申し立てをアプリ内でまとめて見られる「モデレーション受信箱」のベータ版も始まった。
- **AIは別のアプリに切り出した**。2026年3月に発表した「Attie」は、言葉で頼むとカスタムフィードを作る独立したアプリで、7月に話題を調べる機能、10月に簡単なゲームやサイト、投票を作って公開する機能が加わった。TechCrunch（7月24日）によれば無料で提供されている。
- **弱点はネットワーク効果と「普通の人への説明」**。友人がいなければSNSは始まらず、DIDやPDSの価値は移行が必要になるまで見えない。保険と同じで、効いてから初めてありがたみが分かる製品は、マーケティングが構造的に難しい。登録者が増え続けるのに利用者が減ったという推計は、この弱点が数字に出たものとも読める。

:::fact
分散型でも、公式アプリは各地の年齢確認の法律に向き合う。2025年の透明性レポート（2026年1月29日）によれば、Blueskyは2025年に初めてアプリへ年齢の確認を入れ、Epic Games傘下のKids Web Servicesを使って、英国27万4,163、米国5万2,924、オーストラリア3万7,873のアカウントを確認した。対象の地域の外の利用者には影響しない。米ミシシッピ州では2025年8月に法律が始まったとき接続を止め、12月から18歳以上と確認できた人だけに戻した。Mississippi Free Pressによれば、同社はこの法律について、言論の自由を狭め、小さな事業者に過大な負担をかけると批判している。
:::

## 技術構成

::techstack

:::fact
公式ドキュメントによれば、ネットワークはPDS（個人データサーバー・投稿等のリポジトリを署名付きで保管）、Relay（全網をクロールして一本のfirehoseに束ねる）、AppView（firehoseからフィードや集計を組み立てる）の3役に分離される。ユーザーはDIDで識別され、データリポジトリは署名検証できるため、元のサーバーの協力なしにPDSを引っ越せる。リファレンス実装はTypeScriptでOSS公開され、セルフホスト用のPDSコンテナも公式配布されている。モデレーションはOzoneというOSSのラベラーとして本体から分離されている。
:::

:::guess
この構成は「連合はするが、まず動くものを中央で運用する」という現実主義的な分散だ。Relayは資源を食うため、当面は少数の大規模事業者と多数の部分プロバイダに収斂すると公式自身が見込んでおり、完全なP2Pではなく「交代可能な中央」を作る設計思想と読める。ActivityPub（Mastodon等）との最大の違いはアカウント移行可能性を仕様の中心に置いた点で、「サーバー選び」をユーザーに強いるフェデレーションの失敗から学んだ跡がうかがえる。
:::

2026年は、この仕様を会社の外へ出す作業が進んだ年でもある。

:::fact
仕様の標準化では、IETFにAuthenticated Transfer Protocol（ATP）の作業部会ができた（公式ブログ、4月2日）。最初の対象は、公開リポジトリのデータ構造、その同期の方法、AT URI、アカウント識別子の解決に求める条件だ。ラベル付けとモデレーション、非公開のデータは範囲に入っていない。アカウントの識別子を管理するPLCディレクトリについては、スイスの登録団体「Public Ledger of Credentials Organization」が9月28日に設立を発表した。Blueskyが立ち上げ資金を出し、今後、資産と運用を引き継ぐ予定だとしている。
:::

:::fact
もう1つの変化は、公開が前提だった仕様に「限られた人だけが見られる場所」が加わったことだ。Spacesと呼ばれる仕組みは8月に試験版、12月1日に公開ベータ版になった。公式ブログによれば、データはこれまでどおり各自のPDSに置かれ、招かれた人だけが中身を見られる。Blueskyを含むネットワーク全体で有効になり、公開から24時間で1,300を超えるPDSが対応した。
:::

:::guess
標準化と識別子の管理を外の組織へ移すのは、「運営を交代可能にする」という約束を、会社の善意ではなく仕組みで裏付けるためだとみられる。この約束でいちばん弱かったのは、識別子の台帳をBluesky自身が運用している点だった。引き継ぎが終われば弱点は1つ減るが、この記事の時点では予定の段階だ。
:::

## ビジネスモデル

Blueskyの解剖で最も未完成な器官が収益化だ。ただし、向かう先は2026年に入って見えてきた。

:::fact
公式ブログはシリーズBの資金使途を成長とオープンなソーシャルインフラの構築に置いており、広告収益やサブスクリプション収益は公表されていない。2026年10月15日のTechCrunch Disruptで、Schneider氏とCOOのRose Wang氏は、「今後数か月のうちに」送金の機能を入れると話した。気に入った投稿や人をお金で支えられるようにする、広告に頼らない収益化の第一歩という位置づけだ。Wang氏は、広告は避けられずネットワークを台無しにするものだという見方を、間違いだと述べている。手数料や開始日、決済の提供元は示されていない。10月22日には、プロフィールにリンクを並べる機能が加わり、PatreonやKo-fiなど支援サイトへのリンクは緑のボタンで目立つように表示される。
:::

:::guess
Schneider氏は8月のThe Vergeの番組で、Blueskyから生まれた購読や買い物の売上の一部を受け取る形に関心を示し、「ほかの皆が稼ぐときに、私たちも稼ぐ」と表現したと伝えられている（Ivris Techの要約による）。以前に報じられた有料プラン「Bluesky+」より、送金の通り道になることを選ぼうとしているとみられる。ただし、手数料の収入は使う人の多さと動くお金の量に比例する。利用者が減ったという推計が正しければ、シリーズBの1億ドルが続くあいだに両方を増やす必要がある。プロトコルが成功するほどBluesky社自身は代替可能になるという構造的なジレンマも残る。公益法人という器とエコシステム内での先行者の立場でどう解くかが、この実験の本当の見どころだろう。
:::

Blueskyが証明しようとしているのは、SNSが良くなることではなく、SNSが悪くなったときに逃げられることだ。出口が保証された場所でしか、人は安心して住めない。2026年の数字は、その逆側の問いも突き付けている。いつでも出られる場所に、人が居続ける理由をどう作るか。仕様は会社の外へ広がり始めた。次に要るのは、毎日開く理由のほうだ。
