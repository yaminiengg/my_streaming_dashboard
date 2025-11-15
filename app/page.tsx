import { fetchMovies } from "@/lib/tmdb";
import HeroBanner from "./components/HeroBanner";
import MovieRow from "./components/MovieRow";

export default async function HomePage() {
  const data = await fetchMovies();
  const movies = data.results;

  return (
    <div>
      <HeroBanner movie={movies[0]} />

      <MovieRow movies={movies} categoryTitle="Popular Movies" />
      <MovieRow
        movies={[...movies].sort(() => 0.5 - Math.random())}
        categoryTitle="Trending Now"
      />
      <MovieRow
        movies={[...movies].reverse()}
        categoryTitle="Top Rated Picks"
      />
    </div>
  );
}
