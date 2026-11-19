// 最新ニュースを横スクロールのカードで見せるNEWSセクション

"use client";

import { useState } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import PanelDivider from "@/components/eclipse/common/decorations/PanelDivider";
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
    // 地は白にごく薄く黒を混ぜた紙の色
    // はみ出しは clip-path で切る。上は黒い三角の 1px、下は区切りの高さの分だけ、切らずに外へ出す
    // overflow-x: clip は使わない。iPhone と iPad では縦方向まで切られ、下の区切りが消える
    <section
      className="relative isolate bg-[color-mix(in_srgb,var(--color-black)_4%,var(--color-white))] bg-[radial-gradient(ellipse_at_90%_3%,color-mix(in_srgb,var(--color-white)_60%,transparent),transparent_50%),linear-gradient(113deg,transparent_2%,var(--streak)_2.2%,transparent_2.5%,transparent_48%,var(--streak)_48.2%,transparent_58%)] pt-[43.08vw] pb-[12.82vw] leading-[normal] text-black [--streak:color-mix(in_srgb,var(--color-black)_5%,transparent)] [clip-path:inset(-1px_0_-6vw_0)]
        desktop:pt-[18.75vw] desktop:pb-[5.21vw] desktop:[clip-path:inset(-1px_0_-4vw_0)]"
      id="news"
      aria-labelledby="news-heading"
    >
      {/* 背景の模様。before は上下の端にだけ見える斜めの縞 */}
      {/* セクションでは上下のはみ出しを切らないので、この枠で模様を切る */}
      <div
        className="absolute inset-0 -z-1 overflow-hidden
          before:absolute before:inset-0 before:bg-[repeating-linear-gradient(107deg,transparent_0_5.9vw,var(--streak)_6.41vw_11.03vw,transparent_11.28vw_17.69vw)] before:opacity-45 before:[mask-image:linear-gradient(transparent_0,var(--color-black)_4%,transparent_21%,transparent_84%,var(--color-black)_100%)] desktop:before:bg-[repeating-linear-gradient(107deg,transparent_0_1.2vw,var(--streak)_1.3vw_2.24vw,transparent_2.29vw_3.59vw)]"
        aria-hidden="true"
      >
        {/* 背景の斜めストライプ */}
        <div
          className="absolute -top-[51.28vw] left-[54%] h-[92.31vw] w-[123.08vw] -skew-x-[19deg] bg-[repeating-linear-gradient(90deg,var(--streak)_0_5.38vw,transparent_5.38vw_14.1vw)]
            desktop:-top-[10.42vw] desktop:h-[18.75vw] desktop:w-[25vw] desktop:bg-[repeating-linear-gradient(90deg,var(--streak)_0_1.09vw,transparent_1.09vw_2.86vw)]"
        ></div>
      </div>

      {/* 上の黒い三角 */}
      <div
        className="absolute -top-[1px] right-0 left-0 h-[calc(6.15vw_+_1px)] bg-black [clip-path:polygon(0_0,100%_0,50%_100%)] desktop:hidden"
        aria-hidden="true"
      ></div>

      {/* ABOUTへ移動するリンク。URLに #about を付けずに移動する。文字の左右に細い横線を添える */}
      {/* 中央寄せは外側の枠で行う。リンク自体を transform でずらすと、1px の線がにじんで太く見える */}
      <div className="pointer-events-none absolute top-[18.46vw] right-0 left-0 z-[1] flex justify-center desktop:top-[9.38vw]">
        <a
          className="group/about pointer-events-auto flex min-h-[44px] items-center gap-[1.03vw] text-[3.08vw] font-bold tracking-[.16em] whitespace-nowrap
            before:mr-[4.1vw] before:h-[1px] before:w-[8.21vw] before:flex-none before:bg-black after:ml-[2.05vw] after:h-[1px] after:w-[8.21vw] after:flex-none after:bg-black
            desktop:gap-[.31vw] desktop:text-[1.25vw] desktop:before:mr-[1.46vw] desktop:before:w-[34vw] desktop:after:ml-[.73vw] desktop:after:w-[34vw]"
          href="#about"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById("about")?.scrollIntoView();
          }}
        >
          <span className="relative transition-colors duration-200 group-hover/about:text-purple">
            {/* 文字の上の、下向きの三角2つ。セクションの上端から文字までのすき間を、3等分する位置に置く */}
            {/* --space は等分した1つ分。すき間の高さ（8.86vw + 22px）から三角2つの高さを引いて、3で割る */}
            <span
              className="hidden desktop:absolute desktop:bottom-full desktop:left-1/2 desktop:mb-[calc(var(--space)_-_.2vw)] desktop:flex desktop:-translate-x-1/2 desktop:flex-col desktop:gap-[var(--space)] desktop:[--space:calc((7.4vw_+_22px)_/_3)]"
              aria-hidden="true"
            >
              <span className="h-[.73vw] w-[1.25vw] bg-black [clip-path:polygon(0_0,100%_0,50%_100%)]"></span>
              <span className="h-[.73vw] w-[1.25vw] bg-black [clip-path:polygon(0_0,100%_0,50%_100%)]"></span>
            </span>
            What is ECLIPSE?
          </span>
          <MdOutlineKeyboardArrowDown
            className="h-[4.1vw] w-[4.1vw] flex-none transition-colors duration-200 group-hover/about:text-purple desktop:h-[1.67vw] desktop:w-[1.67vw]"
            aria-hidden="true"
          />
        </a>
      </div>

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

      {/* 下の区切り */}
      <PanelDivider color="paper" />
    </section>
  );
}
