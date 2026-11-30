import type { BaseLocale } from "@/lib/i18n/config";

// ECLIPSE のニュース記事。文章は辞書の news.items から slug で引く

// 記事のカテゴリ。絞り込みのボタンはこの順に並ぶ
export const newsCategories = [
  "UPDATE", // アップデートと不具合修正
  "DLC",    // 追加コンテンツ
  "INFO",   // お知らせ
  "EVENT",  // 企画と期間限定セール
] as const;

export type NewsCategory = (typeof newsCategories)[number];

// 絞り込みを外から切り替えるイベントの名前。detail にカテゴリを入れる
export const newsFilterEvent = "eclipse:news-filter";

// 記事の今の状況。ended は期間が終了
export type NewsState = "ended";

// 記事1件が持つ項目
type NewsItemBase = {
  id: number;             // 新しい順の通し番号。画像のファイル名にも使う
  slug: string;
  daysAgo: number;        // 公開日が今日の何日前か
  category: NewsCategory;
  isNew?: boolean;        // HEROの一覧に NEW を付ける
  state?: NewsState;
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

// 公開日を付けた記事1件
export type NewsItem = NewsItemBase & {
  slug: NewsSlug;
  date: string; // 公開日（YYYY.MM.DD）
};

const dayMs = 24 * 60 * 60 * 1000;
const jstOffsetMs = 9 * 60 * 60 * 1000;

// 公開日を付けた記事の一覧を返す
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

// 発売を知らせる記事。公開日を発売日として使う
const launchSlug: NewsSlug = "info-launch";

// 発売日と発売年を返す
export function getRelease(newsItems: readonly NewsItem[], locale: BaseLocale) {
  const launch = newsItems.find((item) => item.slug === launchSlug);
  if (!launch) return { date: "", year: "" };

  const [year, month, date] = launch.date.split(".").map(Number);
  const format = new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

  return {
    date: format.format(new Date(Date.UTC(year, month - 1, date))), // 発売日
    year: String(year),                                             // 著作権表示に使う
  };
}

// 記事1件分の翻訳
export type NewsItemText = {
  title: string;
  body: string;
  imageAlt?: string;
};

// 文章の {date:+N} を公開日の N 日後の日付に、{year:+N} をその年に置き換える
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
