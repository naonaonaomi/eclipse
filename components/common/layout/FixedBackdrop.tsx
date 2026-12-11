// ページ全体の後ろに固定して敷く背景

import Image from "next/image";

export default function FixedBackdrop() {
  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-[0] h-lvh w-full"
      aria-hidden="true"
    >
      {/* 捜査資料の画像 */}
      <Image
        src="/bg_blur.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover desktop:hidden"
      />
      <Image
        src="/bg-desktop_blur.png"
        alt=""
        fill
        sizes="100vw"
        className="hidden object-cover desktop:block"
      />
      {/* 黒の幕 */}
      <div className="absolute inset-0 bg-black/90"></div>
    </div>
  );
}
