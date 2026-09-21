import Link from "next/link";
import type { NewsContent } from "@/lib/eclipse/content/types";
import type { NewsEntry } from "@/lib/eclipse/news/data";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";

// トップのNEWSセクションと /eclipse/news の一覧で共用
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
      href={localePath(locale, `/eclipse/news/${entry.slug}`)}
      className="group flex flex-col gap-2 border-b border-ink-200 py-5 transition-colors hover:border-primary-400 sm:flex-row sm:items-center sm:gap-6"
    >
      <time
        dateTime={entry.publishedAt}
        className="shrink-0 text-sm text-ink-500"
      >
        {entry.publishedAt.replace(/-/g, ".")}
      </time>
      <span className="w-fit shrink-0 border border-ink-300 px-3 py-1 text-xs text-ink-600">
        {categoryLabel}
      </span>
      <span className="text-ink-800 transition-colors group-hover:text-accent-600">
        {content.title}
      </span>
    </Link>
  );
}
