// SYSTEMセクションのカード一覧。ゲームシステムを1つずつ、左に分類・タイトル・説明、右に画像を置いたカードで紹介する

"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import Crescent from "@/components/eclipse/common/decorations/Crescent";
import RiseIn from "@/components/eclipse/common/RiseIn";
import { systemCards, systemImageCount, type SystemCard as SystemCardItem, type SystemCardText } from "@/lib/constants/eclipse-system";
import useSwipe from "@/lib/hooks/useSwipe";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./SystemCards.module.css";

// 画像の番号（1始まり）。どのカードも systemImageCount 枚で固定
const imageNumbers = Array.from({ length: systemImageCount }, (_, index) => index + 1);

// PCの幅かどうか
const desktopQuery = "(min-width: 761px)";

function subscribeDesktop(onChange: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", onChange);

  return () => media.removeEventListener("change", onChange);
}

export default function SystemCards({ dict }: {
  dict: Pick<Dictionary, "system">;
}) {
  return (
    <ul className={styles["system-cards"]}>
      {systemCards.map((item) => (
        <li key={item.slug}>
          <RiseIn>
            <SystemCard
              item={item}
              text={dict.system.items[item.slug]}
              labels={dict.system}
            />
          </RiseIn>
        </li>
      ))}
    </ul>
  );
}

// カード1枚。表示中の画像の番号をカードごとに持ち、ドットと左右のドラッグで切り替える
function SystemCard({ item, text, labels }: {
  item: SystemCardItem;                                              // 言語に依存しない項目
  text: SystemCardText;                                              // 表示言語の文章
  labels: Pick<Dictionary["system"], "imagesLabel" | "imageLabel">; // ドットの読み上げ用の文言
}) {
  const [current, setCurrent] = useState(0);              // 表示中の画像の番号（0始まり）
  const [missing, setMissing] = useState<number[]>([]);   // 読み込めなかった画像の番号（1始まり）

  // 左右のドラッグで前後の画像へ切り替える。最後の画像の次は最初へ、最初の画像の前は最後へ回る
  const { props: swipeProps } = useSwipe({
    onSwipe: (direction) => setCurrent((index) => (index + direction + systemImageCount) % systemImageCount),
  });

  // ドラッグを受け付ける範囲
  const isDesktop = useSyncExternalStore(subscribeDesktop, () => window.matchMedia(desktopQuery).matches, () => false);

  return (
    <article
      className={styles["card"]}
      {...(isDesktop ? {} : swipeProps)}
    >
      {/* PCの白い地 */}
      <svg
        className={styles["frame"]}
        viewBox="0 0 1774 887"
        aria-hidden="true"
      >
        {/* 左上のタブは幅が文字数で変わるので、分類の側で描く */}
        <path d="M75 168H1684L1705 189V612L1527 789H1152L1134 771V735H887L834 789H95L75 770Z" fill="var(--color-white)" />
      </svg>

      <div className={styles["face"]}>
        {/* 分類 */}
        <p className={styles["eyebrow"]}>{text.eyebrow}</p>

        {/* 画像 */}
        <div
          className={styles["art"]}
          {...(isDesktop ? swipeProps : {})}
        >
          {imageNumbers.map((number, index) => !missing.includes(number) && (
            <Image
              key={number}
              src={`/eclipse/system/${item.id}_${item.slug}/${number}.webp`}
              alt={text.imageAlt ?? ""}
              fill
              sizes="(min-width: 761px) 56vw, 90vw"
              onError={() => setMissing((numbers) => [...numbers, number])}
              data-active={index === current}
              aria-hidden={index !== current}
            />
          ))}
        </div>

        {/* 画像を切り替えるドット */}
        <div
          className={styles["dots"]}
          role="group"
          aria-label={labels.imagesLabel}
        >
          {imageNumbers.map((number, index) => (
            <button
              key={number}
              type="button"
              onClick={() => setCurrent(index)}
              aria-pressed={index === current}
              aria-label={labels.imageLabel
                .replace("{current}", String(number))
                .replace("{total}", String(systemImageCount))}
            >
              {/* 表示中のドットに重ねる三日月 */}
              {index === current && <Crescent className="absolute inset-[14%]" />}
            </button>
          ))}
        </div>

        {/* 英字タイトル */}
        <h3 className={`${styles["title"]} font-eclipse-display`}>
          <span>{item.title[0]}</span>
          <span>{item.title[1]}</span>
        </h3>

        {/* キャッチコピーと説明文 */}
        <div className={styles["body"]}>
          <p className={styles["headline"]}>{text.headline}</p>
          <span className={styles["rule"]} aria-hidden="true"></span>
          <p className={styles["description"]}>{text.description}</p>
        </div>
      </div>

      {/* PCの紫の縁 */}
      <svg
        className={styles["edges"]}
        viewBox="0 0 1774 887"
        aria-hidden="true"
      >
        <path
          fill="var(--color-purple)"
          d="M75 129V770L95 789H834L887 735H1134V771L1152 789H1527L1705 612H1697.2L1524.7 783.5H1154.3L1139.5 768.7V729.5H884.7L831.7 783.5H97.2L80.5 767.6V134.5Z"
        />
      </svg>
    </article>
  );
}
