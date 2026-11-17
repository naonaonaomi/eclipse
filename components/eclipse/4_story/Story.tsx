// 物語のあらすじを紹介するSTORYセクション

import SectionTitle from "@/components/eclipse/common/SectionTitle";

export default function Story() {
  return (
    <section
      className="relative bg-black py-[6.15vw] leading-[normal] text-white desktop:pt-[6.25vw] desktop:pb-[5.21vw]"
      id="story"
      aria-labelledby="story-heading"
    >
      {/* 見出し */}
      <SectionTitle
        id="story-heading"
        title="STORY"
        width={{ mobile: "50.47vw", desktop: "15.76vw" }}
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
