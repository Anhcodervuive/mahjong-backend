import { PrismaClient } from '@prisma/client';
import { seed_points_calculator_settings } from '../prisma/seeds/points_calculator.seed';

const prisma = new PrismaClient();

seed_points_calculator_settings(prisma)
  .then(() => console.log('Points calculator settings seeded successfully.'))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
