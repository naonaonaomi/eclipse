// ヒーローとNEWSの間で、ABOUTへ誘導する「What is ECLIPSE?」のセクション

"use client";

const title = "What is ECLIPSE?";

export default function Intro() {
  return (
    <section
      className="flex items-center justify-center pt-[2.05vw] pb-[14.36vw] leading-[normal] text-white desktop:justify-end desktop:pt-[4vw] desktop:pr-[2.5vw] desktop:pb-[1.6vw]"
      aria-label={title}
    >
      {/* ABOUTへ移動するリンク */}
      <a
        className="flex min-h-[44px] items-center font-eclipse-title text-[4.1vw] font-bold tracking-[.16em] whitespace-nowrap text-lime opacity-50
          transition-opacity duration-200 hover:opacity-100 focus-visible:outline-lime! motion-reduce:transition-none desktop:-mr-[.16em] desktop:min-h-0 desktop:text-[1.25vw]"
        href="#about"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("about")?.scrollIntoView();
        }}
      >
        {title}
      </a>
    </section>
  );
}
