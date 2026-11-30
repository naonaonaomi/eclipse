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
      <section
        className="relative isolate pt-[19.49vw] pb-[12.82vw] leading-[normal] text-white desktop:pt-[7.81vw] desktop:pb-[5.21vw]"
        id="movie"
        aria-labelledby="movie-heading"
      >
        {/* 背景の幕。上下の飾りの線の間だけを暗くする */}
        <span
          className="pointer-events-none absolute inset-x-[var(--gutter)] top-[7.69vw] bottom-[6.41vw] -z-10 bg-black desktop:top-[3.13vw] desktop:bottom-[2.6vw]"
          aria-hidden="true"
        />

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
