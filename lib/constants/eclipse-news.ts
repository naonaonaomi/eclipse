import type { BaseLocale } from "@/lib/i18n/config";

// ECLIPSE のニュース記事。言語に依存しない項目を持つ
// タイトルや本文は辞書の news.items から slug で引く
// 公開日は持たず、今日から何日前かだけを持つ。いつ見ても最新の記事が今日の日付になる

// カテゴリごとのアクセント色。カードの飾りとカテゴリのラベルに使う
// カードのラベルにはこの英字の名前をそのまま出し、絞り込みのボタンには辞書の news.categories の名前を出す
// 絞り込みのボタンはこの順に並ぶ
export const newsCategoryAccents = {
  UPDATE: "purple", // アップデートの配信と不具合修正
  DLC:    "lime",   // 追加コンテンツの発表と配信
  INFO:   "lime",   // 発売や重要な変更などのお知らせ
  EVENT:  "purple", // 参加できる企画と期間限定セール
} as const;

export type NewsCategory = keyof typeof newsCategoryAccents;

// NEWSセクションの絞り込みを外から切り替えるイベントの名前。detail に選ぶカテゴリを入れて window に送る
export const newsFilterEvent = "eclipse:news-filter";

// 記事の今の状況。ended は期間が終了。名前は辞書の news.states から引く
export type NewsState = "ended";

// 記事1件が持つ項目
type NewsItemBase = {
  id: number;             // 通し番号。新しい順に 1 から振る。画像のファイル名にも使う
  slug: string;
  daysAgo: number;        // 公開日が今日の何日前か。最新の記事は 0
  category: NewsCategory;
  isNew?: boolean;        // HEROの一覧に NEW を付ける
  state?: NewsState;      // 期間のある記事の、今の状況
};

// 記事の一覧。新しい順に並べる
const items = [
  { id:  1, slug: "ver-1-2-echoes",              daysAgo:  0, category: "UPDATE", isNew: true },
  { id:  2, slug: "dlc-fragments-of-you-date",   daysAgo:  5, category: "DLC" },
  { id:  3, slug: "ver-1-2-announce",            daysAgo: 18, category: "UPDATE" },
  { id:  4, slug: "dlc-fragments-of-you-reveal", daysAgo: 25, category: "DLC" },
  { id:  5, slug: "event-steam-sale",            daysAgo: 33, category: "EVENT", state: "ended" },
  { id:  6, slug: "ver-1-1-2",                   daysAgo: 39, category: "UPDATE" },
  { id:  7, slug: "dlc-csb-field-colors",        daysAgo: 41, category: "DLC" },
  { id:  8, slug: "info-cortex-analysis",        daysAgo: 48, category: "INFO" },
  { id:  9, slug: "dlc-neon-veil-pack",          daysAgo: 55, category: "DLC" },
  { id: 10, slug: "ver-1-1-1",                   daysAgo: 60, category: "UPDATE" },
  { id: 11, slug: "info-weapons-hacking",        daysAgo: 69, category: "INFO" },
  { id: 12, slug: "ver-1-1",                     daysAgo: 74, category: "UPDATE" },
  { id: 13, slug: "ver-1-0-2",                   daysAgo: 89, category: "UPDATE" },
  { id: 14, slug: "ver-1-0-1",                   daysAgo: 95, category: "UPDATE" },
  { id: 15, slug: "info-launch-trailer",         daysAgo: 95, category: "INFO" },
  { id: 16, slug: "info-launch",                 daysAgo: 95, category: "INFO" },
] as const satisfies readonly NewsItemBase[];

// 記事を特定するURL用の名前
export type NewsSlug = (typeof items)[number]["slug"];

// ニュース1件分の型。公開日は表示するときに計算して足す
export type NewsItem = NewsItemBase & {
  slug: NewsSlug;
  date: string; // 公開日（YYYY.MM.DD）
};

const dayMs = 24 * 60 * 60 * 1000;
const jstOffsetMs = 9 * 60 * 60 * 1000;

// 日付を今日から数えて、公開日を付けた記事の一覧を返す
export function getNewsItems(): NewsItem[] {
  const today = Math.floor((Date.now() + jstOffsetMs) / dayMs);

  return items.map((item) => {
    const day = new Date((today - item.daysAgo) * dayMs);
    const year = day.getUTCFullYear();
    const month = String(day.getUTCMonth() + 1).padStart(2, "0");
    const date = String(day.getUTCDate()).padStart(2, "0");

    return { ...item, date: `${year}.${month}.${date}` };
  });
}

// 発売を知らせる記事。この記事の公開日を、サイトに出す発売日として使う
const launchSlug: NewsSlug = "info-launch";

// 発売日と発売年を返す。記事の公開日と同じく今日から数えた日付になる
export function getRelease(newsItems: readonly NewsItem[], locale: BaseLocale) {
  const launch = newsItems.find((item) => item.slug === launchSlug);
  if (!launch) return { date: "", year: "" };

  const [year, month, date] = launch.date.split(".").map(Number);
  const format = new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

  return {
    date: format.format(new Date(Date.UTC(year, month - 1, date))), // その言語の書き方に直した発売日
    year: String(year),                                             // 著作権表示に使う発売年
  };
}

// 辞書に持たせる、ニュース1件分の翻訳テキスト
export type NewsItemText = {
  title: string;
  body: string;
  imageAlt?: string;
};

// タイトルと本文の {date:+N} を公開日の N 日後の日付に、{year:+N} をその年に置き換える
// 文章の中の日付も、記事の公開日と同じく今日から数えた日付になる
export function fillNewsDates(
  texts: Record<NewsSlug, NewsItemText>,
  newsItems: readonly NewsItem[],
  locale: BaseLocale, // 日付の書き方を決める言語
): Record<NewsSlug, NewsItemText> {
  const dateFormat = new Intl.DateTimeFormat(locale, { month: "long", day: "numeric", timeZone: "UTC" });
  const filled = { ...texts };

  for (const item of newsItems) {
    const [year, month, date] = item.date.split(".").map(Number);
    const published = Date.UTC(year, month - 1, date);

    const fill = (text: string) => text.replace(/\{(date|year):\+(\d+)\}/g, (_, kind: string, days: string) => {
      const day = new Date(published + Number(days) * dayMs);

      return kind === "date" ? dateFormat.format(day) : String(day.getUTCFullYear());
    });

    const text = texts[item.slug];
    filled[item.slug] = { ...text, title: fill(text.title), body: fill(text.body) };
  }

  return filled;
}
