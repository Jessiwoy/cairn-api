# AGENTS.md

Orientacoes para qualquer Codex ou agente trabalhando no backend `cairn-api`.

## Leitura Obrigatoria

Antes de implementar ou alterar codigo, leia os documentos essenciais em `docs/`, especialmente:

- `docs/00-documentation-index.md`
- `docs/01-product-vision.md`
- `docs/02-architecture.md`
- `docs/03-data-strategy.md`
- `docs/04-backend-integration.md`
- `docs/05-decisions.md`
- `docs/06-project-standards.md`
- `docs/07-project-commands.md`
- `docs/08-epics.md`
- `docs/09-mvp-backlog.md`
- `docs/10-quality-definition-of-done.md`

Atualize `docs/05-decisions.md` sempre que tomar decisoes relevantes de arquitetura, seguranca ou produto.

## Produto

- Mantenha o backend alinhado ao CAIRN: ecommerce outdoor premium para hiking, camping, trekking, bushcraft, apparel, footwear, packs, gear e accessories.
- Trate o produto como retail real, nao como template generico.
- Este repositorio e apenas backend/API. Nao crie frontend React aqui.
- Nao misture mock frontend com backend real.

## Stack

Use:

- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL
- Zod
- JWT
- bcrypt

Nao implemente Stripe agora.
Nao implemente Cloudinary agora.

## Arquitetura

- Implemente uma API REST desacoplada para integracao com `cairn-web`.
- Priorize arquitetura simples, clara e extensivel.
- Separe responsabilidades em `routes`, `controllers`, `services`, `schemas`, `middlewares` e camada de acesso a dados quando fizer sentido.
- Use Prisma para acesso ao banco.
- Mantenha regras de negocio em services.
- Valide entradas com Zod.
- Use error handler global e responses consistentes.

## Autenticacao e Seguranca

- Implemente autenticacao JWT com roles `customer` e `admin`.
- Proteja rotas privadas.
- Proteja rotas admin com guard especifico.
- Use bcrypt para hash de senha.
- Nunca exponha senha, hash ou dados sensiveis em responses.
- Trate secrets por variaveis de ambiente.

## Idioma e Nomes

- Codigo, arquivos, rotas, branches e commits em ingles.
- Documentacao em portugues.
- Commits devem seguir Conventional Commits.

## Qualidade

- Rode build, typecheck e testes relevantes antes de concluir tarefas.
- Nao deixe logs temporarios, codigo morto ou atalhos que prejudiquem a evolucao.
- Cada entrega deve ser pequena e verificavel, preferindo vertical slices quando possivel.
