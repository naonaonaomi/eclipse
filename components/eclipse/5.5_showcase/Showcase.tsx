// 紹介カード「COMBAT DRIVE」を1枚だけ出す、仮置きのセクション

import ShowcaseCards from "@/components/eclipse/common/ShowcaseCards";
import { showcaseCard } from "@/lib/constants/eclipse-system";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function Showcase({ dict }: {
  dict: Pick<Dictionary, "system">;
}) {
  const { imagesLabel, imageLabel, ...text } = dict.system.showcase;

  return (
    <section
      className="relative pb-[12.82vw] leading-[normal] text-white desktop:pb-[5.21vw]"
      aria-label={showcaseCard.title.join(" ")}
    >
      {/* 紹介カード */}
      <ShowcaseCards
        items={[{ ...showcaseCard, ...text }]}
        labels={{ imagesLabel, imageLabel }}
      />
    </section>
  );
}
