// 作品の概要を紹介するABOUTセクション

import Image from "next/image";
import { Fragment } from "react";
import SectionTitle from "@/components/eclipse/common/SectionTitle";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./About.module.css";

// 右側に出す画像
const aboutImage = "/eclipse/about/about.png";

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
        width={{ mobile: "58.43vw", desktop: "18.25vw" }}      />

      <div className="px-[var(--gutter)] pt-[5.13vw] desktop:grid desktop:grid-cols-2 desktop:items-center desktop:gap-[4.69vw] desktop:px-[4.69vw] desktop:pt-[2.08vw]">
        {/* 文章 */}
        <div>
          {/* ジャンル */}
          <p className="inline-block bg-lime px-[3.08vw] py-[1.03vw] text-[3.59vw] font-bold tracking-[.16em] text-black desktop:px-[.83vw] desktop:py-[.26vw] desktop:text-[1.04vw]">
            {dict.about.genre}
          </p>

          {/* 本文 */}
          <div className="mt-[6.15vw] flex flex-col gap-[6.15vw] text-[4.1vw] leading-[2.1] tracking-[.06em] desktop:mt-[2.08vw] desktop:gap-[2.08vw] desktop:text-[1.15vw] desktop:leading-[2.3]">
            {dict.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>
                {/* 行の区切りはPCの幅だけで改行にする */}
                {paragraph.split("\n").map((line, index) => (
                  <Fragment key={line}>
                    {index > 0 && <br className="hidden desktop:inline" />}
                    {line}
                  </Fragment>
                ))}
              </p>
            ))}
          </div>
        </div>

        {/* 画像 */}
        <div className={styles["art"]}>
          <div className={styles["photo"]}>
            <Image
              src={aboutImage}
              alt=""
              fill
              sizes="(min-width: 761px) 47vw, 90vw"
              className="object-cover"
            />
          </div>

          {/* 画像の周りの飾り */}
          <span
            className={styles["corners"]}
            aria-hidden="true"
          />
          <span
            className={styles["rails"]}
            aria-hidden="true"
          />
          <span
            className={styles["ticks"]}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
