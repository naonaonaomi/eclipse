// フロッピーディスクのような形の札。小さな英字と見出しを載せる

import HazardStripes from "@/components/eclipse/common/decorations/HazardStripes";
import styles from "./Floppy.module.css";

// 下の2隅に置く、ライムの正方形。隅ごとの横の置き場所
// 札の縁と、内側の縦の線との、ちょうど中間に正方形の中心を置く
const cornerMarks = [
  "left-[3.59vw] desktop:left-[.99vw]",
  "right-[3.59vw] desktop:right-[.99vw]",
];

export default function Floppy({ label, title, className = "" }: {
  label: string;      // 見出しの上に出す小さな英字（NEW など）
  title: string;      // 見出し
  className?: string; // 置き場所と大きさを決めるクラス。absolute か relative を必ず含める
}) {
  return (
    <div className={`group/floppy ${styles["floppy"]} ${className}`}>
      {/* 札の地と白い枠線 */}
      <div className={styles["body"]} aria-hidden="true" />

      {/* 左上の平行四辺形の並び */}
      <HazardStripes
        count={7}
        className="absolute top-[2.05vw] left-[3.93vw] h-[3.08vw] w-[18.46vw] desktop:top-[.63vw] desktop:left-[1.3vw] desktop:h-[.83vw] desktop:w-[6.25vw]"
      />

      {/* 下の辺がない枠線。中を半透明の白で塗る。文字より後ろに置く */}
      <span
        className="absolute top-[42%] right-[9.23vw] bottom-0 left-[9.23vw] border-x border-t border-white bg-white/5 desktop:right-[2.6vw] desktop:left-[2.6vw]"
        aria-hidden="true"
      />

      {/* 文字。札の上から 42% の高さを境に、小さな英字を上へ、見出しを下へ置く。境目を枠線が通る */}
      <p className="absolute inset-0 text-center text-[4.1vw] font-bold tracking-[.16em] text-white desktop:text-[1.25vw]">
        <span className="absolute right-0 bottom-[calc(58%_+_3.59vw)] left-0 text-[2.56vw] font-normal tracking-[.4em] text-lime desktop:bottom-[calc(58%_+_1.15vw)] desktop:text-[.68vw]">
          {label}
        </span>
        <span
          className="absolute top-[calc(42%_+_1.54vw)] right-0 left-0 flex flex-col items-center gap-[2.05vw] font-eclipse-serif
            after:h-[1px] after:w-[8.21vw] after:bg-lime after:transition-[width] after:duration-300 after:ease-out desktop:top-[calc(42%_+_.52vw)] desktop:gap-[.63vw] desktop:after:w-[2.5vw] desktop:group-hover/floppy:after:w-[5vw]"
        >
          {title}
        </span>
      </p>

      {/* 下の2隅の正方形 */}
      {cornerMarks.map((corner) => (
        <span
          key={corner}
          className={`absolute bottom-[2.05vw] h-[2.05vw] w-[2.05vw] bg-lime desktop:bottom-[.63vw] desktop:h-[.63vw] desktop:w-[.63vw] ${corner}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
