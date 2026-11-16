// システムカードの画像と、画像を切り替えるドット

"use client";

import Image from "next/image";
import { useState } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./SystemCard.module.css";

export default function SystemCardImages({ images, alt, labels }: {
  images: string[];                                                  // 画像のパス。空ならグレーの地だけになる
  alt: string;                                                       // 画像の代替テキスト
  labels: Pick<Dictionary["system"], "imagesLabel" | "imageLabel">; // ドットの読み上げ用の文言
}) {
  const [current, setCurrent] = useState(0); // 表示中の画像の番号（0始まり）

  return (
    <>
      {/* 画像。すべて重ねて置き、表示中の1枚だけを見せる */}
      <div className={styles["art"]}>
        {images.map((image, index) => (
          <Image
            key={image}
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 761px) 56vw, 90vw"
            data-active={index === current}
            aria-hidden={index !== current}
          />
        ))}
      </div>

      {/* 画像を切り替えるドット。画像が2枚以上あるときだけ出す */}
      {images.length > 1 && (
        <div
          className={styles["dots"]}
          role="group"
          aria-label={labels.imagesLabel}
        >
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setCurrent(index)}
              aria-pressed={index === current}
              aria-label={labels.imageLabel
                .replace("{current}", String(index + 1))
                .replace("{total}", String(images.length))}
            ></button>
          ))}
        </div>
      )}
    </>
  );
}
