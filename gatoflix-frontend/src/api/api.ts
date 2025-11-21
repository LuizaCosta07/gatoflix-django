/**
 * Configuração do cliente HTTP Axios para comunicação com a API do backend.
 * 
 * Este arquivo configura:
 * - URL base da API (http://127.0.0.1:8000)
 * - Interceptor de requisições para autenticação JWT
 */

import axios from "axios";

/**
 * Instância do Axios configurada para a API do GatoFlix
 * Todas as requisições usarão a baseURL definida aqui
 */
const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

/**
 * Interceptor de requisições
 * Adiciona automaticamente o token JWT no header Authorization de todas as requisições
 * O token é recuperado do localStorage e enviado no formato "Bearer {token}"
 */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
