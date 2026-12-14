// 404とエラーを伝える、1画面分の案内

"use client";

import { useParams } from "next/navigation";
import { Fragment, useEffect, type CSSProperties } from "react";
import CornerBrackets from "@/components/common/decorations/CornerBrackets";
import Crescent from "@/components/common/decorations/Crescent";
import GridBackdrop from "@/components/common/decorations/GridBackdrop";
import KeepOutTape from "@/components/common/decorations/KeepOutTape";
import SlantButton from "@/components/common/ui/SlantButton";
import { homePath } from "@/lib/constants/site";
import { defaultLocale, isLocale, localeMeta, localePath, type BaseLocale } from "@/lib/i18n/config";
import ar from "@/lib/i18n/dictionaries/status/ar";
import de from "@/lib/i18n/dictionaries/status/de";
import en from "@/lib/i18n/dictionaries/status/en";
import es from "@/lib/i18n/dictionaries/status/es";
import es419 from "@/lib/i18n/dictionaries/status/es-419";
import fr from "@/lib/i18n/dictionaries/status/fr";
import it from "@/lib/i18n/dictionaries/status/it";
import ja, { type StatusMessages } from "@/lib/i18n/dictionaries/status/ja";
import ko from "@/lib/i18n/dictionaries/status/ko";
import pl from "@/lib/i18n/dictionaries/status/pl";
import ptBR from "@/lib/i18n/dictionaries/status/pt-BR";
import zhHans from "@/lib/i18n/dictionaries/status/zh-Hans";
import zhHant from "@/lib/i18n/dictionaries/status/zh-Hant";
import styles from "./StatusScreen.module.css";

// 言語ごとの文章
const messages: Record<BaseLocale, StatusMessages> = {
  ja, en, fr, it, de, es, pl, ko, ar,
  "es-419": es419,
  "pt-BR": ptBR,
  "zh-Hant": zhHant,
  "zh-Hans": zhHans,
};

// 種類ごとの番号と、飾りの英字
const screens = {
  notFound: { code: "404", status: "FILE MISSING" },
  error:    { code: "500", status: "SIGNAL LOST" },
} as const;

export default function StatusScreen({ kind }: {
  kind: keyof typeof screens;
}) {
  // URLの言語に合わせる。対応していない言語なら既定の言語にする
  const { lang } = useParams<{ lang?: string }>();
  const locale = lang && isLocale(lang) ? lang : defaultLocale;
  const text = messages[localeMeta[locale].base];
  const { code, status } = screens[kind];
  const { label, heading, body } = text[kind];
  const topPath = localePath(locale, homePath);

  // 表示している間だけ、タブの名前の先頭に案内を付ける
  useEffect(() => {
    const original = document.title;
    document.title = `${label} | ${original}`;

    return () => {
      document.title = original;
    };
  }, [label]);

  return (
    <section
      className={`relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-[var(--gutter)] pt-[30.77vw] pb-[20.51vw] text-center leading-[normal] text-white
        ${styles["status"]}
        desktop:pt-[7.29vw] desktop:pb-[3.13vw]`}
      aria-labelledby="status-heading"
    >
      {/* 背景の方眼 */}
      <GridBackdrop
        tone="lime"
        fade="edges"
      />

      {/* 四隅のかぎ形 */}
      <CornerBrackets
        onDark
        className="[--brackets-top:24.62vw] desktop:[--brackets-top:6.77vw]"
      />

      {/* 事件番号 */}
      <p
        className={`relative flex items-center gap-[3.08vw] font-eclipse-menu text-[2.56vw] tracking-[.3em] text-lime ${styles["rise"]}
          desktop:gap-[1.04vw] desktop:text-[.68vw]`}
        style={{ "--i": 0 } as CSSProperties}
        aria-hidden="true"
      >
        <span>CASE NO. {code}</span>
        <span className="h-[1px] w-[8.21vw] bg-lime/60 desktop:w-[3.13vw]" />
        <span className="text-white/70">{status}</span>
      </p>

      {/* 番号 */}
      <div className="relative mt-[6.15vw] -mx-[var(--gutter)] w-[calc(100%_+_var(--gutter)_*_2)] desktop:mt-[1.04vw]">
        <p
          className={`flex items-center justify-center gap-[1.54vw] font-eclipse-title text-[38vw] leading-[.82] font-bold desktop:gap-[.83vw] desktop:text-[21vw] ${styles["code"]}`}
          aria-hidden="true"
        >
          {Array.from(code).map((char, index) => (
            char === "0" ? (
              // 0 は日食の形にする
              <span
                key={index}
                className={`relative flex h-[.7em] w-[.7em] flex-none items-center justify-center ${styles["eclipse"]}`}
                style={{ "--i": index } as CSSProperties}
              >
                <span className={`absolute inset-0 rounded-full ${styles["corona"]}`} />
                <Crescent className="glow-lime h-full w-full text-lime" />
              </span>
            ) : (
              <span
                key={index}
                className={`relative block ${styles["digit"]}`}
                style={{ "--i": index } as CSSProperties}
                data-char={char}
              >
                {char}
              </span>
            )
          ))}
        </p>

        {/* 立入禁止テープ */}
        <KeepOutTape overlay />
      </div>

      {/* 案内の文章 */}
      <h1
        className={`relative mt-[17.44vw] font-eclipse-serif text-[4.62vw] leading-[1.5] font-bold tracking-[.04em] text-balance [word-break:auto-phrase] ${styles["rise"]}
          desktop:mt-[1.56vw] desktop:text-[2.08vw] desktop:tracking-[.06em]`}
        id="status-heading"
        style={{ "--i": 4 } as CSSProperties}
      >
        <span className="sr-only">{code} {label}: </span>
        {heading}
      </h1>
      <p
        className={`relative mt-[4.1vw] text-[3.59vw] leading-[1.9] tracking-[.06em] text-pretty text-white/80 [word-break:auto-phrase] ${styles["rise"]}
          desktop:mt-[1.04vw] desktop:text-[.94vw] desktop:leading-[2]`}
        style={{ "--i": 5 } as CSSProperties}
      >
        {body.split("\n").map((line, index) => (
          <Fragment key={line}>
            {index > 0 && <br className="hidden desktop:block" />}
            {line}
          </Fragment>
        ))}
      </p>

      {/* 移動先 */}
      <div
        className={`relative mt-[9.23vw] flex w-full flex-col items-center px-[4.87vw] ${styles["rise"]} desktop:mt-[2.08vw] desktop:w-auto desktop:px-0`}
        style={{ "--i": 6 } as CSSProperties}
      >
        {/* TOPへ戻るボタン */}
        <div className="glow-lime flex w-full desktop:w-auto">
          <SlantButton
            className="w-full px-[12.31vw] tracking-[.16em] desktop:w-auto desktop:min-w-[16.67vw] desktop:px-[3.65vw]"
            arrowClassName="right-[7.18vw] desktop:right-[1.77vw]"
            href={kind === "error" ? undefined : topPath}
            onClick={kind === "error" ? () => window.location.assign(topPath) : undefined}
          >
            {text.toTop}
          </SlantButton>
        </div>
      </div>
    </section>
  );
}
