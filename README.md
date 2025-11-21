# 🐾 GatoFlix - Plataforma de Streaming para Gatos

![GatoFlix Banner](https://placekitten.com/1200/300)

**GatoFlix** é uma plataforma de streaming completa e temática de gatos, construída com Django REST Framework (backend) e React + TypeScript (frontend). O projeto oferece autenticação JWT, sistema de favoritos, filtros avançados e uma interface moderna inspirada na Netflix.

---

## 📁 Estrutura do Projeto

Este é um monorepo contendo backend e frontend separados:

```
gatoflix/
├── backend/          # Django REST API
│   ├── gatoflix/     # Configurações Django
│   ├── movies/       # App de filmes
│   ├── accounts/     # Autenticação
│   ├── favorites/    # Sistema de favoritos
│   └── README.md     # Documentação do backend
│
└── frontend/         # React + TypeScript + Vite
    ├── src/          # Código-fonte
    ├── public/       # Arquivos estáticos
    └── README.md     # Documentação do frontend
```

---

## 🚀 Quick Start

### Pré-requisitos

- **Python 3.10+** (para backend)
- **Node.js 18+** e **npm** (para frontend)
- **Git**

### 1️⃣ Clone o Repositório

```bash
git clone https://github.com/seu-usuario/gatoflix.git
cd gatoflix
```

### 2️⃣ Configure o Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows
# source .venv/bin/activate     # Linux/macOS

pip install -r requirements.txt
python manage.py migrate
python manage.py seed_cats      # Popular com 30 filmes de gatos
python manage.py createsuperuser
python manage.py runserver      # http://localhost:8000
```

### 3️⃣ Configure o Frontend

```bash
cd ../frontend
npm install
npm run dev                     # http://localhost:5173
```

### 4️⃣ Acesse a Aplicação

- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:8000](http://localhost:8000)
- **Admin Django**: [http://localhost:8000/admin](http://localhost:8000/admin)

---

## ✨ Funcionalidades

### 🎬 Backend (Django REST Framework)

- ✅ **Autenticação JWT** com registro, login e refresh tokens
- ✅ **API RESTful** completa para filmes
- ✅ **Sistema de Favoritos** por usuário
- ✅ **Filtros Avançados**: busca, gênero, ano, categoria
- ✅ **Paginação** automática (10 itens/página)
- ✅ **30 Filmes Temáticos** de gatos pré-cadastrados
- ✅ **Admin Customizado** com tema GatoFlix 🐾
- ✅ **CORS Configurável** para integração com frontend
- ✅ **Deploy-Ready** para Render/Heroku

### 🎨 Frontend (React + TypeScript)

- ✅ **Interface Moderna** inspirada na Netflix
- ✅ **Dark Mode** premium com gradientes
- ✅ **Animações Fluidas** com Framer Motion
- ✅ **Autenticação Persistente** com Zustand
- ✅ **Hero Section** com filme em destaque
- ✅ **MovieCards Interativos** com hover effects
- ✅ **Modal de Detalhes** para cada filme
- ✅ **Sistema de Favoritos** integrado
- ✅ **Filtros em Tempo Real** (busca, gênero, ano)
- ✅ **Responsive Design** para mobile/tablet/desktop
- ✅ **TypeScript** para type-safety

---

## 🛠️ Tecnologias Utilizadas

### Backend
- **Django 5.0** - Framework web Python
- **Django REST Framework 3.14** - API REST
- **SimpleJWT 5.3** - Autenticação JWT
- **PostgreSQL** (produção) / **SQLite** (desenvolvimento)
- **Gunicorn** - WSGI server
- **WhiteNoise** - Servir arquivos estáticos

### Frontend
- **React 18** - Biblioteca UI
- **TypeScript** - Type-safety
- **Vite** - Build tool ultra-rápido
- **TailwindCSS** - Utility-first CSS
- **Framer Motion** - Animações
- **Zustand** - State management
- **Axios** - HTTP client
- **Lucide React** - Ícones modernos

---

## 📖 Documentação Detalhada

Para instruções completas de desenvolvimento, deploy e API:

- **[Backend README](./backend/README.md)** - Endpoints da API, configuração Django, deploy
- **[Frontend README](./frontend/README.md)** - Componentes, estrutura, customização

---

## 🎯 Gêneros Temáticos de Gatos

O GatoFlix possui gêneros únicos e divertidos:

- 🕵️ **Feline-thriller** - Suspense felino
- 😹 **Cat-edy** - Comédia de gatos
- 😿 **Purr-drama** - Drama emocionante
- 🚀 **Whisker-sci-fi** - Ficção científica
- 🤠 **Paw-western** - Faroeste felino
- 👻 **Meow-horror** - Terror gatuno
- 💕 **Kitten-romance** - Romance fofo
- 🦁 **Tiger-action** - Ação selvagem

---

## 🚀 Deploy

### Backend (Render)

1. Crie um Web Service no Render
2. Conecte seu repositório GitHub
3. Configure:
   - **Build Command**: `cd backend && bash build.sh`
   - **Start Command**: `cd backend && gunicorn gatoflix.wsgi`
4. Adicione variáveis de ambiente (ver `backend/.env.example`)
5. Crie um PostgreSQL database e conecte

### Frontend (Vercel/Netlify)

1. Conecte seu repositório
2. Configure:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Adicione variável `VITE_API_URL` apontando para seu backend

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

---

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 🐛 Troubleshooting

### Backend não inicia
```bash
cd backend
python manage.py migrate
python manage.py runserver
```

### Frontend não conecta ao backend
- Verifique se o backend está rodando em `http://localhost:8000`
- Confirme a variável `VITE_API_URL` em `frontend/.env`

### CORS bloqueado
- Adicione a URL do frontend em `CORS_ALLOWED_ORIGINS` no backend

---

## 📞 Suporte

Para bugs ou dúvidas, abra uma [issue](https://github.com/seu-usuario/gatoflix/issues).

---

**🐾 Feito com ❤️ para amantes de gatos**

*GatoFlix - Onde cada filme é uma ronronada de diversão!* 🎬🐱
