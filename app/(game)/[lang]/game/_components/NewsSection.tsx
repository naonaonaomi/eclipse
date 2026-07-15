import NewsCard from "@/components/game/NewsCard";
import SectionHeading from "@/components/game/SectionHeading";
import type { GameContent } from "@/lib/game/content/types";
import { getNewsList } from "@/lib/game/news";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";
import type { Dictionary } from "@/lib/i18n/types";

// NEWS：最新3件だけ見せて残りは一覧へ
type Props = {
  locale: Locale;
  dict: Dictionary;
  content: GameContent;
};

export default function NewsSection({ locale, dict, content }: Props) {
  const entries = getNewsList(3);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        title={dict.sections.news.title}
        caption={dict.sections.news.caption}
        moreLink={localePath(locale, "/game/news")}
        moreLabel={dict.common.more}
      />

      <div className="mt-4">
        {entries.map((entry) => (
          <NewsCard
            key={entry.slug}
            locale={locale}
            entry={entry}
            content={content.news[entry.slug]}
            categoryLabel={dict.news.categories[entry.category]}
          />
        ))}
      </div>
    </section>
  );
}
