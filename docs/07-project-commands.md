# Comandos do Projeto

Este documento registra os comandos principais do repositorio `cairn-api`.

## Instalar Dependencias

```bash
npm install
```

Observacao no Windows:

Se o PowerShell bloquear `npm.ps1`, use `npm.cmd`.

```bash
npm.cmd install
```

## Desenvolvimento

```bash
npm run dev
```

Sobe a API em modo watch usando `tsx`.

## Build e Typecheck

```bash
npm run build
```

```bash
npm run typecheck
```

## Start de Producao

```bash
npm start
```

Executa `dist/src/server.js` depois do build.

## Prisma

Gerar Prisma Client:

```bash
npm run prisma:generate
```

Criar ou aplicar migration em desenvolvimento:

```bash
npm run prisma:migrate
```

Abrir Prisma Studio:

```bash
npm run prisma:studio
```

Rodar seed basico:

```bash
npm run prisma:seed
```

Validar schema Prisma:

```bash
npx prisma validate
```

## Variaveis de Ambiente

Crie `.env` a partir de `.env.example` e configure:

```env
NODE_ENV=development
PORT=3333
CORS_ORIGIN=http://localhost:5173
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/cairn_api?schema=public
JWT_SECRET=change-this-secret
```

## Rotas Iniciais

Healthcheck:

```bash
GET /health
```

## Git

```bash
git checkout -b feature/api-foundation
```

Commits devem seguir Conventional Commits:

```bash
git commit -m "feat: create api foundation"
```

## Deploy Planejado

- Backend: Render.
- Database: Neon PostgreSQL.
