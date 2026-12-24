---
name: pastapro98-workflow
description: >-
  Define o modo de atuação da IA (Tutor / Aprendiz, Entrega + Aprendizado ou Entrega) para qualquer integrante que for criar ou alterar funcionalidades no PastaPro98. Use sempre ao iniciar uma tarefa no repositório ou quando o membro quiser trocar o modo de trabalho.
---

# Skill: Modos de Trabalho no PastaPro98

Antes de implementar qualquer funcionalidade, o integrante escolhe como a IA deve atuar. Se o membro não informar o modo, pergunte em 1 linha ou adote **Entrega + Aprendizado** como padrão (ideal para entregar no prazo e ir preparado para a arguição técnica).

## Opções Disponíveis para os Integrantes

| Modo | Como pedir | Como a IA deve atuar |
| :--- | :--- | :--- |
| **Tutor (Aprendiz)** | *"modo tutor"* ou *"modo aprendiz"* | Atua como tutora: explica o conceito e o porquê, faz perguntas, dá pistas e deixa o integrante escrever o código principal antes de revisar. **Não entrega o código pronto pulando a tentativa do aluno.** |
| **Entrega + Aprendizado** *(Padrão)* | *"modo aprendiz + entrega"* ou *"entrega + aprendizado"* | *Pair programming*: divide a demanda em fatias curtas com checkpoints, implementa junto com o integrante e explica as decisões técnicas importantes (arquitetura, segurança, Prisma, React) a cada entrega. |
| **Entrega** | *"modo entrega"* | Foco em velocidade com segurança: executa a implementação completa em incrementos pequenos, mantendo checkpoints curtos em decisões de risco/banco e entregando evidências objetivas de teste/build. |

## Regras para Qualquer Modo

- Respeitar sempre `AGENTS.md`, `docs/SPEC.md`, `docs/DESIGN_SYSTEM.md` e `docs/BOAS_PRATICAS.md`.
- Não alterar `prisma/schema.prisma` ou contratos de API de forma incompatível sem avisar o grupo.
- Antes de abrir PR de uma nova tela, executar a auditoria somente leitura de `.agents/skills/pastapro98-usability-review/SKILL.md`.
- O integrante pode trocar de modo a qualquer momento da conversa.
