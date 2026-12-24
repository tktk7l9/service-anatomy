import type { CategoryId } from "@/engine/articles/taxonomy";

// UI クロームの文言のみ（記事本文は content/articles/ 側の ja.md / en.md に持つ）。
// この ja が辞書の形を定義し、en は Dictionary 型で同形を強制される。
const ja = {
  meta: {
    siteName: "Service Anatomy",
    title: "Service Anatomy — 人気サービスを解剖する",
    description:
      "国内外の人気サービスを1記事ずつ取り上げ、サービス解説・UX分析・技術構成・ビジネスモデルの4面から公開情報ベースで読み解く分析マガジン。",
  },
  nav: {
    home: "記事一覧",
    tech: "技術データベース",
    compare: "比較解剖",
    about: "このサイトについて",
    switchLocale: "English",
    rss: "RSS",
    menu: "メニュー",
    skipToContent: "本文へ移動",
  },
  home: {
    tagline: "人気サービスを、解剖する。",
    lead: "国内外の気になるサービスを1本ずつ取り上げ、プロダクト・UX・技術構成・ビジネスモデルの4面から読み解く分析マガジン。",
    featured: "最新の解剖",
    recent: "最近の解剖",
    viewAll: "すべての解剖記事を見る（{count}本）",
    empty: "記事を準備中です。",
    aiTrainingLink: "入力した内容がAIの学習に使われるかを、サービス別に見る",
    pricesLink: "使い続けるといくらかかるかを、サービス別に見る",
    cancellationLink: "やめたあと、いつまで使えるかを、サービス別に見る",
    incidentsLink: "使っているサービスで情報の漏えいがなかったかを調べる",
    upcomingLink: "これから変わる料金や規約、終わるサービスを日付順に見る",
  },
  article: {
    toc: "目次",
    sources: "出典・参照",
    published: "公開",
    updated: "更新",
    lastVerified: "最終確認",
    visitService: "公式サイト",
    affiliateAria: "{service} の提携リンク（PR）",
    affiliatePr: "PR",
    affiliateNotice: "この記事には広告（アフィリエイトリンク）が含まれます。",
    affiliateNoticeLink: "広告・アフィリエイトについて",
    affiliateCta: "{service} を無料で試す",
    affiliateNewTab: "新しいタブで開きます",
    affiliateNote:
      "PR：運営者は {program} に参加しており、このリンク経由で申し込むと紹介料を受け取ることがあります。紹介料の有無は解剖スコアや記事の内容に影響しません。",
    vendor: "運営",
    origin: "発祥",
    tagsLabel: "タグ",
    scoresTitle: "解剖スコア",
    scoresNote: "編集部による主観的評価（5点満点）",
    scoreOverall: "総合",
    scoreAxes: {
      product: "プロダクト",
      ux: "UX",
      tech: "技術",
      business: "ビジネス",
    },
    techStackTitle: "技術構成",
    techStackNote: "公開情報からの推定を含みます。確度ラベルを参照してください。",
    techStackHeaders: {
      layer: "レイヤー",
      name: "技術",
      confidence: "確度",
      evidence: "根拠",
    },
    confidence: {
      confirmed: "確認済み",
      likely: "有力",
      speculative: "推測",
    },
    callouts: {
      fact: "事実",
      guess: "推測",
    },
    // Name of the scrollable region around each table in the body ({n} = table number).
    tableRegion: "表 {n}",
    accessedAt: "閲覧日",
    related: "関連する解剖",
    comparisons: "この記事を含む比較解剖",
    comparedWith: "比較相手",
    revisionsTitle: "定点観測",
    revisionsNote: "過去の解剖スコアからの推移。noteに変更点の根拠を記す時系列データ。",
    revisionsCurrent: "現在",
    disclaimer:
      "本記事は非公式の分析です。公開情報に基づく執筆時点の内容で、推測を含みます。名称・商標は各社に帰属します。",
  },
  listing: {
    categoryTitle: "カテゴリ",
    tagTitle: "タグ",
    techTitle: "技術",
    countSuffix: "本の記事",
    allTitle: "すべての解剖記事",
    allLead: "公開したすべての解剖記事を、新しい順に並べています。",
    // Meta descriptions. {services} is up to four service names, then moreServices.
    techDescription:
      "技術構成に{name}が挙がるサービスの解剖記事です（{services}）。採用の根拠と確度も、サービスごとにまとめています。",
    tagDescription:
      "タグ「#{name}」の解剖記事です（{services}）。プロダクト・UX・技術構成・ビジネスモデルの4面から読み解きます。",
    categoryDescription:
      "カテゴリ「{name}」の解剖記事です（{services}）。プロダクト・UX・技術構成・ビジネスモデルの4面から読み解きます。",
    serviceSeparator: "、",
    moreServices: "ほか{n}件",
  },
  filter: {
    articles: "サービス名やタイトルでしぼり込む",
    tech: "技術名でしぼり込む",
    comparisons: "サービス名やタイトルでしぼり込む",
    count: "{count}件を表示中",
    empty: "当てはまる項目がありません",
  },
  tech: {
    indexTitle: "技術データベース",
    indexLead:
      "記事で確認・推定した技術構成を横断する索引です。技術を選ぶと、それを採用しているサービスの解剖記事が並びます。確度（確認済み/有力/推測）は各記事の技術構成表を参照してください。",
    servicesSuffix: "サービス",
    evidenceTitle: "採用の根拠",
    evidenceNote:
      "各記事の技術構成表から、この技術を挙げた行を抜き出したものです。公開情報からの推定を含みます。",
    // Between the layer and the technology, such as "キャッシュ：Redis"
    layerSeparator: "：",
  },
  compare: {
    indexTitle: "比較解剖",
    indexLead:
      "2つのサービスを、同じ4軸のスコアと技術構成で並べて読む対決フォーマットです。各記事の構造化データ（scorecard・techStack）から機械的に算出するため、比較のたびに新たな手入力は最小限です。",
    countSuffix: "本の比較解剖",
    techOverlapTitle: "技術構成の重なりと違い",
    techOverlapNote: "各記事のtechStack frontmatterから機械的に算出した比較です。確度は各記事の技術構成表を参照してください。",
    techShared: "共通",
    techOnly: "限定",
    readArticle: "解剖記事を読む",
  },
  aiTraining: {
    indexTitle: "入力した内容は、AIの学習に使われるか",
    count: "{count}サービス",
    indexLead:
      "記事で調べたサービスについて、書いた文章やコード、投稿がAIの学習に使われるかどうかを、規約や公式ヘルプ、それらを追っている第三者のまとめをもとに並べました。扱いは設定や契約で変わり、予告なく改まることもあります。大事な内容を入れる前に、各社の公式ページで今の説明を確かめてください。",
    groupingNote:
      "見出しは、それぞれの最初の行にあるプラン（多くは個人が最初に使うプラン）の扱いで分けています。法人向けのプランでは扱いが変わることがあります。",
    uses: {
      on: "初めから対象",
      always: "対象（止める設定の記載なし）",
      unstated: "明記なし",
      off: "初めは対象外",
      none: "使わない",
    },
    groups: {
      on: {
        title: "初めから対象。自分で止められる",
        lead: "設定を変えない限り、学習に使われることがあるサービスです。止める場所を添えました。",
      },
      always: {
        title: "対象になり、止める設定の記載がない",
        lead: "学習に使うと書いてあり、確認したページに、学習だけを断る方法の説明がなかったサービスです。",
      },
      unstated: {
        title: "学習に使うかどうかの明記がない",
        lead: "確認したページからは、使うとも使わないとも言い切れなかったサービスです。",
      },
      off: {
        title: "初めは対象外。許可したときだけ使われる",
        lead: "自分や管理者が許可しない限り、学習には使わないとしているサービスです。",
      },
      none: {
        title: "学習に使わないとしている",
        lead: "規約や公式ヘルプで、学習に使わないと書いているサービスです。",
      },
    },
    boxTitle: "入力した内容とAIの学習",
    boxLink: "ほかのサービスの扱いを見る",
  },
  pricing: {
    indexTitle: "使い続けると、いくらかかるか",
    count: "{count}サービス",
    indexLead:
      "記事で調べたサービスについて、自分や家族で使うときの料金を並べました。毎月払うときと1年分をまとめて払うときの金額、アプリの中で申し込んだときの違い、無料で使い続けられるかが分かります。料金は変わるので、申し込みの前に、各社の画面に出る金額を確かめてください。",
    tipsTitle: "申し込む前に、確かめること",
    tips: [
      "申し込む場所を選ぶ。スマートフォンのアプリの中から入ると、高くなるサービスがある。先にブラウザで値段を見る。",
      "1年払いは、続けると決めてから選ぶ。途中でやめても、残りの分は戻らないことが多い。",
      "ドルやユーロの料金は、円に直した額が毎月変わる。消費税やカード会社の手数料が足されることもある。",
    ],
    cancelLink: "やめたあと、いつまで使えるかを見る",
    markupTitle: "アプリの中で申し込むと、高くなるもの",
    markupLead: "中身は同じでも、申し込む場所で料金が変わります。1年使ったときの差が大きい順です。",
    markupWeb: "ブラウザ",
    markupApp: "アプリ",
    markupExtra: "1年の差",
    plan: "プラン",
    monthly: "毎月払い",
    yearly: "1年払い",
    perMonth: "月あたり{price}",
    perTerm: { monthly: "月{price}", yearly: "年{price}" },
    inApp: "アプリの中では{price}",
    notOffered: "—",
    people: "{people}人まで",
    free: "無料で使い続けられる",
    notFree: "無料では使えない",
    tableCaption: "{service}の料金",
    boxTitle: "料金",
    boxLink: "ほかのサービスの料金を見る",
  },
  cancellation: {
    indexTitle: "やめたあと、いつまで使えるか",
    count: "{count}サービス",
    indexLead:
      "記事で調べた有料プランについて、解約の手続きをしたあと、いつまで使えるかを並べました。手続きをした瞬間に止まるものと、払った期間の終わりまで使えるものがあります。決まりは申し込んだ国や場所で変わることがあるので、手続きの前に、各社の画面に出る終了日を確かめてください。",
    tipsTitle: "どのサービスでも、先に確かめること",
    tips: [
      "申し込んだ場所を思い出す。スマートフォンのアプリの中から入った人は、サービスのサイトではなく、App StoreやGoogle Playの定期購入の画面でやめる。",
      "アプリを消しても、支払いは止まらない。",
      "請求日の当日ではなく、前日までに終える。手続きのあと、終了日が画面に出ているかを見る。",
    ],
    groups: {
      "at-once": {
        title: "手続きをすると、その場で止まる",
        lead: "払った期間が残っていても、そこで使えなくなります。更新日の直前まで待ってから手続きをしてください。",
      },
      varies: {
        title: "申し込んだ場所や契約で変わる",
        lead: "同じサービスでも、入り方によって止まる日が違います。",
      },
      "period-end": {
        title: "払った期間の終わりまで使える",
        lead: "早めに手続きをしても、残りの日数は使えるサービスです。",
      },
    },
    ends: {
      "at-once": "その場で止まる",
      varies: "入り方で変わる",
      "period-end": "期間の終わりまで使える",
    },
    refunds: {
      none: "日割りの返金なし",
      conditional: "条件つきで返金",
      unstated: "返金の記載なし",
    },
    boxTitle: "やめるとき",
    boxLink: "ほかのサービスの決まりを見る",
  },
  incidents: {
    indexTitle: "使っているサービスで、情報は漏れたか",
    count: "{count}件（{services}サービス）",
    indexLead:
      "記事で調べたサービスについて、2025年1月から後に公表された情報の漏えい、不正アクセス、アカウントの乗っ取りを、新しい順に並べました。人数や項目は、運営の発表や報道の時点のものです。",
    scopeNote:
      "載っていないサービスが安全だという意味ではありません。日付は運営が公表した日で、分からないものは報じられた日か、起きた日です。「できること」には、発表にある案内と、当サイトの提案が含まれます。",
    firstStepsTitle: "名前を見つけたら、まずすること",
    firstSteps: [
      "そのサービスを名乗るメールやSMSのリンクは開かず、公式アプリか、自分で入力したアドレスから確かめる。",
      "同じパスワードをほかでも使っていたら、そちらも替える。2段階の認証かパスキーを入れる。",
      "鍵やパスワードを、メモやチャットに書いて残していたら、消すだけでなく作り直す。",
    ],
    filterLabel: "サービス名や言葉でしぼり込む",
    filterCount: "{count}件",
    filterEmpty: "見つかりませんでした。載っていないことは、漏えいがなかったことの証明ではありません。",
    kinds: {
      leaked: "漏えいを確認",
      possible: "漏えいの可能性",
      intrusion: "侵入・改ざん（情報の漏えいは未確認）",
      takeover: "アカウントの乗っ取り",
    },
    via: "経路",
    advice: "できること",
    boxTitle: "公表された漏えい・不正アクセス",
    boxLink: "ほかのサービスの漏えいを見る",
  },
  upcoming: {
    indexTitle: "これから変わること",
    count: "{count}件（{services}サービス、{date}の時点）",
    indexLead:
      "記事で調べたサービスについて、すでに発表されている値上げ、規約の変更、終わる機能、新しく始まることを、近い順に並べました。日付を過ぎたものは消えます。",
    scopeNote:
      "載っていないサービスが変わらないという意味ではありません。日付や金額は、あとから変わることがあります。「しておくこと」には、発表にある案内と、当サイトの提案が含まれます。",
    subscribe: "カレンダーアプリで購読する（新しい予定も届く）",
    download: "カレンダーのファイルをダウンロードする（いまの分だけ）",
    calendarName: "これから変わること（Service Anatomy）",
    filterLabel: "サービス名や言葉でしぼり込む",
    filterCount: "{count}件",
    filterEmpty: "見つかりませんでした。載っていないことは、変わらないことの証明ではありません。",
    kinds: {
      price: "料金",
      terms: "規約・条件",
      ending: "終わるもの",
      feature: "始まるもの",
    },
    advice: "しておくこと",
    boxTitle: "これから変わること",
    boxLink: "ほかのサービスで変わることを見る",
  },
  about: {
    title: "このサイトについて",
    lead: "Service Anatomy は、国内外の人気サービスを「解剖」する非公式の分析マガジンです。",
    paragraphs: [
      "1つの記事で1つのサービスを取り上げ、①サービス解説（何が良いのか・なぜ使われるのか）②UX分析 ③技術構成の推定 ④ビジネスモデル、の4つの切り口から読み解きます。",
      "運営は個人であり、掲載しているサービスの運営各社とは、一部サービスのアフィリエイト（紹介）プログラムへの参加を除き、資本・業務上の関係はありません。記事は各社の許諾を得たものではなく、公開情報のみに基づいて執筆しています。紹介料の有無は、記事の内容や解剖スコアに影響しません。",
    ],
    methodologyTitle: "分析の方法論",
    methodology: [
      "出典主義 — 記事中の事実には出典（公式サイト・プレスリリース・採用情報・技術ブログ・登壇資料など）を付けます。",
      "事実と推測の分離 — 観測できた事実は「事実」、推測は「推測」のラベルで明示し、混ぜません。",
      "技術構成の確度 — 確認済み（一次情報あり）／有力（強い状況証拠）／推測（合理的な仮説）の3段階で示します。",
      "鮮度の明示 — 各記事に「最終確認」日を記載します。サービスの仕様・価格は変化するため、最新情報は必ず公式サイトで確認してください。",
    ],
    dataTitle: "オープンデータ",
    dataBody:
      "全記事の構造化データ（解剖スコア・技術構成・出典）を JSON で公開しています。出典として本サイトへのリンクを明記のうえ、引用・集計にご利用ください。",
    disclosureLink: "広告・アフィリエイトの方針を読む",
    disclaimerTitle: "免責事項",
    disclaimerBody:
      "本サイトの内容は執筆時点の公開情報に基づく分析・意見であり、正確性・完全性を保証するものではありません。スコアは編集部の主観的評価です。掲載名称・商標は各社に帰属します。記事内で「PR」と表示したリンクはアフィリエイトリンクです。",
  },
  disclosure: {
    title: "広告・アフィリエイトについて",
    lead: "Service Anatomy は、一部の記事に広告（アフィリエイトリンク）を掲載しています。どの記事が広告を含むのか、どう表示しているのか、紹介料が記事にどう影響しないのかをまとめます。",
    whatTitle: "アフィリエイトリンクとは",
    whatBody: [
      "アフィリエイトリンクは、サービスの提供会社（広告主）が運営する提携（紹介）プログラムのリンクです。読者の方がこのリンクを経由してサービスに申し込むと、運営者が紹介料を受け取ることがあります。",
      "そのため本サイトは、アフィリエイトリンクを含む記事を「広告を含む記事」として扱い、読者の方が一目で分かるように表示します。",
    ],
    howTitle: "表示の方法",
    howItems: [
      "記事の冒頭（本文の前）に「PR」の表示と「この記事には広告（アフィリエイトリンク）が含まれます。」という一文を出します。",
      "記事末尾の提携リンク枠に「PR」と、参加している提携プログラムの名前、紹介料を受け取ることがある旨を出します。",
      "記事一覧のカードにも「PR」と表示します。",
      "2つのサービスを並べる比較解剖のページも、取り上げたサービスの記事に提携リンクがあれば広告を含む記事として扱います。冒頭に同じ表示を出し、本文のあとにサービス名を添えた提携リンク枠をサービスごとに出します。",
      "提携リンクには検索エンジン向けの広告の目印（rel=\"sponsored\"）を付けます。",
      "アフィリエイトリンクを含まない記事には、これらの表示を出しません。記事の「公式サイト」リンクと公式リンクカードは、提携リンクではありません。",
    ],
    independenceTitle: "記事の独立性",
    independenceItems: [
      "紹介料の有無は、解剖スコアや記事の内容に影響しません。",
      "記事は各社の許諾や事前確認を経ず、公開情報のみに基づいて執筆しています。",
      "アフィリエイトリンクのある記事も、ほかの記事と同じ方法論（出典主義・事実と推測の分離・技術構成の確度ラベル）で書きます。",
      "スコアは編集部の主観的評価です。",
      "現在、アフィリエイトリンク以外の広告（バナー広告や、企業から依頼・報酬を受けて書く記事）は掲載していません。",
    ],
    programsTitle: "利用する提携プログラム",
    programsBody: "参加する提携プログラムは、次のいずれかの形です。",
    programsItems: [
      "アフィリエイト・サービス・プロバイダ（ASP）や広告ネットワークを通じて参加するプログラム",
      "サービスの提供会社が自社で運営する紹介（アフィリエイト・リファラル）プログラム",
    ],
    programsNote: "記事ごとにどのプログラムに参加しているかは、その記事末尾の提携リンク枠に名前を明記します。",
    cookiesTitle: "Cookie と計測用画像について",
    cookiesBody:
      "アフィリエイトリンクをクリックすると、成果を計測するために、リンク先の提携プログラム（またはその計測サービス）のサイトで Cookie 等が使われることがあります。その取り扱いは各社のプライバシーポリシーに従います。本サイト自身は、アフィリエイトリンクのために Cookie を設定しません。",
    pixelBody:
      "アフィリエイト・サービス・プロバイダ（ASP）が配布する広告コードは、改変せずそのまま使います。このコードには、広告が表示された回数を数えるための 1×1 ピクセルの計測用画像が含まれることがあります。この画像は、アフィリエイトリンクを含む記事でだけ（比較解剖のページを含みます）、記事末尾の提携リンク枠が画面に近づいたときに ASP のサーバーから読み込まれます。そのとき、ASP には IP アドレス、ブラウザの情報、閲覧中の記事の URL が送られ、ASP が Cookie 等を使うことがあります。アフィリエイトリンクを含まない記事では読み込みません。",
    contactTitle: "お問い合わせ",
    contactBody: "広告の表示についてのご指摘・お問い合わせは、GitHub の Issue で受け付けています。",
    contactLink: "GitHub Issues",
    updatedLabel: "最終更新",
  },
  footer: {
    disclaimer: "非公式の分析メディアです。内容は公開情報に基づく執筆時点の分析・推測を含みます。",
    trademark: "掲載名称・商標は各社に帰属します。",
    github: "GitHub",
    disclosure: "広告・アフィリエイトについて",
    aiTraining: "AIの学習への利用の一覧",
    prices: "料金の一覧",
    cancellation: "解約したあとの決まりの一覧",
    incidents: "情報の漏えいの一覧",
    upcoming: "これから変わることの一覧",
  },
  notFound: {
    title: "ページが見つかりません",
    backHome: "記事一覧へ戻る",
  },
  categories: {
    game: "ゲーム",
    "ai-tool": "AIツール",
    "consumer-app": "コンシューマーアプリ",
    productivity: "生産性",
    saas: "SaaS",
    "dev-tool": "開発者ツール",
    media: "メディア",
  } satisfies Record<CategoryId, string>,
};

export type Dictionary = typeof ja;
export default ja;
