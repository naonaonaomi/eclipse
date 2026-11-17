// ゲームシステムをカードで紹介するSYSTEMセクション

import SectionTitle from "@/components/eclipse/common/SectionTitle";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import SystemCards from "./SystemCards";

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

      {/* カード一覧 */}
      <SystemCards dict={dict} />
    </section>
  );
}
