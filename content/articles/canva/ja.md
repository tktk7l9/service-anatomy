---
service: "Canva"
title: "100社に断られ、黒字を8年続けた会社が、AIの原価でつまずいた — Canvaが作り直した「無料で配れるAI」"
description: "デザインツールCanva。100社を超えるVCに断られながら黒字を続け、2025年8月に評価額420億ドルに達した会社が、2026年4月に出したAIの原価に苦しみ、11月に全社の22%にあたる1,271人の再編を行った。12月のCoraで原価を最大95%下げるまでの経緯と、AWSのEKS・Bedrockの上で週1,000億件のイベントを処理する基盤を、公式発表と報道から解剖する。"
lead: "創業者Melanie Perkins氏は100社を超えるVCに断られ、外部資金に頼らない黒字経営でCanvaを育てた。その規律が2026年に試された。4月に出したAIは使われすぎて原価が膨らみ、8月に展開を止め、11月には全社の22%にあたる1,271人が影響を受ける再編に踏み切った。無料の利用者が8割を占める会社は、AIをどうすれば配れるのか。12月に作り直して出したCoraまでをたどり、Canvaの成長の仕組みと限界を解剖する。"
category: consumer-app
tags: [design-tool, bootstrapped, saas, aws, ai]
publishedAt: "2026-07-20"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
serviceUrl: "https://www.canva.com/"
vendor: "Canva Pty Ltd"
origin: "AU"
heroTheme: "canva"
scores: { product: 4.5, ux: 4.5, tech: 4.0, business: 4.0 }
techStack:
  - layer: "クラウド基盤"
    name: "AWS"
    confidence: confirmed
    evidence: "AWS公式導入事例に、Canvaはグローバルなデザインプラットフォームを AWS 上で運用していると明記。Canva公式エンジニアリングブログにも「CanvaはAWSショップ」と明記"
    evidenceUrl: "https://aws.amazon.com/solutions/case-studies/innovators/canva/"
  - layer: "コンテナオーケストレーション"
    name: "Amazon EKS (Kubernetes)"
    confidence: confirmed
    evidence: "Canva公式エンジニアリングブログに「CanvaはAWSショップであり、K8sクラスタの実行にEKSを使用」と明記"
    evidenceUrl: "https://www.canva.dev/blog/engineering/supporting-gpu-accelerated-machine-learning-with-kubernetes-and-nix/"
  - layer: "GPU機械学習基盤"
    name: "Nix (reproducible container builds) + EKS (GPU nodes)"
    confidence: confirmed
    evidence: "同ブログに、NixのdockerTools.buildImageでコンテナベースイメージを構築し、背景除去等のML機能にEKSのGPU対応AMIを使用と明記（2022-07）"
    evidenceUrl: "https://www.canva.dev/blog/engineering/supporting-gpu-accelerated-machine-learning-with-kubernetes-and-nix/"
  - layer: "生成AI"
    name: "Amazon Bedrock"
    confidence: confirmed
    evidence: "AWS公式導入事例に、Magic Writeやチャットアシスタント等の生成AI機能はAmazon Bedrockを使用と明記"
    evidenceUrl: "https://aws.amazon.com/solutions/case-studies/innovators/canva/"
  - layer: "生成AI（自社モデル）"
    name: "Canva Craft / Canva Brush (in-house models behind Cora)"
    confidence: confirmed
    evidence: "Canva公式ニュースルーム（2026-12-08）に、Coraは最先端の推論モデルと、Canva Researchの自社モデルCraft・Brushを組み合わせた1つのエージェントだと明記"
    evidenceUrl: "https://www.canva.com/newsroom/news/cora-ai-creative-partner/"
  - layer: "ストレージ"
    name: "Amazon S3 (+ S3 Glacier Instant Retrieval)"
    confidence: confirmed
    evidence: "AWS公式導入事例に230ペタバイト超をS3に保存し、130ペタバイトをS3 Glacier Instant Retrievalへ移行して年間300万ドル超のコスト削減と明記"
    evidenceUrl: "https://aws.amazon.com/solutions/case-studies/innovators/canva/"
  - layer: "CDN"
    name: "Fastly"
    confidence: likely
    evidence: "当サイトのHTTPヘッダー実観測（x-served-by: cache-*、Fastly特有のヘッダー形式、via: varnish、2026-07-20。2026-09-28の再観測でも同じ）。公式ドキュメントでの明言は見当たらない"
sources:
  - label: "Canva公式エンジニアリングブログ: GPU-accelerated ML with Kubernetes and Nix（2022-07）"
    url: "https://www.canva.dev/blog/engineering/supporting-gpu-accelerated-machine-learning-with-kubernetes-and-nix/"
    accessedAt: "2026-09-28"
  - label: "AWS公式導入事例: Canva on AWS（Bedrock/S3/Kinesis・週1,000億イベント処理）"
    url: "https://aws.amazon.com/solutions/case-studies/innovators/canva/"
    accessedAt: "2026-09-28"
  - label: "Bloomberg: Canva Begins Share Sale at $42 Billion Valuation（2025-08・黒字8年連続の言及）"
    url: "https://www.bloomberg.com/news/articles/2025-08-20/canva-begins-share-sale-at-42-billion-valuation-in-road-to-ipo"
    accessedAt: "2026-07-20"
  - label: "Canva公式ニュースルーム: A transformative year for Canva: 2025 in review（月間利用者2億6,000万人・収益35億ドル・Fortune 500の95%）"
    url: "https://www.canva.com/newsroom/news/canva-2025-wrap/"
    accessedAt: "2026-09-28"
  - label: "The Next Web: Canva's backers cut $7.1bn from its valuation（2026-08-14・報道・AFRを引用）"
    url: "https://thenextweb.com/news/canva-valuation-cut-ai-costs-blackbird-airtree"
    accessedAt: "2026-09-28"
  - label: "Startup Daily: Canva wipes $11 billion from its valuation（2026-08-17・報道）"
    url: "https://www.startupdaily.net/advice/business-strategy/canva-wipes-10-billion-from-its-valuation-putting-ipo-plans-in-doubt/"
    accessedAt: "2026-09-28"
  - label: "Canva公式ニュースルーム: Meet Cora: your imagination has a new assistant（2026-12-08）"
    url: "https://www.canva.com/newsroom/news/cora-ai-creative-partner/"
    accessedAt: "2026-12-22"
  - label: "Fast Company: Canva is relaunching its AI ambitions with a new agent named Cora（2026-12-08）"
    url: "https://www.fastcompany.com/91652729/canva-ai-ambitions-new-agent-cora"
    accessedAt: "2026-12-22"
  - label: "Reuters（AOL掲載）: Australia's Canva unveils 'anti-slop' AI model, eyes return to growth and IPO（2026-12-08）"
    url: "https://www.aol.com/articles/australias-canva-unveils-anti-slop-180104000.html"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Canva lays off over 1,200 people amid slowing growth（2026-11-04）"
    url: "https://techcrunch.com/2026/11/04/canva-lays-off-over-1200-people-amid-slowing-growth/"
    accessedAt: "2026-12-22"
  - label: "Cyber Daily: Canva confirms third-party data incident（2026-10-19）"
    url: "https://www.cyberdaily.au/security/14317-exclusive-aussie-software-giant-canva-confirms-third-party-data-incident"
    accessedAt: "2026-12-22"
  - label: "innovaTopia: Canva、恐喝グループが「2億行」窃取を主張 9月には外部ツール経由で法人顧客の契約書類が流出（2026-10-17）"
    url: "https://innovatopia.jp/cyber-security/cyber-security-news/118944/"
    accessedAt: "2026-12-22"
  - label: "Canva公式トラストセンター: Privacy（AIの改善に使う内容の範囲）"
    url: "https://www.canva.com/trust/privacy/"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: Canva（2026-12-13確認）"
    url: "https://isittrainingonme.com/app/canva/"
    accessedAt: "2026-12-22"
  - label: "Canva公式: 料金プラン"
    url: "https://www.canva.com/ja_jp/pricing/"
    accessedAt: "2026-12-23"
  - label: "Uravation: Canvaの解約と返金（公式ヘルプを確認した一覧）"
    url: "https://uravation.com/media/canva-cancel-refund-guide-2026/"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "個人（Free・Pro）"
      use: on
    - name: "Business・チーム・Enterprise・教育版の生徒"
      use: none
  note: "アカウント設定のプライバシーの項目でオフにできる。"
  sourceUrls:
    - "https://www.canva.com/trust/privacy/"
    - "https://isittrainingonme.com/app/canva/"
incidents:
  - date: "2026-09-16"
    kind: "leaked"
    via: "Canny（要望を集めるツール）"
    summary: "企業の顧客の記録の一部を見られた。担当者の氏名や業務用の連絡先、注文書、契約書、請求書などが含まれる。Canvaの製品とシステムは侵害されていないとしている。"
    sourceUrls:
      - "https://www.cyberdaily.au/security/14317-exclusive-aussie-software-giant-canva-confirms-third-party-data-incident"
      - "https://innovatopia.jp/cyber-security/cyber-security-news/118944/"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Canvaプロ", monthly: 1180 }
  note: "1年払いにすると16%安くなる。"
  sourceUrls:
    - "https://www.canva.com/ja_jp/pricing/"
cancellation:
  plan: "プロ"
  ends: period-end
  refund: conditional
  note: "請求期間の終わりまで有料の機能が使える。作ったデザインは無料プランでも開けるが、プロの素材には透かしが入る。容量は100GBから5GBに減る。返金は原則なしで、申し込みごとに判断される。"
  sourceUrls:
    - "https://uravation.com/media/canva-cancel-refund-guide-2026/"
---

100社を超えるベンチャーキャピタルに断られた学生起業家が、外部資金への依存を最小限に抑えたまま、評価額420億ドルの企業を育て上げた。ここまでのCanvaは、財務規律の効いた逆張り成長の見本だった。2026年は、その規律がAIの原価という新しい相手に出会った年になった。

## サービス解説

Canvaはブラウザで動くデザインツールで、プロのデザイナーでなくても資料・SNS投稿・動画などを作れることを掲げる。2013年、オーストラリアでMelanie Perkins氏とCliff Obrecht氏が創業した。

:::fact
Bloomberg（2025年8月）の報道によれば、Canvaは2025年8月の従業員株式売却で評価額420億ドルに達し（同年7月の370億ドルから上昇）、8年連続で黒字を維持していると報じられている。有料会員は2,900万人超とも報じられた。Canva公式ニュースルームの2025年の振り返りによれば、毎月の利用者は2億6,000万人、2025年の収益は35億ドルに達し、Fortune 500企業の95%が利用している。Perkins氏は創業前に100社を超える投資家から出資を断られた経験を持つ。
:::

:::fact
作ったデザインがAIの改善に使われるかどうかは、アカウントの種類で決まる。Canvaのトラストセンター（2026年12月22日確認）によれば、個人のアカウントではプライバシー設定に従って使われ、設定はいつでも変えられる。Business、チーム、Enterpriseの内容は使わず、教育版の生徒の内容も使わない。各社の規約を調べているサイトIs It Training on Me?（2026年12月13日確認）は、FreeとProでは自分でオフにしない限り使われると整理している。切り替えはアカウント設定のプライバシーの項目にある。
:::

:::pull
利用者の8割が無料の会社では、AIが人気になるほど費用が増える。Canvaの2026年は、使われすぎたAIを、配れる値段に作り直す1年だった。
:::

::scorecard

## UX分析

CanvaのUXは「デザインの民主化」というミッションを、機能ではなく制約の外し方で実現している。

- **空白のキャンバスを見せない**。テンプレートから始める設計により、デザインの知識がなくても「それらしい」成果物にたどり着ける。プロ向けツールが前提とする「白紙から始める自由」を、あえて手放した設計だ。
- **ドラッグ&ドロップで完結する操作体系**。レイヤーやベクターパスといった専門用語を意識させない操作性は、Figmaのようなプロ向けツールとは異なる利用者層（マーケター・教員・中小企業経営者）を開拓した。
- **チーム機能が個人利用から法人利用への橋渡しになる**。無料での個人利用から始まり、共有・コメント・ブランドキット機能が組織導入への自然な導線を作る。
- **AIは「デザインをしない人」をさらに広げる**。2026年12月に出したCoraは、プロジェクト全体を1つのエージェントが引き受け、出力は1枚の画像ではなく、文字や図形を後から直せるCanvaのデザインになる。デザインツールというより「デザインの代行者」に近づいている。
- **白紙からではなく、人が作ったテンプレートから始めさせる**。Coraは人の手による作品を出発点に選ぶよう促し、その制作者には2億ドル規模の基金から対価を払う。「空白のキャンバスを見せない」という最初からの設計を、AIにも当てはめた形だ。
- **費用の目安は見えにくい**。CoraにはStandard・Premium・Ultraの3段階があり、上の段ほど利用枠の減りが早い。それぞれの枠の大きさは、公式の発表には書かれていない。

## 技術構成

::techstack

:::fact
Canva公式エンジニアリングブログ（2022年7月）によれば、CanvaはAWS上でAmazon EKSを使いKubernetesクラスタを運用しており、背景除去などのGPU機械学習機能にはEKSのGPU対応AMIを使用、コンテナベースイメージの構築にはNixのビルドツールを採用している。AWS公式導入事例によれば、生成AI機能（Magic Write・チャットアシスタント等）はAmazon Bedrockを使用し、週あたり1,000億件のイベントと400テラバイトのデータを処理、230ペタバイト超をAmazon S3に保存している。130ペタバイトをS3 Glacier Instant Retrievalへ移行し、年間300万ドル超のストレージコストを削減したとも報告されている。
:::

:::fact
AIの作り方は、2026年に入れ替わった。Fast Company（2026-12-08）によれば、4月に出した「Canva AI 2.0」は十数個の専門エージェントからなり、大半をOpenAI・Anthropic・Googleの最先端のモデルに頼っていた。12月8日に出したCoraは1つのエージェントで、最先端の推論モデルに、自社のCanva Researchが作ったモデルCraftとBrushを組み合わせる。共同創業者のCameron Adams氏は、4月に動かしていたAIより95%安いと述べ、以前の設計では、AIにCanvaの道具を理解させるために「たくさんの継ぎはぎと橋渡し」に頼っていたと説明した。95%は同社の説明による数字で、第三者の検証ではない。
:::

:::guess
Nixという(比較的niche寄りの)ビルドツールをコンテナイメージ構築に採用した判断は、GPU対応イメージの再現性・軽量性を重視した技術的なこだわりの表れとみられ、一般的なDockerfileベースの構築より学習コストは高いが、依存関係の厳密な固定によって「動いていたのに動かなくなった」という事故を減らす狙いがあると推測される。週1,000億件のイベント処理という規模は、デザイン編集という一見軽量な操作の裏で、リアルタイム協業・バージョン履歴・AI機能がすべてイベントとして流れている設計を示唆しており、Figma同様「デザインツール」の皮を被った大規模分散システムであることがうかがえる。
:::

## 感想を集める道具から、取引先の情報が漏れる

:::fact
2026年の夏、Canvaが製品への要望を集めるために使っていた外部のツールCannyが不正アクセスを受け、そこからCanvaのSalesforceにあった企業顧客の記録の一部が見られた。innovaTopiaによれば、Cannyから調査中との連絡がCanvaに届いたのは8月29日で、9月16日にはトルコの個人データ保護当局が、国内の424の組織が影響を受けたと公表した。担当者の氏名や業務用の連絡先のほか、注文書、契約書、請求書などが含まれる。10月19日のCyber Dailyの取材に、Canvaは、自社の製品とシステムは侵害されておらず、Cannyの接続を切って必要な顧客に知らせたと答えた。攻撃を名乗る集団は10月に2億行を超えるデータを得たと主張したが、規模を裏付ける証拠は示されていない。
:::

:::guess
デザインそのものが漏れた件ではないものの、企業との契約を伸ばすほど、営業や要望管理のためにつないだ道具の数だけ、守る範囲は広がる。大企業を相手にする段階に入ったCanvaにとって、つないだ先の管理も製品の信頼の一部になったとみられる。
:::

## ビジネスモデル

Canvaの収益は、無料プランを起点にしたフリーミアムのサブスクリプションだ。

:::fact
日本向けの公式の料金ページによれば、1人用のCanvaプロは月1,180円、複数人で使えるCanvaビジネスは1人月1,880円で、年払いにすると16%安くなる。大企業向けのエンタープライズは個別見積もりだ。無料プランでも、1,000種類を超えるデザインの型、160万点以上のテンプレート、5GBの保存容量、回数に限りのあるAIが使える。
:::

:::fact
Canva公式ニュースルームによれば2025年の収益は35億ドルに達し、Bloombergの報道（2025年8月）によれば、その時点で8年連続の黒字を維持していたとされる。同じ月の従業員株式売却では評価額420億ドルに達し、前ZoomのCFOだったKelly Steckelberg氏をCFOに迎えるなど、IPOに向けた準備が進んでいると報じられた。
:::

:::fact
2026年は、AIの原価が成長にのしかかった。4月に出したCanva AI 2.0は、利用が一晩でほぼ3倍になった。Reuters（2026-12-08）によれば、月間約2億5,000万人の利用者の5分の4は無料で、1人が月に1ドル分のAIを使うだけで費用はおよそ2億5,000万ドルになり、その大半は外部のモデルの提供元に払うことになる。Canvaは8月に展開を止めて作り直し、共同創業者のCliff Obrecht氏は、この件で成長が約6か月遅れたと話している。2026年の収益成長率の見通しは30%から20%に下げた。The Next Web（2026-08-14）は、出資者のBlackbirdとAirtreeが評価額の見積もりを420億ドルから349億ドルへ引き下げたと報じている（Canva自身の発表ではない）。
:::

:::fact
TechCrunch（2026-11-04）によれば、Perkins氏は従業員への文書で「成長が10年で初めて鈍った」と書き、全社の22%にあたる1,271人に影響する再編を告げた。影響の中身は、解雇のほか、役割の変更や、拠点への転居を求められた人も含む（Fast Company）。製品・成長・基盤のチームをまとめ、自社のAIモデルで費用と他社への依存を減らすとしている。12月8日に出したCoraは、無料・Pro・Businessのプランに世界で順に広がっている。Canvaは、値上げも有料の壁の追加もせずにAIを提供できるようになったと説明した。IPOについてObrecht氏はReutersに「IPOをするには成長が必要だ」と話し、時期は示していない。
:::

:::guess
Canvaの強さだった無料の間口は、AIの時代に入って弱点の顔も見せた。テンプレートや素材は、一度そろえれば何人に配っても費用はほとんど増えない。AIは、使われるたびに費用が出ていく。2億人を超える無料の利用者を抱える会社が、他社のモデルを定価に近い値段で仕入れていては、人気がそのまま損失に変わる。黒字を守ってきた会社だからこそ、赤字のまま配り続けるより、いったん止めて作り直す道を選んだとみられる。

Coraの設計には、その学びが二つ出ていると考えられる。一つは、日常の作業を自社のモデルに任せ、難しいところだけ外の最先端のモデルに頼る分担。もう一つは、人が作ったテンプレートから始めさせることだ。出発点が決まっていれば、AIが一から考える量は減る。品質の話として語られる「AIの粗製品への対抗」は、原価の話でもあると読める。ただし95%という削減の幅も、成長が戻るかどうかも、まだ同社の説明の段階にある。
:::

100社を超える「ノー」を糧に、黒字を積み上げてきたCanvaは、2026年に初めて、成長が止まりかける怖さと向き合った。ここから見えるのは、デザインの民主化という理想が、AIの時代には「1回あたりいくらで配れるか」という原価の問いに変わったことだ。Canvaはその問いに、創業以来初めての大きな再編と、自社のモデルという答えを出した。
