---
service: "Klarna"
title: "700人分の仕事を自慢した1年後、人間を呼び戻した — KlarnaのAI実験が示した限界線"
description: "後払い決済(BNPL)のKlarna。OpenAIと組んだAIアシスタントが「従業員700人分の仕事」を1ヶ月でこなしたと2024年に公式発表し、2025年にはCEO自ら「行き過ぎた」と認めて人間を呼び戻した経緯を、公式プレスリリースとCEO本人の発言から解剖する。品質とコストの綱引きの実例だ。"
lead: "AIで700人分の顧客対応をこなせると胸を張った1年後、同じCEOが「行き過ぎた、品質が落ちた」と認めて人間のオペレーターを呼び戻した。Klarnaが晒したのは失敗ではなく、AI導入の限界線がどこにあるかを示す貴重な実測データだ。"
category: saas
tags: [fintech, bnpl, ai, customer-service, ipo]
publishedAt: "2026-07-20"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://www.klarna.com/"
vendor: "Klarna Group plc"
origin: "SE"
heroTheme: "klarna"
scores: { product: 4.0, ux: 3.5, tech: 3.5, business: 3.5 }
techStack:
  - layer: "AIカスタマーサポート"
    name: "OpenAI (GPT models)"
    confidence: confirmed
    evidence: "Klarna公式プレスリリース（2024-02-27）とOpenAI公式ページの双方に、OpenAIとの提携でAIアシスタントを構築したと明記"
    evidenceUrl: "https://www.klarna.com/international/press/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/"
  - layer: "配信基盤"
    name: "Amazon CloudFront + Envoy"
    confidence: confirmed
    evidence: "当サイトのHTTPヘッダー実観測（via: CloudFront・x-amz-cf-pop / server: envoy、2026-09-28）でコーポレートサイトの配信を確認。2026-07-20の観測ではserver: AmazonS3だったが、今回はCloudFrontの背後でEnvoyが応答していた"
    evidenceUrl: "https://www.klarna.com/"
sources:
  - label: "Business Wire（TT配信）: Klarna 2026年第3四半期決算の発表（2026-11-17）"
    url: "https://via.tt.se/pressmeddelande/4645698/klarna-reports-third-quarter-2026-results?publisherId=259167"
    accessedAt: "2026-12-21"
  - label: "Klarna公式プレスリリース: AIアシスタントが1ヶ月で従業員700人分の会話をこなす（2024-02-27）"
    url: "https://www.klarna.com/international/press/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/"
    accessedAt: "2026-09-28"
  - label: "OpenAI公式: Klarna's AI assistant does the work of 700 full-time agents"
    url: "https://openai.com/index/klarna/"
    accessedAt: "2026-07-20"
  - label: "Klarna Group plc IR: 2025年通期決算発表（2026-02-26）"
    url: "https://investors.klarna.com/News--Events/news/news-details/2026/Klarna-Group-plc-Publishes-Full-Year-2025-Results/default.aspx"
    accessedAt: "2026-09-28"
  - label: "Klarna Group plc IR: 2026年第2四半期決算発表（2026-08-18）"
    url: "https://investors.klarna.com/News--Events/news/news-details/2026/Klarna-Reports-Second-Quarter-2026-Results/default.aspx"
    accessedAt: "2026-09-28"
  - label: "CX Dive: Klarna changes its AI tune and again recruits humans for customer service（2025-05-09・Klarna広報のコメント）"
    url: "https://www.customerexperiencedive.com/news/klarna-reinvests-human-talent-customer-service-AI-chatbot/747586/"
    accessedAt: "2026-09-28"
  - label: "Forbes: Klarna Reverses AI Push, Says Customers Prefer Human Support（2025-05・CEOのBloomberg発言引用）"
    url: "https://www.forbes.com/sites/quickerbettertech/2025/05/18/business-tech-news-klarna-reverses-on-ai-says-customers-like-talking-to-people/"
    accessedAt: "2026-07-20"
  - label: "Quartz: Sweden designates Klarna a systemically important bank（2026-12-18）"
    url: "https://qz.com/sweden-klarna-systemically-important-bank-regulation-121826"
    accessedAt: "2026-12-22"
  - label: "Crowdfund Insider: Klarnaが購入者保護の表示をめぐりFTCと1,600万ドルで和解（2026-12-17）"
    url: "https://www.crowdfundinsider.com/2026/12/330385-bnpl-fintech-klarna-agrees-to-16m-settlement-over-ftc-buyer-protection-claims/"
    accessedAt: "2026-12-22"
  - label: "Klarna公式プレスリリース: 米国の銀行免許を申請（2026-07-06、英語）"
    url: "https://www.klarna.com/international/press/klarna-submits-application-for-u-s-banking-license/"
    accessedAt: "2026-12-23"
  - label: "Banking Dive: Googleに約20億ドルの支払い命令、Klarna傘下の訴え（2026-07、英語）"
    url: "https://www.bankingdive.com/news/google-loses-2b-klarna-antitrust-case-online-shopping-consumer-spending-tech/824235/"
    accessedAt: "2026-12-23"
  - label: "Klarna公式: 「無利息」とは（米国、英語）"
    url: "https://www.klarna.com/us/articles/what-does-interest-free-really-mean/"
    accessedAt: "2026-12-23"
---

AIで従業員700人分の仕事をこなせる——そう胸を張った1年余り後、同じCEOが「行き過ぎた、品質が落ちた」と認めて人間のオペレーターを呼び戻した。多くの企業がAI導入の成功事例ばかりを喧伝する中、Klarnaは失敗も含めて実測データを世界に晒し続けている稀有な会社だ。

## サービス解説

Klarnaはスウェーデン発の後払い決済（BNPL）・ネオバンクサービスだ。2005年創業、2025年9月にNYSEへ上場した。

:::fact
Klarna Group plc公式IR（2026年2月）によれば、2025年通期の流通総額（GMV）は1,279億ドル（前年比22%増）、売上は35億ドル（前年比25%増）、調整後営業利益は6,500万ドル（調整後営業利益率1.9%）。アクティブ消費者は1億1,800万人（同28%増）、加盟店は96万6,000店（同42%増）に達した。現在NYSEに「KLAR」として上場している。
:::

:::pull
AI導入の「成功事例」は世の中に溢れている。KlarnaがAI業界にとって貴重なのは、成功を発表した同じ口で、1年後に失敗を認めたことだ。
:::

::scorecard

## UX分析

KlarnaのUXは、チェックアウト時の摩擦を減らすというBNPL本来の強みと、AI導入の揺り戻しという2つの物語が交差している。

- **チェックアウトの分割払いが核心的な発明**。「今買って後で払う」という選択肢をワンクリックで提示する体験は、クレジットカード申込のような重い手続きなしに与信判断を完結させる。BNPL業界全体のUX標準を作った側面がある。
- **AIアシスタントは速度で圧倒した**。公式プレスリリース（2024年2月）によれば、解決時間は従来の11分から2分未満へ短縮され、顧客満足度も人間対応と同水準だったと報告されている。速度と満足度が両立していたという初期の実測値自体は本物だった。
- **それでも人間を呼び戻す決断をした**。CEOのSebastian Siemiatkowski氏はBloombergに「コストを重視しすぎた。結果として品質が落ちた」と語り、2025年に人間のオペレーターを段階的に呼び戻した。数値上の効率と、顧客が求める体験の質が必ずしも一致しないことを、自ら証明した形だ。
- **Uber型のハイブリッド体制へ再設計**。CEOは在宅で柔軟に働ける「Uber型」の体制を試すと語り、Klarna広報は採用対象を「高学歴の学生、専門職、起業家」と説明したと報じられている（CX Dive、2025年5月）。人間のオペレーターをAIと組み合わせる構成へ転換し、AIを置き換えではなく補助として再定義した。

訂正（2026年9月28日）。初版では、呼び戻した人間のオペレーターを「学生や主婦など」と書いていたが、誤りだった。報道で確認できたKlarna広報の説明は「高学歴の学生、専門職、起業家」で、主婦への言及はない。

## 技術構成

::techstack

:::fact
Klarna公式プレスリリース（2024年2月）およびOpenAI公式ページによれば、AIアシスタントはOpenAIとの提携で構築され、23市場・35言語以上に対応し24時間365日稼働、公開1ヶ月で230万件の会話（全顧客対応チャットの3分の2）を処理し、これは従業員700人分のフルタイム業務量に相当すると発表された。2024年通期で4,000万ドルの利益改善を見込むとされた。
:::

:::fact
買い物の「保護」の説明は、米国で問題になった。Crowdfund Insider（2026年12月17日）によれば、米連邦取引委員会（FTC）は12月15日、Klarnaが1,600万ドルを払う和解案を公表した。FTCの主張では、Klarnaは購入者の保護が常に付くとうたいながら、航空券、ホテル、イベントのチケットや、One-Time Cardでの支払いを対象から外し、その例外をリンクや入れ子のメニューの奥に置くか、まったく示していなかった。過去に支払いが遅れた人が申し立てできない場合もあったという。Klarnaは主張を認めも否定もしておらず、説明の書き方はすでに改めたとしている。和解には連邦裁判所の承認が要り、承認されれば10年間、規制当局へ順守の報告を出す。
:::

:::guess
公開当初の数字（解決時間11分→2分未満、顧客満足度は人間と同水準）自体は実測に基づく本物の成果だったとみられるが、「満足度が同水準」という指標だけでは、AI対応特有の摩耗——毎回同じ丁寧な文面で解決はするが、複雑な事情や感情的な訴えを汲み取れない蓄積的な不満——を捉えきれなかった可能性がある。CEO自身の「品質が落ちた」という発言は、定量指標が健全に見えている間にも、定性的な体験劣化が進行しうることを示す実例として読める。
:::

## ビジネスモデル

Klarnaの収益は、加盟店からの決済手数料と消費者向け金融サービス（分割払いの金利等）の組み合わせだ。

:::fact
米国の利用者向けの説明によれば、4回に分けて払う「Pay in 4」、30日後に払う「Pay in 30 days」、一括払いには利息がかからない。遅れたときの手数料は、7ドルか、払えなかった額の25%の、低いほうまでだ。月々の長い分割は、WebBankが貸し出すローンで、年利は0〜35.99%。提携していない店でも後払いにするには、有料の会員になる必要がある。加盟店がいくら払うかは、このページには書かれていない。
:::

:::fact
公式IR（2026年2月）によれば、2025年通期売上は35億ドル（前年比25%増）だが、調整後営業利益は6,500万ドルにとどまり、調整後営業利益率はわずか1.9%。2025年9月にNYSEへ上場している。
:::

:::fact
その後の公式IR（2026年8月18日）によれば、2026年第2四半期（3か月）の売上は10億4,200万ドル（前年同期比27%増）、調整後営業利益は9,100万ドル（同214%増）、IFRSの純利益は900万ドル（前年同期は5,300万ドルの赤字）だった。2026年上半期の調整後営業利益は1億5,900万ドルで、2025年通期の6,500万ドルをすでに上回った。一方、同社は2026年第3四半期の調整後営業利益の見通しを500万〜1,500万ドルとし、第3四半期を「投資の四半期」と位置づけている。

実際の2026年第3四半期（2026年11月17日発表）は、GMVが361億ドル（前年同期比10%増、米国は24%増）、売上が10億900万ドル（同12%増）、調整後営業利益は2,100万ドルで見通しを上回った一方、IFRSでは6,500万ドルの純損失（前年同期から3,000万ドル改善）だった。アクティブ消費者は1億2,200万人（7%増）、加盟店は135万（59%増）、貸倒引当金の繰入はGMV比0.56%（前年同期は0.72%）。2026年通期の調整後営業利益の見通しは2億8,000万〜3億ドルで据え置かれた。
:::

:::fact
2026年12月には、銀行としての重みも増した。Quartz（2026-12-18）によれば、スウェーデン国債庁は、Klarna Bankを、破綻すれば金融システム全体に影響しうる「システム上重要な銀行」に指定した。今回加わったのは3行で、合わせて11行になる。破綻に備えて積む自己資本と適格負債の最低水準はリスク加重で21.04%と定められ、2029年12月31日から適用される。Klarnaは、指定はスウェーデンでの預金が増えたためで、利用者にとって変わることはないと説明している。
:::

:::fact
米国でも、自前の銀行を持とうとしている。公式発表（2026年7月6日）によれば、Klarnaはユタ州の当局と連邦預金保険公社（FDIC）に、「Klarna Bank USA」の設立を申請した。欧州では2017年から免許を持つ銀行だが、米国ではこれまで提携先の銀行を通じてサービスを出してきた。米国の利用者は年3,000万人だという。同じ月の1日には、別の大きな数字も動いた。Banking Diveによれば、スウェーデンの裁判所は、Googleに約20億ドルを支払うよう命じた。2022年に買収した価格比較サイトPriceRunnerが、検索の結果で自社の比較サービスを優遇されたと訴えていた裁判だ。判決は確定しておらず、Googleは不服としている。
:::

:::guess
売上成長率（25%）に対して営業利益率が極めて薄い（1.9%）という構図は、BNPL事業が本質的に与信リスクを抱えた金融事業であり、成長のための与信拡大とデフォルト（貸し倒れ）リスクの管理がせめぎ合っていることを示していると考えられる。AIによるコスト削減の実験は、この薄い利益率を守るための切実な手段だったとみられ、それでも品質を理由に撤回せざるを得なかった事実は、BNPL業界全体が「コスト削減」と「顧客体験の維持」の両立にどれだけ余白がないかを物語っている。上場企業として四半期ごとに利益率を問われる立場になった今、この綱引きはより一層シビアになるだろう。
:::

AIに700人分の仕事を任せられると発表した1年後、CEO自身が「行き過ぎた」と認めて人間を呼び戻す。Klarnaが示したのは失敗の記録ではなく、AI導入がどこで品質の一線を越えるかを示す、業界にとって数少ない実測データだ。
