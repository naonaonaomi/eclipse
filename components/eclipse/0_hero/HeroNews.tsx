// HEROセクションに出す、追加コンテンツの最新ニュース3件の一覧

"use client";

import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { newsFilterEvent, type NewsCategory, type NewsItem } from "@/lib/constants/eclipse-news";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// 一覧に出すカテゴリ。MORE を押したときも、NEWSセクションをこのカテゴリで絞り込む
const category: NewsCategory = "DLC";

// 文章の中の日付（1月8日、2027年1月8日、January 8, 2027 など）を見つける
const datePattern = /((?:\d{4}年)?\d{1,2}月\d{1,2}日|[A-Z][a-z]+ \d{1,2}(?:, \d{4})?)/;

// 文章を日付とそれ以外に分け、日付は途中で折り返さない span で包む
function keepDates(text: string) {
  return text.split(datePattern).map((part, index) => (
    index % 2 === 1
      ? <span key={index} className="whitespace-nowrap">{part}</span>
      : part
  ));
}

export default function HeroNews({ dict, newsItems }: {
  dict: Dictionary;
  newsItems: readonly NewsItem[]; // 公開日を付けた記事の一覧
}) {
  // 新しい順に並んだ記事から、先頭の3件を出す
  const dlcNews = newsItems.filter((item) => item.category === category).slice(0, 3);

  return (
    <section aria-labelledby="dlc-title">
      <div className="flex items-center gap-[3.59vw] desktop:gap-[1.1vw]">
        <h2
          className="text-[3.33vw] font-normal tracking-[1.03vw] desktop:text-[.9vw] desktop:tracking-[.21vw]"
          id="dlc-title"
        >
          {dict.news.categories[category]}
        </h2>
        {/* MORE リンク */}
        <a
          className="ml-auto inline-flex items-center gap-[2.56vw] text-[2.82vw] tracking-[.77vw] desktop:gap-[.5vw] desktop:text-[.85vw] desktop:tracking-[.16vw]"
          href="#news"
          onClick={(event) => {
            // URLに #news を付けずに、NEWSセクションを絞り込んで移動する
            event.preventDefault();
            window.dispatchEvent(new CustomEvent(newsFilterEvent, { detail: category }));
            document.getElementById("news")?.scrollIntoView();
          }}
        >
          MORE
          <MdOutlineKeyboardArrowRight
            className="h-[5.13vw] w-[5.13vw] flex-none desktop:h-[1.4vw] desktop:w-[1.4vw]"
            aria-hidden="true"
          />
        </a>
      </div>
      <ul className="mt-[2.56vw] border-t border-t-white/50 pt-[2.05vw] desktop:mt-[.4vw] desktop:pt-[.7vw]">
        {dlcNews.map((item, index) => (
          <li
            key={item.slug}
            className="-ml-[1.03vw] mb-[1.27vw] desktop:mb-[.4vw] desktop:ml-[.3vw]"
          >
            {/* 記事のページがまだないので href を付けず、押しても何も起きない */}
            <a
              className="flex items-center gap-[3.08vw] px-[1.03vw] py-[1.03vw] text-[2.56vw] tracking-[0] whitespace-normal
                hover:bg-lime-hover/15 desktop:gap-[2vw] desktop:px-[.3vw] desktop:py-[.2vw] desktop:text-[.73vw] desktop:tracking-[.02vw]"
            >
              <time
                className="flex-none tracking-[0]"
                dateTime={item.date.replaceAll(".", "-")}
              >
                {item.date}
              </time>
              <span className="[word-break:auto-phrase]">{keepDates(dict.news.items[item.slug].title)}</span>
              {(index === 0 || item.isNew) && (
                <b className="flex-none bg-lime px-[1.03vw] py-[.51vw] text-[2.05vw] font-medium text-black desktop:-ml-[1.2vw] desktop:px-[.45vw] desktop:py-[.2vw] desktop:text-[.6vw]">
                  {dict.news.newLabel}
                </b>
              )}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
