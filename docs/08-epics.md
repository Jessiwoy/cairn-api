# Epicos Backend

Este documento orienta o fluxo de desenvolvimento da API `cairn-api` por epicos.

## Epico 1: Fundacao da API

Objetivo:

Criar a base tecnica do backend REST.

Inclui:

- Node.js com TypeScript.
- Express configurado.
- Estrutura de pastas.
- Configuracao de ambiente.
- Endpoint `GET /health`.
- Error handler global.
- CORS preparado para o frontend.
- Scripts de desenvolvimento, build e start.

Estado inicial:

Concluido para a primeira entrega da fundacao: Express, TypeScript, estrutura de pastas, configuracao de ambiente, CORS, error handler global, scripts e `GET /health`.

## Epico 2: Banco e Modelagem

Objetivo:

Criar a modelagem relacional inicial com Prisma e PostgreSQL.

Inclui:

- Prisma configurado.
- Schema inicial.
- Migrations.
- Seed basico.
- Entidades:
  - User
  - Product
  - ProductVariant
  - Category
  - Cart
  - CartItem
  - Wishlist
  - WishlistItem
  - Order
  - OrderItem

Estado inicial:

Em andamento: schema inicial, migration SQL inicial, Prisma Client e seed basico foram preparados. A aplicacao da migration depende de um `DATABASE_URL` PostgreSQL valido.

## Epico 3: Autenticacao e Usuarios

Objetivo:

Implementar autenticacao real para clientes e admins.

Inclui:

- Cadastro.
- Login.
- Hash de senha com bcrypt.
- JWT.
- Endpoint `GET /me`.
- Middleware de autenticacao.
- Roles `customer` e `admin`.
- Admin guard.
- Logout stateless no frontend.

Estado inicial:

Pendente.

## Epico 4: Catalogo

Objetivo:

Substituir mock data do frontend por endpoints reais de catalogo.

Inclui:

- `GET /categories`.
- `GET /products`.
- `GET /products/:slug`.
- Filtros basicos por categoria, busca, preco e disponibilidade.
- Ordenacao basica.
- Produtos com variantes.

Estado inicial:

Pendente.

## Epico 5: Carrinho e Wishlist

Objetivo:

Persistir carrinho e favoritos por usuario autenticado.

Inclui:

- Criar ou recuperar carrinho do usuario.
- Adicionar item.
- Atualizar quantidade.
- Remover item.
- Listar wishlist.
- Adicionar ou remover item da wishlist.

Estado inicial:

Pendente.

## Epico 6: Pedidos e Checkout Mockado

Objetivo:

Permitir que o checkout do MVP crie pedidos reais no backend, sem Stripe.

Inclui:

- Criar pedido a partir do carrinho.
- Persistir itens do pedido com preco congelado.
- Limpar carrinho apos pedido.
- Listar pedidos do usuario.
- Status inicial `processing`.
- Nenhuma integracao com gateway de pagamento.

Estado inicial:

Pendente.

## Epico 7: Admin MVP

Objetivo:

Dar suporte real ao admin dashboard simplificado.

Inclui:

- Rotas protegidas por role `admin`.
- Criar produto.
- Editar produto.
- Ativar ou desativar produto.
- Gerenciar variantes e estoque basico.
- Listar pedidos.
- Atualizar status de pedido.

Estado inicial:

Pendente.

## Epico 8: Integracao e Qualidade

Objetivo:

Preparar a API para integracao estavel com `cairn-web`.

Inclui:

- CORS.
- Responses padronizadas.
- Tratamento de erro consistente.
- Validacao com Zod em todas as entradas relevantes.
- Documentacao dos endpoints.
- Testes basicos ou estrategia de teste.
- Build/typecheck passando.

Estado inicial:

Pendente.

## Regra de Execucao

O desenvolvimento deve seguir esses epicos em ordem, mas cada entrega deve ser pequena e verificavel. Sempre que possivel, entregar vertical slices: schema, rota, validacao, service, persistencia e resposta da API juntos.
