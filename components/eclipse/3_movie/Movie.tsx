// 動画を横並びの枠で見せるMOVIEセクション

import SectionTitle from "@/components/eclipse/common/SectionTitle";
import MovieCards from "./MovieCards";

export default function Movie() {
  return (
    <section
      className="relative bg-white py-[6.15vw] leading-[normal] text-black desktop:pt-[6.25vw] desktop:pb-[5.21vw]"
      id="movie"
      aria-labelledby="movie-heading"
    >
      {/* 見出し */}
      <SectionTitle
        id="movie-heading"
        title="MOVIE"
        width={{ mobile: "46.27vw", desktop: "14.45vw" }}
      />

      {/* 動画の一覧 */}
      <MovieCards />
    </section>
  );
}
