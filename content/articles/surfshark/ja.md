---
service: "Surfshark"
title: "「無制限のデバイス」と27か月分の前払い — オランダのSurfshark B.V.が売るVPNとセキュリティの束を、スクリプトが描く更新価格の表、15分以内に消すという接続情報、Deloitteの保証報告書、新規売上の40%から始まるアフィリエイトから解剖する"
description: "Surfsharkは、オランダ・アムステルダムのSurfshark B.V.（もともと2018年にリトアニアで設立）が提供するVPNに、詐欺対策、アンチウイルス、データ漏洩アラート、個人情報の削除などを束ねたサブスクリプションだ。料金ページはStarter・One・One+の3つの束を並べ、2026年12月15日には「期間限定セール」として、24か月プランに3か月を足した27か月分を月318円から（税抜、付加価値税は別）売っていた（11月2日の「ブラックフライデー」のセールでは月298円から、10月13日の観測では月388円から）。更新は「正規料金」で、その額は料金ページには表示されず、閲覧者の位置情報に応じてスクリプトが描く別ページの表に置かれる。100か国4,500台以上のサーバーと東京の80台、独自プロトコルDausosとポスト量子化したWireGuard、セッション終了後15分以内に消すという接続情報、Deloitteの2度の保証報告書とCure53・SecuRingの監査、言語版で食い違う専用IPの拠点と透明性レポート、新規売上の40%から始まるアフィリエイトまでを、公式サイト、利用規約、プライバシーポリシー、公式ブログ、ヘルプセンターと当サイトの実観測から解剖する。"
lead: "Surfsharkの料金ページで、Starterの24か月プランの欄には「+3 延長月」の札と、取り消し線を引いた78,246円の横に8,586円が並ぶ（2026年12月15日の観測）。27か月分を前払いして月318円という計算だ。では28か月目からはいくらになるのか。料金ページのよくある質問は、2年後の料金はプランによって異なるとして「更新料」という語にリンクを張るだけで、リンク先のページの表は、閲覧者の位置情報に応じてスクリプトが描き出す。VPNを核に詐欺対策やアンチウイルス、個人情報の削除までを1つの契約に束ね、ノーログの方針についてDeloitteの保証報告書を2度受けたとするSurfsharkが、どう作られ、どう稼いでいるのかを、公開情報だけで解剖する。"
category: consumer-app
tags: [vpn, privacy, security, subscription]
publishedAt: "2026-10-13"
updatedAt: "2026-12-22"
lastVerified: "2026-10-13"
expires:
  - date: "2026-12-31"
    claim: "専用IPの拠点数の表記の差（日本語版15か所、英語版16か所、よくある質問と料金ページは20か所）と、「現在」の対応状況（Dausos、WireGuardのポスト量子保護のOS、Windows版のIKEv2）。2026-11-02の観測"
  - date: "2027-01-31"
    claim: "料金ページの「期間限定セール」の表示と、観測した価格（24か月プランはStarterとOneが月318円、One+が月598円、「+3 延長月」付き）。料金ページの本文に終了日の記載はなく、2026-12-15の観測"
  - date: "2027-01-31"
    claim: "料金ページの埋め込みデータで観測した12か月プラン（15か月分で、Starter 6,720円、One 7,470円、One+ 14,970円）、1か月プラン（2,898円、3,098円、3,498円）、更新額（recurringTotalPrice。Starter 12,783円、One 16,019円、One+ 22,491円）と、それに基づく表の合計・月額・年3,236円の差・約3.3倍。2026-12-15の観測"
serviceUrl: "https://surfshark.com/"
# Affiliate link placeholder: Surfshark runs an in-house affiliate program on the TUNE (HasOffers) platform
# (https://surfshark.com/affiliate, checked 2026-10-13; apply via the "Partner Sign Up" form at
# https://surfshark.com/affiliate-signup; the terms name surfshark.hasoffers.com). Commissions start at a 40%
# revenue share of new sales (custom payouts/CPA possible), 30-day last-click cookie, $100 minimum payout;
# also listed on Impact Radius, Avant, CJ, Appsflyer and Awin. Refunds and chargebacks cancel the commission.
# Restrictions (https://surfshark.com/affiliate-terms-and-conditions, Annex 2 "Promotional rules"): no bidding
# on banned brand keywords, Google Ads / Apple Search Ads / social / retargeting only with prior written
# permission, pop-up/under ads (rule 1.3) and cashback or other incentives (rule 1.8) only with Surfshark's
# written permission, no Surfshark trademarks in domain names, and rule 1.13 forbids posting "any refunds,
# credits or discounts" without prior written permission. This article describes sale prices and the refund
# guarantee, so ask the account manager before enabling. The pop-up/under rule covers only ads that open a
# window or tab automatically, so sameWindow is not set. Not an ASP text-ad program; if Surfshark supplies ad
# text, copy it verbatim. Never invent the label — ask the owner. Keep every field identical in ja.md and en.md
# (parity.ts checks it).
# affiliate:
#   url: "https://<surfshark-tune-affiliate-link>"
#   program: "Surfshark Affiliate Program (TUNE / HasOffers)"
vendor: "Surfshark B.V."
origin: "NL"
heroTheme: "surfshark"
scores: { product: 4.0, ux: 3.5, tech: 4.0, business: 4.0 }
techStack:
  - layer: "VPNプロトコル"
    name: "WireGuard / IKEv2 / OpenVPN / Dausos (Surfshark's own protocol)"
    confidence: confirmed
    evidence: "公式のプロトコルのページ（2026-10-13確認）に、Dausos、WireGuard、IKEv2、OpenVPNの4つを提供すると明記。Dausosは「消費者向けに特別に設計されたSurfshark独自のプロトコル」で、現在はmacOS版のアプリで使え、Windows版のアプリではIKEv2を使えないとする"
    evidenceUrl: "https://surfshark.com/ja/features/surfshark-vpn-protocols"
  - layer: "暗号"
    name: "AES-256-GCM / ChaCha20 / AEGIS-256X2"
    confidence: confirmed
    evidence: "公式のトラストセンター（2026-10-13確認）に、VPN標準のAES-256-GCMに加えて、WireGuardにはChaCha20、DausosにはAEGIS-256X2を使うと明記"
    evidenceUrl: "https://surfshark.com/ja/trust-center"
  - layer: "ポスト量子暗号"
    name: "ML-KEM + ML-DSA (WireGuard / Dausos)"
    confidence: confirmed
    evidence: "公式ブログ（2026-10-07）に、WireGuardの鍵交換をML-KEMで、認証をML-DSAで守る形でポスト量子化を完了し、macOSとiOSで提供（他のプラットフォームは今後）と明記。Dausosも同じ2つの標準で作り、現在はmacOSで提供とする。2026-06-17の公式ブログは、Dausosの鍵交換をML-KEMとX25519のハイブリッドと説明する"
    evidenceUrl: "https://surfshark.com/blog/post-quantum-secure-wireguard"
  - layer: "サーバー基盤"
    name: "RAM-only servers / Everlink / FastTrack"
    confidence: confirmed
    evidence: "公式のトラストセンター（2026-10-13確認）に、100%RAMだけのサーバー（再起動のたびにデータを消去）、ほとんどのVPNサーバーの定期的な破棄と再構築、全サーバーの10Gbpsポート（混雑する地域は最大100Gbps）、VPNサービスから切断せずにVPN接続を復元する自己修復型のEverlink、経路を評価し続けるマルチサーバールーティングのFastTrackを明記"
    evidenceUrl: "https://surfshark.com/ja/trust-center"
  - layer: "CDN・セキュリティ"
    name: "Cloudflare"
    confidence: confirmed
    evidence: "プライバシーポリシー（2026-10-12更新）が、セキュリティサービスの提供者としてCloudflareを挙げる。当サイトの実観測（2026-10-13）でも、surfshark.com、my.surfshark.com、support.surfshark.com はいずれも server: cloudflare と cf-ray のヘッダーを返した"
    evidenceUrl: "https://surfshark.com/ja/privacy"
  - layer: "公式サイト"
    name: "Next.js (Pages Router) / WordPress (blog, feature pages) / Envoy"
    confidence: likely
    evidence: "当サイトの実観測（2026-10-13）で、トップ、料金、規約、サーバー一覧などのページは __NEXT_DATA__ と /website/_next/static/chunks/pages/ のスクリプトを持ち、ブログ、機能紹介、ダウンロード、透明性レポートのページは /wp-content/themes/surfshark のテーマを読み込み、サイトマップはYoast SEOが生成していた。応答には x-envoy-upstream-service-time のヘッダーが付いた"
  - layer: "サポート"
    name: "Zendesk (support.surfshark.com, live chat)"
    confidence: confirmed
    evidence: "プライバシーポリシーが、ライブチャットとサポートの提供者としてZendeskを挙げる。当サイトの実観測（2026-10-13）で、ヘルプセンター support.surfshark.com は x-zendesk-origin-server と zendesk-service のヘッダーを返した"
    evidenceUrl: "https://surfshark.com/ja/privacy"
  - layer: "決済"
    name: "Stripe / Adyen / Coingate"
    confidence: confirmed
    evidence: "プライバシーポリシーが、第三者の決済事業者としてStripe、Adyen、Checkout、Coingateを挙げる。利用規約は、返金に対応できる販売経路としてPaddle、Google Play、Cleverbridgeを挙げ、支払いの処理はSurfshark Limited（ロンドン）とSurfshark Inc.（米カリフォルニア州）が担うとする"
    evidenceUrl: "https://surfshark.com/ja/privacy"
  - layer: "アフィリエイト計測"
    name: "TUNE (HasOffers)"
    confidence: confirmed
    evidence: "公式のアフィリエイト規約（英語、2026-10-13確認）に、プログラムを surfshark.hasoffers.com で運営し、新しいアフィリエイトを紹介するプログラムもTUNEのプラットフォーム上で運営すると明記。アフィリエイトのページは「Tunes（別名HasOffers）は、当社の主要なアフィリエイトプラットフォームです」と書き、プライバシーポリシーはコンバージョンの計測先に「Hasoffers（Tune Inc.）」を挙げる"
    evidenceUrl: "https://surfshark.com/affiliate-terms-and-conditions"
  - layer: "アプリ分析・データ基盤"
    name: "AppsFlyer / Firebase Analytics / Iterable / Purchasely / BigQuery"
    confidence: confirmed
    evidence: "プライバシーポリシーが、マーケティングとアプリ分析の提供者としてIterable、Firebase Analytics（Google）、Purchasely、Appsflyerを、ストレージとインフラの提供者としてBigQuery（Google）を挙げる。アプリを通じて端末の機種、OSのバージョン、言語、ランダム化された識別子などを集める場合があり、キャンペーンの効果の測定などに使うとする"
    evidenceUrl: "https://surfshark.com/ja/privacy"
sources:
  - label: "Surfshark公式: トップページ（日本語）"
    url: "https://surfshark.com/ja"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式: プランと価格の比較（日本語）"
    url: "https://surfshark.com/ja/pricing"
    accessedAt: "2026-12-15"
  - label: "Surfshark公式: Pricing（英語、日本からの閲覧）"
    url: "https://surfshark.com/pricing"
    accessedAt: "2026-12-15"
  - label: "Surfshark公式: 請求プラクティス、通貨ポリシー、更新価格（日本語）"
    url: "https://surfshark.com/ja/terms-of-service/pricing"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式: Billing Practices, Currency Policy & Renewal Prices（英語）"
    url: "https://surfshark.com/terms-of-service/pricing"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式: 利用規約（2026-07-13更新、日本語）"
    url: "https://surfshark.com/ja/terms-of-service"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式: 個人情報保護方針（2026-10-12更新）"
    url: "https://surfshark.com/ja/privacy"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式: 弊社について（年表・経営陣・拠点）"
    url: "https://surfshark.com/ja/about-us"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式: メディアセンター"
    url: "https://surfshark.com/ja/press"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式: VPNサーバーリスト"
    url: "https://surfshark.com/ja/servers"
    accessedAt: "2026-11-02"
  - label: "Surfshark公式: 日本のVPNサーバー（東京80台）"
    url: "https://surfshark.com/ja/servers/japan"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式: Surfshark VPNプロトコル"
    url: "https://surfshark.com/ja/features/surfshark-vpn-protocols"
    accessedAt: "2026-11-02"
  - label: "Surfshark公式: ノーログVPN"
    url: "https://surfshark.com/ja/features/no-logs"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式: トラストセンター"
    url: "https://surfshark.com/ja/trust-center"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式: 透明性の報告（日本語版、2026年4〜6月）"
    url: "https://surfshark.com/ja/transparency-report"
    accessedAt: "2026-11-02"
  - label: "Surfshark公式: Transparency Report（英語版、2026年7〜9月）"
    url: "https://surfshark.com/transparency-report"
    accessedAt: "2026-11-02"
  - label: "Surfshark公式: Dedicated IP（日本語版、15か所）"
    url: "https://surfshark.com/ja/dedicated-ip"
    accessedAt: "2026-11-02"
  - label: "Surfshark公式: Dedicated IP（英語版、19 locations）"
    url: "https://surfshark.com/dedicated-ip"
    accessedAt: "2026-11-02"
  - label: "Surfshark公式: アフィリエイトプログラム"
    url: "https://surfshark.com/ja/affiliate"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式: Affiliate Program Agreement・Promotional rules（英語）"
    url: "https://surfshark.com/affiliate-terms-and-conditions"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式: 紹介して獲得する（紹介プログラム）"
    url: "https://surfshark.com/ja/surfshark-referral"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式ブログ: Surfshark’s no-logs statement gets verified by Deloitte（2023-01-25、英語）"
    url: "https://surfshark.com/blog/deloitte-audit-nologs"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式ブログ: Surfsharkのノーログポリシーがデロイトの検証を受ける（日本語版）"
    url: "https://surfshark.com/ja/blog/deloitte-audit-nologs"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式ブログ: Our no-logs policy was verified again（2025-06-16）"
    url: "https://surfshark.com/blog/deloitte-nologs-policy-verified-again"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式ブログ: SecuRingによるインフラ監査（2026-01-23）"
    url: "https://surfshark.com/blog/surfshark-securing-infrastructure-audit"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式ブログ: WireGuardの完全なポスト量子化（2026-10-07）"
    url: "https://surfshark.com/blog/post-quantum-secure-wireguard"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式ブログ: Dausosの接続性の改善（2026-06-17）"
    url: "https://surfshark.com/blog/dausos-connectivity-update"
    accessedAt: "2026-10-13"
  - label: "Surfshark公式ブログ: Nord Securityとの合併（2022-02-01）"
    url: "https://surfshark.com/blog/surfshark-merges-with-nord-security"
    accessedAt: "2026-10-13"
  - label: "Surfsharkヘルプセンター: Surfsharkの返金ポリシーについて"
    url: "https://support.surfshark.com/hc/ja/articles/360003103653-Surfshark%E3%81%AE%E8%BF%94%E9%87%91%E3%83%9D%E3%83%AA%E3%82%B7%E3%83%BC%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6"
    accessedAt: "2026-10-13"
  - label: "Surfsharkヘルプセンター: どのような支払い方法を利用できますか？"
    url: "https://support.surfshark.com/hc/ja/articles/360003069034-%E3%81%A9%E3%81%AE%E3%82%88%E3%81%86%E3%81%AA%E6%94%AF%E6%89%95%E3%81%84%E6%96%B9%E6%B3%95%E3%82%92%E5%88%A9%E7%94%A8%E3%81%A7%E3%81%8D%E3%81%BE%E3%81%99%E3%81%8B"
    accessedAt: "2026-10-13"
  - label: "Surfsharkヘルプセンター: Surfsharkは無料トライアルを提供していますか？"
    url: "https://support.surfshark.com/hc/ja/articles/360026123554-Surfshark%E3%81%AF%E7%84%A1%E6%96%99%E3%83%88%E3%83%A9%E3%82%A4%E3%82%A2%E3%83%AB%E3%82%92%E6%8F%90%E4%BE%9B%E3%81%97%E3%81%A6%E3%81%84%E3%81%BE%E3%81%99%E3%81%8B"
    accessedAt: "2026-10-13"
  - label: "TechRadar: SurfsharkとNordVPNはカナダに残るが撤退の余地も残す（2026-12-21）"
    url: "https://www.techradar.com/vpn/vpn-privacy-security/surfshark-and-nordvpn-stay-put-in-canada-after-bill-c-22-passes-but-leave-an-exit-on-the-table"
    accessedAt: "2026-12-22"
  - label: "CyberInsider: カナダで法案C-22が成立（2026-12-10）"
    url: "https://cyberinsider.com/canada-bill-c-22-lawful-access-privacy/"
    accessedAt: "2026-12-22"
---

Surfsharkは、通信を暗号化して接続元のIPアドレスを隠すVPNを核に、詐欺対策、アンチウイルス、データ漏洩の通知、別名の個人情報や転送用のメールアドレス、個人情報の削除までを1つのアカウントに束ねたサブスクリプションだ。日本語のサイトとヘルプセンターを持ち、東京に80台のVPNサーバーを置く。VPNを選ぶとき、運営会社がどの国の法律の下にいるかは商品の一部になる（[Proton](/ja/articles/proton)や[MillenVPN](/ja/articles/millenvpn)の解剖も参照）。Surfsharkはノーログのページで、自社の本社を、企業に利用者データの保存や報告を義務づけていないオランダに置いていると説明する。

## サービス解説

料金ページが並べる束は3つだ。VPNと、信用できないサイトの登録に使う別名の個人情報や転送用のメールアドレスを作るAlternative IDだけのStarter、そこに詐欺対策、Antivirus、漏洩を知らせるAlertを足したOne、さらに個人情報窃盗の補償と、データブローカーなどから個人情報を消すIncogniを足したOne+で、期間は1か月、12か月、24か月から選ぶ。専用IPと仮想電話番号のAlternative Numberは、アカウントのページで足すアドオンとして売られる。

:::fact
メディアセンターのページ（2026-10-13時点）によれば、Surfshark VPNはオランダで登記されたSurfshark B.V.が提供し、同社はもともと2018年にリトアニアで設立された。サイトのフッターは、同社のKvK番号81967985と、アムステルダムのKabelweg 57の所在地を載せる。

会社概要のページは、創業者をVytautas Kaziukonis（現在は取締役会長）、最高経営責任者をDovydas Godelisとし、従業員は500人以上、リトアニアのヴィリニュスとカウナス、ワルシャワ、ベルリンにも拠点があると書く。同じページの年表は、2022年にNord Securityと合併して評価額16億ドルの「ユニコーン企業」になったとし、よくある質問は、両社が1つの持株会社の下で合併し、それぞれ独立したブランドとして運営していると説明する。

2022年2月1日の日付の公式ブログも、両社はグループになっても別々のインフラと製品開発計画を持つ自律した会社として続け、利用規約とプライバシーポリシーは変えないと告げていた。利用規約（2026年7月13日更新）は、契約の相手をオランダで設立されたSurfshark B.V.としたうえで、契約には英領ヴァージン諸島の法律が適用され、「これは、当社がオランダに移転する前と同様です」と書く。

紛争は、居住国の強行規定がない限り英領ヴァージン諸島の裁判所で扱い、翻訳と食い違えば英語版が優先する。支払いの処理はロンドンのSurfshark Limitedと米カリフォルニア州のSurfshark Inc.が担うとし、アフィリエイトの規約は、2021年10月より前の役務の請求書の宛先を英領ヴァージン諸島のSurfshark Ltd.としている。
:::

:::fact
料金ページ（2026-12-15確認）は、3つの束を24か月・12か月・1か月のタブで売る。日本からの閲覧で表示された24か月プランは、StarterとOneが月318円、One+が月598円で、いずれも「+3 延長月」の札が付き、「27ヶ月間は」8,586円、8,586円、16,146円と書かれ（取り消し線付きの78,246円、83,646円、94,446円を併記）、「（付加価値税が適用されます）」と注記される。

利用規約は、Surfsharkの料金に税金は含まれず、購入時に付加価値税などを計算して加える場合があるとする。Oneの欄には「期間限定セール」の札が付き、サイト上部の帯は「お急ぎください！お得な期間限定セールはこちらから」と料金ページへ誘うが、終了日は書かれていない。

11月2日の確認では、同じ場所が「ブラックフライデー」のセールで、StarterとOneは月298円（27か月分で8,046円）だった。どのプランにも30日間の返金保証が付き、よくある質問によれば同時接続の台数に制限はない（無料トライアル中は3台まで）。対応する端末はWindows、macOS、Linux、Android、iOS、Android TV、Apple TV、Fire TVで、Chrome、Firefox、Edgeの拡張機能と、ルーターや、アプリのないゲーム機・スマートテレビ向けの手動設定もあるとする。

ヘルプセンターによれば、支払いはクレジットカードとデビットカード、PayPal、Google Pay、Apple Pay、暗号通貨（モバイル端末では使えない）などで、地域によって他の方法も加わる。サーバーは100か国に4,500台以上で（サーバーリストの表の国の行も100、当サイトの集計）、日本のサーバーのページによれば、日本には東京に80台を置く。
:::

:::pull
最初の27か月は前払いで月318円から。28か月目からの値段は、料金ページには表示されず、スクリプトが描く別のページの表に置かれている。
:::

::scorecard

## UX分析

SurfsharkのUXは、1つのアカウントに機能を足していく束と、長期の前払いに寄せた値付けで組み立てられている。一方で、更新後の値段や、言語版ごとに違う表示は、利用者が自分で確かめる必要がある。

- **値段は場所で決まり、税は後から乗る**。請求プラクティスのページによれば、注文ページの価格は位置情報（IPアドレス）に基づく現地通貨で表示され、日本ならJPYで処理される（カード払いではカードの発行国の通貨を優先）。初回の購入には購入場所の国の消費税・付加価値税が、更新時には引き落とし日の税率による税が加算される。料金ページの日本語版は「（付加価値税が適用されます）」、日本から見た英語版は「(VAT may apply)」と書く。同じページは、A/B価格テストを行う権利を留保し、表示される更新価格もテストの対象になりうるとする。
- **3つの束の差は、比較表の印で読む**。料金ページの比較表では、StarterにVPN（広告ブロッカー、Cookieのポップアップブロッカー、スプリットトンネリングのBypasser、ローテーションするIP、ダブルVPNのDynamic MultiHop）とAlternative IDが入り、Oneに詐欺対策、Antivirus、Alertが加わり、One+に個人情報窃盗の補償とIncogniが加わる。ただし補償は「ニューヨーク州在住の方を除き、米国在住のお客様向け」、Incogniは米国、英国、EU、スイス、カナダの居住者だけが使えると注記され、One+で加わる2つは、どちらも対象地域に日本を含まない。
- **返金保証は最初の1回だけ**。利用規約によれば、30日間の返金保証は最初の購入にだけ、1つのサービスにつき1回適用され、定期の支払いは返金されない。Paddle、Google Play、Cleverbridge以外の再販業者やプリペイドカード・ギフトカードでの購入、匿名の専用IP、Alternative Numberなどは対象外で、暗号通貨の支払いは、返金時のレートで米ドル相当額を同じ暗号通貨で返す。ヘルプセンターは、ウェブサイトで買った場合の申し込み先をライブチャットとし、App StoreとAmazonアプリストアで買った場合は各ストアに、Google Playなら購入後48時間以内はGoogleに申し込むよう案内する。7日間の無料トライアルは、ウェブサイトで12か月か24か月のプランをPayPal、Apple Pay、クレジットカードで買う新規の利用者向けで、トライアル中は3台まで使え、終了後に課金されても30日以内なら返金を求められる。
- **台数無制限には但し書きがある**。料金ページのよくある質問は「台数無制限で同時接続」をうたうが、利用規約の公正利用ポリシーは、無許可の再販業者や、多数の端末で不正を組織する者による悪用を挙げ、ネットワークの保守の仕組みで、同時に接続された過度な数の端末を制限する権利を留保する。Antivirusは1アカウントにつき同時に5台までだ。
- **日本から見る表示は、言語版でずれる**。専用IPのページの日本語版は「世界15か所」、英語版は「16 locations」を挙げ、どちらも東京を含む。どちらの版も本文の別の箇所では20か所と書き、料金ページも「20か所で利用可能です」とする（いずれも2026-11-02確認）。2026年10月13日の確認では、日本語版が18か所で日本を含まず、英語版が19か所で、サーバーリストの表の日本の行は専用IPの列が×だったが、11月2日のサーバーリストのデータでは東京に専用IPの印が付いている。透明性レポートも、10月13日には日本語版が4〜6月の件数のままだったが、11月2日には英語版と同じ7〜9月の件数に揃った。
- **プロトコルと機能はOSで差がある**。プロトコルのページ（2026-11-02確認）によれば、独自プロトコルのDausosは現在macOS版のアプリで使え、Windows版のアプリではIKEv2を使えない。手動で設定したWireGuardには、現在ポスト量子保護が適用されない。2026年10月7日の公式ブログは、鍵交換に加えて認証もポスト量子化したWireGuardをmacOSとiOSで提供し、ほかのプラットフォームは今後とする。同じプロトコルのページは、アプリのWireGuardのポスト量子保護について「macOS、Android、Linuxでご利用いただけます」と書き、挙げるOSがブログと一致しない。

## 技術構成

::techstack

:::fact
プロトコルのページ（2026-10-13確認）によれば、SurfsharkはDausos、WireGuard、IKEv2、OpenVPNを提供し、暗号はAES-256-GCM、ChaCha20、AEGIS-256X2を使う（トラストセンターは、WireGuardにChaCha20、DausosにAEGIS-256X2を使うとする）。

2026年6月17日の公式ブログは、Dausosの特長として、AEGIS-256X2による最大30%速い速度、ML-KEMとX25519を組み合わせた鍵交換とML-DSAの自己署名ルート証明書によるポスト量子対応、利用者ごとに分けたトンネルを挙げる。

10月7日の公式ブログは、WireGuardでは先に鍵交換をML-KEMで守り、今回は認証にもML-DSAを加えたと説明する。トラストセンターは、すべてのサーバーがRAMだけで動いて再起動のたびにデータを消し、ほとんどのVPNサーバーを定期的に破棄して作り直し、全サーバーが10Gbpsのポートを持つ（混雑する地域には最大100Gbps）とし、VPNサービスから切断せずにVPN接続を復元する自己修復型のEverlink、経路を評価し続けるFastTrackを挙げて、20件以上の特許を得たと書く。

Everlinkについては、プロトコルのページが、セッションを中断せずに新しいサーバーへ切り替えると説明する。会社概要の年表は、2020年にRAMだけのサーバー網へ移ってWireGuardを導入し、2025年にアムステルダムで100Gbpsのサーバーを導入したとする。当サイトの実観測（2026-10-13）では、surfshark.comはCloudflare経由で応答し、`x-envoy-upstream-service-time` のヘッダーを返した。

トップ、料金、規約、サーバー一覧のページはNext.jsの `__NEXT_DATA__` と `/website/_next/` のパスを持ち、ブログ、機能紹介、ダウンロードのページはWordPressのテーマ（`/wp-content/themes/surfshark`）で作られ、サイトマップはYoast SEOが生成していた。ヘルプセンター（support.surfshark.com）はZendeskの応答ヘッダーを返し、申し込みの order.surfshark.com は、当サイトのリクエストにCloudflareのチャレンジ（`cf-mitigated: challenge`）で応じた。
:::

:::fact
利用規約と、2026年10月12日更新のプライバシーポリシーは、訪問先のIPアドレス、閲覧履歴、セッション情報、使用帯域幅、接続のタイムスタンプ、ネットワークトラフィックなど、オンラインの活動の情報を集めないとする。そのうえで、不正利用の防止とVPNの機能のために、サーバーがユーザーID、IPアドレス、VPNサーバーへの接続のタイムスタンプを一時的に保存し、セッション終了後15分以内に自動で削除すると書く。メールアドレスと暗号化されたパスワード、契約と支払いの情報は、サブスクリプションが有効な間と最後のログインから2年間保存される。

2023年1月25日の日付の公式ブログ（英語版）は、4大監査法人の1つであるDeloitteがノーログポリシーの順守について独立した保証手続きを行ったと告げ、対象にサーバーの構成、展開のプロセス、VPNサーバーの構成、API、SDN、社員への聞き取りを挙げた。引用されたDeloitteの結論は、英語版では「properly prepared, in all material respects, in accordance with Surfshark’s description of its no-logs policy」、日本語版の訳では「Surfsharkのノーログポリシーの基準に従い適切に運営され」となっている。

2025年6月16日の公式ブログは、Deloitteによる2度目の保証として、標準・静的・マルチポートのVPNサーバーの評価などを挙げ、詳しい報告書（ISAE 3000）はSurfsharkのアカウントで読めるとする。トラストセンターは、Cure53の監査（2018年のブラウザ拡張機能、2021年のインフラ、2026年のインフラとDausos）とSecuRingの2025年の2つの評価も並べ、2026年1月23日の公式ブログは、SecuRingのインフラ監査で重大な脆弱性は見つからず、SSL/TLSの設定の改善点1件を直したとする。

surfshark.comのrobots.txtは、名前に「Nologs-assurance」「ISAE_3000」「InfrastructureTestReport」を含む3つのPDFへのクロールを禁じており（最後のものはトラストセンターがSecuRingの報告書としてリンクする）、当サイトはこれらのPDFを取得していない。

2026年10月13日に確認した透明性レポートの日本語版（4〜6月の件数）は、2026年4月にアムステルダム地方裁判所の令状に応じたが、開示できたのはアカウントの存在の確認と支払い関連の情報だけだったと書いていた。11月2日の7〜9月の版は、政府機関からの問い合わせを23件、令状を0件とする。
:::

:::fact
ノーログの約束は、国の法律とぶつかることがある。カナダでは2026年12月16日、指定した事業者に通信の記録を最長6か月保存させることができる法律（法案C-22）が成立した。事業者の義務を定める部分はまだ始まっておらず、細かい規則もこれから決まる。TechRadar（12月21日）によれば、Surfsharkは、カナダの外に拠点があるため利用者へのサービスは変わらないとし、ノーログの方針を守るために離れる必要が出た場合はカナダのサーバーを撤去すると述べた。その決定はまだしていない。
:::

:::guess
Surfsharkの技術の見せ方は、2つの層に分かれているとみられる。1つはVPNそのもので、RAMだけで動き定期的に作り直されるサーバー、独自プロトコル、ポスト量子暗号と、押収や将来の解読への備えを自社の言葉で積み上げ、その上にDeloitteの保証と監査会社の評価を重ねる見せ方と読める。もう1つは売り場で、料金や規約のページを閲覧者の位置と通貨に合わせて値段を差し替えられるNext.jsで作り（料金ページのHTMLには、生成時刻と、閲覧者の国と通貨に応じた料金のデータが埋め込まれていた）、記事や機能紹介は検索からの集客に向くWordPressに置く分担と読める。

ノーログについては、Surfshark自身がアカウントと支払いの情報を持つこと、接続の情報をセッション終了後15分まで保持することを明記しており、令状への対応の報告もこの範囲に収まっていると読める。一方で、Deloitteの報告書の全文は、Surfsharkによればアカウントで読めるもので、当サイトは読んでいない。ノーログのページはISAE 3000の報告書に統制の設計を見るType 1と運用の有効性まで見るType 2があると説明するが、2度の報告書がどちらにあたるかは公開ページに書かれていない。

2023年の結論の「properly prepared」は設計を評価した言い回しとも、運用を含めた評価とも読め、日本語版の訳「適切に運営され」は運用まで含む意味にも読める。ノーログは、Surfsharkの説明と、その説明を対象にした保証の結果として受け取るのが妥当とみられる。
:::

## 27か月の初回と、毎年の更新

:::fact
料金ページ（2026-10-13確認）の24か月プランは、どの束も27か月分を一度に払う形で、よくある質問は、2年プランは「契約開始時に1回、契約満了後は毎年請求されます」と書く。請求プラクティスのページは、すべてのサブスクリプションプランは「正規料金で自動的に更新されます」とし、初回のプロモーションの割引は初回の購入に含まれるもので「更新価格は、標準の非初回料金となります」と説明して、更新の30日前にメールで知らせる（1か月プランを除く）。ただし、このページの「標準更新価格」の表は、当サイトが取得したHTMLでは中身のない枠で、閲覧者の位置情報に応じてスクリプトが描く作りだった。

当サイトが取得したこのページのスクリプトは、閲覧者の国と通貨を条件に料金のデータ（`/v1/product/payment/plans`）を読み、Starter・One・One+の1か月・1年・2年のプランごとに、そのデータのrecurringTotalPriceの値を表の更新価格（税抜き）として入れる。料金ページのHTMLには、同じ料金のデータ（日本と円の条件のもの）が、24・12・1か月の9通りのプランについて埋め込まれていた。

2026-12-15の20時27分（日本時間）に当サイトが取得したものでは、12か月プラン（3か月を足した15か月分）はStarterが6,720円、Oneが7,470円、One+が14,970円、1か月プランは2,898円、3,098円、3,498円で、recurringTotalPrice（24か月と12か月のプランでは周期の項目が12か月）はStarterが12,783円、Oneが16,019円、One+が22,491円だった。いずれも税抜きで、同じデータには、Starterの24か月プランについて税額859円と、それを足した9,445円も並ぶ。

24か月プランの取り消し線の額（78,246円など）は1か月プランの月額の27倍にあたり、「節約89%」「節約90%」「節約83%」の割引率もこの額に対する割合と一致する（当サイトの計算）。次の表は、このrecurringTotalPriceを更新額として、これらの値から計算した、27か月使う場合の支払総額と、その後の更新額だ（税抜、当サイトの計算）。
:::

| プラン | 24か月プラン（初回27か月分） | 12か月プラン＋更新1回（計27か月） | 1か月プラン×27か月 | 24か月プランの更新（12か月ごと、recurringTotalPrice） |
| --- | --- | --- | --- | --- |
| Starter | 8,586円（月318円） | 19,503円 | 78,246円 | 12,783円（月約1,065円） |
| One | 8,586円（月318円） | 23,489円 | 83,646円 | 16,019円（月約1,335円） |
| One+ | 16,146円（月598円） | 37,461円 | 94,446円 | 22,491円（月約1,874円） |

:::fact
表の更新額は、2026-12-15の20時27分（日本時間）に取得したデータの値だ。2026-11-02の12時7分の取得では、24か月プランのStarterとOneが8,046円（月298円）、12か月プランのStarterとOneが5,970円で、recurringTotalPriceはStarterが12,451円、Oneが15,603円、One+が18,755円だった。6週間で、StarterとOneの初回の価格と、3つの束の更新額が上がり、One+の更新額は3,736円上がった（当サイトの計算）。2026-10-13には、初回の価格を変えないままrecurringTotalPriceがStarterで12,508円から12,524円に動いた取得があり（15時54分と16時37分）、この値は取得の時刻によって変わりうる。表の値では、Starterの更新後の12か月分（12,783円）は最初の27か月分（8,586円）を上回り、月あたりでは約3.3倍になる（当サイトの計算）。
:::

:::guess
この値付けは、最初の27か月を大きく割り引いて前払いで受け取り、28か月目からの毎年の更新で回収する設計とみられる。セール中の24か月プランで、OneがStarterと同じ8,586円で売られていることは、詐欺対策やAntivirusを含む束へ入口で誘い、更新時の差（年3,236円、当サイトの計算）で回収する組み立てとも、新しい詐欺対策の機能を広く使ってもらうための値付けとも読める。更新の額が料金ページには表示されず、位置情報で変わる別ページの表とA/B価格テストの但し書きの下にあることを考えると、利用者が自分の更新額を確実に知る機会は、更新30日前のメールとアカウントの画面になるとみられる。表の更新額は当サイトが埋め込みデータから読み取った値で、実際の請求額は、税、通貨、テストの有無によって変わりうる。
:::

## ビジネスモデル

Surfsharkの売り物は、Starter・One・One+の束のサブスクリプションと、専用IPやAlternative Numberのアドオンだ。客を集める仕組みとして、アフィリエイトと、利用者どうしの紹介プログラムを持つ。

:::fact
アフィリエイトのページ（2026-10-13確認）によれば、Surfsharkのアフィリエイトは新規の売上の40%のレベニューシェアから始まり、成果とトラフィックに応じて個別の条件も出す。Cookieの有効期間は30日で、成果は顧客が最後にクリックしたアフィリエイトに付き、最低支払額は100ドル。主要なプラットフォームは「Tunes（別名HasOffers）」で、Impact Radius、Avant、CJ、Appsflyer、Awinなどにも出ているとする。

アフィリエイトの規約（英語）は、禁止キーワードへの入札とドメイン名への商標の使用を禁じ、Google AdsやApple Search Ads、SNSやリターゲティングの広告、自動で開くポップアップ・ポップアンダー広告、キャッシュバックなどの誘因の提供、返金・クレジット・割引の掲載は、いずれもSurfsharkの書面の許可がない限り禁じる。

紹介した客が返金やチャージバックをすれば、その報酬は取り消される。利用者どうしの紹介プログラムでは、紹介1件につき最大38米ドルを受け取るか、自分と相手の契約に無料期間（相手が1か月プランなら1か月、24か月プランなどの長期プランなら3か月）を足すかを選べ、相手は31日間アカウントを有効にしておく必要があり、報酬は相手の最初の購入分だけが対象になる。

利用規約によれば、One+の個人情報窃盗補償は、HSB Specialty Insurance Companyが発行したグループポリシーに基づく第三者のサービスで、請求は保険会社が管理する。トップページのナビゲーションの「その他の商品」にはIncogniと、eSIMのSailyが並び、Sailyへのリンクは go.saily.site の aff_c で始まる計測用のURLだった（当サイトの実観測）。トップページは、引用したレビューを「Surfsharkと提携しているメディアによって公開されたもの」と注記する。
:::

:::guess
新規の売上の40%を払い、紹介の報酬も最初の購入分に限る一方で、更新は正規料金で受け取るという組み合わせは、初回の売上の多くを集客に回し、初回の期間が終わったあとの更新で利益を出す設計とみられる。束を3段に分け、セールでOneの初回価格をStarterと並べるのは、更新時の単価を上げる狙いとも、詐欺対策などの新しい機能を広める狙いとも読める。一方、One+で加わる補償とIncogniは対象地域が限られており、日本の利用者にとってのOne+の価値は、米国などの利用者とは違って見えるとみられる。アフィリエイトの規約が許可のない割引や返金の掲載まで禁じているのは、クーポンや比較のサイトでの値引きの見せ方を自社で管理するためと推測されるが、ブランドの評判を守るための一般的な線引きとも読める。レビューの引用に提携メディアの記事を使い、その旨を注記していることは、提携メディアが集客の経路の1つであることを自ら示しているとも読める。
:::

Surfsharkは、VPNの技術と第三者の評価を看板にしながら、売り場では27か月分の前払いと束の上位プランを推すサービスだ。ノーログの範囲も更新の仕組みも公式の文書に書かれているが、保証報告書の全文はSurfsharkによればアカウントの中で読むもので、更新の額は料金ページには表示されず、スクリプトが描く別ページの表に置かれている。何を約束し、何をいくらで売っているのかを確かめるには、料金ページの1行目より一段奥まで読む必要がある。
