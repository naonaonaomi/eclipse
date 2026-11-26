// MOVIEセクションの動画一覧。横スクロールと下部のスクロールバーで動かせる

"use client";

import { useRef } from "react";
import ScrollBar from "@/components/eclipse/common/ScrollBar";
import { movies } from "@/lib/constants/eclipse-movie";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function MovieCards({ dict }: {
  dict: Pick<Dictionary, "movie">;
}) {
  const trackRef = useRef<HTMLUListElement>(null);

  return (
    <>
      {/* 動画の一覧 */}
      <ul
        ref={trackRef}
        className="flex gap-[4.1vw] overflow-x-auto overflow-y-hidden overscroll-x-contain px-[var(--gutter)] [scrollbar-width:none] desktop:gap-[1.56vw] desktop:px-[7.45vw] [&::-webkit-scrollbar]:hidden"
        id="movie-track"
        tabIndex={0}
        aria-label={dict.movie.trackLabel}
      >
        {movies.map((movie) => (
          <li
            key={movie.slug}
            className="w-[71.79vw] flex-none desktop:w-[31.25vw]"
          >
            {/* 動画の枠 */}
            <div
              className="flex aspect-video items-center justify-center bg-black/10 text-[3.59vw] font-bold tracking-[.08em] desktop:text-[1.04vw]"
              aria-hidden="true"
            >
              MOVIE {String(movie.id).padStart(2, "0")}
            </div>

            {/* タイトル */}
            <h3 className="mt-[2.56vw] text-[3.59vw] leading-[1.4] font-bold desktop:mt-[.83vw] desktop:text-[1.04vw]">{dict.movie.items[movie.slug]}</h3>
          </li>
        ))}
      </ul>

      {/* スクロールバー */}
      <div className="relative h-[24.62vw] desktop:h-[7.13vw]">
        <ScrollBar
          targetRef={trackRef}
          controls="movie-track"
          label={dict.movie.scrollbarLabel}
          className="absolute! top-[4.1vw] left-1/2 w-[calc(100%_-_44.62vw)] -translate-x-1/2 desktop:top-[3.02vw] desktop:w-[18.75vw]"
        />
      </div>
    </>
  );
}
