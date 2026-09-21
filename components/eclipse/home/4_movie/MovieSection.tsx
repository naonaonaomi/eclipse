import MovieCard from "@/components/eclipse/movie/MovieCard";
import SectionHeading from "@/components/eclipse/SectionHeading";
import type { GameContent } from "@/lib/eclipse/content/types";
import { getMovies } from "@/lib/eclipse/movie/data";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";
import type { Dictionary } from "@/lib/i18n/types";

// MOVIE：最新2本をピックアップしてギャラリーへ送る
type Props = {
  locale: Locale;
  dict: Dictionary;
  content: GameContent;
};

export default function MovieSection({ locale, dict, content }: Props) {
  const entries = getMovies(2);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        title={dict.sections.movie.title}
        caption={dict.sections.movie.caption}
        moreLink={localePath(locale, "/eclipse/movie")}
        moreLabel={dict.common.more}
      />

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {entries.map((entry) => (
          <MovieCard
            key={entry.id}
            entry={entry}
            content={content.movies[entry.id]}
          />
        ))}
      </div>
    </section>
  );
}
