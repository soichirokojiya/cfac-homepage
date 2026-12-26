/* コラム: 「悩み」を軸に領域ごとに書き、関係サイトへつなぐ (2026-11-08 開始) */

export type ColumnCategory = {
  key: string;
  en: string;
  ja: string;
  note: string;
};

export const COLUMN_CATEGORIES: ColumnCategory[] = [
  { key: "money", en: "Money", ja: "お金の悩み", note: "資金繰り・融資・ファクタリング" },
  { key: "relationships", en: "Relationships", ja: "人間関係の悩み", note: "職場・家族・心の整理" },
  { key: "organization", en: "Organization", ja: "会社組織運営の悩み", note: "人手・道具・仕組みづくり" },
  { key: "ai", en: "AI at Work", ja: "AI・業務改善", note: "会議・資料作り・社員教育" },
];

export type Column = {
  slug: string;
  category: string;
  title: string;
  description: string;
  date: string; // 公開日 YYYY.MM.DD
  updated?: string; // 更新日 YYYY.MM.DD(本文を直したら更新する。なければ公開日)
};

/** 全コラム共通の執筆者 */
export const COLUMN_AUTHOR = "CFAC編集部";

export const COLUMNS: Column[] = [
  // 新しい記事を先頭に足す(TOPには先頭5件)
  {
    slug: "kaigi-rokuon",
    category: "ai",
    title: "会議の録音は無断でもいい？許可の取り方とAI議事録の作り方",
    description:
      "会議や商談を録音する前に、相手へ何をどう伝えればよいか。対面・オンライン・電話の文例、断られたときの記録の残し方、録音からAIで議事録を作る手順、録音データの消し方までまとめます。",
    date: "2026.12.26",
  },
  {
    slug: "ai-hajimekata",
    category: "ai",
    title: "中小企業のAI導入は何から始める？最初の仕事の選び方と社員への教え方",
    description:
      "AIを仕事に入れたいが、何から始めるか決まらない。社員数人の会社に向けて、最初に任せる仕事の選び方、入力してはいけない情報などの社内ルール、社員への教え方を順番にまとめます。",
    date: "2026.12.26",
  },
  {
    slug: "teiansho-ai",
    category: "ai",
    title: "提案書をAIで作る手順｜渡すメモの書き方と、人が直すところ",
    description:
      "提案書をAIに頼んでも、どこかで見たような内容になる。原因は、渡す情報の少なさです。先に書く5項目のメモ、構成・文章・スライドの順の頼み方、出す前に人が確かめるところを、架空の会社の例で説明します。",
    date: "2026.12.26",
  },
  {
    slug: "zoka-unten-shikin",
    category: "money",
    title: "売上が増えたのにお金がない理由｜増加運転資金とは？計算と備え方",
    description:
      "売上が伸びたのに、支払いのお金が足りない。原因は、入金より先に出ていく「増加運転資金」です。足りない額と日にちの出し方を計算例で示し、費用のかからない手から、融資・公庫・ファクタリングの選び方までまとめます。",
    date: "2026.12.26",
  },
  {
    slug: "ningen-kankei",
    category: "relationships",
    title: "人間関係に疲れたときの心の整理法｜ひとりで抱え込まないための考え方と相談先",
    description:
      "職場や家族、友人との人間関係に疲れたときに、気持ちを書き出して整理する方法、変えられることと変えられないことの分け方、距離のとり方、話を聞いてもらえる場所と公的な相談先をまとめます。",
    date: "2026.11.08",
    updated: "2026.12.11",
  },
  {
    slug: "te-ga-mawaranai",
    category: "organization",
    title: "少人数の会社で「手が回らない」を解決する｜電話・経理・勤怠をAIとクラウドで減らす方法",
    description:
      "電話番で作業が止まる、請求書や経費精算が月末に溜まる、勤怠の集計が大変。少人数の会社や組織でよくある悩みごとに、電話代行・AI電話、会計ソフト、勤怠管理などのAI・クラウドサービスで仕事を減らす方法を整理します。",
    date: "2026.11.08",
    updated: "2026.12.26",
  },
  {
    slug: "shikin-chotatsu",
    category: "money",
    title: "会社のお金が足りないときの資金調達｜融資・ファクタリング・ビジネスローンの選び方",
    description:
      "「今月の支払いが足りない」「売上の入金が先で手元にお金がない」。会社や個人事業のお金の悩みを解決する手段として、公庫融資・保証付き融資・銀行融資・ファクタリング・ビジネスローンの違いと、場面ごとの選び方を解説します。",
    date: "2026.11.08",
    updated: "2026.12.26",
  },
];

export const SITE_URL = "https://cfac.co.jp";

/** アイキャッチ: scripts/eyecatch/make.py で public/column/<slug>.webp(表示用)・.png(OG用) を作る */
export const eyecatch = (slug: string) => ({ webp: `/column/${slug}.webp`, png: `/column/${slug}.png` });

export const categoryOf = (key: string) => COLUMN_CATEGORIES.find((c) => c.key === key)!;
