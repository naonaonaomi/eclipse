// SYSTEMセクションの、WORLDの説明と都市の風景。風景は下に並べた小さな画像かスワイプで切り替える
// 大きな画像は、押すとビューアーで拡大する

"use client";

import Image from "next/image";
import { Fragment, useState, useSyncExternalStore, type ReactNode } from "react";
import { cityScenes, type CitySceneSlug, type CitySceneText } from "@/lib/constants/system";
import useSwipe from "@/lib/hooks/useSwipe";
import styles from "./System.module.css";
import SystemImage from "./SystemImage";

// PCの幅かどうか
const desktopQuery = "(min-width: 761px)";

// 画面の幅がスマホとPCの間で切り替わるのを購読する
function subscribeDesktop(onChange: () => void) {
  const query = window.matchMedia(desktopQuery);
  query.addEventListener("change", onChange);

  return () => query.removeEventListener("change", onChange);
}

export default function SystemScenes({ label, scenes, firstIndex, children }: {
  label: string;                                // 読み上げ用の名前
  scenes: Record<CitySceneSlug, CitySceneText>; // 風景ごとの文章
  firstIndex: number;                           // 最初の風景の、ビューアーの画像の一覧での番号
  children: ReactNode;                          // WORLDの見出しと説明文
}) {
  const [current, setCurrent] = useState(0); // 表示中の風景の番号（0始まり）
  const total = cityScenes.length;
  const desktop = useSyncExternalStore(subscribeDesktop, () => window.matchMedia(desktopQuery).matches, () => false);

  // 左右のドラッグで切り替える。端では反対の端へ回る
  const { props: swipeProps } = useSwipe({
    onSwipe: (direction) => setCurrent((index) => (index + direction + total) % total),
  });

  // スワイプできる範囲。スマホは見出しと説明文を含む全体、PCは画像だけ
  const wholeSwipe = desktop ? {} : swipeProps;
  const imageSwipe = desktop ? swipeProps : {};

  return (
    <div
      className={styles["chapter-intro"]}
      {...wholeSwipe}
    >
      {children}

      {/* 都市の風景 */}
      <fieldset className={styles["gallery"]}>
        <legend className="sr-only">{label}</legend>
        <div
          className={styles["scenes"]}
          {...imageSwipe}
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
                  <Image
                    src={scene.image}
                    alt=""
                    fill
                    sizes="(min-width: 761px) 8vw, 18vw"
                    className="object-cover"
                    draggable={false}
                  />
                </label>
                <SystemImage
                  index={firstIndex + index}
                  className={styles["scene-image"]}
                />
              </Fragment>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
