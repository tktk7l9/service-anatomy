---
service: "The Browser Company (Arc / Dia)"
title: "愛されたブラウザの殺し方 — 使用率5.5%の凍結から1年半、Arcは2026年12月22日に動かなくなった"
description: "熱狂的ファンを持つブラウザArcを自ら凍結し、AIブラウザDiaへ全振りしたThe Browser Company。CEOが公開書簡で明かした「新しさの税金」と定量データ、6.1億ドルでのAtlassian買収、そして保守を続けるという約束から1年半後の2026年12月22日の提供終了までを、創業者本人の書簡と公式発表、報道から解剖する。"
lead: "看板機能のSpacesを日常的に使うユーザーは5.52%、Live Foldersは4.17%、Calendar Previewは0.4%——愛されたブラウザArcの実際の使用率を、CEO自身が公開書簡で晒した。愛と定着は別物だという決算書を公開し、プロダクトを自ら凍結してAIブラウザに賭け直した会社は、1年半後の2026年12月22日、そのArcを止めた。この意思決定を解剖する。"
category: consumer-app
tags: [browser, ai, chromium, swift, acquisition]
publishedAt: "2026-07-21"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
serviceUrl: "https://thebrowser.company/"
vendor: "The Browser Company of New York"
origin: "US"
heroTheme: "browser-company"
scores: { product: 3.5, ux: 4.0, tech: 4.0, business: 3.5 }
techStack:
  - layer: "ブラウザエンジン"
    name: "Chromium"
    confidence: confirmed
    evidence: "CEOの公開書簡（2025-05-26）に、Arcの保守をChromiumの定期更新とセキュリティ修正として続けると明記（Arcは2026年12月22日に終了）。ArcもDiaもChromiumベース"
    evidenceUrl: "https://browsercompany.substack.com/p/letter-to-arc-members-2025"
  - layer: "内製ブラウザ開発基盤"
    name: "ADK (Arc Development Kit)"
    confidence: confirmed
    evidence: "同書簡に、ArcをOSS化しない理由として内製基盤ADKが競争優位の核でありDiaの土台でもあると明記"
    evidenceUrl: "https://browsercompany.substack.com/p/letter-to-arc-members-2025"
  - layer: "クライアント言語"
    name: "Swift"
    confidence: confirmed
    evidence: "公式GitHub（thebrowsercompany/swift-winrt）にWindowsアプリをSwiftで開発するためのWinRT相互運用ライブラリを公開（スター854・2026-09-28実確認）。macOSに加えWindows版もSwiftで書く体制"
    evidenceUrl: "https://github.com/thebrowsercompany/swift-winrt"
  - layer: "公式サイト配信"
    name: "Vercel + Cloudflare"
    confidence: confirmed
    evidence: "当サイトのHTTPヘッダー実観測（2026-09-28再観測）。thebrowser.companyはserver: cloudflareとx-vercel-id: hnd1::…が併存し、www.thebrowser.companyへ307でリダイレクト。www側はserver: Vercel・x-vercel-cacheを返し、Vercelから直接配信される"
    evidenceUrl: "https://thebrowser.company/"
sources:
  - label: "The Browser Company公式書簡: Letter to Arc members 2025（CEO Josh Miller・使用率データと凍結判断・2025-05-26）"
    url: "https://browsercompany.substack.com/p/letter-to-arc-members-2025"
    accessedAt: "2026-09-28"
  - label: "Atlassian公式ブログ: The Browser Company買収発表（2025-09-04）"
    url: "https://www.atlassian.com/blog/announcements/atlassian-acquires-the-browser-company"
    accessedAt: "2026-09-28"
  - label: "CNBC: Atlassianが6.1億ドル現金でThe Browser Company買収に合意（2025-09-04）"
    url: "https://www.cnbc.com/2025/09/04/atlassian-the-browser-company-deal.html"
    accessedAt: "2026-09-28"
  - label: "Atlassianプレスリリース: Atlassian Completes Acquisition of The Browser Company of New York（2025-10-21・Business Wire配信の転載）"
    url: "https://finance.yahoo.com/news/atlassian-completes-acquisition-browser-company-120500937.html"
    accessedAt: "2026-09-28"
  - label: "9to5Mac: Arcが1.0に到達し待機リストを撤廃（2023-07-25）"
    url: "https://9to5mac.com/2023/07/25/arc-browser-no-waitlist/"
    accessedAt: "2026-09-28"
  - label: "The Browser Company公式GitHub: swift-winrt（Windows向けSwift開発基盤）"
    url: "https://github.com/thebrowsercompany/swift-winrt"
    accessedAt: "2026-09-28"
  - label: "Dia公式: リリースノート（Windows版v1.0・最新版）"
    url: "https://www.diabrowser.com/changelog"
    accessedAt: "2026-12-21"
  - label: "The Next Web: Arc browser shuts down today as its maker cites security in the age of AI（2026-12-22）"
    url: "https://thenextweb.com/news/arc-browser-shut-down-browser-company-dia-data-deleted"
    accessedAt: "2026-12-22"
  - label: "CyberInsider: Arc browser to stop working on December 22 as team shifts to Dia（終了までの日程と移行の手順）"
    url: "https://cyberinsider.com/arc-browser-to-stop-working-on-december-22-as-team-shifts-to-dia/"
    accessedAt: "2026-12-22"
  - label: "Every: Vibe Check: Dia Makes a Better Browser Than an AI Assistant（2026-12-15・Diaの新機能と料金）"
    url: "https://every.to/vibe-check/vibe-check-dia-update"
    accessedAt: "2026-12-22"
---

## サービス解説

The Browser Company of New Yorkは、ブラウザを作るスタートアップだ。2023年7月に待機リストを撤廃して一般公開したArcは、サイドバー中心のタブ管理やSpaces（作業空間の切り替え）といった大胆な再設計で熱狂的な支持者を獲得した。だが2025年5月、同社はArcの新機能開発を止め、AIブラウザDiaへ軸足を移すことを発表。同年9月にはAtlassianによる買収が発表され、10月21日に完了した。そして2026年12月22日、ArcはmacOSとWindowsで動かなくなった。

:::fact
CEOのJosh Miller氏は公開書簡（2025年5月26日）で、Arcの機能別使用率を自ら開示した。複数のSpacesを日常的に使うデイリーアクティブユーザーは5.52%、Live Foldersは4.17%、Calendar Preview on Hoverは0.4%。同氏はこれを「新しさの税金（novelty tax）」と呼び、「ほとんどの人にとってArcは違いすぎた。学ぶことが多すぎ、見返りが少なすぎた」と総括した。一方、開発中のDiaでは「タブとのチャット」を40%、パーソナライズ機能を37%のDAUが使っているとされる。2025年9月4日、Atlassianは同社の買収を発表し、CNBCによれば買収額は約6.1億ドルの現金だった。Atlassianのプレスリリースによれば、買収は2025年10月21日に完了している。
:::

:::fact
Arcの終わり方は、2025年の書簡が約束した保守の継続とは違う形になった。The Browser Companyは2026年10月22日に提供の終了を発表し、同じ日に新規登録を閉じた。CyberInsiderによれば、11月23日にはiOSとAndroidのArc SearchからAI機能とログイン、同期がなくなった。12月22日にはMac版とWindows版が使えなくなり、すべてのアカウントが止められた。アカウントに結びついた個人のデータは30日以内に消される。The Next Web（2026年12月22日）によれば、同社は理由を「ブラウザを安全に保つには絶え間ない専任の作業が要り、AIの時代にそれは増える一方だ」と説明し、安全のための人員をDiaに集めるとしている。Miller氏によれば、最盛期のArcの週間利用者は100万人を超えていた。
:::

:::pull
「愛されている」と「使われている」は別の指標だった。CEOが自社製品の使用率を晒したこの書簡は、プロダクト供養の書式として異例なほど誠実だ。
:::

訂正（2026年9月28日）。初版ではArcの一般公開を「2022年」と書いていたが、誤りだった。9to5Macの報道によれば、Arcはそれまで待機リスト制で提供されており、バージョン1.0に達して待機リストを撤廃し、誰でも使えるようになったのは2023年7月25日である。

::scorecard

## UX分析

Arcの UXは業界で最も賞賛され、同時に最も定着しなかった部類に入る。その落差自体が教材だ。

- **再設計の美しさと学習コストが正比例した**。縦型サイドバー・Spaces・URLバーの隠蔽——既存ブラウザの常識を外す設計は熱心なファンを生んだが、書簡の数字が示す通り、大多数は新しい概念を学ぶ手前で止まった。
- **ファンの声は定着率の代理指標にならない**。SNSでの称賛やコミュニティの熱量と、5.52%という実使用率が共存していた。声の大きさで製品判断を誤る危険の、定量的な実例になっている。
- **Diaは「学ばなくていい」側に振った**。見た目は普通のブラウザに近づけ、AIチャットという既にChatGPTで学習済みの操作系を中心に置く。新概念を教えるのではなく、既に普及した習慣に乗る設計転換だ。
- **凍結の約束には期限がなかった**。2025年の書簡は、新機能なしでもChromiumの更新とセキュリティ修正を続けると書き、移行を強制しなかった。だが約1年半後、移行は強制になった。Diaへはパスワード、履歴、タブ、拡張機能を移せるものの、Arcで自作したBoostsやEaselsは移せない。約束に「いつまで」を書かなかったことが、残ったファンの反発を大きくしたとみられる。

## 技術構成

::techstack

:::fact
ArcとDiaはいずれもChromiumベースで、2025年の公開書簡はArcの保守をChromium定期更新とセキュリティパッチとして続けると書いていた（2026年12月22日に提供を終了）。ArcをOSS化しない理由も同書簡で説明されており、内製のブラウザ開発基盤ADK（Arc Development Kit)が競争優位の核でありDiaの土台でもあるためとされる。クライアントはSwiftで開発されており、Windows版のために自社でSwift/WinRT相互運用ライブラリを開発しOSS公開している（公式GitHubで実確認）。
:::

:::guess
ブラウザという製品カテゴリでは、エンジン自体（Chromium）の自作は現実的でなく、差別化はその上の層に集中する。ADKという「Chromiumの上の内製層」に競争優位を置く構図は、SupabaseがPostgresの上に、VercelがAWSの上に価値を積んだのと同型の判断とみられる。WindowsクライアントのためにSwiftの相互運用基盤まで自作した投資は、UI品質への執着の表れであると同時に、少人数でmac/Windows両対応を保つための単一言語戦略と推測される。
:::

## ビジネスモデル

The Browser Companyは買収までの間、収益化を本格的に始めていなかった。VC資金で製品開発を続け、出口はAtlassianへの売却となった。

:::fact
Atlassianは公式ブログ（2025年9月4日）で買収を発表し、CEOのMike Cannon-Brookes氏は「今日のブラウザは仕事のために作られていない。閲覧のために作られている」と述べた。Diaを「ナレッジワーカーのブラウザ」として、SaaSアプリへの最適化・仕事の文脈を記憶するAI・企業向けセキュリティの3点で発展させる計画が示されている。CNBCによれば買収額は約6.1億ドルで、Atlassianの手元資金から現金で支払われる。買収は2025年10月21日に完了した。
:::

:::fact
Diaの公式リリースノートによれば、Windows版のDiaは2026年10月6日にv1.0として公開された（「Welcome to your new home on Windows」）。その後もMac版とWindows版はほぼ毎週更新されており、2026年12月21日の確認時点で最新はMac版v1.62.0（12月15日）、Windows版v1.11.0（12月17日）。Swiftで書いたWindowsアプリの基盤（swift-winrt）を公開していた体制が、買収後に製品として形になった。
:::

:::fact
Diaは、買収から1年余りで料金の形も見せた。Every（2026年12月15日）によれば、ブラウザとしては無料で、AIの機能は月10ドル、たくさん使う人向けは月100ドル。上限に達するとAIの機能は次の請求期間まで止まり、20ドル単位で追加のクレジットを買える。12月の更新では、ページの横にAIのチャット、メモ、定期的に動くタスク、ページを代わりに操作する「Autopilot」（早期プレビュー）を並べて置けるようになった。Miller氏は同誌に「Codexが好きなら、これはあなた向けではない」「ChatGPTをいまもGoogle検索の代わりに使っている人のためのものだ」と話している。
:::

:::guess
6.1億ドルという価格は、消費者向けブラウザとしての事業価値というより、「ブラウザを作りきれるチーム」への人材・技術獲得の色が濃いとみられる。単独でのマネタイズ（サブスクリプションや検索契約）はChromeが無料で君臨する市場では困難であり、企業向けSaaSの入口としてブラウザを再定義できるAtlassian傘下は、Diaにとって数少ない生存経路だったと推測される。買収の成否は、Arcで証明した「作る力」と、Arcで露呈した「広める難しさ」のどちらがAtlassianの流通網で増幅されるかに懸かっている。
:::

自社製品の使用率を晒し、愛されたプロダクトを凍結し、賭け直した先ごと大企業に売り、最後に約束していた保守も止める——一般公開から3年半のArcの歩みは、プロダクト判断の教科書として異常に密度が高い。「新しさの税金」という言葉は、UXの野心を持つすべての作り手への警句であり、同時に、その税金を払ってでも試した者だけがDiaにたどり着けたという反語でもある。Arcが残した形は、ほかのブラウザに受け継がれている。Firefoxは終了の発表の日に、サイドバーや分割表示に影響を受けたと書いた。
