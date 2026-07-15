import type { Locale } from "./config";

// ロケール付きのURLを組み立てる。リンクは必ずこれを通す
// localePath("ja", "/game/news") -> "/ja/game/news"
export function localePath(locale: Locale, path: string): string {
  return `/${locale}${path}`;
}
