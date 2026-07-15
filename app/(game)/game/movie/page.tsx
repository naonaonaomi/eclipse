import type { Metadata } from "next";
import MovieCard from "@/components/game/MovieCard";
import PageHeading from "@/components/game/PageHeading";
import { getMovies } from "@/lib/game/movies";

export const metadata: Metadata = {
  title: "MOVIE | ECLIPSE 公式サイト",
  description: "ECLIPSE のPV・ムービーギャラリー。",
};

// /game/movie：ムービーギャラリー
export default function MoviePage() {
  const movies = getMovies();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading title="MOVIE" japanese="ムービー・ギャラリー" />

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
