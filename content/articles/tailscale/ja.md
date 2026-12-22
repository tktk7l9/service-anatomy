---
service: "Tailscale"
title: "通信は運ばず、名簿だけを預かる — クライアントも中継も公開したTailscaleが、手元に残したもの"
description: "手元のPC、サーバー、クラウドの仮想マシンを、1つの私設ネットワークのようにつなぐTailscale。通信は端末どうしが直接やり取りし、会社が預かるのは公開鍵と許可のルールだけだ。WireGuardの上に作ったNAT越え、中継サーバーDERP、2026年4月に席数制へ変わった料金、1か月に9回あった部分的な停止、19件のセキュリティ情報、AIエージェント向けのAperture、アカウントなしで動くtailcatまでを、公開情報から解剖する。"
lead: "VPNの会社と聞くと、通信を預かって運ぶ会社を思い浮かべる。Tailscaleは逆で、できるかぎり運ばないように作られている。端末どうしは直接つながり、つながらないときだけ、中身を読めない中継を通る。クライアントも中継も、ソースは公開されている。では、何にお金を払うのか。答えは、誰がどの端末を持ち、どこへつないでよいかを書いた「名簿」だ。2026年8月には、その名簿を使わない道具まで自分で配った。会社が手放したものと、手放さなかったものを順に見る。当サイトは実機での試用はしていない。"
category: dev-tool
tags: [vpn, security, identity, developer-tools, ai-agent]
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
expires:
  - date: "2027-04-07"
    claim: "2026年4月8日の料金改定より前からの顧客は、少なくとも12か月は今のプランと値段のまま。その後の移行の案内を確かめる"
serviceUrl: "https://tailscale.com"
vendor: "Tailscale Inc."
origin: "CA"
heroTheme: "tailscale"
scores: { product: 4.5, ux: 4.5, tech: 4.5, business: 4.0 }
techStack:
  - layer: "暗号化とトンネル"
    name: "WireGuard (wireguard-go)"
    confidence: confirmed
    evidence: "公式ブログが、データプレーンはWireGuardの上に作り、Goで書かれたユーザー空間版の wireguard-go を使うと説明している"
    evidenceUrl: "https://tailscale.com/blog/how-tailscale-works"
  - layer: "クライアントの言語"
    name: "Go"
    confidence: confirmed
    evidence: "公式のセキュリティ情報 TS-2026-013 に、クライアント v1.104.2 は Go 1.27.3 で作り直したものだとある"
    evidenceUrl: "https://www.tailscale.com/security-bulletins"
  - layer: "直接つなぐ仕組み"
    name: "STUN / ICE (NAT traversal)"
    confidence: confirmed
    evidence: "公式ブログに、開いた受信ポートのないNATの内側どうしをSTUNとICEでつなぐとある"
    evidenceUrl: "https://tailscale.com/blog/how-tailscale-works"
  - layer: "中継"
    name: "DERP (Designated Encrypted Relay for Packets)"
    confidence: confirmed
    evidence: "公式ブログに、UDPが通らないときに使う自社の中継で、HTTPSの上で暗号化済みの通信を転送し、中身を復号する手段を持たないとある"
    evidenceUrl: "https://tailscale.com/blog/how-tailscale-works"
  - layer: "利用者が置く中継"
    name: "Tailscale Peer Relays"
    confidence: confirmed
    evidence: "公式ブログ（2026-02-18）が、任意の端末を中継にできる機能の一般提供を告知している"
    evidenceUrl: "https://tailscale.com/blog/peer-relays-ga"
  - layer: "ログイン"
    name: "OAuth 2.0 / OpenID Connect / SAML (external identity providers)"
    confidence: confirmed
    evidence: "公式ブログに、ログインはOAuth2・OIDC・SAMLの提供元に任せるとある"
    evidenceUrl: "https://tailscale.com/blog/how-tailscale-works"
  - layer: "Kubernetes連携"
    name: "Tailscale Kubernetes operator"
    confidence: confirmed
    evidence: "公式のセキュリティ情報 TS-2026-018・TS-2026-019 が、Kubernetes operatorのAPIサーバープロキシを対象にしている"
    evidenceUrl: "https://www.tailscale.com/security-bulletins"
sources:
  - label: "Tailscale公式: How Tailscale works（2020-03-20）"
    url: "https://tailscale.com/blog/how-tailscale-works"
    accessedAt: "2026-12-22"
  - label: "Tailscale公式: Control and data planes（ドキュメント）"
    url: "https://tailscale.com/docs/concepts/control-data-planes"
    accessedAt: "2026-12-22"
  - label: "Tailscale公式: NAT traversal improvements, part 1（2025-10-15）"
    url: "https://tailscale.com/blog/nat-traversal-improvements-pt-1"
    accessedAt: "2026-12-22"
  - label: "Tailscale公式: Peer Relaysの一般提供（2026-02-18）"
    url: "https://tailscale.com/blog/peer-relays-ga"
    accessedAt: "2026-12-22"
  - label: "Tailscale公式: Making Tailscale faster（2026-09-22）"
    url: "https://tailscale.com/blog/making-tailscale-faster"
    accessedAt: "2026-12-22"
  - label: "Tailscale公式: Hypergrowth isn’t always easy（停止についての説明、2026-01-21）"
    url: "https://tailscale.com/blog/hypergrowth-isnt-always-easy"
    accessedAt: "2026-12-22"
  - label: "Tailscale公式: オープンソースの範囲（David Crawshaw、2022-09-20）"
    url: "https://tailscale.com/blog/opensource"
    accessedAt: "2026-12-22"
  - label: "Tailscale公式: Tailcat（Brad Fitzpatrick、2026-08-31）"
    url: "https://tailscale.com/blog/tailcat"
    accessedAt: "2026-12-22"
  - label: "Tailscale公式: プライバシーと匿名性（Avery Pennarun、2025-08-06）"
    url: "https://tailscale.com/blog/tailscale-privacy-anonymity"
    accessedAt: "2026-12-22"
  - label: "Tailscale公式: Security Bulletins"
    url: "https://www.tailscale.com/security-bulletins"
    accessedAt: "2026-12-22"
  - label: "CIRCL: TS-2025-004（共有ドメインのtailnetの問題、2025-05-27）"
    url: "https://cve.circl.lu/vuln/ts-2025-004"
    accessedAt: "2026-12-22"
  - label: "Tailscale公式: Pricing v4（2026-04-08）"
    url: "https://tailscale.com/blog/pricing-v4"
    accessedAt: "2026-12-22"
  - label: "Tailscale公式: 料金ページ"
    url: "https://tailscale.com/pricing/"
    accessedAt: "2026-12-22"
  - label: "Tailscale公式: 料金のFAQ"
    url: "https://tailscale.com/docs/reference/faq/pricing"
    accessedAt: "2026-12-22"
  - label: "Tailscale公式: Apertureの一般提供（2026-08-26）"
    url: "https://tailscale.com/blog/aperture-ga"
    accessedAt: "2026-12-22"
  - label: "Tailscale公式: シリーズCの発表（2025-04-08）"
    url: "https://tailscale.com/blog/series-c"
    accessedAt: "2026-12-22"
  - label: "BetaKit: 有料の法人顧客が4万社に近づく（2026-07-21）"
    url: "https://betakit.com/?p=408034"
    accessedAt: "2026-12-22"
  - label: "Dealroom: Tank TalksでのAvery Pennarun氏の対談（2026-12-04）"
    url: "https://dealroom.co/news/talk-1JOYQ1956Ug-tailscales-avery-pennarun-ai-agents-now-sign-up-for-tailscale-on-their-o/"
    accessedAt: "2026-12-22"
  - label: "Wikipedia: Tailscale（創業者と資金調達の経緯）"
    url: "https://en.wikipedia.org/wiki/Tailscale"
    accessedAt: "2026-12-22"
---

家のPCに外出先からつなぎたい。会社のデータベースを、インターネットに出さずに使いたい。どちらも昔からある願いで、答えも昔からVPNだった。Tailscaleが変えたのは暗号の強さではない。土台のWireGuardは、誰でも使えるオープンソースだ。変えたのは、鍵を配って回る手間を誰が引き受けるかである。この記事は、その引き受け方と、引き受けたことで生まれた責任を見ていく。

## サービス解説

Tailscaleは、登録した端末どうしを1つの私設ネットワークのようにつなぐサービスだ。利用者ごと、会社ごとのネットワークを「tailnet」と呼ぶ。PC、スマートフォン、サーバー、クラウドの仮想マシンにアプリを入れてログインすると、同じtailnetの端末に、場所を気にせずつなげるようになる。

:::fact
Tailscaleは2019年に始まったカナダ・トロントの会社だ。Wikipediaは創業者として、Avery Pennarun氏、David Crawshaw氏、David Carney氏、Brad Fitzpatrick氏の4人を挙げる。名前は、Googleの2013年の論文「The Tail at Scale」にちなむという。CEOはPennarun氏。
:::

:::fact
BetaKit（2026年7月21日）によれば、有料の法人顧客は4万社に近づき、2025年11月のおよそ2倍になった。月に使う人は200万人、社員はおよそ300人。売上高は公表していないが、CEOは、2019年の開始から毎年そうだったように、2026年も売上が倍になる見込みだと話している。
:::

同じ「VPN」でも、[NordVPN](/ja/articles/nordvpn)や[Surfshark](/ja/articles/surfshark)とは目的が違う。あちらは、通信を会社のサーバーへ通して、見ているサイトに自分の場所を知らせないためのものだ。Tailscaleは、自分の端末どうしをつなぐためのもので、身元を隠す道具ではない。

:::fact
Pennarun氏は2025年8月6日の公式ブログで、Tailscaleは匿名のための道具ではなく「身元を中心にしたネットワーク」だと書いた。会社に見えるのは、ログインの身元、端末の名前、IPアドレス、どの端末がいつどの端末につないだか。見えないのは、通信の中身と、社内の名前以外のDNSの問い合わせだ。診断の記録は初めから送られ、`--no-logs-no-support` という指定で止められるが、その場合はサポートを受けにくくなる。匿名が目的なら、Torのような別の道具を使うよう勧めている。
:::

:::pull
運んでいるのは通信ではなく、鍵と許可だ。だから、止まっても、つながっている端末は話し続ける。
:::

::scorecard

## UX分析

当サイトはTailscaleを試していない。以下は、公式の文書に書かれた設計を読んだ分析で、操作感の評価ではない。

- **覚えるパスワードを増やさない**。ログインは、GoogleやApple、GitHub、会社で使っている認証サービスなど、すでにあるアカウントに任せる。Tailscaleのためのパスワードは作らない。
- **メールのドメインで、個人用か仕事用かを決める**。公式の料金FAQによれば、GmailやAppleなど誰でも使えるドメインなら個人用の無料プラン、独自ドメインなら仕事用とみなしてEnterpriseの14日間の試用が始まる。
- **つなぎ方を選ばせない**。直接つながるか、中継を通るかは、アプリが試して決める。利用者がルーターの設定を開く場面は、原則としてない。
- **無料の範囲を家族の大きさにする**。2026年4月の改定で、無料のPersonalプランは6人までになった。端末の台数に上限はない。用途は商用以外に限られる。

ドメインで組織を見分ける設計は、申し込みの手間を減らす一方で、思わぬ穴も生んだ。

:::fact
セキュリティ情報TS-2025-004（2025年5月27日）によれば、同社が「誰でも使えるドメイン」と知らなかったメールサービスでは、見ず知らずの利用者どうしが、同じ会社の人として1つのtailnetに入れられていた。5月22日にRedditの投稿で明るみに出た。対象は、確認した166,488のドメインのうち664で、534はそれ以前に分けていた。悪用された例は把握していないとしている。同社は、新しいtailnetでは、人が加わるときに管理者の承認を求める設定を初めから有効にした。
:::

:::guess
「同じドメインなら同じ会社」という近道は、GmailやOutlookのような大手の一覧さえあれば、ほとんどの場合に正しい。穴になったのは、一覧に載らない小さなメールサービスだった。便利さのために置いた前提が、外れたときに何を開けてしまうかは、身元を土台にする設計にとって避けられない問いだとみられる。
:::

## 技術構成

::techstack

Tailscaleの設計は、網の目と星形を組み合わせている。通信は網の目、管理は星形だ。

:::fact
公式ブログ「How Tailscale works」（2020年3月20日）によれば、端末どうしは暗号化したトンネルで直接つながる。これを手で設定すると、端末が10台なら90か所の設定が要る。そこで、鍵の交換だけを1か所に集めた。端末は自分で鍵の組を作り、公開鍵だけを「coordination server」に預ける。同じ文章はこのサーバーを「公開鍵の共有の受け渡し箱」と呼び、通信はほとんど通らないと書く。秘密鍵は端末の外へ「決して出ない」。
:::

難しいのは、家庭のルーターや会社の壁の内側にいる端末どうしを、どう直接つなぐかだ。

:::fact
公式ブログ（2025年10月15日）によれば、どの接続も、まず自社の中継DERPを通して始まり、裏で直接の道を探して、見つかれば切り替える。通常の条件では、9割を優に超える接続が直接つながるという（社内の計測で、条件の詳しい説明はない）。DERPはHTTPSの上で動くため、たいていのネットワークを通れる。中継されるのは暗号化済みの通信で、DERPには復号する手段がない。
:::

:::fact
直接つながらない場合の速さは、中継の場所と太さで決まる。2026年2月18日に一般提供となったPeer Relaysは、利用者が自分の端末を中継にする機能で、無料のPersonalを含む全プランで使える。速さの底上げも続いており、公式ブログ（2026年9月22日）は、小さなパケットの扱いを変えて、多くの構成で約5%速くなったと書いている。
:::

:::guess
中継を自分で置けるようにしたことは、利用者には速さを、会社には費用の軽さをもたらすとみられる。直接つながらない通信は、これまで会社の中継を通っていた。そこが混むほど、無料の利用者を増やすことは重荷になる。運ばない設計を、残りの1割弱にも広げたものと読める。
:::

### 管制が止まったとき

通信が会社のサーバーを通らないなら、会社が止まっても影響はないのか。答えは「つながっているものは続くが、変えられない」だ。

:::fact
Pennarun氏は2026年1月21日の公式ブログで、それまでの1か月に、部分的な停止（あるいは遅れ）が9回あったと認めた。多くは1時間以内に解消した。1月5日の例では、保守の作業の途中でサーバーの一部を外し、約24分間、少数のtailnetで遅れが出て、管理の操作ができなくなった。すでにつながっている端末は、相手の情報を手元に持っているので通信を続けられる。できなくなるのは、端末の追加や削除、許可の変更、管理画面へのログインだ。同氏は「これは停止だった。小さく見せるつもりはない」と書いている。
:::

:::fact
弱点は、停止の最中に端末を再起動すると、相手の情報を失ってつながらなくなることだった。9月22日の公式ブログによれば、相手の一覧を端末のディスクにも置くようにして、管制が遅いときや届かないときでも、起動した端末が相手につなげるようにした。
:::

### どこに直しが集まっているか

:::fact
公式のセキュリティ情報のページには、2026年の番号が付いたものが、12月2日までに19件並ぶ。当サイトが内容で分けると、Tailscale SSHに関するものが6件、端末のサービスを公開するServeとFunnelが4件、Kubernetesとの連携が2件で、合わせて12件を占める。たとえば7月13日のTS-2026-009は、「-」で始まる利用者名を使うと、禁じているはずのroot権限でSSHに入れるというものだった。12月2日のTS-2026-019は、Kubernetesの連携で、別の端末になりすませるというもので、1.106.3で直した。
:::

:::guess
件数の多さは、そのまま危うさを意味しない。見つけた問題を番号付きで公開する会社ほど、一覧は長くなる。読み取れるのは偏りのほうだ。暗号化したトンネルそのものより、その上に足した「身元でログインさせる」「中のサービスを見せる」機能に、直しが集まっている。Tailscale SSHやServeを使う組織ほど、更新を早く当てる理由があるとみられる。
:::

## ビジネスモデル

収入は、人数に応じた月額だ。2026年4月8日に、使った分で決まる形から、席の数で決まる形へ変えた。

:::fact
公式の料金ページ（2026年12月22日確認）によれば、Personalは無料で6人まで、商用以外に限る。Standardは1人月8ドル、Premiumは1人月18ドル、Enterpriseは個別見積もり。どのプランも、人が使う端末の台数に上限はない。サーバーなど、人ではなく役割に結び付けた端末は50台まで含まれ、超えると1台月1ドルかかる。MullvadのVPNの出口を使う追加は、5台につき月5ドルだ。
:::

:::fact
公式ブログと料金FAQによれば、改定では、個人向けの有料プランPersonal Plusをやめて無料のPersonalに含め、StarterをStandardに改めた。1席の値段は、Starterより少し上がり、Premiumは据え置いた。前からの顧客は、少なくとも12か月は今のプランと値段のまま使える。理由として、請求額が読めるほうがよいという声と、買う側が席数制の競合と比べることを挙げている。
:::

:::fact
資金は投資家から得ている。2025年4月8日のシリーズCではAccelの主導で1億6,000万ドルを集めた。対談の紹介記事によれば、評価額は15億ドル。BetaKitによれば、同社は手元の資金のまま1年以内に黒字にできるが、成長を速めるために追加の調達を検討している。
:::

### 席に座らない利用者

席数制に変えたその年に、席に座らない利用者が増えた。AIエージェントである。

:::fact
Apertureは、社内の人とエージェントが使うAIへの通り道を1つにまとめる製品で、2026年8月26日に一般提供となった。使う側にAPIの鍵を配らずに済み、誰がどのモデルや道具を使えるかを、tailnetと同じ許可のルールで決める。エージェントの操作は記録に残る。モデルの利用分はApertureの中で買えるほか、自分の契約や鍵も持ち込める。
:::

:::fact
12月4日に公開された対談の紹介記事によれば、Pennarun氏は、エージェントが自分でTailscaleに申し込むようになったと話し、10月だけで、独自ドメインを持つ1万2,000社が新たに有料になったと述べた（会社側の説明で、第三者の確認はない）。1つの指示から1万のエージェントが短い時間だけ生まれることもあり、席ごとの料金はそこで成り立たなくなる、とも述べている。料金ページには、短時間だけ動く端末の「分」がすでに項目としてあり、StandardとPersonalは月1,000分、Premiumは月1万分を含む。
:::

:::guess
4月の改定は、人の数を数える料金へ整理し直したものだった。ところが半年あまりで、CEO自身がその数え方の限界を語っている。短時間の端末を分で数える項目が残されているのは、次の料金の芽とも読める。人は席で、エージェントは時間で数える二本立てに向かうと推測されるが、会社はそう発表していない。
:::

## 手放したものと、手放さなかったもの

最後に、公開と非公開の線を引いておく。Tailscaleは、自社の事業のかなりの部分を、誰でも使える形にしている。

:::fact
2022年9月20日の公式ブログによれば、クライアントの中核とDERPは公開し、LinuxとAndroidのアプリは画面まで公開している。非公開なのは、Windows、macOS、iOSの画面の部分と、coordination serverだ。サーバーを公開しない理由として、試作や古いコードが多く保守の負担が大きいこと、顧客の代わりに自分たちで動かしたいことを挙げる。このサーバーを外部の人が独自に作り直したHeadscaleについては、中心の開発者を雇い、支援を続けると書いた。
:::

:::fact
2026年8月31日には、Brad Fitzpatrick氏がtailcatを公開した。Tailscaleのデータの通り道だけを使い、2つの端末のあいだでデータを流す道具で、アカウントもログインも管理者もいらない。相手には、公開鍵を含む短い住所を別の手段で渡す。直接つながらないときに使う中継は、会社が速度を絞って用意したものか、自分で立てたものを使う。公式ブログはこれを「TailscaleによるTailscaleなしのTailscale」と呼ぶ。
:::

:::guess
tailcatは、何が商品なのかを裏側から示している。つなぐ技術だけなら無料で配れる。2台を1回つなぐなら、住所を手で渡せば足りる。名簿が要るのは、人が入れ替わり、端末が増え、誰がどこへ入れるかを後から説明しなければならないときだ。会社が手元に残したcoordination serverは、技術の核心というより、その手間を預かる場所だとみられる。
:::

Tailscaleを選ぶかどうかは、暗号の強さの比較では決まらない。土台は公開のWireGuardで、自分で組むことも、Headscaleで管理まで自前にすることもできる。問われるのは、名簿を預けられるかだ。預ける相手は、停止の回数も、直した穴の番号も公開している。それを頼もしいと読むか、気にかかると読むかは、自分で同じものを動かしたときの手間と並べて決めることになる。
