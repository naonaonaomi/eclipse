// MOVIEセクションの横スクロールする動画一覧

"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import MovieThumbnail from "@/components/common/media/MovieThumbnail";
import ScrollBar from "@/components/common/ui/ScrollBar";
import { newsImage, type NewsItem } from "@/lib/constants/news";
import useDragScroll from "@/lib/hooks/useDragScroll";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { clamp } from "@/lib/utils/number";
import { maxScroll } from "@/lib/utils/scroll";
import styles from "./MovieCards.module.css";
import MovieViewer, { preloadMovieViewerImage } from "./MovieViewer";

export default function MovieCards({ dict, newsItems }: {
  dict: Pick<Dictionary, "movie" | "news">;
  newsItems: readonly NewsItem[];
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [viewed, setViewed] = useState<NewsItem>(); // 拡大している動画の記事。閉じているときは undefined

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
        className={`scroll-track gap-[10.26vw] py-[.64vw] desktop:gap-[5vw] desktop:py-[.2vw] ${styles.cards}`}
        id="movie-track"
        tabIndex={0}
        {...dragProps}
        onWheel={stopGlide}
        onKeyDown={handleTrackKeyDown}
        aria-label={dict.movie.trackLabel}
      >
        {/* 動画のある記事を、新しい順に並べる */}
        {newsItems.map((item) => item.movie && (
          <li
            key={item.slug}
            className={`group relative w-[71.79vw] flex-none p-[6.15vw] ${styles.card}
              transition-colors duration-300 hover:text-lime motion-reduce:transition-none desktop:w-[31.25vw] desktop:p-[2.08vw]`}
          >
            {/* サムネイル */}
            <MovieThumbnail
              src={newsImage(item.id)}
              duration={item.movie}
              sizes="(min-width: 761px) 32vw, 72vw"
            />

            {/* 公開日 */}
            <time
              className={styles.date}
              dateTime={item.date.replaceAll(".", "-")}
            >
              {item.date}
            </time>

            {/* タイトル */}
            <h3 className="relative mt-[4.62vw] px-[2.05vw] text-[3.59vw] leading-[1.4] font-bold desktop:mt-[1.56vw] desktop:px-[.83vw] desktop:text-[1.04vw]">
              {dict.news.items[item.slug].movieTitle ?? dict.news.items[item.slug].title}
            </h3>

            {/* 拡大ボタン */}
            <button
              className="absolute inset-0 cursor-pointer"
              type="button"
              onClick={() => setViewed(item)}
              onPointerEnter={() => preloadMovieViewerImage(item)}
              onFocus={() => preloadMovieViewerImage(item)}
              aria-label={`${dict.movie.viewerOpen}: ${dict.news.items[item.slug].movieTitle ?? dict.news.items[item.slug].title}`}
            />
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

      {/* 拡大表示のビューアー */}
      <MovieViewer
        item={viewed}
        dict={dict}
        onClose={() => setViewed(undefined)}
      />
    </>
  );
}
