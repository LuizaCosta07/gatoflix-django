import { Play, Info } from 'lucide-react';
import { useMovieStore } from '../store/useMovieStore';

export default function Hero() {
    const { featuredMovie } = useMovieStore();

    if (!featuredMovie) return null;

    return (
        <div className="relative h-[80vh] w-full">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={featuredMovie.banner_url || featuredMovie.poster_url}
                    alt={featuredMovie.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-netflix-dark via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-netflix-dark via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-netflix-dark to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-end h-full px-4 md:px-16 max-w-3xl gap-6 pb-20 pt-32">
                <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg">
                    {featuredMovie.title}
                </h1>

                <div className="flex items-center gap-4 text-white font-medium text-lg">
                    {featuredMovie.rating > 0 && (
                        <span className="text-green-400">{Math.round(featuredMovie.rating * 10)}% Relevante</span>
                    )}
                    {featuredMovie.year && <span>{featuredMovie.year}</span>}
                    {featuredMovie.duration && <span>{featuredMovie.duration}</span>}
                </div>

                <p className="text-lg text-gray-200 drop-shadow-md line-clamp-3">
                    {featuredMovie.description}
                </p>

                <div className="flex items-center gap-4 mt-4">
                    <button className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded font-bold hover:bg-opacity-90 transition-all text-lg">
                        <Play className="w-6 h-6 fill-black" />
                        Assistir
                    </button>
                    <button className="flex items-center gap-2 bg-gray-500/70 text-white px-8 py-3 rounded font-bold hover:bg-gray-500/50 transition-all text-lg backdrop-blur-sm">
                        <Info className="w-6 h-6" />
                        Mais Informações
                    </button>
                </div>
            </div>
        </div>
    );
}
