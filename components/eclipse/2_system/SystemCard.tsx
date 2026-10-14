// ゲームシステムを1つ紹介するカード。左に分類・タイトル・説明、右に画像を置く

import Image from "next/image";
import type { SystemCard as SystemCardItem, SystemCardText } from "@/lib/constants/eclipse-system";
import styles from "./SystemCard.module.css";

export default function SystemCard({ item, text }: {
  item: SystemCardItem; // 言語に依存しない項目
  text: SystemCardText; // 表示言語の文章
}) {
  return (
    <article className={styles["system-card"]} data-layout={item.mobileLayout}>
      {/* PCの枠と飾り。切り欠きのある外枠、紫の縁、斜線やバーコードなどをまとめて描く */}
      <svg
        className={styles["frame"]}
        viewBox="0 0 1774 887"
        aria-hidden="true"
      >
        <defs>
          <path id={`${item.slug}-outline`} d="M75 129 95 109H508L590 168H1684L1705 189V612L1527 789H1152L1134 771V735H887L834 789H95L75 770Z" />
          <clipPath id={`${item.slug}-clip`}>
            <use href={`#${item.slug}-outline`} />
          </clipPath>
        </defs>

        <g clipPath={`url(#${item.slug}-clip)`}>
          {/* 白い地 */}
          <use href={`#${item.slug}-outline`} fill="var(--color-white)" />
          {/* 左上のライムのタブ */}
          <path d="M75 129 95 109H508L541 134 499 174H75Z" fill="var(--color-lime)" />
          <path d="M78 174H499" fill="none" stroke="var(--color-black)" strokeWidth="1" opacity=".4" />
          {/* 白と画像の境界線 */}
          <path d="M677 175 879 537 630 788" fill="none" stroke="var(--color-lime)" strokeWidth="1.5" />
          {/* ライムのスラッシュ */}
          <g fill="var(--color-lime)">
            <path d="M563 427H577L563 453H549Z" />
            <path d="M584 427H598L584 453H570Z" />
            <path d="M605 427H619L605 453H591Z" />
            <path d="M626 427H640L626 453H612Z" />
          </g>
          {/* 下端左の斜線 */}
          <g transform="translate(110 745)">
            <g fill="var(--color-black)">
              <path d="M11 0H21L10 20H0Z" />
              <path d="M25 0H35L24 20H14Z" />
              <path d="M39 0H49L38 20H28Z" />
              <path d="M53 0H63L52 20H42Z" />
              <path d="M67 0H77L66 20H56Z" />
            </g>
            <g fill="none" stroke="var(--color-black)" strokeWidth=".6" opacity=".65">
              <path d="M87 0H97L86 20H76Z" />
              <path d="M101 0H111L100 20H90Z" />
              <path d="M115 0H125L114 20H104Z" />
              <path d="M129 0H139L128 20H118Z" />
              <path d="M143 0H153L142 20H132Z" />
            </g>
          </g>
        </g>

        {/* バーコード風の装飾 */}
        <g transform="translate(1441 114)">
          <path fill="var(--color-black)" d="M0 0H7V32H0ZM13 0H20V32H13ZM32 0H57V32H32ZM63 0H81V32H63ZM87 0H106V32H87ZM112 0H120V32H112ZM147 0H172V32H147ZM178 0H200V32H178ZM206 0H213V32H206ZM219 0H226V32H219Z" />
          <path fill="var(--color-lime)" d="M126 0H138V32H126Z" />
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

      {/* PCの枠線と紫の縁。画像や文字に隠れないよう、いちばん上に重ねる */}
      <svg
        className={styles["edges"]}
        viewBox="0 0 1774 887"
        aria-hidden="true"
      >
        <use href={`#${item.slug}-outline`} className={styles["outline"]} />
        <path className={styles["accent-edge"]} d="M75 129V770L95 789H834L887 735H1134V771L1152 789H1527L1705 612" />
      </svg>
    </article>
  );
}
