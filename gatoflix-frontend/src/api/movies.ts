import api from "./api";

// Buscar todos os filmes (com paginação)
export async function getMovies() {
  const response = await api.get("/movies/");
  return response.data.results;  // ← CORRIGIDO
}

// Buscar um filme específico
export async function getMovie(id: number) {
  const response = await api.get(`/movies/${id}/`);
  return response.data;
}

// Buscar filmes com pesquisa (title / description)
export async function searchMovies(query: string) {
  const response = await api.get(`/movies/`, {
    params: { search: query },
  });
  return response.data.results;  // ← CORRIGIDO
}

// Buscar filmes por categoria (popular, recomendados, ação...)
export async function getMoviesByCategory(category: string) {
  const response = await api.get(`/movies/`, {
    params: { category },
  });
  return response.data.results;  // ← CORRIGIDO
}

// Escolher um filme aleatório (para o banner)
export async function getRandomMovie() {
  const movies = await getMovies();

  if (!movies || movies.length === 0) return null;

  const random = Math.floor(Math.random() * movies.length);
  return movies[random];
}
