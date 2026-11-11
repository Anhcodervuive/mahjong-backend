import { PrismaClient } from '@prisma/client';
import { seedNewsPage } from '../prisma/seeds/news.seed';

const prisma = new PrismaClient();

seedNewsPage(prisma)
  .catch((error) => {
    console.error('Failed to seed News:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
