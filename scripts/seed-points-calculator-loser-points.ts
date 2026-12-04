import { PrismaClient } from '@prisma/client';
import { seed_points_calculator_loser_points } from '../prisma/seeds/points_calculator.seed';

const prisma = new PrismaClient();

seed_points_calculator_loser_points(prisma)
  .then(() => console.log('Loser Points calculator category seeded successfully.'))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
