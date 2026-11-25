// 本文より背面に置く、画面全体の固定背景

import Image from "next/image";

export default function FixedBackground() {
  return (
    // 固定背景は0、本文は1に置き、負の重ね順を使わずに前後関係を決める
    <div
      className="pointer-events-none fixed top-0 left-0 z-[0] h-lvh w-full"
      aria-hidden="true"
    >
      {/* 背景画像 */}
      <Image
        src="/eclipse/bg_blur.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover desktop:hidden"
      />
      <Image
        src="/eclipse/bg-desktop_blur.png"
        alt=""
        fill
        sizes="100vw"
        className="hidden object-cover desktop:block"
      />
      {/* 黒い幕 */}
      <div className="absolute inset-0 bg-black/90" />
    </div>
  );
}
