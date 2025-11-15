import { fetchMovieById } from "@/lib/tmdb";
import Image from "next/image";

export default async function MovieDetail({
  params,
}: {
  params: { id: string };
}) {
  const movie = await fetchMovieById(params.id);

  return (
    <div className="p-6">
      <Image
        src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
        alt={movie.title}
        width={400}
        height={600}
        className="rounded-lg"
      />

      <h1 className="text-4xl font-bold mt-6">{movie.title}</h1>
      <p className="mt-4 max-w-2xl">{movie.overview}</p>

      <p className="mt-4 text-gray-300">
        Release Date: {movie.release_date}
      </p>
    </div>
  );
}
