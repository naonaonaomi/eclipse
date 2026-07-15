// MOVIE（ムービー・ギャラリー）データ
export type Movie = {
  id: string;
  title: string;
  duration: string;
  publishedAt: string; // YYYY-MM-DD
  description: string;
};

const movies: Movie[] = [
  {
    id: "pv-03",
    title: "第3弾PV「黄昏の回廊」",
    duration: "2:14",
    publishedAt: "2026-07-05",
    description: "ここに説明を書きます。",
  },
  {
    id: "pv-02",
    title: "第2弾PV「戦いの果てに」",
    duration: "1:48",
    publishedAt: "2026-02-12",
    description: "ここに説明を書きます。",
  },
  {
    id: "pv-01",
    title: "ティザーPV",
    duration: "0:59",
    publishedAt: "2025-11-20",
    description: "ここに説明を書きます。",
  },
];

// 新しい順。limit を渡すとトップ用に件数を絞れる
export function getMovies(limit?: number): Movie[] {
  const sorted = [...movies].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  return limit ? sorted.slice(0, limit) : sorted;
}

// HERO の「最新PVを見る」が指す1本
export function getLatestMovie(): Movie {
  return getMovies()[0];
}
