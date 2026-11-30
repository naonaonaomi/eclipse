// 紹介カードの一覧。1枚ごとに、左に分類・タイトル・説明、右に切り替えできる画像を置く

"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import Crescent from "@/components/eclipse/common/decorations/Crescent";
import RiseIn from "@/components/eclipse/common/RiseIn";
import useSwipe from "@/lib/hooks/useSwipe";
import styles from "./ShowcaseCards.module.css";

// カード1枚分の内容
export type ShowcaseCardItem = {
  slug: string;                     // カードを特定する名前
  title: readonly [string, string]; // 英字タイトル。1 要素が 1 行になる
  eyebrow: string;                  // 左上のタブに出す分類
  headline: string;                 // 短いキャッチコピー
  description: string;              // 説明文
  images: readonly string[];        // 切り替えて見せる画像のパス
  imageAlt?: string;                // 画像の代替テキスト
};

// ドットの読み上げ用の文言
export type ShowcaseCardLabels = {
  imagesLabel: string; // ドット全体の名前
  imageLabel: string;  // ドット1つの名前。{current} と {total} は数字に置き換わる
};

// PCの幅かどうか
const desktopQuery = "(min-width: 761px)";

function subscribeDesktop(onChange: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", onChange);

  return () => media.removeEventListener("change", onChange);
}

export default function ShowcaseCards({ items, labels }: {
  items: readonly ShowcaseCardItem[]; // 並べるカード
  labels: ShowcaseCardLabels;         // ドットの読み上げ用の文言
}) {
  return (
    <ul className={styles["showcase-cards"]}>
      {items.map((item) => (
        <li key={item.slug}>
          <RiseIn>
            <ShowcaseCard
              item={item}
              labels={labels}
            />
          </RiseIn>
        </li>
      ))}
    </ul>
  );
}

// カード1枚。表示中の画像の番号をカードごとに持ち、ドットと左右のドラッグで切り替える
function ShowcaseCard({ item, labels }: {
  item: ShowcaseCardItem;     // カードの内容
  labels: ShowcaseCardLabels; // ドットの読み上げ用の文言
}) {
  const [current, setCurrent] = useState(0);            // 表示中の画像の番号（0始まり）
  const [missing, setMissing] = useState<string[]>([]); // 読み込めなかった画像のパス
  const total = item.images.length;

  // 左右のドラッグで前後の画像へ切り替える。最後の画像の次は最初へ、最初の画像の前は最後へ回る
  const { props: swipeProps } = useSwipe({
    onSwipe: (direction) => setCurrent((index) => (index + direction + total) % total),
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
        <p className={styles["eyebrow"]}>
          <span>{item.eyebrow}</span>
        </p>

        {/* 画像 */}
        <div
          className={styles["art"]}
          {...(isDesktop ? swipeProps : {})}
        >
          {item.images.map((src, index) => !missing.includes(src) && (
            <Image
              key={src}
              src={src}
              alt={item.imageAlt ?? ""}
              fill
              sizes="(min-width: 761px) 56vw, 90vw"
              onError={() => setMissing((paths) => [...paths, src])}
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
          {item.images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setCurrent(index)}
              aria-pressed={index === current}
              aria-label={labels.imageLabel
                .replace("{current}", String(index + 1))
                .replace("{total}", String(total))}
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
          <p className={styles["headline"]}>{item.headline}</p>
          <span className={styles["rule"]} aria-hidden="true"></span>
          <p className={styles["description"]}>{item.description}</p>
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
