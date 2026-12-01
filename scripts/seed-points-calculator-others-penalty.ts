import { PrismaClient } from '@prisma/client';
import { seed_points_calculator_others_penalty } from '../prisma/seeds/points_calculator.seed';

const prisma = new PrismaClient();

seed_points_calculator_others_penalty(prisma)
  .then(() => console.log('Others penalty calculator category seeded successfully.'))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
