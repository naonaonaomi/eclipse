import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MovieCard from "@/components/eclipse/movie/MovieCard";
import PageHeading from "@/components/eclipse/PageHeading";
import { getGameContent } from "@/lib/eclipse/content";
import { getMovies } from "@/lib/eclipse/movie/data";
import { gameSite } from "@/lib/eclipse/shared/site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata(
  props: PageProps<"/[lang]/eclipse/movie">,
): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);
  return { title: `${dict.sections.movie.title} | ${gameSite.title}` };
}

// /[lang]/eclipse/movie：ムービーギャラリー
export default async function MoviePage(
  props: PageProps<"/[lang]/eclipse/movie">,
) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  const [dict, content] = await Promise.all([
    getDictionary(lang),
    getGameContent(lang),
  ]);
  const entries = getMovies();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading
        title={dict.sections.movie.title}
        caption={dict.sections.movie.caption}
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {entries.map((entry) => (
          <MovieCard
            key={entry.id}
            entry={entry}
            content={content.movies[entry.id]}
          />
        ))}
      </div>
    </div>
  );
}
