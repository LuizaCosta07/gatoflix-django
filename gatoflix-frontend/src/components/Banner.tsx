import { useEffect, useState } from "react";
import { getMovies } from "../api/movies";

export default function Banner() {
  const [movie, setMovie] = useState<any>(null);

  useEffect(() => {
    getMovies().then((movies) => {
      if (movies && movies.length > 0) {
        setMovie(movies[0]); // Primeiro filme como destaque
      }
    });
  }, []);

  if (!movie)
    return <div className="h-[60vh] w-full bg-black animate-pulse"></div>;

  return (
    <div className="relative h-[70vh] w-full text-white">
      <img
        className="absolute inset-0 h-full w-full object-cover z-0 brightness-75"
        src={movie.poster_url}   // <<< CORRIGIDO
        alt={movie.title}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black z-10" />

      <div className="absolute inset-0 z-20 flex flex-col justify-center px-10 max-w-2xl">
        <h1 className="text-6xl font-extrabold drop-shadow-xl">{movie.title}</h1>
        <p className="mt-4 text-lg drop-shadow-md">{movie.description}</p>

        <div className="mt-6 flex gap-4">
          <button className="bg-white text-black px-6 py-2 rounded font-semibold">
            ▶ Assistir
          </button>

          <button className="bg-gray-700 px-6 py-2 rounded font-semibold">
            ℹ Mais informações
          </button>
        </div>
      </div>
    </div>
  );
}
