// 各セクションの先頭に置く共通の見出し
// 文字色は親から継承するので、黒地のセクションでは親に text-white を付ける

import { Fragment, type CSSProperties, type ReactNode } from "react";

// 帯と斜線の色
const accentClasses = {
  lime:   "before:bg-lime/85 after:bg-[color-mix(in_srgb,var(--color-lime)_75%,var(--color-black))]",
  purple: "before:bg-purple/85 after:bg-[color-mix(in_srgb,var(--color-purple)_75%,var(--color-black))]",
} as const;

export default function SectionTitle({ id, title, width, accent = "lime", compact = false, tagline, children }: {
  id: string;                                  // h2 の id。セクションの aria-labelledby から参照する
  title: string;                               // 見出しの文字（NEWS など）
  width: { mobile: string; desktop: string };  // 見出しと帯の横幅。モックの幅を vw で指定する
  accent?: keyof typeof accentClasses;         // 帯と右脇の斜線の色。省くとライム
  compact?: boolean;                           // スマホで文字を小さくする。文字数の多い見出しに使う
  tagline?: string[];                          // 右脇に出すキャッチコピー。1 要素が 1 行になる。省くと見出しだけ
  children?: ReactNode;                        // 行の右端に置く操作部品（絞り込みなど）
}) {
  // 帯の幅は文字数で変わるので、CSS 変数で受け取って w- に渡す
  const titleWidth = {
    "--title-width": width.mobile,
    "--title-width-desktop": width.desktop,
  } as CSSProperties;

  return (
    <header
      className="relative flex h-[26.16vw] gap-[5.13vw] px-[var(--gutter)] desktop:h-[6.51vw] desktop:gap-[2.34vw]"
    >
      {/* 見出しの文字 */}
      <div
        className={`relative h-[17.44vw] w-[var(--title-width)] flex-none
          before:absolute before:inset-[1.03vw_0_0_12.82vw] before:[clip-path:polygon(75%_0,100%_0,0_100%,16%_73%)]
          after:absolute after:top-[.77vw] after:-right-[.26vw] after:h-[16.41vw] after:w-[1px] after:rotate-[30deg]
          desktop:h-[5.47vw] desktop:w-[var(--title-width-desktop)] desktop:before:inset-[.47vw_0_.05vw_3.85vw] desktop:after:top-[.42vw] desktop:after:-right-[.57vw] desktop:after:h-[4.95vw] ${accentClasses[accent]}`}
        style={titleWidth}
      >
        <h2
          className={`relative font-eclipse-title leading-none font-bold${compact ? "mt-[3.7vw] text-[10.26vw] tracking-[.31vw]" : "mt-[1.54vw] text-[12.82vw] tracking-[.38vw]"}
            desktop:mt-[.47vw] desktop:text-[4.01vw] desktop:tracking-[.12vw]`}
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

      {/* 右端の操作部品 */}
      {children && (
        <div className="ml-auto flex h-[17.44vw] flex-none items-end pb-[5.05vw] desktop:h-[5.47vw] desktop:pb-[1.61vw]">
          {children}
        </div>
      )}
    </header>
  );
}
