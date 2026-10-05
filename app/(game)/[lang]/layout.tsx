import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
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

// NEWSの見出しや日付に使う幅の狭い欧文フォント
const eclipseNarrow = localFont({
  src: [
    { path: "../../fonts/narrow-regular.woff", weight: "400" },
    { path: "../../fonts/narrow-bold.woff", weight: "700" },
  ],
  variable: "--font-eclipse-narrow",
  display: "swap",
});

// 対応ロケール分のページをビルド時に生成する。
// config.ts の locales に足せば自動で増える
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
      className={`${geistSans.variable} ${geistMono.variable} ${eclipseNarrow.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-black">
        <Header locale={lang} dict={{ common: dict.common }} />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
