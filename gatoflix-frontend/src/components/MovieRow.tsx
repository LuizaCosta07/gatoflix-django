import { useEffect, useState } from "react";
import { getMovies } from "../api/movies";

export default function MovieRow({ title }: { title: string }) {
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    getMovies().then((list) => {
      setMovies(list); // list já é o array correto
    });
  }, []);

  return (
    <div className="px-6 mt-10">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>

      <div className="flex gap-4 overflow-x-scroll scrollbar-hide">
        {movies.map((movie) => (
          <div key={movie.id} className="w-40 flex-shrink-0">
            <img
              src={movie.poster_url}   // ← CORRIGIDO
              className="rounded-lg w-full object-cover"
              alt={movie.title}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
