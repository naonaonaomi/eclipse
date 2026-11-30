// 黒地のセクションの上下に引く、区切りの飾り。position を持つ要素の直下に置く
// 両端を折った1本の線。折れる角は、45度の斜めの線で落とす

// 置く端ごとの位置。端から少し内側に置く。bottom は上下を反転して、折れた先をセクションの内側へ向ける
const edgeClasses = {
  top:    "top-[7.69vw] desktop:top-[3.13vw]",
  bottom: "bottom-[6.41vw] -scale-y-100 desktop:bottom-[2.6vw]",
} as const;

// 左端の折れ。上に斜めの線、その下に縦の線を、背景で描く。右端は左右を反転して使う
const cornerClasses = `w-[var(--cut)] flex-none
  [background:linear-gradient(to_bottom_right,transparent_calc(50%_-_.5px),var(--seam)_calc(50%_-_.5px)_calc(50%_+_.5px),transparent_calc(50%_+_.5px))_left_top/var(--cut)_var(--cut)_no-repeat,linear-gradient(var(--seam)_0_0)_left_bottom/1px_calc(100%_-_var(--cut))_no-repeat]`;

export default function SectionSeam({ edge = "top" }: {
  edge?: "top" | "bottom"; // 置く端
}) {
  return (
    // --seam は線の色、--cut は角を落とす大きさ
    <div
      className={`pointer-events-none absolute inset-x-[var(--gutter)] flex h-[4.1vw] [--cut:2.05vw] [--seam:color-mix(in_srgb,var(--color-white)_40%,transparent)] desktop:h-[1.04vw] desktop:[--cut:.52vw] ${edgeClasses[edge]}`}
      aria-hidden="true"
    >
      <span className={cornerClasses} />

      {/* 横の線 */}
      <span className="h-[var(--line-2)] flex-1 bg-[color:var(--seam)]" />

      <span className={`${cornerClasses} -scale-x-100`} />
    </div>
  );
}
