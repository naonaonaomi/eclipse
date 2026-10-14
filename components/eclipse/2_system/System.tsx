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
      className="relative bg-black py-[6.15vw] leading-[normal] text-white desktop:pt-[1.56vw] desktop:pb-[3.13vw]"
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

      {/* カード一覧 */}
      <ul className="mt-[6.15vw] flex flex-col gap-[6.15vw] desktop:mt-[1.56vw] desktop:gap-[2.08vw]">
        {systemCards.map((item) => (
          <li key={item.slug}>
            <SystemCard item={item} text={dict.system.items[item.slug]} />
          </li>
        ))}
      </ul>
    </section>
  );
}
