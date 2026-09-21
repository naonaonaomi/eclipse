import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import GameHeader from "@/components/eclipse/Header";
import GameFooter from "@/components/eclipse/Footer";
import { buildNavGroups } from "@/lib/eclipse/shared/navigation";
import { gameSite } from "@/lib/eclipse/shared/site";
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink-50 text-ink-900">
        <GameHeader
          locale={lang}
          navGroups={buildNavGroups(lang, dict)}
          labels={{
            top: dict.nav.top,
            language: dict.common.language,
            backToPortfolio: dict.common.backToPortfolio,
            openMenu: dict.common.openMenu,
            closeMenu: dict.common.closeMenu,
          }}
        />
        <main className="flex-1">{children}</main>
        <GameFooter locale={lang} dict={dict} />
      </body>
    </html>
  );
}
