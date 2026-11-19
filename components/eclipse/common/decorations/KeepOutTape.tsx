// 立入禁止テープのように、KEEP OUT の文字を並べたライムの帯を2本、斜めに交差させて張る

"use client";

import { useRef } from "react";
import useReveal from "@/lib/hooks/useReveal";

// 帯の幅を埋めきるための文字の繰り返し回数
const repeatCount = 20;

// 帯ごとの傾きと、登場前の隠し方。1本目は左から右へ、2本目は右から左へ現れる
const tapes = [
  { tilt: "rotate-[10deg] desktop:rotate-[5deg]",   hidden: "[clip-path:inset(-1px_100%_-1px_-1px)]" },
  { tilt: "-rotate-[10deg] desktop:-rotate-[5deg]", hidden: "[clip-path:inset(-1px_-1px_-1px_100%)]" },
];

// 登場後の見た目
const shownClass = "[clip-path:inset(-1px)]";

export default function KeepOutTape() {
  // 帯が画面の中央付近まで来たら、登場アニメーションを始める
  const tapeRef = useRef<HTMLDivElement>(null);
  const shown = useReveal(tapeRef);

  return (
    <div
      ref={tapeRef}
      className="relative my-[10.26vw] h-[32vw] overflow-x-clip desktop:my-[4.17vw] desktop:h-[14vw]"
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
