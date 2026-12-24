---
name: pastapro98-usability-review
description: >-
  Audita telas, componentes e fluxos do PastaPro98 em modo estritamente SOMENTE LEITURA quanto à usabilidade, acessibilidade básica e aderência ao Design System Windows 98 / IDE. Use ao concluir uma tela, modal ou formulário antes de abrir PR. Não use para alterar código diretamente nem para revisar backend.
---

# Skill: Auditoria de Usabilidade e Consistência Visual (PastaPro98)

## Contrato Estrito Somente Leitura

- **Nunca** edite arquivos de interface, CSS ou código durante esta auditoria.
- Inspecione componentes React, CSS Modules, `src/styles/win98.css` e capturas de tela apenas como evidência, entregando achados objetivos e o menor ajuste recomendado.

## Quando Usar

- Ao finalizar uma nova tela, modal, formulário ou componente antes de commitar/abrir PR.
- Para auditar consistência entre telas de integrantes diferentes (ex.: botões, espaçamentos, barra de endereço, barra de status).

## 8 Eixos de Auditoria (+ Regras Win98/IDE)

1. **Disposição e padrão de botões/ações:** posição consistente em janelas e formulários, no máximo 1 ação primária por bloco, confirmação explícita para ações destrutivas (excluir projeto/tarefa/comentário/participante) e rótulos claros (*"Salvar Tarefa"* em vez de *"OK"*).
2. **Tipografia e legibilidade:** uso consistente de `'Segoe UI', Tahoma` na UI (`12px`–`14px`) e `'Courier New', Consolas` para caminhos e extensões (`.tsk`, `.sys`, `.exe`), sem textos minúsculos ou hierarquia confusa.
3. **Cores, contraste e tokens Win98:** aderência estrita aos tokens de `src/styles/win98.css` (sinalizar cores hardcoded fora do padrão ou estética SaaS/Tailwind), contraste legível (WCAG AA: `>= 4.5:1` texto normal) e nunca depender só de cor para indicar status/prioridade (exibir texto/badge junto).
4. **Disposição da informação e metáfora de arquivos:** agrupamento lógico por proximidade, bordas 3D corretas (`outset` em botões/janelas/cards, `inset` em inputs/listas/árvore), profundidade fixa da árvore e tela escaneável sem poluição visual.
5. **Formulários e prevenção de erros:** `<label>` sempre visível (não depender apenas de `placeholder`), campos obrigatórios indicados e mensagens de erro próximas ao campo explicando como corrigir (ex.: prazo anterior à criação).
6. **Feedback e estados:** cobertura de *loading* (ampulheta / barra 98), *empty state* orientativo, mensagens de sucesso/erro e botões desabilitados com motivo claro (ex.: ações restritas a `ADMINISTRADOR`).
7. **Navegação e consistência entre telas:** `<AddressBar>` refletindo o caminho atual, item ativo destacado na `<FileTreeSidebar>` e `<StatusBar>` atualizada.
8. **Acessibilidade básica e responsividade:** navegação por teclado (`Tab`, foco visível), área clicável confortável e funcionamento no mobile/tablet (árvore retrátil como *drawer* acionado pelo botão `"Explorar"`).

## Formato de Saída

Classifique cada achado como **Crítico**, **Importante** ou **Sugestão**:

```text
[Severidade] Arquivo/Tela:linha → Eixo → Problema observado → Impacto no usuário → Menor ajuste recomendado
```

Se a interface estiver consistente e aderente ao `docs/DESIGN_SYSTEM.md`, declare isso diretamente. No modo **Tutor (Aprendiz)**, explique brevemente o princípio de usabilidade por trás dos achados críticos e importantes.
