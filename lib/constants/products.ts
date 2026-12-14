import type { NewsItem, NewsSlug } from "@/lib/constants/news";
import type { BaseLocale } from "@/lib/i18n/config";

// 商品の種類
export type ProductKind = "game" | "story" | "cosmetic";

// 商品1件
type ProductBase = {
  slug: string;                              // 辞書の products.items のキー
  kind: ProductKind;
  price: number;                             // 税込の円。0 は無料
  release: { news: NewsSlug; days: number }; // 配信日。記事の公開日から何日後か
  trailerNews?: NewsSlug;                    // トレーラーを公開した記事
  image?: string;                            // 省くと NO IMAGE の枠
};

// 商品の一覧
export const products = [
  { slug: "base-game",        kind: "game",     price: 8580, release: { news: "info-launch",               days: 0 },  image: "/hero/hero.png" },
  { slug: "fragments-of-you", kind: "story",    price: 1980, release: { news: "dlc-fragments-of-you-date", days: 44 }, image: "/news/news-2.webp", trailerNews: "dlc-fragments-of-you-date" },
  { slug: "neon-veil-pack",   kind: "cosmetic", price: 550,  release: { news: "dlc-neon-veil-pack",        days: 0 },  image: "/news/news-9.webp" },
  { slug: "csb-field-colors", kind: "cosmetic", price: 0,    release: { news: "dlc-csb-field-colors",      days: 0 },  image: "/news/news-7.webp" },
] as const satisfies readonly ProductBase[];

// 商品の名前
export type ProductSlug = (typeof products)[number]["slug"];

// 機種ごとのストア。キーは platformLogos の name、値は辞書の products.stores のキー
export const platformStores = {
  "Nintendo Switch 2": "nintendo",
  "PlayStation 5":     "playstation",
  "Xbox Series X|S":   "microsoft",
  "Steam":             "steam",
} as const;

// ストアの名前
export type StoreId = (typeof platformStores)[keyof typeof platformStores];

// 配信日を付けた商品1件
export type Product = ProductBase & {
  slug: ProductSlug;
  date: string;      // 配信日（YYYY.MM.DD）
  longDate: string;  // 配信日（2026年8月28日 など）
  priceText: string; // 桁区切りした価格（8,580 など）
  released: boolean; // 配信済みか
  news?: NewsItem;    // 配信日を知らせた記事
  trailer?: NewsItem; // トレーラーを公開した記事
};

// 1日と、日本時間のずれ（ミリ秒）
const dayMs = 24 * 60 * 60 * 1000;
const jstOffsetMs = 9 * 60 * 60 * 1000;

// 記事の公開日から、各商品の配信日を求める
export function getProducts(newsItems: readonly NewsItem[], locale: BaseLocale): Product[] {
  const today = Math.floor((Date.now() + jstOffsetMs) / dayMs) * dayMs;
  const longFormat = new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  const priceFormat = new Intl.NumberFormat(locale);

  return products.map((product) => {
    const news = newsItems.find((item) => item.slug === product.release.news);
    const [year, month, date] = (news?.date ?? "").split(".").map(Number);
    const day = Date.UTC(year, month - 1, date) + product.release.days * dayMs;
    const parts = new Date(day);

    return {
      ...product,
      date: [parts.getUTCFullYear(), parts.getUTCMonth() + 1, parts.getUTCDate()].map((n) => String(n).padStart(2, "0")).join("."),
      longDate: longFormat.format(parts),
      priceText: priceFormat.format(product.price),
      released: day <= today,
      news,
      trailer: newsItems.find((item) => "trailerNews" in product && item.slug === product.trailerNews),
    };
  });
}
