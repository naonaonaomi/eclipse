import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNewsPost, getNewsSlugs } from "@/lib/game/news";

// ビルド時に全記事を静的生成する
export function generateStaticParams() {
  return getNewsSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/game/news/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getNewsPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} | ECLIPSE 公式サイト`,
    description: post.summary,
  };
}

// /game/news/[slug]：お知らせ詳細
export default async function NewsPostPage(props: PageProps<"/game/news/[slug]">) {
  const { slug } = await props.params;
  const post = getNewsPost(slug);

  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <div className="flex items-center gap-4">
        <time dateTime={post.publishedAt} className="text-sm text-zinc-500">
          {post.publishedAt.replace(/-/g, ".")}
        </time>
        <span className="border border-zinc-700 px-3 py-1 text-xs text-zinc-400">
          {post.category}
        </span>
      </div>

      <h1 className="mt-6 text-3xl font-bold leading-relaxed text-zinc-100">
        {post.title}
      </h1>

      <div className="mt-12 space-y-6 leading-loose text-zinc-400">
        {post.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <Link
        href="/game/news"
        className="mt-16 inline-block border border-zinc-700 px-8 py-3 text-sm text-zinc-300 transition-colors hover:border-zinc-400"
      >
        ← お知らせ一覧へ
      </Link>
    </article>
  );
}
