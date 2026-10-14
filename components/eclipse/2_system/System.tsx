// ゲームシステムを紹介するSYSTEMセクション。今は見出しだけを置いている

import SectionTitle from "@/components/eclipse/common/SectionTitle";

export default function System() {
  return (
    <section
      className="relative bg-black py-[6.15vw] leading-[normal] text-white desktop:pt-[1.56vw] desktop:pb-[1.04vw]"
      id="system"
      aria-labelledby="system-heading"
    >
      {/* 見出し */}
      <SectionTitle
        id="system-heading"
        title="SYSTEM"
        width={{ mobile: "63.08vw", desktop: "19.69vw" }}
        accent="purple"
      />
    </section>
  );
}
