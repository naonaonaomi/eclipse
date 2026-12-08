// 動画を示す再生ボタンの印

export default function PlayMark({ large = false, glow = false }: {
  large?: boolean; // 大きめに出すか
  glow?: boolean;  // ライムに光らせるか
}) {
  return (
    <span
      className={`flex flex-none items-center justify-center rounded-full
        ${large ? "h-[14.36vw] w-[14.36vw] desktop:h-[4.17vw] desktop:w-[4.17vw]" : "h-[11.28vw] w-[11.28vw] desktop:h-[2.4vw] desktop:w-[2.4vw]"}
        ${glow
          ? "border-[length:var(--line-2)] border-lime shadow-[0_0_2.05vw_color-mix(in_srgb,var(--color-lime)_60%,transparent),inset_0_0_1.54vw_color-mix(in_srgb,var(--color-lime)_30%,transparent)] desktop:shadow-[0_0_.63vw_color-mix(in_srgb,var(--color-lime)_60%,transparent),inset_0_0_.42vw_color-mix(in_srgb,var(--color-lime)_30%,transparent)]"
          : "border border-white"}`}
      aria-hidden="true"
    >
      {/* 三角 */}
      <span className={`flex ${glow ? "glow-lime" : ""}`}>
        <span
          className={`bg-white [clip-path:polygon(0_0,100%_50%,0_100%)]
            ${large
              ? "ml-[.92vw] h-[5.22vw] w-[4.24vw] desktop:ml-[.24vw] desktop:h-[1.44vw] desktop:w-[1.18vw]"
              : "ml-[.72vw] h-[4.1vw] w-[3.33vw] desktop:ml-[.14vw] desktop:h-[.83vw] desktop:w-[.68vw]"}`}
        />
      </span>
    </span>
  );
}
