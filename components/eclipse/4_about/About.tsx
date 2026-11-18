// 作品の概要を紹介するABOUTセクション

import SectionTitle from "@/components/eclipse/common/SectionTitle";

export default function About() {
  return (
    <section
      className="relative pt-[15.38vw] pb-[12.82vw] leading-[normal] text-white desktop:pt-[6.25vw] desktop:pb-[5.21vw]"
      id="about"
      aria-labelledby="about-heading"
    >
      {/* 見出し */}
      <SectionTitle
        id="about-heading"
        title="ABOUT"
        width={{ mobile: "58.43vw", desktop: "18.25vw" }}      />

      {/* 仮の本文枠 */}
      <div className="px-[var(--gutter)]">
        <div className="flex h-[102.56vw] items-center justify-center border border-purple bg-white/10 text-[3.59vw] font-bold tracking-[.08em] desktop:h-[31.25vw] desktop:text-[1.04vw]">
          ABOUT
        </div>
      </div>
    </section>
  );
}
