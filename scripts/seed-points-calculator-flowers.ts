import { PrismaClient } from '@prisma/client';
import { seed_points_calculator_flowers } from '../prisma/seeds/points_calculator.seed';

const prisma = new PrismaClient();

seed_points_calculator_flowers(prisma)
  .then(() => console.log('Flowers & Honors calculator category seeded successfully.'))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
