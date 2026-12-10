import type { Metadata } from "next";
import { gameSite } from "@/lib/constants/eclipse-site";
import { canonicalLocale, localePath, translatedLocales, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// ゲームの正式名。タイトルと副題をつなげる
export function gameFullTitle(dict: Pick<Dictionary, "hero">) {
  return `${gameSite.title} ${dict.hero.subtitle}`;
}

// 文章の {title} をゲームの正式名に置き換える
export function fillTitle(text: string, dict: Pick<Dictionary, "hero">) {
  return text.replaceAll("{title}", gameFullTitle(dict));
}

// サイト名を作る。架空のゲームサイトであることを示す言葉を含む
export function gameSiteTitle(dict: Pick<Dictionary, "hero" | "meta">) {
  return fillTitle(dict.meta.homeTitle, dict);
}

// ロケールを OGP の形（ja_JP、en_US）にする
function ogLocale(locale: Locale) {
  const { language, region } = new Intl.Locale(locale).maximize();

  return `${language}_${region}`;
}

// ページごとのメタデータを作る。正規URL、言語版の一覧、SNSの共有カードを含む
export function gamePageMetadata({ locale, path, pageTitle, description, dict }: {
  locale: Locale;
  path: string;                         // 言語の部分を含まないパス
  pageTitle?: string;                   // 下層ページの名前。TOPページでは渡さない
  description: string;
  dict: Pick<Dictionary, "hero" | "meta">;
}): Metadata {
  const fullTitle = gameFullTitle(dict);
  const siteTitle = gameSiteTitle(dict);
  const sharedTitle = pageTitle ? `${pageTitle} | ${siteTitle}` : siteTitle;
  const canonical = canonicalLocale(locale);
  const image = { ...gameSite.ogImage, alt: fillTitle(dict.meta.ogImageAlt, dict) };

  return {
    title: pageTitle ?? { absolute: sharedTitle },
    description,
    alternates: {
      canonical: localePath(canonical, path),
      languages: {
        ...Object.fromEntries(translatedLocales.map((translated) => [translated, localePath(translated, path)])),
        "x-default": path, // 言語なしのURL。ブラウザの言語に合わせて振り分ける
      },
    },
    openGraph: {
      type: "website",
      siteName: fullTitle,
      title: sharedTitle,
      description,
      url: localePath(canonical, path),
      locale: ogLocale(canonical),
      alternateLocale: translatedLocales.filter((translated) => translated !== canonical).map(ogLocale),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: sharedTitle,
      description,
      images: [image],
    },
  };
}
