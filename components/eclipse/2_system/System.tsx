// ゲームの遊び方を「戦闘」と「捜査」の2章で紹介するSYSTEMセクション

import Image from "next/image";
import { Fragment } from "react";
import RiseIn from "@/components/eclipse/common/RiseIn";
import SectionTitle from "@/components/eclipse/common/SectionTitle";
import { cityScenes, combatFeatures, combatImage, cortexImage } from "@/lib/constants/eclipse-system";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./System.module.css";

export default function System({ dict }: {
  dict: Pick<Dictionary, "system">;
}) {
  const { system } = dict;

  return (
    <section
      className={`relative pt-[15.38vw] pb-[12.82vw] leading-[normal] text-white desktop:pt-[6.25vw] desktop:pb-[5.21vw] ${styles["system"]}`}
      id="system"
      aria-labelledby="system-heading"
    >
      {/* 見出し */}
      <SectionTitle
        id="system-heading"
        title="SYSTEM"
        width={{ mobile: "74.05vw", desktop: "23.11vw" }}
        onDark
      />

      <div className={styles["inner"]}>
        {/* 導入 */}
        <RiseIn className={styles["intro"]}>
          {/* キャッチコピー */}
          <p className={`${styles["tagline"]} font-eclipse-serif`}>
            {system.tagline.map((line, index) => (
              <Fragment key={line}>
                {index > 0 && <br className="desktop:hidden" />}
                {index === system.tagline.length - 1 ? <strong>{line}</strong> : line}
              </Fragment>
            ))}
          </p>

          <p className={styles["intro-text"]}>
            <Lines text={system.intro} />
          </p>
        </RiseIn>

        {/* 戦闘の章 */}
        <section
          className={styles["folder"]}
          aria-labelledby="system-combat-heading"
        >
          <ChapterHead
            id="system-combat-heading"
            title="COMBAT"
            label={system.combat.label}
          />

          {/* フォルダーの中身 */}
          <div className={styles["folder-body"]}>
            {/* 戦闘の説明と画像 */}
            <div className={styles["chapter-intro"]}>
              <p className={styles["lead"]}>
                <Lines text={system.combat.lead} />
              </p>
              <RiseIn>
                <div className={styles["visual"]}>
                  <Image
                    src={combatImage}
                    alt={system.combat.imageAlt}
                    fill
                    sizes="(min-width: 761px) 33vw, 90vw"
                    className="object-cover"
                  />
                </div>
              </RiseIn>
            </div>

            {/* 戦闘の要素 */}
            <ul className={styles["features"]}>
              {combatFeatures.map((feature) => {
                const text = system.combat.features[feature.slug];

                return (
                  <li key={feature.slug}>
                    <RiseIn>
                      <article>
                        <div className={styles["feature-art"]}>
                          <Image
                            src={feature.image}
                            alt={text.imageAlt}
                            fill
                            sizes="(min-width: 761px) 21vw, 90vw"
                            className="object-cover"
                          />
                        </div>
                        <h4 className={`${styles["feature-title"]} font-eclipse-display`}>
                          {feature.name}
                          <span className={`${styles["label"]} font-eclipse`}>{text.label}</span>
                        </h4>
                        <p className={styles["text"]}>{text.text}</p>
                      </article>
                    </RiseIn>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* 捜査の章 */}
        <section
          className={styles["folder"]}
          aria-labelledby="system-investigation-heading"
        >
          <ChapterHead
            id="system-investigation-heading"
            title="INVESTIGATION"
            label={system.investigation.label}
          />

          {/* フォルダーの中身 */}
          <div className={styles["folder-body"]}>
            {/* 捜査の説明と都市の風景 */}
            <div className={styles["chapter-intro"]}>
              <p className={styles["lead"]}>
                <Lines text={system.investigation.lead} />
              </p>

              {/* 都市の風景の切り替え */}
              <RiseIn>
                <fieldset className={styles["gallery"]}>
                  <legend className="sr-only">{system.investigation.scenesLabel}</legend>
                  <div className={styles["scenes"]}>
                    {cityScenes.map((scene, index) => {
                      const text = system.investigation.scenes[scene.slug];
                      const id = `system-scene-${scene.slug}`;

                      return (
                        <Fragment key={scene.slug}>
                          <input
                            className={styles["scene-radio"]}
                            type="radio"
                            name="system-scene"
                            id={id}
                            defaultChecked={index === 0}
                          />
                          <label
                            className={styles["scene-label"]}
                            htmlFor={id}
                          >
                            {text.name}
                          </label>
                          <div className={styles["scene-image"]}>
                            <Image
                              src={scene.image}
                              alt={text.imageAlt}
                              fill
                              sizes="(min-width: 761px) 33vw, 90vw"
                              className="object-cover"
                            />
                          </div>
                        </Fragment>
                      );
                    })}
                  </div>
                </fieldset>
              </RiseIn>
            </div>

            {/* 解析AIの紹介 */}
            <RiseIn>
              <article className={styles["cortex"]}>
                <div className={styles["cortex-art"]}>
                  <Image
                    src={cortexImage}
                    alt={system.cortex.imageAlt}
                    fill
                    sizes="(min-width: 761px) 33vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className={`${styles["cortex-title"]} font-eclipse-display`}>
                    CORTEX
                    <span className={`${styles["label"]} font-eclipse`}>{system.cortex.label}</span>
                  </h4>
                  {system.cortex.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className={styles["text"]}
                    >
                      <Lines text={paragraph} />
                    </p>
                  ))}
                </div>
              </article>
            </RiseIn>
          </div>
        </section>
      </div>
    </section>
  );
}

// 章の見出し。フォルダーのタブとして、英字の題名に表示言語の呼び名を添えて出す
function ChapterHead({ id, title, label }: {
  id: string;    // h3 の id。章の aria-labelledby から参照する
  title: string; // 英字の題名（COMBAT など）
  label: string; // 題名に添える短い呼び名
}) {
  return (
    <h3
      className={`${styles["folder-tab"]} font-eclipse-title`}
      id={id}
    >
      {title}
      <span className={`${styles["label"]} font-eclipse`}>{label}</span>
    </h3>
  );
}

// 辞書の文章を出す。\n は改行の位置で、PCの幅だけで改行にする
function Lines({ text }: {
  text: string; // 辞書の文章
}) {
  return text.split("\n").map((line, index) => (
    <Fragment key={line}>
      {index > 0 && <br className="hidden desktop:inline" />}
      {line}
    </Fragment>
  ));
}
