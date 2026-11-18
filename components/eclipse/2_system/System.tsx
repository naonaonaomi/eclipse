// ゲームシステムをカードで紹介するSYSTEMセクション

import SectionTitle from "@/components/eclipse/common/SectionTitle";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import SystemCards from "./SystemCards";

export default function System({ dict }: {
  dict: Pick<Dictionary, "system">;
}) {
  return (
    // 地は黒に、白の細い線で格子を薄く重ねる
    <section
      className="relative bg-black bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[10.26vw_10.26vw] pt-[15.38vw] pb-[12.82vw] leading-[normal] text-white [--grid:color-mix(in_srgb,var(--color-white)_8%,transparent)]
        desktop:bg-size-[2.6vw_2.6vw] desktop:pt-[6.25vw] desktop:pb-[3.13vw]"
      id="system"
      aria-labelledby="system-heading"
    >
      {/* 見出し */}
      <SectionTitle
        id="system-heading"
        title="SYSTEM"
        width={{ mobile: "74.05vw", desktop: "23.11vw" }}
        accent="purple"
      />

      {/* カード一覧 */}
      <SystemCards dict={dict} />
    </section>
  );
}
