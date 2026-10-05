// ECLIPSE のニュース記事。言語に依存しない項目をカルーセルに並べる順で持つ
// タイトルや本文は辞書の news.items から slug で引く
export const newsItems = [
  { slug: "ver-1-2-echoes",           dateTime: "2026-09-15", category: "UPDATE", accent: "lime",   image: "/eclipse/news/ver-1-2-echoes.jpg",           isNew: true },
  { slug: "dlc-fragments-of-you",     dateTime: "2026-09-10", category: "DLC",    accent: "purple", image: "/eclipse/news/dlc-fragments-of-you.jpg",     isNew: false },
  { slug: "event-ghost-signal",       dateTime: "2026-09-03", category: "EVENT",  accent: "lime",   image: "/eclipse/news/event-ghost-signal.jpg",       isNew: false },
  { slug: "ver-1-2-patch-notes",      dateTime: "2026-09-28", category: "UPDATE", accent: "lime",   image: "/eclipse/news/ver-1-2-patch-notes.jpg",      isNew: false },
  { slug: "trailer-fragments-of-you", dateTime: "2026-08-21", category: "MOVIE",  accent: "purple", image: "/eclipse/news/trailer-fragments-of-you.jpg", isNew: false },
] as const;

// ニュース1件分の型
export type NewsItem = (typeof newsItems)[number];

// 記事を特定するURL用の名前
export type NewsSlug = NewsItem["slug"];

// 辞書に持たせる、ニュース1件分の翻訳テキスト
export type NewsItemText = {
  title: string;
  body: string;     // 改行は \n で入れる
  imageAlt: string; // カード画像の代替テキスト
};
