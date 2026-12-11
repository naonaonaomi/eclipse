// 価格の数字と「税込」

import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function Price({ price, text }: {
  price: number;
  text: Dictionary["products"];
}) {
  return (
    <p className="flex items-baseline gap-[2.05vw] desktop:gap-[.56vw]">
      <span className="text-[8.21vw] leading-none font-bold desktop:text-[2.22vw]">
        {price === 0 ? text.free : text.price.replace("{price}", price.toLocaleString("en-US"))}
      </span>
      {price > 0 && (
        <span className="text-[3.08vw] opacity-70 desktop:text-[.83vw]">{text.taxIncluded}</span>
      )}
    </p>
  );
}
