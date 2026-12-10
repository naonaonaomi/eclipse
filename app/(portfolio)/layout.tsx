import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import PortfolioHeader from "@/components/portfolio/Header";
import PortfolioFooter from "@/components/portfolio/Footer";
import { portfolioSite } from "@/lib/constants/portfolio-site";
import { siteUrl } from "@/lib/constants/site";
import "../globals.css";

// ポートフォリオ側のルートレイアウト
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ブラウザの枠の色
export const viewport: Viewport = {
  themeColor: portfolioSite.themeColor,
};

// ポートフォリオ側の全ページに共通するメタデータ
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: portfolioSite.title, template: `%s | ${portfolioSite.title}` },
  description: portfolioSite.description,
  applicationName: portfolioSite.title,
  authors: [{ name: portfolioSite.author }],
  creator: portfolioSite.author,
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: portfolioSite.icons.ico, sizes: "32x32" },
      { url: portfolioSite.icons.svg, type: "image/svg+xml" },
    ],
    apple: portfolioSite.icons.apple,
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: portfolioSite.title,
    title: portfolioSite.title,
    description: portfolioSite.description,
    url: "/",
    locale: portfolioSite.locale,
    images: [portfolioSite.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioSite.title,
    description: portfolioSite.description,
    images: [portfolioSite.ogImage],
  },
  formatDetection: { telephone: false, email: false, address: false },
};

// 検索エンジンに伝える、サイトと作者の情報
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: portfolioSite.title,
      description: portfolioSite.description,
      inLanguage: "ja",
      author: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: portfolioSite.author,
      url: `${siteUrl}/`,
    },
  ],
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
        {/* 構造化データ */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <PortfolioHeader />
        <main className="flex-1">{children}</main>
        <PortfolioFooter />
      </body>
    </html>
  );
}
