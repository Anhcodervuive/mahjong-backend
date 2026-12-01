import { PrismaClient } from '@prisma/client';
import { seed_points_calculator_standard_hands } from '../prisma/seeds/points_calculator.seed';

const prisma = new PrismaClient();

seed_points_calculator_standard_hands(prisma)
  .then(() => console.log('Hand Structure calculator category seeded successfully.'))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
