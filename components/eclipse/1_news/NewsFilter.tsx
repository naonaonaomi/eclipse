// NEWSセクションの見出しの右端に置く、カテゴリの絞り込み。スマホはプルダウン、PCは横並びのボタン

import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { newsCategoryAccents, type NewsCategory } from "@/lib/constants/eclipse-news";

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
  return (
    <>
      {/* スマホの絞り込み。プルダウンで選ぶ */}
      <label className="relative block desktop:hidden">
        <span className="sr-only">{label}</span>
        <select
          className="h-[9.23vw] w-[30.77vw] cursor-pointer appearance-none rounded-none border-2 border-black bg-white/93 pr-[7.18vw] pl-[2.56vw] text-[3.59vw] font-bold tracking-[.26vw]"
          value={value}
          onChange={(event) => onChange(event.target.value as NewsFilterValue)}
          aria-controls={controls}
        >
          {filterOptions.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
        <MdOutlineKeyboardArrowDown
          className="pointer-events-none absolute top-1/2 right-[1.28vw] h-[5.13vw] w-[5.13vw] flex-none -translate-y-1/2"
          aria-hidden="true"
        />
      </label>

      {/* PCの絞り込み。文字を横に並べ、選択中のものだけ黒枠で囲んでカテゴリの色で塗る */}
      <div
        className="hidden gap-[.31vw] desktop:flex"
        role="group"
        aria-label={label}
      >
        {filterOptions.map((name) => (
          <button
            key={name}
            className={`h-[2.5vw] cursor-pointer border-2 border-transparent px-[.83vw] text-[.73vw] font-bold tracking-[.05vw]
              transition duration-200 hover:border-black/30 aria-pressed:border-black ${filterPressedColor(name)}`}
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
