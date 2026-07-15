import Link from "next/link";
import type { NewsPost } from "@/lib/game/news";

// トップのNEWSセクションと /game/news の一覧で共用
type Props = {
  post: NewsPost;
};

export default function NewsCard({ post }: Props) {
  return (
    <Link
      href={`/game/news/${post.slug}`}
      className="group flex flex-col gap-2 border-b border-zinc-800 py-5 transition-colors hover:border-zinc-600 sm:flex-row sm:items-center sm:gap-6"
    >
      <time
        dateTime={post.publishedAt}
        className="shrink-0 text-sm text-zinc-500"
      >
        {post.publishedAt.replace(/-/g, ".")}
      </time>
      <span className="w-fit shrink-0 border border-zinc-700 px-3 py-1 text-xs text-zinc-400">
        {post.category}
      </span>
      <span className="text-zinc-200 transition-colors group-hover:text-white">
        {post.title}
      </span>
    </Link>
  );
}
