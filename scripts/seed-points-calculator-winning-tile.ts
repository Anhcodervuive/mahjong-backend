import { PrismaClient } from '@prisma/client';
import { seed_points_calculator_winning_tile } from '../prisma/seeds/points_calculator.seed';

const prisma = new PrismaClient();

seed_points_calculator_winning_tile(prisma)
  .then(() => console.log('Winning Tile calculator category seeded successfully.'))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
