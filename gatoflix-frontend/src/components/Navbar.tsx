/**
 * Componente de navegação principal do GatoFlix
 * 
 * Funcionalidades:
 * - Logo e links de navegação
 * - Barra de busca expansível
 * - Informações do usuário logado
 * - Botão de logout
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Bell, User, Cat, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuthStore } from '../store/useAuthStore';
import { useMovieStore } from '../store/useMovieStore';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const { user, logout } = useAuthStore();
  const { setSearchQuery } = useMovieStore();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Atualiza a busca no store quando o input muda
  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    setSearchQuery(value);
  };

  // Limpa a busca
  const handleClearSearch = () => {
    setSearchInput('');
    setSearchQuery('');
    setShowSearch(false);
  };

  return (
    <nav
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300 px-4 md:px-16 py-4 flex items-center justify-between',
        isScrolled ? 'bg-netflix-dark/95 backdrop-blur-sm shadow-lg' : 'bg-gradient-to-b from-black/80 to-transparent'
      )}
    >
      {/* Logo e links de navegação */}
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform">
          <Cat className="w-8 h-8 text-netflix-red" />
          <span className="text-2xl font-bold text-netflix-red tracking-tighter">GatoFlix</span>
        </Link>

        <ul className="hidden md:flex gap-6 text-sm text-gray-300">
          <Link to="/" className="hover:text-white cursor-pointer transition-colors font-medium">Início</Link>
          <Link to="/series" className="hover:text-white cursor-pointer transition-colors">Séries</Link>
          <Link to="/movies" className="hover:text-white cursor-pointer transition-colors">Filmes</Link>
          <Link to="/favorites" className="hover:text-white cursor-pointer transition-colors">Minha Lista</Link>
        </ul>
      </div>

      {/* Barra de busca e ações do usuário */}
      <div className="flex items-center gap-6 text-white">
        {/* Barra de busca expansível */}
        <div className="flex items-center">
          {showSearch ? (
            <div className="flex items-center gap-2 bg-black/80 border border-white px-3 py-1.5 rounded animate-in slide-in-from-right duration-200">
              <Search className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Buscar filmes..."
                className="bg-transparent outline-none text-sm w-48 placeholder:text-gray-500"
                autoFocus
              />
              <X
                className="w-4 h-4 cursor-pointer hover:text-gray-300"
                onClick={handleClearSearch}
              />
            </div>
          ) : (
            <Search
              className="w-5 h-5 cursor-pointer hover:text-gray-300 transition-colors"
              onClick={() => setShowSearch(true)}
            />
          )}
        </div>

        <Bell className="w-5 h-5 cursor-pointer hover:text-gray-300 transition-colors" />

        {/* Informações do usuário */}
        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-300">Olá, {user.username}</span>
            <button
              onClick={logout}
              className="px-4 py-1.5 bg-netflix-red rounded text-sm font-medium hover:bg-red-700 transition-colors"
            >
              Sair
            </button>
          </div>
        ) : (
          <Link to="/login" className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center overflow-hidden border border-transparent group-hover:border-white transition-all">
              <User className="w-5 h-5" />
            </div>
          </Link>
        )}
      </div>
    </nav>
  );
}
