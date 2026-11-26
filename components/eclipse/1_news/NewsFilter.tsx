// NEWSセクションのカテゴリの絞り込み。スマホはプルダウン、PCは横1行のボタン

"use client";

import { useCallback, useRef, useState } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { newsCategoryAccents, type NewsCategory } from "@/lib/constants/eclipse-news";
import useDismiss from "@/lib/hooks/useDismiss";

// 絞り込みの選択肢。ALL は全カテゴリを出す
export const allCategories = "ALL";
const filterOptions = [allCategories, ...Object.keys(newsCategoryAccents) as NewsCategory[]] as const;

// 絞り込みで選べる値
export type NewsFilterValue = (typeof filterOptions)[number];

// スマホのプルダウンで開く一覧の id
const listId = "news-filter-list";

// 選択中のボタンの色
const pressedClasses = {
  lime:   "aria-pressed:bg-lime/80 aria-pressed:text-black",
  purple: "aria-pressed:bg-purple/80 aria-pressed:text-white",
} as const;

// プルダウンを開くボタンの左に出す、選択中のカテゴリの色の印
const markColors = {
  lime:   "bg-lime",
  purple: "bg-purple",
} as const;

// 選択肢のアクセント色
function accentOf(name: NewsFilterValue) {
  return name === allCategories ? "lime" : newsCategoryAccents[name];
}

// PCの行の左端の区切り線
const rowStartRule = `before:hidden before:absolute before:inset-y-[var(--arm)] before:-left-px before:w-px before:bg-black/30 desktop:before:block`;

// PCのボタンの四隅のL字のかぎ形
const cornerBrackets = `after:hidden after:absolute after:inset-y-0 after:right-[calc((var(--thick)_-_1px)_/_-2)] after:left-[calc((var(--thick)_+_1px)_/_-2)] after:border-[length:var(--thick)] after:border-black
  after:[mask:conic-gradient(at_var(--arm)_var(--arm),transparent_75%,black_0)_0_0/calc(100%_-_var(--arm))_calc(100%_-_var(--arm))] desktop:after:block`;

export default function NewsFilter({ value, onChange, label, names, controls }: {
  value: NewsFilterValue;                      // 選択中のカテゴリ
  onChange: (value: NewsFilterValue) => void;  // 選び直したときに呼ぶ
  label: string;                               // 読み上げ用の名前
  names: Record<NewsFilterValue, string>;      // ボタンに出す、選択肢ごとの名前
  controls: string;                            // 絞り込む対象の要素の id
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false); // スマホのプルダウンが開いているか

  // 外側を押すか Escape キーで、プルダウンを閉じる
  const collapse = useCallback(() => setExpanded(false), []);
  useDismiss(rootRef, expanded, collapse);

  return (
    // --row はPCの1行の高さ、--arm はかぎ形の腕の長さ、--thick はかぎ形の線の太さ
    <div
      ref={rootRef}
      className="relative desktop:mr-[.42vw] desktop:[--arm:.36vw] desktop:[--row:2.08vw] desktop:[--thick:var(--line-2)]"
    >
      {/* スマホでプルダウンを開くボタン。選択中のカテゴリを出す */}
      <button
        className="flex h-[11.28vw] min-h-[44px] w-full cursor-pointer items-center gap-[2.56vw] border border-black/30 px-[4.1vw] text-[3.59vw] font-bold tracking-[.26vw] desktop:hidden"
        type="button"
        onClick={() => setExpanded(!expanded)}
        aria-label={`${label}: ${names[value]}`}
        aria-expanded={expanded}
        aria-controls={listId}
      >
        <span
          className={`h-[2.56vw] w-[2.56vw] flex-none ${markColors[accentOf(value)]}`}
          aria-hidden="true"
        />
        {names[value]}
        <MdOutlineKeyboardArrowDown
          className={`ml-auto h-[6.15vw] w-[6.15vw] flex-none transition-[rotate] duration-200 motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {/* カテゴリのボタン */}
      <div
        id={listId}
        className={`absolute inset-x-0 top-[calc(100%_-_1px)] z-10 ${expanded ? "flex" : "hidden"} flex-col border border-black/30 bg-white shadow-[0_2.05vw_6.15vw_color-mix(in_srgb,var(--color-black)_20%,transparent)] ${rowStartRule}
          desktop:relative desktop:inset-x-auto desktop:top-auto desktop:z-auto desktop:flex desktop:flex-row desktop:border-0 desktop:bg-transparent desktop:shadow-none`}
        role="group"
        aria-label={label}
      >
        {filterOptions.map((name) => (
          <button
            key={name}
            className={`relative h-[11.28vw] min-h-[44px] cursor-pointer px-[4.1vw] text-left text-[3.59vw] font-bold tracking-[.26vw] whitespace-nowrap text-black/50 before:absolute before:inset-y-[var(--arm)] before:right-0 before:hidden before:w-px before:bg-black/30 ${cornerBrackets} after:opacity-0
              transition-colors duration-200 after:transition-opacity after:duration-200 hover:after:opacity-100 not-aria-pressed:hover:text-black aria-pressed:after:opacity-100 motion-reduce:transition-none motion-reduce:after:transition-none
              desktop:h-[var(--row)] desktop:min-h-0 desktop:px-[1.67vw] desktop:text-center desktop:text-[.94vw] desktop:tracking-[.05vw] desktop:before:block ${pressedClasses[accentOf(name)]}`}
            type="button"
            onClick={() => {
              onChange(name);
              collapse();
            }}
            aria-pressed={value === name}
            aria-controls={controls}
          >
            {names[name]}
          </button>
        ))}
      </div>
    </div>
  );
}
