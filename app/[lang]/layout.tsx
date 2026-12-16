import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import FixedBackdrop from "@/components/common/layout/FixedBackdrop";
import Header from "@/components/header/Header";
import { gameSite, manifestPath, siteUrl } from "@/lib/constants/site";
import { fontVariables } from "@/lib/fonts";
import { isLocale, localePath, locales, localeMeta } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { gameFullTitle } from "@/lib/utils/metadata";
import "../globals.css";

// 対応ロケール分のページをビルド時に生成する
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// ブラウザの枠の色と、CSSを読み込む前の地の色
export const viewport: Viewport = {
  themeColor: gameSite.themeColor,
  colorScheme: "dark",
};

// 全ページに共通するメタデータ
export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);
  const fullTitle = gameFullTitle(dict);

  return {
    metadataBase: new URL(siteUrl),
    title: { default: dict.meta.homeTitle, template: `%s | ${dict.meta.homeTitle}` },
    description: dict.meta.description,
    applicationName: fullTitle,
    manifest: localePath(lang, manifestPath),
    icons: {
      icon: [
        { url: gameSite.icons.ico, sizes: "16x16 32x32 48x48 256x256" },
        { url: gameSite.icons.png, type: "image/png", sizes: "256x256" },
      ],
      apple: gameSite.icons.apple,
    },
    robots: gameSite.indexable ? undefined : { index: false, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

// ルートレイアウト。lang とフォントをロケールで切り替える
export default async function GameLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;

  if (!isLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  return (
    <html
      lang={lang}
      className={`${fontVariables(localeMeta[lang].base)} h-full scroll-smooth antialiased [scrollbar-color:var(--color-lime)_color-mix(in_srgb,var(--color-black)_96%,var(--color-white))]
        motion-reduce:scroll-auto`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-full flex-col bg-black font-eclipse text-black">
        <FixedBackdrop />
        <Header
          locale={lang}
          dict={{ common: dict.common }}
          newsCategoryNames={dict.news.categories}
        />
        <main className="relative z-[1] flex-1">{children}</main>
      </body>
    </html>
  );
}
