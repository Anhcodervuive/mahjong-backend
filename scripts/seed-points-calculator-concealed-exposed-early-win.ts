import { PrismaClient } from '@prisma/client';
import {
  seed_points_calculator_concealed_exposed_hands,
  seed_points_calculator_early_win_bonus,
} from '../prisma/seeds/points_calculator.seed';

const prisma = new PrismaClient();

async function main() {
  const section = await seed_points_calculator_concealed_exposed_hands(prisma);
  await seed_points_calculator_early_win_bonus(prisma, section.pageId);
  console.log('Concealed / Exposed Hands and Early Win Bonus categories seeded successfully.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
