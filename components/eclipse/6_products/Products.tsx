// 製品を紹介するPRODUCTSセクション

import PanelDivider from "@/components/eclipse/common/decorations/PanelDivider";
import SectionTitle from "@/components/eclipse/common/SectionTitle";

// 仮の枠の数
const placeholders = [1, 2, 3];

export default function Products() {
  return (
    // 上の余白は、上の区切りの高さと同じ。区切りを前のセクションに重ねず、このセクションの上部として置く
    <section
      className="relative mt-[5.38vw] bg-white pt-[15.38vw] pb-[12.82vw] leading-[normal] text-black desktop:mt-[3.44vw] desktop:pt-[6.25vw] desktop:pb-[5.21vw]"
      id="products"
      aria-labelledby="products-heading"
    >
      {/* 上の区切り */}
      <PanelDivider inverted />

      {/* 見出し */}
      <SectionTitle
        id="products-heading"
        title="PRODUCTS"
        width={{ mobile: "89.24vw", desktop: "29.1vw" }}
      />

      {/* 仮の製品枠 */}
      <ul className="grid gap-[4.1vw] px-[var(--gutter-wide)] desktop:grid-cols-3 desktop:gap-[1.56vw]">
        {placeholders.map((number) => (
          <li
            key={number}
            className="flex aspect-[4/3] items-center justify-center bg-black/10 text-[3.59vw] font-bold tracking-[.08em] desktop:text-[1.04vw]"
          >
            PRODUCT 0{number}
          </li>
        ))}
      </ul>
    </section>
  );
}
