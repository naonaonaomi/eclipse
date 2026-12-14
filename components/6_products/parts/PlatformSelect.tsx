// PRODUCTSセクションの機種の選択タブ

"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { MdArrowDropDown } from "react-icons/md";
import CornerBrackets from "@/components/common/decorations/CornerBrackets";
import { platformLogos } from "@/lib/constants/site";
import FadingStripes from "./FadingStripes";

// 選べる機種の名前
export type PlatformName = (typeof platformLogos)[number]["name"];

// 選択欄の見出しの id
const labelId = "products-platform-label";

export default function PlatformSelect({ value, onChange, label }: {
  value: PlatformName | null;              // 選択中の機種。選ぶ前は null
  onChange: (value: PlatformName) => void; // 選び直したときに呼ぶ
  label: string;                           // 選択欄の見出し
}) {
  // 選択中の機種の色。選ぶ前は下線を出さない
  const tint = platformLogos.find((logo) => logo.name === value)?.color ?? "transparent";

  return (
    <div className="desktop:-mx-[2.4vw]">
      {/* 見出し */}
      <p
        className={`flex items-center justify-center gap-[3.08vw] text-[4.1vw] font-bold tracking-[.08em] ${value ? "hidden" : ""}
          desktop:gap-[1.25vw] desktop:text-[1.46vw]`}
        id={labelId}
      >
        {/* 左の線 */}
        <span
          className="h-px min-w-0 flex-1 bg-black"
          aria-hidden="true"
        />

        <span className="flex-none">{label}</span>
        {/* 下向きの三角 */}
        <MdArrowDropDown
          className="-my-[1.03vw] -ml-[2.87vw] h-[7.18vw] w-[7.18vw] flex-none animate-float
            motion-reduce:animate-none
            desktop:-my-[.49vw] desktop:-ml-[1.41vw] desktop:h-[2.56vw] desktop:w-[2.56vw]"
          aria-hidden="true"
        />

        {/* 右の線 */}
        <span
          className="h-px min-w-0 flex-1 bg-black"
          aria-hidden="true"
        />
      </p>

      {/* ロゴのボタン */}
      <div
        className={`border-b-[length:var(--line-2)] border-[var(--tint)]
          ${value === null
            ? "my-[8.21vw] grid grid-cols-2 gap-[6.15vw] desktop:my-[3.33vw] desktop:grid-cols-4 desktop:gap-[2.5vw]"
            : "flex gap-[1.03vw] desktop:gap-[.42vw]"}
          transition-colors duration-200 motion-reduce:transition-none`}
        style={{ "--tint": tint } as CSSProperties}
        role="group"
        aria-labelledby={labelId}
      >
        {platformLogos.map((logo) => {
          const selected = logo.name === value;
          const filled = selected || value === null; // 機種の色で塗るか

          return (
            // 影を付ける枠。選ぶ前のボタンは、押している間だけ影を消す
            <span
              key={logo.name}
              className={value === null
                ? `grid [filter:drop-shadow(.51vw_.51vw_.51vw_color-mix(in_srgb,var(--color-black)_40%,transparent))]
                  transition-[filter] duration-100 has-[:active]:[filter:none] motion-reduce:transition-none
                  desktop:[filter:drop-shadow(.28vw_.28vw_.28vw_color-mix(in_srgb,var(--color-black)_65%,transparent))] desktop:has-[:active]:[filter:none]`
                : "flex min-w-0 flex-1"}
            >
              {/* --cut は落とす角の大きさ。選ぶ前は押すと影の位置まで沈む。タブは内側の白い面で枠線を残す */}
              <button
                type="button"
                className={value === null
                  ? `group relative flex h-[25.64vw] min-h-[44px] cursor-pointer items-center justify-center bg-[var(--tint)] text-white outline-none [--cut:3.08vw]
                    [clip-path:polygon(var(--cut)_0,100%_0,100%_calc(100%_-_var(--cut)),calc(100%_-_var(--cut))_100%,0_100%,0_var(--cut))]
                    transition-[background-color,translate] duration-100 hover:bg-[color-mix(in_srgb,var(--tint)_80%,var(--color-white))] active:translate-x-[.51vw]
                    active:translate-y-[.51vw] motion-reduce:transition-none
                    desktop:h-[9.38vw] desktop:[--cut:1.25vw] desktop:active:translate-x-[.28vw] desktop:active:translate-y-[.28vw]`
                  : `group relative flex h-[12.31vw] min-h-[44px] min-w-0 flex-1 cursor-pointer items-center justify-center bg-[var(--tint)] outline-none [--cut:2.56vw]
                    [clip-path:polygon(var(--cut)_-1px,calc(100%_+_1px)_-1px,calc(100%_+_1px)_calc(100%_+_1px),-1px_calc(100%_+_1px),-1px_var(--cut))] before:absolute
                    before:inset-[1px] before:bottom-0 before:bg-white
                    before:[clip-path:polygon(var(--cut)_-1px,calc(100%_+_1px)_-1px,calc(100%_+_1px)_calc(100%_+_1px),-1px_calc(100%_+_1px),-1px_var(--cut))]
                    ${selected ? "text-white before:opacity-0" : "text-black hover:before:bg-[color-mix(in_srgb,var(--tint)_12%,var(--color-white))]"}
                    before:transition-[opacity,background-color] before:duration-200 motion-reduce:before:transition-none
                    desktop:h-[3.33vw] desktop:[--cut:.83vw]`}
                style={{ "--tint": logo.color } as CSSProperties}
                onClick={() => onChange(logo.name)}
                aria-pressed={selected}
              >
                {/* 斜線 */}
                {filled && <FadingStripes />}

                {/* 四隅のかぎ形 */}
                {value === null && (
                  <span className="absolute inset-[4.1vw] desktop:inset-[1.67vw]">
                    <CornerBrackets
                      onDark
                      fit
                      className="[--length:2.56vw]! desktop:[--length:.73vw]!"
                    />
                  </span>
                )}

                {/* ロゴ */}
                <span
                  className={`relative flex h-[6.67vw] items-center ${value === null ? "scale-[1.5] desktop:scale-[2]" : ""}
                    group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-current
                    desktop:h-[1.88vw]`}
                >
                  {/* 白と黒の両方を置き、使わない色は隠す */}
                  {(["white", "black"] as const).map((tone) => (
                    <Image
                      key={tone}
                      src={`/platform-logos/${logo.file}${tone}.svg`}
                      alt={logo.name}
                      width={logo.width}
                      height={logo.height}
                      loading="eager"
                      className={`${logo.size} w-auto ${filled === (tone === "white") ? "" : "hidden"}`}
                    />
                  ))}
                </span>
              </button>
            </span>
          );
        })}
      </div>
    </div>
  );
}
