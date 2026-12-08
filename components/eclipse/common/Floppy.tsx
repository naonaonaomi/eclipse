// フロッピーディスクの形をした正方形の札

import type { ReactNode } from "react";
import HazardStripes from "@/components/eclipse/common/decorations/HazardStripes";
import styles from "./Floppy.module.css";

export default function Floppy({ className = "", mark, children }: {
  className?: string;   // 位置と幅。absolute か relative を含める
  mark?: ReactNode;     // 枠の上に載せる中身
  children?: ReactNode; // 枠の中に載せる中身
}) {
  return (
    <div
      className={`${styles["floppy"]} ${className}`}
      aria-hidden="true"
    >
      {/* 左上の縞 */}
      <HazardStripes
        count={3}
        className="absolute top-[.51vw] left-[.77vw] h-[1.03vw] w-[2.4vw] desktop:top-[.15vw] desktop:left-[.3vw] desktop:h-[.33vw] desktop:w-[.95vw]"
      />

      {/* 枠の上の中身 */}
      {mark && <span className="absolute inset-x-0 bottom-[58%] flex justify-center">{mark}</span>}

      {/* 下の枠 */}
      <span
        className="absolute inset-x-[1.28vw] top-[42%] bottom-0 flex items-center justify-center border-x border-t border-white/60 bg-white/10
          desktop:inset-x-[.39vw]"
      >
        {children}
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
  );
}
