// 商品カードの購入ボタン。選択中の機種の色で出す

import type { CSSProperties } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import FadingStripes from "@/components/eclipse/common/decorations/FadingStripes";
import { platformStores } from "@/lib/constants/eclipse-products";
import { platformLogos } from "@/lib/constants/eclipse-site";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { PlatformName } from "./PlatformSelect";

export default function BuyButton({ name, platform, label, text }: {
  name: string;           // 商品名。読み上げに使う
  platform: PlatformName; // 選択中の機種
  label?: string;         // ボタンに出す文字。省くとストアの名前
  text: Dictionary["products"];
}) {
  const caption = label ?? text.stores[platformStores[platform]];

  // 選択中の機種の色
  const tint = platformLogos.find((logo) => logo.name === platform)?.color;

  return (
    <button
      type="button"
      className="relative flex h-[12.31vw] min-h-[44px] w-full cursor-pointer items-center justify-center bg-[var(--tint)] px-[10.26vw] text-[3.85vw] font-bold tracking-[.08em] text-white
        transition-colors duration-200 hover:bg-[color-mix(in_srgb,var(--tint)_80%,var(--color-white))] motion-reduce:transition-none desktop:h-[3.33vw] desktop:px-[2.78vw] desktop:text-[1.11vw]"
      style={{ "--tint": tint } as CSSProperties}
      aria-label={text.actionLabel.replace("{name}", name.replace("\n", " ")).replace("{store}", caption)}
    >
      {/* 斜線 */}
      <FadingStripes />

      <span className="relative">{caption}</span>
      <MdOutlineKeyboardArrowRight
        className="absolute right-[3.59vw] h-[5.13vw] w-[5.13vw] flex-none desktop:right-[.97vw] desktop:h-[1.39vw] desktop:w-[1.39vw]"
        aria-hidden="true"
      />
    </button>
  );
}
