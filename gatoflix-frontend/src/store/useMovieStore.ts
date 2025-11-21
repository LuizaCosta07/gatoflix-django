/**
 * Store Zustand para gerenciamento de filmes e favoritos
 * 
 * Gerencia:
 * - Lista de filmes
 * - Filme em destaque (hero)
 * - Favoritos do usuário
 * - Busca e filtros
 */

import { create } from 'zustand';
import api from '../api/api';

/**
 * Interface que define a estrutura de um filme
 */
export interface Movie {
    id: number;
    title: string;
    description: string;
    year: number;
    genre: string;
    category: string; // 'movie' ou 'series'
    poster_url: string;
    banner_url: string;
    video_url: string;
    duration: string;
    rating: number;
    cast: string;
}

/**
 * Interface que define o estado e ações do store de filmes
 */
interface MovieStore {
    movies: Movie[];
    featuredMovie: Movie | null;
    favorites: Movie[];
    isLoading: boolean;
    searchQuery: string;
    fetchMovies: () => Promise<void>;
    fetchMovieById: (id: number) => Promise<Movie | null>;
    toggleFavorite: (movie: Movie) => Promise<void>;
    setSearchQuery: (query: string) => void;
    getFilteredMovies: () => Movie[];
}

export const useMovieStore = create<MovieStore>((set, get) => ({
    // Estado inicial
    movies: [],
    featuredMovie: null,
    favorites: [],
    isLoading: false,
    searchQuery: '',

    /**
     * Busca todos os filmes da API
     * Também busca os favoritos do usuário se estiver logado
     */
    fetchMovies: async () => {
        set({ isLoading: true });
        try {
            // Always fetch movies
            const moviesRes = await api.get('/movies/');
            const movies = moviesRes.data.results || moviesRes.data;

            // Only fetch favorites if user is logged in (has token)
            const token = localStorage.getItem('token');
            let favorites: Movie[] = [];

            if (token) {
                try {
                    const favoritesRes = await api.get('/favorites/');
                    favorites = favoritesRes.data.map((fav: any) => fav.movie);
                } catch (favError) {
                    // Ignore favorites fetch errors (e.g., 401 if token expired)
                    console.log('Could not fetch favorites, user may not be authenticated');
                }
            }

            // Select a random movie as featured
            const randomMovie = movies[Math.floor(Math.random() * movies.length)];
            set({ movies, favorites, featuredMovie: randomMovie, isLoading: false });
        } catch (error) {
            console.error('Failed to fetch movies:', error);
            set({ isLoading: false });
        }
    },

    /**
     * Adiciona ou remove um filme dos favoritos
     * Usa atualização otimista (atualiza UI antes da resposta da API)
     * @param movie - Filme a ser adicionado/removido dos favoritos
     */
    toggleFavorite: async (movie) => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Você precisa estar logado para adicionar favoritos!');
            return;
        }

        const { favorites } = get();
        const isFavorite = favorites.some((fav) => fav.id === movie.id);

        // Atualização otimista: atualiza a UI imediatamente
        if (isFavorite) {
            set({ favorites: favorites.filter((fav) => fav.id !== movie.id) });
            try {
                await api.delete(`/favorites/${movie.id}/remove/`);
            } catch (error: any) {
                // Reverte a mudança em caso de erro
                set({ favorites: [...favorites, movie] });
                console.error('Failed to remove favorite:', error);
                const errorMsg = error.response?.data?.detail || 'Erro ao remover dos favoritos';
                alert(errorMsg);
            }
        } else {
            set({ favorites: [...favorites, movie] });
            try {
                await api.post(`/favorites/${movie.id}/add/`);
            } catch (error: any) {
                // Reverte a mudança em caso de erro
                set({ favorites: favorites.filter((fav) => fav.id !== movie.id) });
                console.error('Failed to add favorite:', error);
                const errorMsg = error.response?.data?.detail || 'Erro ao adicionar aos favoritos';
                alert(errorMsg);
            }
        }
    },

    /**
     * Busca os detalhes de um filme específico por ID
     * @param id - ID do filme
     * @returns Dados do filme ou null se não encontrado
     */
    fetchMovieById: async (id: number) => {
        try {
            const response = await api.get(`/movies/${id}/`);
            return response.data;
        } catch (error) {
            console.error('Failed to fetch movie details:', error);
            return null;
        }
    },

    /**
     * Define o termo de busca
     * @param query - Termo de busca
     */
    setSearchQuery: (query: string) => {
        set({ searchQuery: query });
    },

    /**
     * Retorna a lista de filmes filtrada pela busca
     * Filtra por título (case-insensitive)
     * @returns Lista de filmes filtrados
     */
    getFilteredMovies: () => {
        const { movies, searchQuery } = get();
        if (!searchQuery) return movies;

        const query = searchQuery.toLowerCase();
        return movies.filter(movie =>
            movie.title.toLowerCase().includes(query) ||
            movie.description.toLowerCase().includes(query) ||
            movie.genre.toLowerCase().includes(query)
        );
    },
}));
