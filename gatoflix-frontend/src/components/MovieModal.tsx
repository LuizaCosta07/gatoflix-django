import { X, Play, Plus, ThumbsUp, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Movie } from '../store/useMovieStore';

interface MovieModalProps {
    movie: Movie | null;
    onClose: () => void;
}

export default function MovieModal({ movie, onClose }: MovieModalProps) {
    if (!movie) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-6">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative w-full max-w-4xl bg-[#181818] rounded-lg shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto scrollbar-hide"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#181818] flex items-center justify-center hover:bg-[#2a2a2a] transition-colors"
                    >
                        <X className="w-6 h-6 text-white" />
                    </button>

                    <div className="relative h-[400px] md:h-[500px]">
                        <img
                            src={movie.banner_url || movie.poster_url}
                            alt={movie.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />

                        <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
                                {movie.title}
                            </h2>

                            <div className="flex items-center gap-4 mb-6">
                                <button className="flex items-center gap-2 bg-white text-black px-8 py-2.5 rounded font-bold hover:bg-gray-200 transition-colors">
                                    <Play className="w-6 h-6 fill-black" />
                                    Assistir
                                </button>
                                <button className="w-10 h-10 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white text-white transition-colors bg-black/20 backdrop-blur-sm">
                                    <Plus className="w-5 h-5" />
                                </button>
                                <button className="w-10 h-10 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white text-white transition-colors bg-black/20 backdrop-blur-sm">
                                    <ThumbsUp className="w-5 h-5" />
                                </button>
                                <button className="w-10 h-10 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white text-white transition-colors ml-auto bg-black/20 backdrop-blur-sm">
                                    <Volume2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 md:p-12 grid md:grid-cols-[2fr,1fr] gap-8">
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-white font-medium">
                                <span className="text-green-400 font-bold">{movie.rating ? Math.round(movie.rating * 10) : 0}% Relevante</span>
                                <span>{movie.year || 'Ano desconhecido'}</span>
                                <span className="border border-gray-500 px-1.5 rounded text-xs">16</span>
                                <span>{movie.duration || 'Duração desconhecida'}</span>
                            </div>

                            <p className="text-lg text-white leading-relaxed">
                                {movie.description}
                            </p>
                        </div>

                        <div className="space-y-4 text-sm">
                            <div>
                                <span className="text-gray-500 block mb-1">Elenco:</span>
                                <span className="text-white">{movie.cast || 'Não informado'}</span>
                            </div>
                            <div>
                                <span className="text-gray-500 block mb-1">Gêneros:</span>
                                <span className="text-white capitalize">{movie.genre ? movie.genre.replace('-', ' ') : 'Não informado'}</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
