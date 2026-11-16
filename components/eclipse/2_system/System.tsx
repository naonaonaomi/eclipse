// ゲームシステムをカードで紹介するSYSTEMセクション

import SectionTitle from "@/components/eclipse/common/SectionTitle";
import { systemCards } from "@/lib/constants/eclipse-system";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import SystemCard from "./SystemCard";

export default function System({ dict }: {
  dict: Pick<Dictionary, "system">;
}) {
  return (
    <section
      className="relative bg-black py-[6.15vw] leading-[normal] text-white desktop:pt-[6.25vw] desktop:pb-[3.13vw]"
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

      {/* カード一覧。PCのカードは上下に透明な余白を含むので、負の余白で重ねて間隔を詰める */}
      <ul className="mt-[3.08vw] flex flex-col gap-[10.26vw] desktop:-mt-[2.6vw] desktop:gap-0 desktop:[&>li+li]:-mt-[5.31vw]">
        {systemCards.map((item, index) => (
          <li key={item.slug}>
            <SystemCard
              item={item}
              text={dict.system.items[item.slug]}
              order={index + 1}
              labels={dict.system}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
