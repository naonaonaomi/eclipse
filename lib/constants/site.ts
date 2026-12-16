// 公開先のURL。末尾の / は付けない
// NEXT_PUBLIC_SITE_URL がなければ Vercel の本番ドメイン、それもなければ開発用のURLを使う
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/+$/, "");

// ECLIPSE のサイト共通定数
export const gameSite = {
  title: "ECLIPSE",
  version: "1.2",
  indexable: true,       // 検索結果に出すか。false にすると noindex が付く
  themeColor: "#252736", // ブラウザの枠の色。globals.css の black と同じ値
  ogImage: { url: "/og.jpg", width: 1200, height: 630 },
  // ファビコンとホーム画面用のアイコン
  icons: {
    ico: "/favicon.ico?v=ghost",
    png: "/icons/icon.png?v=ghost",
    apple: "/icons/apple-icon.png",
    app192: "/icons/icon-192.png",
    app512: "/icons/icon-512.png",
    maskable: "/icons/icon-maskable-512.png",
  },
} as const;

// TOPページとマニフェストのパス。言語の部分は含まない。TOPページは /ja のように言語だけになる
export const homePath = "";
export const manifestPath = "/manifest.webmanifest";

// 対応機種のロゴ。画像は file + 色（white か black）+ .svg
// size は行の高さに対する割合
// color は機種の色
export const platformLogos = [
  { name: "Nintendo Switch 2", file: "Nintendo_Switch2_", width: 355,  height: 317, size: "h-[84%]", color: "var(--color-switch)" },
  { name: "PlayStation 5",     file: "PlayStation_5_",    width: 991,  height: 216, size: "h-[58%]", color: "var(--color-playstation)" },
  { name: "Xbox Series X|S",   file: "Xbox_",             width: 1537, height: 472, size: "h-[58%]", color: "var(--color-xbox)" },
  { name: "Steam",             file: "steam-",            width: 255,  height: 77,  size: "h-[58%]", color: "var(--color-steam)" },
] as const;

// 製品ページのパス。言語の部分は含まない
export const productsPath = "/products";

// ニュースページのパス。言語の部分は含まない
export const newsPath = "/news";

// ヘッダーのナビゲーション項目。id は移動先のセクションの id
// PRODUCTS だけは製品ページへ移動する
export const navigationItems = [
  { label: "TOP", id: "top" },
  { label: "NEWS", id: "news" },
  { label: "SYSTEM", id: "system" },
  { label: "MOVIE", id: "movie" },
  { label: "ABOUT", id: "about" },
  { label: "CHARACTERS", id: "characters" },
  { label: "PRODUCTS", id: "products" },
] as const;

// HEROとフッターに出す公式SNS
export const socialLinks = [
  { label: "X", href: "https://x.com/" },
  { label: "YouTube", href: "https://www.youtube.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "TikTok", href: "https://www.tiktok.com/" },
  { label: "Email", href: "mailto:info@eclipse-project.example" },
] as const;
