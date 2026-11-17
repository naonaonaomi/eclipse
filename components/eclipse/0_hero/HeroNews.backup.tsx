// HEROセクションから外した「最新のニュース３件」の退避ファイル。どこからも使っていない
// 復活させるときは Hero.tsx の Version 見出しの直後に <HeroNews locale={locale} dict={dict} /> を置く

import Link from "next/link";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { newsItems } from "@/lib/constants/eclipse-news";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// 一覧に出す件数
const heroNewsCount = 3;

export default function HeroNews({ locale, dict }: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section
      className="mt-[5.13vw] w-[82.05vw] desktop:mt-[1.6vw] desktop:ml-[2vw] desktop:w-auto desktop:border-l desktop:border-l-white/50 desktop:pl-[1.5vw]"
      aria-labelledby="news-title"
    >
      <div className="flex items-center gap-[3.59vw] desktop:gap-[1.1vw]">
        <h2
          className="m-0 text-[3.33vw] font-normal tracking-[1.03vw] desktop:text-[.9vw] desktop:tracking-[.21vw]"
          id="news-title"
        >
          NEWS
        </h2>
        <Link
          className="ml-auto inline-flex items-center gap-[2.56vw] text-[2.82vw] tracking-[.77vw] desktop:gap-[.5vw] desktop:text-[.85vw] desktop:tracking-[.16vw]"
          href={localePath(locale, "/eclipse/news")}
        >
          MORE
          <MdOutlineKeyboardArrowRight
            className="h-[5.13vw] w-[5.13vw] flex-none desktop:h-[1.4vw] desktop:w-[1.4vw]"
            aria-hidden="true"
          />
        </Link>
      </div>
      <ul className="mt-[2.56vw] list-none border-t border-t-white/50 pt-[2.05vw] desktop:mt-[.4vw] desktop:pt-[.7vw]">
        {newsItems.slice(0, heroNewsCount).map((item) => (
          <li
            key={item.slug}
            className="-ml-[1.03vw] mb-[1.27vw] desktop:mb-[.4vw] desktop:ml-[.3vw]"
          >
            <Link
              className="flex items-center gap-[3.08vw] px-[1.03vw] py-[1.03vw] text-[2.56vw] tracking-[0] whitespace-normal
                transition-[background-color,filter] duration-200 hover:bg-lime-hover/15 desktop:gap-[2vw] desktop:px-[.3vw] desktop:py-[.2vw] desktop:text-[.73vw] desktop:tracking-[.02vw] desktop:whitespace-nowrap"
              href={localePath(locale, `/eclipse/news/${item.slug}`)}
            >
              <time
                className="flex-none tracking-[0]"
                dateTime={item.date.replaceAll(".", "-")}
              >
                {item.date}
              </time>
              <span>{dict.news.items[item.slug].title}</span>
              {item.isNew && (
                <b className="bg-lime px-[1.03vw] py-[.51vw] text-[2.05vw] font-medium text-black desktop:-ml-[1.2vw] desktop:px-[.45vw] desktop:py-[.2vw] desktop:text-[.6vw]">
                  {dict.news.newLabel}
                </b>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
