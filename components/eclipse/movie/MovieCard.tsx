import type { MovieContent } from "@/lib/eclipse/content/types";
import type { MovieEntry } from "@/lib/eclipse/movie/data";

// トップのMOVIEセクションと /eclipse/movie のギャラリーで共用
type Props = {
  entry: MovieEntry;
  content: MovieContent;
};

export default function MovieCard({ entry, content }: Props) {
  return (
    <article className="group flex flex-col border border-ink-200 transition-colors hover:border-primary-400">
      {/* サムネプレースホルダ（後で埋め込みプレイヤーに差し替え） */}
      <div className="relative flex aspect-video items-center justify-center bg-ink-100">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-primary-400 text-accent-600 transition-colors group-hover:border-primary-500 group-hover:text-accent-600">
          ▶
        </span>
        <span className="absolute bottom-2 end-2 bg-ink-50/80 px-2 py-0.5 text-xs text-ink-700">
          {entry.duration}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-ink-900">{content.title}</h3>
        <time
          dateTime={entry.publishedAt}
          className="mt-1 block text-xs text-ink-500"
        >
          {entry.publishedAt.replace(/-/g, ".")}
        </time>
      </div>
    </article>
  );
}
