// TOPページのNEWSセクション。最新ニュースを横スクロールのカードで見せる

import Link from "next/link";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import CornerBrackets from "@/components/common/decorations/CornerBrackets";
import PanelDivider from "@/components/common/decorations/PanelDivider";
import RiseIn from "@/components/common/section/RiseIn";
import SectionTitle from "@/components/common/section/SectionTitle";
import type { NewsItem } from "@/lib/constants/news";
import { newsPath } from "@/lib/constants/site";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import TopNewsCards from "./parts/TopNewsCards";

export default function TopNews({ locale, dict, newsItems }: {
  locale: Locale;
  dict: Pick<Dictionary, "news">;
  newsItems: readonly NewsItem[]; // 公開日を付けた記事の一覧
}) {
  return (
    // 地は紙の色。上の余白は区切りの高さ分
    <section
      className="relative isolate mt-[5.38vw] bg-[color-mix(in_srgb,var(--color-black)_4%,var(--color-white))] pt-[20.51vw] pb-[20.51vw] leading-[normal] text-black
        [clip-path:inset(-6vw_0_-6vw_0)]
        desktop:mt-[3.44vw] desktop:pt-[8.33vw] desktop:pb-[5.21vw] desktop:[clip-path:inset(-4vw_0_-4vw_0)]"
      id="news"
      aria-labelledby="news-heading"
    >
      {/* 上の区切り */}
      <PanelDivider
        color="paper"
        flip
      />

      {/* 四隅のかぎ形 */}
      <CornerBrackets />

      {/* 見出しと、PCのもっと見るボタン */}
      <SectionTitle
        id="news-heading"
        title="NEWS"
        width={{ mobile: "50.17vw", desktop: "15.67vw" }}
      >
        <RiseIn
          className="hidden desktop:block"
          watchId="news-track"
        >
          <Link
            className="group relative flex min-h-[44px] items-center border-b border-black font-bold tracking-[.12em] whitespace-nowrap text-black
              transition-[background-color] duration-200 ease-out hover:bg-lime/40 hover:duration-0 focus-visible:bg-lime/40 focus-visible:duration-0
              focus-visible:outline-black! motion-reduce:transition-none
              desktop:h-[2.71vw] desktop:min-w-[13.54vw] desktop:pr-[3.13vw] desktop:pl-[.83vw] desktop:text-[.94vw]"
            href={localePath(locale, newsPath)}
          >
            {dict.news.moreLink}
            <MdOutlineKeyboardArrowRight
              className="absolute top-1/2 -translate-y-1/2
                transition-[translate] duration-200 motion-reduce:transition-none
                desktop:right-[.83vw] desktop:h-[1.46vw] desktop:w-[1.46vw] desktop:group-hover:translate-x-[.21vw] desktop:group-focus-visible:translate-x-[.21vw]"
              aria-hidden="true"
            />
          </Link>
        </RiseIn>
      </SectionTitle>

      {/* カード一覧 */}
      <RiseIn watchId="news-track">
        <TopNewsCards
          dict={dict}
          newsItems={newsItems}
        />
      </RiseIn>

      {/* スマホのもっと見るボタン */}
      <RiseIn
        className="relative desktop:hidden"
        watchId="news-track"
      >
        <Link
          className="group relative mx-auto flex h-[12.31vw] min-h-[44px] w-[56.41vw] items-center border-b border-black pl-[4.1vw] text-[3.59vw] font-bold tracking-[.12em] whitespace-nowrap text-black
            transition-[background-color] duration-200 ease-out focus-visible:bg-lime/40 focus-visible:duration-0 focus-visible:outline-black!
            active:bg-lime/40 active:duration-0 motion-reduce:transition-none"
          href={localePath(locale, newsPath)}
        >
          {dict.news.moreLink}
          <MdOutlineKeyboardArrowRight
            className="absolute top-1/2 right-[4.1vw] h-[5.13vw] w-[5.13vw] -translate-y-1/2
              transition-[translate] duration-200 group-focus-visible:translate-x-[1.03vw] motion-reduce:transition-none"
            aria-hidden="true"
          />
        </Link>
      </RiseIn>

      {/* 下の区切り */}
      <PanelDivider color="paper" />
    </section>
  );
}
