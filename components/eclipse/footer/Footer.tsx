// サイト最下部の共通フッター

import Image from "next/image";
import { gameSite, navigationItems, platformLogos, productsPath } from "@/lib/constants/eclipse-site";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import TopButton from "./TopButton";

export default function Footer({ locale, dict, release }: {
  locale: Locale;
  dict: Pick<Dictionary, "footer" | "hero">;
  release: { date: string; year: string }; // 発売日と発売年
}) {
  const { footer } = dict;

  // 発売日とジャンル
  const facts = [
    footer.release.replace("{date}", release.date),
    footer.genre,
  ];

  return (
    <footer className="bg-black px-[var(--gutter)] py-[15.38vw] leading-[normal] text-white desktop:py-[3.13vw]">
      <div className="flex items-start justify-between">
        {/* タイトルロゴ */}
        <a
          className="block"
          href={localePath(locale, "/eclipse")}
        >
          <Image
            src="/eclipse/logo/white.png"
            alt={`${gameSite.title} ${dict.hero.subtitle}`}
            width={2021}
            height={410}
            sizes="(min-width: 761px) 26vw, 52vw"
            className="block h-auto w-[51.28vw] desktop:w-[26.04vw]"
          />
        </a>

        {/* TOPへ戻るボタン */}
        <TopButton label={footer.toTop} />
      </div>

      {/* 発売情報 */}
      <ul
        className="mt-[5.13vw] flex flex-col gap-[1.54vw] text-[3.08vw] font-bold tracking-[.08em]
          desktop:mt-[1.25vw] desktop:gap-[.31vw] desktop:text-[.83vw]"
      >
        {facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>

      {/* 対応機種 */}
      <div
        className="mt-[3.08vw] flex flex-col gap-[2.05vw] text-[3.08vw] font-bold tracking-[.08em]
          desktop:mt-[.63vw] desktop:flex-row desktop:items-center desktop:gap-[1.25vw] desktop:text-[.83vw]"
      >
        <p id="footer-platforms">{footer.platforms}</p>
        <ul
          className="flex h-[6.15vw] items-center gap-[4.1vw] desktop:h-[1.67vw] desktop:gap-[1.25vw]"
          aria-labelledby="footer-platforms"
        >
          {platformLogos.map((logo) => (
            <li
              key={logo.name}
              className="flex h-full items-center"
            >
              <Image
                src={`/eclipse/platform-logos/${logo.file}white.svg`}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                className={`${logo.size} w-auto`}
              />
            </li>
          ))}
        </ul>
      </div>

      {/* セクションと製品ページへのリンク */}
      <nav
        className="mt-[5.13vw] desktop:mt-[1.25vw]"
        aria-label={footer.navLabel}
      >
        <ul className="flex flex-wrap gap-x-[6.15vw] text-[3.08vw] font-bold tracking-[.08em] desktop:gap-x-[2.08vw] desktop:text-[.83vw]">
          {navigationItems.map((item) => (
            <li key={item.id}>
              <a
                className="flex min-h-[44px] items-center transition-[color] duration-200 hover:text-lime motion-reduce:transition-none"
                href={item.id === "products" ? localePath(locale, productsPath) : `${localePath(locale, "/eclipse")}#${item.id}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* 注意書き */}
      <ul className="mt-[5.13vw] flex flex-col gap-[1.54vw] text-[2.56vw] leading-[1.6] opacity-70 desktop:mt-[1.25vw] desktop:gap-[.31vw] desktop:text-[.68vw]">
        {footer.notices.map((notice) => (
          <li key={notice}>{notice}</li>
        ))}
      </ul>

      {/* 著作権表示 */}
      <p
        className="mt-[8.21vw] border-t border-white/15 pt-[5.13vw] text-[2.56vw] tracking-[.08em]
          desktop:mt-[2.08vw] desktop:pt-[1.25vw] desktop:text-[.68vw]"
      >
        <small className="text-[length:inherit]">© {release.year} {gameSite.copyrightHolder}</small>
      </p>
    </footer>
  );
}
