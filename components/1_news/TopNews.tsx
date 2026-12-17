// TOPページのNEWSセクション。最新ニュースを横スクロールのカードで見せる

import CornerBrackets from "@/components/common/decorations/CornerBrackets";
import PanelDivider from "@/components/common/decorations/PanelDivider";
import RiseIn from "@/components/common/section/RiseIn";
import SectionTitle from "@/components/common/section/SectionTitle";
import type { NewsItem } from "@/lib/constants/news";
import { newsPath } from "@/lib/constants/site";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import MoreLink from "./parts/MoreLink";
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
          <MoreLink
            href={localePath(locale, newsPath)}
            label={dict.news.moreLink}
          />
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
        className="relative mt-[6.15vw] desktop:hidden"
        watchId="news-track"
      >
        <MoreLink
          href={localePath(locale, newsPath)}
          label={dict.news.moreLink}
        />
      </RiseIn>

      {/* 下の区切り */}
      <PanelDivider color="paper" />
    </section>
  );
}
