import type { BaseLocale } from "@/lib/i18n/config";

// ECLIPSE のニュース記事。言語に依存しない項目を持つ
// タイトルや本文は辞書の news.items から slug で引く
// 公開日は持たず、今日から何日前かだけを持つ。いつ見ても最新の記事が今日の日付になる

// カテゴリごとのアクセント色。カードの飾りとカテゴリのラベルに使う
export const newsCategoryAccents = {
  DLC:      "lime",
  UPDATE:   "purple",
  EVENT:    "lime",
  MOVIE:    "purple",
  GAME:     "lime",
  MEDIA:    "purple",
  CAMPAIGN: "lime",
  GOODS:    "purple",
} as const;

export type NewsCategory = keyof typeof newsCategoryAccents;

// NEWSセクションの絞り込みを外から切り替えるイベントの名前。detail に選ぶカテゴリを入れて window に送る
export const newsFilterEvent = "eclipse:news-filter";

// 記事1件が持つ項目
type NewsItemBase = {
  id: number;             // 通し番号。新しい順に 1 から振る
  slug: string;
  daysAgo: number;        // 公開日が今日の何日前か。最新の記事は 0
  category: NewsCategory;
  isNew?: boolean;        // HEROの一覧に NEW を付ける
};

// 記事の一覧。新しい順に並べる
const items = [
  { id:  1, slug: "ver-1-2-echoes",                    daysAgo:  0, category: "UPDATE", isNew: true },
  { id:  2, slug: "dlc-fragments-of-you",              daysAgo:  5, category: "DLC" },
  { id:  3, slug: "event-ghost-signal",                daysAgo: 12, category: "EVENT" },
  { id:  4, slug: "ver-1-2-patch-notes",               daysAgo: 18, category: "UPDATE" },
  { id:  5, slug: "trailer-fragments-of-you",          daysAgo: 25, category: "MOVIE" },
  { id:  6, slug: "event-eclipse-transmission",        daysAgo: 27, category: "EVENT" },
  { id:  7, slug: "dlc-story-reveal",                  daysAgo: 28, category: "DLC" },
  { id:  8, slug: "media-ghost-voice-interview",       daysAgo: 29, category: "MEDIA" },
  { id:  9, slug: "campaign-limited-sale",             daysAgo: 33, category: "CAMPAIGN" },
  { id: 10, slug: "movie-between-human-and-tool",      daysAgo: 34, category: "MOVIE" },
  { id: 11, slug: "ver-1-1-2",                         daysAgo: 39, category: "UPDATE" },
  { id: 12, slug: "media-concept-art-city",            daysAgo: 40, category: "MEDIA" },
  { id: 13, slug: "dlc-csb-field-colors",              daysAgo: 41, category: "DLC" },
  { id: 14, slug: "goods-artbook-archives-of-eclipse", daysAgo: 42, category: "GOODS" },
  { id: 15, slug: "event-lost-frequency",              daysAgo: 46, category: "EVENT" },
  { id: 16, slug: "goods-csb-apparel",                 daysAgo: 47, category: "GOODS" },
  { id: 17, slug: "movie-cortex-analysis",             daysAgo: 48, category: "MOVIE" },
  { id: 18, slug: "campaign-city-fragments",           daysAgo: 49, category: "CAMPAIGN" },
  { id: 19, slug: "media-battle-designer-interview",   daysAgo: 50, category: "MEDIA" },
  { id: 20, slug: "game-world-guide-city-ai",          daysAgo: 53, category: "GAME" },
  { id: 21, slug: "game-what-is-ghost",                daysAgo: 54, category: "GAME" },
  { id: 22, slug: "dlc-neon-veil-pack-release",        daysAgo: 55, category: "DLC" },
  { id: 23, slug: "ver-1-1-1",                         daysAgo: 60, category: "UPDATE" },
  { id: 24, slug: "campaign-player-survey",            daysAgo: 61, category: "CAMPAIGN" },
  { id: 25, slug: "dlc-neon-veil-pack-announce",       daysAgo: 62, category: "DLC" },
  { id: 26, slug: "event-behind-the-city",             daysAgo: 63, category: "EVENT" },
  { id: 27, slug: "game-ghostlink-guide",              daysAgo: 67, category: "GAME" },
  { id: 28, slug: "event-csb-training",                daysAgo: 68, category: "EVENT" },
  { id: 29, slug: "movie-weapons-hacking",             daysAgo: 69, category: "MOVIE" },
  { id: 30, slug: "media-scenario-team-talk",          daysAgo: 71, category: "MEDIA" },
  { id: 31, slug: "ver-1-1",                           daysAgo: 74, category: "UPDATE" },
  { id: 32, slug: "goods-ghostlink-keyholder",         daysAgo: 75, category: "GOODS" },
  { id: 33, slug: "movie-city-exploration",            daysAgo: 81, category: "MOVIE" },
  { id: 34, slug: "campaign-launch-wallpapers",        daysAgo: 82, category: "CAMPAIGN" },
  { id: 35, slug: "goods-soundtrack",                  daysAgo: 83, category: "GOODS" },
  { id: 36, slug: "media-director-message",            daysAgo: 85, category: "MEDIA" },
  { id: 37, slug: "game-beginners-guide",              daysAgo: 88, category: "GAME" },
  { id: 38, slug: "ver-1-0-2",                         daysAgo: 89, category: "UPDATE" },
  { id: 39, slug: "game-launch",                       daysAgo: 95, category: "GAME" },
  { id: 40, slug: "movie-launch-trailer",              daysAgo: 95, category: "MOVIE" },
  { id: 41, slug: "ver-1-0-1",                         daysAgo: 95, category: "UPDATE" },
  { id: 42, slug: "event-welcome-to-eclipse",          daysAgo: 95, category: "EVENT" },
  { id: 43, slug: "dlc-deluxe-upgrade-pack",           daysAgo: 95, category: "DLC" },
  { id: 44, slug: "campaign-launch-giveaway",          daysAgo: 95, category: "CAMPAIGN" },
  { id: 45, slug: "goods-launch-merch",                daysAgo: 95, category: "GOODS" },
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

// 辞書に持たせる、ニュース1件分の翻訳テキスト
export type NewsItemText = {
  title: string;
  body: string;
  imageAlt?: string;
};

// タイトルと本文の {date:+N} を公開日の N 日後の日付に、{month:+N} をその月に置き換える
// 文章の中の日付も、記事の公開日と同じく今日から数えた日付になる
export function fillNewsDates(
  texts: Record<NewsSlug, NewsItemText>,
  newsItems: readonly NewsItem[],
  locale: BaseLocale, // 日付の書き方を決める言語
): Record<NewsSlug, NewsItemText> {
  const dateFormat = new Intl.DateTimeFormat(locale, { month: "long", day: "numeric", timeZone: "UTC" });
  const monthFormat = new Intl.DateTimeFormat(locale, { month: "long", timeZone: "UTC" });
  const filled = { ...texts };

  for (const item of newsItems) {
    const [year, month, date] = item.date.split(".").map(Number);
    const published = Date.UTC(year, month - 1, date);

    const fill = (text: string) => text.replace(/\{(date|month):\+(\d+)\}/g, (_, kind: string, days: string) => {
      const day = new Date(published + Number(days) * dayMs);

      return (kind === "date" ? dateFormat : monthFormat).format(day);
    });

    const text = texts[item.slug];
    filled[item.slug] = { ...text, title: fill(text.title), body: fill(text.body) };
  }

  return filled;
}
