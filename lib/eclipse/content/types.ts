// ゲームサイトの翻訳対象コンテンツの型。
// slug や公開日といった言語非依存の情報は lib/eclipse/<機能>/data.ts 側が持ち、
// ここには「訳す必要がある文字列」だけを置く。
//
// Record のキーは lib/eclipse/<機能>/data.ts の slug / id と対応させる。
// 各項目の必須フィールドは型で検査するが、slug / id の過不足は別途確認する。

export type GameContent = {
  news: Record<string, NewsContent>;
  characters: Record<string, CharacterContent>;
  dlc: Record<string, DlcContent>;
  movies: Record<string, MovieContent>;
  products: Record<string, ProductContent>;
  systems: Record<string, SystemContent>;
  story: StoryContent;
  support: SupportContent;
};

export type NewsContent = {
  title: string;
  summary: string;
  body: string[];
};

export type CharacterContent = {
  name: string;
  role: string;
  catchphrase: string;
  description: string[];
  cv: string;
};

export type DlcContent = {
  title: string;
  catchphrase: string;
  summary: string;
  // 地域ごとに通貨も表記も変わるので翻訳側に置く
  price: string;
  features: { title: string; description: string }[];
};

export type MovieContent = {
  title: string;
  description: string;
};

export type ProductContent = {
  edition: string;
  price: string;
  summary: string;
  contents: string[];
};

export type SystemContent = {
  heading: string;
  description: string[];
};

export type StoryContent = {
  catchphrase: string;
  intro: string[];
  body: string[];
  terms: { term: string; description: string }[];
};

export type SupportContent = {
  faqs: Record<string, { question: string; answer: string }>;
  // 動作環境の行ラベル（OS・CPUなど）
  specLabels: Record<string, string>;
  // 過去シリーズのタイトルは商品名なので言語ごとに変わる
  seriesTitles: Record<string, string>;
};
