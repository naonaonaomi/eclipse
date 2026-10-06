import type { Metadata } from "next";
import { Arimo, Gelasio, Geist, Geist_Mono, Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import { notFound } from "next/navigation";
import Header from "@/components/eclipse/header/Header";
import { gameSite } from "@/lib/constants/eclipse-site";
import { isLocale, locales, localeMeta } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import "../../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
      className={`${geistSans.variable} ${geistMono.variable} ${eclipseLatin.variable} ${eclipseJp.variable} ${eclipseSerifLatin.variable} ${eclipseSerifJp.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-eclipse text-black">
        <Header locale={lang} dict={{ common: dict.common }} />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
