// 画像を拡大して見せるビューアー。囲んだ範囲の ImageViewerButton が共有する

"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { HiXMark } from "react-icons/hi2";
import { MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from "react-icons/md";
import useSwipe from "@/lib/hooks/useSwipe";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// ビューアーで見せる画像1枚分の内容
export type ViewerImage = {
  src: string;   // 画像のパス
  alt: string;   // 画像の代替テキスト
  title: string; // 拡大ボタンの読み上げに添える名前
};

// 読み上げ用の名前
type ViewerLabels = Dictionary["common"]["imageViewer"];

// 囲んだボタンに渡す、画像の一覧と拡大する関数
const ViewerContext = createContext<{
  images: readonly ViewerImage[];
  labels: ViewerLabels;
  open: (index: number) => void;
} | null>(null);

// 囲んだ範囲のビューアーを使う
export function useImageViewer() {
  return useContext(ViewerContext);
}

export default function ImageViewer({ images, labels, ratio, sizes, children }: {
  images: readonly ViewerImage[]; // 拡大して見せる画像。並び順に送る
  labels: ViewerLabels;           // 読み上げ用の名前
  ratio: number;                  // 画像の枠の縦横比（幅 ÷ 高さ）
  sizes: string;                  // 拡大した画像の表示幅
  children: ReactNode;            // ImageViewerButton を含む範囲
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const historyPushedRef = useRef(false);    // 拡大したときの履歴を積んでいるか
  const [current, setCurrent] = useState(0); // 表示中の画像の番号（0始まり）
  const total = images.length;
  const image = images[current];

  // 開いたら後ろのページを止め、フォーカスを移し、履歴を1つ積む
  const open = (index: number) => {
    setCurrent(index);
    if (!historyPushedRef.current) {
      window.history.pushState(null, "", window.location.href);
      historyPushedRef.current = true;
    }
    dialogRef.current?.showModal();
    dialogRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
  };

  // ブラウザの「戻る」で閉じる
  useEffect(() => {
    const closeOnBack = () => {
      if (!historyPushedRef.current) return;

      historyPushedRef.current = false;
      dialogRef.current?.close();
    };

    window.addEventListener("popstate", closeOnBack);
    return () => window.removeEventListener("popstate", closeOnBack);
  }, []);

  // 閉じたらスクロールと、積んだ履歴を戻す
  const handleClose = () => {
    document.documentElement.style.overflow = "";
    if (!historyPushedRef.current) return;

    historyPushedRef.current = false;
    window.history.back();
  };

  // 前後の画像へ送る。端では反対の端へ回る
  const move = (direction: 1 | -1) => setCurrent((index) => (index + direction + total) % total);

  // 画像を左右にドラッグしても送れる
  const { props: swipeProps } = useSwipe({ onSwipe: move });

  // 左右の矢印キーでも送れる
  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };

  // 画像と操作部品の外側を押したら閉じる
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (!(event.target as HTMLElement).closest("[data-viewer-content]")) dialogRef.current?.close();
  };

  return (
    <ViewerContext value={{ images, labels, open }}>
      {children}

      {/* 拡大表示のビューアー */}
      <dialog
        ref={dialogRef}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-black p-0 leading-[normal] text-white outline-none backdrop:bg-transparent"
        style={{ "--ratio": ratio } as CSSProperties}
        tabIndex={-1}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onClose={handleClose}
        aria-label={image.alt}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          {/* 画像と操作部品 */}
          <div
            className="relative flex w-[min(91.8vw,calc((100dvh_-_max(42vw,160px))_*_var(--ratio)))] flex-col gap-[4.1vw]
              desktop:w-[min(88vw,calc((100dvh_-_13vw)_*_var(--ratio)))] desktop:gap-[1.25vw]"
            data-viewer-content
          >
            {/* 閉じるボタン */}
            <button
              className="absolute right-0 bottom-full flex h-[11.28vw] min-h-[44px] w-[11.28vw] min-w-[44px] cursor-pointer items-center justify-end text-white
                transition-[color] duration-200 hover:text-lime focus-visible:outline-lime! motion-reduce:transition-none desktop:h-[3.13vw] desktop:w-[3.13vw]"
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={labels.close}
            >
              <HiXMark
                className="h-[8.21vw] w-[8.21vw] flex-none desktop:h-[2.08vw] desktop:w-[2.08vw]"
                aria-hidden="true"
              />
            </button>

            {/* 画像 */}
            <div
              className="relative aspect-(--ratio)"
              {...swipeProps}
            >
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                fill
                sizes={sizes}
                className="object-contain"
              />
            </div>

            {/* 前へ・何枚目か・次へ */}
            <div className="flex items-center justify-between gap-[2.05vw] desktop:gap-[1.04vw]">
              <button
                className="flex h-[11.28vw] min-h-[44px] w-[11.28vw] min-w-[44px] flex-none cursor-pointer items-center justify-center text-white
                  transition-[color] duration-200 hover:text-lime focus-visible:outline-lime! motion-reduce:transition-none
                  desktop:h-[3.13vw] desktop:w-[3.13vw]"
                type="button"
                onClick={() => move(-1)}
                aria-label={labels.prev}
              >
                <MdOutlineKeyboardArrowLeft
                  className="h-[9.23vw] w-[9.23vw] flex-none desktop:h-[2.6vw] desktop:w-[2.6vw]"
                  aria-hidden="true"
                />
              </button>

              {/* 何枚目か */}
              <p
                className="font-eclipse-menu text-[2.31vw] tracking-[.2em] text-lime desktop:text-[.63vw]"
                aria-live="polite"
              >
                {current + 1} / {total}
              </p>

              <button
                className="flex h-[11.28vw] min-h-[44px] w-[11.28vw] min-w-[44px] flex-none cursor-pointer items-center justify-center text-white
                  transition-[color] duration-200 hover:text-lime focus-visible:outline-lime! motion-reduce:transition-none
                  desktop:h-[3.13vw] desktop:w-[3.13vw]"
                type="button"
                onClick={() => move(1)}
                aria-label={labels.next}
              >
                <MdOutlineKeyboardArrowRight
                  className="h-[9.23vw] w-[9.23vw] flex-none desktop:h-[2.6vw] desktop:w-[2.6vw]"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </ViewerContext>
  );
}

// 押すとビューアーで index 番目の画像を拡大するボタン
export function ImageViewerButton({ index, className, children }: {
  index: number;        // 画像の一覧での番号（0始まり）
  className: string;    // ボタンの形と位置
  children?: ReactNode; // ボタンの中身
}) {
  const viewer = useImageViewer();
  if (!viewer) return null;

  return (
    <button
      className={`cursor-zoom-in ${className}`}
      type="button"
      onClick={() => viewer.open(index)}
      aria-label={`${viewer.labels.open}: ${viewer.images[index].title}`}
    >
      {children}
    </button>
  );
}
