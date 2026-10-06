// 最新ニュースを横スクロールのカードで見せるNEWSセクション

import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import NewsCarousel from "./NewsCarousel";

export default function News({ locale, dict }: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    // 地は白にごく薄く黒を混ぜた紙の色。before は上下の端にだけ見える斜めの縞
    <section
      className="relative isolate overflow-hidden bg-[color-mix(in_srgb,var(--color-black)_4%,var(--color-white))] bg-[radial-gradient(ellipse_at_90%_3%,color-mix(in_srgb,var(--color-white)_60%,transparent),transparent_50%),linear-gradient(113deg,transparent_2%,var(--streak)_2.2%,transparent_2.5%,transparent_48%,var(--streak)_48.2%,transparent_58%)] pb-[2.05vw] leading-[normal] text-black [--streak:color-mix(in_srgb,var(--color-black)_5%,transparent)]
        before:absolute before:inset-0 before:-z-2 before:bg-[repeating-linear-gradient(107deg,transparent_0_5.9vw,var(--streak)_6.41vw_11.03vw,transparent_11.28vw_17.69vw)] before:opacity-45 before:[mask-image:linear-gradient(transparent_0,var(--color-black)_4%,transparent_21%,transparent_84%,var(--color-black)_100%)] desktop:pb-0 desktop:before:bg-[repeating-linear-gradient(107deg,transparent_0_1.2vw,var(--streak)_1.3vw_2.24vw,transparent_2.29vw_3.59vw)]"
      id="news"
      aria-labelledby="news-heading"
    >
      {/* 背景の斜めストライプ */}
      <div
        className="absolute -top-[51.28vw] left-[54%] -z-1 h-[92.31vw] w-[123.08vw] -skew-x-[19deg] bg-[repeating-linear-gradient(90deg,var(--streak)_0_5.38vw,transparent_5.38vw_14.1vw)]
          desktop:-top-[10.42vw] desktop:h-[18.75vw] desktop:w-[25vw] desktop:bg-[repeating-linear-gradient(90deg,var(--streak)_0_1.09vw,transparent_1.09vw_2.86vw)]"
        aria-hidden="true"
      ></div>

      {/* 見出し */}
      <header
        className="relative flex h-[32.31vw] items-start gap-[5.13vw] px-[5.38vw] pt-[6.15vw]
          desktop:h-[7.55vw] desktop:gap-[2.34vw] desktop:px-[1.56vw] desktop:pt-[1.04vw]"
      >
        {/* NEWSの文字。before は後ろを斜めに走るライムの帯、after は右脇の細い斜線 */}
        <div
          className="relative h-[17.44vw] w-[42.05vw] flex-none
            before:absolute before:inset-[1.03vw_0_0_12.82vw] before:bg-lime before:opacity-85 before:[clip-path:polygon(75%_0,100%_0,0_100%,16%_73%)] after:absolute after:top-[.77vw] after:-right-[.26vw] after:h-[16.41vw] after:w-[1px] after:rotate-[24deg] after:bg-[color-mix(in_srgb,var(--color-lime)_75%,var(--color-black))] desktop:h-[5.47vw] desktop:w-[13.13vw] desktop:before:inset-[.47vw_0_.05vw_3.85vw] desktop:after:top-[.42vw] desktop:after:-right-[.57vw] desktop:after:h-[4.95vw]"
        >
          <h2
            className="relative mt-[1.54vw] text-[12.82vw] leading-[1] font-bold tracking-[.38vw]
              desktop:mt-[.47vw] desktop:text-[4.01vw] desktop:tracking-[.12vw]"
            id="news-heading"
          >
            NEWS
          </h2>
        </div>
        <div className="flex-none pt-[2.05vw] desktop:pt-[1.56vw]">
          <p
            className="mb-[2.31vw] text-[4.62vw] leading-[1.5] font-bold tracking-[.26vw]
              desktop:mb-[.42vw] desktop:text-[1.2vw] desktop:tracking-[.1vw]"
          >
            {dict.news.heading}
          </p>
          <p
            className="text-[2.31vw] leading-[1.55] tracking-[.41vw] text-black/70
              desktop:text-[.57vw] desktop:tracking-[.18vw]"
          >
            STAY CONNECTED<br />
            TO A CHANGING WORLD.
          </p>
        </div>
        {/* 見出しの右へ伸びる細い罫線。PCでだけ出す */}
        <div
          className="hidden
            desktop:absolute desktop:top-[1.46vw] desktop:left-[33.8%] desktop:block desktop:h-[1px] desktop:w-[31.5%] desktop:bg-black/35 desktop:before:absolute desktop:before:-top-[1px] desktop:before:left-[.42vw] desktop:before:h-[3px] desktop:before:w-[4.9vw] desktop:before:rotate-[.6deg] desktop:before:border-t desktop:before:border-t-black/65"
          aria-hidden="true"
        ></div>
      </header>

      <NewsCarousel locale={locale} dict={{ news: dict.news }} />
    </section>
  );
}
