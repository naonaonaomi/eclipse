// KEEP OUT の文字を並べた、立入禁止テープ風の2本の帯

"use client";

import { useRef } from "react";
import useReveal from "@/lib/hooks/useReveal";

// 文字を繰り返す回数
const repeatCount = 20;

export default function KeepOutTape({ overlay = false }: {
  overlay?: boolean; // ほかの要素の上に重ねて置くか
}) {
  // 画面に入ったら登場させる
  const tapeRef = useRef<HTMLDivElement>(null);
  const shown = useReveal(tapeRef);

  return (
    <div
      ref={tapeRef}
      className={`h-[32vw] overflow-x-clip desktop:h-[14vw]
        ${overlay
          ? "pointer-events-none absolute inset-x-0 top-[92%] -translate-y-1/2 desktop:top-[66%]"
          : "relative mt-[15.38vw] mb-[5.13vw] desktop:mt-[6.25vw] desktop:mb-[2.08vw]"}`}
      aria-hidden="true"
    >
      {/* 2本の帯 */}
      {[0, 1].map((index) => (
        <div
          key={index}
          className={`absolute top-1/2 -left-[15vw] flex h-[5.13vw] w-[130vw] origin-[82vw_50%] -translate-y-1/2 items-center gap-[4.1vw]
            overflow-hidden bg-lime font-eclipse-title text-[3.08vw] leading-[normal] tracking-[.13vw] whitespace-nowrap text-black
            ${index === 0 ? "rotate-[10deg] desktop:rotate-[5deg]" : "-rotate-[10deg] desktop:-rotate-[5deg]"}
            ${shown ? "[clip-path:inset(-1px)]" : index === 0 ? "[clip-path:inset(-1px_100%_-1px_-1px)]" : "[clip-path:inset(-1px_-1px_-1px_100%)]"}
            transition-[clip-path] duration-300 ease-out motion-reduce:transition-none
            desktop:h-[2.08vw] desktop:gap-[2.08vw] desktop:text-[.94vw] desktop:tracking-[.04vw]`}
        >
          {Array.from({ length: repeatCount }, (_, index) => (
            <span key={index} className="flex-none">
              KEEP OUT
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
