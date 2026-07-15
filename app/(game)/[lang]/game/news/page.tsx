import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NewsCard from "@/components/game/NewsCard";
import PageHeading from "@/components/game/PageHeading";
import { getGameContent } from "@/lib/game/content";
import { getNewsList } from "@/lib/game/news";
import { gameSite } from "@/lib/game/site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata(
  props: PageProps<"/[lang]/game/news">,
): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);
  return { title: `${dict.sections.news.title} | ${gameSite.title}` };
}

// /[lang]/game/news：お知らせ一覧
export default async function NewsListPage(
  props: PageProps<"/[lang]/game/news">,
) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  const [dict, content] = await Promise.all([
    getDictionary(lang),
    getGameContent(lang),
  ]);
  const entries = getNewsList();

  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <PageHeading
        title={dict.sections.news.title}
        caption={dict.sections.news.caption}
      />

      <div className="mt-10">
        {entries.map((entry) => (
          <NewsCard
            key={entry.slug}
            locale={lang}
            entry={entry}
            content={content.news[entry.slug]}
            categoryLabel={dict.news.categories[entry.category]}
          />
        ))}
      </div>
    </div>
  );
}
