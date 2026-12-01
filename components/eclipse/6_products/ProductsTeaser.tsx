// TOPページのPRODUCTSセクション。製品ページへのリンクだけを置く

import Link from "next/link";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import CornerBrackets from "@/components/eclipse/common/decorations/CornerBrackets";
import GridBackdrop from "@/components/eclipse/common/decorations/GridBackdrop";
import PanelDivider from "@/components/eclipse/common/decorations/PanelDivider";
import { productsPath } from "@/lib/constants/eclipse-site";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function ProductsTeaser({ locale, dict }: {
  locale: Locale;
  dict: Pick<Dictionary, "products">;
}) {
  return (
    // 上の余白は、区切りの高さと同じ。下の余白は、区切りの高さに黒い余白を足したもの
    <section
      className="relative mt-[5.38vw] mb-[25.89vw] bg-white py-[20.51vw] leading-[normal] text-black desktop:mt-[3.44vw] desktop:mb-[11.77vw] desktop:py-[8.33vw]"
      id="products"
      aria-label="PRODUCTS"
    >
      {/* 背景の方眼 */}
      <GridBackdrop fade="center" />

      {/* 背景の大きな文字 */}
      <div
        className="pointer-events-none absolute inset-0 hidden items-center justify-center overflow-hidden desktop:flex"
        aria-hidden="true"
      >
        <p className="font-eclipse-title text-[16.67vw] leading-none font-bold tracking-[.48vw] text-black/[.05] [mask-image:repeating-linear-gradient(black_0_.16vw,transparent_.16vw_.26vw)]">PRODUCTS</p>
      </div>

      {/* 四隅のかぎ形 */}
      <CornerBrackets />

      {/* ライムの横線 */}
      <span
        className="absolute top-[10.26vw] left-[calc(var(--gutter)+3.08vw)] h-[1.03vw] w-[15.38vw] bg-lime desktop:top-[4.17vw] desktop:left-[4.17vw] desktop:h-[.21vw] desktop:w-[6.25vw]"
        aria-hidden="true"
      />
      <span
        className="absolute right-[calc(var(--gutter)+3.08vw)] bottom-[10.77vw] h-[1.03vw] w-[15.38vw] bg-lime desktop:right-[4.17vw] desktop:bottom-[4.69vw] desktop:h-[.21vw] desktop:w-[6.25vw]"
        aria-hidden="true"
      />

      {/* 上の区切りの背景 */}
      <div
        className="absolute inset-x-0 bottom-full h-[5.38vw] bg-black desktop:h-[3.44vw]"
        aria-hidden="true"
      />

      {/* 上の区切り */}
      <PanelDivider
        inverted
        grid
      />

      {/* 製品ページへのリンク */}
      <div className="relative px-[10.26vw] desktop:px-[var(--gutter-wide)]">
        <Link
          className="relative flex h-[15.38vw] min-h-[44px] items-center justify-center bg-lime px-[10.26vw] text-[4.1vw] font-bold tracking-[.12em] text-black
            transition-colors duration-200 hover:bg-lime-hover motion-reduce:transition-none desktop:mx-auto desktop:h-[4.17vw] desktop:w-[31.25vw] desktop:px-[3.33vw] desktop:text-[1.25vw]"
          href={localePath(locale, productsPath)}
        >
          {dict.products.teaserLink}
          <MdOutlineKeyboardArrowRight
            className="absolute right-[4.1vw] h-[6.15vw] w-[6.15vw] flex-none desktop:right-[1.25vw] desktop:h-[1.88vw] desktop:w-[1.88vw]"
            aria-hidden="true"
          />
        </Link>
      </div>

      {/* 下の区切りの背景と、その下の黒い余白 */}
      <div
        className="absolute inset-x-0 top-full h-[25.89vw] bg-black desktop:h-[11.77vw]"
        aria-hidden="true"
      />

      {/* 下の区切り */}
      <PanelDivider
        flip
        inverted
        grid
      />
    </section>
  );
}
