// 動画のサムネイル。再生ボタンと動画の長さを重ねる
// ホバーの見た目は、親に付けた group で切り替える

import Image from "next/image";
import PlayMark from "@/components/eclipse/common/PlayMark";

// サムネイルに重ねる走査線
const scanLines = "[background:repeating-linear-gradient(color-mix(in_srgb,var(--color-black)_10%,transparent)_0_1px,transparent_1px_2px)]";

// サムネイルを暗くする面
const screenShade = "[background:linear-gradient(transparent_60%,color-mix(in_srgb,var(--color-black)_60%,transparent)),color-mix(in_srgb,var(--color-black)_10%,transparent)]";

// 枠線と、左上のライムの線
const frameClasses = `outline outline-white/50 before:absolute before:top-0 before:right-[calc(100%_+_1px)] before:h-[12.31vw] before:w-[.77vw] before:bg-lime
  transition-[outline-color] duration-300 group-hover:outline-lime motion-reduce:transition-none desktop:before:h-[4.17vw] desktop:before:w-[.21vw]`;

export default function MovieThumbnail({ src, duration, sizes, framed = true }: {
  src: string;      // サムネイルの画像
  duration: string; // 動画の長さ（分:秒）
  sizes: string;    // 画像の表示幅
  framed?: boolean; // 枠線と左上の線を出すか
}) {
  return (
    <div className={`relative aspect-video bg-black/10 ${framed ? frameClasses : ""}`}>
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        className="object-cover"
      />

      {/* 待機中の暗い幕 */}
      <span
        className="pointer-events-none absolute inset-0 hidden bg-black/35
          transition-opacity duration-300 group-hover:opacity-0 motion-reduce:transition-none desktop:block"
        aria-hidden="true"
      />

      {/* 走査線 */}
      <span
        className={`pointer-events-none absolute inset-0 hidden ${scanLines}
          transition-opacity duration-300 group-hover:opacity-0 motion-reduce:transition-none desktop:block`}
        aria-hidden="true"
      />

      {/* 再生ボタン */}
      <span className={`absolute inset-0 flex items-center justify-center ${screenShade}`}>
        <span className="rounded-full bg-black/50 p-[1.54vw] desktop:p-[.42vw]">
          <PlayMark
            large
            glow
          />
        </span>
      </span>

      {/* 動画の長さ */}
      <span className="absolute right-[2.56vw] bottom-[2.05vw] font-mono text-[2.82vw] leading-none font-bold tracking-[.12em] text-white desktop:right-[.83vw] desktop:bottom-[.73vw] desktop:text-[.73vw]">{duration}</span>
    </div>
  );
}
