// SUPPORT の骨格。訳文は lib/eclipse/content/*.ts の support にある
export const faqIds = ["save-data", "dlc-standalone", "online"] as const;

export type SpecEntry = {
  id: string;
  // 型番やOS名は言語をまたいで同じなのでここに置く
  minimum: string;
  recommended: string;
};

export const specs: SpecEntry[] = [
  { id: "os", minimum: "Windows 10 64bit", recommended: "Windows 11 64bit" },
  { id: "cpu", minimum: "Core i5-8400", recommended: "Core i7-11700" },
  { id: "memory", minimum: "8 GB", recommended: "16 GB" },
  { id: "gpu", minimum: "GTX 1060", recommended: "RTX 3060" },
  { id: "storage", minimum: "50 GB", recommended: "50 GB (SSD)" },
];

// 過去のECLIPSEシリーズ（架空の外部サイト想定なのでリンク先はダミー）
export type SeriesEntry = {
  id: string;
  releaseYear: string;
  href: string;
};

export const seriesEntries: SeriesEntry[] = [
  { id: "eclipse-1", releaseYear: "2019", href: "#" },
  { id: "eclipse-2", releaseYear: "2022", href: "#" },
  { id: "eclipse-origin", releaseYear: "2024", href: "#" },
];
