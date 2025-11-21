# 🎨 GatoFlix Frontend

Frontend moderno e responsivo para a plataforma GatoFlix, construído com React, TypeScript, Vite e TailwindCSS.

![GatoFlix Preview](https://placekitten.com/1200/600)

---

## 🚀 Tecnologias

- **React 18** - Biblioteca UI
- **TypeScript** - Type-safety
- **Vite** - Build tool ultra-rápido
- **TailwindCSS** - Utility-first CSS
- **Framer Motion** - Animações fluidas
- **Zustand** - State management
- **Axios** - HTTP client
- **Lucide React** - Ícones modernos

---

## 📦 Instalação

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Setup

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

---

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do frontend:

```env
VITE_API_URL=http://localhost:8000
```

Para produção, aponte para a URL do seu backend:

```env
VITE_API_URL=https://seu-backend.onrender.com
```

---

## 📁 Estrutura do Projeto

```
frontend/
├── src/
│   ├── api/              # Configuração Axios e endpoints
│   │   └── api.ts        # Cliente HTTP
│   ├── components/       # Componentes reutilizáveis
│   │   ├── Hero.tsx      # Seção hero com filme destaque
│   │   ├── MovieCard.tsx # Card de filme com hover
│   │   ├── MovieModal.tsx# Modal de detalhes
│   │   ├── Navbar.tsx    # Barra de navegação
│   │   └── ...
│   ├── pages/            # Páginas da aplicação
│   │   ├── Home.tsx      # Página inicial
│   │   ├── Login.tsx     # Login
│   │   ├── Register.tsx  # Registro
│   │   └── Favorites.tsx # Favoritos do usuário
│   ├── store/            # Zustand stores
│   │   ├── useAuthStore.ts   # Estado de autenticação
│   │   └── useMovieStore.ts  # Estado de filmes
│   ├── App.tsx           # Componente principal
│   ├── main.tsx          # Entry point
│   └── App.css           # Estilos globais
├── public/               # Arquivos estáticos
├── index.html            # HTML principal
├── vite.config.ts        # Configuração Vite
├── tailwind.config.js    # Configuração TailwindCSS
├── tsconfig.json         # Configuração TypeScript
└── package.json          # Dependências
```

---

## 🎨 Componentes Principais

### Hero
Seção de destaque com filme principal, gradiente e botões de ação.

### MovieCard
Card interativo com:
- Poster do filme
- Hover effect com escala
- Botão de favoritar
- Click para abrir modal

### MovieModal
Modal de detalhes com:
- Informações completas do filme
- Botão de play
- Adicionar/remover favoritos
- Animação de entrada/saída

### Navbar
Barra de navegação com:
- Logo GatoFlix
- Links de navegação
- Busca em tempo real
- Filtros (gênero, ano)
- Avatar do usuário

---

## 🎯 Funcionalidades

- ✅ **Autenticação JWT** com persistência
- ✅ **Hero Section** com filme em destaque
- ✅ **Grid de Filmes** responsivo
- ✅ **Busca em Tempo Real**
- ✅ **Filtros** por gênero e ano
- ✅ **Sistema de Favoritos**
- ✅ **Modal de Detalhes**
- ✅ **Animações Fluidas** com Framer Motion
- ✅ **Dark Mode** premium
- ✅ **Responsive Design**

---

## 🎨 Design System

### Cores Principais

```css
/* Gradientes */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
background: linear-gradient(to right, #1a1a2e, #16213e);

/* Acentos */
--purple: #8b5cf6
--pink: #ec4899
--blue: #3b82f6
```

### Animações

Todas as animações usam Framer Motion:
- Fade in/out
- Scale on hover
- Slide transitions
- Stagger children

---

## 🔌 Integração com Backend

O frontend se comunica com o backend Django via API REST:

```typescript
// Exemplo de chamada
import api from './api/api';

// Login
const response = await api.post('/auth/login/', {
  username: 'usuario',
  password: 'senha123'
});

// Listar filmes
const movies = await api.get('/movies/');

// Adicionar favorito (com autenticação)
await api.post(`/favorites/${movieId}/add/`);
```

---

## 🚀 Deploy

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build
npm run build

# Deploy pasta dist/
```

### Configuração de Deploy

- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variables**: `VITE_API_URL`

---

## 🐛 Troubleshooting

### Erro de CORS
- Verifique se o backend está configurado com `CORS_ALLOWED_ORIGINS`
- Confirme que `VITE_API_URL` está correto

### Autenticação não persiste
- Verifique se o token está sendo salvo no localStorage
- Confirme que o backend retorna tokens válidos

### Imagens não carregam
- Verifique URLs dos posters no backend
- Confirme que placekitten.com está acessível

---

## 📝 Scripts Disponíveis

```bash
npm run dev          # Servidor de desenvolvimento
npm run build        # Build para produção
npm run preview      # Preview do build
npm run lint         # Executar ESLint
```

---

## 🤝 Contribuindo

1. Faça fork do projeto
2. Crie uma branch (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](../LICENSE) para mais detalhes.

---

**🐾 Desenvolvido com ❤️ para amantes de gatos**

*Interface moderna, fluida e responsiva para a melhor experiência de streaming felino!* 🎬🐱
