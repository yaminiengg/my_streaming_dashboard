"use client";

import { Movie } from "@/types/movie";
import MovieCard from "./MovieCard";

export default function MovieRow({
  movies,
  categoryTitle,
}: {
  movies: Movie[];
  categoryTitle: string;
}) {
  return (
    <section className="px-4 mt-8">
      <h2 className="text-xl font-semibold text-white mb-3">
        {categoryTitle}
      </h2>

      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
