// ページの先頭へ戻るボタン

"use client";

import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { scrollToTop } from "@/lib/utils/scroll";

export default function TopButton() {
  return (
    <a
      className="flex min-h-[44px] min-w-[44px] flex-none flex-col items-center justify-center border border-white px-[2.56vw] py-[1.54vw] text-[2.56vw] leading-none font-bold tracking-[.08em]
        transition-[background-color,color] duration-200 hover:bg-lime hover:text-black motion-reduce:transition-none desktop:px-[.83vw] desktop:py-[.42vw] desktop:text-[.73vw]"
      href="#top"
      onClick={(event) => {
        event.preventDefault();
        scrollToTop();
      }}
    >
      <MdOutlineKeyboardArrowUp
        className="h-[5.13vw] w-[5.13vw] flex-none desktop:h-[1.25vw] desktop:w-[1.25vw]"
        aria-hidden="true"
      />
      TOP
    </a>
  );
}
