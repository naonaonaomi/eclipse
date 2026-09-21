// DLC の骨格。訳文・価格は lib/eclipse/content/*.ts の dlc[slug] にある
export type DlcEntry = {
  slug: string;
  releaseDate: string; // YYYY-MM-DD
};

const dlcEntries: DlcEntry[] = [
  { slug: "twilight-corridor", releaseDate: "2026-07-10" },
  { slug: "crimson-oath", releaseDate: "2026-03-19" },
];

// 新しい順
export function getDlcList(): DlcEntry[] {
  return [...dlcEntries].sort((a, b) =>
    b.releaseDate.localeCompare(a.releaseDate),
  );
}

// トップのDLCセクションで推す最新の1本
export function getLatestDlc(): DlcEntry {
  return getDlcList()[0];
}

export function getDlcEntry(slug: string): DlcEntry | undefined {
  return dlcEntries.find((entry) => entry.slug === slug);
}

export function getDlcSlugs(): string[] {
  return dlcEntries.map((entry) => entry.slug);
}
