// ニュース1件を拡大して見せるビューアー。item を渡している間だけ開く

"use client";

import Image from "next/image";
import ViewerDialog from "@/components/common/media/ViewerDialog";
import { newsImage, type NewsItem } from "@/lib/constants/news";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { preloadImage } from "@/lib/utils/image";

// 画面の幅ごとの、拡大した画像の表示幅
const imageSizes = "(min-width: 761px) 50vw, 100vw";

// 拡大する記事の画像を、開く前に読み込んでおく
export function preloadNewsViewerImage(item: NewsItem) {
  preloadImage(newsImage(item.id), imageSizes);
}

export default function NewsViewer({ item, dict, onClose }: {
  item?: NewsItem;                // 拡大する記事。渡さないときは閉じている
  dict: Pick<Dictionary, "news">;
  onClose: () => void;            // 閉じたあとに呼ぶ
}) {
  const text = item && dict.news.items[item.slug];

  return (
    <ViewerDialog
      open={Boolean(item)}
      onClose={onClose}
      label={text?.title}
      className="my-[15.38vw] w-full desktop:my-[4.17vw] desktop:w-[50vw]"
    >
      {item && text && (
        <>
          {/* 画像 */}
          <div className="relative aspect-[16/9]">
            <Image
              src={newsImage(item.id)}
              alt={text.imageAlt ?? ""}
              fill
              sizes={imageSizes}
              loading="eager"
              className="object-cover object-top"
            />
          </div>

          {/* 文章 */}
          <div className="flex flex-col gap-[3.08vw] bg-white/10 p-[4.1vw] desktop:gap-[.83vw] desktop:p-[1.67vw]">
            {/* 日付とカテゴリと今の状況 */}
            <div
              className="flex flex-wrap items-center gap-[2.05vw] text-[3.08vw] tracking-[.06em] desktop:gap-[.63vw] desktop:text-[.73vw]"
            >
              <time
                className="text-gray"
                dateTime={item.date.replaceAll(".", "-")}
              >
                {item.date}
              </time>
              <span className="flex h-[5.13vw] items-center bg-lime px-[2.05vw] font-bold text-black desktop:h-[1.25vw] desktop:px-[.42vw]">
                {item.category}
              </span>
              {item.state && (
                <span className="flex h-[5.13vw] items-center border border-white px-[2.05vw] font-bold desktop:h-[1.25vw] desktop:px-[.42vw]">
                  {dict.news.states[item.state]}
                </span>
              )}
            </div>

            <h3 className="text-[5.13vw] leading-[1.4] font-bold [overflow-wrap:anywhere] [word-break:auto-phrase] desktop:text-[1.67vw]">
              {text.title}
            </h3>
            <p className="body-text [overflow-wrap:anywhere] whitespace-pre-line">{text.body}</p>
          </div>
        </>
      )}
    </ViewerDialog>
  );
}
