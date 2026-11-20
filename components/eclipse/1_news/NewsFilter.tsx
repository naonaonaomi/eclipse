// NEWSセクションのカテゴリの絞り込み

"use client";

import { useCallback, useRef, useState } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import Modal, { modalItemClasses } from "@/components/eclipse/common/Modal";
import { newsCategoryAccents, type NewsCategory } from "@/lib/constants/eclipse-news";
import useDismiss from "@/lib/hooks/useDismiss";

// 絞り込みの選択肢。ALL は全カテゴリを出す
export const allCategories = "ALL";
const filterOptions = [allCategories, ...Object.keys(newsCategoryAccents) as NewsCategory[]] as const;

// 絞り込みで選べる値
export type NewsFilterValue = (typeof filterOptions)[number];

// 左上と右下の角を落とした枠の形
const frameShape = "[clip-path:polygon(var(--bevel)_0,100%_0,100%_calc(100%_-_var(--bevel)),calc(100%_-_var(--bevel))_100%,0_100%,0_var(--bevel))]";

// 枠の内側を塗る面の角の大きさ
const fillBevel = "before:[--inner:calc(var(--bevel)_-_var(--line)_*_.59)]";

// 選択中のボタンの色
const pressedClasses = {
  lime:   "aria-pressed:bg-lime/80 aria-pressed:text-black",
  purple: "aria-pressed:bg-purple/80 aria-pressed:text-white",
} as const;

function filterPressedColor(name: NewsFilterValue) {
  return pressedClasses[name === allCategories ? "lime" : newsCategoryAccents[name]];
}

// 四隅のL字のかぎ形
const cornerBrackets = `after:absolute after:inset-y-0 after:right-[calc((var(--thick)_-_1px)_/_-2)] after:left-[calc((var(--thick)_+_1px)_/_-2)] after:border-[length:var(--thick)] after:border-black after:[--thick:var(--line-2)]
  after:[mask:conic-gradient(at_var(--arm)_var(--arm),transparent_75%,black_0)_0_0/calc(100%_-_var(--arm))_calc(100%_-_var(--arm))]`;

export default function NewsFilter({ value, onChange, label, controls }: {
  value: NewsFilterValue;                      // 選択中のカテゴリ
  onChange: (value: NewsFilterValue) => void;  // 選び直したときに呼ぶ
  label: string;                               // 読み上げ用の名前
  controls: string;                            // 絞り込む対象の要素の id
}) {
  const [open, setOpen] = useState(false); // スマホの一覧を開いているか
  const mobileRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);

  // 外側のクリックと Escape キーで一覧を閉じる
  useDismiss(mobileRef, open, close);

  return (
    <>
      {/* スマホの絞り込み */}
      <div
        ref={mobileRef}
        className="desktop:hidden"
      >
        <button
          className="group/filter relative block cursor-pointer after:absolute after:inset-x-0 after:top-1/2 after:h-[44px] after:-translate-y-1/2"
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="news-filter-menu"
        >
          {/* 角を落とした枠 */}
          <span
            className={`relative isolate flex h-[7.18vw] w-[29.74vw] items-center bg-black pr-[8.21vw] pl-[2.56vw] text-[2.82vw] font-bold tracking-[.26vw] [--bevel:1.54vw] [--line:1px] ${frameShape}
              before:absolute before:inset-y-[var(--line)] before:right-[6.15vw] before:left-[var(--line)] before:-z-[1] before:bg-white ${fillBevel} before:[clip-path:polygon(var(--inner)_0,100%_0,100%_100%,0_100%,0_var(--inner))]`}
          >
            <span className="sr-only">{label}</span>
            {value}
            <MdOutlineKeyboardArrowDown
              className="absolute top-1/2 right-[1.03vw] h-[4.1vw] w-[4.1vw] flex-none -translate-y-1/2 text-white
                transition-[rotate,color] duration-100 ease-out motion-reduce:transition-none group-aria-expanded/filter:rotate-180 group-aria-expanded/filter:text-lime"
              aria-hidden="true"
            />
          </span>
        </button>

        {/* カテゴリの一覧 */}
        <Modal
          id="news-filter-menu"
          label={label}
          open={open}
          as="div"
          className="absolute right-[var(--gutter)] left-[var(--gutter)] z-[10] mt-[2.05vw]"
        >
          {filterOptions.map((name) => (
            <button
              key={name}
              className={`cursor-pointer text-[13px] font-bold tracking-[.14em] ${modalItemClasses}`}
              type="button"
              onClick={() => {
                onChange(name);
                close();
              }}
              aria-pressed={value === name}
              aria-controls={controls}
            >
              {name}
            </button>
          ))}
        </Modal>
      </div>

      {/* PCの絞り込み */}
      <div
        className="relative hidden [--arm:.36vw] before:absolute before:inset-y-[var(--arm)] before:-left-px before:w-px before:bg-black/30 desktop:mr-[.42vw] desktop:flex"
        role="group"
        aria-label={label}
      >
        {/* カテゴリのボタン */}
        {filterOptions.map((name) => (
          <button
            key={name}
            className={`relative h-[2.08vw] cursor-pointer px-[1.67vw] text-[.94vw] font-bold tracking-[.05vw] text-black/50 before:absolute before:inset-y-[var(--arm)] before:right-0 before:w-px before:bg-black/30 ${cornerBrackets} after:opacity-0
              transition-colors duration-200 after:transition-opacity after:duration-200 hover:after:opacity-100 not-aria-pressed:hover:text-black motion-reduce:transition-none motion-reduce:after:transition-none aria-pressed:after:opacity-100 ${filterPressedColor(name)}`}
            type="button"
            onClick={() => onChange(name)}
            aria-pressed={value === name}
            aria-controls={controls}
          >
            {name}
          </button>
        ))}
      </div>
    </>
  );
}
