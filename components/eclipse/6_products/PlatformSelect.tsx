// PRODUCTSセクションの機種の選択。ロゴのタブを横幅いっぱいに並べる

"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { platformLogos } from "@/lib/constants/eclipse-site";

// 選べる機種の名前
export type PlatformName = (typeof platformLogos)[number]["name"];

// 選択欄の見出しの id
const labelId = "products-platform-label";

// 左上の角を斜めに落としたタブの形と、内側に重ねて枠線だけを残す白い面。--cut は落とす角の大きさ
const tabClasses = `group relative flex h-[12.31vw] min-h-[44px] min-w-0 flex-1 cursor-pointer items-center justify-center bg-[var(--tint)] outline-none [--cut:2.56vw] [clip-path:polygon(var(--cut)_-1px,calc(100%_+_1px)_-1px,calc(100%_+_1px)_calc(100%_+_1px),-1px_calc(100%_+_1px),-1px_var(--cut))]
  before:absolute before:inset-[1px] before:bottom-0 before:bg-white before:[clip-path:polygon(var(--cut)_-1px,calc(100%_+_1px)_-1px,calc(100%_+_1px)_calc(100%_+_1px),-1px_calc(100%_+_1px),-1px_var(--cut))] before:transition-[opacity,background-color] before:duration-200 motion-reduce:before:transition-none desktop:h-[3.33vw] desktop:[--cut:.83vw]`;

// 選択中と未選択の見た目
const tabStates = {
  selected: "text-white before:opacity-0",
  idle:     "text-black hover:before:bg-[color-mix(in_srgb,var(--tint)_12%,var(--color-white))]",
} as const;

export default function PlatformSelect({ value, onChange, label }: {
  value: PlatformName;                     // 選択中の機種
  onChange: (value: PlatformName) => void; // 選び直したときに呼ぶ
  label: string;                           // 選択欄の見出し
}) {
  // 選択中の機種の色
  const tint = platformLogos.find((logo) => logo.name === value)?.color;

  return (
    <div className="desktop:-mx-[2.4vw]">
      {/* 見出し */}
      <p
        className="text-[3.59vw] font-bold tracking-[.08em] desktop:text-[1.04vw]"
        id={labelId}
      >
        {label}
      </p>

      {/* ロゴのタブ */}
      <div
        className="mt-[2.05vw] flex gap-[1.03vw] border-b-[length:var(--line-2)] border-[var(--tint)] transition-colors duration-200 motion-reduce:transition-none desktop:mt-[.83vw] desktop:gap-[.42vw]"
        style={{ "--tint": tint } as CSSProperties}
        role="group"
        aria-labelledby={labelId}
      >
        {platformLogos.map((logo) => {
          const selected = logo.name === value;

          return (
            <button
              key={logo.name}
              type="button"
              className={`${tabClasses} ${tabStates[selected ? "selected" : "idle"]}`}
              style={{ "--tint": logo.color } as CSSProperties}
              onClick={() => onChange(logo.name)}
              aria-pressed={selected}
            >
              {/* ロゴ */}
              <span className="relative flex h-[6.67vw] items-center group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-current desktop:h-[1.88vw]">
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
    </div>
  );
}
