// ヒーローとNEWSの間で、ABOUTへ誘導する「What is ECLIPSE?」のセクション

"use client";

import { MdArrowDropDown } from "react-icons/md";
import RiseIn from "@/components/eclipse/common/RiseIn";

const title = "What is ECLIPSE?";

// 三角アニメーション
const floatKeyframes = `
  @keyframes intro-float {
    0%, 100% { translate: 0 0; }
    50% { translate: 0 .3em; }
  }
`;

export default function Intro() {
  return (
    <section
      className="flex items-center justify-center pt-[2.05vw] pb-[14.36vw] leading-[normal] text-white desktop:justify-end desktop:pt-[4vw] desktop:pr-[2.5vw] desktop:pb-[1.6vw]"
      aria-label={title}
    >
      <style>{floatKeyframes}</style>

      {/* スマホでだけ、HEROの公式SNSと同時に下から浮かび上がらせる */}
      <RiseIn
        mobileOnly
        watchId="hero-sns"
      >
        {/* ABOUTへ移動するリンク */}
        <a
          className="flex min-h-[44px] items-center font-eclipse-title text-[4.1vw] font-bold tracking-[.16em] whitespace-nowrap text-lime opacity-50
            transition-opacity duration-200 hover:opacity-100 focus-visible:outline-lime! motion-reduce:transition-none desktop:min-h-0 desktop:text-[1.25vw]"
          href="#about"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById("about")?.scrollIntoView();
          }}
        >
          {title}
          {/* 下向きの三角 */}
          <MdArrowDropDown
            className="relative -top-[.77vw] -my-[1.03vw] -mr-[2.05vw] -ml-[.51vw] h-[7.18vw] w-[7.18vw] flex-none animate-[intro-float_1.6s_ease-in-out_infinite] motion-reduce:animate-none desktop:-top-[.16vw] desktop:-my-[.42vw] desktop:-mr-[.63vw] desktop:-ml-[.16vw] desktop:h-[2.19vw] desktop:w-[2.19vw]"
            aria-hidden="true"
          />
        </a>
      </RiseIn>
    </section>
  );
}
