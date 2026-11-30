// セクションの上下に引く、紫の太い線。position を持つ要素の直下に置く

// 置く端ごとの位置。端から少し内側に置く
const edgeClasses = {
  top:    "top-[7.69vw] desktop:top-[3.13vw]",
  bottom: "bottom-[6.41vw] desktop:bottom-[2.6vw]",
} as const;

export default function SectionSeam({ edge = "top" }: {
  edge?: "top" | "bottom"; // 置く端
}) {
  return (
    <span
      className={`pointer-events-none absolute inset-x-0 h-[6.15vw] bg-purple desktop:h-[1.67vw] ${edgeClasses[edge]}`}
      aria-hidden="true"
    />
  );
}
