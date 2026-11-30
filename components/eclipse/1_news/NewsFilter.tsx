// NEWSのカテゴリの絞り込み。スマホはプルダウン、PCは横1行のボタン

"use client";

import { useCallback, useRef, useState } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { newsCategories } from "@/lib/constants/eclipse-news";
import useDismiss from "@/lib/hooks/useDismiss";

// 絞り込みの選択肢。ALL は全カテゴリを出す
export const allCategories = "ALL";
const filterOptions = [allCategories, ...newsCategories] as const;

// 絞り込みで選べる値
export type NewsFilterValue = (typeof filterOptions)[number];

// スマホの一覧の id
const listId = "news-filter-list";

// スマホのボタンの地。右上の角を切ったライムの板
const cutPlate = "[background:linear-gradient(-135deg,transparent_2.18vw,color-mix(in_srgb,var(--color-lime)_80%,var(--color-white))_0)]";

// スマホの一覧の開閉
const revealClasses = {
  open:   "visible [clip-path:inset(0_-2.56vw_-2.56vw)]",
  closed: "invisible [clip-path:inset(0_-2.56vw_100%)]",
} as const;

// スマホの一覧の開閉の動き
const revealMotion = "transition-[clip-path,visibility] duration-200 ease-out motion-reduce:transition-none";

// PCの行の左端の区切り線
const rowStartRule = `before:hidden before:absolute before:inset-y-[var(--arm)] before:-left-px before:w-px before:bg-black/30 desktop:before:block`;

// PCのボタンの四隅のかぎ形
const cornerBrackets = `after:hidden after:absolute after:inset-y-0 after:right-[calc((var(--thick)_-_1px)_/_-2)] after:left-[calc((var(--thick)_+_1px)_/_-2)] after:border-[length:var(--thick)] after:border-black
  after:[mask:conic-gradient(at_var(--arm)_var(--arm),transparent_75%,black_0)_0_0/calc(100%_-_var(--arm))_calc(100%_-_var(--arm))] desktop:after:block`;

export default function NewsFilter({ value, onChange, label, names, controls }: {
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
    // --row はPCの1行の高さ、--arm はかぎ形の腕の長さ、--thick はかぎ形の線の太さ
    <div
      ref={rootRef}
      className="relative mx-[2.56vw] desktop:mx-[0] desktop:[--arm:.36vw] desktop:[--row:2.08vw] desktop:[--thick:var(--line-2)]"
    >
      {/* スマホのプルダウンのボタン */}
      <button
        className={`flex h-[11.28vw] min-h-[44px] w-full cursor-pointer items-center ${cutPlate} px-[4.1vw] text-[3.59vw] font-bold tracking-[.26vw] desktop:hidden`}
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
          className={`ml-auto h-[6.15vw] w-[6.15vw] flex-none ${instant ? "" : "transition-[rotate] duration-200 motion-reduce:transition-none"} ${expanded ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {/* カテゴリのボタン */}
      <div
        id={listId}
        className={`absolute inset-x-0 top-full z-10 flex flex-col border-x border-b border-lime/50 bg-black py-[1.03vw] ${expanded ? revealClasses.open : revealClasses.closed} ${rowStartRule}
          ${instant ? "" : revealMotion}
          desktop:visible desktop:relative desktop:inset-x-auto desktop:top-auto desktop:z-auto desktop:flex-row desktop:border-0 desktop:bg-transparent desktop:py-0 desktop:[clip-path:none]`}
        role="group"
        aria-label={label}
      >
        {filterOptions.map((name) => (
          <button
            key={name}
            className={`relative flex h-[11.28vw] min-h-[44px] cursor-pointer items-center gap-[2.05vw] px-[2.05vw] text-left text-[3.59vw] font-bold tracking-[.26vw] whitespace-nowrap text-white/70 before:absolute before:inset-y-[var(--arm)] before:right-0 before:hidden before:w-px before:bg-black/30 ${cornerBrackets} after:opacity-0
              transition-colors duration-200 after:transition-opacity after:duration-200 hover:after:opacity-100 not-aria-pressed:hover:text-white aria-pressed:text-white aria-pressed:after:opacity-100 motion-reduce:transition-none motion-reduce:after:transition-none
              desktop:block desktop:h-[var(--row)] desktop:min-h-0 desktop:px-[1.67vw] desktop:text-center desktop:text-[.94vw] desktop:tracking-[.05vw] desktop:text-black/50 desktop:not-aria-pressed:hover:text-black desktop:aria-pressed:text-black desktop:before:block desktop:aria-pressed:bg-lime/80`}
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
            />            {names[name]}
          </button>
        ))}
      </div>
    </div>
  );
}
