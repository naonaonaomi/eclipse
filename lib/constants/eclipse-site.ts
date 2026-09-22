// ECLIPSE のサイト共通定数
export const gameSite = {
  title: "ECLIPSE",
  version: "1.2",
  copyright: "© 2026 ECLIPSE PROJECT",
} as const;

// ヘッダーのPCナビとモバイルメニューで共通して使う遷移先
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

// HEROの右端に縦並びで出す公式SNS
export const socialLinks = [
  { label: "X", href: "https://x.com/" },
  { label: "YouTube", href: "https://www.youtube.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "TikTok", href: "https://www.tiktok.com/" },
  { label: "Email", href: "mailto:info@eclipse-project.example" },
] as const;
