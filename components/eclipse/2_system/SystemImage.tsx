// SYSTEMセクションの画像と、押したときに画面いっぱいへ拡大して見せるビューアー
// SystemImageViewer で囲んだ範囲の SystemImage が、1つのビューアーを共有する

"use client";

import Image from "next/image";
import { createContext, useContext, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { HiXMark } from "react-icons/hi2";
import { MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from "react-icons/md";
import useSwipe from "@/lib/hooks/useSwipe";

// ビューアーで見せる画像1枚分の内容
export type SystemViewerImage = {
  src: string;   // 画像のパス
  alt: string;   // 画像の代替テキスト
  title: string; // 英字のタイトル（WEAPONS など）
  label: string; // タイトルに添える短い呼び名
};

// 読み上げ用の名前
type ViewerLabels = {
  open: string;  // 画像を拡大する
  close: string; // 閉じる
  prev: string;  // 前の画像
  next: string;  // 次の画像
};

// 囲んだ範囲の画像が使う、画像の一覧と、拡大する関数
const ViewerContext = createContext<{
  images: readonly SystemViewerImage[];
  labels: ViewerLabels;
  open: (index: number) => void;
} | null>(null);

// 前後へ送るボタンの見た目
const arrowButtonClasses = `flex h-[11.28vw] min-h-[44px] w-[11.28vw] min-w-[44px] flex-none cursor-pointer items-center justify-center text-white
  transition-[color] duration-200 hover:text-lime focus-visible:outline-lime! motion-reduce:transition-none desktop:h-[3.13vw] desktop:w-[3.13vw]`;
const arrowIconClasses = "h-[9.23vw] w-[9.23vw] flex-none desktop:h-[2.6vw] desktop:w-[2.6vw]";

export function SystemImageViewer({ images, labels, children }: {
  images: readonly SystemViewerImage[]; // 拡大して見せる画像。並び順が、送る順番になる
  labels: ViewerLabels;                 // 読み上げ用の名前
  children: ReactNode;                  // SystemImage を含む範囲
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0); // 表示中の画像の番号（0始まり）
  const total = images.length;
  const image = images[current];

  // 拡大している間は、後ろのページをスクロールさせない
  // 開いた直後に閉じるボタンへ枠線が出ないよう、最初のフォーカスはビューアー自体に置く
  const open = (index: number) => {
    setCurrent(index);
    dialogRef.current?.showModal();
    dialogRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
  };

  // 前後の画像へ送る。最後の次は最初へ、最初の前は最後へ回る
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

      {/* 拡大表示のビューアー。Escape キーでも閉じる */}
      <dialog
        ref={dialogRef}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-black p-0 leading-[normal] text-white outline-none backdrop:bg-transparent"
        tabIndex={-1}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onClose={() => {
          document.documentElement.style.overflow = "";
        }}
        aria-label={image.alt}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          {/* 画像と、その下の操作部品。幅は画面の幅と高さの両方に収まる大きさにする */}
          <div
            className="relative flex w-[min(91.8vw,calc((100dvh_-_62vw)_*_1672_/_941))] flex-col gap-[4.1vw] desktop:w-[min(88vw,calc((100dvh_-_13vw)_*_1672_/_941))] desktop:gap-[1.25vw]"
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
              className="relative aspect-[1672/941]"
              {...swipeProps}
            >
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 761px) 88vw, 92vw"
                className="object-contain"
              />
            </div>

            {/* 前へ・タイトル・次へ */}
            <div className="flex items-center justify-between gap-[2.05vw] desktop:gap-[1.04vw]">
              <button
                className={arrowButtonClasses}
                type="button"
                onClick={() => move(-1)}
                aria-label={labels.prev}
              >
                <MdOutlineKeyboardArrowLeft
                  className={arrowIconClasses}
                  aria-hidden="true"
                />
              </button>

              {/* タイトルと、何枚目か */}
              <p
                className="flex min-w-0 flex-col items-center gap-[1.03vw] text-center desktop:gap-[.31vw]"
                aria-live="polite"
              >
                <span className="flex flex-wrap items-baseline justify-center gap-x-[2.56vw] font-eclipse-display text-[4.1vw] font-extrabold desktop:gap-x-[.78vw] desktop:text-[1.25vw]">
                  {image.title}
                  {image.label && <span className="font-eclipse text-[2.56vw] font-bold tracking-[.075em] desktop:text-[.73vw]">{image.label}</span>}
                </span>
                <span className="font-eclipse-menu text-[2.31vw] tracking-[.2em] text-lime desktop:text-[.63vw]">
                  {current + 1} / {total}
                </span>
              </p>

              <button
                className={arrowButtonClasses}
                type="button"
                onClick={() => move(1)}
                aria-label={labels.next}
              >
                <MdOutlineKeyboardArrowRight
                  className={arrowIconClasses}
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

// 画像1枚。押すと、ビューアーでその画像を拡大する
export default function SystemImage({ index, className }: {
  index: number;     // ビューアーに渡した画像の一覧での番号（0始まり）
  className: string; // 画像の枠の形と飾り
}) {
  const viewer = useContext(ViewerContext);
  if (!viewer) return null;

  const image = viewer.images[index];

  return (
    <button
      className={`block w-full cursor-zoom-in ${className}`}
      type="button"
      onClick={() => viewer.open(index)}
      aria-label={`${viewer.labels.open}: ${image.title}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 761px) 38vw, 90vw"
        className="object-cover"
      />
    </button>
  );
}
