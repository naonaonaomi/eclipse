// MOVIE の骨格。訳文は lib/eclipse/content/*.ts の movies[id] にある
export type MovieEntry = {
  id: string;
  duration: string;
  publishedAt: string; // YYYY-MM-DD
};

const movieEntries: MovieEntry[] = [
  { id: "pv-03", duration: "2:14", publishedAt: "2026-07-05" },
  { id: "pv-02", duration: "1:48", publishedAt: "2026-02-12" },
  { id: "pv-01", duration: "0:59", publishedAt: "2025-11-20" },
];

// 新しい順。limit を渡すとトップ用に件数を絞れる
export function getMovies(limit?: number): MovieEntry[] {
  const sorted = [...movieEntries].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  return limit ? sorted.slice(0, limit) : sorted;
}

// HERO の「最新PVを見る」が指す1本
export function getLatestMovie(): MovieEntry {
  return getMovies()[0];
}
