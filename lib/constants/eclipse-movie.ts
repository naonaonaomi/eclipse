// MOVIEセクションに並べる動画。言語に依存しない項目を持つ
// タイトルは辞書の movie.items から slug で引く。動画の中身は未定なので、サムネイルだけを出す
// duration は動画の長さ（分:秒）

// 画像の置き場所
const art = "/eclipse/movie";

export const movies = [
  { slug: "launch-trailer",   thumbnail: `${art}/1.webp`, duration: "2:14" },
  { slug: "weapons-hacking",  thumbnail: `${art}/2.webp`, duration: "1:38" },
  { slug: "cortex-analysis",  thumbnail: `${art}/3.webp`, duration: "1:52" },
  { slug: "fragments-of-you", thumbnail: `${art}/4.webp`, duration: "1:06" },
] as const;

// 動画を特定する名前
export type MovieSlug = (typeof movies)[number]["slug"];
