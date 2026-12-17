// サイト最下部の共通フッター。アラビア語では左右を反転させる

"use client";

import Image from "next/image";
import Link from "next/link";
import { gameSite, homePath, platformLogos } from "@/lib/constants/site";
import { localeMeta, localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { scrollToTop } from "@/lib/utils/scroll";
import TopButton from "./TopButton";

// 製品情報の1項目の枠。項目名と内容を横に並べる
const factCell = "grid grid-cols-[20.51vw_1fr] gap-x-[4.1vw] py-[2.31vw] desktop:grid-cols-[7.29vw_1fr] desktop:gap-x-[1.67vw] desktop:py-[.73vw]";

// 製品情報の項目名
const factLabel = "text-[2.82vw] font-bold tracking-[.08em] text-white/60 desktop:text-[.78vw]";

export default function Footer({ locale, dict }: {
  locale: Locale;
  dict: Pick<Dictionary, "footer" | "hero">;
}) {
  const { footer } = dict;

  return (
    <footer
      className="bg-black px-[var(--gutter-wide)] pt-[5.13vw] pb-[15.38vw] leading-[normal] text-white
        desktop:pt-[3.13vw] desktop:pb-[5.21vw]"
      dir={localeMeta[locale].dir}
    >
      <div className="relative desktop:grid desktop:grid-cols-[29.17vw_1fr] desktop:items-start desktop:gap-x-[6.25vw]">
        <div className="flex items-start justify-between desktop:contents">
          {/* タイトルロゴ */}
          <Link
            className="block
              transition-[filter,translate] duration-200 focus-visible:outline-lime! motion-reduce:transition-none
              desktop:hover:[filter:drop-shadow(0_.21vw_.21vw_#000)] desktop:active:translate-y-[.16vw]
              desktop:active:[filter:drop-shadow(0_.05vw_.05vw_#000)]"
            href={localePath(locale, homePath)}
            onClick={(event) => {
              // TOPページにいるときだけ、移動せずに先頭へ戻る
              if (!document.getElementById("top")) return;

              event.preventDefault();
              scrollToTop();
            }}
          >
            <Image
              src="/logo/white.png"
              alt={`${gameSite.title} ${dict.hero.subtitle}`}
              width={2021}
              height={410}
              sizes="(min-width: 761px) 30vw, 59vw"
              className="w-[58.97vw] desktop:w-[29.17vw]"
            />
          </Link>

          {/* TOPへ戻るボタン */}
          <div className="desktop:absolute desktop:top-0 desktop:end-0">
            <TopButton label={footer.toTop} />
          </div>
        </div>

        {/* 製品情報 */}
        <dl className="mt-[10.26vw] desktop:-mt-[.73vw]">
          {footer.facts.map((fact) => (
            <div
              key={fact.label}
              className={`${factCell} items-baseline`}
            >
              <dt className={factLabel}>{fact.label}</dt>
              <dd className="text-[3.33vw] font-bold tracking-[.06em] desktop:text-[1.04vw]">{fact.value}</dd>
            </div>
          ))}

          {/* 対応ハード */}
          <div className={`${factCell} items-center`}>
            <dt className={factLabel}>{footer.platforms}</dt>
            <dd>
              <ul className="flex flex-wrap items-center gap-x-[4.1vw] gap-y-[2.05vw] desktop:gap-x-[1.67vw] desktop:gap-y-[.42vw]">
                {platformLogos.map((logo) => (
                  <li
                    key={logo.name}
                    className="flex h-[6.15vw] items-center desktop:h-[1.88vw]"
                  >
                    <Image
                      src={`/platform-logos/${logo.file}white.svg`}
                      alt={logo.name}
                      width={logo.width}
                      height={logo.height}
                      className={`${logo.size} w-auto`}
                    />
                  </li>
                ))}
              </ul>
            </dd>
          </div>

          {/* 対応言語 */}
          <div className={`${factCell} items-baseline`}>
            <dt className={factLabel}>{footer.languages.label}</dt>
            <dd className="text-[3.08vw] leading-[1.8] font-medium tracking-[.06em] desktop:text-[.89vw]">{footer.languages.value}</dd>
          </div>
        </dl>
      </div>

      {/* 注意書き */}
      <div className="mt-[6.15vw] border-t border-white/15 pt-[8.21vw] desktop:mt-[1.88vw] desktop:pt-[2.6vw]">
        <p
          className="flex items-center gap-[2.56vw] font-eclipse-menu text-[2.82vw] tracking-[.24em] text-lime
            desktop:gap-[.73vw] desktop:text-[.78vw]"
        >
          <Slashes />
          NOTICE
          {/* 字間の分だけ左へ寄せる */}
          <Slashes className="-ms-[.24em]" />
        </p>
        <ul
          className="mt-[6.15vw] grid gap-[3.08vw] text-[2.82vw] leading-[1.8] tracking-[.04em] text-white/70
            desktop:mt-[1.88vw] desktop:grid-cols-3 desktop:gap-[3.13vw] desktop:text-[.78vw]"
        >
          {footer.notices.map((notice) => (
            <li
              key={notice}
              className="relative ps-[3.59vw] before:absolute before:start-0 before:top-[.9em] before:h-[1.03vw] before:w-[1.03vw]
                before:-translate-y-1/2 before:bg-lime/70
                desktop:ps-[1.04vw] desktop:before:h-[.31vw] desktop:before:w-[.31vw]"
            >
              {notice}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

// 見出しの脇に添える、ライムの平行四辺形の並び
function Slashes({ className = "" }: {
  className?: string;
}) {
  return (
    <span
      className={`flex flex-none gap-[1.03vw] desktop:gap-[.26vw] ${className}`}
      aria-hidden="true"
    >
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className="h-[2.56vw] w-[1.03vw] -skew-x-[24deg] bg-lime desktop:h-[.73vw] desktop:w-[.26vw]"
        />
      ))}
    </span>
  );
}
