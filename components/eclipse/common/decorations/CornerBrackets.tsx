// セクションの四隅に置く、かぎ形の飾り

// 線の色
const inkColors = {
  light: "[--ink:var(--color-black)]",
  dark:  "[--ink:var(--color-white)]",
} as const;

// かぎ形を置く範囲。section はセクションの内側、fit は親の四隅ぴったり
const frames = {
  section: "inset-[var(--brackets-top,7.69vw)_var(--gutter)_8.21vw] desktop:inset-[var(--brackets-top,3.13vw)_2.6vw_3.65vw]",
  fit:     "inset-0",
} as const;

// 四隅のかぎ形
const cornerBars = `[background:var(--bar)_left_top/var(--length)_var(--weight)_no-repeat,var(--bar)_left_top/var(--weight)_var(--length)_no-repeat,var(--bar)_right_top/var(--length)_var(--weight)_no-repeat,var(--bar)_right_top/var(--weight)_var(--length)_no-repeat,var(--bar)_left_bottom/var(--length)_var(--weight)_no-repeat,var(--bar)_left_bottom/var(--weight)_var(--length)_no-repeat,var(--bar)_right_bottom/var(--length)_var(--weight)_no-repeat,var(--bar)_right_bottom/var(--weight)_var(--length)_no-repeat]`;

export default function CornerBrackets({ onDark = false, fit = false, className = "" }: {
  onDark?: boolean;   // 暗い地に置くか
  fit?: boolean;      // 親の四隅ぴったりに置くか。カードなどの小さな枠に使う
  className?: string;
}) {
  return (
    // --bar は線、--length は長さ、--weight は太さ
    <span
      className={`pointer-events-none absolute ${frames[fit ? "fit" : "section"]} ${inkColors[onDark ? "dark" : "light"]} [--bar:linear-gradient(color-mix(in_srgb,var(--ink)_28%,transparent)_0_0)] [--length:4.1vw] [--weight:var(--line-2)] ${cornerBars}
        desktop:[--length:1.25vw] ${className}`}
      aria-hidden="true"
    />
  );
}
