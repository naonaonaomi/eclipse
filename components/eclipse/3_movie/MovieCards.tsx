// MOVIEセクションの動画一覧。ドラッグ・キーボード・下のスクロールバーで横に動かせる

"use client";

import Image from "next/image";
import { useRef, type KeyboardEvent } from "react";
import PlayMark from "@/components/eclipse/common/PlayMark";
import ScrollBar from "@/components/eclipse/common/ScrollBar";
import { movies } from "@/lib/constants/eclipse-movie";
import useDragScroll from "@/lib/hooks/useDragScroll";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { clamp } from "@/lib/utils/number";
import { maxScroll } from "@/lib/utils/scroll";

// サムネイルに重ねる走査線
const scanLines = "[background:repeating-linear-gradient(color-mix(in_srgb,var(--color-black)_10%,transparent)_0_1px,transparent_1px_2px)]";

// サムネイルを暗くして、白い印と文字を読みやすくする面
const screenShade = "[background:linear-gradient(transparent_60%,color-mix(in_srgb,var(--color-black)_60%,transparent)),color-mix(in_srgb,var(--color-black)_10%,transparent)]";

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
            {/* サムネイル。内容は下のタイトルが伝えるので、代替テキストは空にする */}
            <div
              className="relative aspect-video bg-black/10 outline outline-white/50 before:absolute before:top-0 before:right-[calc(100%_+_1px)] before:h-[12.31vw] before:w-[.77vw] before:bg-lime
                transition-[outline-color] duration-300 group-hover:outline-lime motion-reduce:transition-none desktop:before:h-[4.17vw] desktop:before:w-[.21vw]"
            >
              <Image
                src={movie.thumbnail}
                alt=""
                fill
                sizes="(min-width: 761px) 32vw, 72vw"
                className="object-cover"
              />
              {/* 待機中の暗い幕 */}
              <span
                className="pointer-events-none absolute inset-0 hidden bg-black/35
                  transition-opacity duration-300 group-hover:opacity-0 motion-reduce:transition-none desktop:block"
                aria-hidden="true"
              />

              {/* 走査線 */}
              <span
                className={`pointer-events-none absolute inset-0 hidden ${scanLines}
                  transition-opacity duration-300 group-hover:opacity-0 motion-reduce:transition-none desktop:block`}
                aria-hidden="true"
              />

              {/* 再生ボタン */}
              <span className={`absolute inset-0 flex items-center justify-center ${screenShade}`}>
                <span className="rounded-full bg-black/50 p-[1.54vw] desktop:p-[.42vw]">
                  <PlayMark
                    large
                    glow
                  />
                </span>
              </span>

              {/* 動画の長さ */}
              <span className="absolute right-[2.56vw] bottom-[2.05vw] font-mono text-[2.82vw] leading-none font-bold tracking-[.12em] text-white desktop:right-[.83vw] desktop:bottom-[.73vw] desktop:text-[.73vw]">{movie.duration}</span>
            </div>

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
