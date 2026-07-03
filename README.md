# Pokémon Card Manager

**Autor:** Vinícius Dias Peres de Oliveira  
**Instituição:** FAETERJ Barra Mansa  
**Curso:** Análise e Desenvolvimento de Sistemas  
**Período:** 3º Período  
**Disciplina:** Programação Web II  
**Professor:** _________________________________

---

## Descrição

Este projeto foi desenvolvido como **avaliação prática** da disciplina Programação Web II.

O sistema consiste em um **Gerenciador de Cards Pokémon** desenvolvido utilizando arquitetura Full Stack com Next.js, Prisma ORM e NeonDB (PostgreSQL).

O sistema permite autenticação de usuários, gerenciamento completo dos cards (CRUD), pesquisa, paginação e integração com banco de dados PostgreSQL em nuvem.

---

## Tecnologias

| Tecnologia | Finalidade |
|---|---|
| [Next.js 15](https://nextjs.org/) | Framework React com App Router |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática |
| [TailwindCSS](https://tailwindcss.com/) | Estilização responsiva |
| [Prisma ORM](https://www.prisma.io/) | Mapeamento objeto-relacional |
| [NeonDB](https://neon.tech/) | PostgreSQL serverless em nuvem |
| [NextAuth v5](https://authjs.dev/) | Autenticação e sessões JWT |
| [bcryptjs](https://www.npmjs.com/package/bcryptjs) | Hash seguro de senhas |
| [Zod](https://zod.dev/) | Validação de schemas |
| [React Hook Form](https://react-hook-form.com/) | Gerenciamento de formulários |
| [Lucide React](https://lucide.dev/) | Ícones |
| [Sonner](https://sonner.emilkowal.ski/) | Notificações toast |

---

## Funcionalidades

- Cadastro de usuários com validação e hash de senha (bcrypt)
- Login e logout com sessão JWT persistente
- Middleware de proteção de rotas
- Dashboard moderno com estatísticas da coleção
- CRUD completo de cards Pokémon
- Pesquisa por nome, tipo, raridade e ataque
- Paginação de resultados
- Visualização detalhada de cada card
- Confirmação antes de excluir
- Loading states e feedback via toast
- Layout responsivo (desktop, tablet e mobile)
- Página 404 e página de acesso negado
- Estados vazios amigáveis

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18.18 ou superior
- [npm](https://www.npmjs.com/) ou [pnpm](https://pnpm.io/)
- Conta no [NeonDB](https://neon.tech/) (PostgreSQL gratuito)

---

## Instalação

### 1. Clone ou acesse o projeto

```bash
cd pokemon-card-manager
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Copie o arquivo de exemplo e preencha com suas credenciais:

```bash
cp .env.example .env
```

Edite o arquivo `.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require"
AUTH_SECRET="sua-chave-secreta-com-no-minimo-32-caracteres"
NEXTAUTH_URL="http://localhost:3000"
```

> **Gerar AUTH_SECRET:** execute `openssl rand -base64 32` no terminal.

### 4. Execute as migrations do Prisma

```bash
npx prisma migrate dev
```

### 5. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

---

## Estrutura do Projeto

```
pokemon-card-manager/
├── app/                          # App Router (páginas e layouts)
│   ├── (protected)/              # Rotas autenticadas
│   │   ├── dashboard/            # Dashboard principal
│   │   └── cards/                # CRUD de cards
│   ├── api/auth/                 # Rotas NextAuth
│   ├── login/                    # Página de login
│   ├── register/                 # Página de cadastro
│   ├── access-denied/            # Página de acesso negado
│   └── not-found.tsx             # Página 404
├── components/                   # Componentes React
│   ├── auth/                     # Formulários de autenticação
│   ├── cards/                    # Card item e formulário
│   ├── dashboard/                # Conteúdo do dashboard
│   ├── layout/                   # Navbar, Sidebar, Footer, Logo
│   └── ui/                       # Design System (Button, Input, Modal...)
├── actions/                      # Server Actions
│   ├── auth-actions.ts           # Login, registro, logout
│   └── pokemon-actions.ts        # CRUD de cards
├── lib/                          # Configurações e utilitários
│   ├── prisma.ts                 # Cliente Prisma singleton
│   ├── validations.ts            # Schemas Zod
│   └── utils.ts                  # Funções auxiliares
├── hooks/                        # Custom React Hooks
├── types/                        # Definições TypeScript
├── utils/                        # Utilitários específicos (Pokémon)
├── prisma/                       # Schema e migrations
│   └── schema.prisma             # Modelos User e PokemonCard
├── public/                       # Arquivos estáticos
├── auth.ts                       # Configuração NextAuth
├── middleware.ts                 # Proteção de rotas
└── styles/                       # Estilos globais (globals.css em app/)
```

---

## Banco de Dados

### Configurando o NeonDB

1. Acesse [https://neon.tech](https://neon.tech) e crie uma conta gratuita
2. Crie um novo projeto PostgreSQL
3. Copie a **Connection String** fornecida
4. Cole no arquivo `.env` como `DATABASE_URL`
5. Execute `npx prisma migrate dev` para criar as tabelas

### Modelos

**User**
| Campo | Tipo | Descrição |
|---|---|---|
| id | String | Identificador único (CUID) |
| name | String | Nome do usuário |
| email | String | E-mail único |
| password | String | Senha hasheada (bcrypt) |
| createdAt | DateTime | Data de criação |

**PokemonCard**
| Campo | Tipo | Descrição |
|---|---|---|
| id | String | Identificador único (CUID) |
| nome | String | Nome do Pokémon |
| tipo | String | Tipo elemental |
| hp | Int | Pontos de vida |
| ataquePrincipal | String | Nome do ataque |
| descricao | String | Descrição do card |
| imagem | String | URL da imagem |
| raridade | String | Nível de raridade |
| createdAt | DateTime | Data de cadastro |
| userId | String | FK para User |

**Relacionamento:** Um `User` possui vários `PokemonCard` (1:N)

---

## Deploy na Vercel

### 1. Prepare o repositório

Faça push do projeto para o GitHub.

### 2. Importe na Vercel

1. Acesse [https://vercel.com](https://vercel.com)
2. Clique em **Add New Project**
3. Importe o repositório do GitHub
4. Configure as variáveis de ambiente:
   - `DATABASE_URL`
   - `AUTH_SECRET`
   - `NEXTAUTH_URL` (URL de produção, ex: `https://seu-app.vercel.app`)

### 3. Deploy

A Vercel detectará automaticamente o Next.js e executará o build.

> Após o deploy, execute `npx prisma migrate deploy` apontando para o banco de produção, ou configure um script de build que inclua `prisma generate`.

---

## Scripts Disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Gera build de produção |
| `npm run start` | Inicia servidor de produção |
| `npm run lint` | Executa ESLint |
| `npm run db:migrate` | Executa migrations Prisma |
| `npm run db:studio` | Abre Prisma Studio (GUI do banco) |

---

## Segurança

- Senhas hasheadas com **bcrypt** (12 rounds)
- Autenticação via **NextAuth v5** com estratégia JWT
- **Middleware** protegendo rotas privadas
- Validação dupla: **cliente (Zod + RHF)** e **servidor (Server Actions)**
- Sanitização de strings de entrada
- Variáveis sensíveis em `.env` (nunca commitadas)
- Cada usuário acessa apenas seus próprios cards

---

## Licença

Projeto acadêmico desenvolvido exclusivamente para fins educacionais.

---

Desenvolvido com dedicação por **Vinícius Dias Peres de Oliveira** — FAETERJ Barra Mansa, 2025.
