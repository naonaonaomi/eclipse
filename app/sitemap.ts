import type { MetadataRoute } from "next";
import { gameSite, homePath, productsPath } from "@/lib/constants/eclipse-site";
import { siteUrl } from "@/lib/constants/site";
import { localePath, translatedLocales } from "@/lib/i18n/config";

// ゲーム側のページ。priority は巡回の優先度
const gamePages = [
  { path: homePath,     priority: .8 },
  { path: productsPath, priority: .6 },
];

// 検索エンジンに伝えるページの一覧。ゲーム側は検索結果に出す設定のときだけ載せる
export default function sitemap(): MetadataRoute.Sitemap {
  const portfolio: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
  ];

  if (!gameSite.indexable) return portfolio;

  // 翻訳のある言語ごとに、ほかの言語版のURLを添えて載せる
  const game = gamePages.flatMap(({ path, priority }) => {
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

  return [...portfolio, ...game];
}
