// ゲームシステムをカードで紹介するSYSTEMセクション

import SectionTitle from "@/components/eclipse/common/SectionTitle";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import SystemCards from "./SystemCards";

export default function System({ dict }: {
  dict: Pick<Dictionary, "system">;
}) {
  return (
    <section
      className="relative pt-[15.38vw] pb-[12.82vw] leading-[normal] text-white desktop:pt-[6.25vw] desktop:pb-[3.13vw]"
      id="system"
      aria-labelledby="system-heading"
    >
      {/* 見出し */}
      <SectionTitle
        id="system-heading"
        title="SYSTEM"
        width={{ mobile: "74.05vw", desktop: "23.11vw" }}
        onDark
      />

      {/* カード一覧 */}
      <SystemCards dict={dict} />
    </section>
  );
}
