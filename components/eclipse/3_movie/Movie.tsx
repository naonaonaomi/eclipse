// 動画を横並びの枠で見せるMOVIEセクション

import SectionSeam from "@/components/eclipse/common/decorations/SectionSeam";
import RiseIn from "@/components/eclipse/common/RiseIn";
import SectionTitle from "@/components/eclipse/common/SectionTitle";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import MovieCards from "./MovieCards";

export default function Movie({ dict }: {
  dict: Pick<Dictionary, "movie">;
}) {
  return (
    <RiseIn>
      {/* 背景は、下から上へ消える薄い紫 */}
      <section
        className="relative [background:linear-gradient(to_top,color-mix(in_srgb,var(--color-purple)_30%,transparent),transparent)_0_7.69vw/100%_calc(100%_-_14.1vw)_no-repeat] pt-[19.49vw] pb-[12.82vw] leading-[normal] text-white
          desktop:[background:linear-gradient(to_top,color-mix(in_srgb,var(--color-purple)_30%,transparent),transparent)_0_3.13vw/100%_calc(100%_-_5.73vw)_no-repeat] desktop:pt-[7.81vw] desktop:pb-[5.21vw]"
        id="movie"
        aria-labelledby="movie-heading"
      >
        {/* 上の飾り */}
        <SectionSeam />

        {/* 見出し */}
        <SectionTitle
          id="movie-heading"
          title="MOVIE"
          width={{ mobile: "53.02vw", desktop: "16.56vw" }}
          onDark
        />

        {/* 動画の一覧 */}
        <MovieCards dict={dict} />

        {/* 下の飾り */}
        <SectionSeam edge="bottom" />
      </section>
    </RiseIn>
  );
}
