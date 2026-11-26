// ECLIPSE のサイト共通定数
export const gameSite = {
  title: "ECLIPSE",
  version: "1.2",
  copyrightHolder: "［制作者名・制作チーム名］", // 著作権表示の名前。年は発売年を前に付ける
} as const;

// 対応機種のロゴ。file の後ろに色（white か black）と .svg を付けたものが画像のファイル名
// size はロゴを並べる行の高さに対する割合。縦長のロゴは大きめにして、見た目の大きさを揃える
export const platformLogos = [
  { name: "Nintendo Switch 2", file: "Nintendo_Switch2_", width: 355,  height: 317, size: "h-[84%]" },
  { name: "Nintendo Switch",   file: "Nintendo_Switch_",  width: 716,  height: 765, size: "h-[84%]" },
  { name: "PlayStation 5",     file: "PlayStation_5_",    width: 991,  height: 216, size: "h-[58%]" },
  { name: "Xbox Series X|S",   file: "Xbox_",             width: 1537, height: 472, size: "h-[58%]" },
  { name: "Steam",             file: "steam-",            width: 255,  height: 77,  size: "h-[58%]" },
] as const;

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
