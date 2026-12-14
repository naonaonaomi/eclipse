import type { Metadata, Viewport } from "next";
import FixedBackdrop from "@/components/common/layout/FixedBackdrop";
import StatusScreen from "@/components/status/StatusScreen";
import { gameSite, siteUrl } from "@/lib/constants/site";
import { fontVariables } from "@/lib/fonts";
import { defaultLocale, localeMeta } from "@/lib/i18n/config";
import meta from "@/lib/i18n/dictionaries/meta/ja";
import "./globals.css";

// ブラウザの枠の色と、CSSを読み込む前の地の色
export const viewport: Viewport = {
  themeColor: gameSite.themeColor,
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: meta.homeTitle,
  description: meta.description,
  icons: {
    icon: [
      { url: gameSite.icons.ico, sizes: "16x16 32x32 48x48 256x256" },
      { url: gameSite.icons.png, type: "image/png", sizes: "256x256" },
    ],
    apple: gameSite.icons.apple,
  },
};

// どのページにも当てはまらないURLに出す、サイト全体の404ページ。既定の言語で出す
export default function GlobalNotFound() {
  return (
    <html
      lang={defaultLocale}
      className={`${fontVariables(localeMeta[defaultLocale].base)} h-full antialiased [scrollbar-color:var(--color-lime)_color-mix(in_srgb,var(--color-black)_96%,var(--color-white))]`}
    >
      <body className="flex min-h-full flex-col bg-black font-eclipse text-black">
        <FixedBackdrop />
        <main className="relative z-[1] flex-1">
          <StatusScreen kind="notFound" />
        </main>
      </body>
    </html>
  );
}
