// サイト最下部の共通フッター

import { Fragment } from "react";
import Image from "next/image";
import { socialIcons } from "@/components/eclipse/common/socialIcons";
import { gameSite, navigationItems, platformLogos, productsPath, socialLinks } from "@/lib/constants/eclipse-site";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import TopButton from "./TopButton";

export default function Footer({ locale, dict }: {
  locale: Locale;
  dict: Pick<Dictionary, "footer" | "hero">;
}) {
  const { footer } = dict;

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

      {/* 製品情報 */}
      <dl
        className="mt-[5.13vw] grid grid-cols-[auto_1fr] items-start gap-x-[5.13vw] gap-y-[2.05vw] text-[3.08vw] font-bold tracking-[.08em]
          desktop:mt-[1.25vw] desktop:gap-x-[2.08vw] desktop:gap-y-[.42vw] desktop:text-[.83vw]"
      >
        {footer.facts.map((fact) => (
          <Fragment key={fact.label}>
            <dt className="opacity-70">{fact.label}</dt>
            <dd>{fact.value}</dd>
          </Fragment>
        ))}

        {/* 対応ハード */}
        <dt className="leading-[6.15vw] opacity-70 desktop:leading-[1.67vw]">{footer.platforms}</dt>
        <dd>
          <ul className="flex flex-wrap items-center gap-x-[4.1vw] gap-y-[2.05vw] desktop:gap-x-[1.25vw] desktop:gap-y-[.42vw]">
            {platformLogos.map((logo) => (
              <li
                key={logo.name}
                className="flex h-[6.15vw] items-center desktop:h-[1.67vw]"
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
        </dd>

        {/* 対応言語 */}
        <dt className="opacity-70">{footer.languages.label}</dt>
        <dd>{footer.languages.value}</dd>
      </dl>

      {/* セクションと製品ページへのリンク */}
      <nav
        className="mt-[5.13vw] desktop:mt-[1.25vw]"
        aria-label={footer.navLabel}
      >
        <ul className="flex flex-wrap gap-x-[6.15vw] font-eclipse-menu text-[3.08vw] tracking-[.08em] desktop:gap-x-[2.08vw] desktop:text-[.83vw]">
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

      {/* 公式SNS */}
      <div className="mt-[8.21vw] border-t border-white/15 pt-[3.08vw] desktop:mt-[2.08vw] desktop:pt-[.83vw]">
        <ul className="-ml-[3.08vw] flex flex-wrap items-center desktop:-ml-[.63vw]">
          {socialLinks.map((item) => {
            const Icon = socialIcons[item.label];
            const external = item.href.startsWith("http");

            return (
              <li key={item.label}>
                <a
                  className="flex h-[11.28vw] min-h-[44px] w-[11.28vw] min-w-[44px] items-center justify-center
                    transition-[color] duration-200 hover:text-lime motion-reduce:transition-none
                    desktop:h-[2.5vw] desktop:w-[2.5vw]"
                  href={item.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  aria-label={item.label}
                >
                  <Icon className="h-[5.13vw] w-[5.13vw] flex-none desktop:h-[1.25vw] desktop:w-[1.25vw]" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
