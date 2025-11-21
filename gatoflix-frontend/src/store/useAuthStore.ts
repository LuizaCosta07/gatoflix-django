/**
 * Store Zustand para gerenciamento de autenticação
 * 
 * Gerencia o estado de autenticação do usuário, incluindo:
 * - Dados do usuário logado
 * - Token JWT
 * - Estados de loading e erro
 * - Funções de login, registro e logout
 */

import { create } from 'zustand';
import api from '../api/api';

/**
 * Interface que define a estrutura dos dados do usuário
 */
interface User {
    id: number;
    username: string;
    email: string;
}

/**
 * Interface que define o estado e ações do store de autenticação
 */
interface AuthState {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    error: string | null;
    login: (username: string, password: string) => Promise<void>;
    register: (username: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    fetchUserDetails: () => Promise<void>;
    checkAuth: () => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    // Estado inicial carregado do localStorage
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token'),
    isLoading: false,
    error: null,

    /**
     * Realiza login do usuário
     * @param username - Nome de usuário
     * @param password - Senha
     * @throws Erro se as credenciais forem inválidas
     */
    login: async (username, password) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.post('/auth/login/', { username, password });
            const { user, access } = response.data;

            // Salva token e dados do usuário no localStorage
            localStorage.setItem('token', access);
            localStorage.setItem('user', JSON.stringify(user));

            set({ user, token: access, isLoading: false });
        } catch (error) {
            set({ error: 'Login failed', isLoading: false });
            throw error;
        }
    },

    /**
     * Registra um novo usuário
     * @param username - Nome de usuário
     * @param email - Email do usuário
     * @param password - Senha
     * @throws Erro se o registro falhar
     */
    register: async (username, email, password) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.post('/auth/register/', { username, email, password });
            const { user, access } = response.data;

            // Salva token e dados do usuário no localStorage
            localStorage.setItem('token', access);
            localStorage.setItem('user', JSON.stringify(user));

            set({ user, token: access, isLoading: false });
        } catch (error) {
            set({ error: 'Registration failed', isLoading: false });
            throw error;
        }
    },

    /**
     * Busca os dados atualizados do usuário logado
     * Usa o endpoint /auth/me/ para validar o token e obter informações atualizadas
     */
    fetchUserDetails: async () => {
        const token = get().token;
        if (!token) return;

        try {
            const response = await api.get('/auth/me/');
            const user = response.data;

            // Atualiza os dados do usuário no localStorage e no estado
            localStorage.setItem('user', JSON.stringify(user));
            set({ user });
        } catch (error) {
            console.error('Failed to fetch user details:', error);
            // Se o token for inválido, faz logout
            get().logout();
        }
    },

    /**
     * Verifica se o usuário está autenticado
     * @returns true se houver um token válido, false caso contrário
     */
    checkAuth: () => {
        const token = get().token;
        return !!token;
    },

    /**
     * Realiza logout do usuário
     * Remove token e dados do usuário do localStorage e limpa o estado
     */
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        set({ user: null, token: null });
    },
}));
