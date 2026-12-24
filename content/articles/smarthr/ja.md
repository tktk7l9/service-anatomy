---
service: "SmartHR"
title: "書類仕事を入口にする — SmartHRが年末調整から人事データ基盤へ育つまで"
description: "クラウド人事労務のSmartHR。入社手続き・年末調整という日本固有のペインをくさびに、労務シェアNo.1からタレントマネジメントへ多プロダクト化。ARR300億円（2026年7月）・シリーズE214億円のビジネスと、Rails+React+Cloud SQLの技術構成を解剖する。"
lead: "年末調整ほど嫌われている書類仕事は少ない。SmartHRはその面倒くささを入口に、従業員データが自然に溜まる構造を作り、労務ソフトから人事データ基盤へと育った。国内SaaSの優等生がどう設計されているのかを、公式テックブログと公式発表から解剖する。"
category: saas
tags: [hr, saas, rails, react, b2b]
publishedAt: "2026-07-17"
updatedAt: "2026-12-24"
lastVerified: "2026-12-21"
serviceUrl: "https://smarthr.jp/"
vendor: "SmartHR"
origin: "JP"
heroTheme: "smarthr"
scores: { product: 4.0, ux: 4.5, tech: 3.5, business: 4.5 }
techStack:
  - layer: "バックエンド"
    name: "Ruby on Rails"
    confidence: confirmed
    evidence: "公式テックブログに「RailsとReactの基本的な組み合わせを統一して開発」と明記。10超のプロダクトで標準化"
    evidenceUrl: "https://tech.smarthr.jp/entry/2023/12/25/120000"
  - layer: "フロントエンド"
    name: "React / TypeScript (adopting Next.js)"
    confidence: confirmed
    evidence: "公式テックブログにjQuery→React移行とNext.js導入を明記"
    evidenceUrl: "https://tech.smarthr.jp/entry/2023/12/25/120000"
  - layer: "ランタイム"
    name: "Ruby 3.4 + YJIT"
    confidence: confirmed
    evidence: "公式テックブログ（2025-08）に最大のRailsアプリをRuby 3.4+YJITへ更新したと明記"
    evidenceUrl: "https://tech.smarthr.jp/entry/2025/08/20/142858"
  - layer: "データベース"
    name: "Google Cloud SQL (PostgreSQL)"
    confidence: confirmed
    evidence: "公式テックブログ（2025-07）のリードレプリカ導入記事にCloud SQLとPostgreSQL設定（hot_standby_feedback）を明記"
    evidenceUrl: "https://tech.smarthr.jp/entry/2025/07/11/081458"
  - layer: "クラウド基盤"
    name: "Google Cloud"
    confidence: confirmed
    evidence: "Google Cloud公式ブログの導入事例（2022-04）にGoogle Cloudへのフルマイグレーションと明記。Cloud SQL利用は公式テックブログ（2025-07）でも確認"
    evidenceUrl: "https://cloud.google.com/blog/ja/topics/customers/smarthr-full-migration-to-google-cloud?hl=ja"
  - layer: "アプリ実行環境"
    name: "Google Cloud Run / Google App Engine"
    confidence: confirmed
    evidence: "Google Cloud公式ブログの導入事例（2022-04）に、WebサーバーはCloud Run、長時間の非同期処理はApp Engine（フレキシブル環境）と明記。2022年時点の構成であり、その後の変更は未確認"
    evidenceUrl: "https://cloud.google.com/blog/ja/topics/customers/smarthr-full-migration-to-google-cloud?hl=ja"
  - layer: "デザインシステム"
    name: "SmartHR UI (OSS)"
    confidence: confirmed
    evidence: "GitHubでOSS公開されているReactコンポーネント群（kufu/smarthr-ui）。全プロダクトのUI統一基盤"
    evidenceUrl: "https://github.com/kufu/smarthr-ui"
  - layer: "CDN"
    name: "Cloudflare"
    confidence: likely
    evidence: "当サイトのHTTPヘッダー実観測（server: cloudflare、smarthr.jp、2026-07-17）。コーポレートサイトの観測でありアプリ本体は未確認"
sources:
  - label: "SmartHR公式プレスリリース: 約214億円のシリーズEラウンド実施（2024-07）"
    url: "https://smarthr.co.jp/news/press/27110/"
    accessedAt: "2026-07-17"
  - label: "SmartHR公式: ARR150億円を突破、前年比150%で成長（2024-02）"
    url: "https://smarthr.co.jp/news/info/26682/"
    accessedAt: "2026-07-17"
  - label: "SmartHR Tech Blog: エンジニア職エージェント説明会の内容公開（2023-12・Rails+React統一）"
    url: "https://tech.smarthr.jp/entry/2023/12/25/120000"
    accessedAt: "2026-07-17"
  - label: "SmartHR Tech Blog: 最大のRailsアプリにリードレプリカ導入（2025-07・Cloud SQL）"
    url: "https://tech.smarthr.jp/entry/2025/07/11/081458"
    accessedAt: "2026-07-17"
  - label: "ITmedia: ユニコーン企業となったSmartHRはどれほど規格外なのか（2021-06）"
    url: "https://www.itmedia.co.jp/business/articles/2106/09/news056.html"
    accessedAt: "2026-07-17"
  - label: "SmartHR公式プレスリリース: ARR 300億円を突破（2026-07-07・2023年2月100億円/2025年4月200億円）"
    url: "https://smarthr.co.jp/news/press/20260707/"
    accessedAt: "2026-09-28"
  - label: "SmartHR公式: 7年連続シェアNo.1を獲得、登録社数は80,000社を突破（2026-04-28）"
    url: "https://smarthr.jp/release/20260428/"
    accessedAt: "2026-09-28"
  - label: "Google Cloud公式ブログ: SmartHRのGoogle Cloudへのフルマイグレーション（2022-04-27・Cloud Run/App Engine/Cloud SQL）"
    url: "https://cloud.google.com/blog/ja/topics/customers/smarthr-full-migration-to-google-cloud?hl=ja"
    accessedAt: "2026-09-28"
  - label: "SmartHR（PR TIMES）: 「タレントマネジメントAI」を提供開始（2026-12-17）"
    url: "https://prtimes.com/main/html/rd/p/000000479.000015987.html"
    accessedAt: "2026-12-21"
  - label: "SmartHR（PR TIMES）: スマートフォン向けアプリが300万インストールを突破（2026-12-16）"
    url: "https://prtimes.com/main/html/rd/p/000000480.000015987.html"
    accessedAt: "2026-12-21"
  - label: "Bloomberg: スマートHRが年内の東証上場見送りへ、時価総額評価に隔たり（2026-07-08）"
    url: "https://www.bloomberg.com/jp/news/articles/2026-07-08/THQEZ4T96OSI00"
    accessedAt: "2026-12-24"
  - label: "SmartHR: 取引先ご担当者様等の個人情報を含む管理シートの誤共有に関するお詫びとお知らせ（2026-12-21）"
    url: "https://smarthr.co.jp/news/info/20261221/"
    accessedAt: "2026-12-22"
  - label: "SmartHR: クラウドサービス「Notion」のAI機能委託先への不正アクセスに関するお知らせ（第二報、2026-12-14）"
    url: "https://smarthr.co.jp/news/info/20261214/"
    accessedAt: "2026-12-22"
  - label: "SmartHR: CXプラットフォーム「KARTE」への不正アクセスに伴う情報漏えいに関するお知らせ（2026-11-26）"
    url: "https://smarthr.co.jp/news/info/20261126/"
    accessedAt: "2026-12-22"
  - label: "SmartHR公式: 料金プラン"
    url: "https://smarthr.jp/pricing/"
    accessedAt: "2026-12-22"
  - label: "SmartHR公式: 利用規約（2026-05-26改定）"
    url: "https://smarthr.jp/terms/terms-smarthr/"
    accessedAt: "2026-12-22"
aiTraining:
  plans:
    - name: "他社のAIを使う機能"
      use: none
  note: "提供元の学習に使われない設定などで管理するとしている。自社での利用は、統計にするか個人が分からないように加工したうえで、サービスの開発や品質の向上に使えると規約にある。"
  sourceUrls:
    - "https://smarthr.jp/terms/terms-smarthr/"
incidents:
  - date: "2026-11-26"
    kind: "possible"
    via: "KARTE（プレイドの接客ツール）"
    summary: "2023年5月から7月のデータに含まれるメールアドレス561件と、ハッシュ化したメールアドレス6万件が漏えいした可能性がある。契約は2月に終えていた。"
    sourceUrls:
      - "https://smarthr.co.jp/news/info/20261126/"
  - date: "2026-12-21"
    kind: "possible"
    summary: "取引先の担当者など1,137人の氏名、会社名、メールアドレスを含むシートを、作業の誤りで取引先の1人が見られる状態にした。権限は取り消し、持ち出しがないことを記録で確かめたという。"
    sourceUrls:
      - "https://smarthr.co.jp/news/info/20261221/"
---

BtoB SaaSの教科書には「強いペインを持つ狭い業務から入れ」と書いてある。SmartHRが選んだ入口は、日本の全企業が毎年必ず苦しむ書類仕事——入社手続きと年末調整だった。労務のシェアNo.1を足場に人事データ基盤へ広がっていく国内SaaSの代表例を、当サイト初のsaasカテゴリ記事として解剖する。

## サービス解説

SmartHRはクラウド人事労務ソフトだ。入社手続き・雇用契約・年末調整などの労務手続きをオンライン化し、その過程で集まる従業員データをタレントマネジメントに活かす。

:::fact
公式発表によれば、2024年2月にARR（年間経常収益）150億円を突破し、前年比150%で成長。2024年7月には約214億円のシリーズEラウンドを実施した。その後もARRは2025年4月に200億円、2026年7月に300億円を突破し、登録社数は2026年4月に8万社を超えた。公式サイトは労務管理クラウドで7年連続シェアNo.1を掲げ（2026年9月時点）、2024年の同社リリースではタレントマネジメント機能は既存ユーザー企業の30%超が利用とされる。2021年6月のシリーズDでは評価額1,700億円でユニコーン企業となった。
:::

:::fact
従業員の情報を預けるサービスだけに、AIでの扱いも利用規約に書かれている。2026年5月26日改定の規約は、他社のAIを使う場合、「ユーザーデータが当該提供者のモデル学習に利用されない設定の適用」などの管理をするとしている。自社での利用については、サービスの開発や品質の向上に使えるとし、その際は統計情報にするか、個人が分からないように加工するとしている。
:::

:::pull
労務手続きは嫌われ仕事だが、従業員全員のデータが必ず通る関所でもある。SmartHRの設計は、この関所の位置取りがすべてだ。
:::

::scorecard

## UX分析

SmartHRのUXの核心は、「人事担当者のソフト」ではなく「従業員全員が触るソフト」として作られていることだ。

- **入力を従業員本人に分散する**。年末調整も入社手続きも、従業員がスマホでフォームに答えれば書類が出来上がる。担当者の転記作業を消すのではなく、そもそも発生させない設計だ。
- **専門用語を翻訳するフォーム設計**。扶養や保険の難解な質問を平易な言葉と分岐で置き換える。この「行政書類のUX翻訳」こそが、シェアNo.1を支える見えない資産だろう。
- **デザインシステムをOSSで公開**。全プロダクトのUIはSmartHR UIというOSSコンポーネント群で統一され、10を超えるプロダクト群でも操作感が揃う。デザインシステムへの投資は多プロダクト戦略の前提条件になっている。
- **弱点は多プロダクト化に伴う複雑さ**。労務だけ使いたい企業には機能過剰に映る場面が増え、プラン体系と画面の情報量は「シンプルさが売り」だった初期からじわじわ遠ざかっている。

## 技術構成

::techstack

:::fact
公式テックブログによれば、SmartHRは10を超えるプロダクトをRails+Reactの統一構成で開発しており、フロントエンドはjQueryからReactへ移行済みで、近年はNext.jsも導入している。最大のRailsアプリケーション（基本機能）では、Cloud SQLのシングルインスタンス構成からリードレプリカ構成へ移行し（対象エンドポイントの読み取りが82%）、Ruby 3.4+YJITへの更新も公開されている。Google Cloud公式ブログの導入事例（2022年4月）によれば、SmartHRはGoogle Cloudへ全面移行し、WebサーバーをCloud Run、長時間の非同期処理をApp Engineで動かす構成を取った。UIコンポーネントはSmartHR UIとしてOSS公開されている。
:::

:::guess
公開されている実行環境の構成は2022年時点のもので、現在も同じ構成かどうかは確認できていない。Kubernetesを自前で運用せずマネージドのCloud Runを選んだ判断は、次の思想と同じ線上にあるとみられる。技術選定の思想は一貫して「攻めた構成より、採用しやすく知見を共有できる標準構成」で、Rails+React+デザインシステムという組み合わせは、多プロダクトを並行開発する組織のスループットを最大化するための選択と推測される。10超のプロダクトを支える共通認証・共通データ基盤の作りが、今後の技術的な見どころだろう。
:::

## ビジネスモデル

SmartHRの収益は従業員数に応じた月額課金のSaaSモデルだ。そしてその真価は、課金モデルよりデータの位置取りにある。

:::fact
公式の料金ページ（2026年12月22日確認）は、金額を載せていない。会社の規模と使い方を聞いてから見積もりを出す形で、並ぶのは、労務から人材の評価や配置まで全部入りの「HRストラテジー」、労務を中心にした「人事・労務エッセンシャル」、評価や配置を中心にした「タレントマネジメント」の3つに、従業員50人以下の会社に向けた「労務管理」と、30人まで登録できる無料の「¥0プラン」だ。15日間の無料の試用もある。
:::

:::fact
労務手続きを起点に、タレントマネジメント（人事評価・配置・スキル管理）、さらにHRアナリティクス・学習管理（LMS）・採用管理（ATS）へと多プロダクト化を進めており、外部連携のアプリストアSmartHR Plusも展開する。シリーズEの発表では、マルチプロダクト展開の加速が資金使途として明示された。2026年12月17日には、蓄積した従業員・組織のデータをもとに、対話形式で目標設定・評価・育成計画の下書きや、配置・昇格の候補者の抽出を支援するAIエージェント「タレントマネジメントAI」を有償オプションとして発表した。閲覧できる従業員と項目は既存の権限設定に従い、顧客データはAIの学習に使わないとしている。前日の発表では、従業員が使うスマートフォンアプリが2026年10月に300万インストール（アプリからログインしたアカウント数）を超えたとしている。
:::

:::fact
Bloombergの報道（2026年7月8日）によれば、SmartHRは2026年内に目指していた東京証券取引所への上場を見送った。時価総額をめぐる投資家との目線が合わなかったためだという。11月26日には、2月に解約していた外部のツール「[KARTE](/ja/articles/karte)」への不正アクセスで、2023年5月から7月のデータに含まれるメールアドレス561件と、ハッシュ化したメールアドレス6万件が漏えいした可能性があると発表した。12月には、個人情報の扱いで2つのお知らせを出した。1つは14日の第二報で、社内で使うNotionのAI機能の委託先が不正アクセスを受けた件。もう1つは21日の発表で、取引先の担当者など1,137名の氏名・会社名・メールアドレスを含む管理用のシートを、作業の誤りで取引先の1人が見られる状態にした件だ。後者は権限をすぐに取り消し、データの持ち出しがないことをログで確認したとしている。3つとも、顧客企業が預ける従業員データの話としては書かれていない。
:::

:::guess
労務は解約されにくい（法定手続きが毎年必ず発生する）一方で単価の上限も見えやすい。SmartHRの成長ストーリーは、労務で貯まった正確な従業員データを横のプロダクトに流用できることを前提に、1社あたり収益を積み増す「コンパウンド」型とみられる。2024年に大型のレイター調達を選んだのも、上場前にマルチプロダクトの単価成長を証明し切る意図と推測される。その上場は、価格の折り合いがつかずに先へ延びた。国内SaaSの時価総額の天井を試す試金石として、業界全体がこの会社の数字を見ている。
:::

書類仕事の面倒くささという、日本で最も普遍的なペインから始めて、人事データという最も社内政治的な資産の管理者になる。SmartHRの歩みは、地味な入口と大きな野心を両立させたB2B SaaSの、国内で最も完成度の高い実例だ。
