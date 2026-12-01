// 製品ページの本体。機種の選択と商品のカードをまとめたPRODUCTSセクション

import PanelDivider from "@/components/eclipse/common/decorations/PanelDivider";
import SectionTitle from "@/components/eclipse/common/SectionTitle";
import type { Product } from "@/lib/constants/eclipse-products";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import ProductCards from "./ProductCards";

export default function Products({ locale, dict, products }: {
  locale: Locale;
  dict: Pick<Dictionary, "products">;
  products: readonly Product[]; // 配信日を付けた商品の一覧
}) {
  return (
    // 上の余白は、上の区切りの高さと同じ。区切りを前のセクションに重ねず、このセクションの上部として置く
    <section
      className="relative mt-[5.38vw] bg-white pt-[10.26vw] pb-[12.82vw] leading-[normal] text-black desktop:mt-[3.44vw] desktop:pt-[4.17vw] desktop:pb-[5.21vw]"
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

      {/* 機種の選択と商品のカード */}
      <div className="mt-[6.15vw] desktop:mt-[2.08vw]">
        <ProductCards
          locale={locale}
          dict={dict}
          products={products}
        />
      </div>
    </section>
  );
}
