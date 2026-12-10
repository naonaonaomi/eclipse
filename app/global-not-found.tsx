import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { portfolioSite } from "@/lib/constants/portfolio-site";
import { siteUrl } from "@/lib/constants/site";
import "./globals.css";

// ほかのページで先読みされないよう、フォントの先読みは止める
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

// ブラウザの枠の色
export const viewport: Viewport = {
  themeColor: portfolioSite.themeColor,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `ページが見つかりません | ${portfolioSite.title}`,
  description: "お探しのページは見つかりませんでした。",
  icons: {
    icon: [
      { url: portfolioSite.icons.ico, sizes: "32x32" },
      { url: portfolioSite.icons.svg, type: "image/svg+xml" },
    ],
    apple: portfolioSite.icons.apple,
  },
};

// どのページにも当てはまらないURLに出す、サイト全体の404ページ
export default function GlobalNotFound() {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-black">
        <main className="relative flex min-h-[100svh] flex-1 flex-col overflow-hidden px-[8.21vw] pt-[8.21vw] pb-[82.05vw] desktop:justify-center desktop:px-[6.25vw] desktop:py-[6.25vw]">
          {/* 背景の方眼 */}
          <div
            className="pointer-events-none absolute inset-0
              bg-[linear-gradient(var(--grid-line)_0_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_0_1px,transparent_1px)] bg-[length:var(--grid-cell)_var(--grid-cell)]
              [mask-image:linear-gradient(100deg,black,transparent_78%)]"
            aria-hidden="true"
          />

          {/* ライムの面と大きな番号 */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[71.79vw] items-end justify-end bg-lime pr-[6.15vw] pb-[6.15vw] [clip-path:polygon(0_38%,100%_0,100%_100%,0_100%)]
              desktop:inset-y-0 desktop:right-0 desktop:left-auto desktop:h-auto desktop:w-[46.88vw] desktop:items-center desktop:justify-center desktop:pr-0 desktop:pb-0 desktop:pl-[7.29vw]
              desktop:[clip-path:polygon(30%_0,100%_0,100%_100%,0_100%)]"
            aria-hidden="true"
          >
            <p className="text-[38.46vw] leading-[.8] font-extrabold tracking-[-.05em] desktop:text-[18.75vw]">404</p>
          </div>

          {/* サイト名 */}
          <Link
            className="relative flex min-h-[44px] items-center gap-[3.08vw] self-start desktop:absolute desktop:top-[3.13vw] desktop:left-[6.25vw] desktop:gap-[.83vw]"
            href="/"
          >
            <Image
              src={portfolioSite.icons.svg}
              alt=""
              width={64}
              height={64}
              unoptimized
              className="h-[9.23vw] w-[9.23vw] flex-none desktop:h-[2.29vw] desktop:w-[2.29vw]"
            />
            <span className="font-mono text-[3.08vw] font-medium tracking-[.22em] uppercase desktop:text-[.78vw]">{portfolioSite.title}</span>
          </Link>

          {/* 案内の文章 */}
          <div className="relative mt-[20.51vw] desktop:mt-0 desktop:w-[44vw]">
            <p className="font-mono text-[3.08vw] font-medium tracking-[.22em] text-purple desktop:text-[.78vw]">ERROR 404 — NOT FOUND</p>
            <h1 className="mt-[5.13vw] text-[9.74vw] leading-[1.25] font-extrabold tracking-[-.02em] desktop:mt-[1.56vw] desktop:text-[4.17vw]">
              ページが<br />見つかりません
            </h1>
            <span
              className="mt-[7.18vw] block h-[1.54vw] w-[19.49vw] bg-purple desktop:mt-[2.08vw] desktop:h-[.31vw] desktop:w-[3.96vw]"
              aria-hidden="true"
            />
            <p className="mt-[7.18vw] text-[3.85vw] leading-[1.9] desktop:mt-[2.08vw] desktop:text-[1.04vw]">
              お探しのページは、移動または削除された可能性があります。
              <br className="hidden desktop:block" />
              URLをご確認のうえ、トップページからお探しください。
            </p>

            {/* トップへ戻るリンク */}
            <Link
              className="group mt-[9.23vw] inline-flex h-[14.36vw] min-h-[44px] items-center gap-[3.08vw] bg-black pr-[6.15vw] pl-[8.21vw] text-[3.85vw] font-bold tracking-[.08em] text-white
                transition-[background-color] duration-200 hover:bg-purple focus-visible:bg-purple motion-reduce:transition-none
                desktop:mt-[2.6vw] desktop:h-[3.33vw] desktop:gap-[.83vw] desktop:pr-[1.56vw] desktop:pl-[2.08vw] desktop:text-[.94vw]"
              href="/"
            >
              トップページへ戻る
              <MdOutlineKeyboardArrowRight
                className="h-[5.64vw] w-[5.64vw] flex-none
                  transition-[translate] duration-200 ease-out group-hover:translate-x-[1.03vw] group-focus-visible:translate-x-[1.03vw] motion-reduce:transition-none
                  desktop:h-[1.46vw] desktop:w-[1.46vw] desktop:group-hover:translate-x-[.26vw] desktop:group-focus-visible:translate-x-[.26vw]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
