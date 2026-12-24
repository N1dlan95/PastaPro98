# 🛠️ Boas Práticas de Desenvolvimento e Fluxo Git

Guia oficial do repositório **PastaPro98** para manter o código limpo, seguro e padronizado entre os 4 integrantes (e agentes de IA).

---

## 1. Proteção da Branch `main`

* **Nunca faça push direto para a `main`.**
* Ativar no GitHub (*Settings → Branches → Branch protection rules*):
  * Exigir **Pull Request** antes do merge.
  * Exigir **pelo menos 1 aprovação (review)** de outro integrante.
  * Exigir que o build/lint passe sem erros antes do merge.

---

## 2. Convenção de Branches

Formato: `<tipo>/<modulo>-<descricao-curta>` (em minúsculas, sem acentos, usando hífens).

| Prefixo | Uso | Exemplo |
| :--- | :--- | :--- |
| `feat/` | Nova funcionalidade | `feat/m4-kanban-tarefas` |
| `fix/` | Correção de bug | `fix/m3-ultimo-admin` |
| `style/` | Ajustes visuais / CSS 98 | `style/ui-arvore-arquivos` |
| `docs/` | Documentação / README / `.md` | `docs/atualiza-cronograma` |
| `refactor/` | Refatoração sem mudar regra | `refactor/services-tarefa` |
| `chore/` | Configs, Prisma, deps, skills | `chore/setup-prisma-seed` |

---

## 3. Convenção de Commits (Conventional Commits)

Formato: `<tipo>(<escopo>): <resumo no imperativo>`

* `feat(auth): implementa login com JWT e bcryptjs`
* `feat(tarefas): adiciona filtro por status e prioridade`
* `fix(participantes): impede remocao do ultimo admin do projeto`
* `style(ui): aplica bordas chanfradas no componente WinButton`
* `docs(readme): adiciona instrucoes de setup e migrations`

---

## 4. Fluxo de Pull Request (PR) e Code Review

1. **PRs pequenos e frequentes:** prefira abrir 1 PR por funcionalidade/tela em vez de um PR gigante no fim da semana.
2. **Descrição obrigatória no PR:**
   * O que foi feito (resumo curto).
   * Como testar (passo a passo ou rota/tela).
   * Print/GIF se houver alteração visual.
3. **Checklist de Review (quem aprova verifica):**
   * O código segue a separação **rotas → services/controllers → Prisma**?
   * Não há credenciais, `.env` ou senhas em texto puro no diff?
   * A interface segue o `DESIGN_SYSTEM.md` (sem cara de Tailwind/SaaS padrão)?
   * Regras de autorização (`Admin` vs `Membro`, dono do comentário) estão validadas no **backend**?

---

## 5. Testes Cruzados (Cross-Testing)

Quem desenvolveu uma funcionalidade **não** é quem faz o teste final dela. A cada semana, fazemos troca para testar no ambiente local após o merge:

* **Integrante 1** testa as entregas do **Integrante 2** (Projetos & Equipes).
* **Integrante 2** testa as entregas do **Integrante 3** (Tarefas & Kanban).
* **Integrante 3** testa as entregas do **Integrante 4** (Comentários, Histórico & Relatórios).
* **Integrante 4** testa as entregas do **Integrante 1** (Cadastro, Login & Dashboard Home).

### Regras de Negócio Críticas para Testar Sempre
* Usuário não autenticado é bloqueado em rotas internas e endpoints privados.
* Apenas `Administrador` adiciona/remove participantes e altera papéis.
* Último `Administrador` do projeto **não** pode remover a si próprio.
* Mesmo usuário **não** pode ser adicionado duas vezes ao mesmo projeto.
* Prazo da tarefa **não** pode ser anterior à data de criação.
* Somente participantes do projeto podem ser responsáveis por suas tarefas.
* Alterações em tarefa (status, prioridade, prazo, responsáveis, título/descrição) gravam registro automático em `HistoricoTarefa`.
* Apenas o autor pode editar ou excluir seus próprios comentários.

---

## 6. Regras de Uso de IA no Projeto

* O uso de IA é permitido, mas **todo código gerado deve ser lido e compreendido** antes de abrir PR (na arguição técnica, todos precisam saber explicar as decisões).
* Sempre instruir a IA a ler `docs/DESIGN_SYSTEM.md` e `docs/BOAS_PRATICAS.md` antes de gerar novos arquivos.