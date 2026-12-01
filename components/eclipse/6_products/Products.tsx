// 製品を紹介するPRODUCTSセクション

import PanelDivider from "@/components/eclipse/common/decorations/PanelDivider";
import SectionTitle from "@/components/eclipse/common/SectionTitle";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import ProductCards from "./ProductCards";

export default function Products({ dict }: {
  dict: Pick<Dictionary, "products">;
}) {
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

      {/* プラットフォームの選択と商品の一覧 */}
      <ProductCards dict={dict} />
    </section>
  );
}
