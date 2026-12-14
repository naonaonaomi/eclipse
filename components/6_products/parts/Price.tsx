// 価格の数字と「税込」

import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function Price({ price, priceText, text }: {
  price: number;
  priceText: string; // 桁区切りした価格
  text: Dictionary["products"];
}) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-[2.05vw] desktop:gap-x-[.56vw]">
      <span className="text-[8.21vw] leading-none font-bold whitespace-nowrap desktop:text-[2.22vw]">
        {price === 0 ? text.free : text.price.replace("{price}", priceText)}
      </span>
      {price > 0 && (
        <span className="text-[3.08vw] whitespace-nowrap opacity-70 desktop:text-[.83vw]">{text.taxIncluded}</span>
      )}
    </p>
  );
}
