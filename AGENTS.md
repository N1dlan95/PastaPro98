# AGENTS.md — Instruções para Agentes de IA no PastaPro98

Leia este arquivo **antes** de criar ou modificar código neste repositório.

## 1. Documentos Obrigatórios de Referência

Antes de implementar qualquer funcionalidade, consulte:
1. `docs/SPEC.md` — Arquitetura, modelagem Prisma, regras de negócio e contratos de API.
2. `docs/DESIGN_SYSTEM.md` — Paleta, bordas chanfradas 3D, tipografia, metáfora Win98/IDE e componentes obrigatórios.
3. `docs/BOAS_PRATICAS.md` — Fluxo Git, convenção de branches/commits, checklist de PR e testes cruzados.
4. `docs/CRONOGRAMA.md` — Divisão de módulos entre os 4 integrantes.

Skills locais disponíveis em `.agents/skills/`:
- `.agents/skills/pastapro98-workflow/SKILL.md` — Define o modo de trabalho ativo (**Tutor / Aprendiz**, **Entrega + Aprendizado** ou **Entrega**) ao iniciar qualquer tarefa.
- `.agents/skills/pastapro98-ui/SKILL.md` — Usar ao criar/editar páginas ou componentes visuais.
- `.agents/skills/pastapro98-backend/SKILL.md` — Usar ao criar/editar rotas de API, services ou queries Prisma.
- `.agents/skills/pastapro98-usability-review/SKILL.md` — Auditoria somente leitura de usabilidade e consistência visual antes de abrir PR de UI.

---

## 1.1 Escolha do Modo de Trabalho (Para Todos os Integrantes)

Ao iniciar uma nova tarefa ou inserir código no repositório, o integrante pode escolher o modo de atuação da IA (detalhes em `.agents/skills/pastapro98-workflow/SKILL.md`):

- **Tutor (Aprendiz):** a IA explica, faz perguntas e dá pistas para o integrante escrever o código principal antes da revisão.
- **Entrega + Aprendizado *(padrão recomendado)*:** *pair programming* em fatias curtas com checkpoints e explicação clara das decisões técnicas.
- **Entrega:** implementação direta em incrementos pequenos com checkpoints em decisões de risco/banco e verificação objetiva.

Se o integrante não informar o modo, confirme em 1 linha ou utilize **Entrega + Aprendizado**.

---

## 2. Regras Inegociáveis do Projeto

- **Linguagem:** Use **JavaScript (`.js` / `.jsx`)** puro com ESM. **Não** introduza TypeScript (`.ts` / `.tsx`).
- **Next.js App Router:** Páginas em `src/app/` e endpoints em `src/app/api/**/route.js`.
- **Separação de Camadas:** Toda lógica de negócio deve viver em `src/services/`. Route Handlers (`route.js`) devem apenas extrair parâmetros/sessão, chamar o service e retornar `NextResponse.json`. **Nunca** coloque regras de negócio ou queries Prisma diretamente em componentes React ou espalhadas em `route.js`.
- **Hooks no Frontend:** Utilize `useState` para estado local/formulários e `useEffect` para carregamento assíncrono conforme exigido pelo edital, sempre exibindo estados de loading e feedback visual (sucesso/erro).
- **Segurança no Backend:** Sempre valide autenticação (`requireAuth`) e autorização (`ADMINISTRADOR` vs `MEMBRO`, autor do comentário, pertencimento ao projeto) no servidor. Nunca confie apenas em esconder botões na UI.
- **Nunca versionar segredos:** Jamais commite `.env`, senhas em texto puro ou tokens.
- **Identidade Visual:** Respeite fielmente `docs/DESIGN_SYSTEM.md` (CSS tokens em `src/styles/win98.css` + CSS Modules). **Não** adicione Tailwind nem componentes com visual SaaS moderno arredondado.

---

## 3. Fluxo Git e Política de IA

- Nunca faça push direto para `main`. Crie branches seguindo `<tipo>/<modulo>-<descricao-curta>` e commits em Conventional Commits.
- **Arguição Técnica:** Sempre explique de forma clara e sucinta ao integrante o que foi criado e por quê, pois todos os membros precisam compreender e explicar o código na apresentação final.
