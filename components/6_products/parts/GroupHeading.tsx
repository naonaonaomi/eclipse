// 本編・DLCのまとまりの見出し

import type { ReactNode } from "react";

export default function GroupHeading({ id, heading, subheading, subheadingDesktopOnly = false, children }: {
  id: string;
  heading: string;                 // 英字の見出し
  subheading: string;              // 見出しの横に出す日本語の名前
  subheadingDesktopOnly?: boolean; // 日本語の名前をPCだけに出すか
  children?: ReactNode;            // 右端に添える注意書き
}) {
  return (
    <div
      className="-mx-[2.56vw] flex flex-col gap-[2.05vw]
        desktop:mr-0 desktop:-ml-[1.25vw] desktop:flex-row desktop:pr-[.28vw] desktop:items-end desktop:justify-between"
    >
      <h3
        className="flex flex-col desktop:flex-row desktop:items-baseline desktop:gap-[.97vw]"
        id={id}
      >
        {/* 英字の見出し */}
        <span
          className="self-start bg-[linear-gradient(90deg,var(--color-lime)_66.7%,transparent)] bg-[length:calc(100%_-_2.05vw)_65%]
            bg-[position:2.05vw_100%] bg-no-repeat pr-[2.05vw] font-eclipse-title text-[7.18vw] leading-none font-bold tracking-[.04em]
            desktop:self-auto desktop:bg-[length:calc(100%_-_.56vw)_65%]
            desktop:bg-[position:.56vw_100%] desktop:pr-[.56vw] desktop:text-[1.94vw]"
        >
          {heading}
        </span>
        <span
          className={`mt-[1.03vw] ml-[2.05vw] text-[3.08vw] font-bold tracking-[.08em] ${subheadingDesktopOnly ? "hidden desktop:inline" : ""}
            desktop:mt-0 desktop:ml-0 desktop:text-[.83vw]`}
        >{subheading}</span>
      </h3>
      {children}
    </div>
  );
}
