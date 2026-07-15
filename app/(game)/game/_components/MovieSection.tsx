import MovieCard from "@/components/game/MovieCard";
import SectionHeading from "@/components/game/SectionHeading";
import { getMovies } from "@/lib/game/movies";

// MOVIE：最新2本をピックアップしてギャラリーへ送る
export default function MovieSection() {
  const movies = getMovies(2);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        title="MOVIE"
        japanese="ムービー・ギャラリー"
        moreLink="/game/movie"
      />

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
