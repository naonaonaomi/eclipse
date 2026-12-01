// PRODUCTSセクションの中身。プラットフォームを選び、その機種向けの商品を一覧で見せる

"use client";

import Image from "next/image";
import { useState } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { products } from "@/lib/constants/eclipse-products";
import { platformLogos } from "@/lib/constants/eclipse-site";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function ProductCards({ dict }: {
  dict: Pick<Dictionary, "products">;
}) {
  const text = dict.products;
  const [platform, setPlatform] = useState<string>(platformLogos[0].name); // 選択中のプラットフォームの名前

  return (
    <div className="px-[var(--gutter-wide)]">
      {/* プラットフォームの選択 */}
      <p className="text-[3.59vw] font-bold tracking-[.08em] desktop:text-[1.04vw]">{text.platformLabel}</p>
      <div
        className="mt-[3.08vw] grid grid-cols-3 gap-[2.05vw] desktop:mt-[.83vw] desktop:flex desktop:gap-[.83vw]"
        role="group"
        aria-label={text.platformLabel}
      >
        {platformLogos.map((logo) => {
          const selected = logo.name === platform;

          return (
            <button
              key={logo.name}
              type="button"
              className={`flex h-[12.31vw] min-h-[44px] cursor-pointer items-center justify-center border ${selected ? "border-black bg-black" : "border-black/30 hover:border-black"}
                transition-colors duration-200 motion-reduce:transition-none desktop:h-[3.13vw] desktop:w-[10.42vw]`}
              onClick={() => setPlatform(logo.name)}
              aria-pressed={selected}
            >
              {/* ロゴ */}
              <span className="flex h-[5.13vw] items-center desktop:h-[1.88vw]">
                <Image
                  src={`/eclipse/platform-logos/${logo.file}${selected ? "white" : "black"}.svg`}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  className={`${logo.size} w-auto`}
                />
              </span>
            </button>
          );
        })}
      </div>

      {/* 選択中のプラットフォーム */}
      <p
        className="mt-[3.08vw] text-[3.08vw] font-bold tracking-[.08em] text-purple desktop:mt-[.83vw] desktop:text-[.83vw]"
        aria-live="polite"
      >
        {platform}
      </p>

      {/* 商品の一覧 */}
      <ul
        className="mt-[6.15vw] grid gap-[6.15vw] desktop:mt-[2.08vw] desktop:grid-cols-4 desktop:gap-[1.56vw]"
        aria-label={text.listLabel}
      >
        {products.map((product) => {
          const name = text.items[product.slug];
          const action = product.price === 0 ? text.get : text.buy;

          return (
            <li
              key={product.slug}
              className="flex flex-col border border-black/20"
            >
              {/* 仮の画像 */}
              <div
                className="flex aspect-video items-center justify-center bg-black/10 text-[3.08vw] font-bold tracking-[.08em] text-black/40 desktop:text-[.83vw]"
                aria-hidden="true"
              >
                NO IMAGE
              </div>

              <div className="flex flex-1 flex-col p-[4.1vw] desktop:p-[1.25vw]">
                {/* 種類 */}
                <p className="text-[2.82vw] font-bold tracking-[.12em] text-purple desktop:text-[.73vw]">{product.kind}</p>

                {/* 商品名 */}
                <h3 className="mt-[1.03vw] text-[4.62vw] leading-[1.4] font-bold desktop:mt-[.31vw] desktop:text-[1.25vw]">{name}</h3>

                {/* 価格 */}
                <p className="mt-[3.08vw] mb-[4.1vw] flex items-baseline gap-[1.54vw] desktop:mt-[.83vw] desktop:mb-[1.25vw] desktop:gap-[.42vw]">
                  <span className="text-[6.15vw] leading-none font-bold desktop:text-[1.67vw]">
                    {product.price === 0 ? text.free : text.price.replace("{price}", product.price.toLocaleString("en-US"))}
                  </span>
                  {product.price > 0 && (
                    <span className="text-[2.82vw] opacity-70 desktop:text-[.73vw]">{text.taxIncluded}</span>
                  )}
                </p>

                {/* 購入ボタン */}
                <button
                  type="button"
                  className="relative mt-auto flex h-[12.31vw] min-h-[44px] cursor-pointer items-center justify-center bg-lime text-[3.59vw] font-bold tracking-[.12em] text-black
                    transition-colors duration-200 hover:bg-lime-hover motion-reduce:transition-none desktop:h-[3.13vw] desktop:text-[.94vw]"
                  aria-label={text.buyLabel
                    .replace("{platform}", platform)
                    .replace("{name}", name)
                    .replace("{action}", action)}
                >
                  {action}
                  <MdOutlineKeyboardArrowRight
                    className="absolute right-[3.08vw] h-[5.13vw] w-[5.13vw] flex-none desktop:right-[.83vw] desktop:h-[1.46vw] desktop:w-[1.46vw]"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
