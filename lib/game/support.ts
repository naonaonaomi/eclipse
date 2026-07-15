// SUPPORT（FAQ・動作環境・シリーズ）データ
export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  { question: "セーブデータは引き継げますか？", answer: "ここに回答を書きます。" },
  { question: "DLCは単体で購入できますか？", answer: "ここに回答を書きます。" },
  { question: "オンライン接続は必須ですか？", answer: "ここに回答を書きます。" },
];

export type SpecRow = {
  label: string;
  minimum: string;
  recommended: string;
};

export const specs: SpecRow[] = [
  { label: "OS", minimum: "Windows 10 64bit", recommended: "Windows 11 64bit" },
  { label: "CPU", minimum: "Core i5-8400", recommended: "Core i7-11700" },
  { label: "メモリ", minimum: "8 GB", recommended: "16 GB" },
  { label: "グラフィック", minimum: "GTX 1060", recommended: "RTX 3060" },
  { label: "ストレージ", minimum: "50 GB", recommended: "50 GB（SSD）" },
];

// 過去のECLIPSEシリーズ（架空の外部サイト想定なのでリンク先はダミー）
export type SeriesTitle = {
  title: string;
  releaseYear: string;
  href: string;
};

export const seriesTitles: SeriesTitle[] = [
  { title: "ECLIPSE", releaseYear: "2019", href: "#" },
  { title: "ECLIPSE II ‐ 蒼の残響 ‐", releaseYear: "2022", href: "#" },
  { title: "ECLIPSE ORIGIN", releaseYear: "2024", href: "#" },
];
