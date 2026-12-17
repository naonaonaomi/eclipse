// 商品の画像。ない商品は斜線の枠を出す

import Image from "next/image";
import { preloadImage } from "@/lib/utils/image";

// 画面の幅ごとの、画像の表示幅
const imageSizes = "(min-width: 761px) 33vw, 90vw";

// 商品の画像を、表示する前に読み込んでおく
export function preloadProductImage(src: string) {
  preloadImage(src, imageSizes);
}

export default function ProductImage({ src, className }: {
  src?: string;
  className: string; // 大きさと縦横比
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          sizes={imageSizes}
          className="object-cover"
        />
      ) : (
        <div
          className="flex h-full items-center justify-center border border-black/20
            bg-[repeating-linear-gradient(-45deg,color-mix(in_srgb,var(--color-black)_10%,transparent)_0_1px,transparent_0_2.05vw)]
            text-[3.08vw] font-bold tracking-[.12em] text-black/40
            desktop:bg-[repeating-linear-gradient(-45deg,color-mix(in_srgb,var(--color-black)_10%,transparent)_0_1px,transparent_0_.56vw)]
            desktop:text-[.83vw]"
          aria-hidden="true"
        >
          NO IMAGE
        </div>
      )}
    </div>
  );
}
