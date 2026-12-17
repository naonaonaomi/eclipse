// セクションの四隅に置く、かぎ形の飾り

export default function CornerBrackets({ onDark = false, fit = false, className = "" }: {
  onDark?: boolean;   // 暗い地に置くか
  fit?: boolean;      // 親の四隅ぴったりに置くか
  className?: string;
}) {
  return (
    // --bar は線、--length は長さ、--weight は太さ
    <span
      className={`pointer-events-none absolute [--bar:linear-gradient(color-mix(in_srgb,var(--ink)_28%,transparent)_0_0)] [--length:4.1vw]
        [--weight:var(--line-2)]
        [background:var(--bar)_left_top/var(--length)_var(--weight)_no-repeat,var(--bar)_left_top/var(--weight)_var(--length)_no-repeat,var(--bar)_right_top/var(--length)_var(--weight)_no-repeat,var(--bar)_right_top/var(--weight)_var(--length)_no-repeat,var(--bar)_left_bottom/var(--length)_var(--weight)_no-repeat,var(--bar)_left_bottom/var(--weight)_var(--length)_no-repeat,var(--bar)_right_bottom/var(--length)_var(--weight)_no-repeat,var(--bar)_right_bottom/var(--weight)_var(--length)_no-repeat]
        ${className}
        ${fit ? "inset-0" : "inset-[var(--brackets-top,7.69vw)_var(--gutter)_8.21vw] desktop:inset-[var(--brackets-top,3.13vw)_2.6vw_3.65vw]"}
        ${onDark ? "[--ink:var(--color-white)]" : "[--ink:var(--color-black)]"}
        desktop:[--length:1.25vw]`}
      aria-hidden="true"
    />
  );
}
