# Pokémon Card Manager

## Autor

**Vinícius Dias Peres de Oliveira**

FAETERJ Barra Mansa

Curso: Análise e Desenvolvimento de Sistemas

3º Período

Disciplina: Programação Web II

Professor: (Vinicius De Oliveira Almeida)

---

## Sobre o projeto

Este projeto foi desenvolvido como trabalho da disciplina de Programação Web II.

O sistema permite que usuários façam cadastro e login para gerenciar uma coleção de Cards Pokémon, podendo cadastrar, editar, excluir e pesquisar cards.

---

## Tecnologias utilizadas

- Next.js
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL (NeonDB)
- NextAuth
- React Hook Form
- Zod

---

## Funcionalidades

- Cadastro de usuários
- Login e Logout
- Dashboard
- Cadastro de Cards Pokémon
- Edição de Cards
- Exclusão de Cards
- Pesquisa por nome
- Rotas protegidas
- Layout responsivo

---

## Como executar

Instale as dependências:

```bash
npm install
```

Configure o arquivo `.env` com as informações do banco de dados.

Depois execute:

```bash
npx prisma migrate dev
npm run dev
```

Acesse:

```
http://localhost:3000
```

---

## Estrutura do projeto

```
app/
components/
lib/
prisma/
public/
middleware.ts
auth.ts
```

---

## Banco de Dados

O banco de dados utilizado foi o PostgreSQL hospedado no NeonDB.

O Prisma ORM foi utilizado para criar as tabelas e realizar as operações no banco.

---

## Deploy

O projeto pode ser publicado na Vercel utilizando as variáveis de ambiente configuradas corretamente.

---

## Observações

Projeto desenvolvido para fins acadêmicos na disciplina de Programação Web II.
