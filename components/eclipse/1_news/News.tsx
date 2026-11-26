// 最新ニュースを横スクロールのカードで見せるNEWSセクション

"use client";

import { useEffect, useState } from "react";
import CornerBrackets from "@/components/eclipse/common/decorations/CornerBrackets";
import PanelDivider from "@/components/eclipse/common/decorations/PanelDivider";
import RiseIn from "@/components/eclipse/common/RiseIn";
import SectionTitle from "@/components/eclipse/common/SectionTitle";
import { newsFilterEvent, type NewsCategory, type NewsItem } from "@/lib/constants/eclipse-news";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import NewsCards from "./NewsCards";
import NewsFilter, { allCategories, type NewsFilterValue } from "./NewsFilter";

export default function News({ dict, newsItems }: {
  dict: Pick<Dictionary, "news">;
  newsItems: readonly NewsItem[]; // 公開日を付けた記事の一覧
}) {
  // 選択中のカテゴリ。絞り込みとカード一覧で共有する
  const [category, setCategory] = useState<NewsFilterValue>(allCategories);

  // セクションの外から送られたカテゴリに切り替える
  useEffect(() => {
    const handleFilter = (event: Event) => setCategory((event as CustomEvent<NewsCategory>).detail);

    window.addEventListener(newsFilterEvent, handleFilter);
    return () => window.removeEventListener(newsFilterEvent, handleFilter);
  }, []);

  return (
    // 地は白にごく薄く黒を混ぜた紙の色。上の余白は、上の区切りの高さに合わせる
    <section
      className="relative isolate mt-[5.38vw] bg-[color-mix(in_srgb,var(--color-black)_4%,var(--color-white))] pt-[20.51vw] pb-[12.82vw] leading-[normal] text-black [clip-path:inset(-6vw_0_-6vw_0)]
        desktop:mt-[3.44vw] desktop:pt-[8.33vw] desktop:pb-[5.21vw] desktop:[clip-path:inset(-4vw_0_-4vw_0)]"
      id="news"
      aria-labelledby="news-heading"
    >
      {/* 上の区切り */}
      <PanelDivider
        color="paper"
        flip
      />

      {/* 四隅のかぎ形 */}
      <CornerBrackets />

      {/* 見出しと絞り込み */}
      <SectionTitle
        id="news-heading"
        title="NEWS"
        width={{ mobile: "50.17vw", desktop: "15.67vw" }}
      >
        {/* カード一覧と同時に浮かび上がらせる */}
        <RiseIn watchId="news-track">
          <NewsFilter
            value={category}
            onChange={setCategory}
            label={dict.news.filterLabel}
            names={{ [allCategories]: dict.news.allCategories, ...dict.news.categories }}
            controls="news-track"
          />
        </RiseIn>
      </SectionTitle>

      {/* カード一覧 */}
      <RiseIn watchId="news-track">
        <NewsCards
          dict={dict}
          newsItems={newsItems}
          category={category}
        />
      </RiseIn>

      {/* 下の区切り */}
      <PanelDivider color="paper" />
    </section>
  );
}
