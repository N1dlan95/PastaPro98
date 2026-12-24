---
name: pastapro98-backend
description: >-
  Guia de implementação de rotas de API, services, autorização e acesso ao banco com Prisma no PastaPro98. Use sempre que criar ou alterar endpoints em src/app/api/, regras em src/services/ ou o schema.prisma.
---

# Skill: Backend & Regras de Negócio PastaPro98

## Fluxo Obrigatório (Rotas → Services → Prisma)

1. **Route Handler (`src/app/api/**/route.js`):**
   - Mantém o arquivo fino: valida sessão com `requireAuth()`, lê `params`/`searchParams`/`request.json()`, chama a função correspondente em `src/services/` e retorna `NextResponse.json(...)`.
   - Trata erros de domínio (`AppError`) via helper padronizado retornando `{ erro: "..." }` com o status HTTP correto (`400`, `401`, `403`, `404`, `409`).
2. **Service (`src/services/*Service.js`):**
   - Concentra validações, checagens de permissão (`ADMINISTRADOR` vs `MEMBRO`, pertencimento ao projeto, autor do comentário) e chamadas ao `prisma` (`src/lib/prisma.js`).
   - **Nunca** retornar `senhaHash` nas respostas de usuário (use sempre `select` explícito).
3. **Checklist de Regras Críticas (sempre validar no service):**
   - Criador do projeto vira `ADMINISTRADOR` automaticamente.
   - Apenas `ADMINISTRADOR` edita/exclui projeto, adiciona/remove participantes ou altera papéis.
   - Mesmo usuário não pode ser adicionado duas vezes ao mesmo projeto (`409`).
   - Único `ADMINISTRADOR` não pode se remover nem se rebaixar para `MEMBRO` (`400`).
   - Prazo da tarefa não pode ser anterior à data de criação (`400`).
   - Apenas participantes do projeto podem ser responsáveis por suas tarefas (`400`).
   - Alterações em tarefa (criação, status, prioridade, prazo, responsáveis, título/descrição) devem gravar `HistoricoTarefa` automaticamente na mesma transação (`prisma.$transaction`).
   - Apenas o autor pode editar ou excluir seus próprios comentários (`403`).
4. **Linguagem:** Apenas JavaScript (ESM). Não usar TypeScript.
