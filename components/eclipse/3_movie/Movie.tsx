// 動画を横並びの枠で見せるMOVIEセクション

import PanelDivider from "@/components/eclipse/common/decorations/PanelDivider";
import RiseIn from "@/components/eclipse/common/RiseIn";
import SectionTitle from "@/components/eclipse/common/SectionTitle";
import MovieCards from "./MovieCards";

export default function Movie() {
  return (
    // 上の余白は、上の区切りの高さと同じ。区切りを前のセクションに重ねず、このセクションの上部として置く
    <section
      className="relative mt-[5.38vw] bg-white pt-[15.38vw] pb-[12.82vw] leading-[normal] text-black desktop:mt-[3.44vw] desktop:pt-[6.25vw] desktop:pb-[5.21vw]"
      id="movie"
      aria-labelledby="movie-heading"
    >
      {/* 上の区切り */}
      <PanelDivider flip />

      {/* 見出し */}
      <SectionTitle
        id="movie-heading"
        title="MOVIE"
        width={{ mobile: "53.02vw", desktop: "16.56vw" }}
      />

      {/* 動画の一覧 */}
      <RiseIn>
        <MovieCards />
      </RiseIn>

      {/* 下の区切り */}
      <PanelDivider />
    </section>
  );
}
