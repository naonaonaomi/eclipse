// ゲームの遊び方を「戦闘」と「捜査」の2章で紹介するSYSTEMセクション

import { Fragment } from "react";
import GridBackdrop from "@/components/common/decorations/GridBackdrop";
import ImageViewer, { type ViewerImage } from "@/components/common/media/ImageViewer";
import RiseIn from "@/components/common/section/RiseIn";
import SectionTitle from "@/components/common/section/SectionTitle";
import { cityScenes, combatFeatures, cortexImage, featureImageRatio } from "@/lib/constants/system";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./System.module.css";
import SystemImage from "./SystemImage";
import SystemScenes from "./SystemScenes";

// 解析AIの名前
const cortexTitle = "CORTEX";

// 都市の紹介の題名
const worldTitle = "WORLD";

export default function System({ dict }: {
  dict: Pick<Dictionary, "system" | "common">;
}) {
  const { system } = dict;

  // 拡大できる画像。並び順が送る順番になる
  const viewerImages: ViewerImage[] = [
    ...combatFeatures.map((feature) => ({
      src: feature.image,
      alt: system.combat.features[feature.slug].imageAlt,
      title: feature.name,
    })),
    { src: cortexImage, alt: system.cortex.imageAlt, title: cortexTitle },
    ...cityScenes.map((scene) => ({
      src: scene.image,
      alt: system.investigation.scenes[scene.slug].imageAlt,
      title: system.investigation.scenes[scene.slug].name,
    })),
  ];

  return (
    <section
      className={`relative pt-[15.38vw] pb-[16.67vw] leading-[normal] text-white desktop:pt-[6.25vw] desktop:pb-[6.77vw] ${styles["system"]}`}
      id="system"
      aria-labelledby="system-heading"
    >
      {/* 背景の方眼 */}
      <GridBackdrop
        tone="lime"
        fade="edges"
        desktopOnly
      />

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
                {index === system.tagline.length - 1 ? <strong><span>{line}</span></strong> : line}
              </Fragment>
            ))}
          </p>

          <p className={`${styles["intro-text"]} body-text`}>
            <Lines text={system.intro} />
          </p>
        </RiseIn>

        {/* 画像のビューアー */}
        <ImageViewer
          images={viewerImages}
          labels={dict.common.imageViewer}
          ratio={featureImageRatio}
          sizes="(min-width: 761px) 88vw, 100vw"
          className="mb-[10dvh]"
        >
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
            <div className={`${styles["folder-body"]} ${styles["combat-body"]}`}>
              {/* 戦闘の要素 */}
              <ul className={styles["features"]}>
                {combatFeatures.map((feature, index) => {
                  const text = system.combat.features[feature.slug];

                  return (
                    <li key={feature.slug}>
                      <RiseIn>
                        <article className={styles["feature"]}>
                          <SystemImage
                            index={index}
                            className={styles["feature-art"]}
                          />
                          <div>
                            <h4 className={`${styles["feature-title"]} font-eclipse-display`}>
                              {feature.name}
                              {text.label && <span className={`${styles["label"]} font-eclipse`}>{text.label}</span>}
                            </h4>
                            <p className={`${styles["text"]} body-text`}>{text.text}</p>
                          </div>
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
              <RiseIn>
                <SystemScenes
                  label={system.investigation.scenesLabel}
                  scenes={system.investigation.scenes}
                  firstIndex={combatFeatures.length + 1}
                >
                  <div>
                    <h4 className={`${styles["world-title"]} font-eclipse-display`}>
                      {worldTitle}
                      {system.investigation.worldLabel && (
                        <span className={`${styles["label"]} font-eclipse`}>{system.investigation.worldLabel}</span>
                      )}
                    </h4>
                    <p className={`${styles["lead"]} body-text`}>
                      <Lines text={system.investigation.lead} />
                    </p>
                  </div>
                </SystemScenes>
              </RiseIn>

              {/* 解析AIの紹介 */}
              <RiseIn>
                <article className={styles["cortex"]}>
                  <SystemImage
                    index={combatFeatures.length}
                    className={styles["cortex-art"]}
                  />
                  <div>
                    <h4 className={`${styles["cortex-title"]} font-eclipse-display`}>
                      {cortexTitle}
                      {system.cortex.label && (
                        <span className={`${styles["label"]} font-eclipse`}>{system.cortex.label}</span>
                      )}
                    </h4>
                    {system.cortex.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className={`${styles["text"]} body-text`}
                      >
                        <Lines text={paragraph} />
                      </p>
                    ))}
                  </div>
                </article>
              </RiseIn>
            </div>
          </section>
        </ImageViewer>
      </div>
    </section>
  );
}

// 章の見出し。フォルダーのタブとして出す
function ChapterHead({ id, title, label }: {
  id: string;    // h3 の id
  title: string; // 英字の題名（COMBAT など）
  label: string; // 題名に添える短い呼び名
}) {
  return (
    <h3
      className={`${styles["folder-tab"]} font-eclipse-title`}
      id={id}
    >
      {title}
      {label && <span className={`${styles["label"]} font-eclipse`}>{label}</span>}
    </h3>
  );
}

// 辞書の文章を出す。\n はPCの幅だけで改行にする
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
