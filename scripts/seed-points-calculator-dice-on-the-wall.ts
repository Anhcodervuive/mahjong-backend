import { PrismaClient } from '@prisma/client';
import { seed_points_calculator_dice_on_the_wall } from '../prisma/seeds/points_calculator.seed';

const prisma = new PrismaClient();

seed_points_calculator_dice_on_the_wall(prisma)
  .then(() => console.log('Dice on the Wall calculator category seeded successfully.'))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
