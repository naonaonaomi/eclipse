// 動画であることを示す再生ボタンの印。白い丸の線の中に、右向きの三角を置く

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

export default function PlayMark({ large = false }: {
  large?: boolean; // 大きめに出すか
}) {
  const size = sizes[large ? "large" : "normal"];

  return (
    <span
      className={`flex flex-none items-center justify-center rounded-full border border-white ${size.ring}`}
      aria-hidden="true"
    >
      <span className={`bg-white [clip-path:polygon(0_0,100%_50%,0_100%)] ${size.triangle}`} />
    </span>
  );
}
