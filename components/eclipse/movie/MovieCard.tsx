import type { MovieContent } from "@/lib/eclipse/content/types";
import type { MovieEntry } from "@/lib/eclipse/movie/data";

// トップのMOVIEセクションと /eclipse/movie のギャラリーで共用
type Props = {
  entry: MovieEntry;
  content: MovieContent;
};

export default function MovieCard({ entry, content }: Props) {
  return (
    <article className="group flex flex-col border border-black/20 transition-colors hover:border-lime">
      {/* サムネプレースホルダ（後で埋め込みプレイヤーに差し替え） */}
      <div className="relative flex aspect-video items-center justify-center bg-black/4">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-lime text-purple transition-colors group-hover:border-lime group-hover:text-purple">
          ▶
        </span>
        <span className="absolute bottom-2 end-2 bg-white/80 px-2 py-0.5 text-xs text-black">
          {entry.duration}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-black">{content.title}</h3>
        <time
          dateTime={entry.publishedAt}
          className="mt-1 block text-xs text-black"
        >
          {entry.publishedAt.replace(/-/g, ".")}
        </time>
      </div>
    </article>
  );
}
