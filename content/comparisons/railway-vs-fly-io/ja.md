---
title: "RailwayとFly.ioの比較 — 使った分だけ払う部屋か、借りた大きさで払う機械か"
description: "アプリをサーバーごと預けて動かすRailwayとFly.ioを、公式の料金ページとドキュメントから比べる。小さなアプリを1か月動かしたときの費用、請求額に上限をつけられるか、アクセスがないときに眠らせる仕組み、東京に置けるか、データベースのバックアップ、2024年と2026年の障害。どちらが向くかを条件ごとに分けて書く（2026年12月23日時点）。"
lead: "どちらも、プログラムを渡せば動かしてくれるクラウドだ。始めてみると、料金の数え方が正反対なことに気づく。Railwayは、アプリが実際に使ったメモリとCPUの量を数える。Fly.ioは、借りた機械の大きさと、動いていた時間を数える。もう一つ、使いすぎたときの止まり方も逆を向いている。"
slugA: "railway"
slugB: "fly-io"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
sources:
  - label: "Railway公式: 料金ページ"
    url: "https://railway.com/pricing"
    accessedAt: "2026-12-21"
  - label: "Railway公式ドキュメント: Pricing Plans（プランごとの上限と従量単価）"
    url: "https://docs.railway.com/pricing/plans"
    accessedAt: "2026-12-23"
  - label: "Railway公式ドキュメント: Cost Control（利用額の上限）"
    url: "https://docs.railway.com/pricing/cost-control"
    accessedAt: "2026-12-23"
  - label: "Railway公式ガイド: Serverlessで待機中の費用を減らす"
    url: "https://railway.com/guides/cut-idle-costs-serverless.md"
    accessedAt: "2026-12-23"
  - label: "Railway公式ガイド: Production Postgres on Railway in 2026"
    url: "https://railway.com/guides/guide-production-postgres-on-railway.md"
    accessedAt: "2026-12-23"
  - label: "Railway公式ドキュメント: Regions"
    url: "https://docs.railway.com/deployments/regions"
    accessedAt: "2026-12-23"
  - label: "Railway公式ブログ: Incident Report: May 19, 2026 - GCP Account Suspension"
    url: "https://blog.railway.com/p/incident-report-may-19-2026-gcp-account-outage"
    accessedAt: "2026-09-28"
  - label: "Railway公式ブログ: Preliminary Report: Oct 21st Security Incident（2026-10-22）"
    url: "https://blog.railway.com/p/preliminary-report-october-security-incident"
    accessedAt: "2026-12-21"
  - label: "Fly.io公式ドキュメント: Pricing（プラン・単価・サポート）"
    url: "https://docs.fly.io/about/pricing"
    accessedAt: "2026-12-23"
  - label: "Fly.io公式ドキュメント: Cost Management（利用額の通知）"
    url: "https://docs.fly.io/about/cost-management"
    accessedAt: "2026-12-23"
  - label: "Fly.ioコミュニティ: New Team plan, and Pay As You Go is now Developer（2026-12-16）"
    url: "https://community.fly.io/t/new-team-plan-and-pay-as-you-go-is-now-developer/29354"
    accessedAt: "2026-12-23"
  - label: "Fly.io公式ドキュメント: Managed Postgres"
    url: "https://docs.fly.io/postgres/index.md"
    accessedAt: "2026-12-23"
  - label: "Fly.io公式ドキュメント: Regions"
    url: "https://docs.fly.io/reference/regions"
    accessedAt: "2026-10-06"
  - label: "Fly.io公式ブログ: Corrosion（2025-10-22）"
    url: "https://fly.io/blog/corrosion/"
    accessedAt: "2026-10-06"
  - label: "Fly.io公式: Infra Log（2026年10月の障害記録）"
    url: "https://fly.io/infra-log/"
    accessedAt: "2026-12-21"
---

[Railway](/ja/articles/railway)と[Fly.io](/ja/articles/fly-io)は、Webアプリやそのデータベースを、サーバーの設定をほとんどせずに動かせるクラウドだ。画面だけのサイトなら[VercelやCloudflare](/ja/compare/vercel-vs-cloudflare)で足りるが、ずっと動き続けるプログラムや、裏で処理を回す仕組みが要ると、この2つが候補に入ってくる。

この記事は、両社の料金ページとドキュメントを読んで、2026年12月23日にまとめた。金額は米ドルで、税は含めない。Fly.ioの単価は米国東部のもので、ほかの地域では少し高くなる。

## 触ってみたときの違い

Railwayは、GitHubのリポジトリを選ぶと、中身を見て組み立て方を決め、動かすところまで進む。画面には、アプリとデータベースが線でつながった図が1枚あり、そこが操作の入口になる。Fly.ioは、手元の端末に入れたコマンドから始まる。`fly launch`が設定ファイルを作り、アプリを小さな仮想マシンとして、選んだ地域に置く。

| | Railway | Fly.io |
| --- | --- | --- |
| 入口 | ブラウザの画面 | 端末のコマンド |
| アプリの置き方 | 容器（コンテナ）。大きさは自動で伸び縮みする | 仮想マシン。大きさは自分で選ぶ |
| 選べる地域 | 4つ（米国の西と東、オランダ、シンガポール） | 17。東京もある |
| 自前のサーバー | 2024年から移行。Google Cloudは予備に回す計画 | 最初から自社のハードウェア |

日本の利用者に使ってもらうアプリで、返事の速さを気にするなら、東京に置けるかどうかは効いてくる。Railwayで日本からいちばん近いのはシンガポールになる。

## 毎月の料金

| | Railway | Fly.io |
| --- | --- | --- |
| 無料 | 毎月5ドル分。1サービスあたりメモリ0.5GBまで | 毎月5ドル分。仮想マシン3台まで。カードの登録が要る |
| 個人向け | Hobby：月5ドル。5ドル分の利用を含む | Developer：月額なし。使った分だけ |
| 仕事向け | Pro：月20ドル。20ドル分の利用を含む | Team：月250ドル。150ドル分の利用とサポートを含む |
| メモリ | 使った量に対して、1GBあたり月10ドル | 仮想マシンの大きさに含む。追加は1GBあたり月6ドル |
| CPU | 使った量に対して、1個あたり月20ドル | 仮想マシンの大きさに含む |
| データの保存 | 1GBあたり月0.15ドル | 1GBあたり月0.15ドル |
| 外へ送る通信 | 1GBあたり0.05ドル | 北米と欧州は0.02ドル、アジア太平洋は0.04ドル |

当サイトの計算で、小さなアプリを1か月動かし続けた場合を並べると、こうなる。CPUはほとんど使わないものとした。

| 実際に使うメモリ | Railway | Fly.io（余裕を見て選ぶ大きさ） |
| --- | --- | --- |
| 150MB | 約1.5ドル | 2.19ドル（256MB） |
| 400MB | 約4ドル | 3.69ドル（512MB） |
| 800MB | 約8ドル | 6.70ドル（1GB） |

:::guess
メモリをあまり使わないアプリはRailwayが、いつも一定の量を使うアプリはFly.ioが、少し安くなりやすいとみられる。ただ、この大きさでは差は月に1ドル前後で、両社とも毎月5ドル分は無料か、月額に含まれている。小さいうちは、料金より手になじむほうを選んでかまわない。差が開くのは、通信量が多いときと、データベースを足したときだ。
:::

## 使いすぎたとき、止まるか、続くか

:::fact
Railwayは、請求の1周期あたりの上限額を自分で決められる。上限の75%、90%、100%でメールが届き、100%に達すると、動かしているものをすべて止める。止めずにメールだけ受け取る設定もある。
:::

:::fact
Fly.ioには、利用額で止める仕組みがない。決めた額の90%と100%でメールを受け取ることはできるが、公式ドキュメントは「知らせるだけで、何も止めない」と書く。無料のFreeプランで5ドルを超えると、自動でDeveloperに移り、その月の分全体が通常の単価で請求される。
:::

:::pull
Railwayは、決めた額でアプリを止められる。Fly.ioは、知らせるだけで止めない。
:::

個人の実験なら、止まるほうが安心できる。お客が使っているアプリなら、止まらないほうがいい。Railwayの上限は、お金を守る代わりに、アプリを丸ごと止める仕組みだということも覚えておきたい。

## 使っていない時間を、眠らせる

どちらも、アクセスがない間はアプリを止めて、費用を減らせる。

:::fact
Railwayでは、外向きの通信が10分間なければ止まり、次のアクセスで起きる。データベースにつないだままの接続や、使っている部品が勝手に送る統計の通信も「外向き」に数えるので、眠らないアプリは多い。起きるときの最初の1回は遅く、エラー（502）が返ることもあると、公式のガイドが書いている。
:::

Fly.ioの仮想マシンは、アクセスがなければ止まり、届けば起きるように設定できる。止まっている間も、置いてあるプログラムの大きさに応じて、1GBあたり月0.15ドルがかかる。どちらの場合も、データベースは眠らせずに動かし続ける前提で考えたほうがいい。

## データベースを、誰が見てくれるか

| | Railway | Fly.io |
| --- | --- | --- |
| PostgreSQLの料金 | アプリと同じく、使ったメモリとCPUの分 | 小さな開発用が月4ドル。本番用は月38ドルから、保存は1GBあたり月0.28ドル |
| 自動のバックアップ | Proプラン（月20ドル）で使える。毎日の分は6日残る | 本番用のプランに含まれる |
| 好きな時点に戻す | Proプランで、約4週間前まで | 公式の説明を確認できていない |
| 予備機への切り替え | 自分で構成を切り替えて使う | 本番用のプランに含まれる |

:::guess
Railwayのデータベースは安く始められるが、守りを固める作業は利用者に残る。Fly.ioは、月38ドルを払うと、その作業ごと引き受けてくれる。HobbyのままRailwayに大事なデータを置くと、自動のバックアップがない状態になるので、書き出しを自分で用意するか、Proに上げるかを、公開の前に決めておくのがよいとみられる。データベースだけを[Neon](/ja/articles/neon)や[Supabase](/ja/articles/supabase)に分ける形も選べる。
:::

## 起きた障害

:::fact
Railwayでは、2026年5月19日、Google Cloudが自動の処理でRailwayのアカウントを誤って止め、自社のサーバーで動いていたアプリまで、全地域で届かなくなった。戻るまで約10時間かかった。10月には、組み立て用の基盤に侵入され、最大で全体の1.85%の作業場所で、保存していた環境変数が読まれた可能性がある。
:::

:::fact
Fly.ioでは、2024年9月1日、設定の変更をきっかけに、アクセスを受け付ける部分が全地域で一斉に固まった。会社は「経験した中で最悪の障害」と書いている。日々の障害も公開していて、2026年10月分だけで、証明書の期限切れや、新しい仮想マシンを受け付けなくなった件などが並ぶ。
:::

どちらも、原因まで自分で公表している。外から見えるのは、大きな障害を避けられた会社ではなく、書いて残す会社かどうかの違いだ。APIの鍵のような秘密の値を預けるなら、使える範囲と金額を絞った鍵を使い、漏れたときに作り直せるようにしておきたい。

## どう選ぶか

- **はじめてサーバーで動くアプリを公開する**。Railwayになる。画面の中で、アプリとデータベースが一度にそろう。
- **請求額の上限を決めておきたい**。止める仕組みがあるのはRailwayだけだ。
- **日本の利用者に速く返したい。何か国かに分けて置きたい**。東京を含む17の地域から選べるFly.ioになる。
- **通信量が多い**。1GBあたりの単価は、北米と欧州ではRailwayの半分以下、アジア太平洋でも2割安い。
- **データベースの運用まで任せたい**。Fly.ioの本番用プランか、データベース専門のサービスを組み合わせる。
- **AIのエージェントに、使い捨ての作業場所を渡したい**。Fly.ioのSpritesが先に形になっている。Railwayも2026年12月にSandboxesを出した。
- **月額を固定したい**。どちらも使った分の料金なので、[Render](/ja/articles/render)の固定の料金とも比べたい（[RailwayとRenderの比較](/ja/compare/railway-vs-render)）。

両方とも、毎月5ドル分までなら無料で試せる。小さなアプリを1週間ずつ動かして、請求の画面を見比べてほしい。何にいくらかかったのかを、自分の言葉で説明できるほうが、長く付き合える。
