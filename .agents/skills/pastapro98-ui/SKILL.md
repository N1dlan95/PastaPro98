---
name: pastapro98-ui
description: >-
  Guia de construção de telas e componentes visuais do PastaPro98 seguindo a estética Windows 98 / toque Windows 7 + árvore de diretórios de IDE. Use sempre que criar ou editar páginas React ou CSS no repositório.
---

# Skill: Interface PastaPro98 (Win98 + IDE)

## Regras Obrigatórias

1. **Ler `docs/DESIGN_SYSTEM.md`** antes de criar qualquer tela ou componente.
2. **Usar apenas os tokens CSS de `src/styles/win98.css`** (`--win-bg`, `--win-surface`, `--win-white`, `--win-dark`, `--win-darker`, `--win-light`, `--win-title-active`, `--status-*`, `--prio-*`) e **CSS Modules (`*.module.css`)**.
3. **Zero visual SaaS genérico:**
   - Nada de `border-radius` grande, sombras difusas modernas ou fundos cinza-azulado padrão Tailwind.
   - Botões, janelas e cards usam borda chanfrada 3D **outset**; inputs, selects, listas e árvore de arquivos usam borda **inset**.
   - Botões invertem o chanfro no estado `:active`.
4. **Reutilizar os componentes base** em `src/components/win98/`:
   - `<WinWindow>`, `<WinButton>`, `<WinInput>`, `<WinSelect>`, `<FileTreeSidebar>`, `<AddressBar>`, `<StatusBar>`.
5. **Metáfora de Arquivos:**
   - Dashboard → `Meu Computador/`
   - Projeto → pasta `Nome_Do_Projeto/`
   - Participantes → `Participantes.sys`
   - Tarefas → pasta `Tarefas/` com itens `.tsk`
   - Relatórios → `Relatorios.exe` / `Relatorios_Gerais.exe`
6. **Hooks e UX (requisito do edital):**
   - Usar `useState` e `useEffect` quando aplicável.
   - Toda operação assíncrona deve exibir indicador de carregamento (ampulheta / barra estilo 98) e feedback claro de sucesso ou erro.
   - Garantir responsividade: no mobile/tablet, a árvore lateral vira drawer acionado pelo botão `"Explorar"`.
