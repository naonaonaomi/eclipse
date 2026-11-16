// ECLIPSE のニュース記事。言語に依存しない項目を持つ
// タイトルや本文は辞書の news.items から slug で引く

// カテゴリごとのアクセント色。カードの飾りとカテゴリのラベルに使う
export const newsCategoryAccents = {
  UPDATE:   "lime",
  DLC:      "purple",
  EVENT:    "lime",
  MOVIE:    "purple",
  GAME:     "lime",
  MEDIA:    "purple",
  CAMPAIGN: "lime",
  GOODS:    "purple",
} as const;

export type NewsCategory = keyof typeof newsCategoryAccents;

// トップページのHEROの一覧に出す件数
export const heroNewsCount = 3;

// 記事1件が持つ項目
type NewsItemBase = {
  id: number;             // 通し番号。新しい順に 1 から振る
  slug: string;
  date: string;           // 公開日（YYYY.MM.DD）
  category: NewsCategory;
  isNew?: boolean;        // HEROの一覧に NEW を付ける
};

// 記事の一覧。新しい順に並べる
const items = [
  { id:  1, slug: "ver-1-2-echoes",                    date: "2026.09.15", category: "UPDATE", isNew: true },
  { id:  2, slug: "dlc-fragments-of-you",              date: "2026.09.10", category: "DLC" },
  { id:  3, slug: "event-ghost-signal",                date: "2026.09.03", category: "EVENT" },
  { id:  4, slug: "ver-1-2-patch-notes",               date: "2026.08.28", category: "UPDATE" },
  { id:  5, slug: "trailer-fragments-of-you",          date: "2026.08.21", category: "MOVIE" },
  { id:  6, slug: "event-eclipse-transmission",        date: "2026.08.19", category: "EVENT" },
  { id:  7, slug: "dlc-story-reveal",                  date: "2026.08.18", category: "DLC" },
  { id:  8, slug: "media-ghost-voice-interview",       date: "2026.08.17", category: "MEDIA" },
  { id:  9, slug: "campaign-summer-sale",              date: "2026.08.13", category: "CAMPAIGN" },
  { id: 10, slug: "movie-between-human-and-tool",      date: "2026.08.12", category: "MOVIE" },
  { id: 11, slug: "ver-1-1-2",                         date: "2026.08.07", category: "UPDATE" },
  { id: 12, slug: "media-concept-art-city",            date: "2026.08.06", category: "MEDIA" },
  { id: 13, slug: "dlc-csb-field-colors",              date: "2026.08.05", category: "DLC" },
  { id: 14, slug: "goods-artbook-archives-of-eclipse", date: "2026.08.04", category: "GOODS" },
  { id: 15, slug: "event-lost-frequency",              date: "2026.07.31", category: "EVENT" },
  { id: 16, slug: "goods-csb-apparel",                 date: "2026.07.30", category: "GOODS" },
  { id: 17, slug: "movie-memory-trace",                date: "2026.07.29", category: "MOVIE" },
  { id: 18, slug: "campaign-city-fragments",           date: "2026.07.28", category: "CAMPAIGN" },
  { id: 19, slug: "media-battle-designer-interview",   date: "2026.07.27", category: "MEDIA" },
  { id: 20, slug: "game-world-guide-city-ai",          date: "2026.07.24", category: "GAME" },
  { id: 21, slug: "game-what-is-ghost",                date: "2026.07.23", category: "GAME" },
  { id: 22, slug: "dlc-neon-veil-pack-release",        date: "2026.07.22", category: "DLC" },
  { id: 23, slug: "ver-1-1-1",                         date: "2026.07.17", category: "UPDATE" },
  { id: 24, slug: "campaign-player-survey",            date: "2026.07.16", category: "CAMPAIGN" },
  { id: 25, slug: "dlc-neon-veil-pack-announce",       date: "2026.07.15", category: "DLC" },
  { id: 26, slug: "event-behind-the-city",             date: "2026.07.14", category: "EVENT" },
  { id: 27, slug: "game-ghost-link-guide",             date: "2026.07.10", category: "GAME" },
  { id: 28, slug: "event-csb-training",                date: "2026.07.09", category: "EVENT" },
  { id: 29, slug: "movie-network-assault",             date: "2026.07.08", category: "MOVIE" },
  { id: 30, slug: "media-scenario-team-talk",          date: "2026.07.06", category: "MEDIA" },
  { id: 31, slug: "ver-1-1",                           date: "2026.07.03", category: "UPDATE" },
  { id: 32, slug: "goods-ghost-link-keyholder",        date: "2026.07.02", category: "GOODS" },
  { id: 33, slug: "movie-city-exploration",            date: "2026.06.26", category: "MOVIE" },
  { id: 34, slug: "campaign-launch-wallpapers",        date: "2026.06.25", category: "CAMPAIGN" },
  { id: 35, slug: "goods-soundtrack",                  date: "2026.06.24", category: "GOODS" },
  { id: 36, slug: "media-director-message",            date: "2026.06.22", category: "MEDIA" },
  { id: 37, slug: "game-beginners-guide",              date: "2026.06.19", category: "GAME" },
  { id: 38, slug: "ver-1-0-2",                         date: "2026.06.18", category: "UPDATE" },
  { id: 39, slug: "game-launch",                       date: "2026.06.12", category: "GAME" },
  { id: 40, slug: "movie-launch-trailer",              date: "2026.06.12", category: "MOVIE" },
  { id: 41, slug: "ver-1-0-1",                         date: "2026.06.12", category: "UPDATE" },
  { id: 42, slug: "event-welcome-to-eclipse",          date: "2026.06.12", category: "EVENT" },
  { id: 43, slug: "dlc-deluxe-upgrade-pack",           date: "2026.06.12", category: "DLC" },
  { id: 44, slug: "campaign-launch-giveaway",          date: "2026.06.12", category: "CAMPAIGN" },
  { id: 45, slug: "goods-launch-merch",                date: "2026.06.12", category: "GOODS" },
] as const satisfies readonly NewsItemBase[];

// 記事を特定するURL用の名前
export type NewsSlug = (typeof items)[number]["slug"];

// ニュース1件分の型
export type NewsItem = NewsItemBase & { slug: NewsSlug };

export const newsItems: readonly NewsItem[] = items;

// 辞書に持たせる、ニュース1件分の翻訳テキスト
export type NewsItemText = {
  title: string;
  body: string;      // 改行は \n で入れる
  imageAlt?: string; // 画像の代替テキスト。画像を出す記事にだけ書く
};
