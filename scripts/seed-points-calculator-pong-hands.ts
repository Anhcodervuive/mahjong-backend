import { PrismaClient } from '@prisma/client';
import { seed_points_calculator_pong_hands } from '../prisma/seeds/points_calculator.seed';

const prisma = new PrismaClient();

seed_points_calculator_pong_hands(prisma)
  .then(() => console.log('Pongs calculator category seeded successfully.'))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
