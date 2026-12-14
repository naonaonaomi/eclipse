// HEROのアップデートの画像。押すと動画のビューアーを開く

"use client";

import { useState, type ReactNode } from "react";
import MovieViewer, { preloadMovieViewerImage } from "@/components/3_movie/MovieViewer";
import type { NewsItem } from "@/lib/constants/news";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function HeroTrailer({ item, dict, className, children }: {
  item: NewsItem;                           // 動画を公開した記事
  dict: Pick<Dictionary, "movie" | "news">;
  className: string;                        // 画像の枠の形と位置
  children: ReactNode;                      // 画像と、重ねる再生ボタン
}) {
  const [open, setOpen] = useState(false); // ビューアーを開いているか
  const text = dict.news.items[item.slug];

  return (
    <>
      <button
        className={`block cursor-pointer ${className}`}
        type="button"
        onClick={() => setOpen(true)}
        onPointerEnter={() => preloadMovieViewerImage(item)}
        onFocus={() => preloadMovieViewerImage(item)}
        aria-label={`${dict.movie.viewerOpen}: ${text.movieTitle ?? text.title}`}
      >
        {children}
      </button>

      {/* 拡大表示のビューアー */}
      <MovieViewer
        item={open ? item : undefined}
        dict={dict}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
