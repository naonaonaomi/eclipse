// NEWSセクションのカテゴリの絞り込み

"use client";

import { newsCategoryAccents, type NewsCategory } from "@/lib/constants/eclipse-news";

// 絞り込みの選択肢。ALL は全カテゴリを出す
export const allCategories = "ALL";
const filterOptions = [allCategories, ...Object.keys(newsCategoryAccents) as NewsCategory[]] as const;

// 絞り込みで選べる値
export type NewsFilterValue = (typeof filterOptions)[number];

// 選択中のボタンの色
const pressedClasses = {
  lime:   "aria-pressed:bg-lime/80 aria-pressed:text-black",
  purple: "aria-pressed:bg-purple/80 aria-pressed:text-white",
} as const;

// 各行の左端の区切り線。1行ぶんの線を行の送りごとに繰り返し、2行目より下にも引く
const rowStartRule = `before:absolute before:inset-y-0 before:-left-px before:w-px [--rule:color-mix(in_srgb,var(--color-black)_30%,transparent)]
  before:[background:linear-gradient(transparent_var(--arm),var(--rule)_var(--arm),var(--rule)_calc(var(--row)_-_var(--arm)),transparent_calc(var(--row)_-_var(--arm)))_0_0/1px_calc(var(--row)_-_var(--thick))_repeat-y]`;

// ボタンの四隅のL字のかぎ形
const cornerBrackets = `after:absolute after:inset-y-0 after:right-[calc((var(--thick)_-_1px)_/_-2)] after:left-[calc((var(--thick)_+_1px)_/_-2)] after:border-[length:var(--thick)] after:border-black
  after:[mask:conic-gradient(at_var(--arm)_var(--arm),transparent_75%,black_0)_0_0/calc(100%_-_var(--arm))_calc(100%_-_var(--arm))]`;

export default function NewsFilter({ value, onChange, label, controls }: {
  value: NewsFilterValue;                      // 選択中のカテゴリ
  onChange: (value: NewsFilterValue) => void;  // 選び直したときに呼ぶ
  label: string;                               // 読み上げ用の名前
  controls: string;                            // 絞り込む対象の要素の id
}) {
  return (
    // スマホは同じ幅の3列に並べ、PCは1行に並べる。上下の行は、かぎ形の線が重なるよう線の太さだけ重ねる
    // --row は1行の高さ、--arm はかぎ形の腕の長さ、--thick はかぎ形の線の太さ
    <div
      className={`relative mx-[1.54vw] grid auto-rows-[calc(var(--row)_-_var(--thick))] grid-cols-3 items-start pb-[var(--thick)] [--arm:1.79vw] [--row:7.18vw] [--thick:max(1px,.38vw)] ${rowStartRule}
        desktop:mr-[.42vw] desktop:ml-0 desktop:flex desktop:pb-0 desktop:[--arm:.36vw] desktop:[--row:2.08vw] desktop:[--thick:var(--line-2)]`}
      role="group"
      aria-label={label}
    >
      {/* カテゴリのボタン */}
      {filterOptions.map((name) => (
        <button
          key={name}
          className={`relative h-[var(--row)] cursor-pointer text-[3.08vw] font-bold tracking-[.26vw] text-black/50 before:absolute before:inset-y-[var(--arm)] before:right-0 before:w-px before:bg-black/30 ${cornerBrackets} after:opacity-0
            transition-colors duration-200 after:transition-opacity after:duration-200 hover:after:opacity-100 not-aria-pressed:hover:text-black motion-reduce:transition-none motion-reduce:after:transition-none aria-pressed:after:opacity-100 desktop:px-[1.67vw] desktop:text-[.94vw] desktop:tracking-[.05vw] ${pressedClasses[name === allCategories ? "lime" : newsCategoryAccents[name]]}`}
          type="button"
          onClick={() => onChange(name)}
          aria-pressed={value === name}
          aria-controls={controls}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
