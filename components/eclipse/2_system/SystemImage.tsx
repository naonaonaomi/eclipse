// SYSTEMセクションの画像。押すとビューアーで拡大する

"use client";

import Image from "next/image";
import { ImageViewerButton, useImageViewer } from "@/components/eclipse/common/media/ImageViewer";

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
    </ImageViewerButton>
  );
}
