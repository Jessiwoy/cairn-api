# Decisoes Arquiteturais

Este documento registra decisoes relevantes de arquitetura, seguranca e produto para o backend `cairn-api`.

## 2026-05-27: Backend REST separado

Decisao:

- Manter `cairn-api` como repositorio exclusivo de backend/API.
- Nao criar frontend React neste repositorio.
- Expor API REST para integracao futura com `cairn-web`.

Motivo:

- Preservar separacao clara entre frontend e backend.
- Facilitar deploy independente, manutencao e evolucao por contratos HTTP.

## 2026-05-27: Stack inicial do backend

Decisao:

- Usar Node.js, Express, TypeScript, Prisma, PostgreSQL, Zod, JWT e bcrypt.

Motivo:

- Stack simples, madura e alinhada aos documentos do projeto.
- Boa base para ecommerce com autenticacao, catalogo, carrinho, wishlist, pedidos e admin MVP.

## 2026-05-27: Integracoes adiadas

Decisao:

- Nao implementar Stripe no MVP inicial do backend.
- Nao implementar Cloudinary no MVP inicial do backend.

Motivo:

- O checkout inicial sera mockado, mas persistido como pedido real no backend.
- Upload e processamento avancado de imagens ficam para fase posterior.

## 2026-05-27: Fundacao inicial da API

Decisao:

- Criar a primeira base com Express, TypeScript, CORS, Zod para ambiente, error handler global e endpoint `GET /health`.
- Configurar Prisma com PostgreSQL e schema inicial das entidades centrais do ecommerce.
- Manter migrations pendentes ate haver `DATABASE_URL` real de desenvolvimento configurada.

Motivo:

- Permitir validacao rapida da API sem depender ainda do banco.
- Preparar o Epico 2 com modelagem relacional ja iniciada e validada por `prisma validate`.

## 2026-05-27: Seed inicial de catalogo

Decisao:

- Criar seed basico com categorias outdoor e produtos premium plausiveis.
- Criar usuario admin local `admin@cairn.local` apenas para ambiente de desenvolvimento.
- Manter o Prisma Client gerado fora do Git e regenerado por `postinstall`.

Motivo:

- Ajudar a validar catalogo, variantes e futuras rotas admin sem depender de mock data do frontend.
- Manter dados iniciais coerentes com o posicionamento premium outdoor do CAIRN.
- Evitar versionar codigo gerado pelo Prisma.
