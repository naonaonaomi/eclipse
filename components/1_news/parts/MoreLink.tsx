// NEWSのもっと見るボタン。四隅にかぎ形を付けた枠で囲み、右端に三角を置く

import Link from "next/link";

// かぎ形を置く四隅と、線を引く辺
const corners = [
  "top-0 left-0 border-t border-l",
  "top-0 right-0 border-t border-r",
  "bottom-0 left-0 border-b border-l",
  "right-0 bottom-0 border-r border-b",
];

export default function MoreLink({ href, label }: {
  href: string;  // 移動先
  label: string; // ボタンに出す文字
}) {
  return (
    <Link
      className="group relative mx-auto flex h-[12.31vw] min-h-[44px] w-[64.1vw] items-center justify-center text-[3.59vw] font-bold
        tracking-[.12em] whitespace-nowrap text-black
        desktop:h-[2.92vw] desktop:w-[14.58vw] desktop:text-[.94vw]"
      href={href}
    >
      {/* 四隅を欠いた枠線。上下の線と左右の線 */}
      <span
        className="pointer-events-none absolute inset-x-[1.28vw] inset-y-0 border-y border-black/30 desktop:inset-x-[.26vw]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute inset-x-0 inset-y-[1.28vw] border-x border-black/30 desktop:inset-y-[.26vw]"
        aria-hidden="true"
      />

      {/* 四隅のかぎ形 */}
      <span className="pointer-events-none absolute inset-[1.41vw] desktop:inset-[.31vw]" aria-hidden="true">
        {corners.map((corner) => (
          <span
            key={corner}
            className={`absolute h-[1.54vw] w-[1.54vw] border-black/8 desktop:h-[.31vw] desktop:w-[.31vw] ${corner}`}
          />
        ))}
      </span>

      {/* 左右の取っ手 */}
      <span
        className="pointer-events-none absolute inset-y-[10%] right-full mr-[.51vw] w-[1.03vw] bg-black/12
          [clip-path:polygon(0_8%,100%_0,100%_100%,0_92%)]
          desktop:mr-[.13vw] desktop:w-[.26vw]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute inset-y-[10%] left-full ml-[.51vw] w-[1.03vw] bg-black/12
          [clip-path:polygon(0_0,100%_8%,100%_92%,0_100%)]
          desktop:ml-[.13vw] desktop:w-[.26vw]"
        aria-hidden="true"
      />

      {label}

      {/* 右向きの三角 */}
      <span
        className="right-triangle absolute right-[5.64vw] h-[2.82vw] text-purple
          transition-[translate] duration-200 group-hover:translate-x-[1.03vw]
          group-focus-visible:translate-x-[1.03vw] motion-reduce:transition-none
          desktop:right-[1.46vw] desktop:h-[.76vw] desktop:group-hover:translate-x-[.26vw] desktop:group-focus-visible:translate-x-[.26vw]"
        aria-hidden="true"
      />
    </Link>
  );
}
