import { PrismaClient } from '@prisma/client';
import { seed_international_points_calculator } from '../prisma/seeds/international_points_calculator.seed';

const prisma = new PrismaClient();

seed_international_points_calculator(prisma)
  .catch((error) => {
    console.error('Failed to seed International points calculator:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
