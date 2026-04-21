# BookBox — Frontend

Interface web do BookBox, uma aplicação de resenhas de livros. Construída com Next.js 16, React 19 e Tailwind CSS.

**Demo em produção:** http://13.222.104.197

## Tecnologias

- **Next.js 16** (App Router, standalone output)
- **React 19** + **TypeScript**
- **Tailwind CSS 4** — estilização utilitária com tema dark
- **TanStack Query 5** — cache e fetching de dados
- **Zustand** — estado global (sessão do usuário)
- **React Hook Form + Zod** — formulários com validação
- **date-fns** — formatação de datas
- **i18n customizado** — suporte a PT, EN e ES via JSON estático

## Estrutura

```
src/
├── app/
│   ├── page.tsx           # Home — listagem e busca de livros
│   ├── books/[id]/        # Página de detalhes + resenhas
│   ├── auth/              # Login, registro, esqueci a senha, reset
│   └── profile/           # Perfil do usuário logado
├── components/            # Componentes reutilizáveis (Navbar, BookCard, etc.)
├── hooks/                 # useAuth, custom hooks
├── i18n/                  # Provider e arquivos de tradução (pt/en/es)
├── lib/                   # Cliente HTTP (api.ts)
├── store/                 # Zustand store (usuário)
└── types/                 # Tipos TypeScript compartilhados
```

## Rodando localmente

### Pré-requisitos

- Node.js 20+
- Backend rodando em `http://localhost:3001` (ver `backend/README.md`)

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar a URL da API

Crie um arquivo `.env.local` na raiz do frontend:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### 3. Iniciar em modo desenvolvimento

```bash
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

## Funcionalidades

- Listagem de livros com busca por título, autor ou categoria
- Filtro por categoria
- Página de detalhes do livro com informações completas e capa
- Resenhas dos usuários com estrelas (1–5) ordenadas por mais recentes
- Criar, editar e excluir próprias resenhas (requer login)
- Autenticação completa: registro, login, logout
- Reset de senha por e-mail
- Perfil do usuário com edição de nome e avatar
- Tema dark com paleta de cores consistente
- Interface responsiva para mobile e desktop
- Suporte a múltiplos idiomas (Português, English, Español)

## Build para produção

```bash
NEXT_PUBLIC_API_URL=https://seu-dominio.com/api npm run build
```

O output standalone fica em `.next/standalone/`.

## Deploy (servidor próprio)

1. Fazer o build localmente com a variável de ambiente apontando para a API de produção
2. Enviar `.next/standalone/`, `.next/static/` e `public/` para o servidor
3. Iniciar com PM2:

```bash
pm2 start server.js --name bookbox-web -- --port 3000
```

4. Configurar nginx como reverse proxy (ver configuração no README raiz)

> O build é feito localmente e enviado ao servidor porque o processo de compilação do Next.js exige mais memória do que instâncias pequenas costumam ter disponível.
