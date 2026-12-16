// 動画を横並びの枠で見せるMOVIEセクション

import RiseIn from "@/components/common/section/RiseIn";
import SectionTitle from "@/components/common/section/SectionTitle";
import type { NewsItem } from "@/lib/constants/news";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import MovieCards from "./MovieCards";

export default function Movie({ dict, newsItems }: {
  dict: Pick<Dictionary, "movie" | "news">;
  newsItems: readonly NewsItem[];
}) {
  return (
    <RiseIn>
      {/* 背景は黒。上下の端に薄い紫を、左と右に斜めの薄い白を重ねる */}
      <section
        className="relative
          [background:linear-gradient(color-mix(in_srgb,var(--color-purple)_5%,transparent),transparent_25%,transparent_75%,color-mix(in_srgb,var(--color-purple)_5%,transparent))_0_7.69vw/100%_calc(100%_-_14.1vw)_no-repeat,linear-gradient(120deg,color-mix(in_srgb,var(--color-white)_1.5%,transparent)_0_9%,transparent_9%_51%,color-mix(in_srgb,var(--color-white)_1.5%,transparent)_51%)_0_7.69vw/100%_calc(100%_-_14.1vw)_no-repeat,linear-gradient(var(--color-black)_0_0)_0_7.69vw/100%_calc(100%_-_14.1vw)_no-repeat]
          pt-[19.49vw] pb-[12.82vw] leading-[normal] text-white
          desktop:[background:linear-gradient(color-mix(in_srgb,var(--color-purple)_5%,transparent),transparent_25%,transparent_75%,color-mix(in_srgb,var(--color-purple)_5%,transparent))_0_3.13vw/100%_calc(100%_-_5.73vw)_no-repeat,linear-gradient(120deg,color-mix(in_srgb,var(--color-white)_1.5%,transparent)_0_9%,transparent_9%_51%,color-mix(in_srgb,var(--color-white)_1.5%,transparent)_51%)_0_3.13vw/100%_calc(100%_-_5.73vw)_no-repeat,linear-gradient(var(--color-black)_0_0)_0_3.13vw/100%_calc(100%_-_5.73vw)_no-repeat]
          desktop:pt-[7.81vw] desktop:pb-[5.21vw]"
        id="movie"
        aria-labelledby="movie-heading"
      >
        {/* 上の飾り */}
        <span
          className="pointer-events-none absolute inset-x-0 h-[calc(1.54vw_+_1px)]
            [background:linear-gradient(color-mix(in_srgb,var(--color-purple)_50%,transparent)_0_0)_top/100%_1px_no-repeat,linear-gradient(color-mix(in_srgb,var(--color-purple)_30%,transparent)_0_0)_center/100%_1px_no-repeat,linear-gradient(color-mix(in_srgb,var(--color-purple)_15%,transparent)_0_0)_bottom/100%_1px_no-repeat]
            top-[7.69vw]
            desktop:h-[calc(.42vw_+_1px)] desktop:top-[3.13vw]"
          aria-hidden="true"
        />

        {/* 背景の大きな文字 */}
        <span
          className="pointer-events-none absolute inset-x-0 top-[7.69vw] bottom-[6.41vw] overflow-hidden desktop:top-[3.13vw] desktop:bottom-[2.6vw]"
          aria-hidden="true"
        >
          <span
            className="absolute -right-[.45em] -bottom-[.3em] font-eclipse-title text-[29.74vw] leading-[.8] tracking-[-.04em] text-transparent
              [-webkit-text-stroke:1px_color-mix(in_srgb,var(--color-purple)_15%,transparent)]
              desktop:-right-[.08em] desktop:text-[20.83vw] desktop:tracking-[.04em]"
          >
            MOVIE
          </span>
        </span>

        {/* 見出し */}
        <SectionTitle
          id="movie-heading"
          title="MOVIE"
          width={{ mobile: "53.02vw", desktop: "16.56vw" }}
          onDark
        />

        {/* 動画の一覧 */}
        <MovieCards
          dict={dict}
          newsItems={newsItems}
        />

        {/* 下の飾り */}
        <span
          className="pointer-events-none absolute inset-x-0 h-[calc(1.54vw_+_1px)]
            [background:linear-gradient(color-mix(in_srgb,var(--color-purple)_50%,transparent)_0_0)_top/100%_1px_no-repeat,linear-gradient(color-mix(in_srgb,var(--color-purple)_30%,transparent)_0_0)_center/100%_1px_no-repeat,linear-gradient(color-mix(in_srgb,var(--color-purple)_15%,transparent)_0_0)_bottom/100%_1px_no-repeat]
            bottom-[6.41vw] -scale-y-100
            desktop:h-[calc(.42vw_+_1px)] desktop:bottom-[2.6vw]"
          aria-hidden="true"
        />
      </section>
    </RiseIn>
  );
}
