import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { Arimo, Audiowide, Gelasio, Goldman, Orbitron } from "next/font/google";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import Header from "@/components/eclipse/header/Header";
import { gameSite, manifestPath } from "@/lib/constants/eclipse-site";
import { siteUrl } from "@/lib/constants/site";
import { isLocale, localePath, locales, localeMeta } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { fillTitle, gameFullTitle, gameSiteTitle } from "@/lib/utils/eclipse-metadata";
import "../../globals.css";

// 欧文フォント
const eclipseLatin = Arimo({
  variable: "--font-eclipse-latin",
  subsets: ["latin"],
  display: "swap",
});

// 和文フォント。サイトで使う文字だけを収めた Noto Sans JP
const eclipseJp = localFont({
  src: "../../fonts/noto-sans-jp.woff2",
  variable: "--font-eclipse-jp",
  weight: "100 900",
  display: "swap",
  preload: false,
});

// 欧文の明朝系フォント
const eclipseSerifLatin = Gelasio({
  variable: "--font-eclipse-serif-latin",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

// 和文の明朝体。見出しで使う文字だけを収めた Noto Serif JP
const eclipseSerifJp = localFont({
  src: "../../fonts/noto-serif-jp.woff2",
  variable: "--font-eclipse-serif-jp",
  weight: "700",
  display: "swap",
  preload: false,
});

// セクション見出しの欧文の書体
const eclipseTitleLatin = Goldman({
  variable: "--font-eclipse-title-latin",
  weight: "700",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

// システムカードの見出し
const eclipseDisplayLatin = Orbitron({
  variable: "--font-eclipse-display-latin",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

// 縦に細長い欧文の書体
const eclipseMenuLatin = Audiowide({
  variable: "--font-eclipse-menu-latin",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

// 対応ロケール分のページをビルド時に生成する
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// ブラウザの枠の色と、CSSを読み込む前の地の色
export const viewport: Viewport = {
  themeColor: gameSite.themeColor,
  colorScheme: "dark",
};

// ゲーム側の全ページに共通するメタデータ
export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);
  const fullTitle = gameFullTitle(dict);

  return {
    metadataBase: new URL(siteUrl),
    title: { default: gameSiteTitle(dict), template: `%s | ${gameSiteTitle(dict)}` },
    description: fillTitle(dict.meta.description, dict),
    applicationName: fullTitle,
    manifest: localePath(lang, manifestPath),
    icons: {
      icon: [
        { url: gameSite.icons.ico, sizes: "32x32" },
        { url: gameSite.icons.svg, type: "image/svg+xml" },
      ],
      apple: gameSite.icons.apple,
    },
    robots: gameSite.indexable ? undefined : { index: false, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

// ゲーム側のルートレイアウト。lang と dir をロケールで切り替える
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
      dir={localeMeta[lang].dir}
      className={`${eclipseLatin.variable} ${eclipseJp.variable} ${eclipseSerifLatin.variable} ${eclipseSerifJp.variable} ${eclipseDisplayLatin.variable}
        ${eclipseTitleLatin.variable} ${eclipseMenuLatin.variable} h-full scroll-smooth antialiased [scrollbar-color:var(--color-lime)_var(--color-black)]
        motion-reduce:scroll-auto`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-full flex-col bg-black font-eclipse text-black">
        {/* 固定背景 */}
        <div
          className="pointer-events-none fixed top-0 left-0 z-[0] h-lvh w-full"
          aria-hidden="true"
        >
          {/* 捜査資料の画像 */}
          <Image
            src="/eclipse/bg_blur.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover desktop:hidden"
          />
          <Image
            src="/eclipse/bg-desktop_blur.png"
            alt=""
            fill
            sizes="100vw"
            className="hidden object-cover desktop:block"
          />
          {/* 黒の幕 */}
          <div className="absolute inset-0 bg-black/90"></div>
        </div>
        <Header locale={lang} dict={{ common: dict.common }} />
        <main className="relative z-[1] flex-1">{children}</main>
      </body>
    </html>
  );
}
