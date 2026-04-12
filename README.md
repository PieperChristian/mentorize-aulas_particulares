# Mentorize - Aulas Particulares

Setup inicial do projeto full stack seguindo a documentação anexada (Mentorize.md + trab1_261.pdf).

## Stack oficial

- Back-end: Node.js, Express, TypeScript, Prisma
- Banco: PostgreSQL (Neon)
- Front-end: React 19 + Vite + Tailwind CSS v4 + shadcn/ui
- Infra: Docker + Vercel Ready

## Progresso por Sprint

- ✅ Sprint 0 (concluída)
  - Estrutura layer-based no back-end
  - React 19 + Vite no front-end
  - Prisma schema inicial (DER)
  - Pasta shared/schemas com Zod
  - Error handler global (Express)
  - Error boundary (React)
  - Rota 404 no front-end
  - Logo e favicon aplicados
- ✅ Sprint 1 (Auth)
  - Modais de Login e Registro com JWT
- ✅ Sprint 2 (Catálogo e Match)
  - Home Page com Cards e Skeletons
  - Integração com endpoint GET /aulas
- ✅ Sprint 3 (Dashboard do Professor)
  - Rota GET /agendamentos/professor
  - Rota PATCH /agendamentos/:id
  - Dashboard exibindo lista de solicitações
  - Ações para Recusar/Confirmar uma aula

## Estrutura

- back-end: API e Prisma
- front-end: aplicação React
- shared/schemas: contratos e validações comuns

## Variáveis de ambiente

### Back-end ([back-end/.env](back-end/.env))

- DATABASE_URL (Neon)
- JWT_SECRET
- PORT
- CORS_ORIGIN

### Front-end ([front-end/.env](front-end/.env))

- VITE_API_URL

## Endpoints disponíveis (Sprint 0)

- GET /health
- GET /api

## Rodando local (sem Docker)

1. Instalar dependências
   - raiz: npm install
   - back-end: npm install
   - front-end: npm install
2. Prisma
   - npm run prisma:generate --workspace back-end
   - npm run prisma:migrate --workspace back-end -- --name init
3. Subir apps
   - API: npm run dev --workspace back-end
   - Front: npm run dev --workspace front-end

## Rodando com Docker

1. docker compose up --build
2. Front-end: [http://localhost:5173](http://localhost:5173)
3. API: [http://localhost:3333](http://localhost:3333)

## Vercel Ready

Arquivo [vercel.json](vercel.json) configurado para build/deploy do front-end.

Variáveis recomendadas no deploy:

- VITE_API_URL

## Observações

- Banco Neon já configurado em [back-end/.env](back-end/.env).
- Commits e push devem ocorrer apenas após validação funcional e typecheck limpo.
