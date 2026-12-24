import { PrismaClient } from '@prisma/client';

// Singleton do PrismaClient para evitar múltiplas conexões durante o hot-reload do Next.js em dev.
const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

export default prisma;
