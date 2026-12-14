// 画像を拡大して見せるビューアー。囲んだ範囲の ImageViewerButton が共有する

"use client";

import Image from "next/image";
import { createContext, useContext, useState, type CSSProperties, type ReactNode } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { preloadImage } from "@/lib/utils/image";
import ViewerDialog from "./ViewerDialog";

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
  preload: (index: number) => void; // 拡大する画像を先に読み込む
} | null>(null);

// 囲んだ範囲のビューアーを使う
export function useImageViewer() {
  return useContext(ViewerContext);
}

export default function ImageViewer({ images, labels, ratio, sizes, className = "", markInside, children }: {
  images: readonly ViewerImage[]; // 拡大して見せる画像
  labels: ViewerLabels;           // 読み上げ用の名前
  ratio: number;                  // 画像の枠の縦横比（幅 ÷ 高さ）
  sizes: string;                  // 拡大した画像の表示幅
  className?: string;             // 拡大した画像の枠に足す指定。位置の調整に使う
  markInside?: boolean;           // スマホで×印を画像に重ねるか
  children: ReactNode;            // ImageViewerButton を含む範囲
}) {
  const [current, setCurrent] = useState<number | null>(null); // 拡大している画像の番号（0始まり）。閉じているときは null
  const image = current === null ? undefined : images[current];

  return (
    <ViewerContext value={{ images, labels, open: setCurrent, preload: (index) => preloadImage(images[index].src, sizes) }}>
      {children}

      {/* 拡大表示のビューアー */}
      <ViewerDialog
        open={Boolean(image)}
        onClose={() => setCurrent(null)}
        label={image?.alt}
        className={`aspect-(--ratio) w-[min(100%,calc(100dvh_*_var(--ratio)))] ${className}
          desktop:w-[min(88vw,calc((100dvh_-_9vw)_*_var(--ratio)))]`}
        style={{ "--ratio": ratio } as CSSProperties}
        markInside={markInside}
      >
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            loading="eager"
            className="bg-white/10 object-contain"
          />
        )}
      </ViewerDialog>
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
      onPointerEnter={() => viewer.preload(index)}
      onFocus={() => viewer.preload(index)}
      aria-label={`${viewer.labels.open}: ${viewer.images[index].title}`}
    >
      {children}
    </button>
  );
}
