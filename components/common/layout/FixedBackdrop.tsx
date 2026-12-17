// ページ全体の後ろに固定して敷く背景

import Image from "next/image";

export default function FixedBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 h-lvh"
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
      <div className="absolute inset-0 bg-black/90" />
    </div>
  );
}
