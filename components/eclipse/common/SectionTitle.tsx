// 各セクションの先頭に置く共通の見出し
// 黒地では親に text-white を付け、onDark を渡す

"use client";

import { Fragment, useRef, type CSSProperties, type ReactNode } from "react";
import useReveal from "@/lib/hooks/useReveal";

// 登場アニメーションの前後の見た目
const bandClasses = {
  hidden: "before:[clip-path:polygon(75%_0,100%_0,100%_0,75%_0)] after:opacity-0",
  shown:  "before:[clip-path:polygon(75%_0,100%_0,0_100%,16%_73%)] after:opacity-100",
} as const;
// 帯と斜めの細線の色。黒地では紫
const bandColors = {
  lime:   "before:bg-lime/85 after:bg-[color-mix(in_srgb,var(--color-lime)_75%,var(--color-black))]",
  purple: "before:bg-purple/85 after:bg-[color-mix(in_srgb,var(--color-purple)_75%,var(--color-black))]",
} as const;
const textClasses = {
  hidden: "-translate-x-[4.1vw] opacity-0 desktop:-translate-x-[1.25vw]",
  shown:  "translate-x-0 opacity-100",
} as const;

// 操作部品があるときのスマホの並べ方。部品は見出しの下の行に置く
const mobileStackClasses = "z-10 flex-wrap gap-y-[3.08vw] pb-[6.15vw] desktop:flex-nowrap desktop:pb-0";

export default function SectionTitle({ id, title, width, compact = false, onDark = false, tagline, children }: {
  id: string;                                  // h2 の id
  title: string;                               // 見出しの文字（NEWS など）
  width: { mobile: string; desktop: string };  // 見出しと帯の横幅（vw）
  compact?: boolean;                           // スマホで文字を小さくする
  onDark?: boolean;                            // 黒地用。帯を紫にする
  tagline?: string[];                          // 右脇のキャッチコピー。1 要素が 1 行
  children?: ReactNode;                        // 操作部品（絞り込みなど）
}) {
  // 帯の幅を CSS 変数で渡す
  const titleWidth = {
    "--title-width": width.mobile,
    "--title-width-desktop": width.desktop,
  } as CSSProperties;

  // 画面に入ったら登場させる
  const headerRef = useRef<HTMLElement>(null);
  const state = useReveal(headerRef) ? "shown" : "hidden";

  return (
    <header
      ref={headerRef}
      className={`relative flex gap-[5.13vw] overflow-x-clip px-[var(--gutter)] desktop:h-[6.51vw] desktop:gap-[2.34vw] ${children ? mobileStackClasses : "h-[26.16vw]"}`}
    >
      {/* 見出しの文字 */}
      <div
        className={`relative h-[17.44vw] w-[var(--title-width)] flex-none
          before:absolute before:inset-[1.03vw_0_0_12.82vw] ${bandColors[onDark ? "purple" : "lime"]}
          after:absolute after:top-[.77vw] after:-right-[.26vw] after:h-[16.41vw] after:w-[1px] after:rotate-[30deg]
          desktop:h-[5.47vw] desktop:w-[var(--title-width-desktop)] desktop:before:inset-[.47vw_0_.05vw_3.85vw] desktop:after:top-[.42vw] desktop:after:-right-[.57vw] desktop:after:h-[4.95vw]
          before:transition-[clip-path] before:duration-150 before:ease-out after:transition-opacity after:duration-150 motion-reduce:before:transition-none motion-reduce:after:transition-none ${bandClasses[state]}`}
        style={titleWidth}
      >
        <h2
          className={`relative font-eclipse-title leading-none font-bold ${compact ? "mt-[3.7vw] text-[10.26vw] tracking-[.31vw]" : "mt-[1.54vw] text-[12.82vw] tracking-[.38vw]"}
            desktop:mt-[.47vw] desktop:text-[4.01vw] desktop:tracking-[.12vw]
            transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${textClasses[state]}`}
          id={id}
        >
          {title}
        </h2>
      </div>

      {/* キャッチコピー */}
      {tagline && (
        <div className="flex h-[17.44vw] flex-none flex-col justify-end pb-[4.62vw] desktop:h-[5.47vw] desktop:pb-[1.56vw]">
          <p
            className="text-[1.79vw] leading-[1.55] tracking-[.31vw] opacity-70
              desktop:text-[.42vw] desktop:tracking-[.13vw]"
          >
            {tagline.map((line, index) => (
              <Fragment key={line}>
                {index > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </p>
        </div>
      )}

      {/* 操作部品 */}
      {children && (
        <div className="w-full desktop:ml-auto desktop:flex desktop:h-[5.47vw] desktop:w-auto desktop:flex-none desktop:items-end desktop:pb-[1.61vw]">
          {children}
        </div>
      )}
    </header>
  );
}
