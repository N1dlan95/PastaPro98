# 📋 Backlog Detalhado de Tarefas — PastaPro98

Backlog oficial do projeto **PastaPro98**, quebrado por integrante em *vertical slices* prontas para virar Issues no GitHub Projects.

> **Referências obrigatórias antes de iniciar qualquer task:**
> - [SPEC.md](./SPEC.md) — Entidades, 10 regras de negócio e contratos de API.
> - [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — Tokens Win98, bordas 3D e componentes obrigatórios.
> - [BOAS_PRATICAS.md](./BOAS_PRATICAS.md) — Branches, Conventional Commits, PRs e Cross-Testing.
> - [CRONOGRAMA.md](./CRONOGRAMA.md) — Datas, Code Freeze (**27/01**) e Entrega Final (**01/02**).

---

## Como usar este backlog

1. **Uma branch por task** seguindo `<tipo>/<modulo>-<descricao-curta>`.
2. **Ordem de prioridade:** tasks marcadas com ⚡ **Destrava o time** devem ser abertas e mergeadas primeiro para manter os 4 integrantes trabalhando em paralelo.
3. **Regra de ouro de camadas:** `src/app/api/**/route.js` apenas valida entrada/sessão e chama `src/services/*.js`. Nunca colocar regra de negócio ou Prisma direto em componentes React.
4. **Documentação compartilhada:** cada integrante documenta sua própria fatia no Relatório Técnico em PDF (regras, rotas e prints).

---

## 🔧 Base Comum — Pré-Sprint e Onboarding (24/12 – 30/12)

### `T0.1` ⚡ Setup do banco, Prisma Schema e cliente compartilhado
- **Responsável:** Integrante 1 | **Período:** Pré-Sprint (24/12 – 27/12)
- **Branch:** `chore/setup-prisma-schema`
- **O que fazer:**
  - Configurar `prisma/schema.prisma` com as 7 entidades mínimas (`Usuario`, `Projeto`, `MembroProjeto`, `Tarefa`, `ResponsavelTarefa`, `Comentario`, `HistoricoTarefa`) e seus enums/chaves compostas (`@@id`).
  - Validar `docker-compose.yml` (PostgreSQL) e `.env.example`.
  - Criar `src/lib/prisma.js` (singleton do Prisma Client) e gerar a migration inicial.
- **Critérios de aceite:**
  - `docker compose up -d` sobe o PostgreSQL sem erro.
  - `npx prisma migrate dev` cria todas as 7 tabelas corretamente.

### `T0.2` ⚡ Script de Seed realista para destravar desenvolvimento paralelo
- **Responsável:** Integrante 1 | **Período:** Onboarding (28/12 – 30/12)
- **Branch:** `chore/setup-prisma-seed` | **Depende de:** `T0.1`
- **O que fazer:**
  - Criar `prisma/seed.js` populando: 4 usuários (senhas com `bcryptjs`), 2+ projetos, vínculos `ADMINISTRADOR` e `MEMBRO`, tarefas em todos os status (`PENDENTE`, `EM_ANDAMENTO`, `CONCLUIDA`) e prioridades, incluindo **tarefas atrasadas** (`prazo < hoje`), múltiplos responsáveis (`N:N`), comentários e histórico.
  - Configurar o script de seed no `package.json`.
- **Critérios de aceite:**
  - `npx prisma db seed` executa de forma idempotente (sem duplicar registros se rodado novamente).
  - Permite testar Dashboard e Relatórios antes mesmo das telas de cadastro/criação existirem.

### `T0.3` Onboarding nos 4 PCs e proteção da `main`
- **Responsável:** Todos (4) | **Período:** Onboarding (28/12 – 30/12)
- **O que fazer:**
  - Clonar repositório, configurar `.env`, subir banco via Docker, rodar migrations + seed e subir `npm run dev`.
  - Ativar proteção da branch `main` no GitHub (PR + 1 revisão obrigatória).
  - Cada integrante cria sua primeira branch de trabalho.
- **Critérios de aceite:**
  - Projeto rodando localmente nos 4 computadores sem erros.

---

## 👤 Integrante 1 — Módulo 1: Autenticação & Dashboard Home

### `T1.1` ⚡ Infraestrutura de Sessão JWT (`jose`) e Proteção de Rotas
- **Período:** Semana 1 (02/01 – 08/01) | **Branch:** `feat/m1-auth-jwt-middleware` | **Depende de:** `T0.1`
- **O que fazer:**
  - Criar `src/lib/auth.js` com geração/validação de JWT (`jose`, HS256), leitura/gravação de cookie `HttpOnly` e helper `requireAuth(request)` que retorna o usuário autenticado ou erro `401`.
  - Criar `src/middleware.js` bloqueando acesso às rotas internas quando não autenticado (liberando `/login`, `/cadastro`, `/api/auth/login`, `/api/auth/cadastro`).
- **Critérios de aceite:**
  - Qualquer rota privada da API retorna `401` `{ "erro": "..." }` sem cookie válido.
  - Páginas internas redirecionam para `/login` quando o usuário não está logado.

### `T1.2` Backend de Autenticação (`authService` + rotas `/api/auth/*`)
- **Período:** Semana 1 (02/01 – 08/01) | **Branch:** `feat/m1-api-auth` | **Depende de:** `T1.1`
- **O que fazer:**
  - Criar `src/services/authService.js` (validação de e-mail único, hash com `bcryptjs`, verificação de senha).
  - Criar rotas:
    - `POST /api/auth/cadastro`
    - `POST /api/auth/login`
    - `POST /api/auth/logout`
    - `GET /api/auth/me`
- **Critérios de aceite:**
  - `senhaHash` nunca é retornada nas respostas JSON.
  - E-mail duplicado no cadastro retorna `409`; credenciais inválidas no login retornam `401`.

### `T1.3` Telas de Cadastro e Login (Estética Win98)
- **Período:** Semana 1 (02/01 – 08/01) | **Branch:** `feat/m1-ui-login-cadastro` | **Depende de:** `T1.2`
- **O que fazer:**
  - Criar páginas `src/app/login/page.jsx` e `src/app/cadastro/page.jsx` em janela centralizada estilo diálogo de logon do Windows 98.
  - Usar `useState` para campos, estado de loading e mensagens claras de erro/sucesso; redirecionar para o Dashboard após login.
- **Critérios de aceite:**
  - Fluxo completo cadastro → login → acesso interno → logout funcionando na UI.

### `T1.4` Backend do Dashboard Home (`GET /api/dashboard`)
- **Período:** Semana 2–3 | **Branch:** `feat/m1-api-dashboard` | **Depende de:** `T0.2`, `T1.1`
- **O que fazer:**
  - Criar `src/services/dashboardService.js` e `GET /api/dashboard` retornando os **5 indicadores reais** do usuário autenticado (projetos que participa, tarefas atribuídas, pendentes/em andamento, concluídas, tarefas atrasadas) + lista de **Projetos Recentes** com papel e progresso %.
- **Critérios de aceite:**
  - Retorna apenas dados dos projetos em que o usuário logado é membro.
  - Valores conferem com os registros reais do banco (`seed.js`).

### `T1.5` Tela Dashboard Home (`Meu Computador/`) conectada à API
- **Período:** Semana 4 (25/01 – 27/01) | **Branch:** `feat/m1-ui-dashboard` | **Depende de:** `T1.4`, `T2.1`, `T2.2`
- **O que fazer:**
  - Implementar a página inicial (`Meu Computador/`) carregando `/api/dashboard` com `useEffect` + `useState` (loading e erro).
  - Exibir os 5 indicadores em cards chanfrados Win98, atalhos para Projetos Recentes e alimentar a `<StatusBar>` com alertas (ex.: tarefas atrasadas).
- **Critérios de aceite:**
  - Zero dados mockados; tudo refletindo o banco em tempo real.
  - Responsivo em desktop e mobile.

*(Opcional / Bônus se sobrar tempo antes de 27/01: `T1.6` — OAuth 2.0 com Google em `/api/auth/google` e `/api/auth/google/callback`.)*

---

## 👤 Integrante 2 — Módulos 2 e 3: Design System 98/IDE, Projetos e Equipes

### `T2.1` ⚡ Componentes Base do Design System Win98/IDE
- **Período:** Semana 1 (02/01 – 08/01) | **Branch:** `style/ui-componentes-win98` | **Depende de:** `T0.1`
- **O que fazer:**
  - Revisar tokens em `src/styles/win98.css` conforme `docs/DESIGN_SYSTEM.md`.
  - Criar os componentes reutilizáveis em `src/components/ui/` (com CSS Modules):
    - `<WinWindow>` (barra de título com gradiente ativo, ícone, bordas chanfradas)
    - `<WinButton>` (chanfro outset e efeito `:active` invertido)
    - `<WinInput>` e `<WinSelect>` (bordas inset)
    - `<AddressBar>` (breadcrumb em fonte monoespaçada)
    - `<StatusBar>` (rodapé fixo com resumo do usuário e alertas)
- **Critérios de aceite:**
  - Componentes documentados com props simples e prontos para os outros 3 integrantes importarem.
  - Sem Tailwind e fiel às cores/fontes de `docs/DESIGN_SYSTEM.md`.

### `T2.2` ⚡ Shell da Aplicação + `<FileTreeSidebar>` (Desktop & Mobile)
- **Período:** Semana 1 (02/01 – 08/01) | **Branch:** `feat/m2-shell-file-tree` | **Depende de:** `T2.1`
- **O que fazer:**
  - Criar `<FileTreeSidebar>` com a hierarquia fixa: `Meu Computador → Meus Projetos → [Projeto]/ (Participantes.sys, Tarefas/, Relatorios.exe) → Relatorios_Gerais.exe`.
  - Implementar o layout shell autenticado (sidebar fixa no desktop; drawer acionado por botão `"Explorar"` no tablet/mobile).
- **Critérios de aceite:**
  - Navegação fluida entre Dashboard, Projetos, Participantes, Tarefas e Relatórios sem quebrar o layout no mobile.

### `T2.3` Backend CRUD de Projetos (`projetoService` + `/api/projetos/*`)
- **Período:** Semana 1–2 | **Branch:** `feat/m2-api-projetos` | **Depende de:** `T0.1`, `T1.1`
- **O que fazer:**
  - Criar `src/services/projetoService.js` e rotas:
    - `GET /api/projetos` (lista projetos do usuário com `meuPapel` e progresso %)
    - `POST /api/projetos` (cria projeto e vincula criador como `ADMINISTRADOR` na mesma transação)
    - `GET /api/projetos/[id]` (detalhes, admins, contagem de membros, progresso % e resumo de tarefas)
    - `PATCH /api/projetos/[id]` (somente `ADMINISTRADOR` → `403` para `MEMBRO`)
    - `DELETE /api/projetos/[id]` (somente `ADMINISTRADOR` → `403` para `MEMBRO`)
- **Critérios de aceite:**
  - Usuário fora do projeto recebe `403` ao tentar ver/editar/excluir.
  - Criador sempre vira `ADMINISTRADOR` automaticamente.

### `T2.4` Telas de Projetos (`Meus Projetos` + Detalhes do Projeto)
- **Período:** Semana 2 (11/01 – 15/01) | **Branch:** `feat/m2-ui-projetos` | **Depende de:** `T2.2`, `T2.3`
- **O que fazer:**
  - Tela de listagem `Meus Projetos` mostrando pastas, status, progresso % e papel do usuário (`Admin`/`Membro`), além de modal/formulário de criar/editar projeto.
  - Tela de visão geral do projeto específico + sincronização da lista de projetos na `<FileTreeSidebar>`.
- **Critérios de aceite:**
  - `useEffect` + `useState` com loading e feedback de erro/sucesso.
  - Ações de editar/excluir respeitam o papel do usuário (mantendo bloqueio real no backend).

### `T2.5` Backend de Equipes e Participantes (`membroService` + `/api/projetos/[id]/membros/*`)
- **Período:** Semana 2 (11/01 – 15/01) | **Branch:** `feat/m3-api-participantes` | **Depende de:** `T2.3`
- **O que fazer:**
  - Criar `src/services/membroService.js` e rotas:
    - `GET /api/projetos/[id]/membros`
    - `POST /api/projetos/[id]/membros` (adicionar por `email` + `papel`, só `ADMINISTRADOR`)
    - `PATCH /api/projetos/[id]/membros/[usuarioId]` (alterar papel, só `ADMINISTRADOR`)
    - `DELETE /api/projetos/[id]/membros/[usuarioId]` (remover membro, só `ADMINISTRADOR`)
    - `GET /api/projetos/[id]/membros/[usuarioId]/tarefas` (listar tarefas atribuídas ao membro)
- **Critérios de aceite:**
  - Impede adicionar mesmo usuário duas vezes (`409`).
  - Impede o único `ADMINISTRADOR` de se remover ou rebaixar para `MEMBRO` (`400`).
  - `MEMBRO` tentando adicionar/alterar/remover recebe `403`.

### `T2.6` Tela `Participantes.sys` (Gestão de Equipe do Projeto)
- **Período:** Semana 2 (11/01 – 15/01) | **Branch:** `feat/m3-ui-participantes` | **Depende de:** `T2.4`, `T2.5`
- **O que fazer:**
  - Criar interface `Participantes.sys` dentro do projeto listando nome, e-mail e papel.
  - Formulário para adicionar por e-mail + seletor de papel, ações de promover/rebaixar/remover e painel/modal para ver as tarefas atribuídas a cada participante.
- **Critérios de aceite:**
  - Exibe mensagens amigáveis quando a API retorna `400`, `403`, `404` (e-mail inexistente) ou `409` (já é membro).

---

## 👤 Integrante 3 — Módulo 4: Tarefas, Responsáveis N:N, Filtros e Kanban

### `T3.1` Backend CRUD de Tarefas e Múltiplos Responsáveis (`N:N`)
- **Período:** Semana 2 (11/01 – 15/01) | **Branch:** `feat/m4-api-tarefas` | **Depende de:** `T0.1`, `T1.1`
- **O que fazer:**
  - Criar `src/services/tarefaService.js` e rotas:
    - `GET /api/projetos/[id]/tarefas`
    - `POST /api/projetos/[id]/tarefas` (cria tarefa + vínculos em `ResponsavelTarefa`)
    - `GET /api/tarefas/[id]` (retorna tarefa, responsáveis, comentários e histórico ordenados)
    - `PATCH /api/tarefas/[id]` (atualiza campos e lista de responsáveis `N:N`)
    - `DELETE /api/tarefas/[id]` (somente `ADMINISTRADOR` do projeto → `403` para `MEMBRO`)
- **Critérios de aceite:**
  - Apenas membros do projeto podem ver/criar/editar tarefas (`403` para externos).
  - Valida que **todos** os `responsavelIds` pertencem ao projeto (`400`).
  - Valida que `prazo >= dataCriacao` (`400`).

### `T3.2` Integração de Tarefas com Gravação Automática de Histórico
- **Período:** Semana 2–3 | **Branch:** `feat/m4-tarefas-historico` | **Depende de:** `T3.1`, `T4.1`
- **O que fazer:**
  - Na criação (`POST`) e edição (`PATCH`) de tarefa dentro de `tarefaService.js`, usar `prisma.$transaction` para chamar `registrarHistorico(tx, ...)` (fornecido pelo Integrante 4 em `T4.1`) registrando `CRIACAO`, `STATUS`, `PRIORIDADE`, `PRAZO`, `RESPONSAVEIS` e `EDICAO` (título/descrição) com `valorAnterior` e `valorNovo`.
- **Critérios de aceite:**
  - Alterar qualquer campo relevante da tarefa grava automaticamente o registro correspondente em `HistoricoTarefa` na mesma transação.

### `T3.3` Filtros e Pesquisa de Tarefas (Backend + Frontend)
- **Período:** Semana 3 (18/01 – 22/01) | **Branch:** `feat/m4-filtros-tarefas` | **Depende de:** `T3.1`
- **O que fazer:**
  - Estender `GET /api/projetos/[id]/tarefas` para suportar query params: `status`, `prioridade`, `responsavelId`, `prazoAte` e `busca` (título/descrição).
  - Criar barra de filtros Win98 na tela de tarefas do projeto, reagindo com `useState` + `useEffect` e botão de limpar filtros.
- **Critérios de aceite:**
  - Filtros podem ser combinados entre si e executam a filtragem real no banco (via Prisma `where`).

### `T3.4` Telas de Lista (`Tarefas/*.tsk`), Formulário e Detalhes da Tarefa
- **Período:** Semana 2–3 | **Branch:** `feat/m4-ui-tarefas` | **Depende de:** `T2.1`, `T3.1`
- **O que fazer:**
  - Tela de lista de tarefas do projeto (`Tarefas/`) com badges de status/prioridade, destaque visual para atrasadas e botão `+ Nova Tarefa`.
  - Formulário de criação/edição com seleção múltipla de responsáveis (apenas membros do projeto).
  - Tela de detalhes da tarefa (`*.tsk`) deixando espaço/slot pronto para os componentes de Comentários e Histórico do Integrante 4.
- **Critérios de aceite:**
  - Feedback visual de loading, validação de prazo no form (e exibição de erros da API) e bloqueio de exclusão para não-admin.

### `T3.5` Visualização Kanban (`PENDENTE` / `EM_ANDAMENTO` / `CONCLUIDA`)
- **Período:** Semana 3 (18/01 – 22/01) | **Branch:** `feat/m4-kanban-tarefas` | **Depende de:** `T3.3`, `T3.4`
- **O que fazer:**
  - Adicionar alternância de visualização **Lista ↔ Kanban** dentro de `Tarefas/` do projeto.
  - Exibir 3 colunas (`Pendente`, `Em Andamento`, `Concluída`) permitindo mover a tarefa entre colunas (botões de ação rápida e/ou drag-and-drop), chamando `PATCH /api/tarefas/[id]` e registrando no histórico.
- **Critérios de aceite:**
  - Mudança de coluna persiste no banco, respeita os filtros ativos e funciona bem em telas menores.

---

## 👤 Integrante 4 — Módulos 5 e 6: Comentários, Histórico e Relatórios/Gráficos

### `T4.1` ⚡ Service e API de Histórico Automático (`HistoricoTarefa`)
- **Período:** Semana 2 (11/01 – 15/01) | **Branch:** `feat/m5-api-historico` | **Depende de:** `T0.1`, `T1.1`
- **O que fazer:**
  - Criar `src/services/historicoService.js` exportando:
    - `registrarHistorico(tx, { tarefaId, usuarioId, tipoOperacao, valorAnterior, valorNovo })` (aceitando `tx` de transação Prisma ou `prisma` padrão) — **mergear cedo para destravar `T3.2`**.
    - `listarHistoricoPorTarefa(tarefaId, usuarioId)` validando pertencimento ao projeto.
  - Criar rota `GET /api/tarefas/[id]/historico` retornando registros em ordem cronológica com nome do usuário.
- **Critérios de aceite:**
  - Contrato de `registrarHistorico` documentado e validado com o Integrante 3.
  - Usuário fora do projeto recebe `403`.

### `T4.2` Backend de Comentários (`comentarioService` + `/api/tarefas/[id]/comentarios`)
- **Período:** Semana 3 (18/01 – 22/01) | **Branch:** `feat/m5-api-comentarios` | **Depende de:** `T0.1`, `T1.1`
- **O que fazer:**
  - Criar `src/services/comentarioService.js` e rotas:
    - `GET /api/tarefas/[id]/comentarios` (ordem cronológica, com dados do autor)
    - `POST /api/tarefas/[id]/comentarios` (apenas membros do projeto)
    - `PATCH /api/comentarios/[id]` (somente o autor → `403` para outros, mesmo `ADMINISTRADOR`)
    - `DELETE /api/comentarios/[id]` (somente o autor → `403` para outros)
- **Critérios de aceite:**
  - Conteúdo vazio retorna `400`.
  - Regra 10 do `SPEC.md` (apenas autor edita/exclui) garantida no servidor.

### `T4.3` Componentes de Comentários e Linha do Tempo de Histórico na Tarefa
- **Período:** Semana 3 (18/01 – 22/01) | **Branch:** `feat/m5-ui-comentarios-historico` | **Depende de:** `T2.1`, `T4.1`, `T4.2`
- **O que fazer:**
  - Criar componentes `<TarefaComentarios tarefaId={...} />` e `<TarefaHistorico tarefaId={...} />` (com abas ou seções Win98) e plugá-los na tela de detalhes da tarefa (`T3.4`).
  - Permitir criar, editar e excluir próprios comentários com atualização imediata da lista e feedback visual.
- **Critérios de aceite:**
  - Histórico exibe claramente quem mudou o quê, de qual valor anterior para qual valor novo e data/hora.
  - Botões de editar/excluir comentário aparecem apenas para o autor (com validação mantida no backend).

### `T4.4` Backend de Relatórios e Indicadores (`GET /api/relatorios`)
- **Período:** Semana 3 (18/01 – 22/01) | **Branch:** `feat/m6-api-relatorios` | **Depende de:** `T0.2`, `T1.1`
- **O que fazer:**
  - Criar `src/services/relatorioService.js` e `GET /api/relatorios` (aceitando `?projetoId=` opcional) retornando agregações reais do banco:
    - `porStatus` (`PENDENTE`, `EM_ANDAMENTO`, `CONCLUIDA`)
    - `porPrioridade` (`BAIXA`, `MEDIA`, `ALTA`)
    - `progressoProjetos` (`projetoId`, `nome`, `totalTarefas`, `concluidas`, `percentual`)
    - `produtividadeParticipantes` (`usuarioId`, `nome`, `atribuidas`, `concluidas`)
    - `tarefasAtrasadas` (`prazo < hoje` e `status != CONCLUIDA`)
- **Critérios de aceite:**
  - Considera apenas projetos em que o usuário autenticado participa; se `?projetoId=` for de um projeto externo, retorna `403`.
  - Todos os cálculos vêm de dados reais do banco (testável já com `seed.js`).

### `T4.5` Telas `Relatorios.exe` e `Relatorios_Gerais.exe` (Gráficos Reais)
- **Período:** Semana 3–4 | **Branch:** `feat/m6-ui-relatorios` | **Depende de:** `T2.1`, `T4.4`
- **O que fazer:**
  - Criar telas `Relatorios.exe` (filtrado pelo projeto selecionado) e `Relatorios_Gerais.exe` (visão consolidada com filtro opcional de projeto).
  - Renderizar gráficos reais (ex.: barras/pizza/progresso em estilo compatível com o tema Win98) para status, prioridade, progresso % dos projetos, produtividade por participante e tabela de tarefas atrasadas com destaque em vermelho (`--status-atrasada`).
- **Critérios de aceite:**
  - Estados de loading, estado vazio (quando não há tarefas) e responsividade funcionando.

---

## 🏁 Fechamento Compartilhado — Semana 4 e Reta Final (25/01 – 01/02)

### `TF.1` Testes Cruzados (Cross-Testing) & Correção de Bugs
- **Responsável:** Todos (4) | **Prazo:** até **27/01 (Code Freeze)** (fixes até 29/01)
- **Matriz de revisão (conforme `BOAS_PRATICAS.md`):**
  - Integrante 1 testa entregas do Integrante 2 (Módulos 2 e 3).
  - Integrante 2 testa entregas do Integrante 3 (Módulo 4).
  - Integrante 3 testa entregas do Integrante 4 (Módulos 5 e 6).
  - Integrante 4 testa entregas do Integrante 1 (Módulo 1).
- **Critérios de aceite:**
  - Todas as 10 regras de negócio do `SPEC.md` validadas manualmente (incluindo tentativas de burlar pela API).

### `TF.2` Relatório Técnico em PDF (Compartilhado) e `README.md` Final
- **Responsável:** Todos (4) | **Período:** 25/01 – 29/01 | **Branch:** `docs/relatorio-readme-final`
- **O que fazer:**
  - Cada integrante escreve a seção da **sua própria fatia** (arquitetura/services, regras de negócio implementadas, rotas e prints das telas).
  - Consolidar DER, diagramas (`docs/diagramas/`), introdução e conclusão no Relatório Técnico em PDF.
  - Atualizar `README.md` com passo a passo completo de instalação, `.env`, Docker, migrations, seed e execução.
- **Critérios de aceite:**
  - PDF completo, padronizado e sem seções pendentes.

### `TF.3` Teste em Máquina Limpa e Simulado da Arguição Técnica
- **Responsável:** Todos (4) | **Período:** 30/01 – 01/02
- **O que fazer:**
  - Clonar o repositório em pasta/ambiente limpo e seguir **exclusivamente** o `README.md` para garantir que o avaliador conseguirá rodar o projeto.
  - Fazer rodada rápida de perguntas técnicas sobre banco, JWT, autorização, transações do histórico e decisões de UI.
- **Critérios de aceite:**
  - Projeto sobe do zero em máquina limpa sem ajustes manuais fora do `README.md`.
  - Entrega final realizada em **01/02/2027**.
