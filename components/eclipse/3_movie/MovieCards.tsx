// MOVIEセクションの動画一覧。横スクロールと下部のスクロールバーで動かせる

"use client";

import { useRef } from "react";
import ScrollBar from "@/components/eclipse/common/ScrollBar";
import { movies } from "@/lib/constants/eclipse-movie";

export default function MovieCards() {
  const trackRef = useRef<HTMLUListElement>(null);

  return (
    <>
      {/* 動画の一覧 */}
      <ul
        ref={trackRef}
        className="flex gap-[4.1vw] overflow-x-auto overflow-y-hidden overscroll-x-contain px-[var(--gutter)] [scrollbar-width:none] desktop:gap-[1.56vw] [&::-webkit-scrollbar]:hidden"
        id="movie-track"
        tabIndex={0}
        aria-label="動画の一覧"
      >
        {movies.map((movie) => (
          <li
            key={movie.id}
            className="flex aspect-video w-[71.79vw] flex-none items-center justify-center bg-black/10 text-[3.59vw] font-bold tracking-[.08em] desktop:w-[31.25vw] desktop:text-[1.04vw]"
          >
            {movie.title}
          </li>
        ))}
      </ul>

      {/* スクロールバー */}
      <div className="relative h-[24.62vw] desktop:h-[7.13vw]">
        <ScrollBar
          targetRef={trackRef}
          controls="movie-track"
          label="動画一覧のスクロールバー"
          className="absolute! top-[4.1vw] left-1/2 w-[calc(100%_-_44.62vw)] -translate-x-1/2 desktop:top-[3.02vw] desktop:w-[18.75vw]"
        />
      </div>
    </>
  );
}
