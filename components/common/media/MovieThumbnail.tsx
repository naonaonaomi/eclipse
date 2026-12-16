// 動画のサムネイル。再生ボタンと動画の長さを重ねる
// ホバーの見た目は、親に付けた group で切り替える

import Image from "next/image";
import PlayMark from "@/components/common/media/PlayMark";
import styles from "./MovieThumbnail.module.css";

export default function MovieThumbnail({ src, duration, sizes, framed = true }: {
  src: string;      // サムネイルの画像
  duration: string; // 動画の長さ（分:秒）
  sizes: string;    // 画像の表示幅
  framed?: boolean; // 四隅を欠いた枠を出すか
}) {
  return (
    <div className={`relative aspect-video bg-black/10 ${framed ? styles.frame : ""}`}>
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
        className="pointer-events-none absolute inset-0 hidden
          [background:repeating-linear-gradient(color-mix(in_srgb,var(--color-black)_10%,transparent)_0_1px,transparent_1px_2px)]
          transition-opacity duration-300 group-hover:opacity-0 motion-reduce:transition-none
          desktop:block"
        aria-hidden="true"
      />

      {/* 再生ボタン */}
      <span
        className="absolute inset-0 flex items-center justify-center
          [background:linear-gradient(transparent_60%,color-mix(in_srgb,var(--color-black)_60%,transparent)),color-mix(in_srgb,var(--color-black)_10%,transparent)]"
      >
        <span className="rounded-full bg-black/50 p-[1.54vw] desktop:p-[.42vw]">
          <PlayMark
            large
            glow
          />
        </span>
      </span>

      {/* 動画の長さ */}
      <span
        className={`absolute text-[2.82vw] leading-none font-bold tracking-[.12em] text-white desktop:text-[.73vw]
          ${framed ? "right-[3.59vw] bottom-[3.08vw] desktop:right-[1.25vw] desktop:bottom-[1.04vw]" : "right-[2.56vw] bottom-[2.05vw] desktop:right-[.83vw] desktop:bottom-[.73vw]"}`}
      >{duration}</span>

      {/* 枠 */}
      {framed && (
        <span
          className={styles.overlay}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
