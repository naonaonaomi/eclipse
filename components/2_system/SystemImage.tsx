// SYSTEMセクションの画像。押すとビューアーで拡大する

"use client";

import Image from "next/image";
import { MdZoomIn } from "react-icons/md";
import { ImageViewerButton, useImageViewer } from "@/components/common/media/ImageViewer";

export default function SystemImage({ index, className }: {
  index: number;     // 画像の一覧での番号（0始まり）
  className: string; // 画像の枠の形と飾り
}) {
  const viewer = useImageViewer();
  if (!viewer) return null;

  const image = viewer.images[index];

  return (
    <ImageViewerButton
      index={index}
      className={`block w-full ${className}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 761px) 38vw, 90vw"
        className="object-cover"
      />

      {/* 拡大できることの案内 */}
      <span
        className="absolute bottom-full left-[2.05vw] mb-[1.54vw] flex items-center gap-[1.03vw]
          text-[2.56vw] leading-none tracking-[.06em] text-white/70
          desktop:left-[.63vw] desktop:text-white desktop:mb-[.42vw] desktop:gap-[.26vw] desktop:text-[.63vw]"
        aria-hidden="true"
      >
        <MdZoomIn className="-my-[.51vw] h-[3.59vw] w-[3.59vw] flex-none desktop:-my-[.1vw] desktop:h-[.83vw] desktop:w-[.83vw]" />
        <span className="desktop:hidden">{viewer.labels.tapHint}</span>
        <span className="hidden desktop:inline">{viewer.labels.hint}</span>
      </span>
    </ImageViewerButton>
  );
}
