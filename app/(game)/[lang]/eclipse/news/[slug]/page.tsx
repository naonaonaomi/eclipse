import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGameContent } from "@/lib/eclipse/content";
import { getNewsEntry, getNewsSlugs } from "@/lib/eclipse/news/data";
import { gameSite } from "@/lib/eclipse/shared/site";
import { isLocale, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localePath } from "@/lib/i18n/routing";

// 全ロケール × 全記事をビルド時に静的生成する
export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getNewsSlugs().map((slug) => ({ lang, slug })),
  );
}

export async function generateMetadata(
  props: PageProps<"/[lang]/eclipse/news/[slug]">,
): Promise<Metadata> {
  const { lang, slug } = await props.params;
  if (!isLocale(lang)) return {};

  const content = await getGameContent(lang);
  const post = content.news[slug];
  if (!post) return {};

  return {
    title: `${post.title} | ${gameSite.title}`,
    description: post.summary,
  };
}

// /[lang]/eclipse/news/[slug]：お知らせ詳細
export default async function NewsPostPage(
  props: PageProps<"/[lang]/eclipse/news/[slug]">,
) {
  const { lang, slug } = await props.params;

  if (!isLocale(lang)) notFound();

  const entry = getNewsEntry(slug);
  if (!entry) notFound();

  const [dict, content] = await Promise.all([
    getDictionary(lang),
    getGameContent(lang),
  ]);
  const post = content.news[slug];

  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <div className="flex items-center gap-4">
        <time dateTime={entry.publishedAt} className="text-sm text-ink-500">
          {entry.publishedAt.replace(/-/g, ".")}
        </time>
        <span className="border border-ink-300 px-3 py-1 text-xs text-ink-600">
          {dict.news.categories[entry.category]}
        </span>
      </div>

      <h1 className="mt-6 text-3xl font-bold leading-relaxed text-ink-900">
        {post.title}
      </h1>

      <div className="mt-12 space-y-6 leading-loose text-ink-600">
        {post.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <Link
        href={localePath(lang, "/eclipse/news")}
        className="mt-16 inline-block border border-ink-300 px-8 py-3 text-sm text-ink-700 transition-colors hover:border-primary-400"
      >
        {dict.news.backToList}
      </Link>
    </article>
  );
}
