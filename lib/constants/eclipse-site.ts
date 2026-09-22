// ECLIPSE のサイト共通定数
export const gameSite = {
  title: "ECLIPSE",
  version: "1.2",
  copyright: "© 2026 ECLIPSE PROJECT",
} as const;

// ヘッダーのPCナビとモバイルメニューで共通して使う遷移先。ラベルは言語に依存しない
export const navigationItems = [
  { label: "TOP", path: "" },
  { label: "DLC", path: "/dlc" },
  { label: "NEWS", path: "/news" },
  { label: "SYSTEM", path: "/system" },
  { label: "MOVIE", path: "/movie" },
  { label: "STORY", path: "/story" },
  { label: "CHARACTERS", path: "/characters" },
  { label: "PRODUCTS", path: "/products" },
  { label: "SUPPORT", path: "/support" },
] as const;
