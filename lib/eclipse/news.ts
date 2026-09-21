// NEWS の骨格。訳文は lib/eclipse/content/*.ts の news[slug] にある
export type NewsCategory = "update" | "event" | "maintenance";

export type NewsEntry = {
  slug: string;
  category: NewsCategory;
  publishedAt: string; // YYYY-MM-DD
};

const newsEntries: NewsEntry[] = [
  { slug: "version-1-2-update", category: "update", publishedAt: "2026-07-10" },
  { slug: "summer-event-2026", category: "event", publishedAt: "2026-07-01" },
  {
    slug: "maintenance-2026-06-24",
    category: "maintenance",
    publishedAt: "2026-06-24",
  },
];

// 新しい順。limit を渡すとトップ用に件数を絞れる
export function getNewsList(limit?: number): NewsEntry[] {
  const sorted = [...newsEntries].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  return limit ? sorted.slice(0, limit) : sorted;
}

export function getNewsEntry(slug: string): NewsEntry | undefined {
  return newsEntries.find((entry) => entry.slug === slug);
}

export function getNewsSlugs(): string[] {
  return newsEntries.map((entry) => entry.slug);
}
