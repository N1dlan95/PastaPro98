import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { AppError } from '@/lib/errors';

export const NOME_COOKIE_SESSAO = 'pastapro98_session';

function obterChaveSecreta() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('Variável de ambiente JWT_SECRET não configurada.');
  }
  return new TextEncoder().encode(secret);
}

/**
 * Assina um token JWT (HS256) compatível com Node.js e Edge Runtime.
 */
export async function criarToken(usuario) {
  const expiracao = process.env.JWT_EXPIRES_IN || '7d';

  return new SignJWT({
    sub: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(expiracao)
    .sign(obterChaveSecreta());
}

/**
 * Verifica assinatura e expiração de um JWT. Retorna o payload ou null se inválido.
 */
export async function verificarToken(token) {
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, obterChaveSecreta());
    if (!payload?.sub) return null;
    return {
      id: payload.sub,
      nome: payload.nome,
      email: payload.email,
    };
  } catch {
    return null;
  }
}

/**
 * Grava o cookie HttpOnly de sessão na resposta HTTP.
 */
export function definirCookieSessao(response, token) {
  response.cookies.set(NOME_COOKIE_SESSAO, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 dias
  });
  return response;
}

/**
 * Remove o cookie de sessão (logout).
 */
export function limparCookieSessao(response) {
  response.cookies.set(NOME_COOKIE_SESSAO, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
  return response;
}

/**
 * Lê e valida a sessão atual nos Route Handlers (Node.js).
 * Lança AppError(401) se o usuário não estiver autenticado.
 */
export async function requireAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get(NOME_COOKIE_SESSAO)?.value;
  const sessao = await verificarToken(token);

  if (!sessao) {
    throw new AppError('Não autenticado. Faça login para continuar.', 401);
  }

  return sessao;
}
