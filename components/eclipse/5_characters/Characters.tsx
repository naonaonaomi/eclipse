// 登場人物を紹介するCHARACTERSセクション

import SectionTitle from "@/components/eclipse/common/SectionTitle";

// 仮の枠の数
const placeholders = [1, 2, 3, 4];

export default function Characters() {
  return (
    <section
      className="relative bg-black pt-[15.38vw] pb-[12.82vw] leading-[normal] text-white desktop:pt-[6.25vw] desktop:pb-[5.21vw]"
      id="characters"
      aria-labelledby="characters-heading"
    >
      {/* 見出し */}
      <SectionTitle
        id="characters-heading"
        title="CHARACTERS"
        width={{ mobile: "89.24vw", desktop: "36.26vw" }}
        accent="purple"
        compact
      />

      {/* 仮の人物枠 */}
      <ul className="grid grid-cols-2 gap-[4.1vw] px-[var(--gutter)] desktop:grid-cols-4 desktop:gap-[1.56vw]">
        {placeholders.map((number) => (
          <li
            key={number}
            className="flex aspect-[3/4] items-center justify-center border border-purple bg-white/10 text-[3.59vw] font-bold tracking-[.08em] desktop:text-[1.04vw]"
          >
            CHARACTER 0{number}
          </li>
        ))}
      </ul>
    </section>
  );
}
