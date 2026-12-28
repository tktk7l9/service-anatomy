---
service: "Cloudflare"
title: "インターネットの地層 — 当サイトが解剖したサービスの約3分の1に現れるCloudflareの正体"
description: "CDNから始まり、NGINXを自作Rustプロキシで置き換え、V8 isolatesのサーバーレスまで積み上げたCloudflare。当サイトの解剖記事177本中61本のtechStackに登場し（2026年12月28日時点・自身の記事を含む）、当サイト自身の配信基盤でもある「見えないインフラ」を、公式エンジニアリングブログと決算発表から解剖する。"
lead: "当サイトがこれまで解剖した177サービスのうち、61サービスのtechStackに同じ名前が現れる（2026年12月28日時点・自身の記事を含む）——Cloudflare。NotionとObsidianの比較解剖で唯一重なった技術でもある。個々のサービスの下に地層のように広がるこの会社は、何で出来ていて、どう稼いでいるのか。今回は地層そのものを掘る。"
category: dev-tool
tags: [cdn, edge-computing, rust, serverless, security]
publishedAt: "2026-07-21"
updatedAt: "2026-12-28"
lastVerified: "2026-12-21"
serviceUrl: "https://www.cloudflare.com/"
vendor: "Cloudflare, Inc."
origin: "US"
heroTheme: "cloudflare"
scores: { product: 4.5, ux: 4.0, tech: 5.0, business: 4.0 }
techStack:
  - layer: "エッジプロキシ"
    name: "Pingora (Rust)"
    confidence: confirmed
    evidence: "公式ブログに、NGINXの限界（ワーカープロセス設計・C/Luaの安全性）を理由にRustで自社プロキシPingoraを構築し、1日1兆リクエスト超を処理していると明記。2024年2月にApache 2.0でOSS公開"
    evidenceUrl: "https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/"
  - layer: "サーバーレス実行基盤"
    name: "Cloudflare Workers (V8 isolates)"
    confidence: confirmed
    evidence: "公式ドキュメントに、コンテナではなくV8 isolatesでコードを実行し、単一ランタイムで数百〜数千のisolateを切り替え、コンテナ上のNodeプロセス比で約100倍高速に起動すると明記"
    evidenceUrl: "https://developers.cloudflare.com/workers/reference/how-workers-works/"
  - layer: "ネットワーク"
    name: "Anycast (global network)"
    confidence: confirmed
    evidence: "公式ネットワークページに348都市・100カ国超で展開し（2026-09-28確認）、世界のインターネット人口の95%から50ミリ秒以内（大半は20ミリ秒以内）と明記"
    evidenceUrl: "https://www.cloudflare.com/network/"
  - layer: "実装言語"
    name: "Rust"
    confidence: confirmed
    evidence: "公式ブログに、自社プロキシPingoraをRustで構築したと明記。OSS公開の記事（2024-02-28）もPingoraを「Rustのフレームワーク」と説明している"
    evidenceUrl: "https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/"
  - layer: "公式サイト配信"
    name: "Cloudflare"
    confidence: confirmed
    evidence: "www.cloudflare.com のHTTPヘッダー実観測（server: cloudflare・x-served-by: marketing-site、2026-09-28に再確認）。自社製品による自社サイト配信"
    evidenceUrl: "https://www.cloudflare.com/"
sources:
  - label: "Cloudflare公式プレスリリース: 2025年度第4四半期・通期決算（売上21.679億ドル・前年比30%増・2026-02-10）"
    url: "https://www.cloudflare.com/press/press-releases/2026/cloudflare-announces-fourth-quarter-and-fiscal-year-2025-financial-results/"
    accessedAt: "2026-09-28"
  - label: "Cloudflare公式ブログ: How we built Pingora（NGINXからの移行理由・1日1兆リクエスト）"
    url: "https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/"
    accessedAt: "2026-09-28"
  - label: "Cloudflare公式ブログ: Pingora OSS公開（2024-02-28・Apache 2.0）"
    url: "https://blog.cloudflare.com/pingora-open-source/"
    accessedAt: "2026-09-28"
  - label: "Cloudflare公式ドキュメント: How Workers works（V8 isolatesアーキテクチャ）"
    url: "https://developers.cloudflare.com/workers/reference/how-workers-works/"
    accessedAt: "2026-09-28"
  - label: "Cloudflare公式: グローバルネットワーク（348都市・95%が50ms以内）"
    url: "https://www.cloudflare.com/network/"
    accessedAt: "2026-12-21"
  - label: "Cloudflare IR: 2025年度第4四半期・通期決算発表（Form 8-K 添付資料99.1・2026-02-10）"
    url: "https://cloudflare.net/files/doc_financials/2025/q4/Q4-25-Exhibit-99-1_FINAL.pdf"
    accessedAt: "2026-11-03"
  - label: "Cloudflare IR: 2026年度第2四半期決算発表（Form 8-K 添付資料99.1・2026-08-06・売上6億9,610万ドル・前年比36%増）"
    url: "https://cloudflare.net/files/doc_financials/2026/q2/Q2-26-Exhibit-99-1.pdf"
    accessedAt: "2026-11-03"
  - label: "Cloudflare公式プレスリリース: 2026年度第3四半期決算（売上7億8,250万ドル・前年比39%増・2026-11-05）"
    url: "https://www.cloudflare.com/press/press-releases/2026/cloudflare-announces-third-quarter-2026-financial-results/"
    accessedAt: "2026-12-21"
  - label: "Cloudflare Docs: Observability pricing（ログとトレースの料金、2026-12-21確認）"
    url: "https://developers.cloudflare.com/observability/pricing/"
    accessedAt: "2026-12-22"
  - label: "Cloudflare公式ブログ: Code Orange: Fail Small — our resilience plan following recent incidents"
    url: "https://blog.cloudflare.com/fail-small-resilience-plan/"
    accessedAt: "2026-12-22"
  - label: "Cloudflare公式ブログ: Code Orange: Fail Small is complete（2026-05-01）"
    url: "https://blog.cloudflare.com/code-orange-fail-small-complete/"
    accessedAt: "2026-12-22"
  - label: "Startup Fortune: Cloudflare's Thanksgiving Incident Hit Its Dashboard and API, Not Its CDN（2026-11）"
    url: "https://startupfortune.com/cloudflares-thanksgiving-incident-hit-its-dashboard-and-api-not-its-cdn/"
    accessedAt: "2026-12-22"
  - label: "Cloudflare公式プレスリリース: AIのロボットを許可制に（2025-07-01、英語）"
    url: "https://www.cloudflare.com/en-ca/press/press-releases/2025/cloudflare-just-changed-how-ai-crawlers-scrape-the-internet-at-large/"
    accessedAt: "2026-12-23"
  - label: "Cloudflare公式プレスリリース: AIのロボットの新しい既定（2026-07-01、英語）"
    url: "https://www.cloudflare.com/press/press-releases/2026/cloudflare-allows-the-agentic-internet-to-flourish-with-a-simple-philosophy-your-content-your-rules/"
    accessedAt: "2026-12-23"
  - label: "Search Engine Journal: Googlebotを止めずにAIの学習を断る設定（2026-09-15、英語）"
    url: "https://www.searchenginejournal.com/cloudflare-lets-sites-disallow-ai-training-without-blocking-googlebot/589559/"
    accessedAt: "2026-12-23"
  - label: "TechNode Global: 検索とAIの学習を分ける設定（2026-09-16、英語）"
    url: "https://technode.global/2026/09/16/cloudflare-search-ai-training-controls/"
    accessedAt: "2026-12-23"
  - label: "Press Gazette: ロボットを止めることと、出版社とAI企業の契約（2026-08-17、英語）"
    url: "https://pressgazette.co.uk/platforms/cloudflare-says-bot-blocking-is-fueling-publisher-ai-deals/"
    accessedAt: "2026-12-23"
  - label: "Cloudflare Docs: AI Search limits & pricing（2026-12-22確認）"
    url: "https://developers.cloudflare.com/ai-search/platform/limits-pricing"
    accessedAt: "2026-12-23"
  - label: "SecurityWeek: Cloudflareが1,100人超を削減（2026-05-11、英語）"
    url: "https://www.securityweek.com/cloudflare-lays-off-1100-employees-in-ai-driven-restructuring/"
    accessedAt: "2026-12-23"
  - label: "Debevoise & Plimpton: デラウェア州の裁判所がCloudflareの株式の組み替えを差し止め（2026-10、英語）"
    url: "https://www.debevoise.com/insights/publications/2026/10/delaware-court-enjoins-cloudflare-recapitalization"
    accessedAt: "2026-12-23"
  - label: "Billionaires.Africa: 創業者の議決権をめぐる12月の判断（2026-12-15、英語）"
    url: "https://www.billionaires.africa/2026/12/15/american-billionaire-matthew-prince-loses-court-fight-to-keep-control-of-cloudflare/"
    accessedAt: "2026-12-23"
  - label: "Cloudflare公式: ネットワークとCDNのプラン（英語）"
    url: "https://www.cloudflare.com/plans/network-cdn.md"
    accessedAt: "2026-12-23"
  - label: "Cloudflare公式ブログ: 期限より前に、ドメインの暗号を新しくする（2026-12-11、英語）"
    url: "https://blog.cloudflare.com/pq-your-domain/"
    accessedAt: "2026-12-28"
  - label: "Google公式ブログ: ChromeのHTTPS接続を安全に保つ（2026-12-03、12-11更新、英語）"
    url: "https://blog.google/security/keeping-https-connections-safe-in-chrome/"
    accessedAt: "2026-12-28"
  - label: "PPC Land: Cloudflareが1億枚を超える証明書を入れ替える（2026-12、英語）"
    url: "https://ppc.land/cloudflare-swaps-the-locks-on-more-than-100-million-web-certificates/"
    accessedAt: "2026-12-28"
  - label: "Anthropic: 暗号の弱点についてのOpenAIとの共同声明（2026-12-05、英語）"
    url: "https://www.anthropic.com/news/joint-statement-cryptography"
    accessedAt: "2026-12-28"
expires:
  - date: "2027-01-15"
    claim: "管理している証明書の入れ替えを、1月15日までの予定として書いている。終わったと発表されたら書き換える"
  - date: "2027-02-23"
    claim: "WindowsがP-256の大もとの証明書を信用しなくなるのを先のこととして書いている。過ぎたら書き換える"
  - date: "2027-03-15"
    claim: "Chrome、Edge、Appleの製品がP-256の認証局を信用しなくなるのを先のこととして書いている。過ぎたら書き換える"
upcoming:
  - date: "2027-02-23"
    kind: "ending"
    title: "Windowsが、P-256の大もとの証明書を信用しなくなる"
    summary: "Cloudflareが管理する証明書は、1月15日までに自動で入れ替わる予定。自分で用意した証明書を登録しているサイトは、自動では替わらない。"
    advice: "自分の証明書を使っている人は、この日より前に、認証局の鍵がP-256でないかを確かめ、当てはまれば発行し直す。"
    sourceUrls:
      - "https://blog.cloudflare.com/pq-your-domain/"
  - date: "2027-03-15"
    kind: "ending"
    title: "Chrome・Edge・Appleの製品が、P-256の認証局を信用しなくなる"
    summary: "古い証明書のままのサイトをChromeで開くと、画面いっぱいの警告が出る。Cloudflareを使っていないサイトにも当てはまる。"
    advice: "サイトを持っている人は、サーバーの会社か証明書を買った会社に、対象かどうかを聞いておく。"
    sourceUrls:
      - "https://blog.google/security/keeping-https-connections-safe-in-chrome/"
      - "https://blog.cloudflare.com/pq-your-domain/"
---

## サービス解説

Cloudflareは、WebサイトやAPIの前段に立つネットワークサービスだ。2009年創業・2019年にNYSE上場（ティッカー: NET）。CDN・DDoS防御・DNSから始まり、いまはサーバーレス実行基盤（Workers）やオブジェクトストレージ（R2）まで広がる「エッジのプラットフォーム」になっている。

当サイトにとってCloudflareは特別な存在でもある。これまで解剖した177サービスのうち61サービスのtechStackに登場し（2026年12月28日時点・自身の記事を含む。2026年9月28日時点では54サービス中22、初出の2026年7月時点では25サービス中12）、NotionとObsidianの比較解剖では両社で唯一重なった技術だった。当サイト自身も2026年9月12日にVercelからCloudflare Workersへ移り、いまはこの地層の上から配信している。個々のサービスを掘るとたびたび現れる地層——それが本記事の被写体だ。

:::fact
公式決算発表（2026年2月10日）によれば、2025年度通期の売上は21億6,790万ドルで前年比30%増。通期のGAAPベースの営業損失は2億720万ドル（売上の9.6%）だが、非GAAP営業利益は3億390万ドル（同14.0%）。第4四半期単独では売上6億1,450万ドル、GAAP営業損失4,920万ドル（売上の8%）、非GAAP営業利益8,960万ドル（同14.6%）だった。第4四半期には年平均4,250万ドルという過去最大の契約を締結し、残存履行義務（RPO）は前年比48%増と、大型契約への移行が進む。

2026年度第2四半期の決算発表（2026年8月6日）によれば、四半期売上は6億9,610万ドルで前年比36%増、通期の売上見通しは28億6,400万〜28億7,000万ドル。続く第3四半期の決算発表（2026年11月5日）では、四半期売上が7億8,250万ドルで前年比39%増、GAAP営業損失6,790万ドル（売上の8.7%）、非GAAP営業利益1億3,710万ドル（同17.5%）で、通期の売上見通しを29億6,300万〜29億6,400万ドルに引き上げた。ネットワークは348都市・100カ国超に展開し（公式ネットワークページ・2026年9月28日確認）、世界のインターネット人口の95%が50ミリ秒以内に到達できる。
:::

訂正（2026年9月28日）。初版では、第4四半期単独の営業損益（GAAP営業損失4,920万ドル、非GAAP営業利益8,960万ドル）を2025年度通期の数字として書いていたが、誤りだった。通期の数字へ直し、第4四半期の数字は四半期のものとして併記した。

:::pull
177の解剖のうち61でtechStackに現れる会社は、もはや「あるサービス」ではなく、他のサービスが立つ地面に近い。
:::

::scorecard

## UX分析

Cloudflareの利用者は開発者と運用者だ。そのUXは「世界規模のインフラを、個人の設定画面に圧縮する」ことに向けられている。

- **ネームサーバーを変えるだけで348都市**。ドメインのネームサーバーをCloudflareに向けた瞬間、CDN・DDoS防御・TLSが世界中のエッジで有効になる。物理的なインフラ規模と設定の手数が完全に切り離されている。
- **無料プランが本物**。個人ブログから当サイトのような小規模サイトまで、CDNとDDoS防御が無料で使える。無料ユーザーが観測するトラフィックが脅威検知の学習データになる構造で、「タダより高いものはない」ではなく「タダが製品を強くする」設計だ。
- **ダッシュボード一枚の統合**。DNS・キャッシュ・セキュリティルール・Workersのデプロイまでが一つの管理画面に収まり、複数ベンダーを渡り歩く運用を一社に畳み込む。
- **開発者向けの顔はwranglerとdocs**。Workersの開発はCLI（wrangler）とドキュメント中心で、ローカル実行からデプロイまでの導線が短い。エッジで動くコードという特殊な実行モデルを、普通のJavaScript開発の体験に翻訳している。

## 技術構成

::techstack

:::fact
Cloudflareの中核プロキシは、長年使ったNGINXを「規模がNGINXを超えた」として自社開発のPingoraに置き換えたものだ。公式ブログによれば、NGINXのワーカープロセス設計によるCPU負荷の偏り・コネクション再利用の弱さ・C/Lua拡張の安全性が移行理由で、Rustで書かれたPingoraは1日1兆リクエスト超を処理し、2024年2月28日にApache 2.0でOSS公開された。サーバーレス基盤のWorkersはコンテナではなくV8 isolatesを使い、単一ランタイムで数百〜数千のisolateを切り替えることで、コンテナ上のNodeプロセスに比べ約100倍高速な起動を実現していると公式ドキュメントに明記されている。
:::

:::guess
PingoraとWorkersに共通するのは、「汎用の実行単位（プロセス・コンテナ）は、エッジの規模では重すぎる」という判断とみられる。348都市すべてで全サービスを動かす設計では、1リクエストあたりの固定費が積の形で効いてくるため、isolateやシングルバイナリのRustプロキシのような軽量な実行単位への投資が最も回収効率が高い。Pingoraを買収や既製品でなく自作した上でOSS化までする動きは、採用広報であると同時に、「エッジのデファクト実装」を自社設計で押さえる標準化戦略の一環と推測される。
:::

## 地面が揺れるとき

:::fact
2025年の終わりに、Cloudflareは世界規模の障害を続けて起こした。公式ブログによれば、11月18日はボット判定の設定の自動更新をきっかけに、約2時間10分にわたって通信をうまく届けられず、12月5日はセキュリティの設定の変更で、同社を通るアプリケーションの28%が約25分止まった。どちらも、誤った設定が数秒で世界中に行き渡ったことが共通の原因で、ソフトウェアには段階を踏む配り方があったのに、設定にはなかったと説明している。11月の障害では、ログインの確認に使うTurnstileも止まり、管理画面に入れなくなる人が出た。
:::

:::fact
同社はこれを受けた全社の計画「Code Orange: Fail Small」を、2026年5月1日の公式ブログで完了したと報告した。設定の変更も様子を見ながら少しずつ配り、異常があれば自動で戻す。新しい設定が読めないときは、直前の正常な設定で動き続ける。18の重要なサービスには非常時の入口を用意し、200人を超える訓練もした。ただ、2026年11月26日には管理画面とAPIが約2時間不安定になった。このときは、キャッシュの配信とエッジの防御には影響がなかったとしている。
:::

:::guess
設定が数秒で世界中に届く速さは、攻撃を防ぐうえでの強みであり、間違いも同じ速さで広げる。当サイトの解剖177本のうち61本のtechStackに名前がある会社の障害は、多くのサービスが同時に止まることを意味する。11月26日に影響が管理画面とAPIにとどまったことは、壊れる範囲を小さくする設計が効き始めた兆しとも読めるが、原因が公表されていないため、断定はできない。
:::

## AIのロボットを、通すか止めるか

:::fact
多くのサイトの手前に立つCloudflareは、AIの会社が記事を集めに来るロボットの門番にもなった。2025年7月1日の公式発表で、新しく登録するドメインには、AIのロボットを通すかどうかを最初に尋ねる方式に変え、読むたびに料金を取る「Pay Per Crawl」の試験も始めた。2026年7月1日の公式発表では、ロボットの目的を「検索」「AIエージェント」「学習」の3つに分け、別々に選べるようにした。同社の集計では、ウェブへの要求の半分以上を自動のプログラムが占める。
:::

:::fact
難しかったのは、1つのロボットで検索と学習の両方をまかなうGoogleだった。7月の案では、両方の目的を持つロボットは、広告のあるページで9月15日から止まることになっていた。そのままなら、Googleの検索からも見えなくなるおそれがあった。Search Engine Journalによれば、9月15日に出てきた答えは「AIの学習を断る（Disallow AI Training）」という新しい設定だ。学習を断る意思をrobots.txtに書き、検索のための訪問は通す。対象になるのは、学習を断っても検索の結果に響かせないことなどを約束した会社のロボットで、Google、Microsoft、Appleが認められた。広告のある新しいサイトでは、この設定が初めから選ばれる。
:::

:::fact
お金の受け渡しは、まだ試験の段階にある。Press Gazetteの8月の記事によれば、Pay Per Crawlは限られた相手との試験のままで、後継の「Pay Per Use」も「ごく初期」だという。12月1日からは、自分のサイトやファイルをAIが探せる形にする「AI Search」の課金が始まった。毎月、取り込み500万トークンと検索1,000回ずつまでは無料で、意味による検索は1,000回あたり0.75ドルかかる。
:::

:::guess
止める設定を初めから選んでおく力は、法律でも裁判でもなく、通信の通り道にいることから来ている。サイトを持つ側には心強いが、何を「良いロボット」と認めるかを1社が決める仕組みでもある。Googleを例外なく止める案から、約束を条件に通す案へ変わったのは、検索から消える危険を利用者に負わせられなかったためと推測される。robots.txtはお願いであって、守らせる仕組みではない。学習に使われないことを約束の中身で確かめられるかは、これからだろう。
:::

## 1億枚の証明書を、期限の前に入れ替える

:::fact
サイトが本物だと示す証明書も、Cloudflareが発行と更新を引き受けている。2026年12月11日の公式ブログで、同社は管理している1億枚を超える証明書を、更新の時期を待たずに2027年1月15日までに入れ替えると発表した。署名に使う鍵を、P-256という方式から、より長いP-384に替える。利用者の作業はいらない。
:::

:::fact
急ぐのは、ブラウザの側に期限ができたためだ。12月3日にGoogleは、P-256の鍵で証明書を出す認証局を、Chromeが2027年3月15日から信用しなくなると発表した。期限のあとに古い証明書のままのサイトを開くと、画面いっぱいの警告が出る。EdgeとAppleの製品も同じ日に合わせ、Windowsはそれより早い2月23日に、P-256の大もとの証明書を信用しなくなる。同じ週の12月5日には、OpenAIとAnthropicが、公開前のAIを試すなかで、インターネットを守る暗号の一部に弱点を見つけたと認めている。どの暗号かは公表していない。
:::

気をつけたいのは、**自分で用意した証明書をCloudflareに登録しているサイト**だ。こちらは自動では替わらない。

:::fact
公式ブログは、2月23日より前に、証明書のつながりの中にP-256の認証局がないかを確かめ、あれば発行し直すか、Cloudflareが管理する証明書に切り替えるよう求めている。入れ替えの発表は、訪問者とCloudflareの間の証明書についてのもので、Cloudflareから元のサーバーまでの通信は別に考える必要がある。ブラウザからCloudflareに届く通信の70%超は、量子コンピューターでも解けないとされる新しい暗号で、すでに守られているという。
:::

:::guess
1億枚を1か月ほどで替えられるのは、証明書を持ち主ごとの手作業から切り離し、自動で配る仕組みにしてきたからだとみられる。設定を世界中に一度に届ける速さは、障害の章で見たとおり弱点にもなるが、期限のある入れ替えでは強みになる。取り残されやすいのは、無料の証明書を使う小さなサイトより、理由があって自分の証明書を持ち込んでいる会社のほうだと推測される。
:::

## ビジネスモデル

Cloudflareの収益はサブスクリプションで、無料プランから中小向け有料プラン、そして大企業向けのエンタープライズ契約へと階段が続く。

:::fact
公式の料金ページによれば、サイトを守って速くするプランは4段ある。Freeは0ドル。Proは年払いで月20ドル、月払いで月25ドル。Businessは年払いで月200ドル、月払いで月250ドル。その上は個別の契約だ。段が上がると、ルールの数や問い合わせの窓口（掲示板、チケット、チャット、電話）、稼働率の保証が増える。稼働率100%の保証はBusinessから付く。
:::

:::fact
公式決算発表によれば、2025年度は売上21億6,790万ドル（前年比30%増）に対しGAAP営業損失2億720万ドル。一方で新規年間契約額は前年比50%近い伸びで2021年以来最速となり、年平均4,250万ドルの過去最大契約を含む大型化が進む。非GAAPでは通期の営業利益率14.0%を確保している。2026年度第2四半期（2026年8月6日発表）は売上6億9,610万ドル（前年比36%増）、GAAP営業損失2億570万ドル（売上の30%）、非GAAP営業利益9,610万ドル（同14%）だった。第3四半期（2026年11月5日発表）は売上7億8,250万ドル（39%増）に対し、GAAP営業損失は6,790万ドル（8.7%）まで縮み、非GAAP営業利益は1億3,710万ドル（17.5%）に伸びた。
:::

:::fact
公式ドキュメント（2026-12-21確認）によれば、2026年12月1日から、Workersのログとトレース、R2やAI Gatewayのログなどが、データ量で数える1つの料金にまとまった。無料プランは1日0.5GBまでで7日間保存し、上限を超えた分は翌日（UTCの0時）まで記録されない。有料プランは請求の1周期につき50GBの取り込みと10GB・月の保存を含み、超過は取り込みが1GBあたり0.25ドル、保存が1GB・月あたり0.10ドル。無料・Pro・Businessは自動で切り替わり、エンタープライズは次の契約更新で移る。
:::

:::fact
成長のかげで、社内と株主の側では争いと痛みがあった。SecurityWeekによれば、2026年5月、同社は1,100人を超える従業員を減らすと発表した。経営陣は「費用を減らすためではない」とし、社内のAIの利用が3か月で600%を超えて増えたことを理由に挙げた。もう一つは、創業者の議決権だ。Debevoise & Plimptonの解説によれば、創業者2人の議決権は2021年の60%から2026年6月には50.3%まで下がっており、株を売っても支配を保てる株式の組み替えが提案されていた。デラウェア州の裁判所は10月16日、検討した特別委員会が誠実に動かなかった見込みがあるとして一時差し止め、報道によれば12月9日には、定款が求める3分の2の賛成を得ていないとして恒久的に差し止めた。
:::

:::guess
GAAP赤字のまま成長投資を続ける構図は、「地層になってしまえば置き換えられない」というインフラ事業の性質に賭けているとみられる。無料プランで裾野を最大化し、観測したトラフィックで脅威検知を強くし、その信頼で大企業のセキュリティ・ネットワーク予算を取りに行く——規模がそのまま製品品質になるループを回すには、目先の営業黒字より面の拡大が合理的という判断だろう。RPOの48%増はこの戦略が大型契約として結実しつつある兆候だが、同時にAWSら大手クラウドとの正面衝突が近づいていることも意味していると推測される。
:::

177サービスを解剖して61回現れた名前は、インターネットの「上物」ではなく「地面」になりつつある。NGINXを捨てて自作し、コンテナを捨ててisolateを選ぶ——地面であり続けるための軽量化への執念が、この会社の技術の一貫した主題だ。次にどこかのサービスを解剖してcf-rayヘッダーを見つけたとき、その下にはこの地層が広がっている。
