// ニュースページの記事の一覧。1件を1行で見せる

"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { newsImage, type NewsItem } from "@/lib/constants/news";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { preloadNewsViewerImage } from "./NewsViewer";

// 順番にずらして出す行の数。残りは同時に出す
const staggerCount = 8;

export default function NewsList({ id, dict, newsItems, showCategory, onOpen }: {
  id: string;                       // 絞り込みのボタンから指す id
  dict: Pick<Dictionary, "news">;
  newsItems: readonly NewsItem[];   // 並べる記事。新しい順
  showCategory: boolean;            // 各行にカテゴリを出すか
  onOpen: (item: NewsItem) => void; // 行を押したときに呼ぶ
}) {
  return (
    <ul id={id}>
      {newsItems.map((item, index) => {
        const text = dict.news.items[item.slug];

        return (
          // --i は現れる順番
          <li
            key={item.slug}
            className="animate-rise border-b border-black/10 [animation-delay:calc(var(--i)_*_50ms)] motion-reduce:animate-none"
            style={{ "--i": Math.min(index, staggerCount) } as CSSProperties}
          >
            <article
              className="group relative grid grid-cols-[30.77vw_1fr] items-start gap-x-[4.1vw] py-[6.15vw] before:absolute before:inset-0 before:opacity-0
                before:bg-[linear-gradient(90deg,color-mix(in_srgb,var(--color-lime)_45%,transparent),transparent_70%)]
                before:transition-opacity before:duration-300 before:ease-out has-[:active]:before:opacity-100 has-[:active]:before:duration-0
                has-[:focus-visible]:before:opacity-100 has-[:focus-visible]:before:duration-0 motion-reduce:before:transition-none
                desktop:grid-cols-[10.42vw_1fr_2.92vw] desktop:items-center desktop:gap-x-[1.88vw] desktop:px-[1.67vw] desktop:py-[1.67vw] desktop:hover:before:opacity-100
                desktop:hover:before:duration-0"
            >
              {/* 画像 */}
              <div className="relative aspect-[16/9] bg-black">
                <Image
                  src={newsImage(item.id)}
                  alt={text.imageAlt ?? ""}
                  fill
                  sizes="(min-width: 761px) 11vw, 31vw"
                  className="object-cover object-top"
                />
              </div>

              {/* 文章 */}
              <div className="relative min-w-0">
                {/* 日付とカテゴリと今の状況 */}
                <div className="flex flex-wrap items-center gap-x-[2.05vw] gap-y-[1.03vw] leading-none desktop:gap-x-[.63vw]">
                  <time
                    className="font-eclipse-menu text-[3.08vw] tracking-[.06em] text-purple/50 desktop:text-[.83vw] desktop:text-purple/70"
                    dateTime={item.date.replaceAll(".", "-")}
                  >
                    {item.date}
                  </time>
                  {showCategory && (
                    <span
                      className="flex h-[4.62vw] flex-none items-center border border-black/15 px-[1.54vw] text-[2.56vw] font-bold tracking-[.1em] text-black/50
                        desktop:h-[1.25vw] desktop:px-[.52vw] desktop:text-[.68vw]"
                    >
                      {item.category}
                    </span>
                  )}
                  {item.state && (
                    <span
                      className="flex h-[4.62vw] flex-none items-center border border-black/60 px-[1.54vw] text-[2.82vw] font-bold tracking-[.06em]
                        desktop:h-[1.25vw] desktop:px-[.52vw] desktop:text-[.73vw]"
                    >
                      {dict.news.states[item.state]}
                    </span>
                  )}
                </div>

                <h3
                  className="mt-[2.05vw] text-[3.85vw] leading-[1.5] font-bold [overflow-wrap:anywhere] [word-break:auto-phrase]
                    desktop:mt-[.52vw] desktop:text-[1.25vw] desktop:leading-[1.4]"
                >
                  {text.title}
                </h3>
                {/* 本文の1行目 */}
                <p className="mt-[.31vw] hidden text-[.94vw] leading-[1.7] text-black/65 desktop:line-clamp-1">{text.body.split("\n")[0]}</p>
              </div>

              {/* PCだけに出す矢印 */}
              <MdOutlineKeyboardArrowRight
                className="relative hidden h-[1.46vw] w-[1.46vw] justify-self-end
                  transition-[translate] duration-200 group-hover:translate-x-[.21vw] group-has-[:focus-visible]:translate-x-[.21vw] motion-reduce:transition-none
                  desktop:block"
                aria-hidden="true"
              />

              {/* 拡大ボタン */}
              <button
                className="absolute inset-0 cursor-pointer focus-visible:outline-offset-0!"
                type="button"
                onClick={() => onOpen(item)}
                onPointerEnter={() => preloadNewsViewerImage(item)}
                onFocus={() => preloadNewsViewerImage(item)}
                aria-label={`${dict.news.viewerOpen}: ${text.title}`}
              />
            </article>
          </li>
        );
      })}
    </ul>
  );
}
