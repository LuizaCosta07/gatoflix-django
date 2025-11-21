/**
 * Componente principal da aplicação GatoFlix
 * 
 * Configura:
 * - Roteamento da aplicação (React Router)
 * - Layout global (Navbar + conteúdo)
 * - Validação de autenticação ao carregar
 */

import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  const { fetchUserDetails, checkAuth } = useAuthStore();

  // Valida autenticação ao carregar a aplicação
  useEffect(() => {
    if (checkAuth()) {
      // Se houver token, busca dados atualizados do usuário
      fetchUserDetails();
    }
  }, [fetchUserDetails, checkAuth]);

  return (
    <Router>
      <div className="bg-netflix-dark min-h-screen text-white font-sans antialiased selection:bg-netflix-red selection:text-white">
        {/* Barra de navegação presente em todas as páginas */}
        <Navbar />

        {/* Rotas da aplicação */}
        <Routes>
          <Route path="/" element={<Home type="all" />} />
          <Route path="/series" element={<Home type="series" />} />
          <Route path="/movies" element={<Home type="movie" />} />
          <Route path="/favorites" element={<Home type="favorites" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
}
