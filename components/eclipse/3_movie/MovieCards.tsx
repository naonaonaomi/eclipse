// MOVIEセクションの横スクロールする動画一覧

"use client";

import { useRef, type KeyboardEvent } from "react";
import MovieThumbnail from "@/components/eclipse/common/media/MovieThumbnail";
import ScrollBar from "@/components/eclipse/common/ui/ScrollBar";
import { movies } from "@/lib/constants/eclipse-movie";
import useDragScroll from "@/lib/hooks/useDragScroll";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { clamp } from "@/lib/utils/number";
import { maxScroll } from "@/lib/utils/scroll";

export default function MovieCards({ dict }: {
  dict: Pick<Dictionary, "movie">;
}) {
  const trackRef = useRef<HTMLUListElement>(null);

  // マウスのドラッグと、離したあとの慣性スクロール
  const { stop: stopGlide, props: dragProps } = useDragScroll();

  // 矢印キーで動画1本ぶん、Home と End で端まで送る
  const handleTrackKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const track = event.currentTarget;
    const items = Array.from(track.children) as HTMLElement[];
    if (items.length < 2) return;

    const maximum = maxScroll(track);
    const stride = items[1].offsetLeft - items[0].offsetLeft; // 動画1本と間隔を合わせた幅
    let left: number;

    switch (event.key) {
      case "ArrowRight":
        left = track.scrollLeft + stride;
        break;
      case "ArrowLeft":
        left = track.scrollLeft - stride;
        break;
      case "Home":
        left = 0;
        break;
      case "End":
        left = maximum;
        break;
      default:
        return;
    }

    event.preventDefault();
    stopGlide();
    // 動きを減らす設定のときは即座に動かす
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: clamp(left, 0, maximum), behavior: reduceMotion ? "instant" : "smooth" });
  };

  return (
    <>
      {/* 動画の一覧 */}
      <ul
        ref={trackRef}
        className="scroll-track gap-[10.26vw] py-[.64vw] desktop:gap-[5vw] desktop:py-[.2vw]"
        id="movie-track"
        tabIndex={0}
        {...dragProps}
        onWheel={stopGlide}
        onKeyDown={handleTrackKeyDown}
        aria-label={dict.movie.trackLabel}
      >
        {movies.map((movie) => (
          <li
            key={movie.slug}
            className="group w-[71.79vw] flex-none desktop:w-[31.25vw]"
          >
            {/* サムネイル */}
            <MovieThumbnail
              src={movie.thumbnail}
              duration={movie.duration}
              sizes="(min-width: 761px) 32vw, 72vw"
            />

            {/* タイトル */}
            <h3 className="mt-[2.56vw] text-[3.59vw] leading-[1.4] font-bold desktop:mt-[.83vw] desktop:text-[1.04vw]">{dict.movie.items[movie.slug]}</h3>
          </li>
        ))}
      </ul>

      {/* スクロールバー */}
      <div className="scroll-footer">
        <ScrollBar
          targetRef={trackRef}
          controls="movie-track"
          label={dict.movie.scrollbarLabel}
          onScrub={stopGlide}
          onDark
          className="scroll-bar-place!"
        />
      </div>
    </>
  );
}
