// MOVIEセクションに並べる動画。言語に依存しない項目を持つ
// タイトルは辞書の movie.items から slug で引く。動画の中身は未定なので、枠だけを出す
export const movies = [
  { id: 1, slug: "launch-trailer" },
  { id: 2, slug: "weapons-hacking" },
  { id: 3, slug: "cortex-analysis" },
  { id: 4, slug: "fragments-of-you" },
] as const;

// 動画を特定する名前
export type MovieSlug = (typeof movies)[number]["slug"];
