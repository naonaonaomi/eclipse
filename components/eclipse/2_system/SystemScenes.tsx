// SYSTEMセクションの捜査の章で、都市の風景を切り替えて見せる画像。下の印か、左右のドラッグで切り替える

"use client";

import Image from "next/image";
import { Fragment, useState } from "react";
import { cityScenes, type CitySceneSlug, type CitySceneText } from "@/lib/constants/eclipse-system";
import useSwipe from "@/lib/hooks/useSwipe";
import styles from "./System.module.css";

export default function SystemScenes({ label, scenes }: {
  label: string;                                // 読み上げ用の名前
  scenes: Record<CitySceneSlug, CitySceneText>; // 風景ごとの文章
}) {
  const [current, setCurrent] = useState(0); // 表示中の風景の番号（0始まり）
  const total = cityScenes.length;

  // 左右のドラッグで前後の風景へ切り替える。最後の次は最初へ、最初の前は最後へ回る
  const { props: swipeProps } = useSwipe({
    onSwipe: (direction) => setCurrent((index) => (index + direction + total) % total),
  });

  return (
    <fieldset className={styles["gallery"]}>
      <legend className="sr-only">{label}</legend>
      <div
        className={styles["scenes"]}
        {...swipeProps}
      >
        {cityScenes.map((scene, index) => {
          const text = scenes[scene.slug];
          const id = `system-scene-${scene.slug}`;

          return (
            <Fragment key={scene.slug}>
              <input
                className={styles["scene-radio"]}
                type="radio"
                name="system-scene"
                id={id}
                checked={index === current}
                onChange={() => setCurrent(index)}
              />
              <label
                className={styles["scene-label"]}
                htmlFor={id}
              >
                <span className="sr-only">{text.name}</span>
              </label>
              <div className={styles["scene-image"]}>
                <Image
                  src={scene.image}
                  alt={text.imageAlt}
                  fill
                  sizes="(min-width: 761px) 38vw, 90vw"
                  className="object-cover"
                />
              </div>
            </Fragment>
          );
        })}
      </div>
    </fieldset>
  );
}
