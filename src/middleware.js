import { NextResponse } from 'next/server';
import { NOME_COOKIE_SESSAO, verificarToken } from '@/lib/auth';

/**
 * Middleware Edge Runtime — "Porteiro" de rotas privadas.
 * Valida a assinatura do JWT (via jose) antes de liberar páginas ou APIs privadas.
 */
export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(NOME_COOKIE_SESSAO)?.value;
  const sessao = await verificarToken(token);

  if (!sessao) {
    // Em endpoints de API privados, devolve HTTP 401 padronizado
    if (pathname.startsWith('/api/')) {
      return NextResponse.json(
        { erro: 'Não autenticado. Faça login para continuar.' },
        { status: 401 }
      );
    }

    // Em páginas privadas, redireciona para /login
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// Nota: na Semana 1 (quando /login e o Dashboard Home estiverem prontos),
// adicione '/' ao matcher abaixo para proteger também a Home autenticada.
export const config = {
  matcher: [
    '/projetos/:path*',
    '/relatorios/:path*',
    '/api/dashboard/:path*',
    '/api/projetos/:path*',
    '/api/tarefas/:path*',
    '/api/comentarios/:path*',
    '/api/relatorios/:path*',
  ],
};
