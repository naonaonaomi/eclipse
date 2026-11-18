// 最新ニュースを横スクロールのカードで見せるNEWSセクション

"use client";

import { useState } from "react";
import SectionTitle from "@/components/eclipse/common/SectionTitle";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import NewsCards from "./NewsCards";
import NewsFilter, { allCategories, type NewsFilterValue } from "./NewsFilter";

export default function News({ dict }: {
  dict: Pick<Dictionary, "news">;
}) {
  // 絞り込みで選択中のカテゴリ。見出しの絞り込みとカード一覧で共有する
  const [category, setCategory] = useState<NewsFilterValue>(allCategories);

  return (
    // 地は白にごく薄く黒を混ぜた紙の色。before は上下の端にだけ見える斜めの縞
    <section
      className="relative isolate overflow-hidden bg-[color-mix(in_srgb,var(--color-black)_4%,var(--color-white))] bg-[radial-gradient(ellipse_at_90%_3%,color-mix(in_srgb,var(--color-white)_60%,transparent),transparent_50%),linear-gradient(113deg,transparent_2%,var(--streak)_2.2%,transparent_2.5%,transparent_48%,var(--streak)_48.2%,transparent_58%)] pt-[15.38vw] pb-[12.82vw] leading-[normal] text-black [--streak:color-mix(in_srgb,var(--color-black)_5%,transparent)]
        before:absolute before:inset-0 before:-z-2 before:bg-[repeating-linear-gradient(107deg,transparent_0_5.9vw,var(--streak)_6.41vw_11.03vw,transparent_11.28vw_17.69vw)] before:opacity-45 before:[mask-image:linear-gradient(transparent_0,var(--color-black)_4%,transparent_21%,transparent_84%,var(--color-black)_100%)] desktop:pt-[6.25vw] desktop:pb-[5.21vw] desktop:before:bg-[repeating-linear-gradient(107deg,transparent_0_1.2vw,var(--streak)_1.3vw_2.24vw,transparent_2.29vw_3.59vw)]"
      id="news"
      aria-labelledby="news-heading"
    >
      {/* 背景の斜めストライプ */}
      <div
        className="absolute -top-[51.28vw] left-[54%] -z-1 h-[92.31vw] w-[123.08vw] -skew-x-[19deg] bg-[repeating-linear-gradient(90deg,var(--streak)_0_5.38vw,transparent_5.38vw_14.1vw)]
          desktop:-top-[10.42vw] desktop:h-[18.75vw] desktop:w-[25vw] desktop:bg-[repeating-linear-gradient(90deg,var(--streak)_0_1.09vw,transparent_1.09vw_2.86vw)]"
        aria-hidden="true"
      ></div>

      {/* 見出しと絞り込み */}
      <SectionTitle
        id="news-heading"
        title="NEWS"
        width={{ mobile: "50.17vw", desktop: "15.67vw" }}
      >
        <NewsFilter
          value={category}
          onChange={setCategory}
          label={dict.news.filterLabel}
          controls="news-track"
        />
      </SectionTitle>

      {/* カード一覧 */}
      <NewsCards
        dict={dict}
        category={category}
      />
    </section>
  );
}
