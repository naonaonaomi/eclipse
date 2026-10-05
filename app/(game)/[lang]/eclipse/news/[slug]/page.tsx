import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NewsDetail from "@/components/eclipse/news/NewsDetail";
import { newsItems } from "@/lib/constants/eclipse-news";
import { gameSite } from "@/lib/constants/eclipse-site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

// 記事の数だけ詳細ページをビルド時に生成する
export function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata(
  props: PageProps<"/[lang]/eclipse/news/[slug]">,
): Promise<Metadata> {
  const { lang, slug } = await props.params;
  const item = newsItems.find((news) => news.slug === slug);
  if (!isLocale(lang) || !item) return {};

  const dict = await getDictionary(lang);

  return {
    title: `${dict.news.items[item.slug].title} | ${gameSite.title}`,
  };
}

// ニュース記事の詳細ページ。slug に合う記事がなければ 404 にする
export default async function NewsPostPage(
  props: PageProps<"/[lang]/eclipse/news/[slug]">,
) {
  const { lang, slug } = await props.params;
  const item = newsItems.find((news) => news.slug === slug);

  if (!isLocale(lang) || !item) notFound();

  const dict = await getDictionary(lang);

  return <NewsDetail locale={lang} dict={dict} item={item} />;
}
