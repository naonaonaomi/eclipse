// HEROセクションに出す、DLCの最新ニュース3件の一覧

import Link from "next/link";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import type { NewsItem } from "@/lib/constants/eclipse-news";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function HeroNews({ locale, dict, newsItems, className = "" }: {
  locale: Locale;
  dict: Dictionary;
  newsItems: readonly NewsItem[]; // 公開日を付けた記事の一覧
  className?: string;             // 置き場所と幅を決めるクラス
}) {
  // 一覧に出す記事。新しい順に並んだ記事からDLCだけを選び、先頭の3件を取る
  const dlcNews = newsItems.filter((item) => item.category === "DLC").slice(0, 3);

  return (
    <section
      className={className}
      aria-labelledby="dlc-title"
    >
      <div className="flex items-center gap-[3.59vw] desktop:gap-[1.1vw]">
        <h2
          className="m-0 text-[3.33vw] font-normal tracking-[1.03vw] desktop:text-[.9vw] desktop:tracking-[.21vw]"
          id="dlc-title"
        >
          DLC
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
        {dlcNews.map((item, index) => (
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
              {(index === 0 || item.isNew) && (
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
