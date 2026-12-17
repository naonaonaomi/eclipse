// NEWSのカテゴリの絞り込み。スマホはプルダウン、PCは横1行のボタン

"use client";

import { useCallback, useRef, useState } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { newsCategories } from "@/lib/constants/news";
import useDismiss from "@/lib/hooks/useDismiss";

// 絞り込みの選択肢。ALL は全カテゴリを出す
export const allCategories = "ALL";
const filterOptions = [allCategories, ...newsCategories] as const;

// 絞り込みで選べる値
export type NewsFilterValue = (typeof filterOptions)[number];

// スマホの一覧の id
const listId = "news-filter-list";

export default function NewsCategoryFilter({ value, onChange, label, names, controls }: {
  value: NewsFilterValue;                      // 選択中のカテゴリ
  onChange: (value: NewsFilterValue) => void;  // 選び直したときに呼ぶ
  label: string;                               // 読み上げ用の名前
  names: Record<NewsFilterValue, string>;      // 選択肢ごとの表示名
  controls: string;                            // 絞り込む対象の要素の id
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false); // スマホの一覧が開いているか
  const [instant, setInstant] = useState(false);   // 動きを付けずに閉じるか

  // 外側を押すか Escape キーで閉じる
  const collapse = useCallback(() => setExpanded(false), []);
  useDismiss(rootRef, expanded, collapse);

  return (
    // --row は1行の高さ、--arm はかぎ形の長さ、--thick は線の太さ
    <div
      ref={rootRef}
      className="relative mx-[2.56vw] desktop:mx-0 desktop:[--arm:.42vw] desktop:[--row:2.5vw] desktop:[--thick:var(--line-2)]"
    >
      {/* スマホのプルダウンのボタン */}
      <button
        className="flex h-[11.28vw] min-h-[44px] w-full cursor-pointer items-center
          [background:linear-gradient(-135deg,transparent_2.18vw,color-mix(in_srgb,var(--color-lime)_80%,var(--color-white))_0)] px-[4.1vw]
          text-[3.59vw] font-bold tracking-[.26vw]
          desktop:hidden"
        type="button"
        onClick={() => {
          setInstant(false);
          setExpanded(!expanded);
        }}
        aria-label={`${label}: ${names[value]}`}
        aria-expanded={expanded}
        aria-controls={listId}
      >
        {names[value]}
        <MdOutlineKeyboardArrowDown
          className={`ml-auto h-[6.15vw] w-[6.15vw] flex-none ${expanded ? "rotate-180" : ""}
            ${instant ? "" : "transition-[rotate] duration-200 motion-reduce:transition-none"}`}
          aria-hidden="true"
        />
      </button>

      {/* カテゴリのボタン */}
      <div
        id={listId}
        className={`absolute inset-x-0 top-full z-10 flex flex-col border-x border-b border-lime/50 bg-black py-[1.03vw] before:hidden
          before:absolute before:inset-y-[var(--arm)] before:-left-px before:w-px before:bg-black/30 will-change-transform
          ${expanded
            ? "visible [mask:linear-gradient(black,black)_-2.56vw_0/calc(100%_+_5.12vw)_calc(100%_+_2.56vw)_no-repeat_no-clip]"
            : "pointer-events-none invisible [mask:linear-gradient(black,black)_-2.56vw_0/calc(100%_+_5.12vw)_0%_no-repeat_no-clip]"}
          ${instant
            ? ""
            : `${expanded ? "transition-[mask-size]" : "transition-[mask-size,visibility]"} duration-200 ease-out motion-reduce:transition-none`}
          desktop:before:block desktop:pointer-events-auto desktop:visible desktop:relative desktop:inset-x-auto desktop:top-auto
          desktop:z-auto desktop:flex-row desktop:border-0 desktop:bg-transparent desktop:py-0 desktop:[mask:none] desktop:will-change-auto`}
        role="group"
        aria-label={label}
      >
        {filterOptions.map((name) => (
          <button
            key={name}
            className="relative flex h-[11.28vw] min-h-[44px] cursor-pointer items-center gap-[2.05vw] px-[2.05vw] text-left
              text-[3.59vw] font-bold tracking-[.26vw] whitespace-nowrap text-white/70 before:absolute
              before:inset-y-[var(--arm)] before:right-0 before:hidden before:w-px before:bg-black/30 after:hidden
              after:absolute after:inset-y-0 after:right-[calc((var(--thick)_-_1px)_/_-2)]
              after:left-[calc((var(--thick)_+_1px)_/_-2)] after:border-[length:var(--thick)] after:border-black
              after:[mask:conic-gradient(at_var(--arm)_var(--arm),transparent_75%,black_0)_0_0/calc(100%_-_var(--arm))_calc(100%_-_var(--arm))]
              after:opacity-0
              transition-colors duration-200 after:transition-opacity after:duration-200 hover:after:opacity-100
              not-aria-pressed:hover:text-white aria-pressed:text-white aria-pressed:after:opacity-100
              motion-reduce:transition-none motion-reduce:after:transition-none
              desktop:after:block desktop:block desktop:h-[var(--row)] desktop:min-h-0 desktop:px-[2.08vw] desktop:text-center
              desktop:text-[1.15vw] desktop:tracking-[.06vw] desktop:text-black/50 desktop:not-aria-pressed:hover:text-black
              desktop:aria-pressed:text-black desktop:before:block desktop:aria-pressed:bg-lime/80"
            type="button"
            onClick={() => {
              onChange(name);
              setInstant(true);
              collapse();
            }}
            aria-pressed={value === name}
            aria-controls={controls}
          >
            {/* 選択中の印 */}
            <span
              className={`h-[5.13vw] w-[1.03vw] flex-none bg-lime desktop:hidden ${value === name ? "" : "opacity-0"}`}
              aria-hidden="true"
            />
            {names[name]}
          </button>
        ))}
      </div>
    </div>
  );
}
