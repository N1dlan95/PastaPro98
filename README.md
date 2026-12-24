# PastaPro98 — Plataforma de Gerenciamento de Projetos e Tarefas

Plataforma web colaborativa desenvolvida para o **Trabalho Final de Programação Web (2026.2 — UEPB / CCT)**, unindo a estética clássica do **Windows 98 / toque Windows 7** com a navegação em **árvore de diretórios de IDEs**.

---

## Stack Tecnológica

- **Frontend e Backend:** Next.js 15 (App Router) + React 19 em **JavaScript (ESM)**
- **Estilização:** Tokens CSS clássicos Win98 (`src/styles/win98.css`) + CSS Modules
- **Banco de Dados e ORM:** PostgreSQL 16 (via Docker Compose) + **Prisma ORM**
- **Autenticação e Segurança:** JWT (`jose`, HS256) em cookie `HttpOnly` + `bcryptjs` + suporte opcional a Google OAuth 2.0

---

## Pré-requisitos

- **Node.js** `>= 20` e **npm**
- **Docker Desktop** (para subir o PostgreSQL local padronizado) — *ou PostgreSQL 16 instalado localmente*
- **Git**

---

## Passo a Passo para Rodar Localmente (Máquina Limpa)

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/N1dlan95/PastaPro98.git
   cd PastaPro98
   ```

2. **Configurar variáveis de ambiente:**
   Copie o arquivo de exemplo para `.env` *(o `.env` nunca é versionado no Git)*:
   ```bash
   cp .env.example .env
   ```
   *(No PowerShell: `Copy-Item .env.example .env`)*

3. **Subir o banco PostgreSQL via Docker:**
   ```bash
   docker compose up -d
   ```

4. **Instalar as dependências:**
   ```bash
   npm install
   ```

5. **Aplicar as migrations e popular o banco com dados de teste (`seed`):**
   ```bash
   npm run db:migrate
   npm run db:seed
   ```

6. **Iniciar o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
   Acesse em [http://localhost:3000](http://localhost:3000).

---

## Contas de Teste (geradas pelo `npm run db:seed`)

Senha padrão para todos os usuários: **`123456`**

| Usuário | E-mail | Papéis nos Projetos de Teste |
| :--- | :--- | :--- |
| Ana Souza | `ana@pastapro98.dev` | `ADMINISTRADOR` em `Portal_Monitoria` e único `ADMINISTRADOR` em `Sistema_Biblioteca` |
| Bruno Lima | `bruno@pastapro98.dev` | `ADMINISTRADOR` em `Portal_Monitoria` |
| Carla Dias | `carla@pastapro98.dev` | `MEMBRO` em `Portal_Monitoria` |
| Diego Alves | `diego@pastapro98.dev` | `MEMBRO` em `Sistema_Biblioteca` |

---

## Scripts Úteis

- `npm run dev` — inicia o Next.js em modo desenvolvimento
- `npm run build` — valida o build de produção
- `npm run db:migrate` — cria/aplica migrations Prisma
- `npm run db:seed` — repopula o banco com os dados iniciais (idempotente)
- `npm run db:studio` — abre o Prisma Studio para inspecionar as tabelas no navegador

---

## Documentação e Diagramas do Projeto

- [docs/SPEC.md](./docs/SPEC.md) — Arquitetura, modelagem, regras de negócio e contratos de API
- [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) — Paleta Win98, bordas 3D, tipografia e componentes obrigatórios
- [docs/BOAS_PRATICAS.md](./docs/BOAS_PRATICAS.md) — Fluxo Git, convenção de branches/commits, checklist de PR e testes cruzados
- [docs/CRONOGRAMA.md](./docs/CRONOGRAMA.md) — Divisão de módulos (*vertical slices*) e calendário de reuniões
- [docs/diagramas/README.md](./docs/diagramas/README.md) — Índice de todos os diagramas `.drawio` (DER, Arquitetura, Casos de Uso, Sequência, Atividades UML e Mapa de Navegação)
- [AGENTS.md](./AGENTS.md) — Regras e skills de IA para todos os integrantes
