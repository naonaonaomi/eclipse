import Link from "next/link";
import type { NewsContent } from "@/lib/game/content/types";
import type { NewsEntry } from "@/lib/game/news";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";

// トップのNEWSセクションと /game/news の一覧で共用
type Props = {
  locale: Locale;
  entry: NewsEntry;
  content: NewsContent;
  categoryLabel: string;
};

export default function NewsCard({
  locale,
  entry,
  content,
  categoryLabel,
}: Props) {
  return (
    <Link
      href={localePath(locale, `/game/news/${entry.slug}`)}
      className="group flex flex-col gap-2 border-b border-zinc-800 py-5 transition-colors hover:border-zinc-600 sm:flex-row sm:items-center sm:gap-6"
    >
      <time
        dateTime={entry.publishedAt}
        className="shrink-0 text-sm text-zinc-500"
      >
        {entry.publishedAt.replace(/-/g, ".")}
      </time>
      <span className="w-fit shrink-0 border border-zinc-700 px-3 py-1 text-xs text-zinc-400">
        {categoryLabel}
      </span>
      <span className="text-zinc-200 transition-colors group-hover:text-white">
        {content.title}
      </span>
    </Link>
  );
}
