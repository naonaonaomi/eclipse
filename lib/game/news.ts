// NEWS（お知らせ）データ
export type NewsCategory = "アップデート" | "イベント" | "メンテナンス";

export type NewsPost = {
  slug: string;
  title: string;
  category: NewsCategory;
  publishedAt: string; // YYYY-MM-DD
  summary: string;
  body: string[];
};

const newsPosts: NewsPost[] = [
  {
    slug: "version-1-2-update",
    title: "Version 1.2 アップデート配信のお知らせ",
    category: "アップデート",
    publishedAt: "2026-07-10",
    summary: "新エリア「黄昏の回廊」と新スキルツリーを追加しました。",
    body: [
      "ここに本文を書きます。",
      "ここに本文を書きます。",
    ],
  },
  {
    slug: "summer-event-2026",
    title: "夏季限定イベント「灼陽祭」開催",
    category: "イベント",
    publishedAt: "2026-07-01",
    summary: "期間限定クエストと報酬が登場します。",
    body: ["ここに本文を書きます。"],
  },
  {
    slug: "maintenance-2026-06-24",
    title: "定期メンテナンス実施のお知らせ",
    category: "メンテナンス",
    publishedAt: "2026-06-24",
    summary: "サーバー安定化のためメンテナンスを実施します。",
    body: ["ここに本文を書きます。"],
  },
];

// 新しい順。limit を渡すとトップ用に件数を絞れる
export function getNewsList(limit?: number): NewsPost[] {
  const sorted = [...newsPosts].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  return limit ? sorted.slice(0, limit) : sorted;
}

export function getNewsPost(slug: string): NewsPost | undefined {
  return newsPosts.find((post) => post.slug === slug);
}

export function getNewsSlugs(): string[] {
  return newsPosts.map((post) => post.slug);
}
