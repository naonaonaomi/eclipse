// 作品の概要を紹介するABOUTセクション

import Image from "next/image";
import { Fragment } from "react";
import RiseIn from "@/components/common/section/RiseIn";
import SectionTitle from "@/components/common/section/SectionTitle";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./About.module.css";

// 右側に出す画像
const aboutImage = "/about/about.png";

export default function About({ dict }: {
  dict: Pick<Dictionary, "about">;
}) {
  return (
    <section
      className={`relative pt-[15.38vw] pb-[12.82vw] leading-[normal] text-white desktop:pt-[6.25vw] desktop:pb-[5.21vw] ${styles["about"]}`}
      id="about"
      aria-labelledby="about-heading"
    >
      {/* 見出し */}
      <SectionTitle
        id="about-heading"
        title="ABOUT"
        width={{ mobile: "58.43vw", desktop: "18.25vw" }}
        onDark
      />

      <div
        className="px-[var(--gutter-wide)] pt-[1.03vw]
          desktop:grid desktop:grid-cols-2 desktop:items-center desktop:gap-[4.69vw] desktop:pt-[2.08vw]"
      >
        {/* 文章 */}
        <RiseIn>
          {/* 本文 */}
          <div className="body-text flex flex-col gap-[6.15vw] desktop:gap-[2.08vw]">
            {dict.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>
                {/* PCだけの改行 */}
                {paragraph.split("\n").map((line, index) => (
                  <Fragment key={line}>
                    {index > 0 && <br className="hidden desktop:inline" />}
                    {line}
                  </Fragment>
                ))}
              </p>
            ))}
          </div>
        </RiseIn>

        {/* 画像 */}
        <div className={styles["art"]}>
          <div className={styles["photo"]}>
            <Image
              src={aboutImage}
              alt=""
              fill
              sizes="(min-width: 761px) 38vw, 90vw"
              className="object-cover"
            />
          </div>

          {/* 画像の周りの飾り */}
          <span
            className={styles["corners"]}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
