# 🐾 GatoFlix - Plataforma de Streaming para Gatos

Plataforma completa de streaming temática de gatos com backend Django REST API e frontend React + TypeScript.

![GatoFlix](https://placekitten.com/1200/300)

---

## 📖 Sobre o Projeto

**GatoFlix** é uma aplicação full-stack que simula uma plataforma de streaming estilo Netflix, mas totalmente temática com gatos. O projeto inclui:

### Tecnologias

**Backend:**
- Django 5.0 + Django REST Framework
- SQLite (dev) / PostgreSQL (produção)
- JWT Authentication (SimpleJWT)
- CORS configurável

**Frontend:**
- React 18 + TypeScript
- Vite (build tool)
- TailwindCSS + Framer Motion
- Zustand (state management)
- Axios (HTTP client)

---

## 🚀 Rodando Localmente

### Pré-requisitos
- Python 3.10+
- Node.js 18+
- Git

### 1. Clone o Repositório

```bash
git clone https://github.com/seu-usuario/gatoflix.git
cd gatoflix
```

### 2. Backend (Django)

```bash
cd backend

# Criar ambiente virtual
python -m venv .venv
.venv\Scripts\activate          # Windows
# source .venv/bin/activate     # Linux/macOS

# Instalar dependências
pip install -r requirements.txt

# Configurar banco de dados
python manage.py migrate

# Popular com filmes de gatos (opcional)
python manage.py seed_cats

# Criar superuser para admin
python manage.py createsuperuser

# Iniciar servidor
python manage.py runserver
```

Backend rodando em: **http://localhost:8000**

### 3. Frontend (React)

```bash
cd gatoflix-frontend  # ou frontend, se já renomeou

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Frontend rodando em: **http://localhost:5173**

### 4. Acessar

- **Aplicação**: http://localhost:5173
- **API Backend**: http://localhost:8000
- **Admin Django**: http://localhost:8000/admin

---

## 🌐 Deploy no Render

### Backend (Django)

#### 1. Preparar Repositório

Certifique-se de que seu código está no GitHub:

```bash
git add .
git commit -m "Preparar para deploy"
git push origin main
```

#### 2. Criar PostgreSQL Database

1. Acesse [Render Dashboard](https://dashboard.render.com)
2. Clique em **"New +"** → **"PostgreSQL"**
3. Configure:
   - **Name**: `gatoflix-db`
   - **Database**: `gatoflix`
   - **User**: (gerado automaticamente)
   - **Region**: escolha a mais próxima
   - **Plan**: Free
4. Clique em **"Create Database"**
5. **Copie a "Internal Database URL"** (você vai precisar)

#### 3. Criar Web Service (Backend)

1. No Render Dashboard, clique em **"New +"** → **"Web Service"**
2. Conecte seu repositório GitHub
3. Configure:

   **Configurações Básicas:**
   - **Name**: `gatoflix-backend`
   - **Region**: mesma do database
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: `Python 3`

   **Build & Deploy:**
   - **Build Command**: 
     ```bash
     pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate
     ```
   - **Start Command**: 
     ```bash
     gunicorn gatoflix.wsgi:application
     ```

4. Clique em **"Advanced"** e adicione as **Environment Variables**:

   ```
   SECRET_KEY=sua-chave-secreta-super-segura-aqui-gere-uma-nova
   DEBUG=False
   ALLOWED_HOSTS=gatoflix-backend.onrender.com
   DATABASE_URL=postgresql://user:password@host/database
   CORS_ALLOWED_ORIGINS=https://seu-frontend.vercel.app
   PYTHON_VERSION=3.10.0
   ```

   > **⚠️ Importante**: 
   > - Gere uma nova `SECRET_KEY` segura (use um gerador online)
   > - Cole a "Internal Database URL" em `DATABASE_URL`
   > - Atualize `ALLOWED_HOSTS` com sua URL do Render
   > - Atualize `CORS_ALLOWED_ORIGINS` depois de fazer deploy do frontend

5. Clique em **"Create Web Service"**

6. Aguarde o deploy (5-10 minutos)

7. Após o deploy, acesse o shell do Render e crie um superuser:
   - No dashboard do service, vá em **"Shell"**
   - Execute: `python manage.py createsuperuser`
   - Popule os dados: `python manage.py seed_cats`

#### 4. Testar Backend

Acesse: `https://gatoflix-backend.onrender.com/movies/`

Você deve ver a lista de filmes em JSON.

---

### Frontend (React) - Vercel

#### 1. Preparar Frontend

Crie um arquivo `.env` na pasta `gatoflix-frontend/`:

```env
VITE_API_URL=https://gatoflix-backend.onrender.com
```

Commit e push:

```bash
git add .
git commit -m "Adiciona URL do backend em produção"
git push origin main
```

#### 2. Deploy no Vercel

1. Acesse [Vercel](https://vercel.com)
2. Clique em **"Add New Project"**
3. Importe seu repositório GitHub
4. Configure:

   **Project Settings:**
   - **Framework Preset**: `Vite`
   - **Root Directory**: `gatoflix-frontend` (ou `frontend`)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

5. Adicione **Environment Variable**:
   ```
   VITE_API_URL=https://gatoflix-backend.onrender.com
   ```

6. Clique em **"Deploy"**

7. Aguarde o deploy (2-3 minutos)

#### 3. Atualizar CORS no Backend

1. Volte ao Render Dashboard → seu backend service
2. Vá em **"Environment"**
3. Atualize `CORS_ALLOWED_ORIGINS`:
   ```
   CORS_ALLOWED_ORIGINS=https://seu-app.vercel.app
   ```
4. Salve (o serviço vai reiniciar automaticamente)


## 📁 Estrutura do Projeto

```
gatoflix/
├── backend/                    # Django REST API
│   ├── gatoflix/              # Configurações
│   ├── movies/                # App de filmes
│   ├── accounts/              # Autenticação
│   ├── favorites/             # Favoritos
│   ├── manage.py
│   ├── requirements.txt
│   └── Procfile               # Deploy Render
│
└── gatoflix-frontend/         # React + TypeScript
    ├── src/
    │   ├── components/        # Componentes UI
    │   ├── pages/             # Páginas
    │   ├── store/             # Zustand stores
    │   └── api/               # Axios config
    ├── package.json
    └── vite.config.ts
```

---

## 🎯 Funcionalidades

### Backend API

- ✅ **POST** `/auth/register/` - Registrar usuário
- ✅ **POST** `/auth/login/` - Login (retorna JWT)
- ✅ **GET** `/auth/me/` - Dados do usuário atual
- ✅ **GET** `/movies/` - Listar filmes (com filtros)
- ✅ **GET** `/movies/{id}/` - Detalhes do filme
- ✅ **GET** `/favorites/` - Listar favoritos
- ✅ **POST** `/favorites/{id}/add/` - Adicionar favorito
- ✅ **DELETE** `/favorites/{id}/remove/` - Remover favorito

### Frontend

- ✅ Hero section com filme destaque
- ✅ Grid de filmes com hover effects
- ✅ Modal de detalhes
- ✅ Sistema de favoritos
- ✅ Busca em tempo real
- ✅ Filtros por gênero e ano
- ✅ Autenticação persistente
- ✅ Animações com Framer Motion

---

## 🐛 Troubleshooting

### Backend não inicia localmente
```bash
cd backend
python manage.py migrate
python manage.py runserver
```

### Frontend não conecta ao backend
- Verifique se `VITE_API_URL` está correto no `.env`
- Confirme que o backend está rodando

### Erro de CORS
- Adicione a URL do frontend em `CORS_ALLOWED_ORIGINS` no backend
- Reinicie o serviço no Render

### Deploy falha no Render
- Verifique se `requirements.txt` está correto
- Confirme que `DATABASE_URL` está configurada
- Veja os logs no dashboard do Render

---

## 📝 Licença

MIT License - veja [LICENSE](LICENSE)

---

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

---

**🐾 Feito com ❤️ para amantes de gatos**

*GatoFlix - Onde cada filme é uma ronronada de diversão!* 🎬🐱
