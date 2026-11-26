// 動画を横並びの枠で見せるMOVIEセクション

import CornerBrackets from "@/components/eclipse/common/decorations/CornerBrackets";
import PanelDivider from "@/components/eclipse/common/decorations/PanelDivider";
import RiseIn from "@/components/eclipse/common/RiseIn";
import SectionTitle from "@/components/eclipse/common/SectionTitle";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import MovieCards from "./MovieCards";

export default function Movie({ dict }: {
  dict: Pick<Dictionary, "movie">;
}) {
  return (
    <RiseIn className="mt-[5.38vw] desktop:mt-[3.44vw]">
      <section
        className="relative isolate bg-white pt-[15.38vw] pb-[12.82vw] leading-[normal] text-black desktop:pt-[6.25vw] desktop:pb-[5.21vw]"
        id="movie"
        aria-labelledby="movie-heading"
      >
        {/* 上の区切り */}
        <PanelDivider flip />

        {/* 四隅のかぎ形 */}
        <CornerBrackets />

        {/* 見出し */}
        <SectionTitle
          id="movie-heading"
          title="MOVIE"
          width={{ mobile: "53.02vw", desktop: "16.56vw" }}
        />

        {/* 動画の一覧 */}
        <MovieCards dict={dict} />

        {/* 下の区切り */}
        <PanelDivider />
      </section>
    </RiseIn>
  );
}
