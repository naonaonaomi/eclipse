// ABOUTへ誘導する「What is ECLIPSE?」のセクション

"use client";

import { MdArrowDropDown } from "react-icons/md";
import RiseIn from "@/components/common/section/RiseIn";

const title = "What is ECLIPSE?";

export default function Intro() {
  return (
    <section
      className="flex items-center justify-center pt-[2.05vw] pb-[14.36vw] leading-[normal] text-white
        desktop:justify-end desktop:pt-[4vw] desktop:pe-[2.5vw] desktop:pb-[1.6vw]"
      aria-label={title}
    >
      {/* スマホだけ、HEROの公式SNSと同時に浮かび上がらせる */}
      <RiseIn
        mobileOnly
        watchId="hero-sns"
      >
        {/* ABOUTへのリンク */}
        <a
          className="flex min-h-[44px] items-center font-eclipse-title text-[4.1vw] font-bold
            tracking-[.16em] whitespace-nowrap text-lime opacity-60
            transition-opacity duration-200 hover:opacity-100 focus-visible:outline-lime! motion-reduce:transition-none
            desktop:min-h-0 desktop:text-[1.25vw]"
          href="#about"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById("about")?.scrollIntoView();
          }}
        >
          {title}
          {/* 下向きの三角 */}
          <MdArrowDropDown
            className="relative -top-[.77vw] -my-[1.03vw] -me-[2.05vw] -ms-[.51vw] h-[7.18vw] w-[7.18vw] flex-none animate-float
              motion-reduce:animate-none
              desktop:-top-[.16vw] desktop:-my-[.42vw] desktop:-me-[.63vw] desktop:-ms-[.16vw] desktop:h-[2.19vw] desktop:w-[2.19vw]"
            aria-hidden="true"
          />
        </a>
      </RiseIn>
    </section>
  );
}
