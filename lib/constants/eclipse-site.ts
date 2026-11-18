// ECLIPSE のサイト共通定数
export const gameSite = {
  title: "ECLIPSE",
  version: "1.2",
  copyright: "© 2026 ECLIPSE PROJECT",
} as const;

// ヘッダーのPCナビとモバイルメニューで共通して使う項目。id は移動先のセクションの id
export const navigationItems = [
  { label: "TOP", id: "top" },
  { label: "NEWS", id: "news" },
  { label: "SYSTEM", id: "system" },
  { label: "MOVIE", id: "movie" },
  { label: "ABOUT", id: "about" },
  { label: "CHARACTERS", id: "characters" },
  { label: "PRODUCTS", id: "products" },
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
