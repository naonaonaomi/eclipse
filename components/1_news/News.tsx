// ニュースページの本体。カテゴリの絞り込みと記事の一覧をまとめたNEWSセクション

"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import PanelDivider from "@/components/common/decorations/PanelDivider";
import RiseIn from "@/components/common/section/RiseIn";
import SectionTitle from "@/components/common/section/SectionTitle";
import { newsCategories, newsCategoryParam, newsCategoryQuery, type NewsItem } from "@/lib/constants/news";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import NewsCategoryFilter, { allCategories, type NewsFilterValue } from "./parts/NewsCategoryFilter";
import NewsList from "./parts/NewsList";
import NewsViewer from "./parts/NewsViewer";

// 記事の一覧の id
const listId = "news-list";

export default function News({ dict, newsItems }: {
  dict: Pick<Dictionary, "news">;
  newsItems: readonly NewsItem[]; // 公開日を付けた記事の一覧
}) {
  const text = dict.news;
  const [viewed, setViewed] = useState<NewsItem>(); // 拡大している記事。閉じているときは undefined

  // 選択中のカテゴリ。URLのパラメーターから決める
  const requested = useSearchParams().get(newsCategoryParam);
  const category: NewsFilterValue = newsCategories.find((name) => name.toLowerCase() === requested) ?? allCategories;

  // 選んだカテゴリの記事
  const shownItems = newsItems.filter((item) => category === allCategories || item.category === category);

  // 選択肢ごとの表示名
  const names = { [allCategories]: text.allCategories, ...text.categories };

  // 選んだカテゴリをURLに残す。ページは移動しない
  const selectCategory = (next: NewsFilterValue) => {
    window.history.replaceState(null, "", next === allCategories ? window.location.pathname : newsCategoryQuery(next));
  };

  return (
    // 地は紙の色。上下の余白は区切りの高さ分
    <section
      className="relative mt-[5.38vw] mb-[15.64vw] bg-[color-mix(in_srgb,var(--color-black)_4%,var(--color-white))] pt-[10.26vw]
        pb-[25.64vw] leading-[normal] text-black
        desktop:mt-[3.44vw] desktop:mb-[6.77vw] desktop:flex-1 desktop:pt-[4.17vw] desktop:pb-[8.33vw]"
      id="news"
      aria-labelledby="news-heading"
    >
      {/* 上の区切り */}
      <PanelDivider
        color="paper"
        inverted
      />

      {/* 見出しと絞り込み */}
      <SectionTitle
        id="news-heading"
        title="NEWS"
        width={{ mobile: "50.17vw", desktop: "15.67vw" }}
      >
        <RiseIn>
          <NewsCategoryFilter
            value={category}
            onChange={selectCategory}
            label={text.filterLabel}
            names={names}
            controls={listId}
          />
        </RiseIn>
      </SectionTitle>

      {/* 記事の一覧。スマホの幅は絞り込みに合わせる */}
      <RiseIn
        key={category}
        className="relative -mt-[2.05vw] px-[calc(var(--gutter)_+_2.56vw)]
          desktop:mx-auto desktop:mt-[1.56vw] desktop:w-[72.92vw] desktop:px-0"
      >
        <NewsList
          id={listId}
          dict={dict}
          newsItems={shownItems}
          showCategory={category === allCategories}
          onOpen={setViewed}
        />
      </RiseIn>

      {/* 読み上げ用の絞り込み結果 */}
      <p className="sr-only" role="status" aria-live="polite">
        {text.resultStatus.replace("{category}", names[category]).replace("{count}", String(shownItems.length))}
      </p>

      {/* 記事の拡大表示 */}
      <NewsViewer
        item={viewed}
        dict={dict}
        onClose={() => setViewed(undefined)}
      />

      {/* 下の区切り */}
      <PanelDivider
        color="paper"
        flip
        inverted
      />
    </section>
  );
}
