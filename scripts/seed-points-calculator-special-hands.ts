import { PrismaClient } from '@prisma/client';
import { seed_points_calculator_special_hands } from '../prisma/seeds/points_calculator.seed';

const prisma = new PrismaClient();

seed_points_calculator_special_hands(prisma)
  .then(() => console.log('Special Hands calculator category seeded successfully.'))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
