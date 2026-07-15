import type { MovieContent } from "@/lib/game/content/types";
import type { MovieEntry } from "@/lib/game/movies";

// トップのMOVIEセクションと /game/movie のギャラリーで共用
type Props = {
  entry: MovieEntry;
  content: MovieContent;
};

export default function MovieCard({ entry, content }: Props) {
  return (
    <article className="group flex flex-col border border-zinc-800 transition-colors hover:border-zinc-600">
      {/* サムネプレースホルダ（後で埋め込みプレイヤーに差し替え） */}
      <div className="relative flex aspect-video items-center justify-center bg-zinc-900">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-zinc-600 text-zinc-400 transition-colors group-hover:border-zinc-300 group-hover:text-zinc-100">
          ▶
        </span>
        <span className="absolute bottom-2 end-2 bg-zinc-950/80 px-2 py-0.5 text-xs text-zinc-300">
          {entry.duration}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-zinc-100">{content.title}</h3>
        <time
          dateTime={entry.publishedAt}
          className="mt-1 block text-xs text-zinc-500"
        >
          {entry.publishedAt.replace(/-/g, ".")}
        </time>
      </div>
    </article>
  );
}
