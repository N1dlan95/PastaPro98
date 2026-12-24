# Diagramas — PastaPro98

Índice central de todos os diagramas vivos do projeto (`.drawio` editáveis), organizados por fase.

| Pasta | Arquivo | Objetivo | Status |
| :--- | :--- | :--- | :--- |
| `02-dados/` | [der-dominio.drawio](./02-dados/der-dominio.drawio) | DER completo (7 entidades, chaves compostas `N:N`, `1:N`, enums e `CASCADE`) | Criado |
| `03-arquitetura/` | [camadas-sistema.drawio](./03-arquitetura/camadas-sistema.drawio) | Arquitetura em camadas (React Win98 → Middleware JWT → API → Services → Prisma → PostgreSQL) | Criado |
| `01-requisitos/` | [casos-de-uso.drawio](./01-requisitos/casos-de-uso.drawio) | Casos de uso e matriz visual de permissões (Visitante + OAuth Google, Membro, Administrador, Autor) | Criado |
| `03-arquitetura/sequencia/` | [seq-autenticacao.drawio](./03-arquitetura/sequencia/seq-autenticacao.drawio) | Sequência de Cadastro/Login (e-mail), Google OAuth 2.0 e Middleware JWT | Criado |
| `01-requisitos/atividades/` | [01-acesso.drawio](./01-requisitos/atividades/01-acesso.drawio) | Atividade UML M1: Cadastro e Login (E-mail/Senha e Google OAuth) | Criado |
| `01-requisitos/atividades/` | [02-projetos-equipes.drawio](./01-requisitos/atividades/02-projetos-equipes.drawio) | Atividade UML M2 e M3: Gerenciar Projetos + `Participantes.sys` (2 abas) | Criado |
| `01-requisitos/atividades/` | [03-tarefas.drawio](./01-requisitos/atividades/03-tarefas.drawio) | Atividade UML M4: Criar Tarefa + Atualizar/Excluir Tarefa (2 abas) | Criado |
| `01-requisitos/atividades/` | [04-comentarios-relatorios.drawio](./01-requisitos/atividades/04-comentarios-relatorios.drawio) | Atividade UML M5 e M6: Comentários + `Relatorios.exe` (2 abas) | Criado |
| `04-telas/` | [mapa-navegacao-win98.drawio](./04-telas/mapa-navegacao-win98.drawio) | Mapa de rotas Next.js conectado à metáfora de arquivos Win98/IDE | Criado |

## Como abrir e exportar para o Relatório Técnico (PDF)
- **Editar:** abra qualquer `.drawio` no **draw.io Desktop** ou em [app.diagrams.net](https://app.diagrams.net/).
- **Exportar imagem editável:** `draw.io.exe --disable-gpu -x -f png -e -b 10 -o nome.drawio.png nome.drawio`
