// 警告テープのような、ライムの斜めの縞

import type { CSSProperties } from "react";

export default function HazardStripes({ count = 5, className = "" }: {
  count?: number;     // 縞の本数
  className?: string; // 幅と高さ
}) {
  return (
    // 縞は右下の角から左上の角までを等分して並べる。両端の角には、縞と同じ太さの三角がちょうど収まる
    <span
      className={`block [background:repeating-linear-gradient(-45deg,var(--color-lime)_0_calc(var(--pitch)_/_2),transparent_0_var(--pitch))] [--pitch:calc(100%_/_(var(--count)_-_.5))] ${className}`}
      style={{ "--count": count } as CSSProperties}
      aria-hidden="true"
    />
  );
}
