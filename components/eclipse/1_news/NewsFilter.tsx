// NEWSセクションの見出しの右端に置く、カテゴリの絞り込み。スマホはボタンから開く一覧、PCは横並びのボタン

"use client";

import { useCallback, useRef, useState } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import Modal, { modalItemClasses } from "@/components/eclipse/common/Modal";
import { newsCategoryAccents, type NewsCategory } from "@/lib/constants/eclipse-news";
import useDismiss from "@/lib/hooks/useDismiss";

// 絞り込みの選択肢。ALL は絞り込まずに全カテゴリを出す
export const allCategories = "ALL";
const filterOptions = [allCategories, ...Object.keys(newsCategoryAccents) as NewsCategory[]] as const;

// 絞り込みで選べる値
export type NewsFilterValue = (typeof filterOptions)[number];

// 絞り込みで選択中のボタンの色
const pressedClasses = { lime: "aria-pressed:bg-lime", purple: "aria-pressed:bg-purple aria-pressed:text-white" } as const;

function filterPressedColor(name: NewsFilterValue) {
  return pressedClasses[name === allCategories ? "lime" : newsCategoryAccents[name]];
}

export default function NewsFilter({ value, onChange, label, controls }: {
  value: NewsFilterValue;                      // 選択中のカテゴリ
  onChange: (value: NewsFilterValue) => void;  // 選び直したときに呼ぶ
  label: string;                               // 読み上げ用の名前
  controls: string;                            // 絞り込む対象の要素の id
}) {
  const [open, setOpen] = useState(false); // スマホの一覧を開いているか
  const mobileRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);

  // 外側のクリックと Escape キーで、スマホの一覧を閉じる
  useDismiss(mobileRef, open, close);

  return (
    <>
      {/* スマホの絞り込み */}
      <div
        ref={mobileRef}
        className="desktop:hidden"
      >
        <button
          className="group/filter relative flex h-[9.23vw] w-[30.77vw] cursor-pointer items-center border-[length:var(--line-2)] border-black bg-white/93 pr-[7.18vw] pl-[2.56vw] text-[3.08vw] font-bold tracking-[.26vw]"
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="news-filter-menu"
        >
          <span className="sr-only">{label}</span>
          {value}
          <MdOutlineKeyboardArrowDown
            className="absolute top-1/2 right-[1.28vw] h-[5.13vw] w-[5.13vw] flex-none -translate-y-1/2 transition-[rotate] duration-100 ease-out motion-reduce:transition-none group-aria-expanded/filter:rotate-180"
            aria-hidden="true"
          />
        </button>

        {/* カテゴリの一覧。左右は見出しの枠を基準にするので、間の要素に relative を付けない */}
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
        className="hidden gap-[.31vw] desktop:flex"
        role="group"
        aria-label={label}
      >
        {filterOptions.map((name) => (
          <button
            key={name}
            className={`h-[2.5vw] -skew-x-[12deg] cursor-pointer border-[length:var(--line-2)] border-transparent px-[.83vw] text-[.94vw] font-bold tracking-[.05vw]
              transition duration-200 hover:border-black/30 aria-pressed:border-black ${filterPressedColor(name)}`}
            type="button"
            onClick={() => onChange(name)}
            aria-pressed={value === name}
            aria-controls={controls}
          >
            {/* 枠の傾きを打ち消して、文字はまっすぐに保つ */}
            <span className="inline-block skew-x-[12deg]">{name}</span>
          </button>
        ))}
      </div>
    </>
  );
}
