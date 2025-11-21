import { Play, Plus, Check, ChevronDown } from 'lucide-react';
import { useMovieStore } from '../store/useMovieStore';
import type { Movie } from '../store/useMovieStore';

interface MovieCardProps {
  movie: Movie;
  onClick?: () => void;
}

export default function MovieCard({ movie, onClick }: MovieCardProps) {
  const { toggleFavorite, favorites } = useMovieStore();

  return (
    <div
      className="relative h-40 min-w-[240px] md:h-56 md:min-w-[340px] cursor-pointer overflow-hidden rounded-md group"
      onClick={onClick}
    >
      {/* Image */}
      <img
        src={movie.banner_url || movie.poster_url}
        alt={movie.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Content Overlay */}
      <div className="absolute inset-0 p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
        <div className="flex items-center gap-2 mb-3">
          <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition-colors shadow-lg">
            <Play className="w-5 h-5 text-black fill-black ml-0.5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(movie);
            }}
            className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-white hover:bg-white/10 transition-colors text-white"
          >
            {favorites.some(f => f.id === movie.id) ? (
              <Check className="w-5 h-5" />
            ) : (
              <Plus className="w-5 h-5" />
            )}
          </button>
          <button className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-white hover:bg-white/10 transition-colors text-white ml-auto">
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>

        <h3 className="text-white font-bold text-lg mb-1 drop-shadow-md">{movie.title}</h3>

        <div className="flex items-center gap-3 text-xs text-gray-200 font-medium mb-1">
          <span className="text-green-400 font-bold">{movie.rating ? Math.round(movie.rating * 10) : 0}% Relevante</span>
          <span className="border border-gray-400 px-1.5 rounded text-[10px]">16</span>
          <span>{movie.duration || 'N/A'}</span>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-300">
          {movie.genre ? (
            <span className="capitalize">{movie.genre.replace('-', ' ')}</span>
          ) : (
            <span>Gênero</span>
          )}
        </div>
      </div>
    </div>
  );
}
