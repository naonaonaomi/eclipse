// KEEP OUT の文字を並べた、立入禁止テープ風の2本の帯

"use client";

import { useRef } from "react";
import useReveal from "@/lib/hooks/useReveal";

// 文字を繰り返す回数
const repeatCount = 20;

// 帯ごとの傾きと、登場前の隠し方
const tapes = [
  { tilt: "rotate-[10deg] desktop:rotate-[5deg]",   hidden: "[clip-path:inset(-1px_100%_-1px_-1px)]" },
  { tilt: "-rotate-[10deg] desktop:-rotate-[5deg]", hidden: "[clip-path:inset(-1px_-1px_-1px_100%)]" },
];

// 登場後の見た目
const shownClass = "[clip-path:inset(-1px)]";

export default function KeepOutTape() {
  // 画面に入ったら登場させる
  const tapeRef = useRef<HTMLDivElement>(null);
  const shown = useReveal(tapeRef);

  return (
    <div
      ref={tapeRef}
      className="relative mt-[15.38vw] mb-[5.13vw] h-[32vw] overflow-x-clip desktop:mt-[6.25vw] desktop:mb-[2.08vw] desktop:h-[14vw]"
      aria-hidden="true"
    >
      {tapes.map(({ tilt, hidden }) => (
        // 帯
        <div
          key={tilt}
          className={`absolute top-1/2 -left-[15vw] flex h-[5.13vw] w-[130vw] origin-[82vw_50%] -translate-y-1/2 items-center gap-[4.1vw] overflow-hidden bg-lime font-eclipse-title text-[3.08vw] leading-[normal] tracking-[.13vw] whitespace-nowrap text-black ${tilt}
            desktop:h-[2.08vw] desktop:gap-[2.08vw] desktop:text-[.94vw] desktop:tracking-[.04vw]
            transition-[clip-path] duration-300 ease-out motion-reduce:transition-none ${shown ? shownClass : hidden}`}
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
