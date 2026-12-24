# SPEC — PastaPro98 (Plataforma de Gerenciamento de Projetos e Tarefas)

Especificação técnica enxuta do projeto **PastaPro98** (Trabalho Final de Programação Web 2026.2 — UEPB/CCT), consolidando decisões arquiteturais, modelagem, regras de negócio e contratos de API para alinhar os 4 integrantes.

---

## 1. Objetivo e Identidade

Desenvolver uma plataforma web colaborativa para gerenciamento de usuários, equipes, projetos, tarefas, comentários, histórico automático e relatórios reais, com interface inspirada no **Windows 98 / toque Windows 7 + árvore de diretórios de IDE** (detalhada em `docs/DESIGN_SYSTEM.md`).

---

## 2. Stack e Decisões Técnicas Fechadas

| Camada | Escolha | Motivo |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) + React | Requisito do edital; unifica frontend e backend. |
| **Linguagem** | JavaScript (ESM) | Alinhado às aulas da disciplina; menor atrito para os 4 integrantes. |
| **Estilização** | CSS global de tokens (`src/styles/win98.css`) + CSS Modules | Garante estética fiel ao Windows 98 sem "cara de Tailwind/SaaS". |
| **Banco de Dados** | PostgreSQL via Docker Compose local (`docker-compose.yml`) | Ambiente idêntico nos 4 PCs; aceita qualquer `DATABASE_URL` externa no `.env`. |
| **ORM** | Prisma ORM (`prisma/schema.prisma`) | Requisito do edital; migrations versionadas + `seed.js`. |
| **Autenticação** | JWT (`jose`, HS256) em cookie `HttpOnly` + `bcryptjs` | `jose` valida o JWT tanto no `middleware.js` (Edge) quanto nas APIs (Node). |
| **Arquitetura Backend** | `src/app/api/` (rotas) → `src/services/` (regras) → `src/lib/prisma.js` | Separação clara exigida na avaliação e facilita divisão em *vertical slices*. |

---

## 3. Escopo por Módulo (Vertical Slices)

- **Módulo 1 (Integrante 1):** Cadastro, Login, Logout, Proteção de rotas (`middleware.js`) e Dashboard Home (`Meu Computador/`) com 5 indicadores reais + Projetos Recentes.
- **Módulo 2 (Integrante 2):** Design System 98/IDE (`WinWindow`, `WinButton`, `WinInput`/`WinSelect`, `FileTreeSidebar`, `AddressBar`, `StatusBar`) + CRUD de Projetos (`Meus Projetos` com papel do usuário, visão específica com progresso e tarefas).
- **Módulo 3 (Integrante 2):** Equipes e Participantes (`Participantes.sys`) — listar, adicionar por e-mail, alterar papel (`ADMINISTRADOR`/`MEMBRO`), remover e visualizar tarefas por participante.
- **Módulo 4 (Integrante 3):** Tarefas (`Tarefas/*.tsk`) — CRUD completo, múltiplos responsáveis (`N:N`), filtros/pesquisa (status, prioridade, responsável, prazo) e visualização **Kanban** (Pendente, Em Andamento, Concluída).
- **Módulo 5 (Integrante 4):** Comentários em ordem cronológica (editar/excluir apenas pelo autor) + gravação e exibição automática de `HistoricoTarefa`.
- **Módulo 6 (Integrante 4):** Relatórios e Indicadores (`Relatorios.exe` / `Relatorios_Gerais.exe`) com gráficos reais do banco: distribuição por status, por prioridade, progresso % dos projetos, produtividade por participante e lista de tarefas atrasadas.

### Fora de Escopo (Não implementar)
- Subtarefas aninhadas (profundidade fixa: `Raiz → Projeto → Tarefas / Participantes / Relatórios`).
- Upload de arquivos binários/anexos em nuvem ou notificações em tempo real via WebSockets.
- Recuperação de senha por e-mail SMTP.

---

## 4. Modelagem de Dados (7 Entidades Mínimas)

1. **`Usuario`**: `id (uuid)`, `nome`, `email (@unique)`, `senhaHash?` *(opcional para login via Google)*, `googleId? (@unique)`, `criadoEm`, `atualizadoEm`
2. **`Projeto`**: `id (uuid)`, `nome`, `descricao`, `dataInicio`, `dataPrevistaFim`, `status (PLANEJAMENTO | EM_ANDAMENTO | CONCLUIDO | CANCELADO)`, `criadoEm`, `atualizadoEm`
3. **`MembroProjeto`** *(N:N)*: `projetoId`, `usuarioId`, `papel (ADMINISTRADOR | MEMBRO)`, `adicionadoEm` — `@@id([projetoId, usuarioId])`
4. **`Tarefa`**: `id (uuid)`, `projetoId`, `titulo`, `descricao`, `prioridade (BAIXA | MEDIA | ALTA)`, `status (PENDENTE | EM_ANDAMENTO | CONCLUIDA)`, `dataCriacao`, `prazo`, `atualizadoEm`
5. **`ResponsavelTarefa`** *(N:N)*: `tarefaId`, `usuarioId`, `atribuidoEm` — `@@id([tarefaId, usuarioId])`
6. **`Comentario`**: `id (uuid)`, `tarefaId`, `autorId`, `conteudo`, `criadoEm`, `atualizadoEm`
7. **`HistoricoTarefa`**: `id (uuid)`, `tarefaId`, `usuarioId`, `tipoOperacao (CRIACAO | STATUS | PRIORIDADE | PRAZO | RESPONSAVEIS | EDICAO)`, `valorAnterior?`, `valorNovo?`, `criadoEm`

---

## 5. Regras de Negócio Obrigatórias (Validar no Backend)

1. Rotas internas e endpoints privados (exceto `/api/auth/login` e `/api/auth/cadastro`) exigem usuário autenticado (`401`).
2. Quem cria um projeto torna-se automaticamente `ADMINISTRADOR` em `MembroProjeto`.
3. Apenas `ADMINISTRADOR` do projeto pode editar/excluir o projeto, adicionar/remover participantes e alterar papéis (`403` para `MEMBRO`).
4. Um mesmo usuário **não** pode ser adicionado duas vezes ao mesmo projeto (`409`).
5. O único `ADMINISTRADOR` do projeto **não** pode remover a si próprio nem rebaixar o próprio papel para `MEMBRO` (`400`).
6. Toda tarefa pertence obrigatoriamente a **um único projeto**; apenas participantes do projeto (`ADMINISTRADOR` ou `MEMBRO`) podem visualizar, criar ou atualizar suas tarefas (`403`). **Exclusão de tarefa** é restrita ao **`ADMINISTRADOR`** do projeto (`403` para `MEMBRO`).
7. Somente participantes do projeto podem ser definidos como responsáveis em `ResponsavelTarefa` (`400`).
8. O `prazo` da tarefa **não** pode ser anterior à `dataCriacao` (`400`).
9. Toda criação ou alteração relevante em tarefa (criação, status, prioridade, prazo, responsáveis, título/descrição) grava registro automático em `HistoricoTarefa` dentro da mesma transação/operação.
10. Apenas o autor pode editar ou excluir seus próprios comentários (`403`).

---

## 6. Contratos de API (Base para os 4 Integrantes)

Padrão de resposta de erro: `{ "erro": "Mensagem clara para o usuário" }` com status HTTP semântico (`400`, `401`, `403`, `404`, `409`, `500`).

### Autenticação e Dashboard (Módulo 1)
- `POST /api/auth/cadastro` — cria conta, faz hash com `bcryptjs`, retorna usuário (sem `senhaHash`).
- `POST /api/auth/login` — valida credenciais, grava cookie `HttpOnly` com JWT, retorna usuário.
- `GET /api/auth/google` e `GET /api/auth/google/callback` — *(bônus/estudo)* autenticação OAuth 2.0 com conta Google, criando/vinculando `Usuario` (`googleId`) e emitindo o mesmo cookie `HttpOnly` JWT.
- `POST /api/auth/logout` — limpa o cookie de sessão.
- `GET /api/auth/me` — retorna o usuário autenticado atual.
- `GET /api/dashboard` — retorna os 5 indicadores do usuário logado + lista de projetos recentes.

### Projetos (Módulo 2)
- `GET /api/projetos` — lista projetos dos quais o usuário participa (inclui `meuPapel` e progresso).
- `POST /api/projetos` — cria projeto e vincula criador como `ADMINISTRADOR`.
- `GET /api/projetos/[id]` — detalhes do projeto, administrador(es), contagem de participantes, progresso % e tarefas.
- `PATCH /api/projetos/[id]` — atualiza dados do projeto (somente `ADMINISTRADOR`).
- `DELETE /api/projetos/[id]` — exclui projeto (somente `ADMINISTRADOR`).

### Participantes (Módulo 3)
- `GET /api/projetos/[id]/membros` — lista participantes (`nome`, `email`, `papel`) e opcionalmente tarefas atribuídas.
- `POST /api/projetos/[id]/membros` — adiciona participante por `email` + `papel` (somente `ADMINISTRADOR`).
- `PATCH /api/projetos/[id]/membros/[usuarioId]` — altera papel (somente `ADMINISTRADOR`, bloqueando ficar sem admin).
- `DELETE /api/projetos/[id]/membros/[usuarioId]` — remove participante (somente `ADMINISTRADOR`, bloqueando remover único admin).
- `GET /api/projetos/[id]/membros/[usuarioId]/tarefas` — lista tarefas atribuídas àquele membro no projeto.

### Tarefas (Módulo 4)
- `GET /api/projetos/[id]/tarefas` — lista tarefas com suporte a query params: `status`, `prioridade`, `responsavelId`, `prazoAte`, `busca`.
- `POST /api/projetos/[id]/tarefas` — cria tarefa + `ResponsavelTarefa` + registro `CRIACAO` em `HistoricoTarefa`.
- `GET /api/tarefas/[id]` — detalhes da tarefa, responsáveis, comentários (cronológicos) e histórico (cronológico).
- `PATCH /api/tarefas/[id]` — atualiza campos/responsáveis e grava automaticamente cada mudança em `HistoricoTarefa`.
- `DELETE /api/tarefas/[id]` — exclui tarefa (somente `ADMINISTRADOR` do projeto).

### Comentários e Histórico (Módulo 5)
- `GET /api/tarefas/[id]/comentarios` — lista comentários em ordem cronológica.
- `POST /api/tarefas/[id]/comentarios` — cria comentário na tarefa.
- `PATCH /api/comentarios/[id]` — edita comentário (somente autor).
- `DELETE /api/comentarios/[id]` — exclui comentário (somente autor).
- `GET /api/tarefas/[id]/historico` — lista histórico da tarefa em ordem cronológica.

### Relatórios e Indicadores (Módulo 6)
- `GET /api/relatorios` — indicadores consolidados de todos os projetos do usuário (aceita `?projetoId=` para filtrar por projeto específico):
  - `porStatus` (`PENDENTE`, `EM_ANDAMENTO`, `CONCLUIDA`)
  - `porPrioridade` (`BAIXA`, `MEDIA`, `ALTA`)
  - `progressoProjetos` (`projetoId`, `nome`, `totalTarefas`, `concluidas`, `percentual`)
  - `produtividadeParticipantes` (`usuarioId`, `nome`, `atribuidas`, `concluidas`)
  - `tarefasAtrasadas` (prazo < hoje e status != `CONCLUIDA`)

---

## 7. Diagramas Relacionados

Fonte única viva em `docs/diagramas/` (índice em `docs/diagramas/README.md`):
- `docs/diagramas/02-dados/der-dominio.drawio` — DER completo (7 entidades, chaves compostas `N:N`, `1:N`, enums e `CASCADE`).
- `docs/diagramas/03-arquitetura/camadas-sistema.drawio` — Arquitetura em 5 camadas (Frontend Win98 → Middleware JWT → API → Services → Prisma/PostgreSQL).
- `docs/diagramas/01-requisitos/casos-de-uso.drawio` — Casos de uso e permissões por ator (inclui cadastro/login com Google OAuth 2.0).
- `docs/diagramas/03-arquitetura/sequencia/seq-autenticacao.drawio` — Sequência de login tradicional, Google OAuth 2.0 (Authorization Code Flow) e validação no Middleware Edge.
- `docs/diagramas/01-requisitos/atividades/01-acesso.drawio` — Atividade UML M1 (Cadastro e Login).
- `docs/diagramas/01-requisitos/atividades/02-projetos-equipes.drawio` — Atividade UML M2 e M3 (Projetos e `Participantes.sys`).
- `docs/diagramas/01-requisitos/atividades/03-tarefas.drawio` — Atividade UML M4 (Criação, Atualização e Exclusão de Tarefas).
- `docs/diagramas/01-requisitos/atividades/04-comentarios-relatorios.drawio` — Atividade UML M5 e M6 (Comentários e `Relatorios.exe`).
- `docs/diagramas/04-telas/mapa-navegacao-win98.drawio` — Mapa de navegação das rotas Next.js conectado à metáfora Win98/IDE.
