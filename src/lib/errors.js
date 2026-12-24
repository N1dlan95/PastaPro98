import { NextResponse } from 'next/server';

/**
 * Erro de domínio com código HTTP semântico para padronizar respostas das APIs.
 */
export class AppError extends Error {
  constructor(mensagem, status = 400) {
    super(mensagem);
    this.name = 'AppError';
    this.status = status;
  }
}

/**
 * Converte erros de domínio ou do Prisma em NextResponse.json({ erro: "..." }).
 */
export function tratarErroApi(erro) {
  if (erro instanceof AppError) {
    return NextResponse.json({ erro: erro.message }, { status: erro.status });
  }

  // Violação de restrição única no Prisma (ex.: e-mail duplicado ou membro já no projeto)
  if (erro?.code === 'P2002') {
    return NextResponse.json(
      { erro: 'Registro duplicado: este dado já existe no sistema.' },
      { status: 409 }
    );
  }

  // Registro não encontrado no Prisma (update/delete de ID inexistente)
  if (erro?.code === 'P2025') {
    return NextResponse.json(
      { erro: 'Recurso não encontrado.' },
      { status: 404 }
    );
  }

  console.error('[API Error]', erro);
  return NextResponse.json(
    { erro: 'Erro interno do servidor. Tente novamente mais tarde.' },
    { status: 500 }
  );
}
