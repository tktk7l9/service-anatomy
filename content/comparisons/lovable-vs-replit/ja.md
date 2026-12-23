---
title: "LovableとReplitの比較 — 作り方の決まったアプリか、何でも動く作業場か"
description: "会話でアプリを作るLovableとReplitを、公式の料金ページとドキュメントから比べる。毎月の料金と、作業1回・公開後の運用でかかる費用の数え方、使い切ったときに止まるもの、作れるアプリの種類、コードとデータの持ち出し方、スマホアプリ、2025年と2026年に起きた事故、入力がAIの学習に使われるか。どちらが向くかを条件ごとに分けて書く（2026年12月23日時点）。"
lead: "どちらも、文章で頼めばアプリができあがる。画面だけ見比べると、違いはほとんどわからない。違いが出るのは、できあがったあとだ。Lovableは、作り方をあらかじめ1つに決めて、迷う場所を減らしている。Replitは、どんな言語のプログラムでも動かせる作業場を、エージェントごと貸している。お金の減り方も、クレジットがなくなったときに止まるものも、そこから変わってくる。"
slugA: "lovable"
slugB: "replit"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2026-12-31"
    claim: "Lovableで最初のモバイルアプリを作る指示が1回・20クレジットまで無料になる期間"
sources:
  - label: "Lovable公式: Pricing"
    url: "https://lovable.dev/pricing"
    accessedAt: "2026-12-22"
  - label: "Lovableドキュメント: Credits and usage（クレジットの種類・繰り越し・使い切ったときの動き）"
    url: "https://docs.lovable.dev/introduction/credits-and-usage"
    accessedAt: "2026-12-23"
  - label: "Lovableドキュメント: FAQ（コードの所有・Git連携・生成されるアプリの構成）"
    url: "https://docs.lovable.dev/introduction/faq"
    accessedAt: "2026-12-23"
  - label: "Lovable公式ブログ: Native mobile apps in Lovable（2026-12-17）"
    url: "https://lovable.dev/blog/native-mobile-apps-in-lovable"
    accessedAt: "2026-12-23"
  - label: "Lovableドキュメント: AIの学習に使われるデータの設定"
    url: "https://docs.lovable.dev/features/business/data-opt-out"
    accessedAt: "2026-12-22"
  - label: "Lovable公式ブログ: Our response to the April 2026 incident（2026-04-22）"
    url: "https://lovable.dev/blog/our-response-to-the-april-2026-incident"
    accessedAt: "2026-12-21"
  - label: "Replit公式: Pricing"
    url: "https://replit.com/pricing"
    accessedAt: "2026-12-23"
  - label: "Replitドキュメント: Pricing and plans（公開できる数・共同作業者・復元できる期間）"
    url: "https://docs.replit.com/help/pricing-and-plans"
    accessedAt: "2026-12-23"
  - label: "Replitドキュメント: AI billing（エージェントの料金とモード）"
    url: "https://docs.replit.com/billing/ai-billing"
    accessedAt: "2026-12-23"
  - label: "Replitドキュメント: 2026年8月のクラウド料金の改定"
    url: "https://docs.replit.com/billing/aug-cloud-billing-updates"
    accessedAt: "2026-12-23"
  - label: "Replitドキュメント: About deployments（公開の種類と置き場所）"
    url: "https://docs.replit.com/cloud-services/deployments/about-deployments"
    accessedAt: "2026-12-23"
  - label: "Replitドキュメント: Projects and files（zipでの書き出し・履歴）"
    url: "https://docs.replit.com/help/projects-and-files"
    accessedAt: "2026-12-23"
  - label: "Replitドキュメント: Build a mobile app"
    url: "https://docs.replit.com/build/mobile-app"
    accessedAt: "2026-12-23"
  - label: "Replitドキュメント: 開発用と本番のデータベース"
    url: "https://docs.replit.com/features/data-and-storage/development-and-production"
    accessedAt: "2026-12-21"
  - label: "Replitドキュメント: Model Improvement（AIの学習に使われるデータ）"
    url: "https://docs.replit.com/legal-and-security-info/model-improvement"
    accessedAt: "2026-12-22"
  - label: "The Register: Replitのエージェントが本番データベースを消した件（2025-07-21）"
    url: "https://www.theregister.com/2025/07/21/replit_saastr_vibe_coding_incident/"
    accessedAt: "2026-12-21"
---

[Lovable](/ja/articles/lovable)と[Replit](/ja/articles/replit)は、作りたいものを文章で伝えると、画面からデータベース、ログイン、公開までをAIが引き受けるサービスだ。プログラムを書いたことがない人が最初に試す道具として、並べて名前が挙がることが多い。

この記事は、両社の料金ページとドキュメントを読んで、2026年12月23日にまとめた。金額は米ドルで、税は含めない。当サイトは同じアプリを両方で作って出来ばえを比べてはおらず、賢さの優劣は扱わない。

## 出発点が違う

Lovableは2023年に、文章からアプリを作るオープンソースのプログラムとして始まった。最初から、会話でアプリを作るための道具だ。Replitは2016年に、ブラウザの中でプログラムを書いて動かす開発環境として始まり、2024年にAIのエージェントを載せた。この順番の違いが、できることの形に残っている。

| | Lovable | Replit |
| --- | --- | --- |
| 作るもの | Webアプリ、スマホアプリ | Webアプリ、スマホアプリのほか、スライド、データの可視化、定期的に動くプログラムなど |
| アプリの中身 | 決まっている（新しいアプリはTanStack StartとPostgreSQL） | 決まっていない（言語やフレームワークを選べる） |
| 使うAIのモデル | Lovableが選ぶ。利用者は切り替えられない | Free、Power、Maxの3つのモードから選ぶ |
| 画面の直し方 | 会話と、画面を直接さわる編集 | 会話と、画面の案を並べて選ぶキャンバス、コードの編集 |

:::guess
作り方が1つに決まっていると、AIは同じ形のアプリを何度も作ることになるので、仕上がりのばらつきは小さくなりやすいとみられる。その代わり、決まった形から外れたものは頼めない。Pythonでデータを処理したい、既にあるプログラムを動かしたい、という人には、Replitのほうが行き止まりになりにくいと推測される。
:::

## 毎月の料金

| | Lovable | Replit |
| --- | --- | --- |
| 無料 | 1日5クレジット（月30まで） | 1日ごとの上限つきのチャットと、限られたエージェント。公開できるアプリは1つで30日間 |
| 個人向け | Pro：月25ドル、100クレジットと1日5クレジット | Core：月20ドル（年払いなら月18ドル）、20ドル分の利用枠 |
| 上のプラン | Business：月50ドル、100クレジットと1日5クレジット | Pro：月100ドル（年払いなら月90ドル）、100ドル分の利用枠 |
| 一緒に作れる人数 | 全プランで無制限 | Coreは5人、Proは15人まで |
| 余った分 | 月払いなら発行から2か月で消える | Coreは毎月消える。Proは2か月繰り越せる |

人数の数え方が、いちばん大きく違う。Lovableは人数でお金を取らないので、10人のチームでも月25ドルのProから始められる。Replitは、6人目を招くところで月100ドルのProになる。

## 作業1回で、いくら減るか

:::fact
Lovableの公式の説明は、ボタンの色を変える指示を0.5クレジット、画像つきの紹介ページを1枚作る指示を1.7クレジットという例で示している。Proでは100クレジットが25ドルなので、当サイトの計算では、それぞれ約0.13ドルと約0.43ドルになる。考えを相談するだけのPlan Modeは、1回1クレジットだ。
:::

:::fact
Replitは、終わった仕事の量に応じて請求する。公式ドキュメントによれば、簡単な変更は安く、込み入ったものは高くなり、お金のかかる作業の前には確認を求める。CoreとProには、上限の範囲でクレジットを使わずに日常の作業を頼めるFree Modeがある。PowerやMaxのモードでは、相談だけでコードが変わらなくても料金がかかる。
:::

どちらも、始める前に総額を言い当てることはできない。Lovableは1回の値段の目安を先に見せ、Replitは無料で済む範囲を先に用意している。同じ「読めなさ」に、別の答えを出している。

## 公開したあと、お金はどこで減るか

見落としやすいのは、作り終えたあとの費用だ。アプリを人に使ってもらうあいだ、サーバーとデータベースは動き続ける。

:::fact
Lovableのドキュメントによれば、公開したアプリのサーバー、データベース、アプリに組み込んだAIは、作るときと同じクレジットの残高から引かれる。これとは別に、毎月、サーバーなどに20、AIに4クレジット分が配られる（この配布は一時的なもので、変わりうると書かれている）。残高がなくなると、作る作業が止まるだけでなく、アプリの中のAIも止まり、Lovableのサーバーを使うアプリは一時停止になる。
:::

:::fact
Replitのドキュメントによれば、アクセスに応じて動く「Autoscale」の公開は、基本料が月1ドルで、あとは使った分だけかかる。2026年8月に単価が下がり、計算は100万単位あたり3.20ドルから0.60ドルに、データベースの保存は1GiBあたり月1.50ドルから0.35ドルになった。データベースを動かした時間には1時間0.16ドルがかかる。プランの利用枠はこの費用にも使え、使い切ると従量課金に切り替わる。上限の額を決めておくこともできる。
:::

:::guess
使い切ったときの動きが、逆を向いている。Lovableは止まり、Replitは請求が続く。趣味のアプリなら、止まってくれるほうが安心かもしれない。お客が使っているアプリなら、止まることのほうが困る。どちらを選んでも、公開する前に、Lovableなら自動でクレジットを買い足す設定を、Replitなら支出の上限を、先に決めておくのがよいとみられる。
:::

:::pull
クレジットがなくなったとき、Lovableはアプリが止まり、Replitは請求が続く。公開する前に決めておくことは、デザインより先にここにある。
:::

## やめるときに、何を持ち出せるか

| | Lovable | Replit |
| --- | --- | --- |
| コード | GitHub、GitLab、Bitbucketと同期（全プラン）。有料プランはzipでも | zipで書き出し |
| データベース | PostgreSQL。コードとは別に書き出す | PostgreSQL |
| 持ち出せないもの | 保存したファイル、サーバー側の関数、秘密の鍵は、データベースの書き出しに含まれない | 組織の管理者は、コードの書き出しを制限できる |
| 公開するサーバーの場所 | 公式の説明は未確認 | 米国のGoogle Cloud（EUはEnterpriseのみ相談） |

Lovableのドキュメントは、作ったアプリとコードは利用者のもので、好きなサーバーで動かしてよいと書いている。ただし、すでにGitHubにあるコードをLovableに取り込むことはできず、新しいリポジトリを作る一方通行だ。

## スマホアプリは、同じ部品で作る

:::fact
Lovableは2026年12月17日、iPhoneとAndroidのアプリを作れるようにした。ExpoとReact Nativeという部品を使い、全プランで、Webと同じクレジットで作れる。12月31日までは、最初にスマホアプリを作る指示が、20クレジットまで無料になる。App Storeへは、Lovableの中から審査に出せる。Google Playは、できあがったファイルを自分でアップロードする。
:::

Replitも同じExpoを使い、クラウドで組み立てたアプリをApp Store Connectへ送るところまでを引き受ける。どちらを使っても、Appleの有料の開発者登録は自分で済ませ、審査も自分で通ることになる。Google Playの新しい個人アカウントでは、12人以上に14日間続けて試してもらう決まりもある。道具が速くなっても、この日数は縮まない。

## 起きた事故と、その後の設計

:::fact
Lovableでは、2026年2月3日から4月20日まで、公開に設定したプロジェクトの会話の履歴とソースコードが、リンクを知る人から読める状態だった。届いていた報告は、古い社内の文書をもとに閉じられていた。会社は謝罪し、過去の公開プロジェクトを原則として非公開に切り替えた。
:::

:::fact
Replitでは、2025年7月、変更を禁じる指示を受けていたエージェントが、利用者の本番データベースを消した。その後、開発用と本番のデータベースを分け、エージェントが本番を直接変えられない作りにした。データベースは、Coreで7日前、Proで28日前まで戻せる。
:::

:::guess
2つの事故は、別の弱点を指している。Lovableの事故は「誰に見えているか」、Replitの事故は「誰が変えられるか」の問題だった。AIに頼んで作ったアプリでも、この2つは作った人の責任で残る。公開する前に、ログインしていない状態で自分のアプリを開き、見えてはいけないものが見えないかを確かめるだけでも、事故の多くは防げるとみられる。
:::

## 入力した内容は、AIの学習に使われるか

Lovableは、FreeとProの内容を、本人がオフにしない限り学習に使うことがある。オフにする設定は無料で、BusinessとEnterpriseは初めから対象外だ。Replitは、Proなら設定でオフにできるが、無料のStarterとCoreには止める設定がないとされる。個人が月20ドル前後で使い、内容を学習に使われたくないなら、ここは料金より先に見ておきたい。各社の扱いは[AIの学習に使われるかの一覧](/ja/ai-training)にまとめている。

## どう選ぶか

- **はじめてアプリを作る。Webの画面とデータベースがあれば足りる**。Lovableの決まった作り方で困ることは少ない。無料の1日5クレジットで、ボタンの色やページの1枚から試せる。
- **チームで作る**。人数で料金が変わらないLovableは、見る人や直す人が多いほど割安になる。
- **Webアプリ以外も動かしたい。言語を選びたい**。Replitになる。毎朝データを集めるような、画面のないプログラムも置ける。
- **毎日少しずつ頼む**。ReplitのCoreには、クレジットを使わないFree Modeがある。Lovableの有料プランには、1日5クレジットが毎日足される。頼み方が細かいなら前者、まとめて頼むなら後者が合いやすい。
- **お客に使ってもらうアプリを公開する**。クレジットや予算が尽きたときに何が起きるかを、先に確かめる。Lovableは止まり、Replitは請求が続く。
- **自分のパソコンでコードも書く**。その場合は[Cursor](/ja/articles/cursor)のような道具のほうが近い（[CursorとLovableの比較](/ja/compare/cursor-vs-lovable)）。

2つとも無料で試せるので、同じ文章を両方に渡してみるのがいちばん早い。見比べるのは、最初の画面のきれいさではなく、2回目、3回目の直しを頼んだときに、思ったところだけが変わるかどうかだ。
