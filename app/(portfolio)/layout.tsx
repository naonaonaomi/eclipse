import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import PortfolioHeader from "@/components/portfolio/Header";
import PortfolioFooter from "@/components/portfolio/Footer";
import "../globals.css";

// ポートフォリオ世界のルートレイアウト。
// ゲーム側は <html lang> をロケールで切り替える必要があるため、
// ルートレイアウトを2つに分けている（app/(game)/[lang]/layout.tsx 参照）
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Naomi Portfolio",
  description: "ゲームWeb制作ポートフォリオ",
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <PortfolioHeader />
        <main className="flex-1">{children}</main>
        <PortfolioFooter />
      </body>
    </html>
  );
}
