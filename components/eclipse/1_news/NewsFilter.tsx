// NEWSセクションのカテゴリの絞り込み

"use client";

import { useState, type CSSProperties } from "react";
import { newsCategoryAccents, type NewsCategory } from "@/lib/constants/eclipse-news";

// 絞り込みの選択肢。ALL は全カテゴリを出す
export const allCategories = "ALL";
const filterOptions = [allCategories, ...Object.keys(newsCategoryAccents) as NewsCategory[]] as const;

// 絞り込みで選べる値
export type NewsFilterValue = (typeof filterOptions)[number];

// スマホの3列の並びで、2列ぶんの幅を取る選択肢。名前が長く、1列に収まらない
const wideOptions: readonly NewsFilterValue[] = ["EVENT"];

// スマホの並びでの、選択肢ごとの位置。左上から順に詰め、行に収まらなければ次の行へ送る
const cells = (() => {
  let col = 0;
  let line = 0;

  return filterOptions.map((name) => {
    const span = wideOptions.includes(name) ? 2 : 1;

    if (col + span > 3) {
      col = 0;
      line += 1;
    }

    const cell = { name, col, line, span }; // col は列、line は行（どちらも0始まり）、span は幅の列数
    col += span;

    return cell;
  });
})();

// 選択中のボタンの色。スマホの塗りは、ボタンの間を滑って動く面が受け持つ
const pressedClasses = {
  lime:   "aria-pressed:text-black desktop:aria-pressed:bg-lime/80",
  purple: "aria-pressed:text-white desktop:aria-pressed:bg-purple/80",
} as const;

// 滑って動く面の色
const sliderColors = {
  lime:   "bg-lime/80",
  purple: "bg-purple/80",
} as const;

// 滑る動きの緩急。目的のボタンを少し行き過ぎてから戻る
const overshoot = "ease-[cubic-bezier(.34,1.3,.64,1)]";

// 選択肢のアクセント色
function accentOf(name: NewsFilterValue) {
  return name === allCategories ? "lime" : newsCategoryAccents[name];
}

// 各行の左端の区切り線。1行ぶんの線を行の送りごとに繰り返し、2行目より下にも引く
const rowStartRule = `before:absolute before:inset-y-0 before:-left-px before:w-px [--rule:color-mix(in_srgb,var(--color-black)_30%,transparent)]
  before:[background:linear-gradient(transparent_var(--arm),var(--rule)_var(--arm),var(--rule)_calc(var(--row)_-_var(--arm)),transparent_calc(var(--row)_-_var(--arm)))_0_0/1px_calc(var(--row)_-_var(--thick))_repeat-y]`;

// ボタンの四隅のL字のかぎ形
const cornerBrackets = `after:absolute after:inset-y-0 after:right-[calc((var(--thick)_-_1px)_/_-2)] after:left-[calc((var(--thick)_+_1px)_/_-2)] after:border-[length:var(--thick)] after:border-black
  after:[mask:conic-gradient(at_var(--arm)_var(--arm),transparent_75%,black_0)_0_0/calc(100%_-_var(--arm))_calc(100%_-_var(--arm))]`;

export default function NewsFilter({ value, onChange, label, names, controls }: {
  value: NewsFilterValue;                      // 選択中のカテゴリ
  onChange: (value: NewsFilterValue) => void;  // 選び直したときに呼ぶ
  label: string;                               // 読み上げ用の名前
  names: Record<NewsFilterValue, string>;      // ボタンに出す、選択肢ごとの名前
  controls: string;                            // 絞り込む対象の要素の id
}) {
  // 選択中のボタンの、スマホの3列の並びでの位置と幅
  const { col, line, span } = cells[filterOptions.indexOf(value)];

  // 直前の位置と、そこから列も行も変わったか。両方変わるときは、横へ動いてから直角に曲がって縦へ動く
  const [last, setLast] = useState({ col, line, bend: false });
  if (last.col !== col || last.line !== line) {
    setLast({ col, line, bend: last.col !== col && last.line !== line });
  }

  return (
    // スマホは同じ幅の3列に並べ、PCは1行に並べる。上下の行は、かぎ形の線が重なるよう線の太さだけ重ねる
    // --row は1行の高さ、--arm はかぎ形の腕の長さ、--thick はかぎ形の線の太さ
    <div
      className={`relative mx-[1.54vw] grid auto-rows-[calc(var(--row)_-_var(--thick))] grid-cols-3 items-start pb-[var(--thick)] [--arm:1.79vw] [--row:7.18vw] [--thick:max(1px,.38vw)] ${rowStartRule}
        desktop:mr-[.42vw] desktop:ml-0 desktop:flex desktop:pb-0 desktop:[--arm:.36vw] desktop:[--row:2.08vw] desktop:[--thick:var(--line-2)]`}
      role="group"
      aria-label={label}
    >
      {/* スマホで選択中を示す面。選び直すと、前のボタンから次のボタンへ滑る。外側が横、内側が縦の動きを受け持つ */}
      <span
        className={`pointer-events-none absolute top-0 left-0 h-[var(--row)] w-[calc(var(--span)_*_100%_/_3)] translate-x-[calc(var(--col)_*_100%_/_var(--span))]
          transition-[translate,width] duration-[160ms] ${last.bend ? "ease-in-out" : overshoot} motion-reduce:transition-none desktop:hidden`}
        style={{ "--col": col, "--line": line, "--span": span } as CSSProperties}
        aria-hidden="true"
      >
        {/* 塗りと四隅のかぎ形。曲がるときは、横の動きが終わってから縦へ動く */}
        <span
          className={`relative block h-full translate-y-[calc(var(--line)_*_(var(--row)_-_var(--thick)))] ${cornerBrackets} ${sliderColors[accentOf(value)]}
            transition-[translate,background-color] duration-[160ms] ${overshoot} ${last.bend ? "delay-[160ms]" : ""} motion-reduce:transition-none`}
        />
      </span>

      {/* カテゴリのボタン */}
      {cells.map(({ name, span }) => (
        <button
          key={name}
          className={`relative ${span === 2 ? "col-span-2" : ""} h-[var(--row)] cursor-pointer whitespace-nowrap text-[3.08vw] font-bold tracking-[.26vw] text-black/50 before:absolute before:inset-y-[var(--arm)] before:right-0 before:w-px before:bg-black/30 ${cornerBrackets} after:opacity-0
            transition-colors duration-200 after:transition-opacity after:duration-200 hover:after:opacity-100 not-aria-pressed:hover:text-black motion-reduce:transition-none motion-reduce:after:transition-none desktop:px-[1.67vw] desktop:aria-pressed:after:opacity-100 desktop:text-[.94vw] desktop:tracking-[.05vw] ${pressedClasses[accentOf(name)]}`}
          type="button"
          onClick={() => onChange(name)}
          aria-pressed={value === name}
          aria-controls={controls}
        >
          {names[name]}
        </button>
      ))}
    </div>
  );
}
