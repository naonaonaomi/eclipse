// 物語のあらすじを紹介するSTORYセクション

import SectionTitle from "@/components/eclipse/common/SectionTitle";

export default function Story() {
  return (
    <section
      className="relative bg-black pt-[15.38vw] pb-[12.82vw] leading-[normal] text-white desktop:pt-[6.25vw] desktop:pb-[5.21vw]"
      id="story"
      aria-labelledby="story-heading"
    >
      {/* 見出し */}
      <SectionTitle
        id="story-heading"
        title="STORY"
        width={{ mobile: "57.79vw", desktop: "18.05vw" }}
        accent="purple"
      />

      {/* 仮の本文枠 */}
      <div className="px-[var(--gutter)]">
        <div className="flex h-[102.56vw] items-center justify-center border border-purple bg-white/10 text-[3.59vw] font-bold tracking-[.08em] desktop:h-[31.25vw] desktop:text-[1.04vw]">
          STORY
        </div>
      </div>
    </section>
  );
}
