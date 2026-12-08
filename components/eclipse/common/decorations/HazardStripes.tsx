// 警告テープのような、ライムの平行四辺形の並び

import type { CSSProperties } from "react";

export default function HazardStripes({ count = 5, reverse = false, className = "" }: {
  count?: number;     // 平行四辺形の数
  reverse?: boolean;  // 傾き
  className?: string; // 幅と高さ
}) {
  return (
    <span
      className={`block [transform:skewX(var(--angle))] [background:repeating-linear-gradient(90deg,var(--color-lime)_0_calc(var(--pitch)_/_2),transparent_0_var(--pitch))]
        [--pitch:calc(100%_/_(var(--count)_-_.5))] ${className}`}
      style={{ "--count": count, "--angle": reverse ? "45deg" : "-45deg" } as CSSProperties}
      aria-hidden="true"
    />
  );
}
