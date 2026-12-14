// 動画1本を拡大して見せるビューアー。item を渡している間だけ開く

"use client";

import Image from "next/image";
import ViewerDialog from "@/components/common/media/ViewerDialog";
import { newsImage, type NewsItem } from "@/lib/constants/news";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { preloadImage } from "@/lib/utils/image";

// 画面の幅ごとの、拡大した画像の表示幅
const imageSizes = "(min-width: 761px) 70vw, 100vw";

// 拡大する動画の画像を、開く前に読み込んでおく
export function preloadMovieViewerImage(item: NewsItem) {
  preloadImage(newsImage(item.id), imageSizes);
}

export default function MovieViewer({ item, dict, onClose }: {
  item?: NewsItem;                          // 拡大する動画の記事。渡さないときは閉じている
  dict: Pick<Dictionary, "movie" | "news">;
  onClose: () => void;                      // 閉じたあとに呼ぶ
}) {
  const text = item && dict.news.items[item.slug];
  const title = text && (text.movieTitle ?? text.title);

  return (
    <ViewerDialog
      open={Boolean(item)}
      onClose={onClose}
      label={title}
      className="my-[15.38vw] w-full desktop:my-[4.17vw] desktop:w-[min(70vw,calc((100dvh_-_16vw)_*_16_/_9))]"
    >
      {item && text && (
        <>
          {/* 動画の画面 */}
          <div className="relative aspect-video">
            <Image
              src={newsImage(item.id)}
              alt=""
              fill
              sizes={imageSizes}
              loading="eager"
              className="object-cover"
            />

            {/* 再生できないことの案内 */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-[2.05vw] bg-black/70 px-[6.15vw] text-center font-bold
                desktop:gap-[.83vw] desktop:px-[4.17vw]"
            >
              <p className="text-[8.21vw] leading-none tracking-[.12em] desktop:text-[3.33vw]">SORRY</p>
              <p className="text-[3.59vw] leading-[1.6] [word-break:auto-phrase] whitespace-pre-line desktop:text-[1.25vw]">{dict.movie.notice}</p>
            </div>
          </div>

          {/* 公開日とタイトル */}
          <div className="flex flex-col gap-[1.54vw] bg-white/10 p-[4.1vw] desktop:gap-[.42vw] desktop:p-[1.25vw]">
            <time
              className="text-[3.08vw] tracking-[.08em] text-gray desktop:text-[.83vw]"
              dateTime={item.date.replaceAll(".", "-")}
            >
              {item.date}
            </time>
            <h3 className="text-[4.1vw] leading-[1.4] font-bold [overflow-wrap:anywhere] [word-break:auto-phrase] desktop:text-[1.25vw]">
              {title}
            </h3>
          </div>
        </>
      )}
    </ViewerDialog>
  );
}
