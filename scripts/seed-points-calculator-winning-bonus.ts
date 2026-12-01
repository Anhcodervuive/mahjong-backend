import { PrismaClient } from '@prisma/client';
import { seed_points_calculator_winning_bonus } from '../prisma/seeds/points_calculator.seed';

const prisma = new PrismaClient();

seed_points_calculator_winning_bonus(prisma)
  .then(() => console.log('Closing / Calling / Waiting / Good Eyes calculator category seeded successfully.'))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
