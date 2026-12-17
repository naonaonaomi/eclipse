// 商品カードの下地。右下へずらした影と、角を落とした白い面

export default function CardBackdrop({ tinted = true }: {
  tinted?: boolean; // 影を機種の色にするか
}) {
  return (
    // --cut は落とす角の大きさ、--offset は影をずらす量
    <span
      className="pointer-events-none absolute inset-0 [--cut:4.1vw] [--offset:1.54vw] desktop:[--cut:1.67vw] desktop:[--offset:.69vw]"
      aria-hidden="true"
    >
      {/* 影 */}
      <span
        className={`absolute inset-0 translate-x-[var(--offset)] translate-y-[var(--offset)] opacity-[.12] cut-corners
          ${tinted ? "bg-[var(--tint)]" : "bg-black"}`}
      />

      {/* 黒い縁と白い面 */}
      <span
        className="absolute inset-0 bg-black cut-corners before:absolute before:inset-[1px] before:bg-white before:cut-corners"
      />
    </span>
  );
}
