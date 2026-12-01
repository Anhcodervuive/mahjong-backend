import { PrismaClient } from '@prisma/client';
import { seed_points_calculator_concealed_hands } from '../prisma/seeds/points_calculator.seed';

const prisma = new PrismaClient();

seed_points_calculator_concealed_hands(prisma)
  .then(() => console.log('Special Concealed Hands calculator category seeded successfully.'))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
