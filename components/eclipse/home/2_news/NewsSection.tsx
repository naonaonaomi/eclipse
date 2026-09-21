import NewsCard from "@/components/eclipse/news/NewsCard";
import SectionHeading from "@/components/eclipse/SectionHeading";
import type { GameContent } from "@/lib/eclipse/content/types";
import { getNewsList } from "@/lib/eclipse/news/data";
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
        moreLink={localePath(locale, "/eclipse/news")}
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
