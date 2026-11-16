// ゲームシステムを1つ紹介するカード。左に分類・タイトル・説明、右に画像を置く

import Image from "next/image";
import type { SystemCard as SystemCardItem, SystemCardText } from "@/lib/constants/eclipse-system";
import styles from "./SystemCard.module.css";

export default function SystemCard({ item, text }: {
  item: SystemCardItem; // 言語に依存しない項目
  text: SystemCardText; // 表示言語の文章
}) {
  return (
    <article className={styles["system-card"]}>
      {/* PCの白い地と飾り。切り欠きのある白い面、ライムのタブ、斜線など */}
      <svg
        className={styles["frame"]}
        viewBox="0 0 1774 887"
        aria-hidden="true"
      >
        {/* 白い地。切り欠きのあるカードの形。左上に飛び出すタブは、幅が文字数で変わるので分類の側で描く */}
        <path d="M75 168H1684L1705 189V612L1527 789H1152L1134 771V735H887L834 789H95L75 770Z" fill="var(--color-white)" />
        {/* 白と画像の境界線 */}
        <path d="M677 175 879 537 630 788" fill="none" stroke="var(--color-lime)" strokeWidth="1.5" />
        {/* 下端左の斜線。塗り5本と線だけ5本 */}
        <g transform="translate(110 745)">
          <path d="M11 0H21L10 20H0ZM25 0H35L24 20H14ZM39 0H49L38 20H28ZM53 0H63L52 20H42ZM67 0H77L66 20H56Z" fill="var(--color-black)" />
          <path d="M87 0H97L86 20H76ZM101 0H111L100 20H90ZM115 0H125L114 20H104ZM129 0H139L128 20H118ZM143 0H153L142 20H132Z" fill="none" stroke="var(--color-black)" strokeWidth=".6" opacity=".65" />
        </g>
      </svg>

      <div className={styles["face"]}>
        {/* 分類 */}
        <p className={styles["eyebrow"]}>{text.eyebrow}</p>

        {/* 画像 */}
        <div className={styles["art"]}>
          {item.image && (
            <Image
              src={item.image}
              alt={text.imageAlt ?? ""}
              fill
              sizes="(min-width: 761px) 56vw, 90vw"
            />
          )}
        </div>

        {/* 英字タイトル。2行に分けて大きく出す */}
        <h3 className={styles["title"]}>
          <span>{item.title[0]}</span>
          <span>{item.title[1]}</span>
        </h3>

        {/* キャッチコピーと説明文 */}
        <div className={styles["body"]}>
          <p className={styles["headline"]}>{text.headline}</p>
          <span className={styles["rule"]} aria-hidden="true"></span>
          <p className={styles["description"]}>{text.description}</p>
        </div>

        {/* 右下の3ドット */}
        <span className={styles["dots"]} aria-hidden="true"></span>
      </div>

      {/* PCの紫の縁。画像や文字に隠れないよう、いちばん上に重ねる */}
      <svg
        className={styles["edges"]}
        viewBox="0 0 1774 887"
        aria-hidden="true"
      >
        {/* カードの左辺・下辺・右下の斜めに沿う幅5.5の帯。前半が外側の辺、後半が内側の辺 */}
        <path
          fill="var(--color-purple)"
          d="M75 129V770L95 789H834L887 735H1134V771L1152 789H1527L1705 612H1697.2L1524.7 783.5H1154.3L1139.5 768.7V729.5H884.7L831.7 783.5H97.2L80.5 767.6V134.5Z"
        />
      </svg>
    </article>
  );
}
