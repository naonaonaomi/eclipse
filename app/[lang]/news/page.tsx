import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { fillNewsDates, getNewsItems } from "@/lib/constants/news";
import { gameSite, newsPath } from "@/lib/constants/site";
import { isLocale, localeMeta } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { gamePageMetadata } from "@/lib/utils/metadata";
import News from "@/components/1_news/News";
import Footer from "@/components/footer/Footer";

export async function generateMetadata(
  props: PageProps<"/[lang]/news">,
): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);

  return gamePageMetadata({
    locale: lang,
    path: newsPath,
    pageTitle: dict.news.pageTitle,
    description: dict.meta.description,
    dict,
  });
}

// 架空ゲーム公式サイトのニュースページ
export default async function NewsPage(props: PageProps<"/[lang]/news">) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  await connection();
  const newsItems = getNewsItems();

  // 記事の文章に日付を入れる
  const news = { ...dict.news, items: fillNewsDates(dict.news.items, newsItems, localeMeta[lang].base) };

  return (
    <>
      {/* ページの見出し */}
      <h1 className="sr-only">{`${dict.news.pageTitle} | ${gameSite.title} ${dict.hero.subtitle}`}</h1>

      {/* 固定ヘッダーの高さ分の余白。PCではヒーローと同じ高さを確保する */}
      <div className="flex flex-col bg-black pt-[var(--header-height)] desktop:min-h-[var(--first-view-height)]">
        <News
          dict={{ news }}
          newsItems={newsItems}
        />
      </div>
      <Footer
        locale={lang}
        dict={{ footer: dict.footer, hero: dict.hero }}
      />
    </>
  );
}
