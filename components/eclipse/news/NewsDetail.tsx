// ニュース1件の画像・カテゴリ・日付・本文を見せる記事詳細

import Image from "next/image";
import Link from "next/link";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { newsCategoryAccents, type NewsItem } from "@/lib/constants/eclipse-news";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function NewsDetail({ locale, dict, item }: {
  locale: Locale;
  dict: Dictionary;
  item: NewsItem; // 表示する記事
}) {
  const text = dict.news.items[item.slug];
  const badgeColor = newsCategoryAccents[item.category] === "purple" ? "bg-purple text-white" : "bg-lime text-black";

  return (
    // 上の余白は固定ヘッダーの高さ（72px）の分だけ多く取る
    <div className="px-[4.62vw] pt-[calc(72px_+_6.15vw)] pb-[12.31vw] leading-[normal] desktop:px-0 desktop:pt-[calc(72px_+_1.25vw)] desktop:pb-[4.17vw]">
      <article className="mx-auto border border-white/30 bg-black text-white shadow-[0_6.15vw_25.64vw_color-mix(in_srgb,var(--color-black)_50%,transparent)] desktop:w-[35.42vw] desktop:shadow-[0_1.25vw_5.21vw_color-mix(in_srgb,var(--color-black)_50%,transparent)]">
        {/* 記事の画像 */}
        {item.image && (
          <div className="relative h-[34.87vw] overflow-hidden desktop:h-[13.54vw]">
            <Image
              src={item.image}
              alt={text.imageAlt ?? ""}
              fill
              sizes="(min-width: 761px) 36vw, 91vw"
              preload
              className="object-cover object-bottom"
            />
          </div>
        )}

        <div className="px-[5.64vw] py-[5.64vw] desktop:px-[1.67vw] desktop:pt-[1.46vw] desktop:pb-[1.77vw]">
          {/* カテゴリと日付 */}
          <div className="flex items-center gap-[5.13vw] desktop:gap-[1.04vw]">
            <span className={`inline-flex h-[6.92vw] min-w-[25.64vw] items-center justify-center px-[1.54vw] text-[4.87vw] leading-none font-bold tracking-[.38vw] desktop:h-[1.46vw] desktop:min-w-[5.73vw] desktop:px-[.31vw] desktop:text-[1.09vw] desktop:tracking-[.08vw] ${badgeColor}`}>
              {item.category}
            </span>
            <time
              className="text-[4.87vw] tracking-[.51vw] text-white/75 desktop:text-[.99vw] desktop:tracking-[.1vw]"
              dateTime={item.dateTime}
            >
              {item.dateTime.replaceAll("-", ".")}
            </time>
          </div>

          <h1 className="mt-[4.1vw] text-[5.64vw] leading-[1.5] font-bold desktop:mt-[1.04vw] desktop:text-[1.35vw]">
            {text.title}
          </h1>
          <p className="mt-[4.1vw] text-[4.1vw] leading-[1.9] tracking-[.04em] whitespace-pre-line desktop:mt-[.94vw] desktop:text-[.89vw]">
            {text.body}
          </p>

          {/* トップのNEWSセクションへ戻る */}
          <Link
            className="mt-[6.15vw] inline-flex min-h-[44px] items-center gap-[1.03vw] border border-white/50 py-[2.56vw] pr-[4.62vw] pl-[2.56vw] text-[3.59vw]
              transition-colors duration-200 hover:border-lime-hover hover:text-lime-hover focus-visible:outline-lime motion-reduce:transition-none desktop:mt-[1.77vw] desktop:gap-[.21vw] desktop:py-[.63vw] desktop:pr-[.94vw] desktop:pl-[.52vw] desktop:text-[.73vw]"
            href={localePath(locale, "/eclipse#news")}
          >
            <MdOutlineKeyboardArrowLeft
              className="h-[5.13vw] w-[5.13vw] flex-none desktop:h-[1.15vw] desktop:w-[1.15vw]"
              aria-hidden="true"
            />
            {dict.news.backToNews}
          </Link>
        </div>
      </article>
    </div>
  );
}
