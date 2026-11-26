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

// サムネイルの枠の飾り。枠の内側に薄い線を引き、外側の四隅にL字のかぎ形を添える。SYSTEMセクションの戦闘の画像と同じ形
// --corner はかぎ形の腕の長さ、--corner-line はかぎ形の線の太さ
const frameDecoration = `[--corner-line:round(down,var(--line-2),1px)] [--corner:3.08vw] desktop:[--corner-line:round(down,max(1px,.2vw),1px)] desktop:[--corner:.76vw]
  before:pointer-events-none before:absolute before:inset-0 before:border before:border-black/25
  after:pointer-events-none after:absolute after:inset-[calc(-1_*_var(--corner-line))] after:border-[length:var(--corner-line)] after:border-purple
  after:[mask:linear-gradient(black,black)_top_left/var(--corner)_var(--corner)_no-repeat,linear-gradient(black,black)_top_right/var(--corner)_var(--corner)_no-repeat,linear-gradient(black,black)_bottom_left/var(--corner)_var(--corner)_no-repeat,linear-gradient(black,black)_bottom_right/var(--corner)_var(--corner)_no-repeat]`;

// サムネイルに重ねる面。細かく薄い横の走査線を敷き、全体を少し暗く、下の端をさらに暗くして、白い印と文字を読みやすくする
const screenOverlay = `[background:repeating-linear-gradient(color-mix(in_srgb,var(--color-black)_10%,transparent)_0_1px,transparent_1px_2px),linear-gradient(transparent_60%,color-mix(in_srgb,var(--color-black)_60%,transparent)),color-mix(in_srgb,var(--color-black)_10%,transparent)]`;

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
        className="scroll-track gap-[7.18vw] py-[.64vw] desktop:gap-[3.13vw] desktop:py-[.2vw]"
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
            className="w-[71.79vw] flex-none desktop:w-[31.25vw]"
          >
            {/* サムネイル。内容は下のタイトルが伝えるので、代替テキストは空にする */}
            <div className={`relative aspect-video bg-black/10 ${frameDecoration}`}>
              <Image
                src={movie.thumbnail}
                alt=""
                fill
                sizes="(min-width: 761px) 32vw, 72vw"
                className="object-cover"
              />
              {/* 再生ボタン */}
              <span className={`absolute inset-0 flex items-center justify-center ${screenOverlay}`}>
                <PlayMark large />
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
          className="scroll-bar-place!"
        />
      </div>
    </>
  );
}
