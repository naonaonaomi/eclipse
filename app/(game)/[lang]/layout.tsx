import type { Metadata } from "next";
import { Arimo, Audiowide, Gelasio, Goldman, Noto_Sans_JP, Noto_Serif_JP, Orbitron } from "next/font/google";
import { notFound } from "next/navigation";
import Header from "@/components/eclipse/header/Header";
import BackgroundDiagnostic from "@/components/eclipse/common/BackgroundDiagnostic";
import { gameSite } from "@/lib/constants/eclipse-site";
import { isLocale, locales, localeMeta } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import "../../globals.css";

// サイト全体で使う欧文フォント
const eclipseLatin = Arimo({
  variable: "--font-eclipse-latin",
  subsets: ["latin"],
  display: "swap",
});

// サイト全体で使う和文フォント
const eclipseJp = Noto_Sans_JP({
  variable: "--font-eclipse-jp",
  display: "swap",
  preload: false,
});

// サイト全体で使う欧文の明朝系フォント
const eclipseSerifLatin = Gelasio({
  variable: "--font-eclipse-serif-latin",
  subsets: ["latin"],
  display: "swap",
});

// サイト全体で使う和文の明朝体
const eclipseSerifJp = Noto_Serif_JP({
  variable: "--font-eclipse-serif-jp",
  display: "swap",
  preload: false,
});

// 各セクションの見出しに使う欧文の書体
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

export const metadata: Metadata = {
  title: gameSite.title,
};

// 架空ゲーム世界のルートレイアウト。<html lang> と dir をロケールで切り替える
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
      className={`${eclipseLatin.variable} ${eclipseJp.variable} ${eclipseSerifLatin.variable} ${eclipseSerifJp.variable} ${eclipseDisplayLatin.variable} ${eclipseTitleLatin.variable} ${eclipseMenuLatin.variable} h-full scroll-smooth antialiased [scrollbar-color:var(--color-lime)_var(--color-black)] motion-reduce:scroll-auto`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-full flex-col bg-black font-eclipse text-black">
        {/* 固定背景 */}
        <BackgroundDiagnostic />
        <Header locale={lang} dict={{ common: dict.common }} />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
