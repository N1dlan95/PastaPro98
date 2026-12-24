# 🎨 Design System — PastaPro98

Especificação visual e estrutural da interface da plataforma **PastaPro98**, unindo a estética clássica do **Windows 98 / Windows 7** com a organização em **árvore de diretórios de IDEs** (ex: VS Code / Windows Explorer).

---

## 1. Conceito Visual e Metáfora

O sistema deve transmitir a sensação de uma **estação de trabalho agrupada, leve e facilitada**. Em vez de um layout SaaS genérico, cada entidade do sistema é representada como um elemento de um gerenciador de arquivos:

| Entidade / Módulo | Representação Visual (Metáfora) |
| :--- | :--- |
| **Dashboard (Home)** | `Meu Computador/` (visão geral + indicadores + recentes) |
| **Projeto** | Pasta de diretório (ex: `Portal_Monitoria/`) |
| **Participantes / Equipe** | Arquivo de sistema (ex: `Participantes.sys`) |
| **Tarefas** | Pasta `Tarefas/` contendo arquivos `.tsk` (ex: `ajustar_painel.tsk`) |
| **Relatórios e Indicadores** | Executável (ex: `Relatorios.exe` ou `Relatorios_Gerais.exe`) |
| **Detalhes / Edição** | Janela interna ou aba aberta no painel principal |

> **Regra de Modelagem:** Apesar da aparência de árvore, a hierarquia tem **profundidade fixa** (`Raiz -> Projeto -> Tarefas / Participantes / Relatórios`). Cada tarefa pertence obrigatoriamente a **um único projeto** (sem subtarefas).

---

## 2. Paleta de Cores (Tokens CSS)

```css
:root {
  /* Superfícies Clássicas (Windows 98) */
  --win-bg: #c0c0c0;          /* Cinza padrão de janelas e botões */
  --win-surface: #dfdfdf;     /* Fundo secundário / abas inativas */
  --win-white: #ffffff;       /* Fundo de inputs, listas e área de árvore */
  --win-dark: #808080;        /* Borda interna escura */
  --win-darker: #000000;      /* Sombra profunda / texto principal */
  --win-light: #ffffff;       /* Brilho superior esquerdo (chanfro 3D) */

  /* Barras de Título e Destaque (98 + toque Win 7) */
  --win-title-active: linear-gradient(90deg, #000080 0%, #1084d0 100%);
  --win-title-inactive: #808080;
  --win-selection: #000080;
  --win-selection-text: #ffffff;

  /* Status e Prioridades */
  --status-pendente: #808080;
  --status-andamento: #0054e3;
  --status-concluida: #008000;
  --status-atrasada: #cc0000;

  --prio-baixa: #2b7a78;
  --prio-media: #d97706;
  --prio-alta: #cc0000;
}
```

### Efeitos de Borda Chanfrada (3D)
* **Outset (Botões, Janelas, Cards):**
  `border: 2px solid; border-color: var(--win-light) var(--win-darker) var(--win-darker) var(--win-light);`
* **Inset (Inputs, Árvore de Arquivos, Áreas de Lista):**
  `border: 2px solid; border-color: var(--win-dark) var(--win-light) var(--win-light) var(--win-dark);`
* **Toque Windows 7 (Opcional para Modais/Menus):**
  Leve transparência com `backdrop-filter: blur(4px)` e brilho suave nas barras superiores.

---

## 3. Tipografia

* **Interface geral:** `'Segoe UI', Tahoma, Geneva, Verdana, sans-serif` (tamanhos base `12px` a `14px`).
* **Caminhos, Breadcrumbs, Extensões (`.tsk`, `.sys`, `.exe`):** `'Courier New', Consolas, monospace`.
* **Botões e Títulos de Janela:** `font-weight: 700` com alto contraste.

---

## 4. Layout Estrutural da Aplicação

```text
+-------------------------------------------------------------------------+
| [Logo] PastaPro98 - Portal de Monitoria                     [_][□][X]   |
+-------------------------------------------------------------------------+
| Arquivo  Editar  Exibir  Ajuda   | [+ Nova Pasta] [+ Tarefa] [Filtros]  |
+-------------------------------------------------------------------------+
| Endereço: C:\PastaPro98\Meus Projetos\Portal_Monitoria\Tarefas\         |
+-----------------------+-------------------------------------------------+
| [Árvore de Arquivos]  | [Aba: Visão Geral] [Aba: tarefas.tsk x]         |
| ▾ Meu Computador      +-------------------------------------------------+
|   ▸ Meus Projetos     |                                                 |
|     ▾ Portal_Monitor  |   Área Principal de Conteúdo                    |
|       • Participantes |   (Dashboard / Lista / Kanban / Detalhes /      |
|       ▾ Tarefas       |    Comentários / Histórico / Relatórios)        |
|         • tela.tsk    |                                                 |
|       • Relatorios.exe|                                                 |
|   • Relatorios_Gerais |                                                 |
+-----------------------+-------------------------------------------------+
| Usuário: Ana Souza | 4 projetos | 3 tarefas atrasadas      [Online ●]   |
+-------------------------------------------------------------------------+
```

### Componentes Reutilizáveis Obrigatórios
1. `<WinWindow>` — Moldura com barra de título, ícone e bordas chanfradas.
2. `<WinButton>` — Botão 3D com estado `:active` invertendo o chanfro.
3. `<WinInput>` / `<WinSelect>` — Campos com borda `inset`.
4. `<FileTreeSidebar>` — Árvore expansível retrátil no mobile.
5. `<AddressBar>` — Breadcrumb navegável em estilo caminho de diretório.
6. `<StatusBar>` — Rodapé fixo com resumo rápido e alertas.

---

## 5. Diretrizes de Responsividade e UX

* **Desktop:** Sidebar em árvore fixa à esquerda + área principal com abas.
* **Tablet / Mobile:** A árvore de arquivos vira um *drawer* acionado por botão `"Explorar"` na barra de ferramentas, garantindo que o Kanban e as listas continuem utilizáveis.
* **Feedback Visual:** Operações assíncronas devem exibir indicador de carregamento (ampulheta / barra de progresso estilo 98) e mensagens de sucesso/erro em caixas de diálogo ou notificações estilo bandeja do sistema.