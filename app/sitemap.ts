import type { MetadataRoute } from "next";
import { gameSite, homePath, newsPath, productsPath, siteUrl } from "@/lib/constants/site";
import { localePath, translatedLocales } from "@/lib/i18n/config";

// サイトのページ。priority は巡回の優先度
const pages = [
  { path: homePath,     priority: .8 },
  { path: productsPath, priority: .6 },
  { path: newsPath,     priority: .6 },
];

// 検索エンジンに伝えるページの一覧。検索結果に出す設定のときだけ載せる
export default function sitemap(): MetadataRoute.Sitemap {
  if (!gameSite.indexable) return [];

  // 翻訳のある言語ごとに、ほかの言語版のURLを添えて載せる
  return pages.flatMap(({ path, priority }) => {
    const languages = Object.fromEntries(
      translatedLocales.map((locale) => [locale, `${siteUrl}${localePath(locale, path)}`]),
    );

    return translatedLocales.map((locale) => ({
      url: `${siteUrl}${localePath(locale, path)}`,
      changeFrequency: "weekly" as const,
      priority,
      alternates: { languages },
    }));
  });
}
