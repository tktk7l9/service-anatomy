---
service: "TikTok"
title: "米国事業だけ、別会社になった — TikTokが2026年に背負った「合弁アプリ」という構造"
description: "2016年にByteDanceが公開したショート動画TikTok。2025年9月の枠組み合意を経て、2026年1月22日に米国事業だけを運営する新会社「TikTok USDS Joint Venture LLC」が稼働を始めた。Oracle・Silver Lake・MGXが主要株主となり、ByteDanceの持分は19.9%に縮小する——世界で唯一、一国の事業だけが別会社化されたアプリの構造を公式情報から解剖する。"
lead: "TikTokは今、世界共通の1つの会社ではない。2026年1月22日、米国事業だけを切り出して運営する新会社「TikTok USDS Joint Venture LLC」が稼働を始めた。Oracle・Silver Lake・MGX Fund Managementがそれぞれ15%、ByteDanceは19.9%——「For You」フィードという同じ体験を、米国だけ別の会社が運営するという、他のどのグローバルアプリにも例のない構造がここにある。"
category: media
tags: [short-video, social-media, algorithm, e-commerce, bytedance]
publishedAt: "2026-07-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
expires:
  - date: "2027-01-13"
    claim: "2027年1月14日に始まる新しい利用規約（AIの学習への利用）を予定として書いている。施行後に、日本での文面と断る設定の有無を確かめて書き直す"
serviceUrl: "https://www.tiktok.com/"
vendor: "TikTok Ltd."
origin: "CN"
heroTheme: "tiktok"
scores: { product: 4.0, ux: 4.5, tech: 4.0, business: 3.5 }
techStack:
  - layer: "運営主体（グローバル）"
    name: "TikTok Ltd. (ByteDance subsidiary)"
    confidence: confirmed
    evidence: "ByteDance公式サイトのプロダクト一覧に、TikTok・TikTok Shop・CapCutが自社製品として明記されていることを実確認"
    evidenceUrl: "https://www.bytedance.com/en/"
  - layer: "米国事業運営主体（2026年新設）"
    name: "TikTok USDS Joint Venture LLC"
    confidence: confirmed
    evidence: "同社の公式サイトに、データ保護・アルゴリズムセキュリティ・信頼性と安全性・ソフトウェア保証の4領域を担う米国事業専用の合弁会社として稼働していることが明記されている（2026年9月28日に再確認）"
    evidenceUrl: "https://usdsjv.tiktok.com/"
  - layer: "米国向けクラウド基盤"
    name: "Oracle Cloud"
    confidence: confirmed
    evidence: "TikTok公式ニュースルームの2026年1月の発表に、米国の利用者データはOracleの米国内の安全なクラウド環境で保護し、推薦アルゴリズムも同じ環境で保護すると明記されている。合弁会社の公式サイトにも、同社のすべてのアプリケーションがOracleの安全な環境内で動くと書かれている"
    evidenceUrl: "https://newsroom.tiktok.com/announcement-from-the-new-tiktok-usds-joint-venture-llc"
  - layer: "推薦アルゴリズム"
    name: "For You (recommendation system)"
    confidence: likely
    evidence: "Wikipediaの集約情報によれば、フォロー関係よりも視聴中の行動シグナルを重視するAI主導のフィードと説明されている。TikTok公式の技術詳細ページは今回未確認のためlikely扱い"
  - layer: "コマース基盤"
    name: "TikTok Shop"
    confidence: confirmed
    evidence: "ByteDance公式サイトのプロダクト一覧にTikTok Shopが明記されている。英国での先行展開後、2022年10月に米国展開が発表されたとWikipediaに記載"
    evidenceUrl: "https://www.bytedance.com/en/"
sources:
  - label: "ByteDance公式: 会社概要（設立年・プロダクト一覧・取締役会・主要投資家）"
    url: "https://www.bytedance.com/en/"
    accessedAt: "2026-09-28"
  - label: "TikTok USDS Joint Venture公式サイト（米国事業専用合弁会社の役割・経営体制）"
    url: "https://usdsjv.tiktok.com/"
    accessedAt: "2026-09-28"
  - label: "TikTok公式ニュースルーム: TikTok USDS Joint Venture LLC設立の発表（Oracleのクラウド環境・保護措置の対象アプリ・出資者・経営陣）"
    url: "https://newsroom.tiktok.com/announcement-from-the-new-tiktok-usds-joint-venture-llc"
    accessedAt: "2026-09-28"
  - label: "Wikipedia: TikTok（公開日・2025年米国再編の枠組みと出資比率・利用者数推移・広告収益）"
    url: "https://en.wikipedia.org/wiki/TikTok"
    accessedAt: "2026-12-21"
  - label: "BleepingComputer: EUがTikTokに中毒性のある設計で過去最大の制裁金（2026-12-17）"
    url: "https://bleepingcomputer.com/news/security/eu-fines-tiktok-record-2-billion-over-addictive-design"
    accessedAt: "2026-12-21"
  - label: "EUobserver: TikTok、デジタルサービス法で過去最大の19.1億ユーロ（2026-12-17）"
    url: "https://euobserver.com/260345/tiktok-to-pay-e1-9bn-for-addictive-design-in-largest-ever-digital-services-act-fine/"
    accessedAt: "2026-12-21"
  - label: "South China Morning Post: 下院の中国特別委員会での質疑（2026-12-16）"
    url: "https://www.scmp.com/news/us/article/3378230/us-lawmakers-question-tiktoks-independence-chinas-bytedance"
    accessedAt: "2026-12-22"
  - label: "Tech Times: 合弁会社とByteDanceの関係（ライセンス・広告とEC、2026-12-16）"
    url: "https://www.techtimes.com/articles/332650/20261216/tiktok-bytedance-independence-questioned-house-roundtable-algorithm-licensed-ad-units-retained.htm"
    accessedAt: "2026-12-22"
  - label: "CBS News: 合弁会社の取引をめぐる提訴（2026-03-05）"
    url: "https://www.cbsnews.com/news/tiktok-ban-law-lawsuit-trump-administration"
    accessedAt: "2026-12-22"
  - label: "Law360: 司法省が訴えを退けるよう求めた（2026-06-09）"
    url: "https://law360.com/articles/2487494"
    accessedAt: "2026-12-22"
  - label: "Jing Daily: 月間利用者20億人とTikTok Shopの流通総額（Sensor Tower・Momentum Worksの推計、2026-04-29）"
    url: "https://jingdaily.com/intels/2026-04/29/tiktok-tops-2-billion-users-shop-gmv-climbs-94-in-2025"
    accessedAt: "2026-12-22"
  - label: "PBS News: 子どもの個人情報をめぐる4億ドルの和解（2026-08）"
    url: "https://pbs.org/newshour/nation/tiktok-reaches-400-million-settlement-with-justice-department-over-childrens-privacy"
    accessedAt: "2026-12-22"
  - label: "PPC Land: ミズーリ州がTikTokを提訴（2026-12-17の提訴）"
    url: "https://ppc.land/missouri-sues-tiktok-over-100-000-accounts-it-says-belong-to-under-13s/"
    accessedAt: "2026-12-22"
  - label: "RecordingLaw: テキサス州のTikTokの年齢表示の差し止めと控訴による停止（2026-12）"
    url: "https://www.recordinglaw.com/news/texas-tiktok-age-rating-injunction/"
    accessedAt: "2026-12-22"
  - label: "CUT PRO: TikTokの新利用規約とAI学習（2026-12-20）"
    url: "https://cut.pro/ja/blog/tiktok-terms-ai-training-2027"
    accessedAt: "2026-12-22"
  - label: "Pryv: 2027年1月14日からのTikTokの新しい規約（アラビア語）"
    url: "https://www.pryv.ai/guides/shurut-tiktok-aljadida-14-yanayir-2027"
    accessedAt: "2026-12-22"
  - label: "FourWeekMBA: TikTokのEUと英国の新規約とAIの学習"
    url: "https://fourweekmba.com/ai-tiktoks-new-eu-and-uk-terms-let-it-train-ai-on-your-posts/"
    accessedAt: "2026-12-22"
  - label: "WARC: TikTokの米国の広告収入は2026年に145億ドルの予測（2026-01-28、英語）"
    url: "https://www.warc.com/en/article/tiktok-us-ad-revenue-forecast-to-hit-%2414.5bn-in-2026%2C-38%25-of-its-global-revenue-3eedc74329534e7ab53fe69734fad274"
    accessedAt: "2026-12-23"
  - label: "TikTok公式ニュースルーム: 日本の月間利用者4,200万人（2025-11-27）"
    url: "https://newsroom.tiktok.com/tiktok-mau-4200?lang=ja-JP"
    accessedAt: "2026-12-23"
  - label: "GameBusiness.jp: 日本のTikTok Shop、週間の流通額が推計50.08億円（2026-12-05）"
    url: "https://www.gamebusiness.jp/article/2026/12/05/29009.html"
    accessedAt: "2026-12-23"
  - label: "SSラボ: 日本のTikTok Shopの始め方と手数料（2026-06-09）"
    url: "https://www.ownly.jp/sslab/tiktok-shop-get-started"
    accessedAt: "2026-12-23"
  - label: "楽天モバイル スマ活: TikTokで収益化する条件（2026-04-03）"
    url: "https://network.mobile.rakuten.co.jp/sumakatsu/contents/articles/2024/00192/"
    accessedAt: "2026-12-23"
  - label: "Metricool: TikTok Creator Rewards Programの条件と対象国"
    url: "https://metricool.com/tiktok-creator-next/"
    accessedAt: "2026-12-23"
  - label: "TikTok公式ニュースルーム: 英国の広告なしプラン（2026-05-11）"
    url: "https://newsroom.tiktok.com/introducing-tiktok-ad-free-more-choices-for-how-you-experience-ads?lang=en-GB"
    accessedAt: "2026-12-23"
  - label: "総務省: 令和7年度 情報通信メディアの利用時間と情報行動に関する調査報告書（2026-06-26公表、PDF）"
    url: "https://www.soumu.go.jp/main_content/001079136.pdf"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "投稿（2027年1月14日からの規約）"
      use: always
  note: "第三者のまとめによる内容で、規約の本文は当サイトでは直接取得できていない。米国、欧州経済領域、英国、スイス、インド以外に住む人向けの版で、文面のうえでは日本も入る。"
  sourceUrls:
    - "https://cut.pro/ja/blog/tiktok-terms-ai-training-2027"
    - "https://www.pryv.ai/guides/shurut-tiktok-aljadida-14-yanayir-2027"
upcoming:
  - date: "2027-01-14"
    kind: "terms"
    title: "投稿がAIの学習に使われることが、規約に入る"
    summary: "新しい規約では、投稿の利用を許す条項に、AI製品や機械学習モデルの学習、テスト、改善が加わる。米国、欧州経済領域、英国、スイス、インド以外に住む人が対象で、文面のうえでは日本も入る。学習だけを断る設定は書かれていない。"
    advice: "学習に使われたくない動画があれば、適用の前に、残すかどうかを決める。すでに集められた分まで取り消せるとは書かれていない。"
    sourceUrls:
      - "https://cut.pro/ja/blog/tiktok-terms-ai-training-2027"
      - "https://www.pryv.ai/guides/shurut-tiktok-aljadida-14-yanayir-2027"
---

## サービス解説

TikTokは2016年9月20日、中国のByteDanceが公開したショート動画アプリだ。ByteDanceは2012年、Zhang Yiming・Liang Rubo両氏らが設立し、公式サイトによれば現在は世界約120都市に拠点を持ち、従業員15万人超で、主要投資家としてCoatue・General Atlantic・Sequoia Capital・KKR・SoftBank Vision Fundなどが挙げられている。グローバルに展開するTikTok本体はケイマン諸島法人のTikTok Ltd.が運営し、本拠はシンガポールとロサンゼルスに置かれている（Wikipedia）。

:::fact
2025年9月14日、米国事業の枠組み合意が発表され、2026年1月22日に「TikTok USDS Joint Venture LLC」という新会社が米国事業専用の運営主体として稼働を始めた。出資比率はOracle・MGX Fund Management・Silver Lakeがそれぞれ15%、ByteDanceは19.9%に縮小し、残り35.1%をMichael Dell氏の投資会社とVastmere Strategic Investmentsが分け合うとされる（Wikipedia集約）。同社の公式サイトには、データ保護・アルゴリズムセキュリティ・信頼性と安全性・ソフトウェア保証の4領域を担うと明記されている。

TikTok公式ニュースルームの発表によれば、米国の利用者データと推薦アルゴリズムはOracleの米国内のクラウド環境で保護され、この保護措置は米国のCapCutとLemon8なども対象に含む。同じ発表は、米国の利用者を2億人超、事業者を750万としている。全世界の利用者数は、2020年4月に20億ダウンロード、2021年9月に利用者10億人へ達したと報告されている（Wikipedia集約）。調査会社Sensor Towerの推計では、世界の月間利用者は2026年第1四半期に20億人を超えた（Jing Daily、2026年4月29日）。
:::

:::fact
投稿した動画がAIの学習に使われることも、規約に書き込まれる。CUT PRO（2026年12月20日）とPryvによれば、TikTokは2026年12月15日に新しい利用規約を公開し、2027年1月14日から適用する。投稿の利用を許すライセンスの条項（4.8）に、「AI製品、機械学習モデル、アルゴリズムの学習、テスト、改善」が加わった。この版は、米国、欧州経済領域、英国、スイス、インド以外に住む人が対象で、文面のうえでは日本も入る。学習だけを断る設定は、規約にもプライバシーポリシーにも書かれていない。FourWeekMBAによれば、欧州と英国の規約にも同じ日に似た文言が入る。TikTokの規約の本文は、当サイトでは直接取得できていない。
:::

:::pull
同じ「For You」フィードを、世界のほとんどの地域ではByteDance系のTikTok Ltd.が、米国だけは別会社が運営する。1つのアプリが、事業運営の国籍だけ分かれるという構造は他に類例がない。
:::

::scorecard

## UX分析

TikTokのUXの核心は、フォローや友人関係に依存しない「For You」フィードそのものだ。

- **フォロー不要で最適化されたフィード**。Wikipediaの集約情報によれば、視聴中の滞在時間・リプレイ・スクロール速度といった行動シグナルを重視し、フォロー関係を起点とする従来型SNSのフィードとは異なる設計だとされる。
- **ショート動画フォーマットが業界標準を作った**。InstagramのReels・YouTubeのShortsなど、主要競合が同種のフォーマットを追随して実装しており、フィード設計そのものが業界の参照点になっている。
- **クリエイター向けの収益化とコマースが同じ画面に統合**。動画視聴からTikTok Shopでの購入までが同一アプリ内で完結する設計で、コンテンツ消費とコマースの境界を意図的に薄くしている。
- **米国だけ運営主体が変わったことによるUXへの影響は、外からは見えにくい**。アプリの見た目や基本機能は変わっていない。変わったのは推薦アルゴリズムを米国のデータで再学習し、更新を確かめる主体で、その結果がフィードにどう表れているかを比べられる公開データは見当たらない。

## 技術構成

::techstack

:::fact
TikTokはByteDanceの子会社TikTok Ltd.（ケイマン諸島法人、拠点はシンガポール・ロサンゼルス）が運営する。2026年1月22日には、米国事業専用の新会社「TikTok USDS Joint Venture LLC」が稼働を開始し、公式サイトによればデータ保護・アルゴリズムセキュリティ・信頼性と安全性・ソフトウェア保証の4領域を担うとされる。TikTok公式ニュースルームの発表によれば、米国の利用者データはOracleの米国内のクラウド環境で保護され、推薦アルゴリズムは米国の利用者データで再学習したうえで同じ環境に置かれる。世界共通の体験を保つための相互運用性と、広告・EC・マーケティングなどの商業活動は、TikTokグローバル側の米国法人が担うとされる。レコメンド機能「For You」は、フォロー関係よりも視聴中の行動データを重視するAI主導のフィードとされる。ByteDanceは同じグループ内でTikTok Shop・CapCutなど関連プロダクトも展開している。
:::

:::guess
グローバルなアプリ本体（TikTok Ltd.）とアルゴリズム・データを扱う米国専用の合弁会社（USDS JV）を分離する構造は、米国政府が繰り返し表明してきたデータ主権・アルゴリズムの安全性への懸念に対し、米国内のガバナンスを別法人として切り出すことで応える設計だと考えられる。ByteDanceの持分を19.9%まで下げつつ製品としての連続性（同じFor Youフィード・同じUI）を維持しているのは、事業の実効支配と製品体験を意図的に分離し、米国内の政治的な懸念と、世界共通のプロダクト価値の両方を同時に満たそうとする折衷案とみられる。この構造が実際に機能するかどうかは、米国専用合弁会社が今後どこまで独立した意思決定を行うかにかかっていると推測される。
:::

この「独立」がどこまで本物かは、稼働から1年近くたった今も争われている。

:::fact
米下院の中国特別委員会は2026年12月15日に会合を開き、合弁会社の最高セキュリティ責任者Will Farrell氏に質問した。South China Morning Postによれば、民主党のJill Tokuda議員は、アルゴリズムや広告、商取引の基盤をByteDanceに頼るのであれば「まったく売却ではないのかもしれない」と述べた。Tech Timesによれば、合弁会社はByteDanceからライセンスを受けた技術を使っており、その契約の条件は公表されていない。TikTok側は、合弁会社は法律に沿っており、推薦の仕組みは外部の干渉なしに国内で検証・更新していると説明している。裁判でも争いが続く。2026年3月には、AlphabetとMetaに投資する2人が、この取引は法律を満たさないとしてワシントンD.C.の連邦控訴裁判所に訴えた（CBS News）。米司法省は6月、訴えが遅すぎ、原告に訴える資格もないとして退けるよう求めた（Law360）。
:::

## 日本での使われ方と、稼ぎ方

:::fact
日本の月間利用者は、2025年11月に4,200万人を超えたと発表された。軽量版のTikTok Liteを合わせ、重なりを除いた数で、およそ3人に1人にあたる。投稿して活動するクリエイターは226万人を超えるという（TikTok公式）。

総務省が2025年12月に13〜79歳の1,800人に聞いた調査では、TikTokを使う人は36.7%で、前の年より増えた。10代が67.9%で最も高く、20代は61.5%、40代も42.6%が使っている。
:::

見る人にとっては、いまも無料のアプリだ。広告を消す有料プランは、英国で18歳以上に月3.99ポンドで始まっているが、日本での提供は確認できていない。

作る人の主な収入の道は3つある。

| 方法 | 日本での主な条件 |
| --- | --- |
| 再生に応じた報酬（Creator Rewards Program） | 18歳以上の個人アカウント。フォロワー1万人以上、直近30日の再生10万回以上。対象は1分以上の自作の動画 |
| ライブ配信のギフト | 18歳以上の個人アカウント |
| TikTok Shopで売る、紹介する | 売る側は国内の事業者。売上の7%が基本の手数料（2026年5月から、ファッションは12%など、種類ごとの料率に移ると案内されていた） |

:::fact
報酬の対象になる再生は、おすすめに表示されて5秒以上見られたものなどに限られ、1本あたり1,000回を超えてから数えられる。広告や企業から頼まれた投稿は対象外だ（Metricool、楽天モバイル）。1回あたりの単価を、TikTokは公表していない。
:::

:::fact
買い物の機能「TikTok Shop」は、日本では2025年6月30日に始まった。調査会社の推計では、2026年11月23〜29日の1週間の流通額は50.08億円で、3週間前の約2倍になった。動いている店は約2万店、売れた品物の平均は3,194円だ（GameBusiness.jp、Kalodataの推計）。
:::

:::guess
1分に満たない動画は、どれだけ見られても再生の報酬にならない。短く笑わせるだけの動画で人を集め、1分を超える動画や買い物で収入にする、という2段構えになりやすいとみられる。手数料が上がっても流通額が増えているのは、欲しいと思った瞬間に買える近さが、店を別に構えるより強いからだと推測される。
:::

## ビジネスモデル

TikTokの収益は、広告とTikTok Shopのコマース手数料が柱だ。

:::fact
調査会社WARCは2026年1月、TikTokの米国での広告収入が2026年に145億ドルになり、世界全体の38%を占めると予測した。翌年の予測は167億ドルだ。Wikipediaの集約情報によれば、世界の広告収入は2021年に40億ドル、2022年に98.9億ドルだったので、数年で何倍にもなったことになる。同じ資料は、米国での広告単価が視聴1時間あたり0.31ドルとFacebookのおよそ3分の1水準だったとも指摘している。TikTok Shopは英国での先行展開後、2022年10月に米国展開が発表され、動画視聴からその場での購入までをアプリ内で完結させるコマース機能として位置づけられている。調査会社Momentum Worksの推計では、TikTok Shopの2025年の流通総額は643億ドルで、前年から94%増えた。国別では米国が151億ドルで最大、東南アジアの合計は456億ドルだった（Jing Daily）。
:::

:::fact
欧州委員会は2026年12月17日、デジタルサービス法に基づき、TikTokに同法で過去最大となる19.1億ユーロの制裁金を科した（BleepingComputer、EUobserver）。自動再生や無限スクロール、パーソナライズされたフィードといった中毒性のある設計が利用者の心身に与えるリスクを十分に評価せず、スクリーンタイムの管理や保護者向けの機能などの対策も不十分だったとされる。TikTokは2027年5月末までに行動計画を出す必要があり、従わなければ追加の履行強制金が科される可能性がある。米国では2026年8月、子どもの個人情報をめぐる司法省の訴訟で、TikTokとByteDanceが4億ドルを支払う和解に達した（PBS News）。
:::

:::fact
米国では州の動きも続く。PPC Landによれば、ミズーリ州の司法長官は2026年12月17日、13歳未満のものとみられるアカウントが10万件あるなどとして、連邦の子どもの個人情報の法律と州の消費者保護法に基づき、TikTokを連邦地裁に訴えた。アラバマ州とは、13〜17歳の利用を初期設定で1日2時間までにすることなどを定めた同意判決が9月25日に承認されている。テキサス州の裁判所は12月10日、アプリストアで「13歳以上向け」と表示しないよう命じる仮の差し止めを出した。ただしRecordingLawによれば、TikTokが同じ日に控訴し、命令は控訴審のあいだ効力が止まっている。ミズーリとテキサスの主張について、最終的な判断は出ていない。
:::

:::guess
広告単価が競合より低いという指摘は、TikTokの収益化がまだ利用者規模ほど成熟していないことを示唆していると考えられる。TikTok Shopへの投資は、広告単価の伸び悩みを補うためにコマース手数料という別の収益源を育てる狙いがあるとみられ、流通総額が1年でほぼ倍になったという推計はその方向と合う。米国事業の合弁会社化は、事業撤退のリスクを下げ、広告主とクリエイターに事業継続の見通しを示す効果を持つとも考えられる。一方で、広告とECがByteDance側の米国法人に残ったことは、売上の柱を手元に置けた代わりに、独立性への疑問を長引かせる要因にもなっているとみられる。
:::

同じアプリ、同じFor Youフィードを、世界のほとんどでByteDance系列が、米国だけ別の合弁会社が運営する——TikTokの解剖から見えるのは、プロダクトとしての一貫性を保ったまま、事業運営の国籍だけを地域ごとに分離するという、他に類例のない構造的な妥協点だ。アルゴリズムは借り物で、広告とECは元の会社に残る。その線の引き方で「切り離した」と言えるのかを決めるのは、合弁会社の実績と、議会と裁判所だ。
