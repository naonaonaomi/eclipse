// ECLIPSE のニュース記事。言語に依存しない項目を持つ
// タイトルや本文は辞書の news.items から slug で引く

// カテゴリごとのアクセント色。カードの飾りとカテゴリのラベルに使う
export const newsCategoryAccents = {
  UPDATE:   "lime",
  DLC:      "purple",
  EVENT:    "lime",
  MOVIE:    "purple",
  MEDIA:    "purple",
  CAMPAIGN: "lime",
  GOODS:    "purple",
  GAME:     "lime",
} as const;

export type NewsCategory = keyof typeof newsCategoryAccents;

// トップページに出す件数
export const heroNewsCount = 3;      // HEROの一覧
export const carouselNewsCount = 15; // NEWSセクションのカード

// 記事1件が持つ項目
type NewsItemBase = {
  slug: string;
  dateTime: string;       // 公開日（YYYY-MM-DD）
  category: NewsCategory;
  isNew?: boolean;        // HEROの一覧に NEW を付ける
  image?: string;         // カードと詳細に出す画像のパス。省くと画像なしで表示する
};

// 記事の一覧。新しい順に並べる
const items = [
  { slug: "ver-1-2-echoes",                    dateTime: "2026-09-15", category: "UPDATE", isNew: true },
  { slug: "dlc-fragments-of-you",              dateTime: "2026-09-10", category: "DLC" },
  { slug: "event-ghost-signal",                dateTime: "2026-09-03", category: "EVENT" },
  { slug: "ver-1-2-patch-notes",               dateTime: "2026-08-28", category: "UPDATE" },
  { slug: "trailer-fragments-of-you",          dateTime: "2026-08-21", category: "MOVIE" },
  { slug: "event-eclipse-transmission",        dateTime: "2026-08-19", category: "EVENT" },
  { slug: "dlc-story-reveal",                  dateTime: "2026-08-18", category: "DLC" },
  { slug: "media-ghost-voice-interview",       dateTime: "2026-08-17", category: "MEDIA" },
  { slug: "campaign-summer-sale",              dateTime: "2026-08-13", category: "CAMPAIGN" },
  { slug: "movie-between-human-and-tool",      dateTime: "2026-08-12", category: "MOVIE" },
  { slug: "ver-1-1-2",                         dateTime: "2026-08-07", category: "UPDATE" },
  { slug: "media-concept-art-city",            dateTime: "2026-08-06", category: "MEDIA" },
  { slug: "dlc-csb-field-colors",              dateTime: "2026-08-05", category: "DLC" },
  { slug: "goods-artbook-archives-of-eclipse", dateTime: "2026-08-04", category: "GOODS" },
  { slug: "event-lost-frequency",              dateTime: "2026-07-31", category: "EVENT" },
  { slug: "goods-csb-apparel",                 dateTime: "2026-07-30", category: "GOODS" },
  { slug: "movie-memory-trace",                dateTime: "2026-07-29", category: "MOVIE" },
  { slug: "campaign-city-fragments",           dateTime: "2026-07-28", category: "CAMPAIGN" },
  { slug: "media-battle-designer-interview",   dateTime: "2026-07-27", category: "MEDIA" },
  { slug: "game-world-guide-city-ai",          dateTime: "2026-07-24", category: "GAME" },
  { slug: "game-what-is-ghost",                dateTime: "2026-07-23", category: "GAME" },
  { slug: "dlc-neon-veil-pack-release",        dateTime: "2026-07-22", category: "DLC" },
  { slug: "ver-1-1-1",                         dateTime: "2026-07-17", category: "UPDATE" },
  { slug: "campaign-player-survey",            dateTime: "2026-07-16", category: "CAMPAIGN" },
  { slug: "dlc-neon-veil-pack-announce",       dateTime: "2026-07-15", category: "DLC" },
  { slug: "event-behind-the-city",             dateTime: "2026-07-14", category: "EVENT" },
  { slug: "game-ghost-link-guide",             dateTime: "2026-07-10", category: "GAME" },
  { slug: "event-csb-training",                dateTime: "2026-07-09", category: "EVENT" },
  { slug: "movie-network-assault",             dateTime: "2026-07-08", category: "MOVIE" },
  { slug: "media-scenario-team-talk",          dateTime: "2026-07-06", category: "MEDIA" },
  { slug: "ver-1-1",                           dateTime: "2026-07-03", category: "UPDATE" },
  { slug: "goods-ghost-link-keyholder",        dateTime: "2026-07-02", category: "GOODS" },
  { slug: "movie-city-exploration",            dateTime: "2026-06-26", category: "MOVIE" },
  { slug: "campaign-launch-wallpapers",        dateTime: "2026-06-25", category: "CAMPAIGN" },
  { slug: "goods-soundtrack",                  dateTime: "2026-06-24", category: "GOODS" },
  { slug: "media-director-message",            dateTime: "2026-06-22", category: "MEDIA" },
  { slug: "game-beginners-guide",              dateTime: "2026-06-19", category: "GAME" },
  { slug: "ver-1-0-2",                         dateTime: "2026-06-18", category: "UPDATE" },
  { slug: "game-launch",                       dateTime: "2026-06-12", category: "GAME" },
  { slug: "movie-launch-trailer",              dateTime: "2026-06-12", category: "MOVIE" },
  { slug: "ver-1-0-1",                         dateTime: "2026-06-12", category: "UPDATE" },
  { slug: "event-welcome-to-eclipse",          dateTime: "2026-06-12", category: "EVENT" },
  { slug: "dlc-deluxe-upgrade-pack",           dateTime: "2026-06-12", category: "DLC" },
  { slug: "campaign-launch-giveaway",          dateTime: "2026-06-12", category: "CAMPAIGN" },
  { slug: "goods-launch-merch",                dateTime: "2026-06-12", category: "GOODS" },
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
