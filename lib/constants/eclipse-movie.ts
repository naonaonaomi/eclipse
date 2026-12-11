import type { NewsSlug } from "./eclipse-news";

// MOVIEセクションの動画（言語に依存しない項目）
// タイトルは辞書の movie.items から slug で引く
// duration は動画の長さ（分:秒）
// news は動画を公開した記事。公開日はこの記事の日付を使う
// 公開日の新しい順に並べる

// 画像の置き場所
const art = "/eclipse/movie";

export const movies = [
  { slug: "fragments-of-you", news: "dlc-fragments-of-you-reveal", thumbnail: "/eclipse/news/news-2.webp",  duration: "1:06" },
  { slug: "cortex-analysis",  news: "info-cortex-analysis",        thumbnail: `${art}/3.webp`,                duration: "1:52" },
  { slug: "weapons-hacking",  news: "info-weapons-hacking",        thumbnail: `${art}/2.webp`,                duration: "1:38" },
  { slug: "launch-trailer",   news: "info-launch-trailer",         thumbnail: "/eclipse/news/news-15.webp", duration: "2:14" },
] as const satisfies readonly { slug: string; news: NewsSlug; thumbnail: string; duration: string }[];

// 動画を特定する名前
export type MovieSlug = (typeof movies)[number]["slug"];
