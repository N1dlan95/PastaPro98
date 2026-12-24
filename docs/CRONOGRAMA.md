# 📅 Cronograma e Divisão de Demandas — PastaPro98

* **Período:** 24/12/2026 a 01/02/2027
* **Equipe:** 4 integrantes *(confirmar autorização do professor para grupo de 4)*
* **Carga horária estimada:** ~3 horas/dia por integrante (em dias úteis)
* **Entrega final:** **01/02/2027**

---

## 1. Divisão de Demandas (Vertical Slices)

Cada integrante é responsável por entregar sua fatia completa (**Banco/API + Regras de Negócio + Frontend**) para evitar gargalos e garantir que todos saibam explicar o sistema na arguição.

| Integrante | Foco Principal | Módulos Cobertos |
| :--- | :--- | :--- |
| **Integrante 1 (Você)** | Setup base, Skills de IA, Banco, Autenticação e Dashboard Home | Pré-sprint + **Módulo 1** |
| **Integrante 2** | Design System 98/IDE, Árvore de Arquivos, Projetos e Equipes | **Módulos 2 e 3** |
| **Integrante 3** | Tarefas, Múltiplos Responsáveis (`N:N`), Filtros e Kanban | **Módulo 4** |
| **Integrante 4** | Comentários, Histórico Automático e Tela de Relatórios/Gráficos (`Relatorios.exe`) | **Módulos 5 e 6** |

> **Documentação (Relatório Técnico em PDF e `README.md`):** responsabilidade **compartilhada pelos 4 integrantes** — cada um documenta a sua própria fatia (regras de negócio, endpoints, decisões técnicas e prints), facilitando também a preparação para a arguição.

---

## 2. Calendário de Execução

| Período | Participantes | Foco & Entregáveis |
| :--- | :--- | :--- |
| **Pré-Sprint (24/12 – 27/12)** | Você | • Setup Next.js + Prisma + banco relacional<br>• `schema.prisma` inicial, `.env.example` e estrutura de pastas<br>• Criação dos `.md` e **skills de IA** (`AGENTS.md` / `SKILL.md`) |
| **Onboarding (28/12 – 30/12)** | Todos (4) | • Kick-off, clone do repo e setup local de todos<br>• Validação do `schema.prisma` + `seed.ts` com dados de teste<br>• Teste das skills de IA e criação das primeiras branches |
| **Semana 1 (02/01 – 08/01)**<br>*(5 dias úteis · ~15h/pessoa)* | Todos (4) | • **Módulo 1:** Cadastro, Login (JWT + `bcryptjs`) e proteção de rotas<br>• **UI 98/IDE:** `<WinWindow>`, `<WinButton>`, `<AddressBar>` e `<FileTreeSidebar>`<br>• **Módulo 2:** Backend e CRUD inicial de Projetos |
| **Semana 2 (11/01 – 15/01)**<br>*(5 dias úteis · ~15h/pessoa)* | Todos (4) | • **Módulo 2:** Projetos na árvore de pastas + papel (`Admin`/`Membro`)<br>• **Módulo 3:** `Participantes.sys` (adicionar por e-mail, papéis, remover, tarefas por membro)<br>• **Módulo 4:** CRUD de Tarefas, responsáveis `N:N` e regras de negócio |
| **Semana 3 (18/01 – 22/01)**<br>*(5 dias úteis · ~15h/pessoa)* | Todos (4) | • **Módulo 4:** Filtros/pesquisa + visualização **Kanban**<br>• **Módulo 5:** Comentários (editar/excluir pelo autor) + gravação automática em `HistoricoTarefa`<br>• **Módulo 6:** Endpoints e gráficos reais (status, prioridade, progresso %, produtividade e atrasadas) |
| **Semana 4 (25/01 – 29/01)**<br>*(5 dias úteis · ~15h/pessoa)* | Todos (4) | • Dashboard Home conectado aos dados reais do banco<br>• Responsividade, estados de loading e feedbacks visuais<br>• **Code Freeze: 27/01** (após essa data, apenas correção de bugs)<br>• **Relatório Técnico em PDF** (cada integrante documenta sua própria fatia: DER/arquitetura, regras e prints) e `README.md` |
| **Reta Final (30/01 – 01/02)** | Todos (4) | • Teste completo em máquina limpa seguindo o `README.md`<br>• Simulado rápido de perguntas da arguição técnica<br>• **Entrega final em 01/02** |

---

## 3. Reuniões Semanais de Alinhamento

Reuniões rápidas (**30 minutos max**) para revisar entregas, destravar impedimentos e validar PRs pendentes.

| Reunião | Data Sugerida | Pauta Principal |
| :--- | :--- | :--- |
| **Kick-off** | **28/12 (seg)** | Apresentar a estrutura, `DESIGN_SYSTEM.md`, `BOAS_PRATICAS.md` e dividir as primeiras issues. |
| **Alinhamento #1** | **04/01 (seg)** | Validar ambiente rodando nos 4 PCs, `seed.ts` e status da Autenticação + UI 98. |
| **Alinhamento #2** | **11/01 (seg)** | Revisar Módulos 1 e 2 prontos; alinhar contratos de API de Participantes e Tarefas. |
| **Alinhamento #3** | **18/01 (seg)** | Checar Tarefas + `ResponsavelTarefa` (`N:N`); destravar Kanban, Histórico e Relatórios. |
| **Alinhamento #4** | **25/01 (seg)** | Revisão geral antes do **Code Freeze (27/01)**; dividir seções do Relatório PDF e prints. |
| **Check-in Final** | **30/01 (sáb)** | Validação do teste em máquina limpa, revisão do PDF e treino para a arguição de 01/02. |