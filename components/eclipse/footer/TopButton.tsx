// ページの先頭へ戻る、フロッピーの形のボタン

"use client";

import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import Floppy from "@/components/eclipse/common/Floppy";
import { scrollToTop } from "@/lib/utils/scroll";

export default function TopButton({ label }: {
  label: string; // 読み上げ用の名前
}) {
  return (
    <a
      className="group flex min-h-[44px] min-w-[44px] flex-none items-center justify-center"
      href="#top"
      aria-label={label}
      onClick={(event) => {
        event.preventDefault();
        scrollToTop();
      }}
    >
      {/* TOPに戻る */}
      <Floppy
        className="relative w-[12.82vw]
          transition-[translate] duration-200 ease-out group-hover:-translate-y-[1.03vw] group-focus-visible:-translate-y-[1.03vw] motion-reduce:transition-none
          desktop:w-[4.17vw] desktop:group-hover:-translate-y-[.26vw] desktop:group-focus-visible:-translate-y-[.26vw]"
        mark={
          <MdOutlineKeyboardArrowUp
            className="h-[4.1vw] w-[4.1vw] flex-none
              transition-[color,translate] duration-200 ease-out group-hover:-translate-y-[.51vw] group-hover:text-lime group-focus-visible:-translate-y-[.51vw]
              group-focus-visible:text-lime motion-reduce:transition-none
              desktop:h-[1.43vw] desktop:w-[1.43vw] desktop:group-hover:-translate-y-[.16vw] desktop:group-focus-visible:-translate-y-[.16vw]"
          />
        }
      >
        <span
          className="text-[2.82vw] leading-none font-bold tracking-[.08em] desktop:text-[.89vw]
            transition-[color] duration-200 group-hover:text-lime group-focus-visible:text-lime motion-reduce:transition-none"
        >
          TOP
        </span>
      </Floppy>
    </a>
  );
}
