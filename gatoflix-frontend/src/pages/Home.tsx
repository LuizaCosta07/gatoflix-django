/**
 * Página principal do GatoFlix
 * 
 * Exibe:
 * - Hero com filme em destaque
 * - Filmes organizados por gênero
 * - Modal de detalhes do filme
 * - Filtragem por tipo (movie/series/favorites/all)
 * - Busca de filmes
 */

import { useEffect, useState } from 'react';
import { useMovieStore } from '../store/useMovieStore';
import type { Movie } from '../store/useMovieStore';
import Hero from '../components/Hero';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';

interface HomeProps {
  type?: 'movie' | 'series' | 'favorites' | 'all';
}

export default function Home({ type }: HomeProps) {
  const { favorites, fetchMovies, isLoading, getFilteredMovies } = useMovieStore();
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-netflix-dark text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-netflix-red"></div>
      </div>
    );
  }

  // Obtém filmes filtrados pela busca
  const filteredMovies = getFilteredMovies();

  // Aplica filtro por tipo (movie/series/favorites/all)
  let displayedMovies = filteredMovies;
  if (type === 'favorites') {
    displayedMovies = favorites;
  } else if (type && type !== 'all') {
    displayedMovies = filteredMovies.filter(m => m.category === type);
  }

  // Agrupa filmes por gênero para exibir em linhas
  const genres = [...new Set(displayedMovies.map(m => m.genre))];

  return (
    <div className="bg-netflix-dark min-h-screen pb-20">
      <Hero />

      <div className="relative z-20 -mt-20 pl-4 md:pl-16 space-y-12">
        {genres.filter(g => g).map((genre) => (
          <div key={genre} className="space-y-4 group">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-200 hover:text-white transition-colors cursor-pointer flex items-center gap-2">
              {genre}
              <span className="text-sm text-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-[-10px] group-hover:translate-x-0">Ver tudo &gt;</span>
            </h2>

            <div className="flex gap-4 overflow-x-auto pb-8 scrollbar-hide">
              {displayedMovies
                .filter(m => m.genre === genre)
                .map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onClick={() => setSelectedMovie(movie)}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}
