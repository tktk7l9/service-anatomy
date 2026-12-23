---
service: "GitHub"
title: "プルリクエストの4割をエージェントが出す — 人を乗せたまま床を張り替える、GitHubの2026年"
description: "コードを置き、直し、確かめる場所として、2億2,500万人を超える開発者が登録するGitHub。2026年は、AIエージェントの利用でpushが1年で約2.7倍に増え、8月には7時間47分止まった。Azureへの引っ越し、ディスクを捨てるGitの新しい保存方式、社内の約4,300リポジトリが盗み出された5月の侵入、値下げと先送りが重なったActionsの料金までを、公式の発表から読み解く。"
lead: "GitHubは、人が書いたコードを人が確かめる場所として育った。その前提が、2026年に入って崩れた。9月に出たプルリクエストの4割超は、エージェントが始めたものだ。会社は、自前のデータセンターからAzureへ引っ越しながら、増え続ける荷物を受け止めようとしている。途中で何度も止まり、5月には社内のコードを盗まれた。世界の開発者が同じ場所に頼っているとき、その場所はどう作り直されるのか。止まった日の報告と、新しい設計の説明を並べて読む。"
category: dev-tool
tags: [developer-tools, github, open-source, ruby-on-rails, ai-agent, security]
publishedAt: "2026-12-22"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
expires:
  - date: "2027-01-31"
    claim: "Azureへ移していないMySQLのプライマリは51台中5台で、最後の1台は1月に移る見込み。1月の可用性レポートで完了を確かめる"
  - date: "2027-02-28"
    claim: "npmの、2要素認証を飛ばすトークンでの直接公開の終了（2027年2月28日を目標）。予定どおり終わったかを確かめる"
  - date: "2027-03-31"
    claim: "Gitの新しい保存方式は限られた相手への非公開プレビューで、広い提供は「来年の早い時期」。始まったかを確かめる"
serviceUrl: "https://github.com"
vendor: "GitHub, Inc.（Microsoft傘下）"
origin: "US"
heroTheme: "github"
scores: { product: 4.5, ux: 4.0, tech: 4.0, business: 4.5 }
techStack:
  - layer: "Webアプリの本体"
    name: "Ruby on Rails"
    confidence: confirmed
    evidence: "公式ブログ（2023-04-06）が、GitHub.comは200万行近いRuby on Railsのモノリスだと書いている"
    evidenceUrl: "https://blog.github.com/engineering/architecture-optimization/building-github-with-ruby-and-rails/"
  - layer: "速さが要る部分"
    name: "Go"
    confidence: confirmed
    evidence: "CTOの公式ブログ（2026-04-28）が、性能に響くコードをRubyのモノリスからGoへ移していると説明している"
    evidenceUrl: "https://blog.github.com/news-insights/company-news/an-update-on-github-availability/"
  - layer: "データベース"
    name: "MySQL"
    confidence: confirmed
    evidence: "公式の可用性レポート（2026年10月分）が、50台のMySQLプライマリのうち32台をAzureへ移したと報告している"
    evidenceUrl: "https://github.blog/news-insights/company-news/github-availability-report-october-2026/"
  - layer: "検索"
    name: "Elasticsearch"
    confidence: confirmed
    evidence: "CTOの公式ブログ（2026-04-28）が、4月27日の障害をElasticsearchのクラスターの過負荷と説明している"
    evidenceUrl: "https://blog.github.com/news-insights/company-news/an-update-on-github-availability/"
  - layer: "Gitの保存"
    name: "Spokes / Azure Blob Storage"
    confidence: confirmed
    evidence: "公式ブログ（2026-11-05）が、振り分けは従来のSpokesが担い、新しい方式ではpackをAzure Blob Storageに置くと説明している"
    evidenceUrl: "https://github.blog/engineering/architecture-optimization/inside-githubs-new-git-storage-architecture/"
  - layer: "インフラ"
    name: "Microsoft Azure / Kubernetes"
    confidence: confirmed
    evidence: "公式の可用性レポート（2026年11月分）が、Azureの2つのリージョンと、9つのKubernetesクラスターでの運用を説明している"
    evidenceUrl: "https://blog.github.com/news-insights/company-news/github-availability-report-november-2026/"
sources:
  - label: "GitHub公式: Octoverse 2026（2026-10-28）"
    url: "https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/"
    accessedAt: "2026-12-22"
  - label: "GitHub公式: An update on GitHub availability（Vlad Fedorov、2026-04-28）"
    url: "https://blog.github.com/news-insights/company-news/an-update-on-github-availability/"
    accessedAt: "2026-12-22"
  - label: "GitHub公式: The August 17 outage and the work ahead（Vlad Fedorov、2026-08-20）"
    url: "https://github.blog/news-insights/company-news/the-august-17-outage-and-the-work-ahead/"
    accessedAt: "2026-12-22"
  - label: "GitHub公式: 可用性レポート 2026年10月分"
    url: "https://github.blog/news-insights/company-news/github-availability-report-october-2026/"
    accessedAt: "2026-12-22"
  - label: "GitHub公式: 可用性レポート 2026年11月分（2026-12-10）"
    url: "https://blog.github.com/news-insights/company-news/github-availability-report-november-2026/"
    accessedAt: "2026-12-22"
  - label: "GitHub公式: The bridge to agent-scale Git infrastructure（2026-10-21）"
    url: "https://github.blog/engineering/architecture-optimization/the-bridge-to-agent-scale-git-infrastructure/"
    accessedAt: "2026-12-22"
  - label: "GitHub公式: Inside GitHub’s new Git storage architecture（2026-11-05）"
    url: "https://github.blog/engineering/architecture-optimization/inside-githubs-new-git-storage-architecture/"
    accessedAt: "2026-12-22"
  - label: "GitHub公式: Building GitHub with Ruby and Rails（2023-04-06）"
    url: "https://blog.github.com/engineering/architecture-optimization/building-github-with-ruby-and-rails/"
    accessedAt: "2026-12-22"
  - label: "GitHub公式: プルリクエストの数の上限（2026-06-18）"
    url: "https://blog.github.com/open-source/maintainers/how-pull-request-limits-are-cutting-down-the-noise/"
    accessedAt: "2026-12-22"
  - label: "GitHub Changelog: プルリクエストを止める・絞る設定（2026-02-13）"
    url: "https://github.blog/changelog/2026-02-13-new-repository-settings-for-configuring-pull-request-access/"
    accessedAt: "2026-12-22"
  - label: "BleepingComputer: 5月の侵入で盗まれた社内リポジトリは4,300"
    url: "https://bleepingcomputer.com/news/security/github-says-hackers-breached-4-300-internal-repos-in-may-incident"
    accessedAt: "2026-12-22"
  - label: "Mitchell Hashimoto: Ghostty Is Leaving GitHub（2026-04-28）"
    url: "https://mitchellh.com/writing/ghostty-leaving-github"
    accessedAt: "2026-12-22"
  - label: "GitHub公式: 料金ページ"
    url: "https://github.com/pricing"
    accessedAt: "2026-12-22"
  - label: "GitHub Docs: GitHubのプラン"
    url: "https://docs.github.com/ja/get-started/learning-about-github/githubs-plans"
    accessedAt: "2026-12-22"
  - label: "GitHub Changelog: 無料の非公開リポジトリと値下げ（2020-04-14）"
    url: "https://github.blog/changelog/2020-04-14-private-repositories-with-unlimited-collaborators-available-to-all-github-accounts-and-changes-to-github-paid-plans/"
    accessedAt: "2026-12-22"
  - label: "GitHub公式: GitHub Actionsの2026年の料金変更"
    url: "https://github.com/resources/insights/2026-pricing-changes-for-github-actions"
    accessedAt: "2026-12-22"
  - label: "GitHub公式: We Launched（Chris Wanstrath、2008-04-10）"
    url: "https://blog.github.com/news-insights/the-library/we-launched/"
    accessedAt: "2026-12-22"
  - label: "Microsoft公式: GitHubの買収の発表（2018-06-04）"
    url: "https://news.microsoft.com/source/2018/06/04/microsoft-to-acquire-github-for-7-5-billion/"
    accessedAt: "2026-12-22"
  - label: "GeekWire: GitHubのCOO、Kyle Daigle氏への取材（2026-10-09）"
    url: "https://geekwire.com/2026/microsoft-2-5-github-coo-kyle-daigle-on-stitching-the-developer-universe-together/"
    accessedAt: "2026-12-22"
  - label: "Wikipedia: GitHub（創業者と沿革）"
    url: "https://en.wikipedia.org/wiki/GitHub"
    accessedAt: "2026-12-22"
  - label: "Zig公式ブログ: GitHubからCodebergへの移行（2025-11-26、英語）"
    url: "https://ziglang.org/news/migrating-from-github-to-codeberg/"
    accessedAt: "2026-12-23"
  - label: "It's FOSS: GentooがCodebergでの受け付けを開始（2026-02-17、英語）"
    url: "https://itsfoss.com/news/gentoo-github-switch-begins/"
    accessedAt: "2026-12-23"
  - label: "GitHub Changelog: npmで2要素認証を飛ばすトークンでの直接公開が終わる（2026-12-14）"
    url: "https://blog.github.com/changelog/2026-12-14-npm-ending-bypass-2fa-direct-publishing-feb-28-2027-whats-next-ga/"
    accessedAt: "2026-12-23"
incidents:
  - date: "2026-05-20"
    kind: "intrusion"
    via: "改ざんされたVS Codeの拡張機能"
    summary: "社員の端末から侵入され、社内のリポジトリ約4,300件を盗まれた。顧客の組織やリポジトリにあるデータへの影響はなかったとしている。"
    advice: "GitHub Enterprise Serverを自社で動かす会社は、更新の署名を確かめる鍵を入れ替える。"
    sourceUrls:
      - "https://bleepingcomputer.com/news/security/github-says-hackers-breached-4-300-internal-repos-in-may-incident"
upcoming:
  - date: "2027-02-28"
    kind: "ending"
    title: "npmで2要素認証を飛ばす直接公開が終わる"
    summary: "2要素認証を飛ばせるアクセストークンでは、npmのパッケージを直接公開できなくなる。直接公開の権限を持つ該当のトークンは、この日にまとめて失効する予定だ。"
    advice: "自動で公開している人は、CIから公開する「Trusted publishing」か、保守者が1回ずつ承認する方式へ先に移しておく。"
    sourceUrls:
      - "https://blog.github.com/changelog/2026-12-14-npm-ending-bypass-2fa-direct-publishing-feb-28-2027-whats-next-ga/"
---

ソフトウェアを作る人にとって、GitHubは道具というより場所に近い。コードを置き、直したい箇所を示し、ほかの人に見てもらい、自動の検査に通して、世に出す。そのすべてが1つの住所で済む。だから、そこが止まると、世界のあちこちで同時に手が止まる。2026年のGitHubは、その重さを何度も示した。しかも、荷物を運び込む側の顔ぶれが、人だけではなくなった。この記事では、数字、停止、引っ越し、侵入、料金の順に、場所が作り直されていく様子を追う。

## サービス解説

GitHubは、変更の履歴を管理する仕組み「Git」の置き場所に、共同作業のための機能を重ねたサービスだ。中心にあるのが「プルリクエスト」で、変更を取り込んでほしいと申し出て、差分を見ながら話し合い、取り込むかどうかを決める。検査や公開を自動で動かす「GitHub Actions」、課題を並べる「Issues」、ブラウザから使える開発環境「Codespaces」、AIの「Copilot」が、その周りに付いている。Copilotの料金と学習の設定は、[GitHub Copilotの記事](/ja/articles/github-copilot)で扱った。

:::fact
GitHubは、2008年4月10日に正式公開を告知した。創業者は、Tom Preston-Werner氏、Chris Wanstrath氏、P. J. Hyett氏、Scott Chacon氏の4人。Microsoftは2018年6月4日、75億ドル相当の株式での買収に合意したと発表し、同年10月に完了した。GeekWire（2026年10月9日）によれば、2025年8月にMicrosoftのCoreAI部門の下に入り、CEOだったThomas Dohmke氏はその年の末に退いた。
:::

規模は、年に1度の統計「Octoverse」で分かる。2026年版は、伸び方そのものが話題になった。

:::fact
Octoverse 2026（2026年10月28日）によれば、開発者の登録は2億2,500万を超えた。国別では米国3,830万、インド3,200万、中国1,240万、ブラジル1,020万と続き、日本は715万で5番目。9月30日までの1年間で、pushは67億から179億へ、commitは129億から343億へ、取り込まれたプルリクエストは5億3,800万から13億へ増えた。GitHub Actionsのジョブは140億から454億になり、平均すると1秒に約1,440件が動いている。
:::

:::fact
同じ統計で、エージェントが始めたプルリクエストの割合は、2026年3月の17%から9月には40%を超えた。9月だけで1億1,000万件にのぼる。6月以降のcommitのおよそ55%は、作られたばかりのリポジトリへのものだった。
:::

:::guess
この2つを合わせると、増えたのは「みんなで育てる大きなコード」ではなく、「1人とエージェントが新しく作る小さなコード」のほうだと推測される。使う人が増えたというより、1人が起こす操作の数が増えた。場所を貸す側にとっては、同じ収入で運ぶ荷物が増えたことになる。
:::

:::pull
増えたのは、訪れる人の数より、1人が連れてくる働き手の数だとみられる。
:::

::scorecard

## UX分析

当サイトのソースコードもGitHubに置いている。ただし以下は、使い心地の評価ではなく、公式の文書に書かれた設計の変化を読んだものだ。

長いあいだ、GitHubの設計は「参加しやすさ」に寄っていた。誰でも他人のリポジトリを写し取り、直して、申し出ることができる。2026年に加わった機能の多くは、逆の向きを持つ。

- **申し出そのものを止められるようにした**。2026年2月13日から、WikiやIssuesと同じように、リポジトリの設定でプルリクエストを無効にできる。受け付けたまま、出せる人を書き込み権限のある人だけに絞ることもできる。
- **1人が同時に出せる数に上限を付けた**。6月18日に案内された機能で、書き込み権限のない人が開いておけるプルリクエストの数を、リポジトリごとに決められる。エージェントが出したものも、頼んだ人の分として数える。下書きは数えない。
- **信頼した人は例外にできる**。上限を免れる人の一覧を作れる。載せても、書き込みの権限が増えるわけではない。
- **消すのではなく、しまう**。質の低い申し出は、管理者だけが見られる場所へ移す機能を準備していると説明した。削除にしない理由には、法務や規則への対応を挙げている。

:::fact
上限の機能を説明した公式ブログは、背景として、1か月に取り込まれるプルリクエストが、2023年1月の約2,500万件から9,000万件超へ、約3.6倍に増えたことを挙げる。過去に取り込まれた実績やアカウントの年齢で自動的に例外とする仕組みと、多数のリポジトリへ一斉に申し出る人を見つける仕組みは、今後の予定や検討中として紹介されている。
:::

:::guess
申し出を書く手間が、これまでは自然なふるいになっていたとみられる。エージェントが書くなら、その手間はほとんどかからない。一方で、読んで決める手間は人に残ったままだ。数の上限は、失われたふるいを設定項目として作り直す試みと読める。
:::

## 技術構成

::techstack

GitHubの中心は、いまも1つの大きなRailsのアプリケーションだ。

:::fact
公式ブログ（2023年4月6日）は、GitHub.comを200万行近いRuby on Railsのモノリスと紹介し、1,000人を超える技術者が毎日手を入れ、1日に最大20回公開すると書いた。毎週月曜日に、Railsを開発中の最新版へ上げるプルリクエストが自動で作られ、検査を通れば翌日に公開される。
:::

この大きな1つを、使われ方の違うものから順に切り離す作業が、2026年に急いで進められた。きっかけは、見込み違いだった。

:::fact
CTOのVlad Fedorov氏は2026年4月28日の公式ブログで、2025年10月に容量を10倍にする計画を始めたものの、2026年2月には「いまの30倍の規模」を前提に設計し直す必要があると分かった、と書いた。対策として、Webhookの記録をMySQLの外へ移し、ログイン状態の保存や認証の流れを作り直し、GitとActionsをほかの処理から切り離し、性能に響くコードをRubyからGoへ移している。優先順位は「まず可用性、次に容量、その次に新機能」とした。
:::

### 走りながらの引っ越し

建物ごと移る作業も重なった。自前のデータセンターから、親会社Microsoftのクラウド「Azure」への移転である。

:::fact
Fedorov氏の8月20日の投稿によれば、Azureが受け持つ割合は、5月の12%から、全体の負荷の約58%、Gitの操作の約半分にまで上がった。11月分の可用性レポート（12月10日）では、MySQLのプライマリ51台のうち46台がAzureに移り、最後の移転は1月の見込みだ。本体のアプリへの要求の約9割は、米国中部の1つのリージョンが受けている。12月1日からは東部のリージョンにも約1%を流し始め、年末までに読み取りの3割ほどを受け持たせる目標を掲げる。
:::

Gitのデータは、とりわけ動かしにくい。書き込みのたびに、離れた場所にある写しのあいだで合意を取らなければならないからだ。

:::fact
公式ブログ（2026年10月21日）によれば、Gitのリポジトリは、まず写しをAzureへ運び、仕組みを変えるのは着いてからと決めた。多くのリポジトリは5つの写しを持ち、うち2つがAzureにある。離れた地域の写しを待つたびに約25ミリ秒かかって書き込みが遅くなったため、多数決でそろえる単位を、リポジトリ全体から、ブランチなどの「参照」1つずつへ細かくした。社内の試験では、別々の参照への書き込みが3〜4倍さばけるようになった。
:::

### ディスクを捨てる

その先に、保存の仕組みそのものを替える計画がある。5月に始まり、社内では「Project Rubicon」と呼ばれる。

:::fact
公式ブログ（2026年11月5日）によれば、新しい方式で、長く残すものの置き場は2つしかない。Gitのデータの固まりはAzure Blob Storageに置き、どのブランチがどこを指すかは、比べてから書き換える（compare-and-swap）方式の複製された記録で管理する。要求に応えるサーバーは使い捨てで、そのディスクは「いつでも作り直せるキャッシュ」にすぎない。データの整理は、別のサーバーが裏で行う。社内の試験では、1つのリポジトリに5,000のエージェントが同時に取り組み、1秒に7,200回のpushを受けた。いま最も忙しいリポジトリでも、書き込みは1秒に多くて数十回だという。
:::

:::fact
備える理由も示されている。あるリポジトリへの1日の要求は、3月の4,400万回から5月には1億8,100万回に増えた。新しい方式は限られた相手への非公開プレビューの段階で、広い提供は来年の早い時期を予定する。
:::

:::guess
1秒に数十回で足りている場所に、7,200回の備えを置く。いまの混雑への対処というより、使い方が変わるという賭けだとみられる。1つのリポジトリに数人が集まる形から、数千のエージェントが同時に枝を伸ばしては捨てる形へ。そうなるかどうかは、まだ誰にも分からない。
:::

### 止まった日

引っ越しと急増が重なった年に、停止も重なった。

:::fact
いちばん長かったのは8月17日で、7時間47分続いた。Fedorov氏の説明では、利用が過去最高に達したとき、Azureの米国中部のデータセンターにある部品の1つが規模を広げられず、認証の失敗が広がった。失敗した側が何度もやり直したことが、負荷をさらに増やした。8月6日にはActionsの障害もあった。どちらも、コードや設定の変更が原因ではないとしている。投稿は「私たちは皆さんの期待を裏切った」と認め、300万を超えるCPUコアと120ペタバイトを足したと報告した。
:::

:::fact
その後も続いている。可用性レポートに載った障害は、10月が8件、11月が5件。11月11日には、土台のAzure Cosmos DBの停止で、約340万件のActionsの実行が待ち状態のまま動かなくなった。4月23日には、別の種類の事故もあった。複数の変更をまとめて取り込む「マージキュー」の不具合で、先に入った変更が取り消され、658のリポジトリと2,092件のプルリクエストに影響した。データは失われていないが、既定のブランチが誤った状態のまま残り、自動では直しきれないものもあったという。
:::

離れることを決めた人もいる。

:::fact
ターミナル「[Ghostty](/ja/articles/ghostty)」の作者Mitchell Hashimoto氏は4月28日、プロジェクトをGitHubから移すと発表した。障害で仕事が止まった日に印を付ける日記を続けたところ、「ほとんど毎日に×が付いた」という。移転先はこの時点では示さず、GitHubには読み取り専用の写しを残すとした。
:::

:::fact
先に動いたのは、プログラミング言語のZigだ。2025年11月26日の公式ブログで、開発の場所を非営利の「Codeberg」へ移したと発表した。理由に挙げたのは、Actionsの不具合が放置されて自動テストが滞ることと、CopilotにIssueを書かせる機能の押し出しが、AIの利用を認めないZigの規約への違反を増やすことだ。GitHubのリポジトリは読み取り専用で残し、寄付もGitHub Sponsorsから別の窓口へ移すよう支援者に頼んでいる。

Linuxディストリビューションの「Gentoo」も2026年2月16日、Codebergでプルリクエストを受け付け始めた。It's FOSSによれば、理由は「リポジトリにCopilotを使わせようとする試みが続いていること」だという。
:::

:::guess
毎月の障害を、原因と影響の数まで含めて公開する姿勢は、頼る側にとって助けになる。ただし、報告が詳しいことと、止まらないことは別だ。本体の要求の9割が1つの地域に集まっているあいだは、土台のAzureが揺れれば一緒に揺れる。2つ目の地域がどれだけ早く育つかが、2027年の安定を左右するとみられる。
:::

### 盗まれた日

:::fact
BleepingComputerによれば、GitHubは2026年5月20日、社内のリポジトリが盗み出されたと公表した。社員のノートPCに、改ざんされた「Nx Console」というVS Codeの拡張機能が入り、GitHubのコマンドラインの道具が使う認証の鍵を奪われた。拡張機能の改ざんは、TanStackのnpmパッケージを狙った供給網への攻撃から連鎖したものだ。当初は約3,800とした数を、12月に約4,300へ改めた。攻撃者は、11の社内リポジトリで自動処理を動かし、秘密の値を抜き出していた。
:::

:::fact
npmも、GitHubが運営している。供給網への攻撃の多くは、盗んだ鍵で偽の版を公開するところから始まる。GitHubは12月14日、2要素認証を飛ばせるアクセストークンでの直接の公開を、2027年2月28日を目標に終えると告知した。該当するトークンは、この日に自動で失効する。CIから鍵を置かずに公開する「Trusted publishing」、保守者が1回ずつ2要素認証で承認する方式、2要素認証を通した直接の公開は、引き続き使える。
:::

:::fact
GitHubの最高情報セキュリティ責任者Alexis Wales氏は、顧客の組織やリポジトリにあるデータへの影響はなかったとしている。会社は、自社のサーバーに置く製品「GitHub Enterprise Server」の更新に使う署名の鍵を無効にした。
:::

:::guess
入口になったのは、開発者が日ごろ使う拡張機能と、手元に置かれた鍵だった。世界中の供給網を見張る立場の会社でも、同じ道から入られる。利用する側が学べるのは、鍵の期限を短くし、できることを絞っておくことだろう。盗まれないことより、盗まれたあとに何ができないかのほうが、確かめやすい。
:::

## ビジネスモデル

GitHubの収入は、組織が払う1人あたりの月額、使った分だけかかる計算と保存の料金、そしてCopilotから成る。個人が無料で使える範囲は、段階を踏んで広がってきた。

:::fact
2020年4月14日の変更で、無料のアカウントでも、非公開のリポジトリを人数の制限なく使えるようになった。同時に、Teamは1人月9ドルから4ドルへ、Proは月7ドルから4ドルへ下がった。
:::

:::fact
2026年12月22日に確認した料金ページとドキュメントでは、次のとおり。

| プラン | 料金（1人・月） | Actionsの無料枠（非公開リポジトリ、月） | Packagesの保存 |
|---|---|---|---|
| Free | 0ドル | 2,000分 | 500MB |
| Team | 4ドル | 3,000分 | 2GB |
| Enterprise | 21ドル | 50,000分 | 50GB |

Enterpriseには、SAMLによるシングルサインオン、監査記録のAPI、データを置く地域の指定、99.9%の稼働の約束が付く。個人向けのProは3,000分と2GBを含む。
:::

### 値下げと、消えなかった予告

:::fact
GitHubは2025年12月、Actionsの料金を2026年に変えると予告した。GitHubが用意する実行環境は、2026年1月1日から最大39%下げる。新しい単価には、1分0.002ドルの「プラットフォーム料金」が含まれている。同じ0.002ドルを、利用者が自分で用意した実行環境（セルフホストランナー）にも3月1日からかける予定だったが、やり方を考え直す時間を取るとして、すぐに先送りした。説明のページに新しい日付はない。公開リポジトリでの利用は無料のままだ。
:::

:::guess
先送りされた料金は、GitHubの悩みをよく表している。計算を利用者の機械でまかなっても、順番待ちを管理し、記録を残し、結果を画面に出す仕事はGitHubの側に残る。エージェントがその回数を押し上げるなら、「人数」で決まる料金と「回数」で増える費用のずれは広がる。取り下げではなく先送りという言葉が選ばれたのは、いずれ別の形で戻ってくるからだと推測されるが、会社はそう発表していない。
:::

:::fact
COOのKyle Daigle氏はGeekWireの取材に、エージェントからの利用を「根本的に別の種類の負荷」として扱い、人とは分けてAPIを広げるべきだと話した。GitHubは「作って確かめる必要があるものすべての店」になりつつある、とも述べている。同氏は2026年1月から、Microsoftの開発者向けの最高マーケティング責任者も兼ねる。
:::

## 同じ場所に集まることの値段

GitHubが強いのは、機能が優れているからだけではない。コードも、人も、検査も、履歴も同じ場所にあるからだ。[Vercel](/ja/articles/vercel)や[Cloudflare](/ja/articles/cloudflare)のような公開先も、GitHubへのpushを合図に動く。エージェントにとっても事情は同じで、仕事の材料と確かめる手段が1か所にそろっている。集まるほど便利になり、便利になるほど集まる。

その裏返しが、2026年に目立った。止まれば全員が止まり、社内に入られれば、影響の範囲を全員が気にする。会社が示した優先順位は、可用性、容量、新機能の順だった。守れているかどうかは、毎月の報告で確かめられる。

使う側にできる備えは、地味なものだ。Gitは、もともと全員の手元に完全な履歴が残る仕組みである。失って困るのは、コードよりも、そこにしかないもののほうだ。課題のやり取り、検査の手順、公開の鍵。GitHubが止まった日に、何なら続けられて、何が止まるのか。一度書き出してみると、自分が場所を借りているのか、場所に住んでいるのかが分かる。
