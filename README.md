# Mentorize - Plataforma de Aulas Particulares

Mentorize é uma plataforma Full Stack que conecta alunos a professores particulares. Estudantes podem explorar um catálogo de disciplinas, ver o perfil de mentores e solicitar agendamentos de aulas. Os professores, por sua vez, têm controle total sobre as solicitações em um painel dedicado, podendo aceitar ou recusar propostas de aulas, além de manterem a comunicação fluida e direta.

![Mentorize Logo](./front-end/public/logo-mentorize.png)

## 🎥 Demonstração

[Link para o Vídeo de Demonstração (Placeholder)](https://placeholder.com)

## 🏗️ Arquitetura do Projeto

O projeto adota uma arquitetura **Layer-Based** (Baseada em Camadas) organizada em um **Monorepo**. Essa estrutura promove a separação de responsabilidades (SoC), aumenta a escalabilidade do código e facilita testes isolados ou manutenções modulares.

### Estrutura Monorepo

- **`front-end/`**: Contém a aplicação cliente desenvolvida em React.
- **`back-end/`**: Contém a API RESTful desenvolvida em Node.js/Express, servindo os dados no padrão JSON.
- **`shared/`**: Contém lógicas, tipos (TypeScript) e schemas de validação (Zod) compartilhados entre o front-end e o back-end, garantindo integridade de ponta a ponta.

### Camadas do Back-end (Layer-Based)

Dentro de cada domínio (ex: `usuarios`, `aulas`, `agendamentos`), seguimos um fluxo padronizado:

1. **Routes (Rotas)**: Recebe as requisições HTTP, executa os middlewares de autenticação/validação (Zod) e repassa os parâmetros extraídos.
2. **Controllers (Controladores)**: Opcionalmente abstraídos, cuidam de invocar a lógica de negócio associada e formulam as respostas/códigos de status adequados.
3. **Services (Serviços)**: Contêm a lógica de domínio ou regra de negócios isolada da camada web (Express).
4. **Data Access (Prisma / ORM)**: Integrado aos services, são as chamadas que se comunicam de fato com o banco de dados Neon (PostgreSQL).

### Modelagem de Dados

Conforme os requisitos acadêmicos, a plataforma baseia-se em quatro entidades conectadas:

1. **Usuário**: (Aluno, Professor ou Admin). Contém as credenciais e dados de perfil (Nome, E-mail, Telefone, Senha com hash).
2. **Aula**: Representa o serviço ofertado por um Professor (Título, Descrição, Preço, Modalidade).
3. **Disciplina**: Representa a área de conhecimento da aula (Física, Matemática, Programação, etc.).
4. **Solicitação (Agendamento)**: Entidade transacional principal. Vincula uma Aula a um Aluno interessado, mantendo a trilha do _status_ temporário (Pendente, Aceito, Recusado), histórico de mensagens e respostas diretas do professor.

## 🚀 Tecnologias e Stack Oficial

### Front-end

- React 19 + Vite
- Tailwind CSS v4 + class-variance-authority
- shadcn/ui & Radix UI (Componentes acessíveis)
- Zustand (Gerenciamento de Estado)
- React Router DOM (SPAs)
- Sonner (Notificações UI)
- Lucide React (Ícones)

### Back-end

- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL (Neon)
- Zod (Validação de schemas)
- bcrypt & jsonwebtoken (Auth e Segurança)

## 🐳 Como rodar com Docker (Recomendado)

O projeto já contém os arquivos Docker apropriados para desenvolvimento local.

1. Clone o repositório form o GitHub.
2. Crie os arquivos `.env` respeitando os _samples_:
   - `back-end/.env` com a sua URL do Neon e Segredos JWT:

     ```env
     DATABASE_URL="postgres://user:pass@host/mentorize?sslmode=require"
     JWT_SECRET="seu-segredo-aqui"
     PORT=3333
     CORS_ORIGIN="http://localhost:5173"
     ```

   - `front-end/.env` com a referência da API Backend:

     ```env
     VITE_API_URL="http://localhost:3333"
     ```

3. Suba as instâncias via Docker Compose:

   ```bash
   docker compose up --build
   ```

4. A API estará acessível em `http://localhost:3333` e o Front-end em `http://localhost:5173`.

## 🛠 Como rodar localmente sem Docker

Caso deseje rodar os ambientes isoladamente através do Node Package Manager:

1. **Instalação:**
   Estando na raiz, instale as dependências globalmente ou para cada workspace:

   ```bash
   npm install
   ```

2. **Banco de Dados (Prisma):**
   Aplique eventuais migrações pendentes no seu banco configurado via `.env` do backend:

   ```bash
   npm run prisma:generate --workspace back-end
   npm run prisma:migrate --workspace back-end
   ```

3. **Subindo as Aplicações Paralelo:**
   - Backend `npm run dev --workspace back-end`
   - Frontend `npm run dev --workspace front-end`

## ☁️ Deploy (Vercel Ready)

Monorepo estruturado para implantação simplificada:

- O arquivo `vercel.json` gerencia o SPA Fallback para rotas dinâmicas do front-end (`rewrites`) garantindo que as URLs do React não causem 404/Not Found.
- Durante o build da Vercel, defina o _Root Directory_ de seu repositório sem alterar as configurações padrão de framework caso aponte para o _front-end_. Configure, nas variáveis de ambiente na ferramenta, a `VITE_API_URL` do seu deployment server-side.
