// 動画であることを示す再生ボタンの印。丸の線の中に、右向きの白い三角を置く

// 丸と三角の大きさ。large は動画のサムネイルの中央に置くときの大きめの寸法
const sizes = {
  normal: {
    ring:     "h-[11.28vw] w-[11.28vw] desktop:h-[2.4vw] desktop:w-[2.4vw]",
    triangle: "ml-[.72vw] h-[4.1vw] w-[3.33vw] desktop:ml-[.14vw] desktop:h-[.83vw] desktop:w-[.68vw]",
  },
  large: {
    ring:     "h-[14.36vw] w-[14.36vw] desktop:h-[4.17vw] desktop:w-[4.17vw]",
    triangle: "ml-[.92vw] h-[5.22vw] w-[4.24vw] desktop:ml-[.24vw] desktop:h-[1.44vw] desktop:w-[1.18vw]",
  },
} as const;

// 丸の線の太さと色。glow は線を太くして、外と内へライムの光をにじませる
const ringColors = {
  plain: "border border-white",
  glow:  `border-[length:var(--line-2)] border-lime shadow-[0_0_2.05vw_color-mix(in_srgb,var(--color-lime)_60%,transparent),inset_0_0_1.54vw_color-mix(in_srgb,var(--color-lime)_30%,transparent)]
    desktop:shadow-[0_0_.63vw_color-mix(in_srgb,var(--color-lime)_60%,transparent),inset_0_0_.42vw_color-mix(in_srgb,var(--color-lime)_30%,transparent)]`,
} as const;

export default function PlayMark({ large = false, glow = false }: {
  large?: boolean; // 大きめに出すか
  glow?: boolean;  // 丸の線を光るライムにし、三角にもライムの光を付けるか
}) {
  const size = sizes[large ? "large" : "normal"];

  return (
    <span
      className={`flex flex-none items-center justify-center rounded-full ${ringColors[glow ? "glow" : "plain"]} ${size.ring}`}
      aria-hidden="true"
    >
      {/* 三角。切り抜いた要素には影が付かないので、光は外側の枠に付ける */}
      <span className={`flex ${glow ? "glow-lime" : ""}`}>
        <span className={`bg-white [clip-path:polygon(0_0,100%_50%,0_100%)] ${size.triangle}`} />
      </span>
    </span>
  );
}
