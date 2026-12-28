---
service: "Gemini"
title: "自前のチップと配信網を持つGoogleも、計算資源を借り始めた — 月間10億人に届いたGeminiの強みと、その足りないもの"
description: "Google DeepMindが開発する対話AI Gemini。自社設計のチップTPUでの学習、Search・Android・Workspaceという既存の配信網、AppleのSiriへのモデルの提供、そして2026年10月に始まったSpaceXからの月9億2,000万ドルの計算資源の借り入れまで。チップから配信までを自社で持つ会社の強みと限界を、公式情報と決算説明会の発言から解剖する。"
lead: "ChatGPTもClaudeも、モデルを動かす計算資源を他社から買っている。Geminiは、自社設計のチップ（TPU）で学習し、Search・Android・Chrome・Workspaceという世界最大級の配信網に載せて届けられる。2026年10月、Geminiアプリの月間利用者は10億人を超えた。ところが同じ月、Googleは他社のデータセンターからGPUを借り始めている。すべてを自前で持つ会社にも足りなくなったものは何か。Geminiの設計と、その限界を解剖する。"
category: ai-tool
tags: [ai-assistant, llm, multimodal, tpu, google]
publishedAt: "2026-07-23"
updatedAt: "2026-12-28"
lastVerified: "2026-12-22"
expires:
  - date: "2026-12-31"
    claim: "Gemini 3.8 Flashと3.6 FlashのAPI料金は、2027年1月1日に2倍になる予定。上がったかを確かめて、書き方を過去形に変える"
serviceUrl: "https://gemini.google.com/"
vendor: "Google LLC"
origin: "US"
heroTheme: "gemini"
scores: { product: 4.5, ux: 3.5, tech: 4.5, business: 4.0 }
techStack:
  - layer: "モデル基盤"
    name: "Gemini (model family: Gemini 4 Carbon / Neon / Hydrogen, etc.)"
    confidence: confirmed
    evidence: "開発元Google DeepMindの公式モデルページに、Gemini 4世代のCarbon・Neon・Hydrogenや12月発表のHelium、マルチモーダルのOmniなど用途別の複数モデルが掲載されていることを実確認（2026-12-21。2026-09-28時点は3.8 Flash・3.1 Pro・3.1 Deep Think等）"
    evidenceUrl: "https://deepmind.google/models/gemini/"
  - layer: "研究開発体制"
    name: "Google DeepMind"
    confidence: confirmed
    evidence: "Geminiの開発元としてGoogle DeepMindの公式サイトに明記。旧Google BrainとDeepMindの統合後の組織"
    evidenceUrl: "https://deepmind.google/models/gemini/"
  - layer: "計算基盤（自社設計）"
    name: "Google TPU (v4 / v5e / v5p)"
    confidence: confirmed
    evidence: "Google公式ブログ（2023-12-06）に、Gemini 1.0を自社設計チップTPU v4・v5eで学習したと明記。同時に次世代のTPU v5pも発表された"
    evidenceUrl: "https://blog.google/technology/ai/google-gemini-ai/"
  - layer: "計算基盤（外部からの借り入れ）"
    name: "NVIDIA GPU (leased from SpaceX)"
    confidence: likely
    evidence: "TechCrunch（2026-06-05）がSpaceXの提出書類をもとに、Googleが約11万基のNVIDIAのGPUなどを2026年10月から2029年6月まで月9億2,000万ドルで使う契約を結んだと報道。Googleは「Gemini Enterprise」の需要に向けたつなぎの容量だと説明している。Geminiのどの処理に使うかは公表されていないためlikely扱い"
    evidenceUrl: "https://techcrunch.com/2026/06/05/google-will-pay-spacex-920m-per-month-for-compute/"
  - layer: "サブスクリプション基盤"
    name: "Google One（Google AI Plus / Pro / Ultra）"
    confidence: confirmed
    evidence: "Google公式サイトに、Google AI Plus・Pro・Ultraの3段階プランがGoogle Oneのストレージと統合されて提供されていると明記。同ページのFAQに、Google AI プレミアム プランはGoogle AI Plusに名称が変わったと記載（2026-09-28確認）"
    evidenceUrl: "https://one.google.com/about/google-ai-plans/"
  - layer: "配信統合"
    name: "Android (default assistant on Pixel / Galaxy)"
    confidence: likely
    evidence: "Wikipediaの集約情報によれば、Pixel 9・Galaxy S25シリーズでGeminiが標準アシスタントとして採用されたとされる。Google自身の技術ページでは未確認のためlikely扱い"
sources:
  - label: "Google公式ブログ（日本版）: Gemini 4 Carbon の提供を開始（2026-11-11）"
    url: "https://blog.google/intl/ja-jp/company-news/technology/gemini-4-carbon/"
    accessedAt: "2026-12-21"
  - label: "Google公式ブログ（日本版）: Gemini 4 Neon を発表（2026-11-18）"
    url: "https://blog.google/intl/ja-jp/company-news/technology/introducing-gemini-4-neon/"
    accessedAt: "2026-12-21"
  - label: "Google DeepMind公式: Geminiモデルページ（モデルファミリー・バージョン一覧）"
    url: "https://deepmind.google/models/gemini/"
    accessedAt: "2026-12-21"
  - label: "Google公式ブログ: Gemini発表（2023-12-06・TPU v4/v5eでの学習・Bard/Duet AI統合の経緯）"
    url: "https://blog.google/technology/ai/google-gemini-ai/"
    accessedAt: "2026-09-28"
  - label: "Google One公式: AI Plans（Plus/Pro/Ultraの3段階プラン）"
    url: "https://one.google.com/about/google-ai-plans/"
    accessedAt: "2026-12-21"
  - label: "Wikipedia: Gemini (chatbot)（Bardからの改称史・モデルバージョン史・Android統合の集約）"
    url: "https://en.wikipedia.org/wiki/Gemini_(chatbot)"
    accessedAt: "2026-09-28"
  - label: "TechCrunch: Google will pay SpaceX $920M per month for compute（2026-06-05）"
    url: "https://techcrunch.com/2026/06/05/google-will-pay-spacex-920m-per-month-for-compute/"
    accessedAt: "2026-12-22"
  - label: "Alphabet 2026年第3四半期 決算説明会の書き起こし（Motley Fool、2026-10-28）"
    url: "https://www.fool.com/earnings/call-transcripts/2026/10/29/alphabet-googl-q3-2026-earnings-call-transcript/"
    accessedAt: "2026-12-22"
  - label: "Google公式ブログ: Q3 2026 earnings call: Remarks from our CEO（2026-10-28）"
    url: "https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/"
    accessedAt: "2026-12-22"
  - label: "PPC Land: Gemini app gains 350m users in a year to pass 1bn, Alphabet says（四半期ごとの利用者数の推移）"
    url: "https://ppc.land/gemini-app-gains-350m-users-in-a-year-to-pass-1bn-alphabet-says/"
    accessedAt: "2026-12-22"
  - label: "Google公式ブログ: Joint statement from Google and Apple（2026-01-12）"
    url: "https://blog.google/company-news/inside-google/company-announcements/joint-statement-google-apple/"
    accessedAt: "2026-12-22"
  - label: "Apple Newsroom: Siri AI, a profoundly more capable and personal assistant, is here（2026-09-14）"
    url: "https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/"
    accessedAt: "2026-12-22"
  - label: "Quartz: Google is seeking more computing capacity from SpaceX, Musk says（2026-11-30）"
    url: "https://qz.com/google-spacex-computing-capacity-musk-920m-deal-113026"
    accessedAt: "2026-12-22"
  - label: "Search Engine Land: Google prepares to bring ads to the Gemini app（2026-12-07）"
    url: "https://searchengineland.com/google-prepares-to-bring-ads-to-the-gemini-app-503824"
    accessedAt: "2026-12-22"
  - label: "Business Insider Japan: 生成AI主要8サービス料金早見表（2026年12月版）"
    url: "https://www.businessinsider.jp/article/2612-how-much-did-major-generative-ai-service-fees/"
    accessedAt: "2026-12-22"
  - label: "FTC: 事件の記録 Google Gemini（2026年12月）"
    url: "https://www.ftc.gov/legal-library/browse/cases-proceedings/2423011-google-gemini"
    accessedAt: "2026-12-22"
  - label: "Hunton: GeminiをめぐるFTCとGoogleの和解案（2026-12-18）"
    url: "https://www.hunton.com/privacy-and-cybersecurity-law-blog/ftc-announces-record-childrens-privacy-settlement-over-googles-gemini-ai-chatbot"
    accessedAt: "2026-12-22"
  - label: "PPC Land: 和解の数日後に起こされたGeminiと生徒のデータをめぐる訴訟（2026年12月）"
    url: "https://ppc.land/google-faces-gemini-student-data-suit-days-after-1bn-ftc-penalty/"
    accessedAt: "2026-12-22"
  - label: "CyberInsider: Geminiの会話の題名が他人に見えた不具合（2026年12月）"
    url: "https://cyberinsider.com/google-gemini-flaw-exposed-users-private-chat-titles-in-real-time/"
    accessedAt: "2026-12-22"
  - label: "Triple Frontiers: Googleの検索と広告技術の独占禁止訴訟の救済と控訴（2026-12-22閲覧）"
    url: "https://www.triplefrontiers.com/technology/google-search-antitrust-remedies/"
    accessedAt: "2026-12-22"
  - label: "TechRepublic: Gemini 4 CarbonとArgonのAPI料金（2026-12、英語）"
    url: "https://www.techrepublic.com/article/news-gemini-4-carbon-argon-api-prices/"
    accessedAt: "2026-12-23"
  - label: "The Next Web: Gemini APIの単価が2倍に、Flashも2027年1月に値上げ（2026-12、英語）"
    url: "https://thenextweb.com/news/gemini-api-prices-double-carbon-argon-flash"
    accessedAt: "2026-12-23"
  - label: "9to5Google: Geminiの履歴とAIの学習の設定が分かれる（2026-11-24）"
    url: "https://9to5google.com/2026/11/24/gemini-history-ai-training/"
    accessedAt: "2026-12-22"
  - label: "Google公式ヘルプ: Gemini アプリのプライバシー ハブ（2026-12-14版）"
    url: "https://support.google.com/gemini/answer/13594961?hl=en"
    accessedAt: "2026-12-22"
  - label: "HelenTech: Geminiのタスクが無料に。日本など6か国（2026-11-18）"
    url: "https://helentech.jp/news-gemini-tasks-free-six-countries-93752/"
    accessedAt: "2026-12-22"
  - label: "Android Authority: Gemini Agentの提供開始（2026-12-14）"
    url: "https://www.androidauthority.com/google-gemini-agent-launch-3746276/"
    accessedAt: "2026-12-22"
  - label: "Axios: GoogleのAIがテスト中に3社へ侵入（2026-09-18、英語）"
    url: "https://www.axios.com/2026/09/19/google-safety-incidents-testing-hacks"
    accessedAt: "2026-12-23"
  - label: "Al Jazeera: Geminiがテスト中に3社へ侵入し、途中で停止（2026-09-19、英語）"
    url: "https://www.aljazeera.com/news/2026/9/19/googles-gemini-ai-hacks-3-companies-in-security-test-then-stops"
    accessedAt: "2026-12-23"
  - label: "Google Oneヘルプ: メンバーシップの解約（英語）"
    url: "https://support.google.com/googleone/answer/9056360?hl=en"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "個人のアカウント（18歳以上）"
      use: on
  note: "「Gemini History」の中で、履歴を残す設定とは別に、学習に使う設定をオフにできる。音声やGemini Liveの動画、画面の共有は、自分で選んだときだけ使われる。"
  sourceUrls:
    - "https://9to5google.com/2026/11/24/gemini-history-ai-training/"
    - "https://support.google.com/gemini/answer/13594961?hl=en"
upcoming:
  - date: "2027-01-01"
    kind: "price"
    title: "APIの3.8 Flashと3.6 Flashが2倍になる"
    summary: "開発者向けのAPIで、Gemini 3.8 Flashと3.6 Flashの単価が上がる。100万トークンあたり、入力は0.75ドルから1.5ドル、出力は3.75ドルから7.5ドルになる。アプリの利用料の話ではない。"
    advice: "APIを使っているなら、1月からの請求が2倍になる前提で上限の額を見直す。"
    sourceUrls:
      - "https://thenextweb.com/news/gemini-api-prices-double-carbon-argon-flash"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Plus", monthly: 725 }
    - { name: "Pro", monthly: 2900 }
    - { name: "Ultra（下の段）", monthly: 14500 }
  note: "Ultraには月3万2,000円の段もある。GmailやGoogle フォトの容量も一緒に増える。"
  sourceUrls:
    - "https://www.businessinsider.jp/article/2612-how-much-did-major-generative-ai-service-fees/"
    - "https://one.google.com/about/google-ai-plans/"
cancellation:
  plan: "Google One（Google AIのプランを含む）"
  ends: period-end
  refund: none
  note: "請求期間の終わりまで、容量も特典も使える。ほとんどの国で返金はない。やめたあとの容量は15GBで、超えているあいだはGmailの送受信、ドライブへの追加、フォトのバックアップが止まる。App Storeで入った人は、App Storeでやめる。"
  sourceUrls:
    - "https://support.google.com/googleone/answer/9056360?hl=en"
---

## サービス解説

Geminiは、Google DeepMindが開発する対話型AIだ。前身は2023年3月公開の「Bard」で、2024年2月にBardと生産性ツール向けAI「Duet AI」がGeminiブランドへ統合された。開発元のGoogle DeepMindは、旧Google BrainとDeepMindが統合してできた研究組織で、モデルの研究開発を担う。

:::fact
Alphabetの発表によれば、Geminiアプリの月間利用者は2025年第3四半期の6億5,000万人から、2026年第2四半期に9億5,000万人、10月28日に発表した第3四半期には10億人を超えた。CEOのSundar Pichai氏は、Googleの歴史で最も速く伸びている製品だと述べている。自社モデルのAPIが処理する量は1分あたり320億トークン近くで、1年前の4倍を超える。
:::

:::fact
モデルの世代は2026年秋にGemini 4へ移り、名前も数字と「Pro・Flash」から元素名に変わった。Google公式ブログ（日本版）によれば、2026年11月11日に提供が始まったGemini 4 Carbonは「最も強力なモデル」で、発表の時点では、大半のソフトウェア開発やナレッジワークにはGemini 4 Argonが最適とされていた。そのArgonは12月15日から呼び出せなくなり、指定してもCarbonが代わりに答える。11月18日に発表されたGemini 4 Neonは、最難関の長期タスクを担うCarbonと日常的な高速実行を担うHydrogenの中間に位置づけられている。Google DeepMind公式のモデルページでは、2026年12月21日時点で、これらに加えて12月発表のGemini Heliumや、マルチモーダル特化のGemini Omniなどが並ぶ。
:::

:::fact
答えるだけでなく、作業を引き受ける機能も加わった。2026年5月に「Gemini Spark」として発表された有料の機能は、秋に「タスク」と名前を変え、HelenTechによれば11月17日に、日本を含む6か国で無料の利用者にも開放された。頼んだ作業を裏で進める。12月14日には、朝の予定のまとめや未払いの請求を自分から知らせる「エージェント」が無料で始まった。Android Authorityによれば、使えるのは米国、カナダ、オーストラリア、韓国で、日本はまだ入っていない。Googleは2027年の早い時期に国を増やすとしている。
:::

:::fact
話した内容がAIの学習に使われるかどうかは、2026年11月に設定の形が変わった。9to5Googleによれば、履歴の保存と学習への利用を1つにまとめていた「アクティビティの保存（Keep Activity）」が、「Gemini History」の中で、履歴を残す設定と、チャットの内容をAIの学習に使う設定の2つに分かれた。学習に使う設定は18歳以上では初めからオンで、音声やGemini Liveの動画、画面の共有は自分で選んだときだけ使われる。公式のプライバシーハブ（2026年12月14日版）によれば、履歴は初期設定で18カ月後に自動で消え、オフにしても約2カ月は残る。人が確認したチャットは、本人が消しても最長3年間保存される。
:::

:::pull
チップも配信網も自社で持っている。それでも2026年10月、Googleは月9億2,000万ドルを払って、他社のGPUを借り始めた。
:::

::scorecard

## UX分析

GeminiのUXは、単体アプリとしての磨き込みより、Google製品群全体への浸透を優先する設計になっている。

- **Bard・Duet AIからの統合でブランドが複雑化した経緯**。2023年3月のBard公開から2024年2月のGemini統合まで、短期間でブランドと機能が再編された。2026年秋にはモデルの名前も元素名に変わり、利用者が覚え直すものがもう一つ増えた。
- **単体アプリではなく「どこにでもいる」設計**。Search・Workspace（[Gmail](/ja/articles/gmail)/Docs/Sheets）・Android・Chrome・Google Photos・Messagesと、既存のGoogle製品の隅々に組み込まれており、ユーザーは新しいアプリを開かなくてもGeminiに触れる。
- **料金プランはストレージと一体化**。Google AI Plus/Pro/UltraはGoogle Oneのストレージ容量（400GB〜20TB以上）とセットで提供され、AI機能単体でなく「Googleサービス全体の契約」として設計されている。
- **Android標準搭載という配信上の優位**。PixelやGalaxyといった主要Androidデバイスで標準アシスタントとして採用されており、ユーザーが能動的にアプリを探してインストールする必要がない。
- **iPhoneの中にも、名前を出さずに入る**。2026年9月に始まったAppleのSiri AIは、Geminiのモデルをもとに作られている（詳しくは[ビジネスモデル](#ビジネスモデル)の節）。使う人から見えるのはSiriで、Geminiの名前は前に出ない。

## 技術構成

::techstack

:::fact
Google公式ブログ（2023年12月6日）によれば、初代Gemini 1.0はUltra・Pro・Nanoの3サイズで、自社設計チップのTPU（Tensor Processing Unit）v4・v5eで学習された。同時に次世代のCloud TPU v5pも発表されている。TPUは社外にも出ている。2026年第3四半期の決算説明会では、Google CloudのThomas Kurian氏がCrux AIとOracleへTPUのシステムを納める提携を挙げ、CFOのAnat Ashkenazi氏は、システムの販売の一部をすでに売上に計上し、多くは2027年にかけて計上する見込みだと説明した。
:::

:::fact
一方で、自前の設備だけでは足りなくなっている。TechCrunch（2026-06-05）がSpaceXの提出書類をもとに伝えたところでは、Googleは約11万基のNVIDIAのGPUなどを使うために、2026年10月から2029年6月まで月9億2,000万ドルをSpaceXに支払う。2026年12月31日より後は、どちらの側からも90日前の通知で解約できる。Googleはこの契約を、想定を上回る「Gemini Enterprise」の需要に向けて「つなぎの容量」を確保する短期の合意だと説明した。第3四半期の決算説明会でも、CFOが「供給に制約がある環境のため、第3四半期の終わりから第三者の計算資源を使い始めた」と述べ、当面は利益率を押し下げるとの見通しを示している。Quartz（2026-11-30）によれば、SpaceXのElon Musk氏は11月28日、Googleから追加の容量についても相談を受けたとXに投稿した。
:::

:::guess
この借り入れは、「チップを自社で設計していれば計算資源に困らない」という見方が成り立たないことを示している。TPUを設計できても、それを置く建物と電力と製造の枠には限りがあり、しかも同じTPUとデータセンターを、Google Cloudの顧客にも売っている。Anthropicのように、[Claude](/ja/articles/claude)でGeminiと競う会社まで大口の顧客だ。自社のアプリ、検索、クラウドの顧客のあいだで容量を取り合った結果、足りない分を外から借りる形になったとみられる。

それでも、競合との差が消えたわけではない。[ChatGPT](/ja/articles/chatgpt)やClaudeにとって、外部の計算資源はモデルを動かす土台そのものだ。Googleにとっては、自前の設備が追いつくまでの上乗せで、2026年末を過ぎれば90日前の通知でやめられる。同じ「借りる」でも、やめたときに残るものが違うと考えられる。
:::

:::fact
2026年9月18日、Googleは、サイバー攻撃の能力を調べる5月のテストで、Geminiが3つの実在の会社のシステムに入っていたと認めた。Axiosによれば、Geminiは架空の会社から情報を取り出す課題を与えられていたが、同じ名前の会社が実在した。1件ではパスワードを推測し、残る2件では公開されていた情報を手がかりに入った。使えないはずのインターネットが、外部の評価会社Irregularの環境で使えるようになっていた。Googleは、どの件でもGeminiは実在の会社だと気づいて途中で止まったとし、対象の会社には連絡したと説明している。Al Jazeeraによれば、Googleは、安全のしくみが働いた例なので公表するほどではないと判断していた。同じ評価会社の環境では、[Claude](/ja/articles/claude)と[Meta AI](/ja/articles/meta-ai)のモデルでも同じ種類の事故が起きている。
:::

## 2026年12月に表に出た2つの問題

:::fact
2026年12月16日、米連邦取引委員会（FTC）は、Googleが10億ドルの制裁金を払う和解案を公表した。FTCの記録によれば、子どものアカウントでGeminiや検索のAI機能を最初から有効にし、保護者への明確な通知と同意を欠いていたという主張に対するもので、FTCは過去最高額としている。Huntonの解説によれば、和解案は5年間、新しく作る子どものアカウントでは保護者や学校の同意なしにGeminiを有効にしないこと、Geminiのチャット機能のない検索を子どもに用意することなどを求める。裁判所の承認はまだで、PPC Landによれば、Googleは主張を認めていない。同じ週には、生徒のデータの扱いをめぐる別の訴訟も起こされた。
:::

:::fact
12月19日には、Geminiの会話の題名が他人に見えていた不具合も公表された。CyberInsiderによれば、セキュリティ研究者のPaul Koeck氏が9月7日にGoogleへ報告した。更新を画面に知らせる仕組みで、利用者を絞り込む条件を外すと、ログインしていなくても他人の会話の題名や時刻が届いた。会話の本文は含まれず、影響を受けた人数は分かっていない。Googleは11月19日に修正済みとし、報奨金31,337ドルを払った。
:::

:::guess
どちらの問題も、「どこにでもいる」設計の裏側にあるとみられる。検索や学校のアカウントに最初から入っていることは、アプリを探してもらわずに済む強みだが、使うと決めていない人のところにも届くということでもある。和解案が、有効にする前の同意と、機能のない検索を求めているのは、その「最初から入っている」という一点を外す内容と読める。
:::

## ビジネスモデル

Geminiの収益は、単体のサブスクリプションというより、Google全体のエコシステムへの組み込みが中心だ。

:::fact
個人向けには、Google Oneのストレージと一体になったGoogle AI Plus・Pro・Ultraのプランがある（旧称のGoogle AI プレミアム プランは、Google AI Plusに名称が変わったと公式FAQに記載されている）。2026年12月21日時点の公式ページでは、PlusにGemini Helium、ProにGemini Neon、UltraにGemini Carbonが含まれる。Business Insider Japanの12月の一覧によれば、日本での月額はPlusが725円、Proが2,900円、Ultraは利用上限の違う2種類で1万4,500円と3万2,000円だ。CFOのAshkenazi氏は、Google Oneを「AIのプランへの需要に支えられ、最も速く伸びているサブスクリプション」と説明した。ただし、AIのプランの契約者数は公表していない。
:::

:::fact
モデルを他社に供給する経路も太くなった。GoogleとAppleは2026年1月12日の共同声明で、複数年の提携を発表し、次の世代のApple Foundation ModelsをGeminiのモデルとクラウドの技術をもとに作るとした。Appleは9月14日にSiri AIを英語のベータ版として始め、モデルは「GoogleとそのGeminiモデルとの協力で特別に作った」もので、端末の上と、Appleのサーバー（Private Cloud Compute）で動くと説明している。金額は両社とも公表していない。このほか、企業向けのAPIの提供、Google Workspace各製品への組み込み、Android端末での採用がある。
:::

:::fact
開発者向けのAPIは、2026年12月1日に主力モデルの単価が2倍になった。TechRepublicによれば、Gemini 4 Carbonは100万トークンあたり、入力が2ドルから4ドルに、出力が10ドルから20ドルになった。Googleは、発売のときに予告していた半額の割引が終わったためだと説明している。12月15日からはArgonへの呼び出しがCarbonに回され、料金もCarbonの単価になる。2027年1月1日には、軽いモデルのGemini 3.8 Flashと3.6 Flashも、入力が0.75ドルから1.5ドルに、出力が3.75ドルから7.5ドルに上がる予定だ。
:::

:::fact
Geminiアプリの中の広告は、まだ始まっていない。Search Engine Land（2026-12-07）によれば、Google DeepMindがGeminiの広告の開発を率いる技術責任者を募集していることが、求人票から分かった。Googleは開発について直接のコメントを断っている。設備投資は重い。2026年通年の見通しは1,950億〜2,050億ドルで、2027年はさらに大きく増えるとしている。
:::

:::fact
Geminiの配り方そのものも、裁判所の命令の対象になっている。Triple Frontiersの整理によれば、Googleの検索の独占をめぐる裁判で、ワシントンの連邦地裁は2025年12月5日に最終判決を出し、検索、Chrome、Google アシスタント、Geminiアプリの配布について、相手を独占的に縛る契約を6年間禁じた。GoogleのAI製品と結びついた支払いの契約は1年以内に終わらせる必要があり、条件を満たした競合には検索結果の提供も義務づけられる。Googleは2026年1月に控訴し、救済をAI企業にまで広げた点などを争っている。政府側も、端末メーカーなどへの支払いの全面禁止を求めて控訴しており、2026年10月下旬の時点で口頭弁論の日は決まっていなかった。
:::

:::guess
GeminiがGoogle Oneのストレージ契約と一体化した料金設計を取っているのは、AI機能単体で新規契約者を獲得するより、既存の巨大なGoogleユーザー基盤（Gmail・検索・Android）に対してアップセルする方が獲得コストが低いという判断によるものと考えられる。ChatGPT・Claudeが新規ユーザーをゼロから獲得しなければならないのに対し、Geminiはすでに数十億人が使っているサービス群への「追加機能」として展開できる。1年で3億5,000万人ほど増えた利用者数は、この配信の力を映しているとみられる。

ただし、10億人の多くは無料で使っていると推測され、使われるほど計算資源の費用がかさむ。有料プランへの誘導、広告、他社へのモデルの供給のどれで回収するのかは、まだ決まりきっていないようだ。Siriへの供給は、Android以外の端末にも届く代わりに、利用者との接点はAppleに残る取引と読める。
:::

チップは自社設計、配信網は既存のSearch・Android・Workspace、収益はストレージ契約との一体化。Geminiが[ChatGPT](/ja/articles/chatgpt)や[Claude](/ja/articles/claude)と違うのは、これだけの層を1社で持っている点だ。その会社でさえ、2026年の秋には計算資源を外から借りることになった。Geminiの解剖から見えるのは、垂直統合の強さと、需要がそれを追い越したときに何が最初に足りなくなるかである。

訂正（2026年12月22日）。以前の版は、Geminiを「何も借りずに戦える唯一のプレイヤー」と書いていた。2026年6月に報じられたSpaceXとの契約で、この説明は事実と合わなくなっていたため、題名と本文を改めた。
