// ページの先頭へ戻る、フロッピーの形のボタン

"use client";

import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { scrollToTop } from "@/lib/utils/scroll";
import styles from "./TopButton.module.css";

export default function TopButton({ label }: {
  label: string; // 読み上げ用の名前
}) {
  return (
    <a
      className="group flex min-h-[44px] min-w-[44px] items-center justify-center"
      href="#top"
      aria-label={label}
      onClick={(event) => {
        event.preventDefault();
        scrollToTop();
      }}
    >
      {/* フロッピーの形の札 */}
      <div
        className={`${styles["floppy"]} relative w-[12.82vw]
          transition-[translate] duration-200 ease-out group-hover:-translate-y-[1.03vw]
          group-focus-visible:-translate-y-[1.03vw] motion-reduce:transition-none
          desktop:w-[4.17vw] desktop:group-hover:-translate-y-[.26vw] desktop:group-focus-visible:-translate-y-[.26vw]`}
        aria-hidden="true"
      >
        {/* 左上の縞 */}
        <span
          className="absolute top-[.51vw] left-[.77vw] h-[1.03vw] w-[2.4vw] -skew-x-[45deg]
            [background:repeating-linear-gradient(90deg,var(--color-lime)_0_20%,transparent_0_40%)]
            desktop:top-[.15vw] desktop:left-[.3vw] desktop:h-[.33vw] desktop:w-[.95vw]"
        />

        {/* 上向きの矢印 */}
        <span className="absolute inset-x-0 bottom-[58%] flex justify-center">
          <MdOutlineKeyboardArrowUp
            className="h-[4.1vw] w-[4.1vw] flex-none
              transition-[color,translate] duration-200 ease-out group-hover:-translate-y-[.51vw] group-hover:text-lime
              group-focus-visible:-translate-y-[.51vw] group-focus-visible:text-lime motion-reduce:transition-none
              desktop:h-[1.43vw] desktop:w-[1.43vw] desktop:group-hover:-translate-y-[.16vw]
              desktop:group-focus-visible:-translate-y-[.16vw]"
          />
        </span>

        {/* 下の枠 */}
        <span
          className="absolute inset-x-[1.28vw] top-[42%] bottom-0 flex items-center justify-center
            border-x border-t border-white/60 bg-white/10
            desktop:inset-x-[.39vw]"
        >
          <span
            className="text-[2.82vw] leading-none font-bold tracking-[.08em] desktop:text-[.89vw]
              transition-[color] duration-200 group-hover:text-lime group-focus-visible:text-lime motion-reduce:transition-none"
          >
            TOP
          </span>
        </span>

        {/* 下の2隅の正方形 */}
        {["left", "right"].map((side) => (
          <span
            key={side}
            className={`absolute bottom-[.51vw] h-[.51vw] w-[.51vw] bg-lime
              ${side === "left" ? "left-[.38vw] desktop:left-[.12vw]" : "right-[.38vw] desktop:right-[.12vw]"}
              desktop:bottom-[.15vw] desktop:h-[.15vw] desktop:w-[.15vw]`}
          />
        ))}
      </div>
    </a>
  );
}
