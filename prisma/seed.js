// PastaPro98 — Seed inicial do banco de dados
// Execute com: npm run db:seed (ou npx prisma db seed)
// Script idempotente: pode ser executado mais de uma vez sem duplicar dados.

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando seed do PastaPro98...');

  // Limpa dados anteriores respeitando a ordem das chaves estrangeiras
  await prisma.historicoTarefa.deleteMany();
  await prisma.comentario.deleteMany();
  await prisma.responsavelTarefa.deleteMany();
  await prisma.tarefa.deleteMany();
  await prisma.membroProjeto.deleteMany();
  await prisma.projeto.deleteMany();
  await prisma.usuario.deleteMany();

  const senhaPadraoHash = await bcrypt.hash('123456', 10);

  // 1. Criar os 4 usuários de teste
  const ana = await prisma.usuario.create({
    data: {
      nome: 'Ana Souza',
      email: 'ana@pastapro98.dev',
      senhaHash: senhaPadraoHash,
    },
  });

  const bruno = await prisma.usuario.create({
    data: {
      nome: 'Bruno Lima',
      email: 'bruno@pastapro98.dev',
      senhaHash: senhaPadraoHash,
    },
  });

  const carla = await prisma.usuario.create({
    data: {
      nome: 'Carla Dias',
      email: 'carla@pastapro98.dev',
      senhaHash: senhaPadraoHash,
    },
  });

  const diego = await prisma.usuario.create({
    data: {
      nome: 'Diego Alves',
      email: 'diego@pastapro98.dev',
      senhaHash: senhaPadraoHash,
    },
  });

  const hoje = new Date();
  const diasAtras = (n) => new Date(hoje.getTime() - n * 24 * 60 * 60 * 1000);
  const diasAFrente = (n) => new Date(hoje.getTime() + n * 24 * 60 * 60 * 1000);

  // 2. Projeto 1 — Portal_Monitoria (2 Admins + 1 Membro)
  const projetoMonitoria = await prisma.projeto.create({
    data: {
      nome: 'Portal_Monitoria',
      descricao:
        'Sistema acadêmico para agendamento e acompanhamento de monitorias da UEPB.',
      dataInicio: diasAtras(15),
      dataPrevistaFim: diasAFrente(30),
      status: 'EM_ANDAMENTO',
      membros: {
        create: [
          { usuarioId: ana.id, papel: 'ADMINISTRADOR' },
          { usuarioId: bruno.id, papel: 'ADMINISTRADOR' },
          { usuarioId: carla.id, papel: 'MEMBRO' },
        ],
      },
    },
  });

  // 3. Projeto 2 — Sistema_Biblioteca (1 único Admin + 1 Membro -> testa bloqueio do último admin)
  const projetoBiblioteca = await prisma.projeto.create({
    data: {
      nome: 'Sistema_Biblioteca',
      descricao:
        'Controle de empréstimos, reservas e devoluções de livros do CCT.',
      dataInicio: diasAtras(5),
      dataPrevistaFim: diasAFrente(45),
      status: 'PLANEJAMENTO',
      membros: {
        create: [
          { usuarioId: ana.id, papel: 'ADMINISTRADOR' },
          { usuarioId: diego.id, papel: 'MEMBRO' },
        ],
      },
    },
  });

  // 4. Tarefas do Projeto 1 (cobre todos os status, prioridades, N:N e 1 tarefa atrasada)
  const tarefaLogin = await prisma.tarefa.create({
    data: {
      projetoId: projetoMonitoria.id,
      titulo: 'implementar_login_jwt.tsk',
      descricao: 'Criar rotas de autenticação com bcryptjs e cookie HttpOnly.',
      prioridade: 'ALTA',
      status: 'CONCLUIDA',
      dataCriacao: diasAtras(12),
      prazo: diasAtras(2),
      responsaveis: {
        create: [{ usuarioId: ana.id }],
      },
      historicos: {
        create: [
          {
            usuarioId: ana.id,
            tipoOperacao: 'CRIACAO',
            valorNovo: 'Tarefa criada com status PENDENTE',
            criadoEm: diasAtras(12),
          },
          {
            usuarioId: ana.id,
            tipoOperacao: 'STATUS',
            valorAnterior: 'PENDENTE',
            valorNovo: 'EM_ANDAMENTO',
            criadoEm: diasAtras(8),
          },
          {
            usuarioId: ana.id,
            tipoOperacao: 'STATUS',
            valorAnterior: 'EM_ANDAMENTO',
            valorNovo: 'CONCLUIDA',
            criadoEm: diasAtras(3),
          },
        ],
      },
      comentarios: {
        create: [
          {
            autorId: ana.id,
            conteudo: 'Middleware configurado com jose e cookie HttpOnly.',
            criadoEm: diasAtras(4),
          },
          {
            autorId: bruno.id,
            conteudo: 'Validado no teste cruzado, bloqueio de rotas privadas OK!',
            criadoEm: diasAtras(3),
          },
        ],
      },
    },
  });

  // Tarefa com 2 responsáveis (N:N) e ATRASADA (prazo no passado e status != CONCLUIDA)
  const tarefaPainel = await prisma.tarefa.create({
    data: {
      projetoId: projetoMonitoria.id,
      titulo: 'ajustar_painel_kanban.tsk',
      descricao:
        'Implementar colunas Pendente, Em Andamento e Concluída com filtros.',
      prioridade: 'ALTA',
      status: 'EM_ANDAMENTO',
      dataCriacao: diasAtras(10),
      prazo: diasAtras(1), // Atrasada para aparecer no Dashboard e em Relatorios.exe
      responsaveis: {
        create: [{ usuarioId: bruno.id }, { usuarioId: carla.id }],
      },
      historicos: {
        create: [
          {
            usuarioId: bruno.id,
            tipoOperacao: 'CRIACAO',
            valorNovo: 'Tarefa criada com responsáveis Bruno Lima e Carla Dias',
            criadoEm: diasAtras(10),
          },
          {
            usuarioId: carla.id,
            tipoOperacao: 'STATUS',
            valorAnterior: 'PENDENTE',
            valorNovo: 'EM_ANDAMENTO',
            criadoEm: diasAtras(6),
          },
        ],
      },
      comentarios: {
        create: [
          {
            autorId: carla.id,
            conteudo: 'Colunas do Kanban prontas; falta finalizar o filtro por prazo.',
            criadoEm: diasAtras(2),
          },
        ],
      },
    },
  });

  await prisma.tarefa.create({
    data: {
      projetoId: projetoMonitoria.id,
      titulo: 'criar_graficos_relatorios.tsk',
      descricao:
        'Exibir distribuição por status, prioridade e produtividade da equipe.',
      prioridade: 'MEDIA',
      status: 'PENDENTE',
      dataCriacao: diasAtras(4),
      prazo: diasAFrente(10),
      responsaveis: {
        create: [{ usuarioId: carla.id }],
      },
      historicos: {
        create: [
          {
            usuarioId: ana.id,
            tipoOperacao: 'CRIACAO',
            valorNovo: 'Tarefa criada com prioridade MEDIA',
            criadoEm: diasAtras(4),
          },
        ],
      },
    },
  });

  await prisma.tarefa.create({
    data: {
      projetoId: projetoMonitoria.id,
      titulo: 'revisar_contraste_win98.tsk',
      descricao: 'Auditar contraste WCAG e bordas outset/inset nas janelas.',
      prioridade: 'BAIXA',
      status: 'PENDENTE',
      dataCriacao: diasAtras(2),
      prazo: diasAFrente(14),
      responsaveis: {
        create: [{ usuarioId: bruno.id }],
      },
      historicos: {
        create: [
          {
            usuarioId: bruno.id,
            tipoOperacao: 'CRIACAO',
            valorNovo: 'Tarefa criada com prioridade BAIXA',
            criadoEm: diasAtras(2),
          },
        ],
      },
    },
  });

  // 5. Tarefas do Projeto 2 (Sistema_Biblioteca)
  await prisma.tarefa.create({
    data: {
      projetoId: projetoBiblioteca.id,
      titulo: 'modelar_acervo_livros.tsk',
      descricao: 'Definir entidades de livro, exemplar e empréstimo no DER.',
      prioridade: 'ALTA',
      status: 'EM_ANDAMENTO',
      dataCriacao: diasAtras(4),
      prazo: diasAFrente(7),
      responsaveis: {
        create: [{ usuarioId: ana.id }, { usuarioId: diego.id }],
      },
      historicos: {
        create: [
          {
            usuarioId: ana.id,
            tipoOperacao: 'CRIACAO',
            valorNovo: 'Tarefa criada no projeto Sistema_Biblioteca',
            criadoEm: diasAtras(4),
          },
        ],
      },
    },
  });

  await prisma.tarefa.create({
    data: {
      projetoId: projetoBiblioteca.id,
      titulo: 'configurar_seed_inicial.tsk',
      descricao: 'Criar script de população inicial com livros de exemplo.',
      prioridade: 'BAIXA',
      status: 'CONCLUIDA',
      dataCriacao: diasAtras(5),
      prazo: diasAFrente(2),
      responsaveis: {
        create: [{ usuarioId: diego.id }],
      },
      historicos: {
        create: [
          {
            usuarioId: diego.id,
            tipoOperacao: 'CRIACAO',
            valorNovo: 'Tarefa criada',
            criadoEm: diasAtras(5),
          },
          {
            usuarioId: diego.id,
            tipoOperacao: 'STATUS',
            valorAnterior: 'PENDENTE',
            valorNovo: 'CONCLUIDA',
            criadoEm: diasAtras(1),
          },
        ],
      },
    },
  });

  console.log('Seed concluído com sucesso!');
  console.log('Usuários de teste (senha padrão: 123456):');
  console.log('  - ana@pastapro98.dev (Admin nos 2 projetos; Admin único em Sistema_Biblioteca)');
  console.log('  - bruno@pastapro98.dev (Admin em Portal_Monitoria)');
  console.log('  - carla@pastapro98.dev (Membro em Portal_Monitoria)');
  console.log('  - diego@pastapro98.dev (Membro em Sistema_Biblioteca)');
  console.log(`Tarefas de destaque: ${tarefaLogin.titulo} (Concluída), ${tarefaPainel.titulo} (N:N + Atrasada)`);
}

main()
  .catch((err) => {
    console.error('Erro ao executar seed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
